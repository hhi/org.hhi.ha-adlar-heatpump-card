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
    if (!pumps.has(key)) pumps.set(key, { device, registered: new Map() });
    const { registered } = pumps.get(key);
    // Bewaar de capability voor driverdetectie, ook als de gebruiker die entiteit heeft uitgezet.
    // Een dubbelzinnige capability kan nooit een bedienbare tegel opleveren.
    const unavailable = registered.has(capability) || entry.disabled_by || entry.hidden_by;
    registered.set(capability, unavailable ? null : entry.entity_id);
  }

  return Array.from(pumps, ([key, { device, registered }]) => {
    const matching = Object.entries(ADLAR_PROFILES).filter(([, profile]) => registered.has(profile.entities.mode));
    if (matching.length !== 1) return null;
    const [[driver, profile]] = matching;
    return {
      key,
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

function adlarEntityCard(type, title, entities, roles) {
  const entries = roles.map((role) => entities[role]).filter(Boolean);
  if (!entries.length) return null;
  const options = type === "history-graph" ? { hours_to_show: 24 } : { show_header_toggle: false };
  return { type, title, entities: entries, ...options };
}

function adlarViews({ key, driver, name, model, entities }, view) {
  const path = `pomp-${key.toLowerCase().replace(/[^a-z0-9-]/g, "-")}`;
  const readings = [
    { type: "custom:adlar-heatpump-card", title: name, driver, entities },
    adlarEntityCard("entities", "Temperatuur en debiet", entities, ["ambient", "supply", "return", "flow"]),
    adlarEntityCard("history-graph", "Aanvoer en retour (24 uur)", entities, ["supply", "return"]),
    adlarEntityCard("entities", "Energie en rendement", {
      ...entities,
      power: entities.power ?? entities.power_fallback,
      energy_today: entities.energy_today ?? entities.energy_today_fallback,
    }, ["power", "energy_today", "energy_total", "cop", "cop_24h", "scop", "cost_today"]),
    adlarEntityCard("history-graph", "COP (24 uur)", entities, ["cop"]),
    adlarEntityCard("entities", "Gebouwinzichten", entities, ["insulation", "preheating", "thermal_storage"]),
    adlarEntityCard("entities", "Status en diagnose", entities, ["online", "connection", "connection_diagnostics", "comp_hz", "fan_hz", "defrost", "fault", "fault_text", "score", "report"]),
  ].filter(Boolean);
  const controls = [
    adlarEntityCard("entities", "Warmtepomp bedienen", entities, ["power_switch", "mode", "work_mode", "curve", "setpoint", "setpoint_dhw", "dhw"]),
    adlarEntityCard("entities", "Adaptieve regeling", entities, ["adaptive", "adaptive_mode", "indoor_target"]),
  ].filter(Boolean);
  const result = [];
  if (view !== "controls") result.push({ title: name, path, icon: "mdi:heat-pump", cards: readings });
  if (view !== "overview" && controls.length) {
    result.push({
      title: `${name} · Bediening`,
      path: `${path}-bediening`,
      icon: "mdi:tune",
      cards: [{ type: "markdown", content: `Bediening voor **${model}**.` }, ...controls],
    });
  }
  return result;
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
    const pumps = adlarPumps(registry, hass.devices || {});
    const views = pumps
      .filter((pump) => !config.driver || pump.driver === config.driver)
      .flatMap((pump) => adlarViews(pump, config.view));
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
    description: "Overzicht en bediening met de entiteiten van je eigen Adlar-warmtepompen",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}
