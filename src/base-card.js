/* Gedeelde basis van de twee kaarten: configuratie, koppeling met de entiteiten en de afgeleide meetwaarden. */
const ADLAR_WORK_MODES = { eco: "Eco", normal: "Normaal", "standard mode": "Normaal", boost: "Boost" };

class AdlarBaseCard extends HTMLElement {
  static configDefaults = {};
  static getStubConfig() { return { driver: "modbus" }; }
  setConfig(config) {
    const driver = config.driver ?? "modbus";
    if (!Object.hasOwn(ADLAR_PROFILES, driver)) throw new Error("Kies driver modbus, tuya of aurora3.");
    this._profile = ADLAR_PROFILES[driver];
    this._config = { title: this._profile.title, ...this.constructor.configDefaults, ...config };
    const defaults = Object.fromEntries(Object.entries(this._profile.entities).map(
      ([role, entityId]) => [role, entityId.replace(".adlar_heatpump_", `.adlar_heatpump_${driver}_`)],
    ));
    this._defaults = defaults;
    this._e = { ...defaults, ...(config.entities || {}) };
    this._pumpKey = null;
    this._entityLookup = null;
    if (this._root) {
      this._render();
      this._update();
    }
  }
  _entityId(role) {
    const id = this._e[role];
    // Een externe debietmeter gaat voor, zoals bij de COP-berekening van de integratie.
    if (role === "flow" && !Object.hasOwn(this._config.entities || {}, "flow") && this._num("external_flow") > 0) return this._e.external_flow;
    // Bij een eigen bron voor de waterkring horen de sensoren van de integratie niet meer bij de getoonde waarden.
    if (["heat", "dt"].includes(role) && !Object.hasOwn(this._config.entities || {}, role)
      && ["supply", "return", "flow"].some((key) => Object.hasOwn(this._config.entities || {}, key))) return undefined;
    const fallbackRole = `${role}_fallback`;
    const fallback = this._e[fallbackRole];
    const overrides = this._config.entities || {};
    // Een expliciete bron blijft leidend, tenzij ook een fallback is opgegeven.
    if (!fallback || (Object.hasOwn(overrides, role) && !Object.hasOwn(overrides, fallbackRole))) return id;
    return Number.isFinite(parseFloat(this._hass?.states[id]?.state)) ? id : fallback;
  }
  _infoEntityId(role) {
    return this._entityId(role === "thermostat" && !this._e.thermostat ? "indoor_temperature" : role);
  }
  _st(k) { return this._hass?.states[this._entityId(k)]; }
  _num(k) { const s = this._st(k); if (!s) return NaN; const v = parseFloat(s.state); return Number.isFinite(v) ? v : NaN; }
  _on(k) { const s = this._st(k); if (!s) return false; return !["off", "0", "0.0", "false", "unavailable", "unknown", "none", ""].includes(String(s.state).toLowerCase()); }
  _esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]); }
  _fmt(v, d = 0) { return Number.isFinite(v) ? v.toFixed(d).replace(".", ",") : "–"; }
  _unit(k, fb = "") { const s = this._st(k); return (s && s.attributes.unit_of_measurement) || fb; }
  // Naam van de entiteit zonder de apparaatnaam ervoor: de naam van de pomp staat al boven de kaart
  _entityName(k, fb) {
    const s = this._hass.states[this._infoEntityId(k)];
    if (!s) return fb;
    return (this._hass.formatEntityName ? this._hass.formatEntityName(s, { type: "entity" }) : s.attributes.friendly_name) || fb;
  }
  // Aurora I/II (Modbus en Tuya) meldt de ventilator als frequentie in Hz, Aurora III als toerental in RPM.
  // De kaart toont de gemeten eenheid. Toerental uit de beschrijving van parameter P66: RPM = Hz × 15.
  _fanSpeed(withRpm = false) {
    const v = this._num("fan_hz"), unit = this._unit("fan_hz", "RPM");
    if (!Number.isFinite(v)) return "–";
    const rpm = withRpm && v > 0 && /^hz$/i.test(unit) ? ` (${this._fmt(v * 15, 0)} RPM)` : "";
    return `${this._fmt(v, 0)} ${unit}${rpm}`;
  }
  // Tuya noemt de eenheid "Pulse-steps", de andere drivers "steps". Het is dezelfde waarde.
  _steps(k) {
    const v = this._num(k), unit = this._unit(k, "steps");
    return Number.isFinite(v) ? `${this._fmt(v, 0)} ${/steps/i.test(unit) ? "steps" : unit}` : "–";
  }
  _resolveEntities() {
    const hass = this._hass;
    const overrides = this._config.entities || {};
    if (!hass.callWS || Object.keys(this._defaults).every((role) => Object.hasOwn(overrides, role))) return;
    const previousLookup = this._entityLookup;
    if (previousLookup && previousLookup.entities === hass.entities && previousLookup.devices === hass.devices) return;

    const lookup = { entities: hass.entities, devices: hass.devices };
    this._entityLookup = lookup;
    lookup.promise = hass.callWS({ type: "config/entity_registry/list" }).then((registry) => {
      if (this._entityLookup !== lookup) return;
      const driver = this._config.driver ?? "modbus";
      const pumps = adlarPumps(registry, hass.devices || {}).filter((pump) => pump.driver === driver);
      if (!pumps.length && !this._pumpKey) return;

      const pump = this._pumpKey ? pumps.find(({ key }) => key === this._pumpKey) : this._matchPump(pumps, overrides);
      if (pump) this._pumpKey = pump.key;
      const entities = Object.fromEntries(Object.keys(this._defaults).map(
        (role) => [role, pump?.entities[role] ?? null],
      ));
      Object.assign(entities, overrides);
      if (Object.entries(entities).every(([role, id]) => id === this._e[role])) return;
      this._e = entities;
      if (this._root) {
        this._render();
        this._update();
      }
    }).catch(() => { /* Gebruik de huidige koppelingen als het register onbereikbaar is. */ });
  }
  _matchPump(pumps, overrides) {
    // De aanvoer, retour en apparaatbediening identificeren de bedoelde pomp, ook bij meerdere van hetzelfde type.
    const identityRoles = ["supply", "return", "mode", "power_switch", "online"];
    const matching = (ids) => pumps.filter((pump) => identityRoles.some(
      (role) => ids[role] && pump.entities[role] === ids[role],
    ));
    const explicitlyMatched = matching(overrides);
    if (explicitlyMatched.length) return explicitlyMatched.length === 1 ? explicitlyMatched[0] : null;
    if (pumps.length === 1) return pumps[0];
    const defaultMatched = matching(this._defaults);
    return defaultMatched.length === 1 ? defaultMatched[0] : null;
  }
  _indoorTemperature() {
    return this._e.thermostat
      ? parseFloat(this._st("thermostat")?.attributes.current_temperature)
      : this._num("indoor_temperature");
  }
  _more(k) {
    const entityId = this._infoEntityId(k); if (!this._hass?.states[entityId]) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  // Zonder entiteit (zoals ΔT bij een oudere integratie) is er niets om te openen
  _markLinks() {
    this._root.querySelectorAll("[data-k]").forEach((el) => el.classList.toggle("nolink", !this._hass.states[this._infoEntityId(el.dataset.k)]));
  }
  _modeText(mode) { return this._profile.modes[mode] ?? (["", "unavailable", "unknown"].includes(mode) ? "–" : mode); }
  _workMode() {
    const state = this._st("work_mode")?.state;
    if (state === undefined) return null;
    return this._profile.workModes?.[state] ?? ADLAR_WORK_MODES[state.toLowerCase()] ?? this._text("work_mode", null);
  }
  // Weergave zoals Home Assistant die geeft (vertaalde keuzes), of `empty` zonder bruikbare waarde
  _text(k, empty = "–") {
    const s = this._st(k);
    if (!s || ["unavailable", "unknown", ""].includes(String(s.state))) return empty;
    return this._hass.formatEntityState ? this._hass.formatEntityState(s) : String(s.state);
  }
  // P116: bij regeling op de inlaat geldt het doel voor de retour. Zonder deze keuze (Tuya, Aurora III, oudere
  // integratie) weet de kaart niet voor welke van de twee het doel geldt.
  _setpointLabel() {
    return { inlet: "Doel retour", outlet: "Doel aanvoer" }[this._st("water_control")?.state] ?? "Doel water";
  }
  // Lange tekst staat in het attribuut `value`, omdat een toestand hooguit 255 tekens mag zijn
  _json(k) {
    const s = this._st(k);
    try { return JSON.parse(s.attributes.value ?? s.state); } catch { return null; }
  }
  // Meetwaarden en afgeleiden, voor beide kaarten hetzelfde
  _live() {
    const sup = this._num("supply"), ret = this._num("return"), flow = this._num("flow"), dt = sup - ret;
    const compHz = this._num("comp_hz"), fanHz = this._num("fan_hz");
    const pw = this._num("power") * (/^kw$/i.test(this._unit("power")) ? 1000 : 1);
    const comp = Number.isFinite(compHz) ? compHz > 0 : this._on("compressor");
    const fan = Number.isFinite(fanHz) ? fanHz > 0 : comp;
    const flowing = Number.isFinite(flow) ? flow > 0.5 : comp;
    const defrost = this._on("defrost"), online = this._on("online");
    const faultVal = this._num("fault"), fault = Number.isFinite(faultVal) ? faultVal !== 0 : this._on("fault");
    const mode = this._st("mode")?.state ?? "";
    const cooling = this._profile.cooling.includes(mode);
    const night = this._e.night ? this._on("night") : false;
    // Zonder sensor: warmte = debiet (L/min) / 60 × 4,186 kJ/kgK × ΔT  → kW. Bij stilstand en ontdooien geeft de
    // warmtepomp niets af, ook als er nog water stroomt.
    const idle = defrost || compHz === 0 || (!Number.isFinite(compHz) && this._st("compressor")?.state === "off");
    const heatCalc = Number.isFinite(flow) && Number.isFinite(dt) && flowing ? (flow / 60) * 4.186 * Math.abs(dt) : NaN;
    // Boven 40 kW is een meting fout gelezen; de integratie laat haar sensor dan ook leeg
    const heatOwn = idle ? 0 : heatCalc <= 40 ? heatCalc : NaN;
    const heatExt = this._num("heat") * (/^w$/i.test(this._unit("heat")) ? 0.001 : 1);
    const heat = Number.isFinite(heatExt) ? heatExt : heatOwn;
    const cop = this._e.cop ? this._num("cop") : comp && Number.isFinite(heat) && pw > 150 ? heat / (pw / 1000) : NaN;

    const status = { txt: "Stand-by", cls: "" };
    if (this._e.online && !online) status.txt = this._st("online") ? "Geen verbinding" : "Geen gegevens";
    else if (!this._on("power_switch") && this._st("power_switch")) status.txt = "Uit";
    else if (fault) Object.assign(status, { txt: `Storing (${this._fmt(faultVal, 0)})`, cls: "fault" });
    else if (defrost) Object.assign(status, { txt: "Ontdooien", cls: "defrost" });
    else if (comp && cooling) Object.assign(status, { txt: `Koelen · ${this._fmt(compHz, 0)} Hz`, cls: "cool" });
    else if (comp) Object.assign(status, { txt: `Verwarmen · ${this._fmt(compHz, 0)} Hz${night ? " · nacht" : ""}`, cls: "heat" });
    else if (flowing) status.txt = "Circulatie (compressor uit)";
    return { sup, ret, dt, flow, compHz, fanHz, pw, comp, fan, flowing, defrost, online, faultVal, fault, mode, cooling, night, heat, cop, status };
  }
}
