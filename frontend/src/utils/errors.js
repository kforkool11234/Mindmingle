// Extracts the most useful message from an axios error.
export const getErrorMessage = (err, fallback) =>
  err.response?.data?.error || err.message || fallback;
