import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-tf-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin-bottom: 20px; }
.mu-tf { display: grid; gap: 10px; max-width: 760px; margin-inline: auto; padding: 24px; background: linear-gradient(90deg, #5a3a22, #7a5232, #5a3a22); border-radius: 8px; }
.mu-tf button { position: relative; display: grid; grid-template-columns: 70px 1fr auto; gap: 14px; align-items: center; padding: 6px 12px; border: 0; background: none; color: #f5ecdc; font: inherit; cursor: pointer; }
.mu-tf button i { height: calc(2px + var(--k) * 1px); background: linear-gradient(90deg, #d9d2c3, #a89f8f); box-shadow: 0 1px 2px rgba(0,0,0,.5); }
.mu-tf button.is-on i { animation: mu-vib .08s linear infinite; background: #d4a24c; }
@keyframes mu-vib { 50% { transform: translateY(1.5px); } }
@media (prefers-reduced-motion: reduce) { .mu-tf button.is-on i { animation: none; } }
.mu-tf button b { font-family: var(--display); font-size: 1.5rem; }
.mu-tf button small { font: 700 .8rem/1 ui-monospace, monospace; color: #d4a24c; }
.mu-tf-hint { text-align: center; margin-top: 12px; }`;

export default class TuningFork extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private ringing = -1;
  private ctx?: AudioContext;
  private ring(freq: number, i: number) {
    try {
      const Ctor = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctor) return;
      this.ctx = this.ctx || new Ctor();
      const ctx = this.ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.6);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.6);
      this.ringing = i;
      window.setTimeout(() => { if (this.ringing === i) this.ringing = -1; }, 1600);
    } catch {
      this.ringing = -1;
    }
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-tuning-fork", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), freq: numOf(row.freq, 440) })).filter((row) => row.name);
    return html`<section id="tuner" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="mu-tf mu-rev">${items.map((row, i) => html`<button type="button" class=${i === this.ringing ? "is-on" : ""} aria-label=${`${row.name} ${row.freq} Hz`} @click=${() => this.ring(row.freq, i)}><b>${row.name}</b><i style=${`--k:${items.length - i}`} aria-hidden="true"></i><small>${localDigits(row.freq.toFixed(1))} Hz</small></button>`)}</div>
        ${localizedString(cfg.note) ? html`<p class="mu-hint mu-tf-hint">${localizedString(cfg.note)}</p>` : nothing}` : emptyCopy()}
      </div>
    </section>`;
  }
}
