import { useCallback, useEffect, useState } from 'react';
import { getUnreadCount } from '../api/chats';
import usePolling from './usePolling';

const POLL_MS = 10000;

// Total unread chat messages. Pass a changing `refreshKey` (e.g. the current path) to refresh on navigation.
export default function useUnreadCount(refreshKey) {
  const [count, setCount] = useState(0);

  const refresh = useCallback(async () => {
    try {
      setCount((await getUnreadCount()).unreadCount);
    } catch {
      // The badge is non-critical; keep the previous value.
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh, refreshKey]);

  usePolling(refresh, POLL_MS);
  return count;
}
