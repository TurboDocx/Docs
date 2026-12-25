// The search window without its looks: reduce() holds every move, viewOf() says what to show.
// SearchDialog draws it. Tests: node --test scripts/search-state.test.mjs
import { APP_BUCKETS, DEV_BUCKETS, PRODUCT_BUCKETS } from '../utils/docsBucket.mjs';
import { tokenize } from './core.mjs';
import { readerSearch } from './reader.mjs';
import { SUGGESTED } from './suggested.mjs';

const RECENT = 4;
const FIRST_ROWS = 5; // rows of the leading group before the other audience gets its line
const LEAD_ROWS = 3; // the same when the search is just a product
const PAGES = 10; // pages listed before "Show more pages"
const SIDES = { app: 'Using TurboDocx', dev: 'For developers' };

export const isDev = (page) => DEV_BUCKETS.includes(page.b);
const sideOf = (page) => (isDev(page) ? 'dev' : 'app');

export const START = { open: false, query: '', literal: false, chip: 'All', audience: 'all', active: null, limit: PAGES, data: 'none', index: null, recent: [] };
const TOP = { active: null, limit: PAGES }; // null: the view's own first row
const NO_FILTER = { chip: 'All', audience: 'all' };

export function reduce(state, action) {
  switch (action.type) {
    case 'open':
      return { ...state, ...TOP, open: true, data: state.data === 'failed' ? 'none' : state.data };
    case 'close':
      return { ...state, ...TOP, ...NO_FILTER, open: false, literal: false };
    case 'type':
      return { ...state, ...TOP, ...(action.query.trim() ? {} : NO_FILTER), query: action.query, literal: false };
    case 'clear':
      return { ...state, ...TOP, ...NO_FILTER, query: '', literal: false };
    case 'chip': // choosing the chosen chip clears it
      return { ...state, ...TOP, chip: state.chip === action.chip ? 'All' : action.chip, audience: action.chip === 'All' ? 'all' : (action.audience ?? state.audience) };
    case 'audience':
      return { ...state, ...TOP, chip: 'All', audience: action.audience };
    case 'move': {
      const { rows, active } = viewOf(state);
      if (rows.length === 0) return state;
      if (active < 0) return { ...state, active: action.by > 0 ? 0 : rows.length - 1 };
      return { ...state, active: (active + action.by + rows.length) % rows.length };
    }
    case 'point':
      return { ...state, active: action.active };
    case 'more':
      return { ...state, limit: state.limit + PAGES, active: action.active };
    case 'literal':
      return { ...state, ...TOP, literal: true };
    case 'loaded':
      return { ...state, data: 'ready', index: action.index };
    case 'failed':
      return { ...state, data: 'failed' };
    case 'retry':
      return { ...state, data: 'none' };
    case 'remember':
      return { ...state, recent: [action.query, ...state.recent.filter((q) => q !== action.query)].slice(0, RECENT) };
    case 'recall':
      return { ...state, recent: action.recent };
    default:
      return state;
  }
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const pageRows = ({ page, sections }) => [{ kind: 'page', page }, ...sections.map((section) => ({ kind: 'section', page, section }))];

const countChips = (results) => {
  const counts = {};
  for (const { page } of results) counts[page.b] = (counts[page.b] ?? 0) + 1;
  return counts;
};

// The quiet line to the pages of the other audience.
const crossRow = ({ side, counts, chip }) => {
  const pair = PRODUCT_BUCKETS.map(([, app, dev]) => [app, dev]).find((names) => names.includes(chip));
  const partner = pair?.find((name) => name !== chip);
  const chips = (side === 'dev' ? DEV_BUCKETS : APP_BUCKETS).filter((name) => counts[name]);
  const best = counts[partner] ? partner : chips.sort((a, b) => counts[b] - counts[a])[0];
  if (!best) return [];
  const count = counts[best];
  return [{ kind: 'cross', side, chip: best, count, text: `${best}: ${side === 'dev' ? `${plural(count, 'page')} with code and endpoints` : `${plural(count, 'guide')} for using the app, no code`}` }];
};

function groupsOf({ state, found, shown, counts, chip }) {
  const { lead } = found;
  const cutOff = (results) => ({ listed: results.slice(0, state.limit), more: results.length > state.limit ? [{ kind: 'more' }] : [] });
  if (chip !== 'All' || state.audience !== 'all') {
    const side = state.audience === 'all' ? sideOf(shown[0].page) : state.audience;
    const { listed, more } = cutOff(shown);
    const other = side === 'dev' ? 'app' : 'dev';
    return [
      { name: chip === 'All' ? SIDES[side] : chip, rows: [...listed.flatMap(pageRows), ...more] },
      { name: SIDES[other], rows: state.audience === 'all' ? crossRow({ side: other, counts, chip }) : [] },
    ];
  }
  const side = sideOf(shown[0].page);
  const other = side === 'dev' ? 'app' : 'dev';
  // The limit counts the leading side only, so "Show more pages" always adds some.
  const { listed: mine, more } = cutOff(shown.filter(({ page }) => sideOf(page) === side));
  const rest = shown.filter(({ page }) => sideOf(page) !== side);
  if (rest.length === 0) return [{ name: SIDES[side], rows: [...mine.flatMap(pageRows), ...more] }];
  const first = [];
  let cut = 0;
  while (cut < mine.length && (cut < 2 || first.length < (lead ? LEAD_ROWS : FIRST_ROWS))) {
    first.push(...(lead ? [{ kind: 'page', page: mine[cut].page }] : pageRows(mine[cut])));
    cut += 1;
  }
  const cross = lead || rest.length > 2 ? crossRow({ side: other, counts, chip: lead ?? shown[0].page.b }) : [];
  return [
    { name: SIDES[side], rows: first },
    { name: SIDES[other], rows: [...(lead ? [] : rest.slice(0, 2).map(({ page }) => ({ kind: 'page', page }))), ...cross] },
    { name: side === 'dev' ? 'More for developers' : 'More for using TurboDocx', rows: [...mine.slice(cut).flatMap(pageRows), ...more] },
  ];
}

// Suggestions under a failure or "No results" are not what was asked for, so none is active.
const suggest = ({ state, kind, status, pages }) => {
  const known = (page) => state.index?.docs.find((d) => d.u === page.u);
  const rows = SUGGESTED.map((page) => ({ kind: 'page', page: { ...page, h: known(page)?.h ?? [] } }));
  return { kind, status, pages, terms: [], groups: [{ name: 'Suggested', rows }], rows, active: Math.min(state.active ?? (kind === 'suggest' ? 0 : -1), rows.length - 1) };
};

// { kind: suggest | loading | failed | results | none, groups, rows (all groups in order), active, status, ... }
export function viewOf(state) {
  const query = state.query.trim();
  if (state.data === 'failed') return suggest({ state, kind: 'failed', status: 'Search is unavailable' });
  if (!query) return suggest({ state, kind: 'suggest', status: 'Type to search every page' });
  if (state.data !== 'ready') return { kind: 'loading', status: 'Getting search ready. Your search will run in a moment.', terms: [], groups: [], rows: [], active: -1 };

  const found = readerSearch({ index: state.index, query: state.query, literal: state.literal });
  if (found.results.length === 0 && !found.answer) return suggest({ state, kind: 'none', status: `No results for "${query}"`, pages: '0 pages' });

  const counts = countChips(found.results);
  const chip = counts[state.chip] ? state.chip : 'All';
  const shown = found.results.filter(({ page }) => (chip === 'All' || page.b === chip) && (state.audience === 'all' || sideOf(page) === state.audience));
  const groups = shown.length > 0 ? groupsOf({ state, found, shown, counts, chip }).filter((g) => g.rows.length > 0) : [];
  const rows = groups.flatMap((g) => g.rows);
  const chipsOf = (names) => names.filter((name) => counts[name]).map((name) => [name, counts[name]]);
  const dev = found.results.filter(({ page }) => isDev(page)).length;
  const pages = plural(shown.length, 'page');
  return {
    kind: 'results',
    status: found.corrected ? `Showing results for ${found.corrected}, ${pages}` : pages,
    pages,
    terms: found.terms,
    answer: found.answer,
    corrected: found.corrected,
    chip,
    emptyChip: state.chip === chip ? '' : state.chip,
    chips: { app: chipsOf(APP_BUCKETS), dev: chipsOf(DEV_BUCKETS) },
    audiences: { all: found.results.length, app: found.results.length - dev, dev },
    groups,
    rows,
    active: Math.min(state.active ?? 0, rows.length - 1),
  };
}

// Text cut into [piece, matched] for highlighting.
export function marks({ text, terms }) {
  const out = [];
  for (const piece of text.split(/([\p{L}\p{N}]+)/u).filter(Boolean)) {
    const hit = tokenize(piece).some((t) => terms.includes(t));
    const last = out.at(-1);
    if (last && last[1] === hit) last[0] += piece;
    else out.push([piece, hit]);
  }
  return out;
}
