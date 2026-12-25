// The search data, downloaded once, the first time a reader reaches for search. A failed download
// is not kept, so "Try again" really tries again.
const LIMIT_MS = 10_000;
let pending;

export function loadIndex({ fetch = globalThis.fetch, limit = LIMIT_MS } = {}) {
  if (pending) return pending;
  // Not AbortSignal.timeout: Safari 15 does not have it.
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(new Error('search index timeout')), limit);
  pending = fetch('/search-index.json', { signal: stop.signal })
    .then((response) => {
      if (!response.ok) throw new Error(`search index ${response.status}`);
      return response.json();
    })
    .catch((error) => {
      pending = undefined;
      throw error;
    })
    .finally(() => clearTimeout(timer));
  return pending;
}
