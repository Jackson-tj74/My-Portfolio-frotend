import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../Context/useNotifications";

export default function NotificationBell() {
  const { unread } = useNotifications() || { unread: 0 };
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/dashboard/notifications")}
      className="dashboard-topbar__icon relative rounded-lg p-2 transition-colors"
      aria-label={`${unread} unread notifications`}
    >
      <Bell size={18} />
      {unread > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
          {unread > 99 ? "99+" : unread}
        </span>
      )}
    </button>
  );
}
