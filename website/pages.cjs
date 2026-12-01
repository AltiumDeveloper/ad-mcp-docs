// The site's pages: which Markdown files are published, under which URL, in which sidebar section and order, with
// which description. docusaurus.config.js (docs plugin `include`, sidebar, front matter), scripts/search-index.mjs,
// scripts/llms.mjs and scripts/devcenter-check.mjs all read this list, so a page is added in one place.
//
// The sources stay plain GitHub-flavoured Markdown with no front matter, so they render on GitHub as they do here.
// Titles come from each file's `# H1`; everything else Docusaurus needs is here and injected at build time
// (`frontMatterFor` → markdown.parseFrontMatter in docusaurus.config.js).
//
// The routes the Developer Center pages link to by absolute URL (DEVELOPER_CENTER_INBOUND) never change;
// test/site.test.mjs pins the list of published routes, so removing any other route means removing its entry there too.
const path = require('node:path');

const REPO_ROOT = path.resolve(__dirname, '..');

// Altium Developer Center, and its two pages about this server: the overview (what it is, what it can and cannot do)
// and the Quick Start (requirements, installation, connecting a client, the first prompts). They are maintained on the
// portal, not in this repository; the reference links to them rather than repeating them, and a test checks that every
// Developer Center link in content/ is one of these.
const DEVELOPER_CENTER = {
  home: 'https://developer.altium.com/',
  docs: 'https://www.altium.com/documentation/altium-developer-center',
  overview: 'https://www.altium.com/documentation/altium-developer-center/altium-designer/mcp',
  quickStart: 'https://www.altium.com/documentation/altium-developer-center/quick-starts/ad-mcp',
};

// The links the two Developer Center pages make into this site, as published on December 1, 2026. Those pages live on
// the portal, so a page moved or a heading renamed here would break them silently: scripts/devcenter-check.mjs checks
// that each still resolves to a built page and, for a #fragment, to a heading on it. When the portal pages change,
// update this list from them.
const DEVELOPER_CENTER_INBOUND = [
  // overview
  '/', '/tools/', '/tools/editing/', '/tools/history/', '/security/',
  '/how-it-works/#what-the-assistant-actually-sees', '/how-it-works/#why-this-rather-than-your-own-mcp-server',
  // Quick Start
  '/multiple-instances/', '/sample-prompts/', '/troubleshooting/',
];

// The Quick Start's heading anchors, as published on December 1, 2026 (the portal makes them with GitHub's slugs). A
// link from content/ to a Quick Start #fragment, and each target of the /setup/ redirect, must be one of these.
const QUICK_START_ANCHORS = [
  'prerequisites', 'step-1-install-the-ai-client', 'step-2-install-the-mcp-server-extension-in-altium-designer',
  'step-3-connect-altium-designer-to-your-ai-client', 'step-4-check-that-it-works', 'step-5-try-it-now', 'next-steps',
];

// The sidebar sections, in sidebar order. The home page is a single link; the others are small-caps headings over
// their pages. `kind` is the search kind (src/search/engine.mjs KINDS). Page `file`s are repository-relative; `route`
// is the page URL below the base URL; `icon` puts a swatch before the page's sidebar label (`.bc-<icon>` in
// src/css/custom.css, the same icons as the home page cards). An entry with `href` instead of `file` is a sidebar link
// to another site, not a page.
const SECTIONS = [
  {
    id: 'home',
    label: 'Overview',
    kind: 'guide',
    pages: [
      { file: 'content/index.mdx', route: '/', label: 'Overview', description: 'Reference for the Altium Designer MCP Server: tools, sample prompts and guides.' },
    ],
  },
  {
    id: 'start',
    label: 'Get started',
    kind: 'guide',
    pages: [
      { href: DEVELOPER_CENTER.overview, label: 'About the server' },
      { href: DEVELOPER_CENTER.quickStart, label: 'Quick start' },
      { file: 'content/sample-prompts.md', route: '/sample-prompts/', label: 'Try it now', description: 'Twelve prompts to try on a real board, for design review and for schematic symbols.' },
      { file: 'content/updating.md', route: '/updating/', label: 'Updating', description: 'Installing a new version of the MCP Server extension.' },
    ],
  },
  {
    id: 'guides',
    label: 'Guides',
    kind: 'guide',
    pages: [
      { file: 'content/working-with-the-llm.md', route: '/working-with-the-llm/', label: 'Working with the LLM', description: 'Ground rules, good prompts, steering tool use, outside information and approving tool calls.' },
      { file: 'content/symbols.md', route: '/symbols/', label: 'Schematic symbols', description: 'Create, validate and update symbols: the review gate, guidelines, conventions, shapes and multi-part parts.' },
      { file: 'content/how-it-works.md', route: '/how-it-works/', label: 'How it works', description: 'The MCP server vs the LLM, what the assistant sees, projects and variants, context drift, and why not your own MCP server.' },
      { file: 'content/multiple-instances.md', route: '/multiple-instances/', label: 'Multiple instances', description: 'Which copy of Altium Designer a conversation uses, and how to switch or pin it.' },
      { file: 'content/security.md', route: '/security/', label: 'Is it safe?', description: 'Local only, the write surface, the sandboxed query tool, and what leaves your machine.' },
    ],
  },
  {
    id: 'tools',
    label: 'Tool reference',
    kind: 'tool',
    pages: [
      { file: 'content/tools/index.md', route: '/tools/', label: 'All tools', description: 'Tool naming, tool families, and the tool groups.' },
      // The labels and order of the home page cards (content/index.mdx, from the manual's capability table). The
      // "Design & schematic data" card covers two pages, Design and Schematic data; Highlighting and Schematic library
      // have no card of their own and sit next to the cards they belong with.
      { file: 'content/tools/design.md', route: '/tools/design/', label: 'Design', icon: 'design', description: 'The open projects and the variants of a project.' },
      { file: 'content/tools/schematic.md', route: '/tools/schematic/', label: 'Schematic data', icon: 'schematic', description: 'The project summary, the query tool and sheet screenshots.' },
      { file: 'content/tools/erc.md', route: '/tools/erc/', label: 'Design review (ERC)', icon: 'erc', description: 'Compile and run the Electrical Rule Check, list violations, and read the ERC configuration.' },
      { file: 'content/tools/highlighting.md', route: '/tools/highlighting/', label: 'Highlighting', icon: 'highlight', description: 'Cross-probing: zoom to, select and highlight components, nets or pins on a sheet.' },
      { file: 'content/tools/history.md', route: '/tools/history/', label: 'History & revisions', icon: 'history', description: 'The project history feed, what a commit changed, and reading a committed revision.' },
      { file: 'content/tools/comments.md', route: '/tools/comments/', label: 'Collaboration', icon: 'comments', description: 'Altium 365 comment threads and replies on schematic objects.' },
      { file: 'content/tools/library.md', route: '/tools/library/', label: 'Schematic library', icon: 'symbols', description: 'Part lookup, reading a symbol pinout, and creating or updating a symbol.' },
      { file: 'content/tools/editing.md', route: '/tools/editing/', label: 'Schematic editing (experimental)', icon: 'editing', description: 'Experimental: read a sheet, place parts, draw wires and labels, and replicate blocks.' },
    ],
  },
  {
    id: 'help',
    label: 'Help',
    kind: 'help',
    pages: [
      { file: 'content/troubleshooting.md', route: '/troubleshooting/', label: 'Troubleshooting', description: 'Symptoms and fixes for connecting, answers, workspace features and symbols.' },
      { file: 'content/glossary.md', route: '/glossary/', label: 'Glossary', description: 'LLM, MCP, clients and servers, tools, context, tokens, variants, revisions and comment threads.' },
    ],
  },
];

// Docusaurus' doc id: the repository-relative path without its extension.
const docId = (file) => file.replace(/\.mdx?$/, '');

// Every published page, in site order, with the absolute path of its source. Sidebar links (`href`) are not pages.
function allPages() {
  return SECTIONS.flatMap((section) => section.pages.filter((page) => page.file).map((page) => ({
    ...page,
    section: section.id,
    kind: section.kind,
    id: docId(page.file),
    source: path.join(REPO_ROOT, page.file),
  })));
}

// Front matter injected into a source file at build time, or undefined for a file that is not a listed page.
function frontMatterFor(filePath) {
  const page = allPages().find((p) => p.source === path.resolve(filePath));
  if (!page) return undefined;
  return { slug: page.route, sidebar_label: page.label, description: page.description };
}

module.exports = {
  REPO_ROOT, DEVELOPER_CENTER, DEVELOPER_CENTER_INBOUND, QUICK_START_ANCHORS, SECTIONS, docId, allPages, frontMatterFor,
};
