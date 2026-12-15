import { useContext } from "react";
import { DashboardThemeContext } from "./dashboardThemeContext";

export function useDashboardTheme() {
  const context = useContext(DashboardThemeContext);
  if (!context) throw new Error("useDashboardTheme must be used inside ThemeProvider");
  return context;
}
