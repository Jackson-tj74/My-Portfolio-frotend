import { useEffect, useRef, useState } from "react";
import { Menu, Search, Bell, Sun, ChevronRight, Check } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { useProfile } from "../../Hooks/useProfileHooks";
import NotificationBell from "./NotificationBell";
import { useDashboardTheme } from "../../Context/ThemeContext";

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
    <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-gray-200 bg-white px-4 shadow-sm lg:px-6">
      {/* Hamburger */}
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Breadcrumb */}
      <nav className="hidden items-center gap-1 text-sm sm:flex">
        {crumbs.map((crumb, i) => (
          <span key={crumb} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={14} className="text-gray-400" />}
            <span
              className={
                i === crumbs.length - 1
                  ? "font-semibold text-gray-800"
                  : "text-gray-500 hover:text-gray-700 cursor-pointer"
              }
            >
              {crumb}
            </span>
          </span>
        ))}
      </nav>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500 md:flex focus-within:ring-2 focus-within:ring-green-400/30 focus-within:bg-white transition-all">
          <Search size={16} className="text-gray-400" />
          <input
            placeholder="Search..."
            className="w-40 bg-transparent outline-none placeholder-gray-400 text-gray-700 text-sm"
          />
        </div>

        {/* Icon buttons */}
        <div ref={themeRef} className="relative">
          <button
            type="button"
            onClick={() => setThemeOpen((open) => !open)}
            className={`rounded-lg p-2 text-gray-500 transition-colors ${themeOpen ? "bg-green-50 text-green-600" : "hover:bg-gray-100"}`}
            aria-label="Theme settings"
            aria-expanded={themeOpen}
          >
            <Sun size={18} />
          </button>
          {themeOpen && (
            <div className="absolute right-0 top-12 z-50 w-48 rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
              <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-gray-400">Theme settings</p>
              <div className="space-y-1">
                {Object.entries(themes).map(([id, option]) => (
                  <button
                    type="button"
                    key={id}
                    onClick={() => { setTheme(id); setThemeOpen(false); }}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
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
          className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white pl-1 pr-3 py-1 hover:bg-gray-50 transition-colors"
        >
          <div className="h-8 w-8 overflow-hidden rounded-md ring-2 ring-green-500/20">
            <img
              src={profile.avatar || "/pic1.jpg"}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="hidden text-sm font-semibold text-gray-700 sm:block">
            {profile.name?.split(" ")[0] || "Admin"}
          </span>
        </button>
      </div>
    </header>
  );
}
