import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.mu-sl { max-width: 640px; margin-inline: auto; padding: 34px clamp(22px, 4vw, 40px); background: #fffdf7; color: #1b1410; box-shadow: 0 20px 40px -26px rgba(0,0,0,.5); rotate: -1deg; text-align: center; }
.mu-sl .mu-h2, .mu-sl .mu-kicker { color: inherit; }
.mu-sl-list { display: grid; margin-top: 18px; counter-reset: song; text-align: start; }
.mu-sl-row { display: flex; align-items: center; gap: 14px; padding: 10px 0; border-bottom: 1px solid #e2d9c6; color: #1b1410; font-family: var(--display); font-size: 1.25rem; counter-increment: song; }
.mu-sl-row::before { content: counter(song) "."; width: 30px; color: #8c1c13; }
.mu-sl-row img { max-height: 30px; width: auto; }
.mu-sl-row small { margin-inline-start: auto; font-family: var(--sans); font-size: .76rem; color: #8a7a66; }`;

export default class MusicSetlist extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-setlist", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading="lazy" />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        <div class="mu-sl mu-rev">
          ${localizedString(cfg.kicker) ? html`<p class="mu-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="mu-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
          ${items.length ? html`<div class="mu-sl-list">${items.map((row) => row.url
            ? html`<a class="mu-sl-row" href=${row.url}>${inner(row)}</a>`
            : html`<div class="mu-sl-row">${inner(row)}</div>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
