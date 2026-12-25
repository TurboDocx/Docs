// The search engine: ranking, typo fixes and word matching for everything that searches this site.
// functions/_middleware.js answers agents with it at /.well-known/search; the index comes from
// scripts/search-index.mjs. Nothing about one site belongs here.
// Same file as the other TurboDocx site's copy; keep them in step.

export const MAX_RESULTS = 10;

const STOP = new Set(
  'a an and are as at be by can do does for from how i if in into is it its many me much my no not of on or our so that the their them then there this to us use used using was we what when where which who why will with you your'.split(' '),
);
// Spellings of one idea folded to one term, on both the index and the query side.
const FOLD = new Map([
  ['esignature', 'signature'],
  ['esign', 'sign'],
  ['signing', 'sign'],
  ['signed', 'sign'],
  ['doc', 'document'],
  ['pricing', 'price'],
  ['cost', 'price'],
]);
// Lowercase words, no stop words, plural "s"/"ies" dropped (templates -> template), variants folded.
const singular = (t) => {
  if (t.length > 4 && t.endsWith('ies')) {
    return `${t.slice(0, -3)}y`;
  }
  if (t.length > 3 && t.endsWith('s') && !t.endsWith('ss')) {
    return t.slice(0, -1);
  }
  return t;
};
export const tokenize = (s) =>
  (String(s).toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map((t) => {
      const one = singular(t);
      return FOLD.get(one) ?? one;
    });

// Edit distance at most 1 (one letter changed, added, dropped, or two neighbours swapped).
const near = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) {
    return false;
  }
  let i = 0;
  while (i < a.length && a[i] === b[i]) {
    i += 1;
  }
  if (a.length === b.length) {
    return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
};

// Filled in lazily, once per index (so once per isolate), so a cold request pays only for
// what its query needs: each page's title and URL words (d.w, written by the build) as sets,
// and the typo-fix candidates by first letter.
const BRAND = 'turbodocx';
// Every page is about the brand, so next to other words it says nothing ("turbodocx signature").
// Inside a code name it stays ("x-turbodocx-signature").
const BRAND_WORD = /(^|\s)turbodocx(?=\s|$)/gi;
const withoutBrand = (query) => {
  const rest = query.replaceAll(BRAND_WORD, ' ');
  return tokenize(rest).length > 0 ? rest : query;
};
const MAX_FIXES = 3;
const caches = new WeakMap();
const cacheOf = (index) => {
  let c = caches.get(index);
  if (!c) {
    c = { title: [], slug: [], names: [], vocab: null };
    caches.set(index, c);
  }
  return c;
};
const indexed = (index, t) => index.docs.some((d) => Object.hasOwn(d.k, t));
// The indexed word one typo away that most pages have (index.v lists candidates, most pages
// first, grouped here by first letter once per index), or a fold one typo away ("pricng" -> price).
const fix = (index, c, word) => {
  if (!c.vocab) {
    c.vocab = new Map();
    for (const t of (index.v ?? '').split(' ')) {
      const group = c.vocab.get(t[0]);
      if (group) {
        group.push(t);
      } else {
        c.vocab.set(t[0], [t]);
      }
    }
  }
  const hit = (c.vocab.get(word[0]) ?? []).find((t) => near(word, t));
  if (hit) {
    return hit;
  }
  for (const [from, to] of FOLD) {
    if (near(word, from) && indexed(index, to)) {
      return to;
    }
  }
  return word;
};

// Query words as index terms: a word the index lacks is joined with its neighbour when the
// two form an indexed term ("turbo sign" -> turbosign), or, if it is long, replaced by its
// typo fix ("pyhton" -> python). Words with no match stay and simply score nothing.
// typing: the last word may be half typed ("salesf" -> salesforce). literal: change nothing.
const queryTerms = ({ index, c, query, typing, literal }) => {
  const words = tokenize(withoutBrand(query));
  const out = [];
  const fixed = [];
  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const known = indexed(index, word);
    const joined = word + (words[i + 1] ?? '');
    const completed =
      typing && !known && i === words.length - 1 && word.length > 2 && !/\s$/.test(query)
        ? (index.v ?? '').split(' ').find((t) => t.startsWith(word))
        : undefined;
    if (i + 1 < words.length && !(known && indexed(index, words[i + 1])) && indexed(index, joined)) {
      out.push(joined);
      i += 1;
    } else if (completed) {
      out.push(completed);
    } else if (known || literal || word.length < 5 || fixed.length >= MAX_FIXES) {
      out.push(word);
    } else {
      const to = fix(index, c, word);
      out.push(to);
      if (to !== word) {
        fixed.push([word, to]);
      }
    }
  }
  return { terms: [...new Set(out)], fixed };
};

// Each page scores the sum of its matched term weights (BM25F, precomputed at build), times
// how many query terms it matched, times a boost for how well the query and the page's title
// and URL slug cover each other ("pricing" -> /pricing, not every page that mentions prices).
// A page's other names (d.n, optional) count most: the more of one name the query says, the higher,
// and a query that is exactly a name counts double.
const TITLE_BOOST = 1;
const SLUG_BOOST = 2;
const NAME_BOOST = 12;
const EXACT_NAME = 2; // a name with the brand in it can cover more than 1

// Every matching page, best first: { terms, corrected, results: [{ page, score }] }. `corrected`
// is the query with its typos fixed, or ''. weigh(page) multiplies a page's score.
export function rank({ index, query, typing = false, literal = false, weigh = () => 1 }) {
  const c = cacheOf(index);
  const { terms, fixed } = queryTerms({ index, c, query, typing, literal });
  const counted = terms.filter((t) => t !== BRAND).length || 1;
  const cover = (set) => {
    const n = terms.filter((t) => set.has(t)).length;
    return n === 0 ? 0 : (n / counted) * (n / set.size);
  };
  const results = index.docs
    .map((page, i) => {
      const hits = terms.filter((t) => Object.hasOwn(page.k, t));
      if (hits.length === 0) {
        return { page, score: 0 };
      }
      const sum = hits.reduce((s, t) => s + page.k[t], 0);
      c.title[i] ??= new Set(page.w[0].split(' '));
      c.slug[i] ??= new Set(page.w[1].split(' '));
      c.names[i] ??= (page.n ?? []).map((name) => new Set(name.split(' ')));
      const named = Math.max(0, ...c.names[i].map((name) => cover(name)));
      const boost = 1 + TITLE_BOOST * cover(c.title[i]) + SLUG_BOOST * cover(c.slug[i]) + NAME_BOOST * named;
      return { page, score: sum * hits.length * boost * (named >= 1 ? EXACT_NAME : 1) * weigh(page) };
    })
    .filter((r) => r.score > 0)
    // oxlint-disable-next-line unicorn/no-array-sort -- toSorted is missing in older browsers, and readers search in theirs
    .sort((a, b) => b.score - a.score);
  let corrected = fixed.length > 0 ? query.toLowerCase().trim() : '';
  for (const [from, to] of fixed) {
    corrected = corrected.replace(from, to);
  }
  return { terms, corrected, results };
}

// audience: only pages written for it (d.a); no audience means every page.
export const search = (index, q, audience) =>
  rank({ index, query: q })
    .results.map((r) => r.page)
    .filter((page) => !audience || page.a === audience)
    .slice(0, MAX_RESULTS);

// The written answer to a common question, or undefined. An answer fires when the query has every
// word of one of its `needs` and no word outside `needs` and `allows`, so "price book" gets no price list.
export function answerFor({ answers, query }) {
  const words = tokenize(query);
  return answers.find(({ needs, allows }) => {
    const known = new Set(tokenize([needs, allows].join(' ')));
    return words.every((w) => known.has(w)) && needs.some((need) => tokenize(need).every((w) => words.includes(w)));
  });
}
