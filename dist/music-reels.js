var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "mu-btn ghost" : tone === "light" ? "mu-btn light" : "mu-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "mu-dark" : scheme === "light" ? "mu-light" : "mu-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function injectStyles(id, css2) {
  markEditing();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Qahiri&family=Cairo:wght@400;600;700;800&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("mu-kit-font", on), document.getElementById("mu-fonts")) return;
  const link = document.createElement("link");
  link.id = "mu-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("mu-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--mu-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".mu-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".mu-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#1b1410; --ink-soft:#43362c; --muted:#8a7a66; --line:#e2d9c6; --page:#f5f0e6; --card:#fffdf7; --soft:#ebe3d2; --soft-2:#dcd0b8; --accent:#8c1c13; --accent-2:#d4a24c;", DARK = "--ink:#f5ecdc; --ink-soft:#d8cab2; --muted:#a8977e; --line:rgba(245,236,220,.12); --page:#120d0a; --card:#1d1612; --soft:#271e18; --soft-2:#33281f; --accent:#c4402f; --accent-2:#e2b462;", baseCss = `
html[data-lp-editing="0"] .mu-empty, html[data-lp-editing="0"] .mu-hint { display: none !important; }
.mu-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.mu-host) { background: #f5f0e6; }
.component-card:has(> .mu-host:not(:empty)) { min-height: 0; }
.mu-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--mu-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.mu-root.mu-light { ${LIGHT} }
.mu-root.mu-dark { ${DARK} }
.mu-root *, .mu-root *::before, .mu-root *::after { box-sizing: border-box; }
.mu-root img { max-width: 100%; display: block; }
.mu-root :where(a) { color: inherit; text-decoration: none; }
.mu-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.mu-root :where(ul, ol) { padding: 0; list-style: none; }
.mu-root :where(button, a, input, select, textarea) { font: inherit; }
.mu-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.mu-sec { padding-block: clamp(56px, 8vw, 112px); }
.mu-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.mu-head.is-start { margin-inline: 0; text-align: start; }
.mu-lead { color: var(--muted); margin-top: 10px; }
.mu-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, #fff); }
.mu-root a.mu-btn, .mu-root button.mu-btn { color: var(--color-primary-reverse, #fff); }
.mu-root a.mu-btn.ghost, .mu-root button.mu-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.mu-root a.mu-btn.ghost:hover, .mu-root button.mu-btn.ghost:hover { border-color: var(--ink); }
.mu-root a.mu-btn.light, .mu-root button.mu-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.mu-btn:focus-visible, .mu-root a:focus-visible, .mu-root button:focus-visible, .mu-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.mu-rev { opacity: 0; transform: translateY(22px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.mu-rev.in { opacity: 1; transform: none; }
.mu-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.mu-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.mu-hint { font-size: .72rem; color: var(--muted); }
.mu-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 8px; color: var(--accent); font-size: .95rem; font-weight: 800; }
.mu-kicker::before { content: "♫"; color: var(--accent-2); }
.mu-sh .mu-kicker, .mu-bt .mu-kicker { color: #d4a24c; }
.mu-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2.2rem, 5.4vw, 3.4rem); line-height: 1.3; }
.mu-btn { border-radius: 999px; padding-inline: 28px; font-weight: 800; }
.mu-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .mu-rev { opacity: 1; transform: none; transition: none; }
  .mu-root *, .mu-root *::before, .mu-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function emptyCopy() {
  return html`<p class="mu-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="mu-head ${extra}">
    ${kicker ? html`<p class="mu-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="mu-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="mu-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
function watchReels(root, selector = "video[data-reel]") {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window)) return () => {
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      entry.isIntersecting && entry.intersectionRatio > 0.55 && !reduced ? video.play().catch(() => {
      }) : video.paused || video.pause();
    });
  }, { threshold: [0, 0.55, 1] });
  return root.querySelectorAll(selector).forEach((video) => io.observe(video)), () => io.disconnect();
}
__name(watchReels, "watchReels");
function clipUrl(value) {
  const raw = unwrapValue(value);
  if (typeof raw == "string") return raw.trim();
  if (raw && typeof raw == "object") {
    const url = raw.url ?? raw.src;
    if (typeof url == "string") return url.trim();
  }
  return "";
}
__name(clipUrl, "clipUrl");
function isFileClip(url) {
  return /\.(mp4|webm|ogg|mov|m4v)(\?|#|$)/i.test(url);
}
__name(isFileClip, "isFileClip");
function kindOf(url) {
  if (isFileClip(url)) return "file";
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    if (host === "youtu.be" || host.includes("youtube.com") || host.includes("youtube-nocookie.com")) return "youtube";
    if (host.includes("vimeo.com")) return "vimeo";
  } catch {
  }
  return "other";
}
__name(kindOf, "kindOf");
function frameSrc(url) {
  var _a, _b;
  let frame = url;
  const kind = kindOf(url);
  try {
    const parsed = new URL(url);
    if (kind === "youtube") {
      const host = parsed.hostname.replace(/^www\./, "");
      let id = "";
      host === "youtu.be" ? id = parsed.pathname.split("/").filter(Boolean)[0] || "" : parsed.pathname.includes("/embed/") ? id = ((_a = parsed.pathname.split("/embed/")[1]) == null ? void 0 : _a.split("/")[0]) || "" : parsed.pathname.includes("/shorts/") ? id = ((_b = parsed.pathname.split("/shorts/")[1]) == null ? void 0 : _b.split("/")[0]) || "" : id = parsed.searchParams.get("v") || "", id && (frame = `https://www.youtube-nocookie.com/embed/${id}`);
    } else if (kind === "vimeo") {
      const id = parsed.pathname.split("/").filter(Boolean).pop() || "";
      /^\d+$/.test(id) && (frame = `https://player.vimeo.com/video/${id}`);
    }
  } catch {
    frame = url;
  }
  if (kind === "file") return frame;
  const params = new URLSearchParams();
  return params.set("autoplay", "1"), params.set("playsinline", "1"), kind === "youtube" ? (params.set("mute", "1"), params.set("rel", "0"), params.set("enablejsapi", "1")) : (kind === "vimeo" || params.set("mute", "1"), params.set("muted", "1")), `${frame}${frame.includes("?") ? "&" : "?"}${params.toString()}`;
}
__name(frameSrc, "frameSrc");
function mount(host, id, css2) {
  host.classList.add("mu-host"), injectFonts(), injectStyles("mu-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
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
.mu-rl-ch small { display: block; color: var(--muted); font-size: .76rem; }`, _MusicReels = class _MusicReels extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.active = -1, this.opened = [], this.at = 0, this.stopReels = () => {
    };
  }
  updated() {
    this.stopReels(), this.stopReels = watchReels(this);
  }
  tap(index, video) {
    if (this.at = index, !!video) {
      if (!isFileClip(video)) {
        this.opened.includes(index) || (this.opened = [...this.opened, index]);
        return;
      }
      this.active = this.active === index ? -1 : index, this.querySelectorAll("video[data-reel]").forEach((el) => {
        const mine = Number(el.dataset.reel) === this.active;
        el.muted = !mine, mine && el.play().catch(() => {
        });
      });
    }
  }
  media(clip, index) {
    const file = clip.video && isFileClip(clip.video), frame = clip.video && !file && this.opened.includes(index);
    return html`${file ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>` : frame ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>` : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading="lazy" />` : html`<span class="mu-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="mu-rl-tap" aria-label=${file ? this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" }) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="mu-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mu-music-reels", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopReels(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), clips = rows(cfg, "items").map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() })).filter((row) => row.video || row.poster), at = Math.min(this.at, Math.max(0, clips.length - 1)), clip = clips[at];
    return html`<section id="reels" class=${`mu-root mu-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="mu-wrap">
        ${heading(cfg)}
        ${clip ? html`<div class="mu-rl-tv">
          <div class="mu-rl-set mu-rev"><div class="mu-rl-media">${this.media(clip, at)}</div></div>
          <div class="mu-rl-ch mu-rev" style="--i:1" role="tablist">${clips.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => {
      this.at = i, this.active = -1;
    }}><span>${localDigits(i + 1)}</span><b>${row.name}${row.detail ? html`<small>${row.detail}</small>` : nothing}</b></button>`)}
            ${clip.button ? renderCta(clip.button, clip.url) : nothing}
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_MusicReels, "MusicReels");
let MusicReels = _MusicReels;
__decorateClass([
  property({ type: Object })
], MusicReels.prototype, "config");
__decorateClass([
  state()
], MusicReels.prototype, "active");
__decorateClass([
  state()
], MusicReels.prototype, "opened");
__decorateClass([
  state()
], MusicReels.prototype, "at");
typeof MusicReels < "u" && MusicReels.registerSallaComponent("salla-music-reels");
export {
  MusicReels as default
};
