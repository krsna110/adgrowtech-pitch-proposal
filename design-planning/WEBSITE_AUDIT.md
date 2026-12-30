# AdGrowTech proposal review · 30 December 2026

**Recommendation for review** · [Modern editorial agency](CREATIVE_DIRECTION.md) with one interactive slash. Fix the preview form and mobile focus first. The existing pitch already has a recognizable opening. Its weakest moment comes immediately afterwards, when visitors looking for work get an explanation of what the owner has yet to approve.

[Research](DESIGN_RESEARCH.md) · [Design system](DESIGN_SYSTEM.md) · [Page plan](SECTION_REDESIGN_PLAN.md) · [Motion](MOTION_STORYBOARD.md) · [Architecture](TECH_STACK_REVIEW.md) · [Performance](PERFORMANCE_STRATEGY.md) · [Approval and sequence](IMPLEMENTATION_ROADMAP.md)

## Evidence

Live [pitch](https://krsna110.github.io/adgrowtech-pitch-proposal/) and [business site](https://www.adgrowtech.com/) opened in Chromium. Local review covers fix/editorial-craft at 31a897f, identical tracked tree to local main at 4f973ac. No assumption about deployed commit. Compared both supplied studies and all six original audit images.

Full-page captures include every section in reading order. Each column links to a JPEG. Route metadata, resource timings, links and vertical positions are in [desktop](before/1440/audit.json), [tablet](before/768/audit.json) and [phone](before/390/audit.json) logs. [Interaction log](before/checks.txt) · [axe results](before/axe.json).

| Page | 1440 × 900 | 768 × 1024 | 390 × 844 |
|---|---|---|---|
| home | [1440](before/1440/home.jpg) | [768](before/768/home.jpg) | [390](before/390/home.jpg) |
| original | [1440](before/1440/original.jpg) | [768](before/768/original.jpg) | [390](before/390/original.jpg) |
| work | [1440](before/1440/work.jpg) | [768](before/768/work.jpg) | [390](before/390/work.jpg) |
| work homely decor | [1440](before/1440/work-homely-decor.jpg) | [768](before/768/work-homely-decor.jpg) | [390](before/390/work-homely-decor.jpg) |
| work janta kumari | [1440](before/1440/work-janta-kumari.jpg) | [768](before/768/work-janta-kumari.jpg) | [390](before/390/work-janta-kumari.jpg) |
| work frozen bottle | [1440](before/1440/work-frozen-bottle.jpg) | [768](before/768/work-frozen-bottle.jpg) | [390](before/390/work-frozen-bottle.jpg) |
| work design aspirants | [1440](before/1440/work-design-aspirants.jpg) | [768](before/768/work-design-aspirants.jpg) | [390](before/390/work-design-aspirants.jpg) |
| work palm leylines | [1440](before/1440/work-palm-leylines.jpg) | [768](before/768/work-palm-leylines.jpg) | [390](before/390/work-palm-leylines.jpg) |
| work zerone fit | [1440](before/1440/work-zerone-fit.jpg) | [768](before/768/work-zerone-fit.jpg) | [390](before/390/work-zerone-fit.jpg) |
| services | [1440](before/1440/services.jpg) | [768](before/768/services.jpg) | [390](before/390/services.jpg) |
| services growth marketing | [1440](before/1440/services-growth-marketing.jpg) | [768](before/768/services-growth-marketing.jpg) | [390](before/390/services-growth-marketing.jpg) |
| services digital products | [1440](before/1440/services-digital-products.jpg) | [768](before/768/services-digital-products.jpg) | [390](before/390/services-digital-products.jpg) |
| services ai automation | [1440](before/1440/services-ai-automation.jpg) | [768](before/768/services-ai-automation.jpg) | [390](before/390/services-ai-automation.jpg) |
| about | [1440](before/1440/about.jpg) | [768](before/768/about.jpg) | [390](before/390/about.jpg) |
| contact | [1440](before/1440/contact.jpg) | [768](before/768/contact.jpg) | [390](before/390/contact.jpg) |
| 404.html | [1440](before/1440/404.html.jpg) | [768](before/768/404.html.jpg) | [390](before/390/404.html.jpg) |

Chromium 151, CSS viewport simulation, DPR 1, touch enabled for the two narrower captures. Scrolled through pages for lazy media and reveals, returned to top and captured settled default states. Horizontal rails only show their initial visible area. Sticky overlaps during scrolling, other carousel states and open disclosures require separate interaction checks. Production captures are private audit material only.

## Scores for the live pitch

Judgment against pitch readiness. Five means functional with material gaps, eight means strong with limited defects. Performance is provisional. No conversion data or automated design score.

| Category | /10 | Reason |
|---|---:|---|
| Visual identity | 6 | Orange slash, dark opening and warm paper carry through. The faint diagonal, unrelated geometric posters and handwritten strokes compete for ownership. |
| Typography | 6 | Manrope gives the opening weight. Italic fragments, low strokes and tiny tracked captions make emphasis predictable. |
| Layout composition | 5 | Effective asymmetric opener. The work heading pushes its index link onto another row at desktop. Long full-width chapters repeat. |
| Brand personality | 4 | Bhopal and the three disciplines are concrete. Several headings could belong to any agency and About reads like an internal handover. |
| Motion design | 5 | Bounded canvas and reduced mode are useful. Several reveal systems compete and the work progress state can be wrong. |
| User experience | 5 | Working filters and case links. Focus escapes the drawer and disabled scripts change the form’s behavior. |
| Responsiveness | 7 | Sound root widths. The mobile notice, clipped rail previews and long stacked media consume too much of the available screen. |
| Conversion potential | 4 | A visible route to contact, but little evidence between a scope label and an eight-field form. Scored as a pitch journey only. |
| Performance | 7 | Small observed initial transfer and low early movement. Long-page scroll work and sustained animation need device profiling. |
| Design originality | 5 | Custom artwork has potential. The repeated layouts, generic curves and familiar dot wave obscure the specific mix of services. |

## Findings by priority

**P0 · Preview privacy.** EnquiryForm uses named controls, novalidate and a submit button. With scripts disabled on the live contact page, a dummy name produced a GET navigation with all eight keys. Playwright aborted it before transmission. This can expose values in URLs and logs if initialization fails. The component occurs on all 14 content routes. Enable a local check only after its handler attaches, eliminate native submission and test Enter with scripts blocked. With JS enabled, empty submit flagged four controls and focused name. Correcting the synthetic entry gave local success with no intercepted submission. Remove the promise of future inbox routing.

**P0 · Evidence.** The original names Homely Decor (web development and commerce UX), Janta Kumari (social, content, identity), Frozen Bottle (analytics and SEO), Design Aspirants (SEO, social and web presence), Palm Leylines (social and content strategy) and Zerone Fit (brand content and social). The pitch puts inferred details such as responsive storefront templates under a heading attributing them to the source. Restrict each record to listed scope. Add an adjacent source link. Omit unconfirmed testimonials, years, rankings and performance claims. Owner permission remains outstanding.

**P0 · Access.** The URL opened without credentials. All 15 documents carry noindex, nofollow. The word “private” describes intent only. Keep further work local. Do not share confidential inputs on this host.

**P1 · Keyboard and state.** At 390, Tab after the drawer CTA focused the underlying hero CTA while the drawer remained open. Escape restored the toggle. Use a modal dialog with return focus and close on breakpoint change. Enter opened FAQ 1. Without scripts its custom buttons cannot disclose answers, mobile navigation cannot open and only the first workflow explanation is rendered. Use native disclosure and static alternatives. Associate error text with each field. Runtime reduced motion restored the signal fallback and Next reached stage 02. At 1440, five Next clicks settled at 2,700 of 2,700 px while the rail read 05 / 06 with Next enabled. Nearest left edge cannot represent the final pair. Filters showed 6, 4, 2 and 3 records respectively. Categories overlap.

**P1 · Composition.** At 1440, opening copy begins below 116 px of chrome. The wave collapses to a narrow diagonal compared with the more open reference board. Work begins at y891, services at 2062, demo at 3905, process at 4739, studio at 5388, FAQ at 6256 and form at 6757. The 1280 px grid holds two 640 px panels plus a gap, clipping the second. The sequence of graph, stock laptop and three boxes feels like a sample library. Process outputs are the useful part. The two studio captions describe the aesthetic instead of helping a buyer. Contact repeats the pitch explanation and the footer repeats navigation.

**P1 · Small screens.** At 390 the notice takes 101 px before the 69 px header. Disciplines spill onto a second line, 308 px panels leave fragments in a 350 px rail, and services alone take 2,391 px. The form begins at y8632. At 768 the service stack grows to 2,946 px and the six workflow stages wrap across two rows. Label sequence explicitly. H1 measured 109.44, 58.37 and 52.65 px at the three widths. Preserve its strong two-line silhouette. Root width matched viewport on all 45 pitch loads and the homepage resize sweep at 320, 360, 390, 430, 768, 1024 and 1440. This does not guarantee every inner box fits.

**P2 · Secondary pages.** Work reverts to six equal bordered cards and small tags. Detail pages repeat three white panels before a form that outweighs the actual scope. Service detail pairs another two boxes with a repeated FAQ/contact ending. About foregrounds omissions and approval tasks. Contact opens twice with competing headlines. Retain the 404 recovery path and make the work and service indexes distinct.

## Comparison, accessibility and search

The business homepage measured 14,274 / 17,249 / 20,655 px against 8,161 / 10,562 / 11,298 for the pitch. The pitch improves the original’s orbit icons, dense service catalogue, late portfolio and placeholder quotes by moving work forward and grouping services. Preserve the slash, orange, local identity and combination of marketing, engineering and automation. Preserve human review in the demo. The original's two enquiry actions share #contact. No enquiry was attempted there.

All 15 direct pitch paths returned 200 including the explicit 404.html file. A genuinely missing path returned 404 with the custom title. Each capture had one H1, no failed image decodes in the DOM check and no pending reveal or mask markers. Titles and descriptions were distinct across the 15 pages. Internal link destinations correspond to the route inventory. The original [privacy](https://www.adgrowtech.com/privacy-policy/) and [terms](https://www.adgrowtech.com/terms/) pages returned 200. Normalize slashless links and canonical paths to the final directory URLs. Keep discovery disabled in the preview. Revisit canonical origin, redirects, sitemap and verified business metadata only with production permission.

Axe-core 4.10.3 returned zero violations for WCAG 2.0/2.1 A and AA and 2.2 AA tags in reduced-motion resting states on home at 390 and 1440, work at 1440 and contact at 390. The manual focus failure still applies. Screen readers, 200% zoom, Safari, Firefox, physical devices, complete link-by-link activation, field vitals and Lighthouse remain unverified. See [performance notes](PERFORMANCE_STRATEGY.md).
