# Decision and implementation sequence

**Status · Awaiting review.** The audit and all nine planning files are complete. No redesign branch or application code changes yet. Review [the audit](WEBSITE_AUDIT.md), [the three directions](CREATIVE_DIRECTION.md), [section plan](SECTION_REDESIGN_PLAN.md) and [motion storyboard](MOTION_STORYBOARD.md) together.

**Decision requested** · Approve direction A with three direct engagement links on Home, a filterable six-item Work index, a service-linked slash, and local preview forms on Home and Contact. This authorizes a local redesign branch only. Merging and deployment remain separate decisions.

## Ordered work after approval

Impact and cost are relative estimates. Safety, evidence and keyboard access take priority over visual effect.

| Order | Change | Visual impact | Usability impact | Complexity | Runtime cost | Exit condition |
|---|---|---|---|---|---|---|
| P0.1 | Check working tree and reviewed base, create redesign/signal-editorial, retain before evidence outside deployment | Low | High | Low | None | No unrelated changes or publish action |
| P0.2 | Remove native preview submission, unsupported scope details and inaccessible menu behavior | Medium | Critical | Medium | Low | No outgoing data even without scripts. All six scopes trace to source. Focus stays inside menu |
| P1.1 | Set type, color, grid and spacing tokens. Static header, opening, work list and mobile layout first | High | High | Medium | Lower | 320 through 1440 readable without scripts. First work and CTA easy to find |
| P1.2 | Build secondary routes, services, workflow, process, About, FAQ, contact and footer in static markup | High | High | Medium | Lower | Complete cross-linked journey, no dependencies on motion |
| P1.3 | Add native disclosures, filters, workflow selection and local validation | Medium | High | Medium | Low | Keyboard, touch, no-script fallbacks and announcements verified |
| P1.4 | Add signature interaction with matching SVG and one bounded canvas pass | High | Medium | Medium | Medium while active | All three links work independently. No idle frames, no motion under reduced preference |
| P2.1 | Add supporting motion only after static review. Remove dead selectors and consolidate observers | Medium | Medium | Low | Low | No hidden content on fast scroll, history restore or script failure |
| P2.2 | Tune images, fonts, responsive rhythm and route base. Update docs and tests | High | High | Medium | Lower | Budgets, accessibility and regression checks recorded |
| P2.3 | Compare captures, fix defects and retest affected journeys | High | High | Medium | None | Review packet and unresolved limits ready. Stop before merge or deployment |

## Acceptance record to produce

- Run npm ci on the approved branch, npm test and npm run test:browser. Record tool versions and failures. Expand the browser matrix to all 15 documents and a real bad path, both root and project base. Verify internal links, hash targets, assets, canonical URLs, console and noindex.
- Compare desktop, tablet and mobile full pages with [the baseline](WEBSITE_AUDIT.md). Also inspect 320, 360, 430 and 1024, landscape and 200% zoom. Save open menu, disclosure, filtered list, final workflow stage and form errors separately.
- Exercise Tab, reverse Tab, skip link, Escape, touch, active route, zoom and visible focus. Run axe in default and expanded states plus manual screen-reader checks. Verify preselected and toggled reduced motion, script failure and missing Canvas support.
- Intercept and reject all outbound attempts during synthetic form tests. Test empty, invalid, corrected, repeat, reset, Enter, delayed script and fully disabled script. Confirm URL, history, storage and logs contain no entered values. Never exercise the business enquiry form.
- Apply [performance strategy](PERFORMANCE_STRATEGY.md). Document unavailable physical tests honestly. Recheck copy for generic slogans, unverified claims, redundant labels, cloned panel shapes, purposeless motion and imagery that implies ownership.
- Obtain owner-cleared wordmark, case permissions, deliverables, photography, testimonial consent if used, verified business details and legal review before official use. Endpoint, privacy controls, analytics and public release are separate work. Keep this concept local or access-gated.
