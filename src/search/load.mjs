// The search data, downloaded once, the first time a reader reaches for search. A failed download
// is not kept, so "Try again" really tries again.
const LIMIT_MS = 10_000;
let pending;

export function loadIndex({ fetch = globalThis.fetch, limit = LIMIT_MS } = {}) {
  pending ??= fetch('/search-index.json', { signal: AbortSignal.timeout(limit) })
    .then((response) => {
      if (!response.ok) throw new Error(`search index ${response.status}`);
      return response.json();
    })
    .catch((error) => {
      pending = undefined;
      throw error;
    });
  return pending;
}
