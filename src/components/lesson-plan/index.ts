import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-lp { display: grid; gap: 14px; }
@container (min-width: 860px) { .mu-lp { grid-template-columns: repeat(var(--n), 1fr); } }
.mu-lp button { position: relative; display: grid; gap: 10px; align-content: start; padding: 28px 22px 22px; border: 0; background: var(--card); color: var(--ink); text-align: start; font: inherit; cursor: pointer; background-image: repeating-linear-gradient(180deg, transparent 0 13px, var(--line) 13px 14px); background-size: 100% 70px; background-repeat: no-repeat; }
.mu-lp button.is-on { box-shadow: inset 0 0 0 3px var(--accent); }
.mu-lp button h3 { margin-top: 56px; font-family: var(--display); font-size: 1.6rem; }
.mu-lp button em { position: absolute; top: 14px; inset-inline-start: 22px; font-style: normal; font-size: 2.4rem; line-height: 1; color: var(--accent); }
.mu-lp button strong { font-size: 1.5rem; }
.mu-lp button small { color: var(--muted); }`;

export default class LessonPlan extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private at = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-lesson-plan", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const marks = ["♩", "♪", "♫", "♬"];
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), sessions: numOf(row.sessions, 4), price: numOf(row.price), text: localizedString(row.text) })).filter((row) => row.name);
    const at = Math.min(this.at, Math.max(0, items.length - 1));
    return html`<section id="lessons" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-lp" style=${`--n:${items.length}`} role="radiogroup">${items.map((row, i) => html`<button type="button" role="radio" aria-checked=${i === at ? "true" : "false"} class=${`mu-rev ${i === at ? "is-on" : ""}`} style=${`--i:${i}`} @click=${() => { this.at = i; }}><em aria-hidden="true">${marks[i % 4]}</em><h3>${row.name}</h3><small>${t({ ar: `${localDigits(row.sessions)} حصص`, en: `${row.sessions} lessons` })}</small><p>${row.text}</p><strong>${priceText(row.price)}</strong></button>`)}</div>
        <div style="text-align:center;margin-top:22px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
