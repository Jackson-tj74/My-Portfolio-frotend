import { useEffect, useState } from "react";
import { CheckCheck, Trash2, Bell } from "lucide-react";
import { toast } from "react-toastify";
import { APIsRequestService } from "../Services/APIsRequestService";
import { useNotifications } from "../Context/useNotifications";
import DashboardFrame from "../Components/Dasboboard/DashboardFrame";

export default function NotificationsPage() {
  const { notifications, unread, loadNotifications, setNotifications, setUnread } =
    useNotifications();
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    loadNotifications({ page, limit: 20 })
      .then((data) => setPages(data?.pagination?.pages || 1))
      .catch((err) => toast.error(err.message));
  }, [page, loadNotifications]);

  const markRead = async (id) => {
    const res = await APIsRequestService.MarkNotificationReadAPI(id);
    if (res.ok) {
      setNotifications((items) =>
        items.map((item) =>
          item._id === id ? { ...item, readAt: new Date().toISOString() } : item
        )
      );
      setUnread((c) => Math.max(0, c - 1));
    }
  };

  const markAll = async () => {
    const res = await APIsRequestService.MarkAllNotificationsReadAPI();
    if (res.ok) {
      setNotifications((items) =>
        items.map((item) => ({ ...item, readAt: item.readAt || new Date().toISOString() }))
      );
      setUnread(0);
    }
  };

  const remove = async (id) => {
    const res = await APIsRequestService.DeleteNotificationAPI(id);
    if (res.ok) setNotifications((items) => items.filter((item) => item._id !== id));
  };

  return (
    <DashboardFrame>
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-green-600">
              Activity center
            </p>
            <h1 className="mt-1 text-2xl font-bold text-gray-800">Notifications</h1>
            <p className="mt-0.5 text-sm text-gray-400">
              System events and workspace activity in one place.
            </p>
          </div>
          <button
            onClick={markAll}
            disabled={!unread}
            className="flex items-center gap-2 self-start rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-600 shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-40"
          >
            <CheckCheck size={16} /> Mark all read
          </button>
        </div>

        {/* List */}
        <div className="space-y-3">
          {notifications.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-white p-16 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-50 text-gray-300">
                <Bell size={28} />
              </div>
              <p className="font-semibold text-gray-500">You have no notifications yet.</p>
            </div>
          ) : (
            notifications.map((item) => (
              <article
                key={item._id}
                className={`flex items-start gap-4 rounded-xl border bg-white p-5 shadow-sm transition-all ${
                  item.readAt
                    ? "border-gray-100"
                    : "border-green-300 shadow-green-100"
                }`}
              >
                {/* Status dot */}
                <div
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                    item.readAt ? "bg-gray-200" : "bg-green-500"
                  }`}
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-500 leading-relaxed">{item.message}</p>
                  <time className="mt-2 block text-xs text-gray-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </time>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 gap-1">
                  {!item.readAt && (
                    <button
                      onClick={() => markRead(item._id)}
                      title="Mark read"
                      className="rounded-lg p-2 text-green-600 hover:bg-green-50 transition-colors"
                    >
                      <CheckCheck size={16} />
                    </button>
                  )}
                  <button
                    onClick={() => remove(item._id)}
                    title="Delete"
                    className="rounded-lg p-2 text-red-400 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              disabled={page <= 1}
              onClick={() => setPage((v) => v - 1)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-sm hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              Previous
            </button>
            <span className="text-sm text-gray-500 font-medium">
              Page {page} of {pages}
            </span>
            <button
              disabled={page >= pages}
              onClick={() => setPage((v) => v + 1)}
              className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 shadow-sm hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </DashboardFrame>
  );
}
