import { useCallback, useEffect, useState } from 'react';
import { getMessages, sendMessage } from '../api/chats';
import { getErrorMessage } from '../utils/errors';
import usePolling from './usePolling';

const POLL_MS = 4000;

// Loads a thread, keeps it fresh by polling, and sends messages.
export default function useChatMessages(conversationId) {
  const [messages, setMessages] = useState([]);
  const [partnerAlias, setPartnerAlias] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await getMessages(conversationId);
      setMessages(data.messages);
      setPartnerAlias(data.partnerAlias);
      setError('');
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to load messages.'));
    } finally {
      setLoading(false);
    }
  }, [conversationId]);

  useEffect(() => {
    setMessages([]);
    setLoading(true);
    load();
  }, [load]);

  usePolling(load, POLL_MS);

  // Resolves true when sent, so the composer knows whether to clear its input.
  const send = async (body) => {
    setSending(true);
    try {
      const { message } = await sendMessage(conversationId, body);
      setMessages((prev) => [...prev, message]);
      setError('');
      return true;
    } catch (err) {
      setError(getErrorMessage(err, 'Failed to send message.'));
      return false;
    } finally {
      setSending(false);
    }
  };

  return { messages, partnerAlias, loading, error, setError, sending, send };
}
