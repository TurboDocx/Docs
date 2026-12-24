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
const MAX_FIXES = 3;
const caches = new WeakMap();
const cacheOf = (index) => {
  let c = caches.get(index);
  if (!c) {
    c = { title: [], slug: [], vocab: null };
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
const queryTerms = (index, c, q) => {
  const words = tokenize(q);
  const out = [];
  let fixes = 0;
  for (let i = 0; i < words.length; i += 1) {
    const known = indexed(index, words[i]);
    const joined = words[i] + (words[i + 1] ?? '');
    if (i + 1 < words.length && !(known && indexed(index, words[i + 1])) && indexed(index, joined)) {
      out.push(joined);
      i += 1;
    } else if (known || words[i].length < 5 || fixes >= MAX_FIXES) {
      out.push(words[i]);
    } else {
      fixes += 1;
      out.push(fix(index, c, words[i]));
    }
  }
  return [...new Set(out)];
};

// Each page scores the sum of its matched term weights (BM25F, precomputed at build), times
// how many query terms it matched, times a boost for how well the query and the page's title
// and URL slug cover each other ("pricing" -> /pricing, not every page that mentions prices).
const TITLE_BOOST = 1;
const SLUG_BOOST = 2;
export const search = (index, q) => {
  const c = cacheOf(index);
  const terms = queryTerms(index, c, q);
  const counted = terms.filter((t) => t !== BRAND).length || 1;
  const cover = (set) => {
    const n = terms.filter((t) => set.has(t)).length;
    return n === 0 ? 0 : (n / counted) * (n / set.size);
  };
  return index.docs
    .map((d, i) => {
      const hits = terms.filter((t) => Object.hasOwn(d.k, t));
      if (hits.length === 0) {
        return { d, score: 0 };
      }
      const sum = hits.reduce((s, t) => s + d.k[t], 0);
      c.title[i] ??= new Set(d.w[0].split(' '));
      c.slug[i] ??= new Set(d.w[1].split(' '));
      return { d, score: sum * hits.length * (1 + TITLE_BOOST * cover(c.title[i]) + SLUG_BOOST * cover(c.slug[i])) };
    })
    .filter((r) => r.score > 0)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, MAX_RESULTS)
    .map((r) => r.d);
};
