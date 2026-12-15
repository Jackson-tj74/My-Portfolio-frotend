import { useEffect, useRef, useState } from "react";
import { Menu, Sun, ChevronRight, Check } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/useAuth";
import { useProfile } from "../../Hooks/useProfileHooks";
import NotificationBell from "./NotificationBell";
import { useDashboardTheme } from "../../Context/useDashboardTheme";

function getBreadcrumbs(pathname) {
  const map = {
    "/dashboard": ["Home", "Dashboards", "Overview"],
    "/dashboard/content": ["Home", "Dashboards", "Content Studio"],
    "/dashboard/content/projects": ["Home", "Content", "Projects"],
    "/dashboard/content/blogs": ["Home", "Content", "Blog Posts"],
    "/dashboard/content/services": ["Home", "Content", "Services"],
    "/dashboard/content/experience": ["Home", "Content", "Experience"],
    "/dashboard/content/education": ["Home", "Content", "Education"],
    "/dashboard/content/certificates": ["Home", "Content", "Certificates"],
    "/dashboard/content/testimonials": ["Home", "Content", "Testimonials"],
    "/dashboard/notifications": ["Home", "Dashboards", "Notifications"],
    "/settings": ["Home", "Account", "Settings"],
  };
  return map[pathname] || ["Home", "Dashboards"];
}

export default function DashboardNav({ onMenuClick }) {
  const { user } = useAuth();
  const { data } = useProfile();
  const navigate = useNavigate();
  const location = useLocation();
  const profile = data?.data || user || {};
  const crumbs = getBreadcrumbs(location.pathname);
  const [themeOpen, setThemeOpen] = useState(false);
  const { theme, setTheme, themes } = useDashboardTheme();
  const themeRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (themeRef.current && !themeRef.current.contains(event.target)) setThemeOpen(false);
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <header className="dashboard-topbar sticky top-0 z-40 flex h-16 items-center gap-4 px-4 lg:px-6">
      {/* Hamburger */}
      <button
        onClick={onMenuClick}
        className="dashboard-topbar__menu rounded-lg p-2 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <nav className="dashboard-breadcrumbs hidden items-center gap-1 text-sm sm:flex">
        {crumbs.map((crumb, i) => (
          <span key={crumb} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} className="text-gray-400" />}
            <span
              className={i === crumbs.length - 1 ? "is-current" : "is-parent"}
            >
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2">
        {/* Icon buttons */}
        <div ref={themeRef} className="relative">
          <button
            type="button"
            onClick={() => setThemeOpen((open) => !open)}
            className={`dashboard-topbar__icon rounded-lg p-2 transition-colors ${themeOpen ? "is-active" : ""}`}
            aria-label="Theme settings"
            aria-expanded={themeOpen}
          >
            <Sun size={18} />
          </button>
          {themeOpen && (
            <div className="dashboard-theme-menu absolute right-0 top-12 z-50 w-48 p-3">
              <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider">Theme settings</p>
              <div className="space-y-1">
                {Object.entries(themes).map(([id, option]) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => { setTheme(id); setThemeOpen(false); }}
                    className="dashboard-theme-option flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm font-semibold transition"
                  >
                    <span className="h-5 w-5 rounded-full border border-gray-200 shadow-inner" style={{ backgroundColor: option.vars["--dashboard-primary"] }} />
                    <span className="flex-1">{option.label}</span>
                    {theme === id && <Check size={16} className="text-green-600" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <NotificationBell />

        {/* Profile */}
        <button
          onClick={() => navigate("/settings")}
          className="dashboard-profile-button flex items-center gap-2 pl-1 pr-3 py-1 transition-colors"
        >
          <div className="dashboard-profile-avatar h-8 w-8 overflow-hidden rounded-full">
            <img
              src={profile.avatar || "/pic1.jpg"}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="dashboard-profile-name hidden text-sm font-semibold sm:block">
            {profile.name?.split(" ")[0] || "Admin"}
          </span>
        </button>
      </div>
    </header>
  );
}
