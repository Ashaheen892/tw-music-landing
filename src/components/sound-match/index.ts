import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, linesOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-sm { display: grid; gap: 24px; }
@container (min-width: 880px) { .mu-sm { grid-template-columns: 1fr 1.2fr; align-items: center; } }
.mu-sm-q { display: grid; gap: 18px; }
.mu-sm-q h3 { font-size: 1rem; color: var(--muted); }
.mu-sm-opts { display: flex; flex-wrap: wrap; gap: 8px; }
.mu-sm-opts button { padding: 10px 18px; border: 2px solid var(--ink); border-radius: 4px; background: none; color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.mu-sm-opts button.is-on { background: var(--accent); border-color: var(--accent); color: #fff; }
.mu-sm-card { display: grid; grid-template-columns: 150px 1fr; gap: 18px; align-items: center; padding: 18px; background: var(--card); border-inline-start: 6px solid var(--accent-2); }
.mu-sm-card figure { aspect-ratio: 1; overflow: hidden; background: var(--soft); }
.mu-sm-card img { width: 100%; height: 100%; object-fit: cover; }
.mu-sm-card h4 { font-family: var(--display); font-size: 1.8rem; line-height: 1.3; }
.mu-sm-card p { color: var(--ink-soft); }
.mu-sm-card strong { display: block; margin-block: 8px; color: var(--accent); font-size: 1.3rem; }`;

export default class SoundMatch extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private genre = 0;
  @state() private level = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-sound-match", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const styles = linesOf(localizedString(cfg.styles));
    const levels = linesOf(localizedString(cfg.levels));
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), why: localizedString(row.why), style: numOf(row.style, 1) - 1, level: numOf(row.level, 1) - 1, price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const hit = items.find((row) => row.style === this.genre && row.level === this.level) || items.find((row) => row.style === this.genre) || items[0];
    return html`<section id="match" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${hit ? html`<div class="mu-sm">
          <div class="mu-sm-q mu-rev">
            <div><h3>${t({ ar: "ماذا تحب أن تعزف؟", en: "What do you want to play?" })}</h3><div class="mu-sm-opts" role="radiogroup">${styles.map((name, i) => html`<button type="button" role="radio" aria-checked=${i === this.genre ? "true" : "false"} class=${i === this.genre ? "is-on" : ""} @click=${() => { this.genre = i; }}>${name}</button>`)}</div></div>
            <div><h3>${t({ ar: "مستواك", en: "Your level" })}</h3><div class="mu-sm-opts" role="radiogroup">${levels.map((name, i) => html`<button type="button" role="radio" aria-checked=${i === this.level ? "true" : "false"} class=${i === this.level ? "is-on" : ""} @click=${() => { this.level = i; }}>${name}</button>`)}</div></div>
          </div>
          <article class="mu-sm-card mu-rev" style="--i:1" aria-live="polite"><figure>${img(hit.image, hit.name)}</figure><div><h4>${hit.name}</h4><p>${hit.why}</p>${hit.price ? html`<strong>${priceText(hit.price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div></article>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
