import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../../Context/NotificationContext";

export default function NotificationBell() {
  const { unread } = useNotifications() || { unread: 0 };
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate("/dashboard/notifications")}
      className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100 transition-colors"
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
