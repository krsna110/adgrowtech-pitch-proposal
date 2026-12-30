# Signal / Studio — design system
A dark opening with a restrained kinetic signature, then warm-paper pages and actual editorial materials. Use the supplied desktop/mobile visual studies as art direction, not a constraint that content must match pixel-for-pixel. Do not stack similar cards or display standard SaaS templates across the site.
 
## Palette and usage
| Token | Hex | Use |
|---|---|---|
| Graphite | #111310 | Hero, AI scene, footer |
| Ink | #151714 | Headlines, body on light, CTA label |
| Dark surface | #1B1E19 | Workflow stage background, not every card |
| Parchment | #F4F1E8 | Main editorial page canvas |
| Soft white | #FFFDFA | Contact form, optional project detail |
| Signal orange | #FF7A38 | Primary action, selected emphasis, particle trajectory |
| Deep terracotta | #A33E11 | Accent labels on light backgrounds |
| Sage | #A8B09C | Muted vector secondary color, not light body text |
| Dark body | #F5F3ED | Main dark text |
| Muted dark-surface type | #C1C4B9 | Supporting text on graphite |
| Muted light-surface type | #51554E | Supporting text on parchment |
| Lines | #D3D0C7 / #3B4037 | Thin separators |
Color roles are deliberate. Use orange for action and one visual signal, sage only to soften monochrome. The prior dark-orange site becomes more layered by switching to parchment stories, not by abandoning recognizable orange branding. Sample static contrast pairs calculated: ink/paper 15.97:1; ink/orange 6.95:1; main dark text/graphite 16.83:1; secondary dark/graphite 10.55:1; secondary light/paper 6.74:1; deep accent/paper 5.71:1. Final rendered pairings still need contrast testing.

## Type
Use local Manrope 700 for display and Inter 400/700 for copy. Both are in public/assets/fonts, with OFL licenses. Latin subsets support English and ₹; use an appropriate font fallback for other scripts if needed.
- Hero: clamp(56px, 7.6vw, 112px), line-height .96–1.03, tracking -0.06em. Mobile: ~52–61px at 390; scale fluidly to 320. Never clip glyphs or overlap copy. At 320 adjust line size/word breaks naturally without animating unavailable space.
- Chapter headlines: 44–68px desktop, 34–46px mobile; strong editorial spacing, not full-viewport headings everywhere.
- Body 17–19px, mobile 16–18px; line height 1.55–1.7; max text measure 60–70 characters.
- Labels: 11–13px uppercase with restrained tracking, no low-contrast microtext; links/controls 14–16px minimum. Main touch targets 44×44px.

## Grid and composition
Desktop container max 1280, fluid 80/64px outer margins at 1440. 12 columns, 24px gap, section rhythm 96–128px. Tablet 32–40px gutters. Mobile 20px side gutters, 48–72px section rhythm. Obey the two PNG concept boards for hero relative scale. Use intrinsic media ratio; images crop to context, no distorted stretching.
- Header: horizontal wordmark, 4 links, solid orange rectangular CTA with small radius 4–6. On mobile logo + accessible menu button, menu not hidden permanently. 
- Hero: left editorial headline, dark right particle field. Allow desktop field to extend beyond right edge but not horizontally overflow root. Mobile particle scene occupies lower hero and can move into background only where text contrast remains solid.
- Work: three featured engagement tiles and index of six; asynchronous case content after client asset approval. Show scope as confident typeset case summaries with source context, not invented results. Each case has functional detail page.
- Services: three distinct, numbered editorial panels, each different but coherent. Suggested row 1 vector growth motif, row 2 real editorial work-detail photograph, row 3 system motif. Use labels “Capability illustration / example” where appropriate.
- About: use genuine public positioning and an illustrative desk or architecture photo with clear label. Never fabricate people or office. The stock images establish tone, not evidence.
- Footer: serious, short; real contact info or text, no empty social buttons.
- Use square/4–8px media corners, minimal outlines, consistent icon stroke 1.5–2px; avoid glass cards, rounded bento-only grids and UI ornament overload.
 
## Component rules
Only three button types: primary fill, text link, restrained outlined secondary where necessary. Hover state ≤2% image scaling, arrow movement ≤4px, accessible focused appearance. Cards only when a semantic grouping benefits from them. One large visual per scene, no floating tag clouds. Color, text, spacing and hierarchy communicate before motion. All real photo assets carry contextual alt text; decorative particle and vectors hidden from assistive tech if nearby labels communicate the same information. On mobile never rely on hover.
 
## Graphics and images
Original custom graphics are proposed brand assets, not official logos or real charts:
- signal-field.svg: no-JS hero background.
- brand-slash.svg: optional concept favicon, not official identity. 
- growth-pattern.svg, systems-pattern.svg: capability illustration only.
- three supplied CC0 photos: see ASSET_MANIFEST.md; design sample uses desk + architecture. In website use at most two or three deliberately in editorial scenes. No imagery from references or 21st.dev demo pages.
