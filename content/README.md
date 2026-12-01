# Published content

The pages of the reference site, `https://docs.developer.altium.com/ad-mcp-docs/`, which `website/` builds on every
merge to `main`. A file here is published only when `website/pages.cjs` lists it, so this README is not.

Everything that changes with a release belongs here: tool names and behavior, sample prompts, guides, configuration
detail, troubleshooting and the glossary. The introduction and the quick start are the
[overview](https://www.altium.com/documentation/altium-developer-center/altium-designer/mcp) and the [Quick Start](https://www.altium.com/documentation/altium-developer-center/quick-starts/ad-mcp) on Altium Developer Center, maintained on the portal; a fact lives in
one of the two places, and the other links to it.

## Rules

- **Plain Markdown, no front matter.** `.md` is CommonMark, not MDX, so a page renders the same on GitHub and on the
  site. Titles come from the `# H1`; labels, order, URLs and descriptions come from `website/pages.cjs`. The one
  exception is the home page, `index.mdx`, which uses the theme's `hero-actions` and `bc-grid` markup.
- **A new page is added to `website/pages.cjs`,** in its section, and its route to `PUBLISHED_ROUTES` in
  `website/test/site.test.mjs`. A link to an unlisted page fails the build.
- **Routes the Developer Center links to never change** (`DEVELOPER_CENTER_INBOUND` in `website/pages.cjs`, checked
  by `npm run build`). Remove any other route together with its `PUBLISHED_ROUTES` entry. A page whose content moves
  elsewhere can leave a redirect behind, as `/setup/` does (`website/static/setup/`).
- **Links:** relative `.md` links between pages (`./tools/erc.md#ad_schematic_erc_run`); the Developer Center pages by the URLs in `DEVELOPER_CENTER` in
  `website/pages.cjs` (a test enforces it), with a `#fragment` for a Quick Start step
  (`…/quick-starts/ad-mcp#step-3-connect-altium-designer-to-your-ai-client`).
- **Anchors** are GitHub's slugs (`## The normal workflow` is `#the-normal-workflow`). The build fails on a broken
  link or anchor, including the anchors the Developer Center pages link to. A Quick Start anchor must be one of
  `QUICK_START_ANCHORS` in `website/pages.cjs`, which mirrors the published page.
- **Tool names are found by search from the tool tables:** `website/scripts/search-index.mjs` makes a record for every
  backticked tool name in the first column of a table, and for the tools a tool page names in prose. Keep a tool in
  its table's first column, in backticks.
- **The tool reference describes the current release.** When the extension changes, update the tool pages and any
  guide that mentions the change.
- **Unknowns, unconfirmed behavior and placeholder URLs** go to [`docs/OPEN-ISSUES.md`](../docs/OPEN-ISSUES.md),
  never into page text.

## Source text

The pages here (apart from the home page) are the *Altium Designer MCP Server — User Manual*, kept verbatim: one page
per section, or per subsection where a section is large (section 4 is one page per tool group; 7.5 and 7.7 have their
own pages). Change the wording only to follow a change in the product.

Sections 1 and 2 are on Altium Developer Center instead, and the reference links to them rather than repeating them:

- **Section 1** is the Developer Center overview. The home page keeps only the manual's first sentence, links to the
  overview and the Quick Start, and the capability table as its cards.
- **Section 2** is the Quick Start: requirements, installing the AI client and the extension, connecting them, and
  checking that it works. The reference has no setup page of its own; it links the Quick Start's steps, and
  `/setup/`, where section 2 used to be, forwards to the Quick Start. The portal pages are edited versions of these
  sections. The parts of section 2 the Quick Start leaves out are here instead: updating (2.6) is `updating.md`, and
  the note that **Install** writes every Claude configuration file, Microsoft Store installs included, is in
  Troubleshooting's row on Install warnings.

The only other edits the split makes are:

- section numbers dropped from headings, and heading levels shifted to fit the page;
- a cross-reference ("see section 4.8", "the next section") becomes a link whose text is the target's title;
- a list of the tool pages on `tools/index.md`, which replaces the subsections that followed it in the manual.

When the manual changes, carry the change over word for word: here for sections 3 to 9, and to the portal pages for
sections 1 and 2.

## Writing

For new text (the home page, the Developer Center pages, anything the manual does not cover), follow the manual's
voice: address the reader as "you", name the UI as Altium Designer shows it, in bold
(**Preferences → Data Management → MCP Server**), and quote example prompts in italics.
