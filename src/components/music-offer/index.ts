import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.mu-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: mu-ofin .35s ease; }
@keyframes mu-ofin { from { opacity: 0; } }
.mu-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.mu-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.mu-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.mu-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.mu-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.mu-of-time b { font-variant-numeric: tabular-nums; }
.mu-of-note { display: block; opacity: .75; font-size: .76rem; }
.mu-of-pic img, .mu-of-pic .mu-ph { width: 100%; height: 100%; object-fit: cover; }

.mu-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 880px; margin-inline: auto; padding: clamp(30px, 5vw, 46px) clamp(24px, 4vw, 44px); padding-inline: clamp(84px, 11vw, 120px); background: #f5ecdc; color: #1b1410; -webkit-mask: radial-gradient(circle 16px at 0 50%, transparent 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 50%, transparent 98%, #000) right / 51% 100% no-repeat; mask: radial-gradient(circle 16px at 0 50%, transparent 98%, #000) left / 51% 100% no-repeat, radial-gradient(circle 16px at 100% 50%, transparent 98%, #000) right / 51% 100% no-repeat; }
@container (min-width: 760px) { .mu-of-card { grid-template-columns: auto 1fr 170px; } }
.mu-of-stub { position: absolute; top: 0; bottom: 0; right: 0; display: grid; place-items: center; width: clamp(60px, 8vw, 80px); border-left: 3px dashed #1b1410; background: #8c1c13; color: #f5ecdc; font: 800 .8rem/1 ui-monospace, monospace; writing-mode: vertical-rl; letter-spacing: .2em; }
.mu-of-big { font-family: var(--display); font-size: clamp(3.6rem, 10vw, 5.6rem); line-height: 1.1; color: #8c1c13; }
.mu-of-body { display: grid; gap: 10px; justify-items: start; }
.mu-of-kick { font: 700 .78rem/1.3 ui-monospace, monospace; letter-spacing: .1em; color: #8a7a66; }
.mu-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(1.8rem, 4vw, 2.6rem); line-height: 1.3; }
.mu-of-code { border: 2px solid #1b1410; }
.mu-of-code code { color: #1b1410; }
.mu-of-code button { background: #1b1410; color: #d4a24c; }
.mu-of-pic { aspect-ratio: 1; border-radius: 50%; overflow: hidden; box-shadow: 0 0 0 8px #1b1410; }`;

export default class MusicOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "mu-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`mu-of-card ${inPop ? "is-pop" : "mu-rev"}`}>
      <span class="mu-of-stub" aria-hidden="true">№ ٠٠٢٦</span>
      ${localizedString(cfg.percent) ? html`<p class="mu-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="mu-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="mu-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="mu-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="mu-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="mu-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="mu-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="mu-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="mu-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`mu-root mu-sec mu-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="mu-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="mu-of-popin"><button type="button" class="mu-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
