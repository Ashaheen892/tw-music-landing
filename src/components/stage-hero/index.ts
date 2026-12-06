import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-sh { position: relative; overflow: hidden; background: #140f0c; color: #f5ecdc; }
.mu-sh::before { content: ""; position: absolute; top: -10%; inset-inline-end: 18%; width: 520px; height: 120%; background: linear-gradient(180deg, rgba(212,162,76,.35), transparent 80%); clip-path: polygon(42% 0, 58% 0, 100% 100%, 0 100%); }
.mu-sh-in { position: relative; display: grid; gap: 34px; align-items: center; }
@container (min-width: 940px) { .mu-sh-in { grid-template-columns: 1fr 1fr; min-height: 620px; } }
.mu-sh-copy { display: grid; gap: 16px; justify-items: start; }
.mu-sh-title { font-family: var(--display); font-size: clamp(2.8rem, 6.6vw, 5.2rem); line-height: 1.25; }
.mu-sh-title em { font-style: normal; color: #d4a24c; }
.mu-sh-text { color: rgba(245,236,220,.78); max-width: 44ch; }
.mu-sh-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.mu-sh-tags span { padding: 5px 12px; background: rgba(212,162,76,.14); color: #d4a24c; font-size: .86rem; font-weight: 700; }
.mu-sh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.mu-sh-buy strong { font-size: 1.7rem; color: #d4a24c; }
.mu-sh-disc { position: relative; justify-self: center; width: min(100%, 440px); aspect-ratio: 1; border-radius: 50%; padding: 18%; background: repeating-radial-gradient(circle, #1b1410 0 2px, #2a211b 2px 4px); box-shadow: 0 30px 70px -30px #000; animation: mu-spin 14s linear infinite; }
.mu-sh-disc figure { width: 100%; height: 100%; border-radius: 50%; overflow: hidden; background: #8c1c13; box-shadow: 0 0 0 6px #d4a24c; animation: mu-spin 14s linear infinite reverse; }
.mu-sh-disc img, .mu-sh-disc .mu-ph { width: 100%; height: 100%; object-fit: cover; }
@keyframes mu-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .mu-sh-disc, .mu-sh-disc figure { animation: none; } }`;

export default class StageHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-stage-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const tags = rows<Record<string, any>>(cfg, "tags").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`mu-root mu-sec mu-sh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap mu-sh-in">
        <div class="mu-sh-copy mu-rev">
          ${localizedString(cfg.kicker) ? html`<p class="mu-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="mu-sh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="mu-sh-text">${localizedString(cfg.text)}</p>` : nothing}
          ${tags.length ? html`<div class="mu-sh-tags">${tags.map((tag) => html`<span>${tag}</span>`)}</div>` : nothing}
          <div class="mu-sh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""), "light")}</div>
        </div>
        <div class="mu-sh-disc mu-rev" style="--i:1"><figure>${img(cfg.image, title)}</figure></div>
      </div>
    </section>`;
  }
}
