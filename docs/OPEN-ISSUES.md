# Open issues

Things to confirm or follow up after the first publication. Page text states only what is known; the
unknowns are here.

## To confirm with the MCP Server team

1. **Which connector exposes `switch_altium_instance`.** The source manual says the assistant "always has" it and that
   one switch covers every Altium tool set; the reference says only that.
2. **The bridge executable and `--instance-id`.** The manual names the flag but not the executable or the
   configuration format per client; the reference sends readers to the configuration block shown on the preferences
   page. A short per-client example (Claude JSON, Codex TOML, VS Code) would help once the paths are stable.
3. **Release notes.** The reference says to check the release notes after each update but has nowhere to link.
   Decide where release notes live (here, a `CHANGELOG.md`, or Altium Designer's own release notes) and link them
   from `content/updating.md`.
4. **Supported clients beyond the three tabs.** Only Claude Desktop, Codex and VS Code are named; the **Custom** tab
   suggests others work. List the ones that are tested.

## Later

5. **Page comments.** The sibling sites show giscus comments (GitHub Discussions) on every page. Not set up here:
    it needs Discussions enabled on the repository and its ids in a `Comments` component, as in altium-auth.
