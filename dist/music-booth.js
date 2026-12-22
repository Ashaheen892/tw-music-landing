var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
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
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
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
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function emptyCopy() {
  return html`<p class="mu-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function digits(value) {
  return (typeof value == "string" ? value : localizedString(value)).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/\D/g, "");
}
__name(digits, "digits");
function telHref(value) {
  const raw = (typeof value == "string" ? value : localizedString(value)).trim(), num = digits(raw);
  return num ? raw.startsWith("+") ? `tel:+${num}` : num.startsWith("00") ? `tel:+${num.slice(2)}` : `tel:${num}` : "";
}
__name(telHref, "telHref");
function contactActions(cfg) {
  const phone = digits(cfg.phone), wa = digits(cfg.whatsapp), email = String(cfg.email || "").trim(), message = localizedString(cfg.whatsapp_message), out = [];
  return phone && out.push({ kind: "tel", kicker: localizedString(cfg.phone_label) || t({ ar: "اتصال", en: "Call" }), value: localizedString(cfg.phone_text) || phone, href: telHref(cfg.phone) }), wa && out.push({ kind: "wa", kicker: localizedString(cfg.whatsapp_label) || t({ ar: "واتساب", en: "WhatsApp" }), value: localizedString(cfg.whatsapp_text) || t({ ar: "واتساب", en: "WhatsApp" }), href: `https://wa.me/${wa}${message ? `?text=${encodeURIComponent(message)}` : ""}` }), email.includes("@") && out.push({ kind: "mail", kicker: localizedString(cfg.email_label) || t({ ar: "البريد", en: "Email" }), value: email, href: `mailto:${email}` }), out;
}
__name(contactActions, "contactActions");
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
const css = `.mu-bt { display: grid; gap: 24px; padding: clamp(26px, 5vw, 50px); background: #140f0c; color: #f5ecdc; border-top: 6px solid #d4a24c; }
@container (min-width: 820px) { .mu-bt { grid-template-columns: 1.1fr 1fr; align-items: center; } }
.mu-bt .mu-h2 { color: inherit; }
.mu-bt-hours { margin-top: 8px; color: #d4a24c; font-weight: 700; }
.mu-bt-acts { display: grid; gap: 8px; }
.mu-bt-acts a { display: grid; grid-template-columns: 36px 1fr; gap: 12px; align-items: center; padding: 12px 16px; background: rgba(255,255,255,.06); color: #f5ecdc; }
.mu-bt-acts a::before { content: "▶"; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: #8c1c13; font-size: .8rem; }
.mu-bt-acts a:hover { background: rgba(212,162,76,.18); }
.mu-bt-acts small { display: block; color: #d4a24c; font-size: .74rem; }
.mu-bt-acts b { overflow-wrap: anywhere; }`, _MusicBooth = class _MusicBooth extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "mu-music-booth", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), actions = contactActions(cfg);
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
};
__name(_MusicBooth, "MusicBooth");
let MusicBooth = _MusicBooth;
__decorateClass([
  property({ type: Object })
], MusicBooth.prototype, "config");
typeof MusicBooth < "u" && MusicBooth.registerSallaComponent("salla-music-booth");
export {
  MusicBooth as default
};
