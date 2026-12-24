import { search } from '@orama/orama';
import { APP_BUCKETS, DEV_BUCKETS, PRODUCT_BUCKETS } from './docsBucket.mjs';

const DEV_WORDS = /\b(sdks?|apis?|npm|pip|endpoints?|python|javascript|typescript|java|php|ruby)\b/g;
const CODE = /[a-z][A-Z]|(^|\s)\/\w|[_@]|\w\.\w/;
// Readers of both kinds type these, so neither side is favoured.
const EITHER = /\b(install|go)\b|\//;
// Camel case in a search means code, except in product names.
const BRANDS = /turbo(sign|quote|docx)|sharepoint|onedrive|hubspot|connectwise/gi;

// App pages outrank developer pages, unless the search is a developer's. A search for just a product
// ("turbosign", "turbosign api") leads with that product's app or developer pages.
export function ranking(term) {
  const lower = term.toLowerCase();
  const topic = lower.replace(DEV_WORDS, '');
  const dev = topic !== lower || CODE.test(term.replace(BRANDS, ''));
  const product = PRODUCT_BUCKETS.find(([name]) => /^\W*$/.test(topic.replace(name, '')) && name.test(topic));
  const lead = product?.[dev ? 2 : 1];
  const devWeight = dev ? 1.6 : EITHER.test(lower) ? 1 : 0.5;
  const weight = ({ category }) =>
    category === lead ? 10 : DEV_BUCKETS.includes(category) ? devWeight : 1;
  return ([, a, docA], [, b, docB]) => b * weight(docB) - a * weight(docA);
}

// Hooks on the local search index; called from patches/@orama+plugin-docusaurus-v3+*.patch.
export function tuneSearch(db) {
  const untuned = { ...db, beforeSearch: [], afterSearch: [] }; // without hooks, search() is synchronous
  db.beforeSearch.push((_db, params) => {
    params.sortBy = ranking(params.term);
  });
  db.afterSearch.push((_db, params, _language, results) => {
    // Orama counts the chips after filtering by the selected one, so the other chips vanish, and a chip
    // with no hits for the next query is a dead end. Count across all chips; show all hits if it's empty.
    if (params.where?.category) {
      const { category, ...where } = params.where;
      const all = search(untuned, { ...params, where });
      if (results.count) results.facets = all.facets;
      else Object.assign(results, all);
    }
    // Orama lists chips in hit order, so they moved on every search. Keep one order, app chips first.
    const chips = results.facets?.category;
    if (chips) {
      const order = [...APP_BUCKETS, ...DEV_BUCKETS];
      const rank = ([name]) => (order.indexOf(name) + 1 || order.length + 1);
      chips.values = Object.fromEntries(Object.entries(chips.values).sort((a, b) => rank(a) - rank(b)));
    }
  });
  return db;
}
