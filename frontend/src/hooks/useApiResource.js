import { useCallback, useEffect, useState } from 'react';
import { getErrorMessage } from '../utils/errors';

// Loads a list via `fetcher(params)` on mount and whenever `params` change.
// `select` picks the array out of the API response. `fetcher` and `select`
// must be stable (module-level) references.
export default function useApiResource(fetcher, select, fallbackError, params) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const paramsKey = JSON.stringify(params ?? null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetcher(params);
      setItems(select(data) || []);
    } catch (err) {
      setError(getErrorMessage(err, fallbackError));
    } finally {
      setLoading(false);
    }
    // `params` is tracked through its serialized key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher, select, fallbackError, paramsKey]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, loading, error, setError, reload, setItems };
}
