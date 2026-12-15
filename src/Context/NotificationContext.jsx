import { useCallback, useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { APIsRequestService } from "../Services/APIsRequestService";
import { SERVER_URL } from "../Utils/RequestUtils";
import { useAuth } from "./useAuth";
import { NotificationContext } from "./notificationContext";

const socketUrl = SERVER_URL;

export function NotificationProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [storedNotifications, setStoredNotifications] = useState({
    token: null,
    items: [],
    unread: 0,
  });

  const setNotifications = useCallback((update) => {
    setStoredNotifications((current) => {
      const ownedState = current.token === token ? current : { token, items: [], unread: 0 };
      const items = typeof update === "function" ? update(ownedState.items) : update;
      return { ...ownedState, token, items };
    });
  }, [token]);

  const setUnread = useCallback((update) => {
    setStoredNotifications((current) => {
      const ownedState = current.token === token ? current : { token, items: [], unread: 0 };
      const unread = typeof update === "function" ? update(ownedState.unread) : update;
      return { ...ownedState, token, unread };
    });
  }, [token]);

  const loadNotifications = useCallback(async (params = { page: 1, limit: 20 }) => {
    if (!isAuthenticated) return null;
    const response = await APIsRequestService.GetNotificationsAPI(params);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.message || payload.error || "Unable to load notifications");
    setNotifications(payload.data?.items || []);
    setUnread(payload.data?.unread || 0);
    return payload.data;
  }, [isAuthenticated, setNotifications, setUnread]);

  useEffect(() => {
    if (!isAuthenticated || !token) return undefined;

    let active = true;
    Promise.resolve().then(() => {
      if (active) loadNotifications().catch(() => {});
    });
    const client = io(socketUrl, { auth: { token }, transports: ["websocket", "polling"] });
    client.on("notification:new", (notification) => {
      setNotifications((current) => [notification, ...current].slice(0, 50));
      setUnread((count) => count + 1);
    });
    client.on("notification:updated", (notification) => {
      setNotifications((current) => current.map((item) => item._id === notification._id ? notification : item));
      setUnread((count) => Math.max(0, count - 1));
    });
    client.on("notification:all-read", () => {
      setNotifications((current) => current.map((item) => ({ ...item, readAt: item.readAt || new Date().toISOString() })));
      setUnread(0);
    });
    client.on("notification:deleted", ({ id }) => {
      setNotifications((current) => current.filter((item) => item._id !== id));
    });

    return () => {
      active = false;
      client.disconnect();
    };
  }, [isAuthenticated, token, loadNotifications, setNotifications, setUnread]);

  const isCurrentSession = storedNotifications.token === token && isAuthenticated;
  const value = useMemo(() => ({
    notifications: isCurrentSession ? storedNotifications.items : [],
    unread: isCurrentSession ? storedNotifications.unread : 0,
    loadNotifications,
    setNotifications,
    setUnread,
  }), [isCurrentSession, storedNotifications, loadNotifications, setNotifications, setUnread]);

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}
