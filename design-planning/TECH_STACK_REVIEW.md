# Architecture decision · retain static Astro

## Inventory

- package.json declares Astro ^5.1.0, TypeScript and Astro check, with npm lockfile. astro.config.mjs emits directory HTML, selects the project base when GITHUB_PAGES=true and disables Vite asset inlining. Keep src/lib/url.ts for all links and public resources.
- Eight page templates in src/pages produce home, two indexes, three service details, six case details, about, contact and 404. BaseLayout owns fonts, metadata, skip target, notice, header, footer and reveal initialization.
- Twelve Astro components separate navigation, hero, signal, two work presentations plus filters, service row, workflow, process, FAQ, enquiry and footer. Data lives in src/data/{home,site,services,work}.ts. Validation and filtering share src/lib/validation.ts. Shared tokens and global motion CSS coexist with scoped styles.
- public/assets contains the licensed fonts, illustrative WebPs and original vectors. starter/signal-field.js is a runtime import although the starter directory also contains sample and test material. Preserve its license. Keep boards, audit evidence, planning files and original-site captures outside public and dist.
- Tests cover validation, filters, the starter field and selected browser flows. npm test runs signal, unit, checks and build. Browser QA is separate and targets dist at the root. It lists eleven paths, missing three cases and 404. No standalone lint command. README still describes a starter kit. Refresh it after approval.
- .github/workflows/deploy.yml publishes on pushes to main or manual dispatch. “Private” in its name does not enforce authentication. No branch changes or publishing during planning.

## Options

| Choice | Decision and rationale |
|---|---|
| Existing HTML, CSS, TypeScript and Astro | Retain static HTML and native links. Typed records already generate all cases. No client router required. |
| React with Vite | Decline a migration. Astro already uses Vite and the only shared hero state is a selected link. Hydration would duplicate simple DOM behavior. |
| CSS and IntersectionObserver | First choice for transient emphasis and settled content. Observe once, animate only an already visible target. |
| Canvas 2D and SVG | Keep one isolated field. Use SVG for fallback and simple lines. Reassess SVG-only if a small path set matches the field visually at lower cost. |
| GSAP and ScrollTrigger | No pinned sequences or nested timelines justify installation. |
| Lenis | Retain native scroll, anchor jumps, history and assistive navigation. |
| Motion | CSS covers the planned transitions. No shared layout interpolation needed. |
| WebGL and Three.js | No 3D scene, depth testing or shader requirement. Avoid GPU initialization and support fallbacks. |

## Refactoring boundaries after approval

1. Keep typed records. Replace unverified scopeItems with sourced labels, source URL and explicit approval state. Use featured flags for three home entries, derive indexes and related links from the same data. Validate unique slugs and service references. Preserve current filter logic and counts unless a content correction changes them.
2. Replace WorkShowcase rail and its pixel overlay with a shared semantic row. WorkFeature’s optional featuredLayout and the parallel home rendering can converge. Remove unused progress, snap and pixel-transition rules after checking references. Share a compact closing CTA instead of mounting the full form everywhere.
3. In EnquiryForm separate the visible labeled inputs from native form submission. A fieldset outside a submitting form and a disabled-by-default type=button check can eliminate GET fallback. Attach a local handler before enabling, use explicit input reads, error IDs, summary, polite status and first-error focus. No local persistence. Provide a plain no-script explanation. Test Enter and JS initialization failures.
4. Replace Header’s overlay with a native dialog and visible no-script navigation. FAQ should use details/summary. Render all workflow explanations as a static ordered list before enhancing. Replace delayed 100 ms state writes with immediate selection and interruptible presentation.
5. src/lib/motion.ts currently discovers five marker families, scans tracked sets per entry and reads pending bounds on scroll. ProcessSteps adds a separate scroll handler and only checks reduced preference initially. Simplify to one observer for one-shot emphasis. Remove scroll progress listeners, handle preference changes and cover pagehide plus persisted pageshow.
6. SignalField marks the canvas animated from preference alone even when getContext returns null. Expose mount success before hiding SVG. The pixel branch already has three paths. Remove global pointer parallax in favor of service focus events. Test the actual pixel mode as well as fallback, cancellation and remount. Keep all cleanup in one owner.
7. Normalize base-aware paths and metadata. Test both root and /adgrowtech-pitch-proposal/ builds. Keep noindex and access control separate. Do not add form services, tracking or vendor widgets.
