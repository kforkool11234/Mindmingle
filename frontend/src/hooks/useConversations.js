import { getConversations } from '../api/chats';
import useApiResource from './useApiResource';
import usePolling from './usePolling';

const select = (data) => data.conversations;
const POLL_MS = 5000;

export default function useConversations() {
  const resource = useApiResource(getConversations, select, 'Failed to load conversations.');
  usePolling(resource.reload, POLL_MS);
  return resource;
}
