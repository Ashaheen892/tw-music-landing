/** Editor hints ("add items in the settings") show in the Salla editor and local preview, never on the live page. */
function markEditing(): void {
  const root = document.documentElement;
  const read = () => {
    let on = true;
    try {
      const salla = (window as any).Salla;
      on = window.self !== window.top || salla?.config?.get?.("page.is_landing_page") !== true;
    } catch {
      on = true;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  };
  if (root.dataset.lpEditing) return;
  read();
  try { (window as any).Salla?.onReady?.(read); } catch { /* Salla is not on the page */ }
}

export function injectStyles(id: string, css: string): void {
  markEditing();
  let style = document.getElementById(id) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement("style");
    style.id = id;
    document.head.appendChild(style);
  }
  if (style.textContent !== css) style.textContent = css;
}

const KIT_FONT = "https://fonts.googleapis.com/css2?family=Qahiri&family=Cairo:wght@400;600;700;800&display=swap";

/** When on, sections use the collection typeface. When off, they inherit the Salla store font. */
export function setKitFont(on: boolean): void {
  document.documentElement.classList.toggle("mu-kit-font", on);
  const current = document.getElementById("mu-fonts");
  if (!on) {
    current?.remove();
    return;
  }
  if (current) return;
  const link = document.createElement("link");
  link.id = "mu-fonts";
  link.rel = "stylesheet";
  link.href = KIT_FONT;
  document.head.appendChild(link);
}

export function injectFonts(): void {
  if (!document.documentElement.classList.contains("mu-kit-font")) return;
  setKitFont(true);
}

export function sectionStyle(cfg: Record<string, any>): string {
  return cfg.bg_color ? `--mu-section-bg:${cfg.bg_color}` : "";
}

export function watchReveal(host: HTMLElement): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    host.querySelectorAll(".mu-rev").forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  const scan = () => host.querySelectorAll(".mu-rev:not(.in)").forEach((el) => io.observe(el));
  const mo = new MutationObserver(scan);
  mo.observe(host, { childList: true, subtree: true });
  scan();
  return () => {
    io.disconnect();
    mo.disconnect();
  };
}

const LIGHT = `--ink:#1b1410; --ink-soft:#43362c; --muted:#8a7a66; --line:#e2d9c6; --page:#f5f0e6; --card:#fffdf7; --soft:#ebe3d2; --soft-2:#dcd0b8; --accent:#8c1c13; --accent-2:#d4a24c;`;
const DARK = `--ink:#f5ecdc; --ink-soft:#d8cab2; --muted:#a8977e; --line:rgba(245,236,220,.12); --page:#120d0a; --card:#1d1612; --soft:#271e18; --soft-2:#33281f; --accent:#c4402f; --accent-2:#e2b462;`;

export const baseCss = `
html[data-lp-editing="0"] .mu-empty, html[data-lp-editing="0"] .mu-hint { display: none !important; }
.mu-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.mu-host) { background: #f5f0e6; }
html.mu-mode-light { ${LIGHT} }
html.mu-mode-dark { ${DARK} }
html.mu-mode-dark body:has(.mu-host) { background: #120d0a; }
.component-card:has(> .mu-host:not(:empty)) { min-height: 0; }
.mu-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--mu-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
html.mu-kit-font .mu-root { --display:'Qahiri', sans-serif; --sans:'Cairo', system-ui, sans-serif; font-family: var(--sans); }
.mu-root.mu-light { ${LIGHT} }
.mu-root.mu-dark, html.mu-mode-dark .mu-root.mu-auto { ${DARK} }
@media (prefers-color-scheme: dark) {
  html:not(.mu-mode-light) body:has(.mu-host) { background: #120d0a; }
  html:not(.mu-mode-light) .mu-root.mu-auto { ${DARK} }
}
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
