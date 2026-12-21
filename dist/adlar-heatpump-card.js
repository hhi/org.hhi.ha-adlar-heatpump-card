// Gegenereerd met npm run build. Zie src/ en profiles.json.

const ADLAR_PROFILES = {
  "modbus": {
    "title": "Aurora I/II Modbus",
    "entities": {
      "flow": "sensor.adlar_heatpump_measure_water",
      "compressor": "binary_sensor.adlar_heatpump_adlar_state_compressor_state",
      "online": "binary_sensor.adlar_heatpump_adlar_connection_active",
      "fault": "sensor.adlar_heatpump_adlar_fault",
      "power_switch": "switch.adlar_heatpump_onoff",
      "setpoint": "number.adlar_heatpump_target_temperature",
      "power": "sensor.adlar_heatpump_measure_power",
      "cop": "sensor.adlar_heatpump_adlar_cop",
      "cop_24h": "sensor.adlar_heatpump_adlar_cop_daily",
      "scop": "sensor.adlar_heatpump_adlar_scop",
      "connection": "sensor.adlar_heatpump_adlar_connection_status",
      "score": "sensor.adlar_heatpump_adlar_performance_score",
      "report": "sensor.adlar_heatpump_adlar_performance_report",
      "cost_today": "sensor.adlar_heatpump_adlar_energy_cost_daily",
      "insulation": "sensor.adlar_heatpump_building_insight_insulation",
      "preheating": "sensor.adlar_heatpump_building_insight_preheating",
      "thermal_storage": "sensor.adlar_heatpump_building_insight_thermal_storage",
      "adaptive": "switch.adlar_heatpump_adaptive_control_enabled",
      "adaptive_mode": "select.adlar_heatpump_adaptive_control_mode",
      "indoor_target": "number.adlar_heatpump_target_temperature_indoor",
      "supply": "sensor.adlar_heatpump_measure_temperature_outlet",
      "return": "sensor.adlar_heatpump_measure_temperature_inlet",
      "ambient": "sensor.adlar_heatpump_measure_temperature_ambient",
      "coil": "sensor.adlar_heatpump_measure_temperature_outer_coil",
      "exhaust": "sensor.adlar_heatpump_measure_temperature_exhaust",
      "suction": "sensor.adlar_heatpump_measure_temperature_suction",
      "hp_sat": "sensor.adlar_heatpump_measure_temperature_hp_sat",
      "eev": "sensor.adlar_heatpump_adlar_eev_step",
      "fan_hz": "sensor.adlar_heatpump_adlar_fan_speed",
      "comp_hz": "sensor.adlar_heatpump_measure_frequency_compressor_freq",
      "defrost": "binary_sensor.adlar_heatpump_adlar_defrosting",
      "mode": "select.adlar_heatpump_adlar_mode",
      "work_mode": "select.adlar_heatpump_adlar_enum_work_mode_modbus",
      "curve": "select.adlar_heatpump_adlar_enum_countdown_set",
      "energy_total": "sensor.adlar_heatpump_meter_power",
      "setpoint_dhw": "number.adlar_heatpump_target_temperature_dhw",
      "fault_text": "sensor.adlar_heatpump_adlar_fault_active"
    },
    "modes": {
      "0": "Koelen",
      "1": "Verwarmen",
      "2": "Warm water",
      "3": "Vloerverwarming",
      "4": "Koelen + warm water",
      "5": "Verwarmen + warm water",
      "7": "Vloerverwarming + warm water"
    },
    "cooling": [
      "0",
      "4"
    ]
  },
  "tuya": {
    "title": "Aurora I/II Tuya",
    "entities": {
      "flow": "sensor.adlar_heatpump_measure_water",
      "compressor": "binary_sensor.adlar_heatpump_adlar_state_compressor_state",
      "online": "binary_sensor.adlar_heatpump_adlar_connection_active",
      "fault": "sensor.adlar_heatpump_adlar_fault",
      "power_switch": "switch.adlar_heatpump_onoff",
      "setpoint": "number.adlar_heatpump_target_temperature",
      "power": "sensor.adlar_heatpump_adlar_external_power",
      "cop": "sensor.adlar_heatpump_adlar_cop",
      "cop_24h": "sensor.adlar_heatpump_adlar_cop_daily",
      "scop": "sensor.adlar_heatpump_adlar_scop",
      "connection": "sensor.adlar_heatpump_adlar_connection_status",
      "score": "sensor.adlar_heatpump_adlar_performance_score",
      "report": "sensor.adlar_heatpump_adlar_performance_report",
      "cost_today": "sensor.adlar_heatpump_adlar_energy_cost_daily",
      "insulation": "sensor.adlar_heatpump_building_insight_insulation",
      "preheating": "sensor.adlar_heatpump_building_insight_preheating",
      "thermal_storage": "sensor.adlar_heatpump_building_insight_thermal_storage",
      "adaptive": "switch.adlar_heatpump_adaptive_control_enabled",
      "adaptive_mode": "select.adlar_heatpump_adaptive_control_mode",
      "indoor_target": "number.adlar_heatpump_target_temperature_indoor",
      "supply": "sensor.adlar_heatpump_measure_temperature_temp_bottom",
      "return": "sensor.adlar_heatpump_measure_temperature_temp_top",
      "ambient": "sensor.adlar_heatpump_measure_temperature_around_temp",
      "coil": "sensor.adlar_heatpump_measure_temperature_coiler_temp",
      "exhaust": "sensor.adlar_heatpump_measure_temperature_venting_temp",
      "suction": "sensor.adlar_heatpump_measure_temperature_coiler_temp_f",
      "hp_sat": "sensor.adlar_heatpump_measure_temperature_temp_current_f",
      "eev": "sensor.adlar_heatpump_adlar_measure_pulse_steps_temp_current",
      "fan_hz": "sensor.adlar_heatpump_measure_frequency_fan_motor_frequency",
      "comp_hz": "sensor.adlar_heatpump_measure_frequency_compressor_strength",
      "defrost": "binary_sensor.adlar_heatpump_adlar_state_defrost_state",
      "mode": "select.adlar_heatpump_adlar_enum_mode",
      "work_mode": "select.adlar_heatpump_adlar_enum_work_mode",
      "curve": "select.adlar_heatpump_adlar_enum_countdown_set",
      "power_fallback": "sensor.adlar_heatpump_measure_power",
      "energy_today": "sensor.adlar_heatpump_adlar_external_energy_daily",
      "energy_today_fallback": "sensor.adlar_heatpump_meter_power_power_consumption",
      "indoor_temperature": "sensor.adlar_heatpump_measure_temperature_indoor",
      "energy_total": "sensor.adlar_heatpump_meter_power_electric_total",
      "connection_diagnostics": "sensor.adlar_heatpump_adlar_connection_diagnostics"
    },
    "modes": {
      "cold": "Koelen",
      "heating": "Verwarmen",
      "floor_heating": "Vloerverwarming",
      "hot_water": "Warm water",
      "cold_and_hotwater": "Koelen + warm water",
      "heating_and_hot_water": "Verwarmen + warm water",
      "floor_heatign_and_hot_water": "Vloerverwarming + warm water"
    },
    "cooling": [
      "cold",
      "cold_and_hotwater"
    ]
  },
  "aurora3": {
    "title": "Aurora III Modbus",
    "entities": {
      "flow": "sensor.adlar_heatpump_measure_water",
      "compressor": "binary_sensor.adlar_heatpump_adlar_state_compressor_state",
      "online": "binary_sensor.adlar_heatpump_adlar_connection_active",
      "fault": "sensor.adlar_heatpump_adlar_fault",
      "power_switch": "switch.adlar_heatpump_onoff",
      "setpoint": "number.adlar_heatpump_target_temperature",
      "power": "sensor.adlar_heatpump_measure_power",
      "cop": "sensor.adlar_heatpump_adlar_cop",
      "cop_24h": "sensor.adlar_heatpump_adlar_cop_daily",
      "scop": "sensor.adlar_heatpump_adlar_scop",
      "connection": "sensor.adlar_heatpump_adlar_connection_status",
      "score": "sensor.adlar_heatpump_adlar_performance_score",
      "report": "sensor.adlar_heatpump_adlar_performance_report",
      "cost_today": "sensor.adlar_heatpump_adlar_energy_cost_daily",
      "insulation": "sensor.adlar_heatpump_building_insight_insulation",
      "preheating": "sensor.adlar_heatpump_building_insight_preheating",
      "thermal_storage": "sensor.adlar_heatpump_building_insight_thermal_storage",
      "adaptive": "switch.adlar_heatpump_adaptive_control_enabled",
      "adaptive_mode": "select.adlar_heatpump_adaptive_control_mode",
      "indoor_target": "number.adlar_heatpump_target_temperature_indoor",
      "supply": "sensor.adlar_heatpump_measure_temperature_outlet",
      "return": "sensor.adlar_heatpump_measure_temperature_inlet",
      "ambient": "sensor.adlar_heatpump_measure_temperature_ambient",
      "coil": "sensor.adlar_heatpump_measure_temperature_outer_coil",
      "exhaust": "sensor.adlar_heatpump_measure_temperature_exhaust",
      "suction": "sensor.adlar_heatpump_measure_temperature_suction",
      "eev": "sensor.adlar_heatpump_adlar_eev_step",
      "fan_hz": "sensor.adlar_heatpump_adlar_fan_speed",
      "comp_hz": "sensor.adlar_heatpump_measure_frequency_compressor_freq",
      "defrost": "binary_sensor.adlar_heatpump_adlar_defrosting",
      "mode": "select.adlar_heatpump_adlar_mode_aurora3",
      "work_mode": "select.adlar_heatpump_adlar_silent_mode",
      "energy_total": "sensor.adlar_heatpump_meter_power",
      "setpoint_dhw": "number.adlar_heatpump_target_temperature_dhw",
      "dhw": "switch.adlar_heatpump_adlar_dhw_enabled",
      "fault_text": "sensor.adlar_heatpump_adlar_fault_active"
    },
    "modes": {
      "0": "Uit",
      "1": "Koelen",
      "2": "Verwarmen",
      "4": "Auto"
    },
    "workModes": {
      "0": "Stille modus uit",
      "1": "Stil niveau 1",
      "2": "Stil niveau 2"
    },
    "cooling": [
      "1"
    ]
  }
};

/* Adlar Heatpump-kaart (MIT). Gebaseerd op B0bWa/warmtepomp-cards en
 * AMensink/warmtepomp-cards. Zie LICENSE.
 */
const HPM_WORK_NL = { ECO: "Eco", Eco: "Eco", Normal: "Normaal", "Standard Mode": "Normaal", Boost: "Boost" };

class AdlarHeatpumpCard extends HTMLElement {
  static getStubConfig() { return { driver: "modbus" }; }
  setConfig(config) {
    const driver = config.driver ?? "modbus";
    if (!Object.hasOwn(ADLAR_PROFILES, driver)) throw new Error("Kies driver modbus, tuya of aurora3.");
    this._profile = ADLAR_PROFILES[driver];
    this._config = { title: this._profile.title, buffer_liters: 0, buffer_type: "auto", emitters: "radiator", thermostat_label: "Thermostaat", pump_label: "CV-pomp", ...config };
    const defaults = Object.fromEntries(Object.entries(this._profile.entities).map(
      ([role, entityId]) => [role, entityId.replace(".adlar_heatpump_", `.adlar_heatpump_${driver}_`)],
    ));
    this._e = { ...defaults, ...(config.entities || {}) };
    this._indoorLookup = null;
    if (this._root) {
      this._render();
      this._update();
    }
  }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: "full", rows: "auto", min_columns: 6 }; }
  set hass(hass) {
    this._hass = hass;
    this._resolveIndoorEntity();
    // buffervat en afgiftesysteem kunnen uit de integratie komen: bij een andere waarde opnieuw tekenen
    if (!this._root || this._layout() !== this._drawn) this._render();
    this._update();
  }
  // inhoud buffervat: entiteit van de integratie, anders buffer_liters uit de YAML
  _liters() {
    const v = this._num("buffer_volume");
    return Number.isFinite(v) ? v : Number(this._config.buffer_liters) || 0;
  }
  // afgiftesysteem: entiteit van de integratie (bij Automatisch het type dat de regeling gebruikt), anders emitters
  _isFloor() {
    const s = this._st("emitter_system"), v = s ? String(s.state) : "";
    if (v === "Vloerverwarming") return true;
    if (v === "Radiatoren") return false;
    const adv = this._st("advice"), t = adv ? adv.attributes.emitter_type : undefined;
    if (v && (t === "floor" || t === "radiator")) return t === "floor";
    return this._config.emitters === "floor";
  }
  _layout() { return `${this._liters()}|${this._isFloor()}`; }

  _entityId(role) {
    const id = this._e[role];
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
  _resolveIndoorEntity() {
    const entities = this._e;
    const { supply, thermostat, indoor_temperature: indoor } = entities;
    const hass = this._hass;
    if (thermostat || !indoor || hass.states[indoor] || !hass.states[supply] || this._indoorLookup
      || Object.hasOwn(this._config.entities || {}, "indoor_temperature") || !hass.callWS) return;

    // Een losse kaart kan nog een oude of hernoemde binnensensor hebben. Koppel via de aanvoersensor van dezelfde pomp.
    this._indoorLookup = hass.callWS({ type: "config/entity_registry/list" }).then((registry) => {
      if (this._e !== entities) return;
      const pump = adlarPumps(registry, hass.devices || {}).find(({ entities: linked }) => linked.supply === supply);
      if (pump?.entities.indoor_temperature) {
        entities.indoor_temperature = pump.entities.indoor_temperature;
        this._update();
      }
    }).catch(() => { /* Het entiteitenregister kan bij beperkte rechten onbereikbaar zijn. */ });
  }
  _indoorTemperature() {
    return this._e.thermostat
      ? parseFloat(this._st("thermostat")?.attributes.current_temperature)
      : this._num("indoor_temperature");
  }
  _room() {
    const temperature = this._indoorTemperature();
    return Number.isFinite(temperature) ? temperature : 20;
  }
  // blauw alleen onder de gemeten kamertemperatuur (thermostaat), daarboven warm oplopend naar rood
  _col(t) { const c = this._rgb(t); return c ? `rgb(${c.join(",")})` : "rgb(130,135,140)"; }
  _rgb(t) {
    if (!Number.isFinite(t)) return null;
    const R = this._room();
    const S = t < R
      ? [[R - 10, [59, 130, 246]], [R, [110, 175, 245]]]
      : [[R, [245, 200, 90]], [Math.max(R + 6, 33), [245, 165, 60]], [Math.max(R + 12, 42), [245, 110, 40]], [Math.max(R + 20, 55), [215, 40, 40]]];
    if (t <= S[0][0]) return S[0][1];
    for (let i = 1; i < S.length; i++) if (t <= S[i][0]) {
      const [a, c0] = S[i - 1], [b, c1] = S[i];
      return this._mix(c0, c1, (t - a) / (b - a));
    }
    return S[S.length - 1][1];
  }
  _mix(a, b, f) { return a.map((c, j) => Math.round(c + (b[j] - c) * f)); }
  // aanvoer en retour: absolute kleur, bij verwarmen uit elkaar getrokken naar ΔT (6 K = vol contrast),
  // zodat het verschil zichtbaar is; bij ΔT ≈ 0 blijven ze gelijk
  _pair(sup, ret) {
    const cs = this._rgb(sup), cr = this._rgb(ret), grey = "rgb(130,135,140)";
    if (!cs || !cr) return { s: cs ? `rgb(${cs})` : grey, r: cr ? `rgb(${cr})` : grey, m: cs ? `rgb(${cs})` : grey };
    const f = Math.min(1, Math.abs(sup - ret) / 6);
    const heating = sup >= this._room() && sup >= ret;
    const s2 = heating ? this._mix(cs, [215, 55, 40], 0.55 * f) : cs;
    const r2 = heating ? this._mix(cr, [240, 195, 70], 0.65 * f) : cr;
    return { s: `rgb(${s2})`, r: `rgb(${r2})`, m: `rgb(${this._mix(s2, r2, 0.5)})` };
  }
  _more(k) {
    const entityId = this._infoEntityId(k); if (!entityId) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  // circulatiepomp in Wilo-stijl: motorkop met led, ronde pompbehuizing met draaiende waaier
  _pump(id, cx, cy, r, k) {
    const blades = [0, 120, 240].map((a) => `<ellipse cx="${cx}" cy="${cy - r * 0.5}" rx="${r * 0.22}" ry="${r * 0.46}" transform="rotate(${a} ${cx} ${cy})"/>`).join("");
    return `<g class="click" data-k="${k}">
      <rect class="pumphead" x="${cx - r * 0.75}" y="${cy + r * 0.85}" width="${r * 1.5}" height="${r * 1.45}" rx="3"/>
      <rect class="pumpled" id="${id}-led" x="${cx - r * 0.35}" y="${cy + r * 1.1}" width="${r * 0.7}" height="${r * 0.32}" rx="1"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" class="pumpbody" id="${id}-body"/>
      <g id="${id}" class="impeller" style="transform-origin:${cx}px ${cy}px;transform-box:view-box">${blades}</g>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.2}" class="pumphub"/>
    </g>`;
  }

  _render() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    // buffer_liters 0 = geen buffervat (zoals de Homey-instelling "Buffervat"); > 0 = staand buffervat.
    // buffer_type "open" tekent in plaats daarvan een open verdeler.
    const liters = this._liters();
    this._drawn = this._layout();
    const open = this._config.buffer_type === "open";
    const tank = !open && liters > 0;
    this._sep = open || tank;   // hydraulisch gescheiden: eigen cv-pomp aan de afgiftekant
    const vessel = tank ? 'x="440" y="70" width="52" height="330" rx="26" ry="13"' : 'x="440" y="70" width="52" height="330" rx="12"';
    const floor = this._isFloor();
    const emitterLabel = this._esc(this._config.emitter_label || (floor ? "Vloerverwarming" : "Radiatoren"));
    const L = (k, x, y, lbl, id, anchor = "start") =>
      `<g class="click" data-k="${k}"><title data-entity-label="${k}">${lbl}</title><text class="lbl" x="${x}" y="${y}" text-anchor="${anchor}">${lbl}</text><text class="val" x="${x}" y="${y + 17}" id="${id}" text-anchor="${anchor}">–</text></g>`;
    this._root.innerHTML = `
<style>
  :host{display:block}
  ha-card{padding:12px 12px 14px;overflow:hidden}
  .head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 6px 6px}
  .title{font-size:1.15rem;font-weight:600;color:var(--primary-text-color)}
  .status{font-size:.85rem;padding:4px 10px;border-radius:999px;background:var(--secondary-background-color,rgba(127,127,127,.15));color:var(--primary-text-color);white-space:nowrap}
  .status.heat{background:rgba(245,110,40,.18);color:rgb(230,100,30)}
  .status.cool{background:rgba(59,130,246,.16);color:rgb(59,130,246)}
  .status.defrost{background:rgba(59,130,246,.16);color:rgb(59,130,246)}
  .status.fault{background:rgba(220,40,40,.2);color:rgb(210,45,45)}
  svg{width:100%;height:auto;display:block}
  .outside{fill:rgba(90,165,240,.07)}
  .wall{fill:var(--secondary-background-color,#eee);stroke:var(--divider-color,#ccc)}
  .hatch{stroke:var(--divider-color,#bbb);stroke-width:1.5}
  .housing{fill:var(--card-background-color,#fff);stroke:var(--secondary-text-color,#999);stroke-width:2.5;transition:stroke .6s}
  .ref{stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:.35}
  .refflow{stroke-dasharray:3 10;opacity:0}
  .comp-on .ref{opacity:.6}
  .comp-on .refflow{opacity:1;animation:dash 1.6s linear infinite}
  .eevmark{stroke:var(--secondary-text-color,#888);stroke-width:2;stroke-linecap:round}
  .st-heat .housing{stroke:rgb(240,130,50);stroke-width:3.5}
  .st-cool .housing,.st-defrost .housing{stroke:rgb(70,140,240);stroke-width:3.5}
  .st-fault .housing{stroke:rgb(215,45,45);stroke-width:3.5}
  .grille{fill:none;stroke:var(--divider-color,#ccc);stroke-width:1.5}
  .blade{fill:var(--secondary-text-color,#888)}
  .hub{fill:var(--primary-text-color,#444)}
  .comp{fill:var(--secondary-text-color,#888)}
  .led{fill:#777}
  .phe{fill:var(--secondary-background-color,#eee);stroke:var(--secondary-text-color,#999);stroke-width:1.5}
  .lbl{fill:var(--secondary-text-color,#777);font-size:11px;font-family:var(--paper-font-body1_-_font-family,sans-serif)}
  .val{fill:var(--primary-text-color,#222);font-size:15px;font-weight:600;font-family:var(--paper-font-body1_-_font-family,sans-serif)}
  .zone{fill:var(--secondary-text-color,#999);font-size:10px;letter-spacing:.12em;font-family:var(--paper-font-body1_-_font-family,sans-serif)}
  .click{cursor:pointer}
  .click:hover .val{text-decoration:underline}
  .pipe{fill:none;stroke-width:8;stroke-linecap:round;stroke-linejoin:round;opacity:.45}
  .flow{fill:none;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:2 12;opacity:0}
  .shell{fill:none;stroke:var(--secondary-text-color,#888);stroke-width:2.5}
  .big{font-size:18px;font-weight:700;fill:#fff;paint-order:stroke;stroke:rgba(0,0,0,.25);stroke-width:2px}
  .sub{font-size:10px;fill:rgba(255,255,255,.95);paint-order:stroke;stroke:rgba(0,0,0,.25);stroke-width:1px}
  .rad{stroke:var(--card-background-color,#fff);stroke-width:2}
  .air{fill:none;stroke:rgba(80,150,250,.8);stroke-width:2.5;stroke-dasharray:6 8;stroke-linecap:round;opacity:0}
  .snow{opacity:0}
  .manifold{fill:var(--secondary-background-color,#eee);stroke:var(--secondary-text-color,#888);stroke-width:2}
  .mstub{stroke:var(--secondary-text-color,#888);stroke-width:2;stroke-linecap:round}
  .jacket{fill:none;stroke:var(--divider-color,#bbb);stroke-width:1.5;stroke-dasharray:3 3}
  .floorbox{fill:var(--secondary-background-color,#eee);stroke:var(--divider-color,#ccc);stroke-width:1.5}
  .tankleg{fill:none;stroke:var(--secondary-text-color,#888);stroke-width:3;stroke-linecap:round}
  #fan{transform-origin:120px 203px;transform-box:view-box}
  .floorpipe{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
  .fan-on #fan{animation:spin 4s linear infinite}
  .fan-on .air{opacity:1;animation:dash 1s linear infinite}
  .flow-on .flow.pri{opacity:1;animation:dash var(--flow-s,1.2s) linear infinite}
  .sec-on .flow.sec{opacity:1;animation:dash 1.3s linear infinite}
  .comp-on #comp{animation:hum .18s ease-in-out infinite alternate}
  .comp-on .led{fill:rgb(60,200,90)}
  .defrost .snow{opacity:1;animation:pulse 2s ease-in-out infinite}
  .buf{transition:fill 1.2s ease}
  .pumpbody{fill:var(--card-background-color,#fff);stroke:var(--secondary-text-color,#888);stroke-width:2.5;transition:stroke .4s}
  .sec-on #cvpump-body{stroke:rgb(60,200,90)}
  .pumphead{fill:var(--secondary-background-color,#e5e5e5);stroke:var(--secondary-text-color,#888);stroke-width:1.5}
  .pumpled{fill:#777}
  .sec-on #cvpump-led{fill:rgb(60,200,90)}
  .impeller{fill:var(--primary-color,#03a9f4);opacity:.85}
  .pumphub{fill:var(--secondary-text-color,#888)}
  .sec-on #cvpump{animation:spin .8s linear infinite}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes dash{to{stroke-dashoffset:-28}}
  @keyframes hum{from{transform:translate(0,0)}to{transform:translate(.8px,-.6px)}}
  @keyframes pulse{0%,100%{opacity:.4}50%{opacity:1}}
  @keyframes wave{0%{transform:translateY(0);opacity:0}30%{opacity:.8}100%{transform:translateY(-16px);opacity:0}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
  .chips{display:flex;flex-wrap:wrap;gap:6px;padding:6px 4px 0}
  .chip{display:flex;align-items:center;gap:6px;font-size:.8rem;padding:4px 10px;border-radius:999px;background:var(--secondary-background-color,rgba(127,127,127,.12));color:var(--secondary-text-color);cursor:pointer;user-select:none}
  .chip .dot{width:8px;height:8px;border-radius:50%;background:rgba(127,127,127,.5)}
  .chip.on{color:var(--primary-text-color)}
  .chip.on .dot{background:rgb(60,200,90);box-shadow:0 0 6px rgb(60,200,90)}
  .chip.warn.on .dot{background:rgb(220,40,40);box-shadow:0 0 6px rgb(220,40,40)}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px;margin:10px 4px 0;padding-top:10px;border-top:1px solid var(--divider-color,rgba(127,127,127,.25))}
  .stat{background:var(--secondary-background-color,rgba(127,127,127,.1));border-radius:12px;padding:8px 10px;cursor:pointer}
  .stat .k{font-size:.75rem;color:var(--secondary-text-color);overflow-wrap:anywhere}
  .stat .v{font-size:1.05rem;font-weight:600;color:var(--primary-text-color);margin-top:2px}
  .chip.warm.on .dot{background:rgb(245,130,40);box-shadow:0 0 6px rgb(245,130,40)}
  .chip.night.on .dot{background:rgb(120,110,230);box-shadow:0 0 6px rgb(120,110,230)}
  .cvflame{opacity:0}
  .boiler-on .cvflame{opacity:1;animation:pulse 1.4s ease-in-out infinite}
  .cvlbl{opacity:.55}
  .boiler-on .cvlbl{opacity:1}
</style>
<ha-card>
  <div class="head"><div class="title">${this._config.title}</div><div class="status" id="status">–</div></div>
  <svg id="svg" viewBox="0 0 640 440" role="img" aria-label="Warmtepomp">
    <defs>
      <clipPath id="hpm-buf"><rect ${vessel}/></clipPath>
      <linearGradient id="hpm-bufg" x1="0" y1="0" x2="0" y2="1"><stop id="b-top" offset="0"/><stop id="b-bot" offset="1"/></linearGradient>
      <linearGradient id="hpm-shine" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff" stop-opacity=".25"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>
    <rect class="outside" x="0" y="0" width="392" height="440" rx="10"/>
    <text class="zone" x="12" y="18">BUITEN</text>
    <rect class="wall" x="392" y="0" width="20" height="440"/>
    ${Array.from({ length: 23 }, (_, i) => `<line class="hatch" x1="392" y1="${i * 20}" x2="412" y2="${i * 20 + 13}"/>`).join("")}

    <!-- monoblock (buitenunit), het hoofddeel van de kaart -->
    <rect class="housing" x="20" y="78" width="340" height="250" rx="14"/>
    <rect x="40" y="328" width="20" height="14" class="comp"/><rect x="320" y="328" width="20" height="14" class="comp"/>
    <circle class="grille" cx="120" cy="203" r="70"/><circle class="grille" cx="120" cy="203" r="52"/><circle class="grille" cx="120" cy="203" r="32"/>
    <line class="grille" x1="50" y1="203" x2="190" y2="203"/><line class="grille" x1="120" y1="133" x2="120" y2="273"/>
    <g id="fan">${[0, 120, 240].map((a) => `<path class="blade" transform="rotate(${a} 120 203)" d="M120 203 C 125 166, 155 153, 167 168 C 157 187, 138 198, 120 203 Z"/>`).join("")}<circle class="hub" cx="120" cy="203" r="9"/></g>
    <path class="air" d="M19 140 C 10 140, 10 126, 3 119"/><path class="air" d="M19 266 C 10 266, 10 280, 3 287"/>
    <g id="comp"><rect class="comp" x="250" y="112" width="56" height="108" rx="24"/><rect class="comp" x="261" y="99" width="34" height="16" rx="6"/><circle class="led" cx="278" cy="202" r="6"/></g>
    <!-- koudemiddelkring: persgas (heet) compressor → warmtewisselaar, vloeistof via expansieventiel
         naar de verdamper, zuiggas (koud) terug naar de compressor -->
    <path class="ref" d="M250 140 H 232 V 262 H 252" fill="none" stroke="rgb(215,55,45)"/>
    <path class="ref refflow" d="M250 140 H 232 V 262 H 252" fill="none" stroke="rgb(215,55,45)"/>
    <path class="ref" d="M278 308 V 316 H 120 V 273" fill="none" stroke="rgb(240,165,60)"/>
    <path class="ref refflow" d="M278 308 V 316 H 120 V 273" fill="none" stroke="rgb(240,165,60)"/>
    <path class="ref" d="M120 133 V 90 H 278 V 99" fill="none" stroke="rgb(70,140,240)"/>
    <path class="ref refflow" d="M120 133 V 90 H 278 V 99" fill="none" stroke="rgb(70,140,240)"/>
    <path class="eevmark" d="M192 309 L 204 323 M192 323 L 204 309" fill="none"/>
    <rect class="phe" x="252" y="236" width="52" height="72" rx="5"/>
    ${[0, 1, 2, 3, 4].map((i) => `<line class="grille" x1="258" y1="${247 + i * 13}" x2="298" y2="${247 + i * 13}"/>`).join("")}
    <g class="snow" transform="translate(120 203)"><path d="M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7" fill="none" stroke="rgb(80,150,250)" stroke-width="3" stroke-linecap="round"/></g>
    ${L("ambient", 20, 40, "Buitenlucht", "v-amb")}
    ${L("coil", 135, 40, "Verdamper", "v-coil")}
    ${L("exhaust", 250, 40, "Persgas", "v-exh")}
    ${L("suction", 20, 362, "Zuiggas", "v-suc")}
    ${L("hp_sat", 115, 362, "Condensatie", "v-hps")}
    ${L("eev", 210, 362, "Exp.ventiel", "v-eev")}
    ${L("comp_hz", 305, 362, "Compressor", "v-comp")}
    ${L("flow", 20, 402, "Debiet", "v-flow")}
    ${L("setpoint", 115, 402, "Doel aanvoer", "v-set")}
    ${L("fan_hz", 210, 402, "Ventilator", "v-fan")}

    <!-- primair: buitenunit naar buffervat/open verdeler, of zonder vat rechtstreeks naar de afgifte -->
    <path class="pipe" id="p-sup" d="M304 250 H 422 V 96 H ${this._sep ? 440 : 466}"/>
    <path class="flow pri" id="f-sup" d="M304 250 H 422 V 96 H ${this._sep ? 440 : 466}"/>
    <path class="pipe" id="p-ret" d="M${this._sep ? 440 : 466} 384 H 432 V 290 H 304"/>
    <path class="flow pri" id="f-ret" d="M${this._sep ? 440 : 466} 384 H 432 V 290 H 304"/>

    ${this._sep ? `<g class="click" data-k="supply">
      <g clip-path="url(#hpm-buf)"><rect class="buf" x="440" y="70" width="52" height="330" fill="url(#hpm-bufg)" stroke="none"/><rect x="440" y="70" width="52" height="330" fill="url(#hpm-shine)" stroke="none"/></g>
      <rect class="shell" ${vessel}/>
      ${tank ? `<rect class="jacket" x="435" y="65" width="62" height="340" rx="31" ry="16"/>
      <line class="tankleg" x1="450" y1="404" x2="450" y2="410"/><line class="tankleg" x1="482" y1="404" x2="482" y2="410"/>` : ""}
      <text class="big" x="466" y="224" text-anchor="middle" id="v-buf">–</text>
      <text class="sub" x="466" y="240" text-anchor="middle">${this._esc(tank ? liters : this._config.buffer_liters || "")}${tank || this._config.buffer_liters ? " L" : ""}</text>
      ${tank
        ? `<text class="sub" x="466" y="253" text-anchor="middle">buffervat</text>`
        : `<text class="sub" x="466" y="253" text-anchor="middle">open</text>
      <text class="sub" x="466" y="266" text-anchor="middle">verdeler</text>`}
    </g>
    ${this._e.boiler ? `<g class="click" data-k="boiler" transform="translate(116 34)">
      <path class="cvflame" d="M350 296 C 360 306, 362 316, 356 324 C 352 330, 344 330, 342 322 C 340 314, 346 310, 345 302 C 349 306, 349 310, 352 312 C 353 306, 352 300, 350 296 Z" fill="rgb(245,130,40)" stroke="rgba(0,0,0,.25)" stroke-width="1"/>
      <text class="sub cvlbl" x="350" y="342" text-anchor="middle">CV-ketel</text>
    </g>` : ""}` : ""}
    ${L("supply", 430, 14, "Aanvoer", "v-sup")}
    ${L("return", 500, 14, "Retour", "v-ret")}
    ${L("dt", 570, 14, "ΔT", "v-dt")}

    <!-- secundair: één kolom afgifte (radiatoren of vloerverwarming) -->
    <path class="pipe" id="p-a" d="M${this._sep ? 492 : 466} 96 H 602 V 130"/>
    <path class="flow sec" id="f-a" d="M${this._sep ? 492 : 466} 96 H 602 V 130"/>
    <path class="pipe" id="p-b" d="M602 130 V 350"/>
    <path class="flow sec" id="f-b" d="M602 130 V 350"/>
    <path class="pipe" id="p-c" d="M602 350 V 384 H ${this._sep ? 492 : 466}"/>
    <path class="flow sec" id="f-c" d="M602 350 V 384 H ${this._sep ? 492 : 466}"/>
    ${this._sep ? `${this._pump("cvpump", 525, 96, 13, "thermostat")}
    <text class="lbl" x="508" y="74" text-anchor="start">${this._esc(this._config.pump_label)}</text>` : ""}
    <g>
      ${floor
        ? `<rect class="floorbox" x="570" y="136" width="64" height="216" rx="6"/>
      <path class="floorpipe radcol" d="M578 146 ${Array.from({ length: 10 }, (_, r) => `H ${r % 2 ? 578 : 626} v 20`).join(" ")} H 578"/>`
        : Array.from({ length: 4 }, (_, f) => `<rect class="rad radcol" x="${579 + f * 13}" y="140" width="9" height="200" rx="4"/>`).join("")}
      <text class="lbl" x="634" y="74" text-anchor="end">${emitterLabel}</text>
    </g>
    ${L("thermostat", 520, 412, this._esc(this._config.thermostat_label), "v-emos")}
  </svg>
  <div class="chips">
    <div class="chip" data-k="comp_hz" id="c-comp"><span class="dot"></span>Compressor</div>
    <div class="chip" data-k="fan_hz" id="c-fan"><span class="dot"></span>Ventilator</div>
    <div class="chip" data-k="flow" id="c-flow"><span class="dot"></span>Circulatie WP</div>
    ${this._sep ? `<div class="chip" data-k="thermostat" id="c-cv"><span class="dot"></span>Circulatiepomp</div>` : ""}
    <div class="chip" data-k="defrost" id="c-def"><span class="dot"></span>Ontdooien</div>
    <div class="chip" data-k="online" id="c-on"><span class="dot"></span>Online</div>
    <div class="chip warn" data-k="fault" id="c-fault"><span class="dot"></span>Storing</div>
    ${this._e.night ? `<div class="chip night" data-k="night" id="c-night"><span class="dot"></span>Nachtstand</div>` : ""}
    ${this._e.boiler ? `<div class="chip warm" data-k="boiler" id="c-boiler"><span class="dot"></span>CV-ketel</div>` : ""}
    ${this._e.health ? `<div class="chip warn" data-k="health" id="c-health"><span class="dot"></span>Gezondheid</div>` : ""}
  </div>
  <div class="grid">
    <div class="stat" data-k="power"><div class="k" data-entity-label="power">Elektrisch</div><div class="v" id="s-pw">–</div></div>
    <div class="stat" data-k="${this._e.heat ? "heat" : "flow"}"><div class="k" data-entity-label="heat">Warmte-afgifte</div><div class="v" id="s-heat">–</div></div>
    <div class="stat" data-k="${this._e.cop ? "cop" : "power"}"><div class="k" data-entity-label="cop">COP (actueel)</div><div class="v" id="s-cop">–</div></div>
    ${this._entityId("energy_today") ? `<div class="stat" data-k="energy_today"><div class="k" data-entity-label="energy_today">Vandaag</div><div class="v" id="s-today">–</div></div>` : ""}
    <div class="stat" data-k="mode"><div class="k" data-entity-label="mode">Modus</div><div class="v" id="s-mode">–</div></div>
    <div class="stat" data-k="curve"><div class="k">Werkstand · stooklijn</div><div class="v" id="s-curve">–</div></div>
    ${this._e.cop_today ? `<div class="stat" data-k="cop_today"><div class="k" data-entity-label="cop_today">COP vandaag</div><div class="v" id="s-copday">–</div></div>` : ""}
    ${this._e.cop_24h ? `<div class="stat" data-k="cop_24h"><div class="k" data-entity-label="cop_24h">Gemiddelde COP (dag)</div><div class="v" id="s-cop24">–</div></div>` : ""}
    ${this._e.advice ? `<div class="stat" data-k="advice"><div class="k" data-entity-label="advice">Advies aanvoer</div><div class="v" id="s-adv">–</div></div>` : ""}
  </div>
</ha-card>`;
    this._root.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation(); const k = el.dataset.k; this._more(k === "dt" ? "supply" : k);
    }));
    this._entityLabels = Array.from(this._root.querySelectorAll("[data-entity-label]"), (element) => ({
      element, key: element.dataset.entityLabel, fallback: element.textContent,
    }));
    this._$ = (id) => this._root.getElementById(id);
  }

  _update() {
    if (!this._hass || !this._root) return;
    for (const { element, key, fallback } of this._entityLabels) {
      const name = this._hass.states[this._infoEntityId(key)]?.attributes.friendly_name || fallback;
      if (element.textContent !== name) element.textContent = name;
    }
    const $ = this._$, svg = $("svg");
    const set = (id, t) => { const el = $(id); if (el && el.textContent !== t) el.textContent = t; };
    const sup = this._num("supply"), ret = this._num("return"), flow = this._num("flow");
    const compHz = this._num("comp_hz"), fanHz = this._num("fan_hz");
    const pwRaw = this._num("power"), pw = /^kw$/i.test(this._unit("power")) ? pwRaw * 1000 : pwRaw;
    const comp = Number.isFinite(compHz) ? compHz > 0 : this._on("compressor");
    const fan = Number.isFinite(fanHz) ? fanHz > 0 : comp;
    const flowing = Number.isFinite(flow) ? flow > 0.5 : comp;
    const defrost = this._on("defrost"), online = this._on("online");
    const faultVal = this._num("fault"), fault = Number.isFinite(faultVal) ? faultVal !== 0 : this._on("fault");
    const power = this._on("power_switch") || !this._st("power_switch");
    const modeS = this._st("mode"), mode = modeS ? modeS.state : "";
    const cooling = this._profile.cooling.includes(mode);

    // cv-pomp: aan zolang de thermostaat vraagt (hvac_action heating/cooling)
    const th = this._st("thermostat");
    const act = th ? String(th.attributes.hvac_action || "").toLowerCase() : "";
    // zonder hvac_action (niet elke thermostaat levert die) afleiden uit stand en temperaturen
    let cvOn = flowing;
    if (th && this._sep) {
      if (act) cvOn = act === "heating" || act === "cooling";
      else {
        const cur = parseFloat(th.attributes.current_temperature), tgt = parseFloat(th.attributes.temperature);
        const stateOn = !["off", "unavailable", "unknown"].includes(String(th.state).toLowerCase());
        cvOn = stateOn && (Number.isFinite(cur) && Number.isFinite(tgt) ? cur < tgt : flowing);
      }
    }

    svg.classList.toggle("comp-on", comp);
    svg.classList.toggle("fan-on", fan);
    svg.classList.toggle("flow-on", flowing);
    svg.classList.toggle("sec-on", cvOn);
    svg.classList.toggle("defrost", defrost);
    svg.classList.toggle("warm", cvOn && !cooling && Number.isFinite(sup) && sup >= 24);
    // rustig draaien: één omwenteling per 4 s, los van de werkelijke snelheid (die staat als waarde erbij)
    if (flowing) svg.style.setProperty("--flow-s", `${Math.max(0.5, Math.min(3, 14 / Math.max(flow || 10, 1))).toFixed(2)}s`);

    const pair = this._pair(sup, ret), cs = pair.s, cr = pair.r, mid = pair.m;
    for (const id of ["p-sup", "f-sup", "p-a", "f-a"]) $(id).style.stroke = cs;
    for (const id of ["p-b", "f-b"]) $(id).style.stroke = mid;
    for (const id of ["p-ret", "f-ret", "p-c", "f-c"]) $(id).style.stroke = cr;
    $("b-top").setAttribute("stop-color", cs); $("b-bot").setAttribute("stop-color", cr);
    this._root.querySelectorAll(".radcol").forEach((r) => { if (r.classList.contains("floorpipe")) r.style.stroke = mid; else r.style.fill = mid; });

    const T = (v) => (Number.isFinite(v) ? `${this._fmt(v, 0)} °C` : "–");
    set("v-buf", T(sup)); set("v-sup", T(sup)); set("v-ret", T(ret));
    set("v-flow", Number.isFinite(flow) ? `${this._fmt(flow, 1)} L/min` : "–");
    set("v-amb", T(this._num("ambient"))); set("v-coil", T(this._num("coil")));
    set("v-exh", T(this._num("exhaust"))); set("v-suc", T(this._num("suction")));
    set("v-hps", T(this._num("hp_sat")));
    set("v-eev", `${this._fmt(this._num("eev"), 0)} ${this._unit("eev", "P")}`);
    set("v-comp", Number.isFinite(compHz) ? `${this._fmt(compHz, 0)} ${this._unit("comp_hz", "Hz")}` : comp ? "aan" : "uit");
    set("v-fan", Number.isFinite(fanHz) ? `${this._fmt(fanHz, 0)} ${this._unit("fan_hz", "Hz")}` : fan ? "aan" : "uit");
    const roomTemperature = this._indoorTemperature();
    const thermostatTarget = parseFloat(th?.attributes.temperature);
    let roomText = "–";
    if (Number.isFinite(roomTemperature)) {
      const current = this._fmt(roomTemperature, 1);
      roomText = Number.isFinite(thermostatTarget) ? `${current}° → ${this._fmt(thermostatTarget, 1)}°` : `${current} °C`;
    }
    set("v-emos", roomText);
    set("v-set", T(this._num("setpoint")));
    const dt = sup - ret;
    set("v-dt", Number.isFinite(dt) ? `${this._fmt(dt, 1)} K` : "–");

    // warmte = debiet (L/min) / 60 × 4,186 kJ/kgK × ΔT  → kW
    const heatOwn = Number.isFinite(flow) && Number.isFinite(dt) && flowing ? (flow / 60) * 4.186 * Math.abs(dt) : NaN;
    const heatExt = this._e.heat ? this._num("heat") * (/^w$/i.test(this._unit("heat")) ? 0.001 : 1) : NaN;
    const heat = Number.isFinite(heatExt) ? heatExt : heatOwn;
    set("s-pw", Number.isFinite(pw) ? (pw >= 1000 ? `${this._fmt(pw / 1000, 2)} kW` : `${this._fmt(pw, 0)} W`) : "–");
    set("s-heat", Number.isFinite(heat) ? `${this._fmt(heat, 2)} kW` : "–");
    const cop = this._e.cop ? this._num("cop") : comp && Number.isFinite(heat) && pw > 150 ? heat / (pw / 1000) : NaN;
    set("s-cop", Number.isFinite(cop) && cop < 12 ? this._fmt(cop, 1) : "–");
    set("s-today", `${this._fmt(this._num("energy_today"), 2)} kWh`);
    set("s-mode", mode ? this._profile.modes[mode] ?? mode : "–");
    const wm = this._st("work_mode"), cv = this._st("curve");
    const workMode = wm ? this._profile.workModes?.[wm.state] ?? HPM_WORK_NL[wm.state] ?? wm.state : null;
    set("s-curve", [workMode, cv?.state].filter(Boolean).join(" · ") || "–");
    set("s-copday", this._fmt(this._num("cop_today"), 2));
    set("s-cop24", this._fmt(this._num("cop_24h"), 2));
    set("s-adv", T(this._num("advice")));
    const night = this._e.night ? this._on("night") : false;
    const boiler = this._e.boiler ? this._on("boiler") : false;
    const health = this._e.health ? this._on("health") : false;
    svg.classList.toggle("boiler-on", boiler);

    const chip = (id, on) => $(id) && $(id).classList.toggle("on", on);
    chip("c-comp", comp); chip("c-fan", fan); chip("c-flow", flowing); chip("c-cv", cvOn);
    chip("c-def", defrost); chip("c-on", online); chip("c-fault", fault);
    chip("c-night", night); chip("c-boiler", boiler); chip("c-health", health);

    let txt = "Stand-by", cls = "";
    if (this._e.online && !online) txt = this._st("online") ? "Geen verbinding" : "Geen gegevens";
    else if (!power) txt = "Uit";
    else if (fault) { txt = `Storing (${this._fmt(faultVal, 0)})`; cls = "fault"; }
    else if (defrost) { txt = "Ontdooien"; cls = "defrost"; }
    else if (comp && cooling) { txt = `Koelen · ${this._fmt(compHz, 0)} Hz`; cls = "cool"; }
    else if (comp) { txt = `Verwarmen · ${this._fmt(compHz, 0)} Hz${night ? " · nacht" : ""}`; cls = "heat"; }
    else if (flowing) txt = "Circulatie (compressor uit)";
    set("status", txt); $("status").className = `status ${cls}`;
    for (const c of ["heat", "cool", "defrost", "fault"]) svg.classList.toggle(`st-${c}`, cls === c);
  }
}
const ADLAR_CARD_TYPE = "adlar-heatpump-card";
if (!customElements.get(ADLAR_CARD_TYPE)) customElements.define(ADLAR_CARD_TYPE, AdlarHeatpumpCard);
window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === ADLAR_CARD_TYPE)) {
  window.customCards.push({
    type: ADLAR_CARD_TYPE,
    name: "Adlar Castra Heatpump",
    description: "Geanimeerde kaart voor Aurora I/II Modbus, Aurora I/II Tuya en Aurora III Modbus",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}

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
