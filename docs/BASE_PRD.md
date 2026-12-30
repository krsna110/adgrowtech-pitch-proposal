# AdGrowTech — Website Redesign PRD
**Version 1.0 | 30 December 2026 | Research, audit & implementation brief**

## 1. Decision / executive summary
AdGrowTech should evolve from a generic dark technology-agency landing page into a premium, evidence-led digital growth studio. The current message (marketing, engineering and AI delivered together) is worth preserving. The presentation needs to change: actual work and people should be the visual identity, not decorative technology icons.

**Recommended direction: Editorial Growth Studio.** Warm off-white surfaces, deep charcoal, the existing orange brand accent used sparingly, large confident typography, distinctive photography, authentic client artifacts, and precise cinematic movement. The website must feel crafted by an experienced studio, not produced from a template. It must sell a next conversation rather than simply enumerate services.

Primary CTA: **Discuss your project**. Secondary CTA: **Explore our work**. No artificial urgency, made-up social proof, invented metrics, AI-generated client/team photos, or decorative motion without a purpose.

This document is a proposal, not a claim that the redesign is already implemented or that conversion will increase. Brand assets and client permissions must be confirmed before publication.

## 2. Research scope and verified observations
- Source: [AdGrowTech homepage](https://www.adgrowtech.com/), reviewed live in Chromium at 1363 × 936 on 30 Dec 2026. Navigation, rendered desktop sections, accessible structure and selected DOM metadata were inspected. Six screenshots were captured from that visit. Page height was approximately 14,375 CSS px (~15.4 desktop viewport heights).
- Evidence: one H1; title, description, canonical, index/follow meta and ProfessionalService structured data exist. A skip link, labeled form fields, real phone/email/WhatsApp links and FAQ accordion are present. These foundations should be retained or improved.
- Main navigation is seven section links plus a CTA. Work contains six displayed engagement names; there are no actual links or buttons in the work section despite arrow affordances. Current footer has five social links pointing to #.
- The live form's rendered DOM showed neither native required attributes nor named fields and no explicit action URL. JavaScript could handle submission; no live enquiry was sent, so delivery, backend validation, spam protection and confirmation behavior remain unverified.
- No mobile screenshot, measured contrast, real-user Core Web Vitals, Lighthouse score, analytics, accessibility screen-reader test, source repository, server logs, client assets or CMS access was available in this audit. Do not infer a broken feature, a slow score, or a compliance failure without testing. Mobile and full functional QA are required before launch.

## 3. Current website audit — findings and fixes

### P0 / launch blockers
**A01. Visible unfinished testimonials (screen 04).** Three client-voice cards contain literal placeholders for quotes, names and companies. This damages trust immediately. Hide the entire section until actual, consented testimonials are supplied; do not substitute AI-written quotes.

**A02. Proof without proof (screen 03).** Six work cards display client names, service tags and engagement labels, but the image areas are muted empty-looking gradients, not deliverables. Arrow icons suggest navigation while the section has no links/buttons. Replace with actual work stills and case-study routes. No figures until evidence is approved. If a project cannot be disclosed, use a permission-cleared anonymized study or omit it.

**A03. Broken social affordances (footer DOM).** Instagram, Facebook, LinkedIn, YouTube and X all resolve to #. Replace with verified official URLs or remove the icons. Never launch with placeholders.

**A04. Lead capture is not proven (screen 05 and form DOM).** Required-field asterisks appear, but native required attributes and field names are absent and the form has no explicit action. This does not prove the JS submission is broken. On staging, implement native and server validation, clear success/error states, privacy notice, spam controls and reliable delivery; test with an authorized test inbox. Never display success before persistence.

### P1 / major conversion and positioning gaps
**A05. Generic hero artwork (screen 01).** Dark grid, orange glow, orbit rings and floating icon chips communicate a broad tech aesthetic but not AdGrowTech's actual craft. The right half is mostly decorative. Replace with a real signature image or actual project montage. A restrained grid can remain as a brand detail, not the hero.

**A06. Competing CTAs (screen 01/05).** Start project and book consultation currently resolve to the same contact anchor; the hero also has explore services. Clarify the primary action and next step. One solid CTA, one quiet text link to work. A consultation CTA must lead to a real consultation path, not imply a calendar if none exists.

**A07. Too much service overlap (screen 02).** Twelve cards including umbrella digital marketing and separate SEO, PPC, social, local SEO, content and CRO repeat overlapping topics. Each has the same icon, title, generic sentence and disclosure structure. Group into three outcome-led pillars, keep the detailed offerings on relevant pages, and surface the right next step.

**A08. Work is too late in the scroll (screens 01–03).** About, services, multiple AI sections, reasons and process precede the proof of work. Put selected work immediately after the hero/short proof line; use actual case assets. No need to read a 14k-pixel page before seeing results.

**A09. Repeated AI narrative (screen 06).** AI automation and AI solutions/integrations are described in service cards, a workflow graphic, a tag list, and a second four-card grid. Consolidate into one compelling use-case section and a dedicated page. Explain the business input, what the automation does, human review, and tangible output.

**A10. Weak evidence for expertise.** An experience claim, broad industry coverage and a 360-degree claim are not strong evidence of outcomes. Verify the experience claim (including whether it is combined team experience), disclose precise project scope and real people. Avoid counter animations for nonmetrics.

**A11. Generic analytics/SEO illustrations.** The existing SEO block uses repeated illustrative search results and a mock analytics dashboard, and does label them illustrative. Honesty is good; however these are not client evidence. Replace with a permission-cleared, redacted analytics example or a clearly educational process diagram; never show simulated results as actual results or promise rankings.

**A12. Same visual rhythm throughout (screens 02, 03, 04, 06).** Rounded dark panels, borders and orange line icons dominate many adjacent sections; large generic headings and uniform card layouts reduce differentiation. Use editorial layouts, real media, contrasting chapter backgrounds and strong typography, with cards only where they help categorization.
 
**A13. Readability risk (screens 01/02/05/06).** Subdued gray copy, low-visibility card numbers, tiny monospace labels and dim input borders are perceptibly hard to scan. Measure contrast and improve text, focus, controls, and font sizes to WCAG AA. Do not use orange for small body text on light surfaces unless the pair passes.

**A14. Contact form friction (screen 05).** Name, email, phone, service and message all appear compulsory. There is no visible explanation of response procedure or consent near the button. Require only name, email, interest and brief description; phone, budget, timeline and company optional. Let visitors select uncertain/multiple needs. Acknowledge next steps, use published and confirmed contact methods.

**A15. Content reveals rely on opacity (initial accessibility tree).** Many below-fold groups begin at opacity zero. A failure in reveal initialization or reduced-motion handling could hide important content. Keep content present by default and animate presentation progressively; test without JavaScript and reduced motion.

**A16. Small-screen and input-mode risk.** Desktop has sticky navigation, decorative pointer treatment and dense multi-column work/services. Mobile cannot be judged from desktop screenshots. Explicitly require stacked content, native scrolling, no horizontal overflow, touch alternatives and keyboard access, test 320–430px.

### P2 / structural and maintainability gaps
**A17. Flat information architecture.** Service and company navigation mostly jump to anchors; individual work/service pages are not exposed by current work and service navigation. Build substantial pages (not doorway pages) for core service pillars, selected detailed offerings and real projects. Keep existing anchors reachable during migration.
**A18. Missing differentiated human story.** No visible team photography or human account of how the studio works in the captured journey; no actual team/story evidence in the observed copy. Add named team biographies and real studio images only if cleared; if team information is unavailable use authentic project process evidence.
**A19. Lack of buyer-oriented process detail.** Current six steps name stages but not outputs and ownership. Replace with four stages: Diagnose → Plan → Build → Improve, each with deliverables and review milestones.
**A20. Weak measurement/launch visibility.** DOM shows baseline SEO metadata and structured data. Actual indexing, event tracking, form delivery, performance and conversion are not verified. Establish baseline in Search Console/analytics before launch, validate tracking and preserve URLs. No fabricated audit scores.

## 4. Reference research — what to borrow, not clone
These public agency sites were researched for their positioning, information architecture, work examples and design approach; this is not a pixel-level reverse-engineering of the references.

- **[Instrument](https://www.instrument.com/)** — cohesive design/marketing/product positioning, featured work categories, roster and short service framing. Borrow its work-first credibility and three capability groups.
- **[Work & Co](https://work.co/)** — specific named engagements, outcome-oriented product stories and clear expertise/process/leadership hierarchy. Borrow precise captions and project outcomes, never use its client names as AdGrowTech proof.
- **[BASIC/DEPT — Moves case study](https://www.basicagency.com/case-studies/moves-architecture-website-design-branding)** — describes editorial and documentary storytelling with real team photographs, quotations, typography, video and interaction. Borrow authored narrative transitions and human artifacts, not a complex clone.
- **[Clay](https://clay.global/)** — individual capability descriptions paired with visuals, a coherent brand/product/website/development story. Borrow large imagery and legible service explanations.
- **[IDEO](https://www.ideo.com/)** — immediately understandable human-centered identity and featured work told as problem/outcome stories. Borrow plain-language positioning and authentic subject matter.
- **Synthesis:** Work & Co / Instrument supply the credibility architecture; BASIC/DEPT supplies editorial motion thinking; Clay supplies visual craft. AdGrowTech's identity remains orange/charcoal with real Indian business context. No copied layouts, photography, brand assets or code.

## 5. Product requirements and success measures
### Audiences (hypotheses to validate with owner)
1. SMB founders or local businesses seeking qualified leads, websites and less manual admin.
2. Growing brands and e-commerce teams needing more efficient paid acquisition, conversion and content.
3. Operators needing a practical custom application or AI-assisted workflow, integrations and handoffs.
Each should recognize a relevant problem, see an actual example and reach an appropriate inquiry path within two interactions of the homepage.

### Goals
- Communicate what AdGrowTech does and for whom in the first viewport.
- Make proof easy to inspect; lead with real projects and avoid unverifiable claims.
- Convert interested visitors through a short, trustworthy enquiry journey with measurable source/intent.
- Preserve organic visibility and terms/privacy routes during migration.
- Make the site editable by authorized staff and reusable for future case studies.

### KPIs (baseline first; targets are proposals, not historical claims)
- Primary: qualified enquiry rate = qualified unique enquiries / eligible sessions; establish 28-day baseline, aim +20% relative within 60–90 days subject to traffic and seasonality.
- Secondary: successful enquiries, consultation requests, service-to-case clicks, work-to-contact journeys, valid WhatsApp intent clicks, form start-to-success completion, lead qualification rate.
- Guardrails: no increase in spam/duplicate leads; no regression in indexed URLs, organic traffic or speed. Segment by source, device and page; no personal details in analytics event payloads.
- Field CWV p75 Good: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. No claimed current scores.

## 6. Sitemap and navigation
- / — Homepage
- /services — three capability pillars, all offerings categorized
- /services/growth-marketing — strategy, SEO/local SEO, performance/PPC, social/content, email, analytics, CRO
- /services/web-app-development — sites, landing pages, e-commerce, CMS, web/mobile apps, APIs, payments and integrations
- /services/ai-automation — agents/chatbots, WhatsApp, lead qualification, customer support, CRM, document/data/content workflows and voice AI; boundaries and review
- /work — curated index with categories and accessible filters
- /work/[slug] — verified case studies
- /about — people, approach, studio story, validated experience, operating model
- /contact — same enquiry component / contact details, optional confirmed scheduling
- /privacy-policy/ & /terms/ — preserve and have owner/legal review.
- /insights (Phase 2) only when original, useful articles are ready. Optional industry detail pages only with meaningful differentiated content.
Navigation: Work / Services / About / Contact + orange CTA. Home via logo. Mobile menu with visible close, Escape/back, body scroll restoration, focus management. Service menu grouped, no hover-only links.

## 7. Homepage: screen-by-screen specification
### 01 / Hero — communicate and demonstrate
Desktop: 12-column editorial grid, 6 columns copy/6 real media; asymmetrical crop; top nav over a solid light or dark surface. Mobile: headline → summary → CTA → visual. Proposed H1: **More demand. Better digital experiences. Less manual work.** Supporting line: We bring marketing, websites, applications and AI workflows together to help growing businesses reach customers and operate smarter. CTA Discuss your project; secondary Explore our work. Use a real client deliverable montage or original studio photograph, with visible caption. Do not use a fake dashboard or people.

### 02 / Proof strip
A simple text-led line describing offerings and Bhopal base, plus up to 4–6 permission-cleared client marks (no infinite marquee required). If permission absent, say what the studio delivers and show actual work only. 10+ years only if the owner validates its meaning.

### 03 / Selected work
Two oversized editorial feature projects then one narrower project, alternate media/text. Show real screenshots, campaigns, collateral and data only with permission. Each card: project title, sector, challenge in a sentence, services, approved outcome, prominent visible case-study link. Desktop asymmetry; mobile vertical stack. No fake "view" arrow. Remaining approved projects in /work.
Current inventory to validate: Design Aspirants (education, SEO/social/web presence), Janta Kumari (fashion/social/content/identity), Palm Leylines (real estate/social/content), Zerone Fit (fitness brand/content), Frozen Bottle (F&B analytics/SEO), Homely Decor (ecommerce/web UX). These are names and descriptions displayed by the existing site, not independently verified results; owner must confirm publication rights and actual scope.
Prioritize Homely Decor for visual web work, Janta Kumari for campaign/brand craft, and Frozen Bottle for performance proof, conditional on usable assets.

### 04 / Three capabilities
Numbered editorial rows, not 12 identical cards:
1. Grow demand — performance marketing, SEO, social and conversion.
2. Build experiences — websites, commerce, custom web/mobile apps and integrations.
3. Automate operations — practical AI/WhatsApp/CRM workflows and agents.
Each has 30–45 words, a real representative asset and a "Explore [pillar]" link. Keep detail on pillar pages.

### 05 / AI automation in action
Use one trustworthy workflow: example inquiry → validation → routing → follow-up draft → human approval / handoff → CRM update. Real anonymized recording of a workflow in a test environment, or a hand-designed SVG diagram labeled Example workflow. Show the actual value (time saved, faster follow-up) only when measured; otherwise describe intended benefit. Include failure handling, human review, consent and safe data handling. No holograms, AI brain art, floating robot mascots or fake conversational outputs.

### 06 / How we work
Four deliverable-led stages: Diagnose (audit + clear objectives), Plan (roadmap, scope, KPIs), Build (design, engineering and campaigns with review milestones), Improve (reporting, experiments and iterations). Include what the client receives and what approval is required, not vague promises. Use staggered typographic line/highlight as scroll progresses, no forced scroll.

### 07 / Studio & people
Real studio/people photos, short positioning story, names and roles with consent, short collaboration model. If no team assets yet, display authentic work-in-progress photographs or design drafts and text without invented staff. Optional approved testimonial, maximum one or two; hide block when not available. A genuine quote with source and project context is better than three generic cards.

### 08 / FAQ
5–7 questions chosen from actual sales discussions: services, engagement process, realistic scope/timelines, AI integrations, support, budgets and how to begin. All answers owner-reviewed. Accessible disclosure, no auto-open scrolling. Avoid redundant service lists.

### 09 / Contact and footer
Closing sentence and short lead form with direct email/phone/WhatsApp choices. Clear acknowledgment and next step; no unverified response-time promise or booking claim. Footer groups real page links, verified profiles and legal routes. Consider a subtle contrasting orange closing panel with dark text; contrast verified. Do not cover content with floating WhatsApp widgets.

## 8. Visual design system — Anti-AI-Slop rules
**Concept: editorial precision + genuine business imagery.** Use scale, restraint, alignment and material reality rather than effects. Light canvas dominant (roughly 65%, dark chapters 30%, accent 5% as a design intention, not a hard metric). Retain orange identity but make it a signal for action and selected words.

Proposed tokens (confirm against official brand assets): ink #171714; paper #F5F3EE; white #FFFFFF; dark #141412; secondary light #575752; secondary dark #B8B8AF; border light #D8D5CE/dark #383834; brand orange #FF7A21; deep orange #B64212 for small light-background text only after contrast test. Use dark text on orange CTA, not white by default.
Typography: self-hosted variable Manrope or similar distinctive contemporary grotesk (headings); Inter or Source Sans 3 for copy; no more than two families. Desktop H1 clamp(52px, 6.6vw, 104px), H2 40–64px, mobile H1 38–54px, body 17–20px desktop / 16–18px mobile, line height 1.5–1.65. Avoid tiny gray labels, excessive monospace and all-caps.
Layout: 1440px canvas, content max 1280px, 12-column grid, 24px desktop gutters; mobile 16–24px sides, four columns. Spacing scale 8/12/16/24/32/48/64/96/128; desktop section 96–128px, mobile 56–80px. Radius 0–12px (image crops 4–8px), straight dividers and whitespace; use pill chips only when meaningful; avoid universal rounded rectangles.
Imagery: real client product shots and campaigns, real project screenshots, actual on-site portraits, original documentary photos with natural tones and purposeful cropping. Source list for each asset: creator, client authorization, captured date, allowed uses, alt text, masking. If stock is necessary, use licensed editorial photography with neutral context; never pass it off as clients/team.
Hard no: fake person/testimonial/avatar/logo/metrics, generic 3D blobs, purple/blue neon gradients, glassmorphism everywhere, infinite icon clouds, artificial UI mockups representing results, random bento grids, fake cursor glows, stock handshake hero, meaningless animated arrows, auto-playing long background video, gratuitous AI terminology. No copied agency assets or layouts.

## 9. Motion direction and detailed animation spec
Motion uses transform/opacity preferentially, natural easing (e.g. cubic-bezier(.22,1,.36,1)), visual hierarchy and consistent timing. Native scrolling remains. Use CSS for simple states; GSAP/ScrollTrigger only where coordinated timelines matter. Treat motion as progressive enhancement, not a page-availability dependency.
- Header: sticky at rest, subtle background switch using CSS after scrolling; 180–240ms. Active page indicator, no bouncing.
- Hero: single entrance on load (not preloader), headline line masks 650–850ms, 70–100ms stagger, 12–24px translate; media reveal 700–900ms via clip/inset or simple transform; CTA accessible immediately. One-time only. No delay before content.
- Work: 450–650ms media mask on entry; captions reveal at most 180ms later, hover scale 1.02 within image boundary over 240ms plus arrow 4px. Native keyboard focus and tap have same feedback with no hidden content.
- Service chapters: each editorial row reveals when it nears viewport, 350–500ms, 12px max movement. Optional real-image preview on hover and focus for pointer devices only; use static images on touch.
- AI workflow: line/path draws as its section enters, 700–1100ms total; nodes highlight in sequence; replay optional and pause accessible. No repeated indefinite floating; no client data in demo.
- Process: thin progress line highlights current step as it enters, desktop only. All content visible as a regular numbered list without JS. No scroll lock or pinned sections beyond one optional compact work story (max one viewport length).
- FAQ/menu: 180–250ms accordion/menu transition, clear open state; focus preserved. Loading state for submissions, with actual success/error status.
- Reduced motion: respect prefers-reduced-motion; immediately show all content, eliminate parallax, clip/reveal effects, scroll-scrub, stagger and smooth-scroll; keep brief nonessential opacity changes only if appropriate. Keyboard, focus and screen reader behavior unaffected.
- Mobile (≤767px): native scroll; no custom cursor, animated backgrounds, scrolljack, hover-only effects, or video requiring heavy data. Smaller distances and shorter timing. Stop expensive effects offscreen; lazy-load noncritical animation and media. Test on midrange Android, not just desktop.
- Avoid global smooth-scroll hijacking; optional smooth anchors only for normal-motion preferences. No animation that makes text invisible if JS fails. 60fps target on capable devices, inspect long tasks and dropped frames; degrade if necessary.
- [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) supports responsive/reduced-motion timelines and cleanup; use current pinned version and test cleanup on route changes.

## 10. Case study & CMS/content model
Case: slug, approved title/brand, sector, short challenge, scope, team roles, dates, services, approach, deliverables, hero image, gallery/captions/alt, optional verified baseline/result/metric definition/timeframe/data source, testimonial permission, link, publish status, SEO metadata. If no data, use qualitative deliverables with accurate language; omit empty metrics. Never invent a case, quote or timeline. Each case page: lead image → problem → solution → implementation artifacts → validated result → relevant next CTA.
Service: slug, pillar, audience, problems, deliverables, process, related approved cases, FAQs, CTA, metadata.
Team/member: consent, verified role/name, photo, bio; unpublished by default.
Asset approval: design owner records provenance, usage rights, sensitivity review and anonymization status. Preview/published separation. Editable structured content with required fields and draft validation. Markdown/MDX content with schema validation is enough for v1 if technical team owns updates; use a headless CMS only if editors need it.

## 11. Functional and engineering architecture
Recommended stack for a greenfield build: stable Astro (static-first, islands where necessary) with TypeScript, CSS custom properties / modular styles, GSAP only for choreographed sections. Next.js with static/SSR is also acceptable if existing repo already uses it. Confirm source stack, deployment and actual business requirements first; don't rewrite an established web stack without benefit.
- Reusable semantic components: Header, Button/Link, Hero, WorkFeature, ServiceRow, Workflow, ProcessSteps, FAQ, ContactForm, Footer.
- Pages prerender content with crawlable links. Avoid hydrating the entire site just to animate. Responsive AVIF/WebP, properly sized srcset, explicit width/height, preload only hero image and essential fonts; defer below-fold media. Use video poster, short muted optional playback with controls, quality encodes and captions as relevant.
- Form: POST /api/enquiries or approved existing form service. Validate server-side, trim/sanitize and bound values, honeypot/rate limiting, idempotency, timeout/retry handling, no secret keys in frontend. Store lead event durably or send via verified service; notify authorized inbox/CRM. Show real receipt only after acceptance. Error preserves form values and offers contact alternative. Do not auto-send to third parties without owner approval.
- Data: minimal lead fields, explicit privacy notice linked before submit, secure transport, restricted access, deletion/retention policy agreed with owner. Analytics excludes name/email/phone/message.
- SEO: preserve current canonical, equivalent home hash anchors and legal URLs, unique descriptive title/meta per page, canonical pages, OG images, XML sitemap/robots, redirects for renamed paths, legitimate organization/service and breadcrumbs schema. No fake ratings or keyword stuffing. Use 404 page and meaningful internal links; check Search Console after launch.
- Analytics: page_view, work_view, service_view, cta_click (location/type), form_start, form_validation_error (field category only), form_submit_success (no PII), form_submit_failure, whatsapp_click, phone_click. Deduplicate confirmed success events. Respect consent requirements. Keep UTM/source in appropriate first-party attribution; no PII to analytics.

## 12. Acceptance criteria and QA
- Content: zero template placeholders, fake metrics, stock misrepresentation, dead links or generic test content; actual approved screenshots/imagery on all published cases. Social links verified or absent.
- UX: visitors can find pillar, open case and access contact from every key route; all controls work with mouse, touch and keyboard; no hidden panels solely due to JS. No CTA duplicate behavior disguised as different services.
- Responsive: test 320, 360, 390, 430, 768, 1024, 1440px; no horizontal overflow or clipped headings; 44×44px design-rule minimum tap area for main controls. Review Chrome, Safari/iOS and Android Chromium.
- Accessibility: WCAG 2.2 AA target, semantic landmarks, logical headings, text contrast ≥4.5:1 (3:1 large), control/focus contrast ≥3:1, visible focus, labels/required indicators and announced validation, alt text, reduced motion, menus/accordions navigable, 200% zoom. Automated axe + manual keyboard/screen-reader checks. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- Quality/performance: [Core Web Vitals](https://web.dev/articles/vitals) p75 good thresholds as above, aim mobile Lighthouse performance ≥90 median of 3 controlled tests (test target, not field score), initial compressed JS ≤150KB where feasible, hero image ≤250KB mobile target with good visual quality, fonts ≤200KB total, no unexpected layout shifts or unnecessary autoplay downloads. Confirm offline/failure and lower-end device behavior.
- Form: valid test creates one record and sends one authorized test notification, invalid data returns understandable error, spam/rate limiting works; double-click cannot duplicate lead; server failure doesn't show success. Test staging with non-personal synthetic values only and authorized test endpoint.
- SEO: no accidental noindex on production; valid canonical, sitemap, structured data, social preview and existing anchors/legal paths; test 404 and redirects. No live release until owner accepts content and QA.
- Security: secrets server only, no personal data in logs/analytics, correct permissions/retention, HTTPS, sensible security headers, input validation. No embedding third-party tracking or AI chat without business/privacy review.

## 13. Delivery roadmap
P0 immediate production cleanup (owner-approved): unpublish placeholder testimonials, remove # social links, investigate enquiry delivery; do not redesign live in place before backup.
Phase 1 / discovery (1–2 working days): verify content, assets, analytics baseline, repo/hosting, offer and audience; create content matrix and approved case proof.
Phase 2 / design (2–3 days): mobile + desktop low-fi flows, high-fidelity homepage and case/service layouts, type/color tokens, motion storyboard with real assets; review with owner. Prioritize hero, work and contact. No generic AI assets.
Phase 3 / build (4–6 days): component library, responsive page templates, content schema, enquiry backend, SEO/analytics, progressive motion. Private staging.
Phase 4 / test (2 days): accessibility, real-device/performance, cross-browser, form delivery, redirects, owner visual review. Resolve P0/P1.
Phase 5 / release: back up site, deploy approved changes with rollback, verify key routes/SSL/form/analytics immediately, review 7/28-day performance. Estimated 9–13 working days excluding missing content or approvals; not a guaranteed timeline.

## 14. Owner content checklist & decisions
- Official vector logo, brand constraints and access to current repo/hosting; don't change live immediately.
- Approved high-resolution images/screenshots/campaign creative from existing project list; exact role, challenge, deliverables, outcomes and permission per client.
- Team names/roles/bios and authentic photos (optional; do not invent).
- Approved experience claim, real testimonials, client-logo usage, verified social profiles.
- What visitor type is most profitable? Which services should be emphasized? Do you want general enquiries or a verified scheduling system? Confirm lead inbox/CRM, consent wording, retention and response process.
- Existing analytics/Search Console baseline and SEO priorities.
- Confirm rights for every photo/video and asset. If missing, launch honest text-based project summaries rather than fake visuals.

## 15. Developer handoff / definition of done
Build on a separate branch and private staging. Audit existing repo and preserve its functioning form/SEO interfaces or replace only after verified equivalent functionality. Create README, DESIGN_SYSTEM.md, MOTION_SPEC.md, CONTENT_SCHEMA.md, QA_CHECKLIST.md from this PRD; seed draft content only from verified source. No fabricated brand facts. Use screenshot QA with desktop and mobile, and record test results before release. Provide staging URL, route list, visual comparisons, tested form result, asset provenance, performance and accessibility results, and rollback plan. Do not push directly to production or claim ready before acceptance criteria pass.

## 16. Evidence index
- 01-home.jpg — hero and nav; generic orbit art, competing CTAs. Verdict: clear message, weak authenticity.
- 02-services.jpg — repeated service grid; scan burden. Verdict: needs consolidation.
- 03-work.jpg — empty-looking gradient project covers and misleading arrows. Verdict: critical.
- 04-testimonials.jpg — visible placeholders. Verdict: critical.
- 05-contact.jpg — long enquiry form and dim controls. Verdict: functional delivery unverified.
- 06-ai-solutions.jpg — second repeated AI card grid. Verdict: needs consolidation.
