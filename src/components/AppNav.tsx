import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";

const links = [
  { to: "/product", label: "Coffee" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/agents", label: "Agents", chocolate: true },
];

const LANGS = ["EN", "FR", "ES"] as const;
const FLAGS: Record<(typeof LANGS)[number], string> = {
  EN: "gb",
  FR: "fr",
  ES: "es",
};
type Lang = (typeof LANGS)[number];

const NAV_LABELS: Record<Lang, Record<string, string>> = {
  EN: { Coffee: "Coffee", Dashboard: "Dashboard", Agents: "Agents" },
  FR: { Coffee: "Café", Dashboard: "Tableau de bord", Agents: "Agents" },
  ES: { Coffee: "Café", Dashboard: "Panel", Agents: "Agentes" },
};

export function AppNav({ iframeRef }: { iframeRef?: React.RefObject<HTMLIFrameElement | null> }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("EN");

  const applyLang = (l: Lang) => {
    setLang(l);
    try {
      localStorage.setItem("caafral_lang", l);
    } catch {}
    const win = iframeRef?.current?.contentWindow;
    if (win) win.postMessage({ type: "caafral:setLang", lang: l.toLowerCase() }, "*");
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem("caafral_lang") as Lang | null;
      if (saved && LANGS.includes(saved)) setLang(saved);
    } catch {}
  }, []);

  const langSwitch = (
    <div
      className="inline-flex items-center rounded-full overflow-hidden border"
      style={{ borderColor: "rgba(255,255,255,0.25)" }}
    >
      {LANGS.map((l) => {
        const active = lang === l;
        return (
          <button
            key={l}
            onClick={() => applyLang(l)}
            aria-label={`Switch language to ${l}`}
            aria-pressed={active}
            className="px-2.5 py-1.5 text-xs font-semibold tracking-wide transition-colors inline-flex items-center gap-1.5"
            style={{
              background: active ? "#c29b38" : "transparent",
              color: active ? "#2b231e" : "#f7f4ee",
              minWidth: 52,
            }}
          >
            <img
              src={`/flags/${FLAGS[l]}.svg`}
              alt=""
              aria-hidden="true"
              width={18}
              height={13}
              loading="lazy"
              style={{ width: 18, height: 13, objectFit: "cover", borderRadius: 2 }}
            />
            {l}
          </button>
        );
      })}
    </div>
  );

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[9999] border-b"
      style={{
        background: "#3b2a1c",
        borderColor: "#2b1d13",
        boxShadow: "0 2px 14px rgba(0,0,0,0.28)",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        color: "#f7f4ee",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <span
            className="text-lg sm:text-xl tracking-wide"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            CAAFRAL
          </span>
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{ background: "#c29b38" }}
          />
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          {links.map((l) => {
            const active = pathname === l.to;
            const bg = active
              ? l.chocolate
                ? "#3b2a1c"
                : "#c29b38"
              : l.chocolate
                ? "#4a3525"
                : "transparent";
            const color = active && !l.chocolate ? "#2b231e" : "#f7f4ee";
            return (
              <Link
                key={l.to}
                to={l.to}
                className="px-3 py-2 rounded-md transition-colors"
                style={{ background: bg, color }}
              >
                {NAV_LABELS[lang][l.label] ?? l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{langSwitch}</div>
          <button
            aria-label="Menu"
            className="md:hidden p-2 rounded-md"
            onClick={() => setOpen((o) => !o)}
            style={{ color: "#f7f4ee" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <div className="px-4 py-3 flex flex-col gap-1">
            {links.map((l) => {
              const active = pathname === l.to;
              const bg = active
                ? l.chocolate
                  ? "#3b2a1c"
                  : "#c29b38"
                : l.chocolate
                  ? "#4a3525"
                  : "transparent";
              const color = active && !l.chocolate ? "#2b231e" : "#f7f4ee";
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-md text-sm"
                  style={{ background: bg, color, minHeight: 44 }}
                >
                  {NAV_LABELS[lang][l.label] ?? l.label}
                </Link>
              );
            })}
            <div className="pt-2">{langSwitch}</div>
          </div>
        </div>
      )}
    </header>
  );
}

function AppFooter() {
  return (
    <footer
      className="border-t"
      style={{
        background: "#fcf9f3",
        borderColor: "#e3dcd1",
        color: "#2b231e",
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-sm" style={{ color: "#6e635b" }}>
          <a
            href="https://www.facebook.com/profile.php?id=61581660790693"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            className="w-9 h-9 grid place-items-center rounded-full border"
            style={{ borderColor: "#e3dcd1" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.7V14h2.7v8h3.1z"/></svg>
          </a>
          <a
            href="https://www.instagram.com/caafral/"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            className="w-9 h-9 grid place-items-center rounded-full border"
            style={{ borderColor: "#e3dcd1" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
          </a>
          <a
            href="https://www.linkedin.com/company/caafral/"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            className="w-9 h-9 grid place-items-center rounded-full border"
            style={{ borderColor: "#e3dcd1" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.1c.5-1 1.9-2 3.9-2 4.2 0 5 2.8 5 6.4V21h-4v-5.3c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9z"/></svg>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
          <a href="mailto:business@caafral.com" style={{ color: "#4a3525" }} className="hover:underline">
            business@caafral.com
          </a>
          <span
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border"
            style={{ borderColor: "#e3dcd1", color: "#6e635b" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Stripe secured
          </span>
        </div>
      </div>
      <div
        className="text-center text-xs py-4 border-t"
        style={{ borderColor: "#e3dcd1", color: "#6e635b" }}
      >
        © 2026 CAAFRAL. All rights reserved.
      </div>
    </footer>
  );
}

export function FramePage({ src, title }: { src: string; title: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  return (
    <div className="min-h-screen flex flex-col pt-14" style={{ background: "#f7f4ee" }}>
      <AppNav iframeRef={iframeRef} />
      <iframe
        ref={iframeRef}
        src={src}
        title={title}
        className="w-full block border-0 flex-1"
        style={{ minHeight: "calc(100vh - 3.5rem)" }}
      />
      <AppFooter />
    </div>
  );
}
