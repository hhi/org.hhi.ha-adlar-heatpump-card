const ADLAR_DASHBOARD_TYPE = "adlar-heatpump";
const ADLAR_INTEGRATION = "adlar_heatpump";

function registeredAdlarCapability(entry) {
  const { config_entry_id: entryId, entity_id: entityId, unique_id: uniqueId } = entry;
  if (entry.platform !== ADLAR_INTEGRATION || !entryId || !entry.device_id || !entityId || !uniqueId) return null;
  const prefix = `${entryId}_`;
  if (!uniqueId.startsWith(prefix)) return null;
  // Profielen gebruiken de capability zonder driverprefix. Zo blijven ook oude en hernoemde ID's koppelbaar.
  const capability = uniqueId.slice(prefix.length).replaceAll(".", "_");
  const domain = entityId.split(".", 1)[0];
  return `${domain}.${ADLAR_INTEGRATION}_${capability}`;
}

function adlarPumps(registry, devices) {
  const pumps = new Map();
  for (const entry of registry) {
    const capability = registeredAdlarCapability(entry);
    if (!capability) continue;
    const device = devices[entry.device_id];
    if (device?.disabled_by) continue;
    const key = `${entry.config_entry_id}-${entry.device_id}`;
    if (!pumps.has(key)) pumps.set(key, { device, entry: entry.config_entry_id, registered: new Map() });
    const { registered } = pumps.get(key);
    // Bewaar de capability voor driverdetectie, ook als de gebruiker die entiteit heeft uitgezet.
    // Een dubbelzinnige capability kan nooit een bedienbare tegel opleveren.
    const unavailable = registered.has(capability) || entry.disabled_by || entry.hidden_by;
    registered.set(capability, unavailable ? null : entry.entity_id);
  }

  return Array.from(pumps, ([key, { device, entry, registered }]) => {
    const matching = Object.entries(ADLAR_PROFILES).filter(([, profile]) => registered.has(profile.entities.mode));
    if (matching.length !== 1) return null;
    const [[driver, profile]] = matching;
    return {
      key,
      entry,
      driver,
      name: device?.name_by_user || device?.name || profile.title,
      model: profile.title,
      // Expliciete null voorkomt terugvallen op de standaard-ID van een andere warmtepomp.
      entities: Object.fromEntries(Object.entries(profile.entities).map(
        ([role, capability]) => [role, registered.get(capability) ?? null],
      )),
    };
  }).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name) || a.key.localeCompare(b.key));
}

function adlarEntityCard(type, title, entities, roles, options = {}) {
  // Alleen de naam van de entiteit: de naam van de pomp staat al op het tabblad en kost te veel ruimte.
  const entries = [...new Set(roles.map((role) => entities[role]).filter(Boolean))].map((entity) => ({ entity, name: { type: "entity" } }));
  if (!entries.length) return null;
  const defaults = { "history-graph": { hours_to_show: 24 }, entities: { show_header_toggle: false } };
  return { type, title, entities: entries, ...defaults[type], ...options };
}

// Diagnose is om te kijken: een schakelaar staat er als tekst, zodat niemand de warmtepomp per ongeluk uitzet.
function adlarReadOnly(card) {
  if (!card) return null;
  const entities = card.entities.map((row) => (row.entity.startsWith("switch.") ? { type: "simple-entity", ...row } : row));
  return { ...card, entities };
}

const ADLAR_COP_LABELS = { cop: "Nu", cop_24h: "24 uur", cop_weekly: "Week", cop_monthly: "Maand", scop: "SCOP" };

// Korte labels: naast elkaar is er geen ruimte voor de volledige namen.
function adlarCopCard(title, entities, roles) {
  const entries = roles.filter((role) => entities[role]).map((role) => ({ entity: entities[role], name: ADLAR_COP_LABELS[role] }));
  return entries.length ? { type: "glance", title, columns: entries.length, show_icon: false, entities: entries } : null;
}

// Kies de bron die nu een waarde geeft; zonder waarden de hoofdbron, en anders de terugvalbron.
function adlarSource(entities, role, states) {
  const main = entities[role], fallback = entities[`${role}_fallback`];
  const measured = (id) => id && Number.isFinite(parseFloat(states?.[id]?.state));
  return !measured(main) && measured(fallback) ? fallback : main ?? fallback ?? null;
}

function adlarAlert(entityId, condition, title, text) {
  if (!entityId) return null;
  return { type: "conditional", conditions: [{ entity: entityId, ...condition }], card: { type: "markdown", content: `### ${title}\n\n${text}` } };
}

function adlarReport(entityId) {
  if (!entityId) return null;
  // Het rapport is JSON; langer dan 255 tekens staat het in het attribuut `value`.
  return {
    type: "markdown",
    title: "Prestatierapport",
    content: `{% set r = (state_attr('${entityId}', 'value') or states('${entityId}')) | from_json(default={}) %}{% if r is mapping and r.get('summary') %}{{ r.get('summary') }}
{% for advice in r.get('recommendations') or [] %}
- {{ advice }}{% endfor %}{% else %}Er is nog geen rapport gemaakt.{% endif %}`,
  };
}

// P116 omschakelen verandert waarvoor het doel geldt; de doeltemperatuur zelf blijft gelijk.
function adlarWaterControlNote(entityId) {
  if (!entityId) return null;
  return {
    type: "markdown",
    title: "Waterregeling",
    content: `{% set at = states('${entityId}') %}{% if at == 'inlet' %}De doeltemperatuur geldt nu voor de **retour** (inlaat, T6).{% elif at == 'outlet' %}De doeltemperatuur geldt nu voor de **aanvoer** (uitlaat, T7).{% else %}Nog niet bekend of de warmtepomp op inlaat of uitlaat regelt.{% endif %}

Bij omschakelen schuift de doeltemperatuur niet mee. Pas die zo nodig zelf aan.`,
  };
}

// Alleen Aurora I/II, en alleen als de integratie de actie al kent: een oudere versie toont het blok niet.
function adlarPValues({ driver, entry }, services) {
  if (driver !== "modbus" || !services?.[ADLAR_INTEGRATION]?.[ADLAR_P_ACTION]) return null;
  return { type: `custom:${ADLAR_P_VALUES_TYPE}`, config_entry_id: entry };
}

const ADLAR_CHANGE_PER_DAY = { days_to_show: 30, period: "day", chart_type: "bar", stat_types: ["change"] };

const ADLAR_VIEWS = [
  {
    view: "overview", title: "Overzicht", icon: "mdi:heat-pump",
    cards: (e, { name, driver, entities }) => [
      adlarAlert(e.online, { condition: "state", state: ["off", "unavailable"] }, "Geen verbinding met de warmtepomp", "De waarden hieronder zijn niet actueel."),
      adlarAlert(e.fault, { condition: "numeric_state", above: 0 }, "Storing actief",
        e.fault_text ? `{{ states('${e.fault_text}') }}` : `Storingscode {{ states('${e.fault}') }}`),
      { type: "custom:adlar-heatpump-card", title: name, driver, entities },
      adlarEntityCard("entities", "Temperatuur en debiet", e, ["ambient", "supply", "return", "dt", "indoor_temperature", "dhw_temp", "flow"]),
      adlarEntityCard("history-graph", "Vermogen (24 uur)", e, ["power"]),
      adlarEntityCard("history-graph", "Temperaturen (24 uur)", e, ["supply", "return", "ambient", "setpoint"]),
      adlarCopCard("Rendement", e, ["cop", "cop_24h", "cop_weekly", "scop"]),
    ],
  },
  {
    view: "schema", title: "Schema", icon: "mdi:sitemap-outline", options: { type: "panel" },
    needs: ["supply", "return", "ambient", "comp_hz", "flow"],
    cards: (e, { name, driver, entities }) => [{ type: "custom:adlar-heatpump-schema-card", title: name, driver, entities }],
  },
  {
    view: "controls", title: "Bediening", path: "bediening", icon: "mdi:tune",
    cards: (e) => [
      adlarEntityCard("entities", "Warmtepomp", e, ["power_switch", "mode", "work_mode", "curve", "water_control", "setpoint", "setpoint_floor", "setpoint_cooling", "backup_heater", "curve_formula"]),
      adlarWaterControlNote(e.water_control),
      adlarEntityCard("entities", "Tapwater", e, ["dhw", "setpoint_dhw", "dhw_curve", "water_mode"]),
    ],
  },
  {
    view: "smart", title: "Slimme regeling", path: "slim", icon: "mdi:brain",
    needs: ["adaptive", "adaptive_mode", "indoor_target", "simulated_target", "building_ua", "price_now"],
    cards: (e) => [
      adlarEntityCard("entities", "Adaptieve regeling", e, ["adaptive", "adaptive_mode", "indoor_target", "indoor_temperature", "simulated_target"]),
      adlarEntityCard("history-graph", "Binnen en water (48 uur)", e, ["indoor_temperature", "simulated_target", "setpoint", "supply", "return"], { hours_to_show: 48 }),
      adlarEntityCard("entities", "Gebouwmodel", e, ["building_tau", "building_ua", "building_c", "building_g", "building_pint", "emitter_delay"]),
      adlarEntityCard("entities", "Gebouwinzichten", e, ["insulation", "preheating", "thermal_storage", "building_profile"]),
      adlarEntityCard("entities", "Energieprijs", e, ["price_now", "price_next", "price_category", "price_forecast", "cheapest_block", "price_savings"]),
      adlarEntityCard("entities", "Weer", e, ["forecast_advice", "optimal_delay", "forecast_cop", "wind", "solar_radiation"]),
    ],
  },
  {
    view: "energy", title: "Energie & COP", path: "energie", icon: "mdi:chart-line",
    cards: (e) => [
      adlarCopCard("COP", e, ["cop", "cop_24h", "cop_weekly", "cop_monthly", "scop"]),
      adlarEntityCard("history-graph", "COP (24 uur)", e, ["cop"]),
      adlarEntityCard("statistics-graph", "Stroom per dag", e, ["energy_total"], ADLAR_CHANGE_PER_DAY),
      adlarEntityCard("statistics-graph", "Warmte per dag", e, ["heat_total"], ADLAR_CHANGE_PER_DAY),
      adlarEntityCard("statistics-graph", "COP per dag", e, ["cop_24h"], { days_to_show: 30, period: "day", chart_type: "line", stat_types: ["mean", "min", "max"] }),
      adlarEntityCard("entities", "Verbruik en kosten", e, ["power", "energy_today", "energy_total", "cost_hour", "cost_today"]),
      adlarEntityCard("entities", "Herkomst van de COP", e, ["cop_method", "cop_trend", "scop_quality"]),
      adlarEntityCard("entities", "Compressor", e, ["comp_starts_24h", "comp_run_24h", "comp_starts", "comp_hours", "heat", "heat_total"]),
      adlarEntityCard("statistics-graph", "Starts per dag", e, ["comp_starts"], ADLAR_CHANGE_PER_DAY),
      adlarEntityCard("entities", "Ontdooien (24 uur)", e, ["defrost_count", "defrost_minutes", "defrost_power"]),
      adlarEntityCard("entities", "Prestatiescore", e, ["score"]),
      adlarReport(e.report),
    ],
  },
  {
    view: "diagnostics", title: "Diagnose", path: "diagnose", icon: "mdi:stethoscope",
    cards: (e, pump, services) => [
      adlarEntityCard("entities", "Verbinding", e, ["online", "connection", "connection_diagnostics", "disconnects", "zombies"]),
      adlarEntityCard("entities", "Storingen", e, ["fault", "fault_text", "fault_shutdown", "alarm", "fault_1", "fault_2", "fault_3"]),
      adlarReadOnly(adlarEntityCard("entities", "Bedrijfsstatus", e, ["power_switch", "running", "compressor", "defrost", "oil_return", "dhw_active", "backwater", "antifreeze", "sterilization", "disinfection"])),
      adlarEntityCard("entities", "Koelcircuit", e, ["comp_hz", "comp_target", "fan_hz", "exhaust", "suction", "coil", "inner_coil", "hp_sat", "lp_sat", "high_pressure", "low_pressure", "econ_in", "econ_out", "eev", "evi", "plate_hx", "ipm"]),
      adlarEntityCard("entities", "Waterkring", e, ["supply", "return", "flow", "pump_pwm", "total_outlet", "buffer_temp", "dhw_temp", "dhw_return", "zone1_mix", "zone2"]),
      adlarEntityCard("entities", "Elektrisch", e, ["power", "voltage", "voltage_b", "voltage_c", "current", "current_b", "current_c", "comp_amps"]),
      adlarEntityCard("entities", "Versies", e, ["firmware", "protocol"]),
      adlarPValues(pump, services),
    ],
  },
];

function adlarViews(pump, view, { single, states, services }) {
  const { key, name, entities } = pump;
  const base = `pomp-${key.toLowerCase().replace(/[^a-z0-9-]/g, "-")}`;
  const sources = { ...entities };
  for (const role of ["power", "energy_today", "energy_total"]) sources[role] = adlarSource(entities, role, states);
  // `needs`: een tabblad heeft pas zin als minstens één van deze rollen bestaat.
  const useful = ({ needs }) => !needs || needs.some((role) => sources[role]);
  const views = ADLAR_VIEWS.filter((definition) => (!view || definition.view === view) && useful(definition)).map((definition) => {
    const cards = definition.cards(sources, pump, services).filter(Boolean);
    if (!cards.length) return null;
    const overview = definition.view === "overview";
    return {
      title: single ? definition.title : overview ? name : `${name} · ${definition.title}`,
      path: overview ? base : `${base}-${definition.path ?? definition.view}`,
      icon: definition.icon,
      show_icon_and_title: true,
      ...definition.options,
      cards,
      label: definition.title,
    };
  }).filter(Boolean);

  // Meerdere pompen: één tabblad per pomp. De andere onderdelen zijn subweergaven, bereikbaar met een knoppenrij.
  const grouped = !single && views.length > 1 && views[0].path === base;
  return views.map(({ label, ...current }) => {
    if (!grouped) return current;
    const nav = {
      type: "custom:adlar-heatpump-nav",
      links: views.map((other) => ({ title: other.label, icon: other.icon, path: other.path, active: other.path === current.path })),
    };
    return {
      ...current,
      ...(current.path === base ? {} : { subview: true, back_path: base }),
      // Een paneel toont één kaart en geen badges
      ...(current.type === "panel"
        ? { cards: [{ type: "vertical-stack", cards: [{ ...nav, panel: true }, ...current.cards] }] }
        : { badges: [nav] }),
    };
  });
}

function adlarDashboardMessage(title, content) {
  return { title, views: [{ title: "Overzicht", path: "overzicht", cards: [{ type: "markdown", content }] }] };
}

class AdlarHeatpumpDashboard extends HTMLElement {
  static noEditor = true;
  static registryDependencies = ["entities", "devices"];

  static getCreateSuggestions() {
    return { title: "Adlar Castra Heatpump", icon: "mdi:heat-pump" };
  }

  static async generate(config, hass) {
    const title = config.title || "Adlar Castra Heatpump";
    let registry;
    try {
      registry = await hass.callWS({ type: "config/entity_registry/list" });
    } catch {
      return adlarDashboardMessage(title, "Het entiteitenregister is niet bereikbaar. Herlaad het dashboard zodra Home Assistant weer bereikbaar is.");
    }
    const pumps = adlarPumps(registry, hass.devices || {})
      .filter((pump) => !config.driver || pump.driver === config.driver);
    const context = { single: pumps.length === 1, states: hass.states, services: hass.services };
    const views = pumps.flatMap((pump) => adlarViews(pump, config.view, context));
    return views.length
      ? { title, views }
      : adlarDashboardMessage(title, "Er zijn geen passende Adlar-warmtepompen met beschikbare entiteiten gevonden. Controleer de Adlar Castra Heatpump-koppeling in Home Assistant.");
  }
}

const ADLAR_STRATEGY_TAG = `ll-strategy-dashboard-${ADLAR_DASHBOARD_TYPE}`;
if (!customElements.get(ADLAR_STRATEGY_TAG)) customElements.define(ADLAR_STRATEGY_TAG, AdlarHeatpumpDashboard);
window.customStrategies ||= [];
if (!window.customStrategies.some(
  (strategy) => strategy.type === ADLAR_DASHBOARD_TYPE && strategy.strategyType === "dashboard",
)) {
  window.customStrategies.push({
    type: ADLAR_DASHBOARD_TYPE,
    strategyType: "dashboard",
    name: "Adlar Castra Heatpump",
    description: "Overzicht, processchema, bediening, energie en diagnose met de entiteiten van je eigen Adlar-warmtepompen",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}
