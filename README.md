# AdGrowTech · Signal / Studio

Concept A is implemented as a local Astro proposal. The older kit notes below describe the starting materials. See the [implementation report](design-planning/IMPLEMENTATION.md), [audit](design-planning/WEBSITE_AUDIT.md) and [asset inventory](ASSET_MANIFEST.md).

Use Node 22.20 or compatible and npm. Run `npm ci` in a clean checkout, then `npm run dev`. Open the loopback URL printed by Astro. Run `npm test` for unit tests, Astro checks, TypeScript and the static build. Run `npm run preview` to serve the build.

Browser verification requires Python 3.10+ with Playwright and its Chromium browser. After building, run `npm run test:browser`. Set ENGINES to chromium,firefox,webkit for all three installed engines. For a project-path check, build with GITHUB_PAGES=true and run browser QA with PITCH_BASE=/adgrowtech-pitch-proposal. These commands are local. The existing main branch workflow publishes to GitHub Pages on push.

Use synthetic details in the local preview. No form delivery, CRM, tracking or owner approval is implied. Keep evidence and client materials out of public and dist.

## Original pitch kit v2
**Concept: Signal / Studio** · Private concept preparation · 30 Dec 2026

This pack is for Krishna to use with Codex before pitching an unsolicited redesign to AdGrowTech. It is not a published website, approval from AdGrowTech, or proof of client relationships. This kit supersedes the visual direction in the base PRD where the two differ; keep the original audit and functional requirements.

## Start in under five minutes
1. Unzip the entire folder into a new working directory (or feature branch of a new repo, never the live site).
2. Open it in Codex. Paste the text in MASTER_PROMPT.md (or the short launch prompt below).
3. Codex should read the files, implement the site, launch and test it, capture desktop/mobile references, fix issues, and return a private preview URL or local instructions. Do not publish to AdGrowTech's domain.
4. When the client approves the concept, request actual work images, logo, accurate results and contact integration; then replace illustrative assets and prepare the production release.

Short launch prompt:

> Read MASTER_PROMPT.md, AGENTS.md and every document in docs/. Build the complete AdGrowTech private pitch website from this pack. Use the exact Signal / Studio art direction and original particle component, local fonts, supplied licensed photos and design tokens. Reference the desktop/mobile art boards; do not reproduce 21st.dev demos or copy another agency. Make the design professional, responsive, accessible, fast, truthful and free of AI-template aesthetics. Implement the full site, run it and visually test multiple viewports; fix everything you find. Return a working private preview, screenshots and an honest verification report. Do not deploy to or edit the live client site, send leads, or invent proof.

## What's inside
- MASTER_PROMPT.md — detailed implementation instruction with exact decisions, test gates and delivery.
- AGENTS.md — persistent repo instructions and guardrails.
- docs/BASE_PRD.md — earlier 20-point audit, with six current-site screenshots in docs/audit-evidence/.
- docs/DESIGN_SYSTEM.md, MOTION_SPEC.md, CONTENT_AND_ROUTES.md, REFERENCES.md, QA_CHECKLIST.md — pitch-specific design and engineering handoff.
- docs/ART_DIRECTION_DESKTOP.png and ART_DIRECTION_MOBILE.png — original manually composed static visual targets. They are reference boards, not screenshots of the finished implementation.
- ART_DIRECTION_PREVIEW.html — offline static design sample; use a local web server to enable its animated particle module. It is not the completed website. Navigation deliberately jumps to its own design section.
- public/assets/ — three real CC0 photos, compressed WebP, original SVG graphics including static particle fallback, self-hostable font files and SIL OFL texts. See ASSET_MANIFEST.md.
- starter/ — original Canvas signal-field module, CSS tokens, lifecycle test and optional local smoke-test/board-render scripts. Reuse the module, but adapt its asset URLs to the chosen framework. It is not the whole application.

## Preview the design sample
From the unzipped directory: python -m http.server 8765
Then open http://localhost:8765/ART_DIRECTION_PREVIEW.html. Without a server, the sample still displays static art via its SVG. Alternatively open the PNG boards directly.

## Verification before handoff
Font files decoded successfully; three WebP photos decoded; JS module syntax and mocked lifecycle tests passed. Desktop/mobile PNG design studies were visually inspected. A browser smoke-test script is included but local Chromium was not available on the preparation machine; actual responsive rendering, animation, interactivity, performance, keyboard and accessibility must be verified by Codex during implementation. This is intentionally a pitch kit, not a claim of a full production build.
