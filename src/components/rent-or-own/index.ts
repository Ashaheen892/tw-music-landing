import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, numOf, localDigits, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-ro { display: grid; gap: 20px; padding: clamp(22px, 4vw, 40px); background: var(--card); border: 2px solid var(--ink); }
.mu-ro label { display: grid; gap: 10px; font-weight: 700; }
.mu-ro input { accent-color: var(--accent); }
.mu-ro-bars { display: grid; gap: 10px; }
.mu-ro-bar { display: grid; grid-template-columns: 110px 1fr; gap: 12px; align-items: center; }
.mu-ro-bar span { display: flex; align-items: center; justify-content: flex-end; height: 40px; width: max(70px, var(--w)); padding-inline: 12px; background: var(--c); color: #fff; font-weight: 800; transition: width .3s; }
.mu-ro-say { font-family: var(--display); font-size: 1.6rem; line-height: 1.4; color: var(--accent); }`;

export default class RentOrOwn extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private months = 6;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-rent-or-own", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const rent = numOf(cfg.rent, 150);
    const buy = numOf(cfg.buy, 1400);
    const total = rent * this.months;
    const top = Math.max(total, buy, 1);
    const cheaper = total < buy;
    return html`<section id="rent" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        <div class="mu-ro mu-rev" aria-live="polite">
          <label>${t({ ar: `مدة التجربة: ${localDigits(this.months)} أشهر`, en: `Trial length: ${this.months} months` })}<input type="range" min="1" max="24" .value=${String(this.months)} @input=${(e: Event) => { this.months = Number((e.target as HTMLInputElement).value); }} /></label>
          <div class="mu-ro-bars">
            <div class="mu-ro-bar"><b>${t({ ar: "إيجار", en: "Rent" })}</b><span style=${`--w:${(total / top) * 100}%;--c:#d4a24c`}>${priceText(total)}</span></div>
            <div class="mu-ro-bar"><b>${t({ ar: "شراء", en: "Buy" })}</b><span style=${`--w:${(buy / top) * 100}%;--c:#8c1c13`}>${priceText(buy)}</span></div>
          </div>
          <p class="mu-ro-say">${cheaper ? localizedString(cfg.say_rent) : localizedString(cfg.say_buy)}</p>
          <div>${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
      </div>
    </section>`;
  }
}
