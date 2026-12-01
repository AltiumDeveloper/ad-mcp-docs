# AGENTS.md

This repository holds the Altium Designer MCP Server documentation. Each folder's README says what the folder is for
and the rules for it; read it before you change anything in that folder.

## The one rule

> **The introduction and the Quick Start are on Altium Developer Center; everything else goes to `content/`.**

The [overview](https://www.altium.com/documentation/altium-developer-center/altium-designer/mcp) and the [Quick Start](https://www.altium.com/documentation/altium-developer-center/quick-starts/ad-mcp) are maintained on the portal, not here. The reference links to them
and never repeats them, and they link into the reference: keep the links listed in `DEVELOPER_CENTER_INBOUND` and the
Quick Start anchors in `QUICK_START_ANCHORS` (`website/pages.cjs`) in step with the portal pages.

## Folders

| Folder | What it is for |
| --- | --- |
| [`content/`](content/README.md) | The reference site's pages, with their rules, source text and writing style |
| [`website/`](website/README.md) | The site build and its checks |
| [`docs/`](docs/README.md) | Contributing, the security policy, open issues and working plans |

## Before you finish

`cd website && npm ci && npm test && npm run build` passes.
