// Unit tests for the site scripts: page URLs (pages.cjs), Markdown helpers, search ranking and the links to and from
// the Altium Developer Center pages. Run with `npm test`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import { linkProblem } from '../scripts/devcenter-check.mjs';
import { absoluteLinks, pageSections, pageTitle, readPages } from '../scripts/lib/markdown.mjs';
import { buildIndex } from '../scripts/search-index.mjs';
import { loadIndex, search } from '../src/search/engine.mjs';

const require = createRequire(import.meta.url);
const { DEVELOPER_CENTER, DEVELOPER_CENTER_INBOUND, QUICK_START_ANCHORS, SECTIONS, allPages } = require('../pages.cjs');

// The published page URLs, so a route is never added, moved or removed by accident. The ones the Developer Center pages
// link to (DEVELOPER_CENTER_INBOUND) never change; remove any other route together with its entry here.
const PUBLISHED_ROUTES = [
  '/',
  '/sample-prompts/', '/updating/', '/working-with-the-llm/',
  '/symbols/', '/how-it-works/', '/multiple-instances/',
  '/security/', '/troubleshooting/', '/glossary/',
  '/tools/', '/tools/design/', '/tools/schematic/', '/tools/highlighting/',
  '/tools/erc/', '/tools/history/', '/tools/comments/',
  '/tools/library/', '/tools/editing/',
];

test('every published page keeps its URL', () => {
  assert.deepEqual(allPages().map((page) => page.route).sort(), [...PUBLISHED_ROUTES].sort());
});

test('every page icon has its rule', () => {
  const css = readFileSync(new URL('../src/css/custom.css', import.meta.url), 'utf8');
  const icons = allPages().map((page) => page.icon).filter(Boolean);
  const cards = [...readFileSync(new URL('../../content/index.mdx', import.meta.url), 'utf8').matchAll(/bc-icon bc-([a-z]+)/g)].map((m) => m[1]);
  assert.ok(icons.length > 0 && cards.length > 0);
  for (const icon of new Set([...icons, ...cards])) {
    const rule = new RegExp(`\\.bc-${icon} \\{([^}]*)\\}`).exec(css)?.[1];
    assert.ok(rule?.includes('--bc-img') && rule.includes('--bc-bg'), `.bc-${icon} needs --bc-img and --bc-bg`);
  }
});

test('links to Developer Center use the URLs in pages.cjs', async () => {
  const known = new Set(Object.values(DEVELOPER_CENTER));
  const sidebar = SECTIONS.flatMap((section) => section.pages).filter((page) => page.href).map((page) => page.href);
  const sources = (await readPages()).map((page) => page.text);
  const linked = sources.flatMap((text) => [...text.matchAll(/https:\/\/www\.altium\.com\/documentation\/altium-developer-center[^\s)>"#]*/g)].map((m) => m[0]));
  for (const url of [...sidebar, ...linked]) assert.ok(known.has(url), `${url} is not one of DEVELOPER_CENTER in pages.cjs`);
});

test('pageSections: ## and ### sections with Docusaurus anchors, code left out', () => {
  const sections = pageSections([
    '# Title', 'Lead text.', '## ad_schematic_erc_run', 'Body `code` here.',
    '```bash', 'curl secret', '```', '### Iterate & rebuild', '#### Deeper', 'More.', '## ad_collaboration_comment_*',
  ].join('\n'));
  assert.deepEqual(sections.map((s) => s.anchor), [null, 'ad_schematic_erc_run', 'iterate--rebuild', 'ad_collaboration_comment_']);
  assert.equal(sections[0].text, 'Lead text.');
  assert.ok(!sections[1].text.includes('curl'));
  assert.equal(sections[2].text, 'Deeper More.');
});

test('pageTitle: the first H1 outside code', () => {
  assert.equal(pageTitle('```\n# not this\n```\n# `ad_` tools\n'), 'ad_ tools');
});

test('absoluteLinks: page links become Markdown-twin URLs, other links and code stay', async () => {
  const pages = await readPages();
  const page = pages.find((p) => p.route === '/sample-prompts/');
  const site = 'https://example.test/site';
  const text = [
    '[a](./tools/erc.md#ad_schematic_erc_run) [b](#schematic-symbols) [c](/glossary/) [d](https://x.test/y)',
    '<a href="#schematic-symbols">e</a> `[f](./symbols.md)`', '```', '[g](./symbols.md)', '```',
  ].join('\n');
  assert.equal(absoluteLinks(text, page, pages, site), [
    `[a](${site}/tools/erc.md#ad_schematic_erc_run) [b](${site}/sample-prompts.md#schematic-symbols) [c](${site}/glossary.md) [d](https://x.test/y)`,
    `<a href="${site}/sample-prompts.md#schematic-symbols">e</a> \`[f](./symbols.md)\``, '```', '[g](./symbols.md)', '```',
  ].join('\n'));
});

// Queries readers type, and a page (or tool) whose record must rank in the top three.
const EXPECTED = [
  ['ad_schematic_script_run', 'ad_schematic_script_run'],
  ['erc', 'Electrical Rule Check (ERC)'],
  ['drc', 'Electrical Rule Check (ERC)'],
  ['switch instance', 'If you run more than one copy of Altium Designer'],
  ['multi part', 'Creating, validating and updating schematic symbols'],
  ['active low', 'Creating, validating and updating schematic symbols'],
  ['ad_library_symbol_create', 'ad_library_symbol_create'],
  ['connector missing', 'Troubleshooting'],
  ['revision', 'Project history and revisions'],
  ['variant', 'The session flow: projects and variants'], ['ad_design_projectvariant_list', 'ad_design_projectvariant_list'], ['ad_schematic_object_highlight', 'ad_schematic_object_highlight'],
];

test('search: the expected page ranks in the top three', async () => {
  const { records, synonyms, index } = loadIndex(await buildIndex());
  for (const [query, page] of EXPECTED) {
    const top = search(index, records, query, { synonyms, limit: 3 }).map(({ record }) => record.t ?? record.n);
    const names = search(index, records, query, { synonyms, limit: 3 }).map(({ record }) => record.n);
    assert.ok(top.includes(page) || names.includes(page), `"${query}" → ${JSON.stringify(names)}, expected ${page}`);
  }
});

test('devcenter check: a link from the Developer Center must resolve, with its anchor', () => {
  const built = { 'tools/index.html': '<h2 id="naming">Naming</h2>' };
  const options = { readPage: (file) => built[file] ?? null };
  assert.equal(linkProblem('/tools/', options), null);
  assert.equal(linkProblem('/tools/#naming', options), null);
  assert.match(linkProblem('/tools/#gone', options), /no heading #gone/);
  assert.match(linkProblem('/tools', options), /trailing slash/);
  assert.match(linkProblem('/missing/', options), /no page/);
});

test('every link from the Developer Center pages is to a published page', () => {
  const routes = new Set(allPages().map((page) => page.route));
  for (const path of DEVELOPER_CENTER_INBOUND) assert.ok(routes.has(path.split('#')[0]), `${path} is not a published page`);
});

test('search: every tool-page record has its tool group, and the filter keeps only that group', async () => {
  const payload = await buildIndex();
  assert.deepEqual(payload.groups.map((g) => g.title), allPages().filter((p) => p.kind === 'tool' && p.icon).map((p) => p.label));
  const tools = payload.records.filter((r) => r.x);
  assert.ok(tools.length >= 28 && tools.every((r) => payload.groups[r.c]), 'every tool name record has a group');
  const { records, synonyms, index } = loadIndex(payload);
  const erc = payload.groups.findIndex((g) => g.slug === 'erc');
  const hits = search(index, records, 'run', { synonyms, toolGroup: erc });
  assert.ok(hits.length > 0 && hits.every(({ record }) => record.c === erc));
});

// The Developer Center pages live on the portal, so their heading anchors are pinned in pages.cjs (QUICK_START_ANCHORS,
// as published): every #fragment the reference links on them, and every target of the /setup/ redirect, must be one.
test('links to a Quick Start heading use one of its published anchors', async () => {
  const anchors = new Set(QUICK_START_ANCHORS);
  let checked = 0;
  for (const { text } of await readPages()) {
    for (const [, url, fragment] of text.matchAll(/(https:\/\/www\.altium\.com\/documentation\/altium-developer-center\/[^\s)#>"]+)#([^\s)>"]+)/g)) {
      assert.equal(url, DEVELOPER_CENTER.quickStart, `${url}#${fragment}: only the Quick Start's anchors are pinned`);
      assert.ok(anchors.has(fragment), `${url}#${fragment}: not a Quick Start heading (QUICK_START_ANCHORS)`);
      checked += 1;
    }
  }
  assert.ok(checked >= 1, 'expected the editing tools page link to Quick Start Step 3');
});

// /setup/ was the setup page until setup moved to the Quick Start: website/static/setup/index.html forwards old links.
test('/setup/ forwards each old section to a Quick Start heading', () => {
  const html = readFileSync(new URL('../static/setup/index.html', import.meta.url), 'utf8');
  assert.ok(html.includes(`'${DEVELOPER_CENTER.quickStart}'`), 'forwards to DEVELOPER_CENTER.quickStart');
  const targets = [...html.matchAll(/'[a-z0-9-]+': '([a-z0-9-]+)'/g)].map((m) => m[1]);
  assert.ok(targets.length >= 5);
  for (const target of targets) assert.ok(QUICK_START_ANCHORS.includes(target), `#${target} is not a Quick Start heading`);
  // #updating goes to this site's Updating page
  assert.ok(html.includes("location.replace('../updating/')") && allPages().some((p) => p.route === '/updating/'));
});
