# Asset manifest — sources and usage
All assets needed for this visual direction are local. Nothing hotlinked, no API keys, no 21st.dev media included. Client-specific final assets are not available without the agency's approval and are listed at the end. Never misrepresent a stock photograph as client work, the client's office or a team member.

## Real photography
All three are photographs published under CC0 1.0 as documented on the Wikimedia Commons file pages (https://creativecommons.org/publicdomain/zero/1.0/). These are actual photo previews retrieved from those sources on 30 Dec 2026, not AI generation. Converted decoded images to WebP 1000×666 (no invented content, compression only). Credit included even though CC0 does not require it. Other depicted property/trademark/personality rights should be reviewed if an image is used in public paid advertising.
| File | Source / author | Intended placement | Alt text |
|---|---|---|---|
| public/assets/photos/quiet-concrete.webp | [Concrete wall in Kyoto](https://commons.wikimedia.org/wiki/File:Concrete_wall_in_Kyoto_(Unsplash).jpg), Lindie Botes, CC0 | Editorial design/process imagery; geometry and light; not site/office | Long shadows across a concrete wall |
| public/assets/photos/studio-desk.webp | [Laptop-notebook-clean-hero](https://commons.wikimedia.org/wiki/File:Laptop-notebook-clean-hero_(23699770333).jpg), Eric Bailey / Startup Stock Photos, CC0 (Commons file license, reviewed; metadata also indicates CC BY 4.0 so keep author attribution) | Process/editorial image; not agency workspace | A laptop, blank notebook and pen on a wooden table |
| public/assets/photos/working-detail.webp | [Work space](https://commons.wikimedia.org/wiki/File:Work_space_(Unsplash).jpg), NordWood Themes, CC0, originally published 2016 | Optional digital-product capability illustration; not employees or office | Hands using a laptop at a white desk with a plant |

No download from photobanks that prohibit distributing raw media templates; these are openly documented Commons files used as part of this creative concept. Do not use stock for the work portfolio. Replace with owner-approved actual client deliverables for verified public case pages.

## Local typography
- public/assets/fonts/manrope-700.woff2: Manrope Project Authors, original source https://github.com/googlefonts/manrope ; SIL OFL 1.1. Packaged as web-format Latin subset of installed original static font; license and copyright notices retained.
- public/assets/fonts/inter-400.woff2 and inter-700.woff2: Inter Project Authors, source https://github.com/rsms/inter ; SIL OFL 1.1. Packaged as web-format Latin subsets. Keep inter-OFL.txt and manrope-OFL.txt.
- CSS font-family aliases AG Manrope / AG Inter avoid naming conflicts; fallback to system sans. Do not redistribute fonts without their notices. For broader scripts acquire upstream complete licensed font only if needed.

## Original proposed graphics and code
- public/assets/graphics/signal-field.svg: deterministic static dot waveform; decorative background, no data claim.
- public/assets/graphics/brand-slash.svg: proposed favicon or design cue, not official company logo.
- public/assets/graphics/growth-pattern.svg: original conceptual trajectory line art, not a graph of performance.
- public/assets/graphics/systems-pattern.svg: example three-step systems illustration; not actual workflow.
- starter/signal-field.js: original zero-dependency 2D canvas effect inspired only by general motion research, not copied component code. MIT-style license for original sample code in STARTER_LICENSE.txt.
- starter/tokens.css: proposed color, font and timing tokens. Adjust asset paths for framework.
- ART_DIRECTION_PREVIEW.html and docs/ART_DIRECTION_*.png: original private visual studies, NOT a finished website. Included for internal pitch development. Keep instructional labels out of the actual production layout when approved.

## Concept A implementation

The homepage uses an original animated 2D field in src/lib/signal.ts with inline SVG fallback in src/components/SignalField.astro. The existing Canvas starter, static field file and capability motifs remain kit references. The About photograph is the credited studio-desk.webp illustration. Inter and Manrope are the only fonts requested by the pages. The previously added Instrument Serif italic font and its OFL remain together under public/assets/fonts for provenance.

The design-planning/before directory contains private comparative screenshots, including the original business website. Keep all audit and QA captures outside the published output.

## Audit evidence
docs/audit-evidence/01-home.jpg through 06-ai-solutions.jpg: screenshots of the live AdGrowTech site captured on 30 Dec 2026, used strictly for comparative audit/reference. Do not deploy screenshots or use them as client work imagery. Source https://www.adgrowtech.com/. Keep these outside the web public folder.

## Required owner approvals before official website goes live
- Actual official logo/brand pack, authentic project photos/screenshots and permission to use six existing engagement names/scope.
- Project outcomes (only if documented), actual client testimonials with consent, actual team/office photo and verified experience facts.
- Real form inbox/CRM, privacy/retention, consent, legal review, SEO and analytics access, hosting and approval.
- Do not invent these missing assets. For pitch, use the included clearly labeled illustrations, real photography and text-based public-scope summaries; no fake product dashboards or business proof.
