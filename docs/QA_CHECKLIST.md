# Quality gates / implementation and pitch
A checked item must have evidence. Keep this list as the acceptance checklist when Codex builds the actual site. The kit itself is not a completed website.

## Before coding
- [ ] Read all docs and compare original audit to proposed visual direction.
- [ ] Confirm local portfolio assets are illustrative/approved; no stock used as client work.
- [ ] Verify the repo/build system; do not modify client live site.
- [ ] Make the pitch preview private or local and noindex.
 
## Content / UX
- [ ] Explicit private concept label; real scope only, no fake testimonials/metrics/logos.
- [ ] First viewport explains who the company is and what it offers.
- [ ] One main CTA; secondary takes visitor to genuine work/approach.
- [ ] Six honest engagement summaries and functional detail routes.
- [ ] Three grouped service categories with detailed real links.
- [ ] Navigation, logo, mobile menu, FAQ, case filters and all links work.
- [ ] No # dummy, copied external artwork, unapproved client imagery or AI-generated fake assets.
- [ ] Contact preview form validates locally, announces field errors, preserves content, and never sends external messages or leaks PII.
- [ ] All published business contact details from current site; no invented social links or office address.
 
## Visual test
- [ ] Review actual screenshots at 1440, 1024, 768, 430, 390, 360 and 320 CSS px.
- [ ] Compare against supplied concept boards: controlled particle signature, big type, paper sections, images with captions, consistent aligned grid.
- [ ] Test desktop nav, small-screen menu, focus/hover/touch, 200% zoom.
- [ ] No overlapping text, clipped headline, horizontal overflow, blank state, layout shift, broken image or loading skeleton at stable view.
- [ ] Verify typography loaded locally, correct contrast, consistent line lengths, stable image framing.
 
## Motion
- [ ] Reduced-motion selected before load and toggled during session; all content visible.
- [ ] Canvas offscreen/hidden tab pauses; one loop; route transitions clean up observers/listeners.
- [ ] Mobile scene reduced points and motion, native touch/scroll, no pointer-only features.
- [ ] Scroll reveal progressive enhancement; fallback static; no forced timeline or autoplay sound.
- [ ] Actual frame timing profiled on representative device; degrade when animation is expensive.
 
## Engineering
- [ ] Build and typecheck/lint; no runtime errors; dependency lockfile; test results captured.
- [ ] Link validation, unit tests for schema, motion lifecycle and form/filters; browser tests for core flow.
- [ ] Self-hosted local assets, responsive dimensions and appropriate alt text.
- [ ] Accessible landmarks/nav/order, single H1 per page, keyboard/visible focus, minimum target design rule 44px, screen reader and axe check; WCAG AA target.
- [ ] Mobile lab Lighthouse ≥90 target median of three defined runs, no claims until run. Field CWV targets good p75 only after production data.
- [ ] Preview privacy: no third-party form endpoint, analytics, chat widgets or tracking. No external messaging; no real lead data submitted in tests.
 
## Handoff
- [ ] Local run commands or private preview link, actual screenshot evidence and QA log.
- [ ] Source code with AGENTS instructions, manifest, original assets and licenses.
- [ ] List missing owner-approved project screenshots, logos, metrics, team photos, legal review, contact delivery and analytics.
- [ ] Production release only after written approval and verified integration, backups/rollback and post-release verification.
 
## Kit pre-delivery verification (actually completed)
- Three CC0 photographs transferred and decoded; resized web previews converted to 1000×666 WebP, verified.
- Three local WOFF2 fonts generated as Latin subsets and decoded; matching OFL notices included.
- Original Canvas module parsed; Node lifecycle mock passed deterministic point count, max DPR, visibility, reduced motion and disposal.
- Desktop/mobile concept PNGs produced and visually inspected. Contrast token pairs calculated (DESIGN_SYSTEM.md).
- Full browser verification of ART_DIRECTION_PREVIEW.html could not run here: local Chromium executable absent. Included starter/check_preview.py is a portable smoke-test script for a machine with Playwright Chromium. Do not represent any browser/functional/performance test as passed before implementation.
