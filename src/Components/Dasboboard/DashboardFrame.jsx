import { useState } from "react";
import DashboardNav from "./DasbordNav";
import Sidebar from "./SideBar";
import { ThemeProvider } from "../../Context/ThemeContext";
import { useDashboardTheme } from "../../Context/useDashboardTheme";

export default function DashboardFrame({ children, className = "" }) {
  return <ThemeProvider><ThemedDashboardFrame className={className}>{children}</ThemedDashboardFrame></ThemeProvider>;
}

function ThemedDashboardFrame({ children, className = "" }) {
  const [expanded, setExpanded] = useState(true);
  const { theme } = useDashboardTheme();

  return (
    <div className={`dashboard-theme dashboard-theme-${theme} dashboard-shell flex min-h-screen bg-[var(--dashboard-bg)] text-[var(--dashboard-text)]`}>
      {/* Sidebar */}
      <Sidebar isExpanded={expanded} setIsExpanded={setExpanded} />

      {/* Mobile overlay */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-black/40 lg:hidden"
          onClick={() => setExpanded(false)}
        />
      )}

      {/* Right side */}
      <div
        className={`flex min-h-screen flex-1 flex-col bg-[var(--dashboard-bg)] transition-all duration-300 ${
          expanded ? "lg:ml-64" : "lg:ml-16"
        }`}
      >
        {/* Top nav */}
        <DashboardNav onMenuClick={() => setExpanded(!expanded)} />

        {/* Page content */}
        <main id="main" className={`dashboard-content min-h-[calc(100vh-4rem)] flex-1 bg-[var(--dashboard-bg)] px-6 py-6 lg:px-8 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
