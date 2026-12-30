# Concept A · Local review

Approved direction implemented on redesign/signal-editorial. This report supersedes the earlier planning status. Neither main nor the client website has been changed. No remote push or deployment.

## Motion revision

[Current desktop](after/motion/hero-1440.png) · [Current tablet](after/motion/hero-768.png) · [Current phone](after/motion/hero-390.png) · [Build and checks](after/motion-build.log) · [Chromium flows](after/motion-flow.log)

Changes include a masked two-line headline, staggered work rows, a dark hover and keyboard selection state, an accent rule for expanded services, a six-stage progress line and a masked studio title. Native scrolling and all contact safeguards remain in place. Verified changing canvas pixels, pause and resume, offscreen suspension and runtime preference changes in Chromium at 1440, 768 and 390. The full cross-engine matrix, axe scan and Lighthouse numbers below describe the earlier design. Physical device performance and screen readers remain unverified.

## Before and after · initial Concept A

| View | Before | After |
|---|---|---|
| Desktop | [1440](before/1440/home.jpg) | [First screen](after/root/chromium/hero-1440.png) · [Full page](after/root/chromium/home-1440.jpg) |
| Tablet | [768](before/768/home.jpg) | [First screen](after/root/chromium/hero-768.png) · [Full page](after/root/chromium/home-768.jpg) |
| Phone | [390](before/390/home.jpg) | [First screen](after/root/chromium/hero-390.png) · [Full page](after/root/chromium/home-390.jpg) |

[All page captures](after/root/chromium/) · [Active lane](after/active-lane.png) · [Menu](after/root/chromium/menu.png) · [Validation](after/root/chromium/errors.png)

The homepage moves directly from service paths into three named engagement summaries. The six-item index retains filters. Direct links replace the unreliable carousel. Scoped case records link to the original listing. Case art, inferred deliverables, recurring handwritten accents, explanatory approval panels and duplicated forms are gone. Only About uses the illustrative photograph. All 15 documents remain static and noindex.

## Implementation decisions

- Kept Astro and TypeScript, the npm lock and the licensed local fonts. Header and footer share the dark wordmark treatment across routes. An orange studio chapter replaces the earlier pair of stock photographs.
- The motion revision adds a continuous three-layer signal on desktop and mobile. A single Canvas loop draws a rotating cross-section and a moving highlight along each strand. Service hover and keyboard focus select individual lanes. The original SVG remains the static fallback with reduced motion, disabled scripts or missing Canvas support. Use the visible pause button to freeze the drawing. The loop stops offscreen and when the document is hidden.
- Service explanations and FAQs use native disclosures. The workflow is a six-step ordered example with a selected detail and explicit restart. All six explanations are available without scripts. Process rules and imagery receive optional one-shot emphasis. The header uses a persistent separator. Native navigation and immediate dialog closing keep focus restoration predictable.
- Home and Contact use disabled-by-default fieldsets outside any submitting form. Validation runs locally after initialization. Optional fields are collapsed. The test intercepts attempted requests, including GET navigations, with valid and invalid sample values. The preview offers no booking, messaging, lead delivery or analytics.
- The 1440 review brings the work heading into the opening screen. The first project still sits below the fold at 900 px height. On phones the service links stack beneath the mark. The full project list and all capability pages remain reachable directly from the header.

## Test evidence

- [Build log](after/build.log) · Six Node tests passed, including actual observer teardown and record checks. The separate starter lifecycle test passed. Astro and TypeScript reported zero errors or warnings. All 15 documents built. No separate lint script. The initial in-place npm ci hit a Windows lock on Rollup. A no-save install restored local dependencies. A [clean copy](after/clean-build.log) subsequently passed npm ci, checks and the subpath build.
- [Chromium 151](after/chromium.log) · [Firefox 153](after/firefox.log) · [WebKit 26.5](after/webkit.log) · Playwright on Windows checked every page at 320, 360, 390, 430, 768, 1024 and 1440 CSS px. All three engines passed 105 page/width checks each. Checked 48 local paths and fragments, H1, noindex, fonts, image decoding, root width and missing-page response. [Subpath run](after/base.log) separately passed in Chromium with the GitHub Pages base. The test server maps unknown URLs to the custom 404 file with an error status.
- Keyboard, menu containment and Escape, filters, disclosures, service focus, example selection, reduced motion at load and runtime, no-script content, invalid and corrected entries, retry, Enter and reset passed. Windows WebKit skips ordinary links in its default Tab sequence. The skip link received explicit focus before Enter there. Chromium and Firefox used Tab. WebKit needed explicit menu focus restoration and the test server needed more connection capacity. The lane assertion now waits for a settled selection instead of sampling mid-transition.
- [33 axe scans](after/axe.json) · axe-core 4.10.3 WCAG 2.0 and 2.1 A/AA plus 2.2 AA tags, Chromium at 390 and 1440, reduced motion. All routes, expanded home with errors, and mobile dialog. Zero reported violations. [CSS zoom check](after/zoom.json) used a 1440 px viewport and 2× root zoom on all 15 pages. No root overflow or headings, summaries, links or buttons extending beyond the right edge.
- [Lighthouse 12.8.2](after/lighthouse.json) · Local static output on loopback, Chrome 151 headless, default simulated mobile performance preset, three fresh browser launches per route. These runs preceded the final menu focus, phone wrapping and selector cleanup. Other local tasks ran concurrently. Individual results below reflect that variability. No field performance claims.

| Route | Scores | Median |
|---|---|---:|
| Home | 81, 99, 99 | 99 |
| Work | 100, 100, 100 | 100 |
| Digital products | 100, 100, 100 | 100 |
| Contact | 66, 100, 90 | 90 |

First Contact run recorded 6.6 seconds of simulated blocking despite 1.56 s LCP. The other two recorded 0 and 368 ms blocking. The cause is unconfirmed. Repeat on an idle representative device before making performance commitments.

## Remaining limits

No physical Android/iOS, Safari application, screen-reader, native browser zoom or field-vitals assessment. Automated checks do not establish full WCAG compliance. The current project is a local concept. The pre-existing remote preview was publicly reachable during the audit. Noindex cannot provide authentication. Keep any confidential material local. Obtain owner clearance for the identity, engagement names and details, assets, contact information, legal review and any future integration before public use.
