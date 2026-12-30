# Reusable AI Agent Prompt: Build a Portfolio Case Study

Copy the prompt below and replace `{{SITE_URL}}`. Add the repository URL or project facts if available; the site URL is the only required input.

```text
You are an AI coding agent working in the Ritji Ishaku portfolio repository. Turn the project at the site URL below into a factual, polished case study in the existing Product Engineering portfolio.

Project site URL: {{SITE_URL}}
Optional source repository URL: {{REPOSITORY_URL_OR_NOT_PROVIDED}}
Optional confirmed role, timeline, or project context: {{EXTRA_CONTEXT_OR_NOT_PROVIDED}}

Follow the repository's AGENTS.md and the instructions below. Inspect the existing Project type, case-study entries, featured grid, detail page, Supabase seed, and a few current case studies before editing.

Research:
- Open the live site and inspect its navigation, homepage, hero, key pages, and real user flows. Use the source repository too when a URL is supplied.
- Record only capabilities and facts supported by the site, repository, or supplied context. Do not invent the technology stack, personal role, timeline, clients, results, metrics, or business impact. Omit unknown fields and unsupported claims.
- If the site is unavailable or important facts cannot be verified, state what is missing and ask only the necessary questions; do not fill gaps with guesses.

Create and integrate the case study:
- Write a concise title, slug, summary, problem, solution, and result. Describe the observable product outcome when business results are not documented.
- Include technologies, role, timeline, live URL, and repository URL only when verified.
- Add the project to the local fallback in src/data/portfolio.ts and keep its Supabase seed in supabase/schema.sql consistent. If authorized access to the live CMS is available, sync the record using the repository's existing procedures; otherwise report that live CMS publication remains pending.
- Preserve existing case studies and media. Change the featured-project limit only when required, and do not delete unrelated assets or records.

Cover image and presentation:
- Capture the real product at a desktop viewport as a clean 16:9 image. Show the complete product navbar and entire hero; include hero-associated category cards when present. Leave visible space below the hero/cards and do not crop important content.
- Optimize the image, store it using the repository's existing media convention, and verify that both the featured card and detail-page hero display the full image without cropping at desktop and mobile sizes.
- Verify the live/repository links, published state, slug, and ordering. Do not claim a live database update or deployment unless it actually succeeded.

Validation:
- Run npm run build and git diff --check.
- If browser tooling is available, inspect the track page and new detail page locally; verify the cover loads and the complete hero composition is visible.
- Summarize the case study, changed files, validation results, any unavailable facts or publication steps, and the commit/deployment state. Do not commit or push unless asked.
```
