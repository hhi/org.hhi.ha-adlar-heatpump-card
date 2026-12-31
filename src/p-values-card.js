/* P-waarden van Aurora I/II op het tabblad Diagnose, alleen om te bekijken. Alleen het dashboard gebruikt dit blok; het
 * staat niet in de kaartkiezer. De waarden komen uit de actie get_p_parameters van de integratie. Zonder Vernieuwen
 * geeft die wat al gelezen is, zonder verkeer naar de warmtepomp.
 */
const ADLAR_P_ACTION = "get_p_parameters";
const ADLAR_P_MAX_AGE_MS = 60000;

class AdlarHeatpumpPValues extends HTMLElement {
  setConfig(config) {
    if (!config.config_entry_id) throw new Error("config_entry_id ontbreekt.");
    this._config = config;
    this._loadedAt = -Infinity;
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    this._root.innerHTML = `
<style>
  .head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 16px 0}
  .title{font-size:var(--ha-card-header-font-size,24px);line-height:1.5;color:var(--ha-card-header-color,var(--primary-text-color))}
  button{font:inherit;font-size:14px;padding:7px 14px;border-radius:999px;cursor:pointer;color:var(--primary-color);
    background:none;border:1px solid var(--divider-color)}
  button:disabled{color:var(--disabled-text-color);cursor:default}
  button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .note{padding:4px 16px 0;font-size:12px;line-height:16px;color:var(--secondary-text-color)}
  .note.error{color:var(--error-color)}
  .body{padding:4px 16px 16px}
  h3{margin:14px 0 4px;font-size:14px;font-weight:500;color:var(--secondary-text-color)}
  table{width:100%;border-collapse:collapse;font-size:14px;line-height:20px;color:var(--primary-text-color)}
  td{padding:5px 0;vertical-align:top;border-top:1px solid var(--divider-color)}
  td:first-child{width:46px;font-weight:500}
  td:last-child{padding-left:12px;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
  small{display:block;font-size:12px;line-height:16px;color:var(--secondary-text-color)}
</style>
<ha-card>
  <div class="head"><div class="title">P-waarden</div><button id="refresh" type="button">Vernieuwen</button></div>
  <div class="note" id="note" role="status"></div>
  <div class="body" id="body"></div>
</ha-card>`;
    this._root.getElementById("refresh").addEventListener("click", () => this._load(true));
  }
  set hass(hass) {
    this._hass = hass;
    // De stand opnieuw ophalen kost de warmtepomp niets; zo komt een wijziging via Configureren vanzelf in beeld.
    if (Date.now() - this._loadedAt > ADLAR_P_MAX_AGE_MS) this._load(false);
  }
  getCardSize() { return 20; }

  async _load(refresh) {
    if (this._busy) return;
    this._busy = true;
    this._loadedAt = Date.now();
    const button = this._root.getElementById("refresh");
    if (refresh) {
      button.disabled = true;
      this._note("Bezig met lezen uit de warmtepomp…");
    }
    try {
      const { response } = await this._hass.callWS({
        type: "call_service", domain: ADLAR_INTEGRATION, service: ADLAR_P_ACTION, return_response: true,
        service_data: { config_entry_id: this._config.config_entry_id, refresh },
      });
      this._show(response.groups);
      if (refresh) this._refreshNote = this._refreshed(response);
      const known = response.groups.some(({ parameters }) => parameters.some(({ value }) => value !== null));
      if (this._refreshNote) this._note(...this._refreshNote);
      else this._note(known ? "Wijzigen kan bij de integratie: Configureren → P-waarden (installateur)."
        : "Er zijn nog geen waarden gelezen.");
    } catch {
      this._note(refresh ? "Vernieuwen is niet gelukt. Dit zijn de laatst gelezen waarden."
        : "De P-waarden zijn nu niet op te halen.", true);
    } finally {
      this._busy = false;
      button.disabled = false;
    }
  }
  _refreshed({ groups, unread }) {
    const total = groups.reduce((sum, { parameters }) => sum + parameters.length, 0);
    const time = new Date().toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
    if (!unread.length) return [`Opnieuw gelezen om ${time}.`];
    if (unread.length === total) return ["De warmtepomp gaf geen antwoord. Dit zijn de laatst gelezen waarden.", true];
    return [`Opnieuw gelezen om ${time}, behalve ${unread.join(", ")}.`, true];
  }
  _note(text, error = false) {
    const note = this._root.getElementById("note");
    note.textContent = text;
    note.className = error ? "note error" : "note";
  }
  _show(groups) {
    const esc = AdlarBaseCard.prototype._esc;
    const value = ({ value: number, unit }) => (number === null ? "–" : `${number}${unit ? (unit === "%" ? "%" : ` ${unit}`) : ""}`);
    this._root.getElementById("body").innerHTML = groups.map(({ title, parameters }) => `<h3>${esc(title)}</h3><table>${parameters.map(
      (parameter) => `<tr><td>${esc(parameter.label)}</td><td>${esc(parameter.name)}${parameter.meaning ? `<small>${esc(parameter.meaning)}</small>` : ""}</td><td>${esc(value(parameter))}</td></tr>`,
    ).join("")}</table>`).join("");
  }
}

const ADLAR_P_VALUES_TYPE = "adlar-heatpump-p-values";
if (!customElements.get(ADLAR_P_VALUES_TYPE)) customElements.define(ADLAR_P_VALUES_TYPE, AdlarHeatpumpPValues);
