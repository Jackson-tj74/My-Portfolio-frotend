import { useEffect, useMemo, useState } from "react";
import { DashboardThemeContext } from "./dashboardThemeContext";

const STORAGE_KEY = "dashboard-theme";

const dashboardThemes = {
  light: {
    label: "Light Theme",
    vars: {
      "--dashboard-bg": "#f1f1f0",
      "--dashboard-surface": "#ffffff",
      "--dashboard-muted": "#f7f7f6",
      "--dashboard-sidebar": "#171717",
      "--dashboard-navbar": "#ffffff",
      "--dashboard-text": "#202020",
      "--dashboard-text-muted": "#747474",
      "--dashboard-border": "#dededc",
      "--dashboard-primary": "#171717",
      "--dashboard-primary-hover": "#3d3d3d",
      "--dashboard-primary-soft": "#ededec",
      "--dashboard-sidebar-text": "#d4d4d4",
    },
  },
  dark: {
    label: "Dark Theme",
    vars: {
      "--dashboard-bg": "#1a1a1a",
      "--dashboard-surface": "#242424",
      "--dashboard-muted": "#202020",
      "--dashboard-sidebar": "#111111",
      "--dashboard-navbar": "#1a1a1a",
      "--dashboard-text": "#f2f2f2",
      "--dashboard-text-muted": "#a0a0a0",
      "--dashboard-border": "#393939",
      "--dashboard-primary": "#ededed",
      "--dashboard-primary-hover": "#ffffff",
      "--dashboard-primary-soft": "#333333",
      "--dashboard-sidebar-text": "#d4d4d4",
    },
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return dashboardThemes[saved] ? saved : "light";
  });

  useEffect(() => {
    const selected = dashboardThemes[theme] || dashboardThemes.light;
    Object.entries(selected.vars).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
    document.documentElement.dataset.dashboardTheme = theme;
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme, themes: dashboardThemes }), [theme]);
  return <DashboardThemeContext.Provider value={value}>{children}</DashboardThemeContext.Provider>;
}
