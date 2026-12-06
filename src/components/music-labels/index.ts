import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-lb { display: flex; flex-wrap: wrap; justify-content: center; gap: 24px; }
.mu-lb-rec { display: grid; justify-items: center; gap: 10px; width: 150px; color: var(--ink); text-align: center; }
.mu-lb-rec figure { display: grid; place-items: center; width: 140px; aspect-ratio: 1; border-radius: 50%; background: repeating-radial-gradient(circle, #1b1410 0 2px, #2a211b 2px 4px); }
.mu-lb-rec figure > * { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; }
.mu-lb-rec figure span { display: grid; place-items: center; background: #8c1c13; color: #f5ecdc; font-family: var(--display); font-size: 1.6rem; }
.mu-lb-rec small { color: var(--muted); font-size: .78rem; }`;

export default class MusicLabels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-labels", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`<figure>${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<span aria-hidden="true">${row.name.slice(0, 1)}</span>`}</figure>${row.name ? html`<b>${row.name}</b>` : nothing}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-lb">${items.map((row, at) => row.url
          ? html`<a class="mu-lb-rec mu-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="mu-lb-rec mu-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
