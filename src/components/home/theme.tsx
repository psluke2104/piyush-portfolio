"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";
const KEY = "pf-theme";

/** Daylight from 7am to 7pm on the visitor's own clock, starlight otherwise. */
export function clockTheme(now = new Date()): Theme {
  const hour = now.getHours();
  return hour >= 7 && hour < 19 ? "light" : "dark";
}

function chosen(): Theme | null {
  try {
    const value = window.sessionStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function apply(theme: Theme) {
  if (document.documentElement.dataset.theme === theme) return;
  document.documentElement.dataset.theme = theme;
  window.dispatchEvent(new Event("pf-theme"));
}

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

/** Runs before first paint so the page never flashes the wrong theme. */
export const themeBootScript = `try{var o=sessionStorage.getItem("${KEY}");var h=new Date().getHours();document.documentElement.dataset.theme=(o==="light"||o==="dark")?o:(h>=7&&h<19?"light":"dark")}catch(e){document.documentElement.dataset.theme="dark"}`;

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const follow = () => {
      const next = chosen() ?? clockTheme();
      apply(next);
      setTheme(next);
    };
    follow();
    const id = window.setInterval(follow, 60000);
    return () => window.clearInterval(id);
  }, []);

  if (!theme) return <span className="pf-theme-btn" aria-hidden />;
  const next: Theme = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="pf-theme-btn"
      aria-label={`Switch to ${next} mode`}
      title={`Follows your local time. Switch to ${next} mode`}
      onClick={() => {
        try {
          window.sessionStorage.setItem(KEY, next);
        } catch {}
        apply(next);
        setTheme(next);
      }}
    >
      {theme === "dark" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      )}
    </button>
  );
}
