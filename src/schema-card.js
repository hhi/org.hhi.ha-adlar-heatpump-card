/* Processchema: kernwaarden, energiebalans en het schema van koudemiddel- en waterkring.
 * Overgezet uit het processchema van de Homey-app Adlar Castra Warmtepomp, van dezelfde maker.
 */
class AdlarHeatpumpSchemaCard extends AdlarBaseCard {
  getCardSize() { return 16; }
  getGridOptions() { return { columns: "full", rows: "auto", min_columns: 6 }; }
  set hass(hass) {
    this._hass = hass;
    this._resolveEntities();
    if (!this._root) this._render();
    this._update();
  }

  // ── Bouwstenen ──────────────────────────────────────────────────────────────
  // eerste regel: naam met toelichting; tweede regel: de waarde
  _tile(role, color, label, id, sub, extra = "") {
    return `<div class="tile click" data-k="${role}" style="--c:var(--${color})"><div class="line"><span class="k">${label}</span>${sub}</div><div class="line"><span class="big" id="${id}">–</span>${extra}</div></div>`;
  }
  _sub(role, id) { return `<span class="sub" data-k="${role}" id="${id}"></span>`; }
  _box(x, y, w, h, color, rx = 10) {
    return `<rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="stroke:var(--${color})"/>`;
  }
  _title(x, y, text, anchor = "middle") { return `<text class="ttl" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`; }
  _value(role, id, x, y, cls = "val", anchor = "middle") {
    return `<text class="${cls} click" data-k="${role}" id="${id}" x="${x}" y="${y}" text-anchor="${anchor}">–</text>`;
  }
  // meetpunt op een leiding: naam met waarde
  _tag(role, id, x, y, w, color, label) {
    return `<g class="click" data-k="${role}">${this._box(x, y, w, 40, color, 6)}<text class="lbl" x="${x + w / 2}" y="${y + 15}" text-anchor="middle">${label}</text><text class="val" id="${id}" x="${x + w / 2}" y="${y + 32}" text-anchor="middle">–</text></g>`;
  }
  _row(role, id, x1, x2, y, label) {
    return `<g class="click" data-k="${role}"><text class="row" id="${id}-l" x="${x1}" y="${y}">${label}</text><text class="row strong" id="${id}" x="${x2}" y="${y}" text-anchor="end">–</text></g>`;
  }
  _pipe(id, color, d, width = 5) { return `<path class="pipe" id="${id}" d="${d}" style="stroke:var(--${color});stroke-width:${width}"/>`; }
  _arrow(x, y, angle, color) {
    return `<path class="arrow" d="M-6 -6 L6 0 L-6 6 Z" transform="translate(${x} ${y}) rotate(${angle})" style="fill:var(--${color})"/>`;
  }

  _statusRows() {
    // De integratie kent deze sensor vanaf 0.4.0
    const oilReturn = this._e.oil_return ? [["oil_return", "Olieretour"]] : [];
    const rows = {
      modbus: [["backwater", "Circulatie"], ["antifreeze", "Vorstbeveiliging"], ["sterilization", "Sterilisatie"], ...oilReturn],
      tuya: [["backwater", "Retourwater"], ["work_mode", "Werkstand"], ["defrost_count", "Ontdooicycli (24 uur)"]],
      aurora3: [["backup_heater", "Bijverwarming geforceerd"], ["antifreeze", "Vorstbeveiliging"], ["sterilization", "Sterilisatie"], ...oilReturn],
    };
    return rows[this._config.driver ?? "modbus"];
  }

  _controlRows() {
    // De integratie kent de waterregeling vanaf 0.4.0, en alleen bij Aurora I/II via Modbus
    const waterControl = this._e.water_control ? [["water_control", "s-water", "Geregeld op"]] : [];
    return [
      ["thermostat", "s-room", "Binnen"], ["indoor_target", "s-roomt", "Gewenst binnen"], ...waterControl,
      ["setpoint", "s-set", "Doel water"], ["simulated_target", "s-sim", "Berekend doel"],
      ["building_c", "s-c", "Thermische massa"], ["building_ua", "s-ua", "Warmteverlies"],
      ["building_tau", "s-tau", "Tijdconstante"], ["building_model", "s-conf", "Zekerheid model"],
    ];
  }

  _render() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const has = (role) => Object.hasOwn(this._profile.entities, role);
    const evi = has("econ_in"), pressures = has("high_pressure");
    const statusRows = this._statusRows(), rowHeight = statusRows.length > 3 ? 20 : 22;
    const controlRows = this._controlRows();
    this._root.innerHTML = `
<style>
  :host{display:block;
    --hot:#ef4444;--liquid:#f59e0b;--evi:#a855f7;--twophase:#14b8a6;--suction:#38bdf8;--supply:#f97316;--return:#3b82f6;
    --power:#eab308;--ok:#22c55e;--air:#0ea5e9;--room:#a855f7;--line:var(--divider-color,#cbd5e1);
    --fg:var(--primary-text-color,#1e293b);--muted:var(--secondary-text-color,#64748b);
    --surface:var(--card-background-color,#fff);--soft:var(--secondary-background-color,#f1f5f9)}
  ha-card{padding:12px;overflow:hidden;color:var(--fg)}
  .click{cursor:pointer}
  .nolink{cursor:default!important}
  .head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
  .title{font-size:1.2rem;font-weight:600}
  .pills{display:flex;flex-wrap:wrap;gap:6px}
  .pill{font-size:.82rem;padding:4px 10px;border-radius:999px;background:var(--soft);white-space:nowrap}
  .pill.heat{background:rgba(249,115,22,.2)}
  .pill.cool,.pill.defrost{background:rgba(59,130,246,.2)}
  .pill.fault{background:rgba(239,68,68,.25)}
  .top{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:8px;margin-bottom:8px}
  .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(max(130px,30%),1fr));gap:8px}
  .tile{position:relative;display:flex;flex-direction:column;justify-content:center;background:var(--soft);border-left:4px solid var(--c);border-radius:10px;padding:6px 10px 8px;min-width:0;overflow:hidden}
  .line{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:0 8px}
  .tile .k,.tile .sub{font-size:.75rem;color:var(--muted)}
  .tile .big{font-size:1.25rem;font-weight:700;overflow-wrap:anywhere}
  .bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:var(--line)}
  .bar div{height:100%;width:0;background:var(--c);transition:width .6s}
  .balance{background:var(--soft);border-radius:10px;padding:6px 10px}
  .balance .k{font-size:.75rem;color:var(--muted);display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 12px;margin-bottom:4px}
  svg{display:block;width:100%;height:auto;font-family:var(--ha-font-family-body,var(--paper-font-body1_-_font-family,sans-serif))}
  .balance svg{max-height:100px}
  .scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;container-type:inline-size}
  /* Past in het venster: 345px is de kop van Home Assistant, de knoppenrij en alles in de kaart rond het schema */
  .scroll svg{max-height:max(420px,calc(100vh - 345px));max-height:max(420px,calc(100dvh - 345px))}
  /* Op een telefoon zou de tekst onleesbaar worden; daar schuif je het schema opzij */
  @container (max-width:699px){.scroll svg{min-width:900px}}
  text{fill:var(--fg)}
  .zone{fill:var(--soft);stroke:var(--line);stroke-width:1.2}
  .zonelbl{font-size:12px;font-weight:600;letter-spacing:.08em;fill:var(--muted)}
  .box{fill:var(--surface);stroke-width:1.8}
  .ttl{font-size:13px;font-weight:700}
  .lbl{font-size:11px;fill:var(--muted)}
  .val{font-size:14px;font-weight:700}
  .huge{font-size:24px;font-weight:700}
  .large{font-size:20px;font-weight:700}
  .row{font-size:12.5px;fill:var(--muted)}
  .row.strong{font-weight:700;fill:var(--fg)}
  .click:hover .val,.val.click:hover,.huge.click:hover,.click:hover .strong{text-decoration:underline}
  .pipe{fill:none;stroke-linecap:butt;stroke-linejoin:round;stroke-dasharray:14 8;opacity:.3}
  .arrow{stroke:none;opacity:.45}
  .ref-on .refrigerant .pipe,.water-on .water .pipe.used,.dhw-on .dhw .pipe{opacity:1;animation:dash 1.2s linear infinite}
  .ref-on .refrigerant .arrow,.water-on .water .arrow{opacity:1}
  .fan{transform-origin:120px 668px;transform-box:view-box}
  .fan-on .fan{animation:spin 3s linear infinite}
  .pumpwheel{transform-origin:898px 595px;transform-box:view-box}
  .water-on .pumpwheel{animation:spin 2s linear infinite}
  .legend{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:6px;font-size:.75rem;color:var(--muted)}
  .legend span::before{content:"";display:inline-block;width:16px;height:4px;border-radius:2px;background:var(--c);margin-right:5px;vertical-align:middle}
  .flowband{opacity:.65;transition:d .6s}
  .idle .flowband{opacity:.18}
  @keyframes dash{to{stroke-dashoffset:-22}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<ha-card>
  <div class="head"><div class="title">${this._esc(this._config.title)}</div>
    <div class="pills"><span class="pill" id="p-status">–</span><span class="pill click" data-k="mode" id="p-mode">–</span><span class="pill click" data-k="${has("curve") ? "curve" : "work_mode"}" id="p-work">–</span></div>
  </div>
  <div class="top">
    <div class="tiles">
      ${this._tile("cop", "ok", "COP nu", "k-cop", this._sub("cop_24h", "k-cop24"), this._sub("scop", "k-scop"))}
      ${this._tile("comp_hz", "air", "Compressor", "k-comp", has("comp_target") ? this._sub("comp_target", "k-compt") : this._sub("current", "k-compt"), '<div class="bar"><div id="k-compbar"></div></div>')}
      ${this._tile("flow", "twophase", "Debiet", "k-flow", this._sub("dt", "k-dt"), '<div class="bar"><div id="k-flowbar"></div></div>')}
      ${this._tile("supply", "supply", "Aanvoer / retour", "k-water", this._sub("setpoint", "k-set"))}
      ${this._tile("ambient", "suction", "Buiten", "k-amb", this._sub("fan_hz", "k-fan"))}
      ${this._tile("thermostat", "room", "Binnen", "k-room", this._sub("indoor_target", "k-roomt"))}
    </div>
    <div class="balance"><div class="k"><span>Energiebalans</span><span id="b-note"></span><span id="b-price"></span><span class="click" data-k="cost_hour" id="b-cost"></span></div>
      <svg id="balance" viewBox="0 0 640 104" role="img" aria-label="Energiebalans">
        <path class="flowband" id="b-env" style="fill:var(--air)"/><path class="flowband" id="b-el" style="fill:var(--power)"/>
        <path class="flowband" id="b-out" style="fill:var(--supply)"/>
        <g class="click" data-k="ambient">${this._box(4, 4, 220, 44, "air", 8)}${this._title(16, 31, "Uit de buitenlucht", "start")}<text class="large" id="b-envv" x="212" y="33" text-anchor="end">–</text></g>
        <g class="click" data-k="power">${this._box(4, 56, 220, 44, "power", 8)}${this._title(16, 83, "Elektrisch", "start")}<text class="large" id="b-elv" x="212" y="85" text-anchor="end">–</text></g>
        <g class="click" data-k="cop">${this._box(308, 20, 64, 64, "ok", 8)}${this._title(340, 44, "COP")}<text class="val" id="b-cop" x="340" y="68" text-anchor="middle" style="font-size:18px">–</text></g>
        <g class="click" data-k="heat">${this._box(456, 12, 180, 80, "supply", 8)}<text class="ttl" id="b-outl" x="468" y="33">Warmte-afgifte</text><text class="large" id="b-outv" x="468" y="58">–</text><text class="lbl" id="b-outs" x="468" y="80"></text></g>
      </svg>
    </div>
  </div>
  <div class="scroll"><svg id="svg" viewBox="40 414 1400 608" role="img" aria-label="Processchema van de warmtepomp">
    <rect class="zone" x="44" y="418" width="600" height="600" rx="12"/><text class="zonelbl" x="62" y="444">KOUDEMIDDELKRING</text>
    <rect class="zone" x="756" y="418" width="680" height="600" rx="12"/><text class="zonelbl" x="774" y="444">WATERKRING EN WONING</text>

    <g class="refrigerant">
      ${this._pipe("r-suc", "suction", "M155 595 V515 H270")}${this._arrow(155, 550, -90, "suction")}
      ${this._pipe("r-dis", "hot", "M450 515 H700 V545")}${this._arrow(625, 515, 0, "hot")}
      ${this._pipe("r-liq", "liquid", evi ? "M700 815 V835 H460 V925 H430" : "M700 815 V925 H430")}${this._arrow(570, evi ? 835 : 925, 180, "liquid")}
      ${this._pipe("r-two", "twophase", "M305 925 H155 V795")}${this._arrow(225, 925, 180, "twophase")}${this._arrow(155, 850, -90, "twophase")}
      ${evi ? `${this._pipe("r-evi1", "liquid", "M530 835 V725 H495", 3)}${this._pipe("r-evi2", "evi", "M375 665 V564", 3)}${this._arrow(375, 640, -90, "evi")}` : ""}
    </g>
    ${this._tag("suction", "s-suc", 164, 464, 96, "suction", "Zuiggas")}
    ${this._tag("exhaust", "s-exh", 486, 464, 110, "hot", "Persgas")}

    ${this._box(270, 464, 180, 100, "air", 12)}
    <circle cx="308" cy="514" r="24" class="box" style="stroke:var(--air)"/><path d="M294 526 L302 498 H314 L322 526 Z" fill="none" style="stroke:var(--air)" stroke-width="2"/>
    ${this._title(390, 486, "Compressor")}
    ${this._value("comp_hz", "s-comp", 390, 514, "huge")}
    ${has("comp_target") ? this._value("comp_target", "s-compt", 390, 533, "lbl") : ""}
    ${has("ipm") ? this._value("ipm", "s-ipm", 390, 551, "lbl") : this._value(has("comp_amps") ? "comp_amps" : "current", "s-amp", 390, 551, "lbl")}

    ${this._box(70, 595, 170, 200, "suction")}
    ${this._title(155, 618, "Verdamper")}
    <circle cx="120" cy="668" r="30" class="box" style="stroke:var(--line)"/>
    <g class="fan">${[0, 120, 240].map((a) => `<ellipse cx="120" cy="652" rx="6" ry="12" style="fill:var(--suction)" transform="rotate(${a} 120 668)"/>`).join("")}<circle cx="120" cy="668" r="5" style="fill:var(--fg)"/></g>
    <rect x="164" y="638" width="56" height="60" rx="4" class="box" style="stroke:var(--suction)"/>${[176, 188, 200, 212].map((x) => `<line x1="${x}" y1="644" x2="${x}" y2="692" style="stroke:var(--suction)" stroke-width="2"/>`).join("")}
    ${this._value("fan_hz", "s-fan", 155, 722)}
    ${this._row("ambient", "s-amb", 82, 228, 742, "Buitenlucht")}
    ${this._row("coil", "s-coil", 82, 228, 761, "Buitenspoel")}
    ${this._row("defrost", "s-def", 82, 228, 780, "Ontdooien")}

    ${evi ? `${this._box(272, 665, 223, 120, "evi")}
    ${this._title(383, 687, "EVI-economizer")}
    ${this._row("econ_in", "s-ein", 286, 481, 710, "Inlaat")}
    ${this._row("econ_out", "s-eout", 286, 481, 730, "Uitlaat")}
    ${this._row("evi", "s-evi", 286, 481, 750, "EVI-klep")}
    <text class="lbl" x="383" y="772" text-anchor="middle">dampinjectie naar de compressor</text>
    ${this._box(252, 578, 112, 62, "line", 6)}<text class="lbl" x="308" y="593" text-anchor="middle">Verzadiging</text>
    ${this._row("hp_sat", "s-hps", 260, 356, 611, "Hoog")}${this._row("lp_sat", "s-lps", 260, 356, 630, "Laag")}` : ""}
    ${pressures ? `${this._box(290, 665, 200, 88, "line")}${this._title(390, 687, "Druk")}
    ${this._row("high_pressure", "s-hp", 304, 476, 712, "Hogedruk")}${this._row("low_pressure", "s-lp", 304, 476, 734, "Lagedruk")}` : ""}

    <text class="lbl" id="s-reverse" x="344" y="1002" text-anchor="middle"></text>
    ${this._box(305, 880, 125, 90, "twophase")}
    <path d="M347 895 L367 907 L347 919 Z M387 895 L367 907 L387 919 Z" style="fill:var(--twophase)"/>
    <text class="lbl" x="367" y="937" text-anchor="middle">Expansieventiel</text>
    ${this._value("eev", "s-eev", 367, 957)}

    ${this._box(640, 545, 120, 270, "line", 12)}
    ${this._title(700, 568, "Condensor")}
    ${[["668", "hot"], ["684", "liquid"], ["716", "supply"], ["732", "return"]].map(([x, c]) => `<line x1="${x}" y1="586" x2="${x}" y2="735" style="stroke:var(--${c})" stroke-width="3" opacity=".7"/>`).join("")}
    <line x1="700" y1="586" x2="700" y2="735" style="stroke:var(--line)" stroke-width="2" stroke-dasharray="4 4"/>
    ${has("plate_hx") ? this._value("plate_hx", "s-hx", 700, 763) : ""}
    <text class="lbl" id="s-heatl" x="700" y="783" text-anchor="middle">afgifte</text>${this._value("heat", "s-heat", 700, 801)}

    <g class="water">
      ${this._pipe("w-sup", "supply", "M760 595 H985").replace('class="pipe"', 'class="pipe used"')}${this._arrow(842, 595, 0, "supply")}${this._arrow(948, 595, 0, "supply")}
      ${this._pipe("w-cv", "supply", "M1029 595 H1080 V705 H1128")}${this._arrow(1080, 655, 90, "supply")}
      ${this._pipe("w-ret", "return", "M1128 765 H760").replace('class="pipe"', 'class="pipe used"')}${this._arrow(1080, 765, 180, "return")}${this._arrow(830, 765, 180, "return")}
      <g class="dhw">${this._pipe("w-dhw1", "supply", "M1007 573 V520 H1128", 3)}${this._pipe("w-dhw2", "return", "M1128 565 H1055 V765", 3)}</g>
    </g>
    ${this._tag("supply", "s-sup", 768, 540, 100, "supply", "Aanvoer")}
    ${this._tag("return", "s-ret", 768, 780, 100, "return", "Retour")}
    <g class="click" data-k="${has("pump_pwm") ? "pump_pwm" : "flow"}"><circle cx="898" cy="595" r="22" class="box" style="stroke:var(--ok)"/>
      <g class="pumpwheel"><path d="M888 583 L912 595 L888 607 Z" style="fill:var(--ok)"/></g>
      <text class="lbl" x="898" y="634" text-anchor="middle">Pomp</text><text class="val" id="s-pump" x="898" y="651" text-anchor="middle"></text></g>
    <g class="click" data-k="${has("dhw_active") ? "dhw_active" : "mode"}">${this._box(985, 573, 44, 44, "liquid", 7)}<text class="ttl" x="1007" y="600" text-anchor="middle">3-weg</text>
      <text class="lbl" x="1007" y="634" text-anchor="middle">Bedrijf</text><text class="val" id="s-valve" x="1007" y="651" text-anchor="middle">–</text></g>
    <g class="click" data-k="flow">${this._box(900, 742, 110, 46, "twophase", 8)}<text class="lbl" x="955" y="759" text-anchor="middle">Debiet</text><text class="val" id="s-flow" x="955" y="778" text-anchor="middle">–</text></g>

    ${this._box(772, 855, 336, 139, "line")}
    ${this._title(790, 879, "Bedrijf en beveiliging", "start")}
    ${statusRows.map(([role, label], i) => this._row(role, `s-row${i}`, 790, 1092, 904 + i * rowHeight, label)).join("")}
    ${this._row("fault", "s-fault", 790, 1092, 904 + statusRows.length * rowHeight, "Storingen")}

    ${this._box(1128, 470, 292, 150, "liquid")}
    <linearGradient id="tank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ea580c" stop-opacity=".85"/><stop offset=".65" stop-color="#d97706" stop-opacity=".5"/><stop offset="1" stop-color="#0284c7" stop-opacity=".55"/></linearGradient>
    <rect x="1146" y="488" width="54" height="112" rx="14" fill="url(#tank)" style="stroke:var(--liquid)" stroke-width="1.8"/>
    <path d="M1155 518 H1188 A6 6 0 0 1 1188 530 H1160 A6 6 0 0 0 1160 542 H1188 A6 6 0 0 1 1188 554 H1155" fill="none" stroke="#fff" stroke-width="2"/>
    ${this._title(1216, 492, pressures ? "Tapwater en buffer" : "Tapwater", "start")}
    ${this._value("dhw_temp", "s-dhw", 1216, 521, "huge", "start")}
    ${this._row("setpoint_dhw", "s-dhws", 1216, 1406, 545, "Doel")}
    ${has("dhw_return") ? this._row("dhw_return", "s-dhwr", 1216, 1406, 565, "Retour") : ""}
    ${has("dhw_curve") ? this._row("dhw_curve", "s-dhwc", 1216, 1406, has("dhw_return") ? 585 : 565, "Tapwatercurve") : ""}
    ${pressures ? this._row("buffer_temp", "s-buf", 1216, 1406, 565, "Buffervat") + this._row("total_outlet", "s-tot", 1216, 1406, 585, "Totale aanvoer") : ""}

    ${this._box(1128, 645, 292, 349, "room")}
    ${this._title(1146, 669, "Woning", "start")}
    ${this._box(1146, 682, 256, 86, "supply", 8)}
    <text class="lbl" x="1160" y="700">Afgifte</text>
    ${this._row("supply", "s-emits", 1160, 1388, 719, "Aanvoer")}${this._row("return", "s-emitr", 1160, 1388, 737, "Retour")}
    <path d="M1160 750 H1384 A4 4 0 0 1 1384 758 H1160" fill="none" style="stroke:var(--supply)" stroke-width="2" opacity=".75"/>
    ${this._title(1146, 794, "Regeling en gebouwmodel", "start")}
    ${controlRows.map(([role, id, label], i) => this._row(role, id, 1146, 1402, 816 + (i * 147) / (controlRows.length - 1), label)).join("")}
    <rect x="1146" y="973" width="256" height="6" rx="3" style="fill:var(--line)"/><rect id="s-confbar" x="1146" y="973" width="0" height="6" rx="3" style="fill:var(--room)"/>
  </svg></div>
  <div class="legend">
    <span style="--c:var(--hot)">Persgas</span><span style="--c:var(--liquid)">Vloeistof</span>${evi ? '<span style="--c:var(--evi)">Dampinjectie</span>' : ""}
    <span style="--c:var(--twophase)">Na het expansieventiel</span><span style="--c:var(--suction)">Zuiggas</span><span style="--c:var(--supply)">Aanvoer</span><span style="--c:var(--return)">Retour</span>
  </div>
</ha-card>`;
    this._root.querySelectorAll("[data-k]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation(); this._more(el.dataset.k);
    }));
    this._$ = (id) => this._root.getElementById(id);
  }

  // Getal met de eenheid van Home Assistant
  _quantity(role, digits = 1, unit = "") {
    const v = this._num(role);
    return Number.isFinite(v) ? `${this._fmt(v, digits)} ${this._unit(role, unit)}`.trim() : "–";
  }
  // "tapwater", "cv" of bij een gecombineerde modus "beide": dan is niet bekend welke van de twee nu loopt
  _operation(mode) {
    if (this._e.dhw_active) return this._text("dhw_active", null) === null ? null : this._on("dhw_active") ? "tapwater" : "cv";
    if (!Object.hasOwn(this._profile.modes, mode)) return null;
    if (this._profile.hotWater.includes(mode)) return "tapwater";
    return this._profile.hotWaterCombined.includes(mode) ? "beide" : "cv";
  }
  _faultText(live) {
    if (!Number.isFinite(live.faultVal)) return "–";
    if (!live.fault) return "Geen";
    const text = this._text("fault_text", "") || `Code ${this._fmt(live.faultVal, 0)}`;
    return text.length > 28 ? `${text.slice(0, 27)}…` : text;
  }

  _update() {
    if (!this._hass || !this._root) return;
    this._markLinks();
    const $ = this._$, live = this._live();
    const { sup, ret, dt, flow, compHz, pw, comp, fan, flowing, defrost, mode, cooling, heat, cop, status } = live;
    const set = (id, text) => { const el = $(id); if (el && el.textContent !== text) el.textContent = text; };
    const T = (role) => { const v = this._num(role); return Number.isFinite(v) ? `${this._fmt(v, 1)} °C` : "–"; };
    const labelled = (label, text) => (text === "–" ? "" : `${label} ${text}`);

    set("p-status", status.txt); $("p-status").className = `pill ${status.cls}`;
    set("p-mode", this._modeText(mode));
    set("p-work", [this._workMode(), this._text("curve", null)].filter(Boolean).join(" · ") || "–");

    // kernwaarden
    const room = this._indoorTemperature(), roomText = Number.isFinite(room) ? `${this._fmt(room, 1)} °C` : "–";
    const compText = Number.isFinite(compHz) ? `${this._fmt(compHz, 0)} ${this._unit("comp_hz", "Hz")}` : "–";
    set("k-cop", this._fmt(cop, 2));
    set("k-cop24", labelled("24 uur", this._fmt(this._num("cop_24h"), 2)));
    set("k-scop", labelled("SCOP", this._fmt(this._num("scop"), 2)));
    set("k-comp", compText);
    set("k-compt", this._profile.entities.comp_target ? labelled("doel", this._quantity("comp_target", 0, "Hz")) : labelled("stroom", this._quantity("current", 1, "A")));
    $("k-compbar").style.width = `${Math.max(0, Math.min(100, ((compHz || 0) / 90) * 100))}%`;
    set("k-flow", this._quantity("flow", 1, "L/min"));
    set("k-dt", Number.isFinite(dt) ? `ΔT ${this._fmt(dt, 1)} K` : "");
    $("k-flowbar").style.width = `${Math.max(0, Math.min(100, ((flow || 0) / 30) * 100))}%`;
    set("k-water", Number.isFinite(sup) || Number.isFinite(ret) ? `${this._fmt(sup, 1)}° / ${this._fmt(ret, 1)}°` : "–");
    const setpointLabel = this._setpointLabel();
    set("k-set", labelled(setpointLabel.toLowerCase(), T("setpoint")));
    set("k-amb", T("ambient"));
    set("k-fan", labelled("ventilator", this._fanSpeed()));
    set("k-room", roomText);
    set("k-roomt", labelled("gewenst", T("indoor_target")));

    this._updateBalance(set, { comp, compHz, cooling, defrost, dt, heat, pw, cop, flow });

    // koudemiddelkring
    set("s-suc", T("suction")); set("s-exh", T("exhaust")); set("s-comp", compText);
    set("s-compt", labelled("doel", this._quantity("comp_target", 0, "Hz")));
    set("s-ipm", labelled("elektronica", T("ipm")));
    set("s-amp", labelled("stroom", this._quantity(this._profile.entities.comp_amps ? "comp_amps" : "current", 1, "A")));
    set("s-fan", this._fanSpeed(true)); set("s-amb", T("ambient")); set("s-coil", T("coil"));
    set("s-def", this._text("defrost", null) === null ? "–" : defrost ? "Actief" : "Nee");
    set("s-ein", T("econ_in")); set("s-eout", T("econ_out")); set("s-hps", T("hp_sat")); set("s-lps", T("lp_sat"));
    set("s-evi", this._steps("evi")); set("s-eev", this._steps("eev"));
    set("s-hp", this._quantity("high_pressure", 0, "kPa")); set("s-lp", this._quantity("low_pressure", 0, "kPa"));
    set("s-hx", T("plate_hx"));
    set("s-heat", Number.isFinite(heat) ? `${this._fmt(heat, 2)} kW` : "–");

    set("s-heatl", cooling ? "koelvermogen" : "afgifte");
    set("s-reverse", comp && (cooling || defrost) ? "Getekend in verwarmingsstand; bij koelen en ontdooien loopt deze kring andersom" : "");

    // waterkring
    const operation = this._operation(mode);
    set("s-sup", T("supply")); set("s-ret", T("return")); set("s-flow", this._quantity("flow", 1, "L/min"));
    const pwm = this._num("pump_pwm");
    set("s-pump", Number.isFinite(pwm) ? `${this._fmt(pwm, 0)} %` : Number.isFinite(flow) || Number.isFinite(compHz) ? (flowing ? "aan" : "uit") : "–");
    set("s-valve", { tapwater: "Tapwater", cv: cooling ? "Koelen" : "Cv", beide: "Cv + tapwater" }[operation] ?? "–");
    this._statusRows().forEach(([role], i) => set(`s-row${i}`, role === "work_mode" ? this._workMode() ?? "–" : this._text(role)));
    set("s-fault", this._faultText(live));
    set("s-dhw", T("dhw_temp")); set("s-dhws", T("setpoint_dhw")); set("s-dhwr", T("dhw_return")); set("s-dhwc", this._text("dhw_curve"));
    set("s-buf", T("buffer_temp")); set("s-tot", T("total_outlet"));

    // woning
    set("s-emits", T("supply")); set("s-emitr", T("return"));
    set("s-room", roomText); set("s-roomt", T("indoor_target")); set("s-set", T("setpoint")); set("s-set-l", setpointLabel); set("s-water", this._text("water_control")); set("s-sim", T("simulated_target"));
    set("s-c", this._quantity("building_c", 1)); set("s-ua", this._quantity("building_ua", 2));
    const tau = this._num("building_tau"); set("s-tau", Number.isFinite(tau) ? `${this._fmt(tau, 1)} uur` : "–");
    const confidence = Number(this._json("building_model")?.learning?.confidence ?? NaN);
    set("s-conf", Number.isFinite(confidence) ? `${this._fmt(confidence, 0)} %` : "–");
    $("s-confbar").setAttribute("width", String(Math.max(0, Math.min(256, (confidence || 0) * 2.56))));

    const svg = $("svg");
    svg.classList.toggle("ref-on", comp);
    svg.classList.toggle("fan-on", fan);
    svg.classList.toggle("water-on", flowing);
    svg.classList.toggle("dhw-on", flowing && operation === "tapwater");
    $("w-cv").classList.toggle("used", operation !== "tapwater");
  }

  _updateBalance(set, { comp, compHz, cooling, defrost, dt, heat, pw, cop, flow }) {
    const kw = (v) => (Number.isFinite(v) ? `${this._fmt(v, 2)} kW` : "–");
    const electric = pw / 1000;
    // De som bron + stroom = warmte klopt alleen als de pomp het water verwarmt.
    const heating = comp && !cooling && !defrost && dt > 0 && heat > 0 && Number.isFinite(electric);
    const source = heating ? Math.max(0, heat - electric) : NaN;
    const share = heating ? source / Math.max(heat, electric) : 0.5;
    const height = 52, top = 52 - height / 2, split = top + height * share;
    const band = (x0, y0, x1, y1, h) => {
      const m = (x0 + x1) / 2;
      return `M${x0} ${y0} C${m} ${y0} ${m} ${y1} ${x1} ${y1} V${y1 + h} C${m} ${y1 + h} ${m} ${y0 + h} ${x0} ${y0 + h} Z`;
    };
    const envH = height * share, elH = height - envH;
    this._$("b-env").setAttribute("d", band(224, 26 - envH / 2, 308, top, envH));
    this._$("b-el").setAttribute("d", band(224, 78 - elH / 2, 308, split, elH));
    this._$("b-out").setAttribute("d", band(372, top, 456, top, height));
    this._$("balance").classList.toggle("idle", !heating);

    set("b-envv", kw(source)); set("b-elv", kw(electric)); set("b-outv", kw(heat));
    set("b-cop", Number.isFinite(cop) ? `×${this._fmt(cop, 2)}` : "–");
    set("b-outl", cooling ? "Koelvermogen" : "Warmte-afgifte");
    set("b-outs", heat > 0 ? `${this._fmt(flow, 1)} L/min × ${this._fmt(Math.abs(dt), 1)} K` : "");
    let note = "";
    if (cooling && comp) note = "Bij koelen is er geen warmtebalans";
    else if (defrost) note = "Tijdens het ontdooien is er geen warmtebalans";
    else if (compHz === 0) note = "De compressor staat uit";
    set("b-note", note);
    const price = this._num("price_now");
    set("b-price", Number.isFinite(price) && heating && cop > 0 ? `€ ${this._fmt(price, 2)} per kWh stroom → € ${this._fmt(price / cop, 3)} per kWh warmte` : "");
    set("b-cost", Number.isFinite(price) && Number.isFinite(electric) ? `Nu € ${this._fmt(price * electric, 2)} per uur` : "");
  }
}

const ADLAR_SCHEMA_CARD_TYPE = "adlar-heatpump-schema-card";
if (!customElements.get(ADLAR_SCHEMA_CARD_TYPE)) customElements.define(ADLAR_SCHEMA_CARD_TYPE, AdlarHeatpumpSchemaCard);
if (!window.customCards.some((card) => card.type === ADLAR_SCHEMA_CARD_TYPE)) {
  window.customCards.push({
    type: ADLAR_SCHEMA_CARD_TYPE,
    name: "Adlar Castra Heatpump processchema",
    description: "Kernwaarden, energiebalans en schema van koudemiddel- en waterkring",
    documentationURL: "https://github.com/hhi/org.hhi.ha-adlar-heatpump-card",
  });
}
