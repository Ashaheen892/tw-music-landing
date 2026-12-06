import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.mu-bt { display: grid; gap: 24px; padding: clamp(26px, 5vw, 50px); background: #140f0c; color: #f5ecdc; border-top: 6px solid #d4a24c; }
@container (min-width: 820px) { .mu-bt { grid-template-columns: 1.1fr 1fr; align-items: center; } }
.mu-bt .mu-h2 { color: inherit; }
.mu-bt-hours { margin-top: 8px; color: #d4a24c; font-weight: 700; }
.mu-bt-acts { display: grid; gap: 8px; }
.mu-bt-acts a { display: grid; grid-template-columns: 36px 1fr; gap: 12px; align-items: center; padding: 12px 16px; background: rgba(255,255,255,.06); color: #f5ecdc; }
.mu-bt-acts a::before { content: "▶"; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: #8c1c13; font-size: .8rem; }
.mu-bt-acts a:hover { background: rgba(212,162,76,.18); }
.mu-bt-acts small { display: block; color: #d4a24c; font-size: .74rem; }
.mu-bt-acts b { overflow-wrap: anywhere; }`;

export default class MusicBooth extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-booth", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="mu-wrap">
        <div class="mu-bt mu-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="mu-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="mu-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="mu-bt-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="mu-bt-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><span><small>${item.kicker}</small><b>${item.value}</b></span></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
