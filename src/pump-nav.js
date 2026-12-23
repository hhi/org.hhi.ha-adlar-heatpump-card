/* Knoppenrij tussen de onderdelen van één pomp. Alleen het dashboard gebruikt haar; ze staat niet in de kaartkiezer.
 * Home Assistant kent geen tabbladgroepen: bij meerdere pompen zijn de onderdelen subweergaven zonder eigen tabblad.
 */
class AdlarHeatpumpNav extends HTMLElement {
  setConfig(config) {
    if (!Array.isArray(config.links)) throw new Error("links ontbreekt.");
    this._links = config.links;
    // In een paneel ontbreekt de marge die Home Assistant om badges zet; zo blijft de rij op dezelfde hoogte.
    this._panel = config.panel === true;
    this._render();
  }
  getCardSize() { return 1; }

  _render() {
    if (!this._root) this._root = this.attachShadow({ mode: "open" });
    const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    this._root.innerHTML = `
<style>
  :host{display:block}
  nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:${this._panel ? 12 : 4}px 0 4px}
  a{display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:999px;box-sizing:border-box;text-decoration:none;
    font-size:14px;line-height:20px;color:var(--primary-text-color);background:var(--card-background-color);
    border:1px solid var(--divider-color);--mdc-icon-size:18px}
  a[aria-current]{background:var(--primary-color);border-color:var(--primary-color);color:var(--text-primary-color,#fff)}
  a:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  @media (max-width:600px){
    nav{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:calc(100vw - 24px);margin:0 auto}
    a{flex-direction:column;gap:2px;padding:6px 4px;border-radius:12px;font-size:12px;line-height:16px;text-align:center}
  }
</style>
<nav aria-label="Onderdelen van deze warmtepomp">${this._links.map(({ title, icon, path, active }) =>
    `<a href="${esc(path)}"${active ? ' aria-current="page"' : ""}><ha-icon icon="${esc(icon)}"></ha-icon><span>${esc(title)}</span></a>`).join("")}</nav>`;
    this._root.querySelectorAll("a").forEach((link) => link.addEventListener("click", (ev) => {
      // Een nieuw tabblad of venster openen blijft aan de browser.
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
      ev.preventDefault();
      if (link.hasAttribute("aria-current")) return;
      history.pushState(null, "", link.getAttribute("href"));
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }));
  }
}

const ADLAR_NAV_TYPE = "adlar-heatpump-nav";
if (!customElements.get(ADLAR_NAV_TYPE)) customElements.define(ADLAR_NAV_TYPE, AdlarHeatpumpNav);
