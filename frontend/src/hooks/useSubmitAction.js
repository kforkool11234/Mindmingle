import { useState } from 'react';
import { getErrorMessage } from '../utils/errors';

// Wraps a submit handler with loading / error / success state.
// `onDone` runs after success (e.g. refetch a list).
export default function useSubmitAction(action, { fallbackError, defaultSuccess, onDone } = {}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [result, setResult] = useState(null);

  const clear = () => {
    setError('');
    setSuccess('');
    setResult(null);
  };

  const submit = async (payload, resetForm) => {
    setLoading(true);
    clear();
    try {
      const data = await action(payload);
      setResult(data);
      if (defaultSuccess) setSuccess(data.message || defaultSuccess);
      if (resetForm) resetForm();
      if (onDone) await onDone();
    } catch (err) {
      setError(getErrorMessage(err, fallbackError));
    } finally {
      setLoading(false);
    }
  };

  return { submit, loading, error, success, result, clear };
}
