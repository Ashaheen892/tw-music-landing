import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-ln { max-width: 880px; margin-inline: auto; columns: 2 300px; column-gap: 34px; column-rule: 1px solid var(--line); }
.mu-ln-note { break-inside: avoid; display: grid; gap: 8px; margin-bottom: 26px; }
.mu-ln-note p { font-family: var(--display); font-size: 1.3rem; line-height: 1.6; }
.mu-ln-note p::first-letter { color: var(--accent); }
.mu-ln-note cite { font-style: normal; font-size: .9rem; font-weight: 700; color: var(--muted); }
.mu-ln-note cite::before { content: "— "; }`;

export default class LinerNotes extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-liner-notes", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), plays: localizedString(row.plays) })).filter((row) => row.text);
    return html`<section id="notes" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-ln">${items.map((row, i) => html`<blockquote class="mu-ln-note mu-rev" style=${`--i:${i % 4}`}><p>${row.text}</p><cite>${row.name}${row.plays ? ` · ${row.plays}` : ""}</cite></blockquote>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
