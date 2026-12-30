# Researched references / 30 December 2026
These links were researched through the publicly accessible component descriptions and official agency sites. They are inspiration, not downloadable design assets. 21st.dev's marketplace terms distinguish component/source rights and demo/preview media rights: https://21st.dev/terms. No 21st.dev code or demo media is included in this ZIP. The particle effect and graphics are original for this proposal.

## Chosen 21st.dev motion shortlist
1. [Particles — Aman Kaushik](https://21st.dev/@amankaushik481/components/particles) — canvas particles that respond to a pointer and use theme color. **Borrow:** airy, low-opacity background with accent interaction. **Reject:** a full-viewport swarm and noisy follow-the-pointer behavior. Original signal-field uses a coherent wave rather than random dots and does not track pointer.
2. [Particle Wave — Jahed](https://docs.21st.dev/@jahed/components/particle-wave) — a responsive 3D particle wave. **Borrow:** structural rhythm and depth from a rising dot field. **Reject:** unnecessary three.js dependency. Original module uses bounded 2D Canvas plus static SVG.
3. [Flow Field — Klyv UI](https://preview.21st.dev/@klyv-ui/components/flow-field) — seeded movement in a smooth current. **Borrow:** coherent motion rather than jittering points; implement original deterministic phase and fade. **Reject:** endless trails/random spray.
4. [Slice Rise Type — Systra Tools](https://dev.21st.dev/@systra-tools/components/slice-rise-type) — sliced typographic reveal. **Borrow:** clean line masks on the single headline rather than every letter/word of the page. **Reject:** typewriter, repetitive long entrances.
5. [Scroll Reveal — Cnippet](https://news.21st.dev/@cnippet-dev/components/scroll-reveal/feature-section) — section entrance triggered by viewport. **Borrow:** restrained one-shot content reveal with reduced-motion support. **Reject:** hiding content on initialization failure.
6. [Iris Scroll — ReactHive](https://dev.21st.dev/@reacthive/components/iris-scroll) — changing image opening through text and scroll. **Borrow:** purposeful image masking for project imagery. **Reject:** heavy scroll hijacking, full-screen pinning, photos from source.
7. [Agency Hero Section — ShadcnSpace](https://dev.21st.dev/@shadcnspace/components/hero-01) — sticky navigation, mobile menu and CTA. **Borrow:** obvious way to navigate/open work and contact. **Reject:** unverified star ratings, people avatars and automatic client-logo carousel.
8. [21st.dev hero components collection](https://21st.dev/community/components/explore/hero-design-website) — comparison library for hero patterns. We deliberately chose a custom quiet kinetic field rather than glow spotlights, top-level image carousels or neon grid effects.

## Premium agency benchmarks from original audit
- [Instrument](https://www.instrument.com/): work-led positioning and three coherent creative disciplines. Borrow capability hierarchy and evidence-first presentation.
- [Work & Co](https://work.co/): named stories and outcome-driven case architecture. Borrow case narrative, not logos, outcomes or copy.
- [BASIC/DEPT Moves](https://www.basicagency.com/case-studies/moves-architecture-website-design-branding): documentary/editorial storytelling around real photographs and motion. Borrow the human, tactile design approach.
- [Clay](https://clay.global/): clear brand, product, website and development services paired with media. Borrow strong typography and visual differentiation rather than repeated identical cards.
- [IDEO](https://www.ideo.com/): plain-language story and specific work examples. Borrow clarity of intent and project framing.

## Engineering reference
- [GSAP responsive and reduced-motion matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) — optional only if one complex timeline justifies the dependency.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — accessibility target; contrast, keyboard, focus, form semantics, motion.
- [Core Web Vitals](https://web.dev/articles/vitals) — target good p75 LCP, INP and CLS.
- [Manrope font source](https://github.com/googlefonts/manrope), [Inter source](https://github.com/rsms/inter) — packaged Latin-subset WOFF2 files preserve licensed font attribution; SIL OFL texts included.

No claim that the references were tested for their responsiveness, performance or full implementation quality. Reference research evaluates their documented design/motion principles and official case structure. The provided art boards and original assets are the binding proposal direction.
