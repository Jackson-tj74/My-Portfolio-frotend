import { createElement, useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  FolderKanban,
  MessageSquare,
  Plus,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { APIsRequestService } from "../../Services/APIsRequestService";
import DashboardFrame from "./DashboardFrame";
import ContactsTable from "./ContactsTable";
import { useAuth } from "../../Context/useAuth";
import { useProfile } from "../../Hooks/useProfileHooks";

function MetricCard({ icon, label, value, detail }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">{value}</p>
          <p className="mt-1 text-sm text-gray-500">{detail}</p>
        </div>
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-800">
          {createElement(icon, { size: 20, "aria-hidden": true })}
        </span>
      </div>
    </article>
  );
}

function QuickLink({ to, icon, label, description }) {
  return (
    <Link
      to={to}
      className="group flex min-h-20 items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 text-left transition-colors hover:border-gray-400 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-800">
        {createElement(icon, { size: 21, "aria-hidden": true })}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-gray-900">{label}</span>
        <span className="mt-1 block text-sm text-gray-500">{description}</span>
      </span>
      <ArrowUpRight size={18} className="shrink-0 text-gray-500" aria-hidden="true" />
    </Link>
  );
}

export function DashboardLayout() {
  const { user } = useAuth();
  const { data } = useProfile();
  const profile = data?.data || user || {};
  const [stats, setStats] = useState(null);
  const [ai, setAI] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [aiError, setAIError] = useState("");

  const load = useCallback(async () => {
    setRefreshing(true);
    setLoadError("");
    setAIError("");
    const [messageResult, aiResult] = await Promise.allSettled([
        APIsRequestService.GetDashboardStatsAPI(),
        APIsRequestService.GetAIAnalyticsAPI(),
    ]);

    if (messageResult.status === "fulfilled") {
      try {
        const payload = await messageResult.value.json();
        if (!messageResult.value.ok) throw new Error(payload.message || "Unable to load message metrics");
        setStats(payload.data || null);
      } catch (error) {
        setStats(null);
        setLoadError(error.message || "Message metrics are unavailable.");
        toast.error(error.message || "Unable to load message metrics");
      }
    } else {
      setStats(null);
      setLoadError(messageResult.reason?.message || "Message metrics are unavailable.");
      toast.error(messageResult.reason?.message || "Unable to load message metrics");
    }

    if (aiResult.status === "fulfilled") {
      try {
        const payload = await aiResult.value.json();
        if (!aiResult.value.ok) throw new Error(payload.message || "Assistant metrics are unavailable");
        setAI(payload.data || null);
      } catch (error) {
        setAI(null);
        setAIError(error.message || "Assistant metrics are unavailable.");
      }
    } else {
      setAI(null);
      setAIError(aiResult.reason?.message || "Assistant metrics are unavailable.");
    }
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <DashboardFrame>
      <section className="mx-auto max-w-[1600px]" aria-labelledby="dashboard-title">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Portfolio administration</p>
            <h1 id="dashboard-title" className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">Overview</h1>
            <p className="mt-2 text-base text-gray-600">
              Welcome back{profile.name ? `, ${profile.name.split(" ")[0]}` : ""}. Here are your current portfolio activity totals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={load}
              disabled={refreshing}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 font-semibold text-gray-800 transition-colors hover:bg-gray-50 disabled:cursor-wait disabled:opacity-60"
            >
              <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} aria-hidden="true" />
              Refresh metrics
            </button>
            <Link
              to="/dashboard/content/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-gray-900 px-4 font-semibold text-white transition-colors hover:bg-gray-700"
            >
              <Plus size={17} aria-hidden="true" /> Add a project
            </Link>
          </div>
        </div>

        {loadError && <p role="alert" className="mb-5 rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm text-gray-800">{loadError}</p>}
        {aiError && <p role="status" className="mb-5 rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm text-gray-800">{aiError}</p>}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Current activity totals">
          <MetricCard icon={MessageSquare} label="Contact messages" value={stats?.messages ?? "—"} detail={stats ? "All received messages" : "Unavailable"} />
          <MetricCard icon={MessageSquare} label="Unread messages" value={stats?.unreadMessages ?? "—"} detail={stats ? "Waiting for review" : "Unavailable"} />
          <MetricCard icon={Bot} label="Assistant conversations" value={ai?.totalChats ?? "—"} detail={ai ? `${ai.failedChats} failed responses` : "Unavailable"} />
          <MetricCard icon={Bot} label="Assistant messages" value={ai?.totalMessages ?? "—"} detail={ai ? "Messages across conversations" : "Unavailable"} />
        </div>

        <section className="mt-8" aria-labelledby="quick-links-title">
          <div className="mb-4">
            <h2 id="quick-links-title" className="text-xl font-semibold text-gray-900">Manage your portfolio</h2>
            <p className="mt-1 text-sm text-gray-600">Open the tools you use most often.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            <QuickLink to="/dashboard/content/projects" icon={FolderKanban} label="Projects" description="Edit project details, images, and links." />
            <QuickLink to="/dashboard/content/experience" icon={BriefcaseBusiness} label="Experience" description="Manage published work history." />
            <QuickLink to="/dashboard/content/services" icon={Wrench} label="Services" description="Update the services visitors can explore." />
          </div>
        </section>

        <section id="messages" className="mt-8 scroll-mt-24" aria-label="Contact messages">
          <ContactsTable />
        </section>
      </section>
    </DashboardFrame>
  );
}
