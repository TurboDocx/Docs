#!/usr/bin/env node
// Search for Agents relevance benchmark. Runs every query in scripts/search-benchmark.json
// through the real search code (functions/_middleware.js) against the built index, and
// reports MRR, top-1 and top-3 plus query time and index size. Needs a build first.
//
//   node scripts/search-eval.mjs                  report
//   node scripts/search-eval.mjs --check          also fail unless the targets below hold
//   node scripts/search-eval.mjs --save-baseline  record this run as scripts/search-eval-baseline.json
//   node scripts/search-eval.mjs --verbose        list every query, not only the misses
//
// A query counts as a hit at the rank of its best page or of any page in `also`.
// "strict top-1" counts only the best page. `none` queries must return no results.
// Same script as the other TurboDocx site's copy; keep them in step.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const bench = JSON.parse(fs.readFileSync(path.join(root, 'scripts/search-benchmark.json'), 'utf8'));
const baselineFile = path.join(root, 'scripts/search-eval-baseline.json');
const indexFile = path.join(root, bench.index);

// Targets (see the benchmark's PR): hit rates over answerable queries, query time on the real index.
const TARGET = { top1: 0.75, top3: 0.9, p95Ms: 2, maxGrowth: 2 };

if (!fs.existsSync(indexFile)) {
  console.error(`search-eval: ${bench.index} is missing; build the site first.`);
  process.exit(2);
}
const raw = fs.readFileSync(indexFile, 'utf8');
const t0 = performance.now();
const index = JSON.parse(raw);
const parseMs = performance.now() - t0;

// The middleware is not an ES module file by extension, so load it the way the tests do.
const src = fs.readFileSync(path.join(root, 'functions/_middleware.js'), 'utf8');
const { search, onRequest } = await import(`data:text/javascript,${encodeURIComponent(src)}`);

const problems = [];
const urls = new Set(index.docs.map((d) => d.u));
const full = (p) => `${bench.site}${p}`;
for (const q of bench.queries) {
  for (const p of [q.best, ...(q.also ?? [])].filter(Boolean)) {
    if (!urls.has(full(p))) problems.push(`"${q.q}": ${p} is not in the index`);
  }
}

// First search warms the code path (the lazy setup it does once per isolate counts as cold).
const t1 = performance.now();
search(index, 'warm up');
const firstMs = performance.now() - t1;

const answerable = bench.queries.filter((q) => !q.none);
const rows = bench.queries.map((q) => {
  const got = search(index, q.q).map((d) => d.u);
  if (q.none) return { q, got, ok: got.length === 0 };
  const ok = new Set([q.best, ...(q.also ?? [])].map(full));
  const rank = got.findIndex((u) => ok.has(u)) + 1;
  const strict = got.indexOf(full(q.best)) + 1;
  return { q, got, rank, strict };
});

const share = (f) => answerable.length && rows.filter((r) => !r.q.none && f(r)).length / answerable.length;
const metrics = {
  queries: bench.queries.length,
  answerable: answerable.length,
  top1: share((r) => r.rank === 1),
  top3: share((r) => r.rank >= 1 && r.rank <= 3),
  strictTop1: share((r) => r.strict === 1),
  mrr: rows.filter((r) => !r.q.none).reduce((s, r) => s + (r.rank ? 1 / r.rank : 0), 0) / answerable.length,
  noneCorrect: rows.filter((r) => r.q.none && r.ok).length,
  none: rows.filter((r) => r.q.none).length,
};

// Timing: every query many times; p95 of single calls.
const times = [];
for (let i = 0; i < 200; i++) {
  for (const q of bench.queries) {
    const s = performance.now();
    search(index, q.q);
    times.push(performance.now() - s);
  }
}
times.sort((a, b) => a - b);
const p95 = times[Math.floor(times.length * 0.95)];
const bytes = Buffer.byteLength(raw);

// No-result queries through the real handler: 200 with the empty-results body.
for (const r of rows.filter((x) => x.q.none)) {
  const env = { ASSETS: { fetch: async () => new Response(raw, { headers: { 'Content-Type': 'application/json' } }) } };
  const res = await onRequest({
    request: new Request(`${bench.site}/.well-known/search?q=${encodeURIComponent(r.q.q)}`),
    env,
    next: () => Promise.resolve(new Response('')),
  });
  const body = await res.text();
  if (res.status !== 200 || !body.startsWith('# Search results') || !body.includes('No results.')) {
    problems.push(`"${r.q.q}" should answer with the empty-results body`);
  }
}

const pct = (x) => `${(x * 100).toFixed(1)}%`;
const short = (u) => (u ?? '').replace(bench.site, '');
console.log(`search-eval: ${bench.site} (${bench.index})`);
console.log(
  `  answerable ${metrics.answerable}: top-1 ${pct(metrics.top1)}, top-3 ${pct(metrics.top3)}, MRR ${metrics.mrr.toFixed(3)}, strict top-1 ${pct(metrics.strictTop1)}`,
);
console.log(`  no-result queries: ${metrics.noneCorrect}/${metrics.none} empty`);
console.log(
  `  query p95 ${p95.toFixed(3)} ms, max ${times.at(-1).toFixed(3)} ms; first query ${firstMs.toFixed(2)} ms; index JSON.parse ${parseMs.toFixed(2)} ms; index ${(bytes / 1024).toFixed(1)} KB`,
);
for (const r of rows) {
  const miss = r.q.none ? !r.ok : r.rank !== 1;
  if (!miss && !args.has('--verbose')) continue;
  const where = r.q.none ? (r.ok ? 'empty' : `${r.got.length} results`) : r.rank ? `rank ${r.rank}` : 'not in top 10';
  console.log(`  ${miss ? 'MISS' : 'ok  '} [${r.q.kind}] "${r.q.q}": ${where}; got ${r.got.slice(0, 3).map(short).join(', ') || '(none)'}`);
}

const baseline = fs.existsSync(baselineFile) ? JSON.parse(fs.readFileSync(baselineFile, 'utf8')) : null;
if (args.has('--save-baseline')) {
  const ranks = Object.fromEntries(rows.filter((r) => !r.q.none).map((r) => [r.q.q, r.rank]));
  fs.writeFileSync(baselineFile, `${JSON.stringify({ metrics, bytes, p95Ms: Number(p95.toFixed(3)), ranks }, null, 2)}\n`);
  console.log(`  saved ${path.relative(root, baselineFile)}`);
}

if (args.has('--check')) {
  if (metrics.top1 < TARGET.top1) problems.push(`top-1 ${pct(metrics.top1)} is below ${pct(TARGET.top1)}`);
  if (metrics.top3 < TARGET.top3) problems.push(`top-3 ${pct(metrics.top3)} is below ${pct(TARGET.top3)}`);
  if (metrics.noneCorrect !== metrics.none) problems.push('a no-result query returned results');
  if (p95 >= TARGET.p95Ms) problems.push(`query p95 ${p95.toFixed(3)} ms is not under ${TARGET.p95Ms} ms`);
  if (baseline) {
    if (metrics.mrr <= baseline.metrics.mrr) problems.push(`MRR ${metrics.mrr.toFixed(3)} is not above the baseline ${baseline.metrics.mrr.toFixed(3)}`);
    if (bytes > baseline.bytes * TARGET.maxGrowth) problems.push(`index ${bytes} bytes is more than ${TARGET.maxGrowth}x the baseline ${baseline.bytes}`);
    for (const r of rows.filter((x) => !x.q.none)) {
      if (baseline.ranks[r.q.q] === 1 && !(r.rank >= 1 && r.rank <= 3)) problems.push(`"${r.q.q}" was top-1 in the baseline and is now out of the top 3`);
    }
  }
}

if (problems.length) {
  for (const p of problems) console.log(`  FAIL ${p}`);
  process.exit(1);
}
