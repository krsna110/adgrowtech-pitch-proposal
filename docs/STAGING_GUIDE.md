# Staging Deployment & Owner Handoff Guide

## Local Development & Verification
- Install dependencies: `npm install`
- Run dev server: `npm run dev` (serves at `http://127.0.0.1:4321`)
- Typecheck & Astro check: `npm run check`
- Unit & signal-field tests: `npm run test:signal && npm run test:unit`
- Production static build: `npm run build` (outputs to `dist/`)
- Browser QA suite (requires Playwright Chromium): `npm run test:browser`

## Private Staging Rules
1. Keep `<meta name="robots" content="noindex, nofollow" />` enabled in `src/layouts/BaseLayout.astro` during pitch/staging.
2. Add HTTP Basic Auth or access-gated preview protection on your staging host (e.g., Cloudflare Pages Preview, Vercel Password Protection, or Netlify Site Protection) before sharing externally.
3. Do not connect any third-party analytics, CRM webhook, or form-forwarding endpoint until AdGrowTech approves production launch.
4. Never deploy to `https://www.adgrowtech.com/` without written owner approval and a verified backup/rollback plan.

## Required Owner Approvals Before Production
- Official vector wordmark / brand guidelines (current `ADGROW/TECH` is a typographic study).
- Client-cleared screenshots, deliverables, and verified outcomes for the six listed engagements.
- Real testimonials (with written consent) or decision to keep testimonials omitted.
- Authentic team/studio photography (current CC0 photos are illustrative only).
- Verified enquiry inbox/CRM endpoint, spam protection (honeypot/rate limit), and legal review of `/privacy-policy/` and `/terms/`.
