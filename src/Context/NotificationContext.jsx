import { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";
import { APIsRequestService } from "../Services/APIsRequestService";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext(null);
const socketUrl = import.meta.env.VITE_SERVER_URL || "https://my-portfolio-server-eymh.onrender.com";

export function NotificationProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [socket, setSocket] = useState(null);

  const loadNotifications = async (params = { page: 1, limit: 20 }) => {
    if (!isAuthenticated) return null;
    const response = await APIsRequestService.GetNotificationsAPI(params);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || payload.error || "Unable to load notifications");
    setNotifications(payload.data?.items || []); setUnread(payload.data?.unread || 0);
    return payload.data;
  };

  useEffect(() => {
    if (!isAuthenticated || !token) { setNotifications([]); setUnread(0); return undefined; }
    loadNotifications().catch(() => {});
    const client = io(socketUrl, { auth: { token }, transports: ["websocket", "polling"] });
    client.on("notification:new", (notification) => { setNotifications((current) => [notification, ...current].slice(0, 50)); setUnread((count) => count + 1); });
    client.on("notification:updated", (notification) => { setNotifications((current) => current.map((item) => item._id === notification._id ? notification : item)); setUnread((count) => Math.max(0, count - 1)); });
    client.on("notification:all-read", () => { setNotifications((current) => current.map((item) => ({ ...item, readAt: item.readAt || new Date().toISOString() }))); setUnread(0); });
    client.on("notification:deleted", ({ id }) => setNotifications((current) => current.filter((item) => item._id !== id)));
    setSocket(client); return () => { client.disconnect(); setSocket(null); };
  }, [isAuthenticated, token]);

  return <NotificationContext.Provider value={{ notifications, unread, socket, loadNotifications, setNotifications, setUnread }}>{children}</NotificationContext.Provider>;
}

export const useNotifications = () => useContext(NotificationContext);
