import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, flag } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { countUp } from "../../utils/count.js";
import { mount } from "../../utils/section.js";

const css = `.mu-ch { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; align-items: end; }
.mu-ch-col { display: grid; gap: 8px; text-align: center; }
.mu-ch-col i { display: grid; gap: 3px; align-content: end; height: 150px; }
.mu-ch-col i span { height: 10px; background: var(--accent-2); }
.mu-ch-col i span:nth-child(n+5) { background: var(--accent); }
.mu-ch-col b { font-family: var(--display); font-size: 2.4rem; line-height: 1.2; }
.mu-ch-col small { color: var(--ink-soft); }`;

export default class MusicCharts extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  private stopCount = () => {};
  protected updated() {
    const cfg = getConfig(this.config);
    if (cfg.count_up !== undefined && cfg.count_up !== "" && !flag(cfg.count_up)) return;
    this.stopCount();
    this.stopCount = countUp(this, ".mu-ch-col b");
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-charts", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopCount();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) }))
      .filter((row) => row.value);
    return html`<section id="stats" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-ch">${items.map((row, at) => html`<div class="mu-ch-col mu-rev" style=${`--i:${at}`}><i aria-hidden="true">${Array.from({ length: 4 + ((at * 3) % 7) }, () => html`<span></span>`)}</i><b .textContent=${row.value}></b><small>${row.label}</small></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
