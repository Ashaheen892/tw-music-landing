import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-gw { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px; }
.mu-gw-item { position: relative; display: grid; gap: 8px; }
.mu-gw-item figure { aspect-ratio: 3 / 4; overflow: hidden; background: var(--soft); }
.mu-gw-item img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s; }
.mu-gw-item:hover img { transform: scale(1.04); }
.mu-gw-tag { position: absolute; top: 14px; inset-inline-end: -6px; display: grid; gap: 2px; padding: 8px 14px 8px 22px; background: #f5ecdc; color: #1b1410; clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 50%); box-shadow: 0 6px 12px -6px rgba(0,0,0,.4); }
html[dir="rtl"] .mu-gw-tag { inset-inline-end: auto; inset-inline-start: -6px; padding: 8px 22px 8px 14px; clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 50%, calc(100% - 14px) 100%, 0 100%); }
.mu-gw-tag b { color: #8c1c13; }
.mu-gw-item h3 { font-family: var(--display); font-size: 1.3rem; }
.mu-gw-item small { color: var(--muted); }`;

export default class GearWall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-gear-wall", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), kind: localizedString(row.kind), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    return html`<section id="shop" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-gw">${items.map((row, i) => html`<article class="mu-gw-item mu-rev" style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure>${row.price ? html`<span class="mu-gw-tag"><b>${priceText(row.price)}</b></span>` : nothing}<h3>${row.name}</h3>${row.kind ? html`<small>${row.kind}</small>` : nothing}</article>`)}</div>
        <div style="text-align:center;margin-top:24px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
