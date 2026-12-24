import { search } from '@orama/orama';

// Most readers are end users, so guides outrank API/SDK hits, unless the query is a developer's.
const DEV_BUCKETS = ['API reference', 'SDKs'];
const DEV_QUERY =
  /\b(sdks?|apis?|npm|pip|install|endpoints?|python|javascript|typescript|java|php|ruby|go)\b|[a-z][A-Z]|[/_@]|\w\.\w/;
const weighted = ([, score, doc]) => score * (DEV_BUCKETS.includes(doc?.category) ? 0.5 : 1);
const guidesFirst = (a, b) => weighted(b) - weighted(a);

// Hooks on the local search index; called from patches/@orama+plugin-docusaurus-v3+*.patch.
export function tuneSearch(db) {
  const untuned = { ...db, beforeSearch: [], afterSearch: [] }; // without hooks, search() is synchronous
  db.beforeSearch.push((_db, params) => {
    if (!DEV_QUERY.test(params.term) && !DEV_QUERY.test(params.term.toLowerCase())) params.sortBy = guidesFirst;
  });
  // Orama counts the tabs after filtering by the selected one, so the other tabs vanish, and a tab
  // with no hits for the next query is a dead end. Count across all tabs; show all hits if it's empty.
  db.afterSearch.push((_db, params, _language, results) => {
    if (!params.where?.category) return;
    const { category, ...where } = params.where;
    const all = search(untuned, { ...params, where });
    if (results.count) results.facets = all.facets;
    else Object.assign(results, all);
  });
  return db;
}
