import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchNotifications();
      setNotifications(data.notifications || []);
    };

    load();
  }, []);

  return {
    notifications,
    total: notifications.length,
    totalPages: 1,
    loading: false,
    error: null,
  };
}