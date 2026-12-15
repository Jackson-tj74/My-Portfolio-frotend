import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Bell, BriefcaseBusiness, ChevronDown, ChevronRight, FileText,
  FolderKanban, GraduationCap, LayoutDashboard, LogOut, Settings,
  UserRound, Wrench, Layers3, X, Award, UserRoundPen
} from "lucide-react";
import { useAuth } from "../../Context/useAuth";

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

  const activeLinkClass = "is-active";
  const inactiveLinkClass = "";

  return (
    <aside
      className={`dashboard-sidebar fixed inset-y-0 left-0 z-[60] flex flex-col transition-all duration-300 ${
        isExpanded ? "w-64" : "w-0 lg:w-16"
      } overflow-hidden`}
      style={{ background: "var(--dashboard-sidebar)" }}
    >
      {/* Logo */}
      <div className="dashboard-sidebar__brand flex h-16 items-center gap-3 px-4">
        <div className="dashboard-monogram flex h-9 w-9 shrink-0 items-center justify-center">
          <span>TJ</span>
        </div>
        {isExpanded && (
          <span className="dashboard-brand-name whitespace-nowrap">
            Portfolio
          </span>
        )}
        <button
          className="dashboard-sidebar__close ml-auto lg:hidden"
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
              <p className="dashboard-nav-section mb-1 px-3 text-[10px] font-extrabold tracking-[.18em]">
                {section.label}
              </p>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) =>
                item.hasChildren ? (
                  <div key={item.label}>
                    <button
                      onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                      className={`dashboard-group-toggle flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                        openGroup === item.label ? "is-open" : inactiveLinkClass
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
                              `dashboard-child-link flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? "is-active" : ""}`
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
                      `dashboard-nav-link flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all ${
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
      <div className="dashboard-sidebar__footer p-3">
        <button
          onClick={() => { logout(); navigate("/login"); }}
          className="dashboard-signout flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors"
        >
          <LogOut size={18} className="shrink-0" />
          {isExpanded && <span>Sign out</span>}
        </button>
      </div>
    </aside>
  );
}
