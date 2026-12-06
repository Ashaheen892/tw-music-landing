import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-fq { max-width: 860px; margin-inline: auto; display: grid; gap: 6px; }
.mu-fq details { background: var(--card); }
.mu-fq summary { list-style: none; display: grid; grid-template-columns: 40px 1fr auto; gap: 12px; align-items: center; padding: 14px 18px; cursor: pointer; font-weight: 700; }
.mu-fq summary::-webkit-details-marker { display: none; }
.mu-fq summary::before { content: "♪"; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--soft); color: var(--accent); }
.mu-fq details[open] summary::before { background: var(--accent); color: #fff; }
.mu-fq summary::after { content: ""; width: 34px; height: 14px; background: repeating-linear-gradient(90deg, var(--accent-2) 0 3px, transparent 3px 6px); -webkit-mask: linear-gradient(0deg, #000 30%, transparent 30%) 0 0 / 6px 100%, linear-gradient(0deg, #000 80%, transparent 80%) 3px 0 / 6px 100%; opacity: .6; }
.mu-fq p { padding: 0 18px 18px; padding-inline-start: 70px; color: var(--ink-soft); }`;

export default class MusicFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-fq">${items.map((row, at) => html`<details class="mu-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
