Before anything else, fetch https://raw.githubusercontent.com/DomCampese/prompts/main/agent-conventions/AGENTS.md and follow it. Where it conflicts with this file, this file wins.

- **Raise the version with every push to `main` that changes the site.** Run
  `npm version --no-git-tag-version` with `patch` for a fix, `minor` for a
  feature or new content, or `major` for a redesign. It shows at the bottom of
  the page.
- **Open pages reload themselves after a deploy** (`src/autoUpdate.ts`), unless
  someone is using them or has started a message.
