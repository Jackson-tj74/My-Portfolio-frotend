import { useEffect, useState } from "react";
import {
  Bot, CheckCircle2, FolderKanban, Inbox, MessageSquare,
  Plus, RefreshCw, ArrowUpRight, BarChart3, FileText,
  BriefcaseBusiness, Wrench, Bell, Settings, ChevronRight
} from "lucide-react";
import { toast } from "react-toastify";
import { APIsRequestService } from "../../Services/APIsRequestService";
import DashboardFrame from "./DashboardFrame";
import ContactsTable from "./ContactsTable";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext";
import { useProfile } from "../../Hooks/useProfileHooks";

/* ── Tiny inline sparkline SVG ──────────────────────────── */
function Sparkline({ data = [], color = "#16a34a", fill = "rgba(22,163,74,0.10)" }) {
  const W = 120, H = 40, pad = 2;
  const max = Math.max(...data, 1);
  const pts = data.map((v, i) => {
    const x = pad + (i / Math.max(data.length - 1, 1)) * (W - pad * 2);
    const y = H - pad - (v / max) * (H - pad * 2);
    return `${x},${y}`;
  });
  const polyline = pts.join(" ");
  const area = `${pts[0]} ${pts.slice(1).join(" ")} ${W - pad},${H - pad} ${pad},${H - pad}`;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
      <polygon points={area} fill={fill} />
      <polyline points={polyline} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/* ── Tiny bar chart ─────────────────────────────────────── */
function MiniBar({ data = [], color = "#16a34a" }) {
  const W = 120, H = 40, gap = 3;
  const max = Math.max(...data, 1);
  const bw = (W - (data.length - 1) * gap) / data.length;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {data.map((v, i) => {
        const bh = (v / max) * H;
        return (
          <rect
            key={i}
            x={i * (bw + gap)}
            y={H - bh}
            width={bw}
            height={bh}
            rx="2"
            fill={color}
            opacity={i === data.length - 1 ? 1 : 0.6}
          />
        );
      })}
    </svg>
  );
}

/* ── Donut / progress circle ────────────────────────────── */
function DonutProgress({ pct = 60, color = "#16a34a", size = 80 }) {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth="8" />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text x="50%" y="50%" textAnchor="middle" dy=".35em" fontSize="14" fontWeight="bold" fill="#1f2937">
        {pct}%
      </text>
    </svg>
  );
}

/* ── Stat card ──────────────────────────────────────────── */
function StatCard({ title, value, subtitle, badge, badgeUp = true, chart }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider truncate">{title}</p>
          <p className="mt-1.5 text-2xl font-bold text-gray-800 leading-none">{value}</p>
          {subtitle && <p className="mt-1.5 text-xs text-gray-500">{subtitle}</p>}
          {badge !== undefined && (
            <span className={`mt-2 inline-flex items-center gap-1 text-xs font-bold ${badgeUp ? "text-green-600" : "text-red-500"}`}>
              {badgeUp ? "▲" : "▼"} {badge}
            </span>
          )}
        </div>
        {chart && <div className="shrink-0">{chart}</div>}
      </div>
    </div>
  );
}

/* ── Quick-action link ──────────────────────────────────── */
function QuickLink({ to, icon: Icon, label, sub, color = "text-green-600", bg = "bg-green-50" }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-green-200 transition-all text-left w-full group"
    >
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${bg} ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={22} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-800 text-sm">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
      </div>
      <ChevronRight size={16} className="text-gray-300 group-hover:text-green-500 transition-colors shrink-0" />
    </button>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN DASHBOARD COMPONENT
═══════════════════════════════════════════════════════════ */
export function DashboardLayout() {
  const { user } = useAuth();
  const { data } = useProfile();
  const profile = data?.data || user || {};

  const [stats, setStats] = useState({ messages: 0, unreadMessages: 0, archivedMessages: 0 });
  const [ai, setAI] = useState({ totalChats: 0, completedChats: 0, totalMessages: 0 });
  const [refreshing, setRefreshing] = useState(false);

  // Demo sparkline data
  const growthData = [3, 6, 5, 9, 7, 11, 10, 14, 12, 16, 15, 18];
  const earningData = [4, 7, 5, 8, 6, 9, 11, 8, 12, 10, 13, 12];
  const weeklyData = [5, 9, 6, 11, 8, 13, 10, 15, 12, 14, 11, 16];

  const load = async () => {
    setRefreshing(true);
    try {
      const [msgRes, aiRes] = await Promise.all([
        APIsRequestService.GetDashboardStatsAPI(),
        APIsRequestService.GetAIAnalyticsAPI(),
      ]);
      const [msgData, aiData] = await Promise.all([msgRes.json(), aiRes.json()]);
      if (!msgRes.ok) throw new Error(msgData.message || "Unable to load dashboard");
      setStats(msgData.data || stats);
      if (aiRes.ok) setAI(aiData.data || ai);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => { load(); }, []);

  const aiPct = ai.totalChats ? Math.round((ai.completedChats / ai.totalChats) * 100) : 60;

  return (
    <DashboardFrame>
      {/* ── Page header ─────────────────────────────── */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="mt-0.5 text-sm text-gray-500">
            Welcome back, <span className="font-semibold text-gray-700">{profile.name?.split(" ")[0] || "Admin"}</span>! Here's what's happening.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={load}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm hover:bg-gray-50 transition-colors"
          >
            <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
          <button
            onClick={() => window.location.assign("/dashboard/content/projects")}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-green-700 transition-colors"
          >
            <Plus size={16} /> Add Content
          </button>
        </div>
      </div>

      {/* ── Top stat cards ───────────────────────────── */}
      <div className="mb-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {/* Performance / AI health */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Performance Goal</p>
          <p className="mt-1 text-xs text-gray-500">Monthly performance reports</p>
          <div className="mt-4 flex items-center gap-6">
            <DonutProgress pct={aiPct} />
            <div>
              <p className="text-sm text-gray-500">AI Sessions</p>
              <p className="text-lg font-bold text-green-600">{ai.totalChats || "—"}</p>
              <button
                onClick={() => window.location.assign("/dashboard/notifications")}
                className="mt-2 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-700 transition-colors"
              >
                View Reports
              </button>
            </div>
          </div>
        </div>

        {/* Messages / Store Growth */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Message Growth</p>
              <p className="mt-1.5 text-2xl font-bold text-gray-800">{stats.messages || "0"}</p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-green-600">▲ Active</span>
            </div>
            <div className="text-right">
              <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">LIVE</span>
            </div>
          </div>
          <div className="mt-3">
            <Sparkline data={growthData} />
          </div>
        </div>

        {/* Monthly / Earnings */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Monthly Activity</p>
              <p className="mt-1.5 text-2xl font-bold text-gray-800">{ai.totalMessages || "0"}</p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-red-500">▼ Messages</span>
            </div>
            <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-500">-2.4%</span>
          </div>
          <div className="mt-3">
            <MiniBar data={earningData} color="#16a34a" />
          </div>
        </div>

        {/* Unread */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Unread Messages</p>
              <p className="mt-1.5 text-2xl font-bold text-gray-800">{stats.unreadMessages || "0"}</p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-green-600">▲ Pending</span>
            </div>
            <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-green-600">+3.6%</span>
          </div>
          <div className="mt-3">
            <Sparkline data={weeklyData} color="#6366f1" fill="rgba(99,102,241,0.08)" />
          </div>
        </div>
      </div>

      {/* ── Middle row ───────────────────────────────── */}
      <div className="mb-6 grid gap-5 xl:grid-cols-[1fr_320px]">
        {/* Activity report (area sparkline) */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-base">Activity Report</h2>
            <select className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-600 outline-none focus:ring-2 focus:ring-green-400/30">
              <option>Monthly</option>
              <option>Weekly</option>
            </select>
          </div>
          {/* Big area chart using SVG */}
          <svg viewBox="0 0 600 160" className="w-full" preserveAspectRatio="none" style={{ height: 160 }}>
            {/* Grid lines */}
            {[0, 40, 80, 120, 160].map((y) => (
              <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#f3f4f6" strokeWidth="1" />
            ))}
            {/* Area */}
            <path
              d="M0,130 C40,110 80,120 120,90 C160,60 200,80 240,55 C280,30 320,70 360,45 C400,20 440,50 480,30 C520,10 560,40 600,20 L600,160 L0,160 Z"
              fill="rgba(22,163,74,0.08)"
            />
            <path
              d="M0,130 C40,110 80,120 120,90 C160,60 200,80 240,55 C280,30 320,70 360,45 C400,20 440,50 480,30 C520,10 560,40 600,20"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Second line */}
            <path
              d="M0,150 C40,135 80,145 120,120 C160,95 200,115 240,100 C280,85 320,110 360,90 C400,70 440,95 480,75 C520,55 560,80 600,60"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
            {/* X labels */}
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m, i) => (
              <text key={m} x={i * 50 + 10} y={158} fontSize="9" fill="#9ca3af" textAnchor="middle">{m}</text>
            ))}
          </svg>
        </div>

        {/* Overview panel */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-base">Portfolio Overview</h2>
            <button className="text-gray-300 hover:text-gray-500">•••</button>
          </div>
          <div className="space-y-4">
            <OverviewRow icon={FolderKanban} label="Projects" value="Manage Work" color="text-orange-500" bg="bg-orange-50" to="/dashboard/content/projects" />
            <OverviewRow icon={MessageSquare} label="Messages" value={`${stats.messages} total`} color="text-red-500" bg="bg-red-50" to="/dashboard#messages" />
            <OverviewRow icon={Bot} label="AI Sessions" value={`${ai.totalChats} chats`} color="text-green-600" bg="bg-green-50" to="/dashboard" />
          </div>
        </div>
      </div>

      {/* ── Bottom row ───────────────────────────────── */}
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {/* Weekly stats bars */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-base">Weekly Stats</h2>
            <button className="text-gray-300 hover:text-gray-500">•••</button>
          </div>
          <svg viewBox="0 0 240 100" className="w-full" style={{ height: 100 }}>
            {[20, 45, 30, 60, 40, 75, 55, 80, 65, 50, 70, 85].map((v, i) => (
              <rect
                key={i}
                x={i * 20}
                y={100 - v}
                width="14"
                height={v}
                rx="3"
                fill={i % 3 === 0 ? "#16a34a" : "#d1fae5"}
              />
            ))}
          </svg>
        </div>

        {/* Quick links */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-gray-800 text-base">Quick Navigation</h2>
          <div className="space-y-2.5">
            <QuickLink to="/dashboard/content/projects" icon={FolderKanban} label="Projects" sub="Manage your work" color="text-indigo-600" bg="bg-indigo-50" />
            <QuickLink to="/dashboard/content/blogs" icon={FileText} label="Blog Posts" sub="Share your insights" color="text-blue-600" bg="bg-blue-50" />
            <QuickLink to="/dashboard/notifications" icon={Bell} label="Notifications" sub="System activity" color="text-amber-600" bg="bg-amber-50" />
          </div>
        </div>

        {/* More links */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-gray-800 text-base">Content Links</h2>
          <div className="space-y-2.5">
            <QuickLink to="/dashboard/content/services" icon={Wrench} label="Services" sub="What you offer" color="text-green-600" bg="bg-green-50" />
            <QuickLink to="/dashboard/content/experience" icon={BriefcaseBusiness} label="Experience" sub="Work history" color="text-purple-600" bg="bg-purple-50" />
            <QuickLink to="/settings" icon={Settings} label="Settings" sub="Account preferences" color="text-gray-600" bg="bg-gray-100" />
          </div>
        </div>
      </div>

      {/* ── Contacts Table ───────────────────────────── */}
      <div className="mt-6" id="messages">
        <ContactsTable />
      </div>
    </DashboardFrame>
  );
}

/* ─── Overview row helper ─── */
function OverviewRow({ icon: Icon, label, value, color, bg, to }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(to)}
      className="flex w-full items-center gap-4 rounded-xl p-3 hover:bg-gray-50 transition-colors text-left group"
    >
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${bg} ${color} group-hover:scale-105 transition-transform`}>
        <Icon size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-800 text-sm">{label}</p>
        <p className="text-xs text-gray-400">{value}</p>
      </div>
      <ArrowUpRight size={16} className={`${color} opacity-0 group-hover:opacity-100 transition-opacity shrink-0`} />
    </button>
  );
}
