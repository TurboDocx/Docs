// How the search window answers people. Same engine as agents get (core.mjs), plus: a half-typed last
// word counts, app pages lead unless the search is a developer's, and matching sections are listed.
import { DEV_BUCKETS, PRODUCT_BUCKETS } from '../utils/docsBucket.mjs';
import { ANSWERS } from './answers.mjs';
import { answerFor, rank, tokenize } from './core.mjs';

const DEV_WORDS = /\b(sdks?|apis?|npm|pip|endpoints?|python|javascript|typescript|java|php|ruby|node(js)?|react|vue|angular|iframe|webhooks?|json|payloads?|curl|https?|backend|polling|hooks?|callbacks?|bearer|headers?|param(eter)?s?|uuid|programmatically)\b/g;
const CODE = /[a-z][A-Z]|(^|\s)\/\w|[_@]|\w\.\w/;
// Readers of both kinds type these, so neither side is favoured.
const EITHER = /\b(install|go)\b|\//;
// Camel case in a search means code, except in product names.
const BRANDS = /turbo(sign|quote|docx)|sharepoint|onedrive|hubspot|connectwise/gi;
// People say "endpoint" for "API"; the guides rarely do, so on its own the word finds the wrong pages.
const ENDPOINT = /\bendpoints?\b/gi;
const MAX_SECTIONS = 2;
const HEADING_BOOST = 0.5;

// How well the search and the page's best matching heading cover each other, 0 to 1.
const headingWords = new WeakMap(); // page -> the words of each heading
function headingCover({ page, words }) {
  if (!headingWords.has(page)) headingWords.set(page, page.h.map(([text]) => new Set(tokenize(text))));
  return Math.max(0, ...headingWords.get(page).filter(({ size }) => size > 0).map((heading) => {
    const hits = words.filter((word) => heading.has(word)).length;
    return hits ** 2 / (words.length || 1) / heading.size;
  }));
}

// { lead, weigh }: the chip a search for just a product should lead with, and what to multiply a
// page's score by, from its chip (page.b) and its headings.
function preferences(query) {
  const lower = query.toLowerCase();
  const topic = lower.replace(DEV_WORDS, '');
  const dev = topic !== lower || CODE.test(query.replace(BRANDS, ''));
  const product = PRODUCT_BUCKETS.find(([name]) => /^\W*$/.test(topic.replace(name, '')) && name.test(topic));
  const lead = product?.[dev ? 2 : 1];
  const devWeight = dev ? 1.6 : EITHER.test(lower) ? 1 : 0.5;
  const words = [...new Set(tokenize(query))];
  const audience = (page) => (page.b === lead ? 10 : DEV_BUCKETS.includes(page.b) ? devWeight : 1);
  return { lead, weigh: (page) => audience(page) * (1 + HEADING_BOOST * headingCover({ page, words })) };
}

// page.h: [[heading, id, first sentence]]
const matchingSections = ({ page, terms }) =>
  page.h
    .map((section) => ({ section, hits: tokenize(section[0]).filter((t) => terms.includes(t)).length }))
    .filter(({ hits }) => hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, MAX_SECTIONS)
    .map(({ section }) => section);

export function readerSearch({ index, query: typed, literal = false }) {
  const query = literal ? typed : typed.replace(ENDPOINT, 'api');
  const { lead, weigh } = preferences(query);
  const { terms, corrected, results } = rank({ index, query, literal, typing: !literal, weigh });
  return {
    lead: results[0]?.page.b === lead ? lead : undefined,
    terms,
    corrected,
    answer: answerFor({ answers: ANSWERS, query: corrected || query }),
    results: results.map(({ page }) => ({ page, sections: matchingSections({ page, terms }) })),
  };
}
