import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.mu-rl-media { position: relative; overflow: hidden; background: #111; }
.mu-rl-media > video, .mu-rl-media > img, .mu-rl-media > iframe, .mu-rl-media > .mu-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.mu-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.mu-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.mu-rl-tv { display: grid; gap: 24px; align-items: center; justify-content: center; }
@container (min-width: 820px) { .mu-rl-tv { grid-template-columns: auto 260px; } }
.mu-rl-set { position: relative; padding: 22px; border-radius: 34px; background: #2a1d17; box-shadow: inset 0 0 0 6px #3b2a21, 0 40px 60px -40px rgba(0,0,0,.7); }
.mu-rl-set::after { content: ""; position: absolute; bottom: -22px; left: 25%; right: 25%; height: 22px; background: linear-gradient(90deg, transparent 0 10%, #2a1d17 10% 18%, transparent 18% 82%, #2a1d17 82% 90%, transparent 90%); }
.mu-rl-set .mu-rl-media { width: min(70vw, 300px); aspect-ratio: 9 / 16; border-radius: 26px / 30px; box-shadow: inset 0 0 40px rgba(0,0,0,.6); }
.mu-rl-set .mu-rl-media::after { content: ""; position: absolute; z-index: 2; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 2px, transparent 2px 4px); pointer-events: none; }
.mu-rl-ch { display: grid; gap: 8px; }
.mu-rl-ch button { display: grid; grid-template-columns: 46px 1fr; gap: 12px; align-items: center; padding: 10px; border: 2px solid var(--line); border-radius: 18px; background: var(--card); color: var(--ink); text-align: start; cursor: pointer; }
.mu-rl-ch button span { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: var(--soft); font-weight: 800; }
.mu-rl-ch button.is-on { border-color: var(--accent); }
.mu-rl-ch button.is-on span { background: var(--accent); color: #fff; }
.mu-rl-ch small { display: block; color: var(--muted); font-size: .76rem; }`;

export default class MusicReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="mu-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="mu-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="mu-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "mu-music-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;

    const clip = clips[at];
    return html`<section id="reels" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${clip ? html`<div class="mu-rl-tv">
          <div class="mu-rl-set mu-rev"><div class="mu-rl-media">${this.media(clip, at)}</div></div>
          <div class="mu-rl-ch mu-rev" style="--i:1" role="tablist">${clips.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; this.active = -1; }}><span>${localDigits(i + 1)}</span><b>${row.name}${row.detail ? html`<small>${row.detail}</small>` : nothing}</b></button>`)}
            ${clip.button ? renderCta(clip.button, clip.url) : nothing}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
