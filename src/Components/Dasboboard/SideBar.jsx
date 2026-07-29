import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BarChart3, Bell, BriefcaseBusiness, ChevronDown, ChevronRight,
  FileText, FolderKanban, GraduationCap, LayoutDashboard, LogOut,
  MessageSquare, Settings, Sparkles, Star, UserRound, Wrench,
  Layers3, Menu, X, Users, Award, UserRoundPen
} from "lucide-react";
import { useAuth } from "../../Context/AuthContext";

const NAV_SECTIONS = [
  {
    label: "NAVIGATION",
    items: [
      {
        label: "Dashboards", icon: LayoutDashboard, path: "/dashboard", hasChildren: true,
        children: [
          { label: "Overview", path: "/dashboard" },
          { label: "Messages", path: "/dashboard#messages" },
          { label: "Notifications", path: "/dashboard/notifications" },
        ]
      },
    ]
  },
  {
    label: "CONTENT",
    items: [
      { label: "Content Studio", icon: Layers3, path: "/dashboard/content" },
      { label: "About Page", icon: UserRoundPen, path: "/dashboard/about" },
      { label: "Projects", icon: FolderKanban, path: "/dashboard/content/projects" },
      { label: "Blog Posts", icon: FileText, path: "/dashboard/content/blogs" },
      { label: "Services", icon: Wrench, path: "/dashboard/content/services" },
      { label: "Experience", icon: BriefcaseBusiness, path: "/dashboard/content/experience" },
      { label: "Education", icon: GraduationCap, path: "/dashboard/content/education" },
      { label: "Certificates", icon: Award, path: "/dashboard/content/certificates" },
      { label: "Testimonials", icon: UserRound, path: "/dashboard/content/testimonials" },
    ]
  },
  {
    label: "ACCOUNT",
    items: [
      { label: "Settings", icon: Settings, path: "/settings" },
      { label: "Notifications", icon: Bell, path: "/dashboard/notifications" },
    ]
  },
];

export default function Sidebar({ isExpanded = true, setIsExpanded }) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [openGroup, setOpenGroup] = useState("Dashboards");

  const closeMobile = () => {
    if (window.innerWidth < 1024 && setIsExpanded) setIsExpanded(false);
  };

  const activeLinkClass = "bg-white text-green-700 font-bold shadow-sm";
  const inactiveLinkClass = "text-green-100 hover:bg-white/10 hover:text-white";

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-[60] flex flex-col transition-all duration-300 ${
        isExpanded ? "w-64" : "w-0 lg:w-16"
      } overflow-hidden`}
      style={{ background: "var(--dashboard-sidebar)" }}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 px-4 border-b border-white/10">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white shadow">
          <Sparkles size={18} className="text-green-600" />
        </div>
        {isExpanded && (
          <span className="text-white font-bold text-lg tracking-tight whitespace-nowrap">
            Portfolio OS
          </span>
        )}
        <button
          className="ml-auto text-white/60 hover:text-white lg:hidden"
          onClick={() => setIsExpanded(false)}
        >
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-6" style={{ scrollbarWidth: "none" }}>
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            {isExpanded && (
              <p className="mb-1 px-3 text-[10px] font-extrabold tracking-[.18em] text-green-300/70">
                {section.label}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) =>
                item.hasChildren ? (
                  <div key={item.label}>
                    <button
                      onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        openGroup === item.label ? "bg-white/15 text-white font-semibold" : inactiveLinkClass
                      }`}
                    >
                      <item.icon size={18} className="shrink-0" />
                      {isExpanded && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          {openGroup === item.label
                            ? <ChevronDown size={14} />
                            : <ChevronRight size={14} />}
                        </>
                      )}
                    </button>
                    {isExpanded && openGroup === item.label && (
                      <div className="ml-9 mt-0.5 space-y-0.5">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            onClick={closeMobile}
                            className={({ isActive }) =>
                              `flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                                isActive ? "text-white font-semibold" : "text-green-200/80 hover:text-white"
                              }`
                            }
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current shrink-0" />
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
                        isActive ? activeLinkClass : inactiveLinkClass
                      }`
                    }
                  >
                    <item.icon size={18} className="shrink-0" />
                    {isExpanded && <span>{item.label}</span>}
                  </NavLink>
                )
              )}
            </div>
          </div>
        ))}
      </nav>

      {/* Sign out */}
      <div className="border-t border-white/10 p-3">
        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-green-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut size={18} className="shrink-0" />
          {isExpanded && <span>Sign out</span>}
        </button>
      </div>
    </aside>
  );
}
