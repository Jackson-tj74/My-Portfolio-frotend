import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "dashboard-theme";

export const dashboardThemes = {
  light: {
    label: "Light Theme",
    vars: {
      "--dashboard-bg": "#f5f7fb",
      "--dashboard-surface": "#ffffff",
      "--dashboard-muted": "#f8fafc",
      "--dashboard-sidebar": "#ffffff",
      "--dashboard-navbar": "#ffffff",
      "--dashboard-text": "#172033",
      "--dashboard-text-muted": "#64748b",
      "--dashboard-border": "#e2e8f0",
      "--dashboard-primary": "#16a34a",
      "--dashboard-primary-hover": "#15803d",
      "--dashboard-primary-soft": "#f0fdf4",
      "--dashboard-sidebar-text": "#475569",
    },
  },
  dark: {
    label: "Dark Theme",
    vars: {
      "--dashboard-bg": "#111827",
      "--dashboard-surface": "#1f2937",
      "--dashboard-muted": "#182333",
      "--dashboard-sidebar": "#0b1220",
      "--dashboard-navbar": "#172033",
      "--dashboard-text": "#f8fafc",
      "--dashboard-text-muted": "#94a3b8",
      "--dashboard-border": "#334155",
      "--dashboard-primary": "#4ade80",
      "--dashboard-primary-hover": "#22c55e",
      "--dashboard-primary-soft": "#163b2a",
      "--dashboard-sidebar-text": "#cbd5e1",
    },
  },
  blue: {
    label: "Blue Theme",
    vars: {
      "--dashboard-bg": "#eff6ff",
      "--dashboard-surface": "#ffffff",
      "--dashboard-muted": "#f8fbff",
      "--dashboard-sidebar": "#102a43",
      "--dashboard-navbar": "#ffffff",
      "--dashboard-text": "#102a43",
      "--dashboard-text-muted": "#627d98",
      "--dashboard-border": "#d9eaf7",
      "--dashboard-primary": "#2563eb",
      "--dashboard-primary-hover": "#1d4ed8",
      "--dashboard-primary-soft": "#eff6ff",
      "--dashboard-sidebar-text": "#d9eaf7",
    },
  },
  green: {
    label: "Green Theme",
    vars: {
      "--dashboard-bg": "#f0fdf4",
      "--dashboard-surface": "#ffffff",
      "--dashboard-muted": "#f7fdf9",
      "--dashboard-sidebar": "#14532d",
      "--dashboard-navbar": "#ffffff",
      "--dashboard-text": "#173b2a",
      "--dashboard-text-muted": "#647c6d",
      "--dashboard-border": "#d7eee0",
      "--dashboard-primary": "#16a34a",
      "--dashboard-primary-hover": "#15803d",
      "--dashboard-primary-soft": "#ecfdf3",
      "--dashboard-sidebar-text": "#dcfce7",
    },
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return dashboardThemes[saved] ? saved : "green";
  });

  useEffect(() => {
    const selected = dashboardThemes[theme] || dashboardThemes.green;
    Object.entries(selected.vars).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
    document.documentElement.dataset.dashboardTheme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes: dashboardThemes }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useDashboardTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useDashboardTheme must be used inside ThemeProvider");
  return context;
}
