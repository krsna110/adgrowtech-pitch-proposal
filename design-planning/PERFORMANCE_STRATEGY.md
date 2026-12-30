# Performance baseline and release criteria

## What was measured

[Browser log](before/checks.txt) · [390 resource snapshot](before/390/audit.json) · [1440 resource snapshot](before/1440/audit.json)

One fresh Chromium 151 context on the live proposal, 390 × 844 CSS px, default desktop CPU and network, no mobile throttling. At about 2.3 seconds after load the observed latest largest-contentful-paint entry was **500 ms**. Navigation plus resource transferSize totaled **140,924 bytes**. The sum of early layout shifts without recent input was **0.00047**. This sum is not session-window CLS. It excludes later interactions and does not represent field performance.

The route capture pass used a shared context per width, visited 404.html before Home and scrolled to load later images. Its cache hits and first-paint timings cannot be compared directly to a cold visit. No Lighthouse, INP, mobile frame-rate or production-user claim. The audit rating reflects low initial weight with runtime uncertainty.

## Cost controls

| Area | Proposed budget or action | Verification |
|---|---|---|
| Initial page | Aim ≤180 KB transferred at 390 before scrolling and ≤30 KB compressed script including inline behavior. | Fresh context, inspect transfer and inline bytes separately. Flag redirects and new origins. |
| Typography | Current Manrope and two Inter files total 51,664 bytes. Removing Instrument Serif use avoids another 21,528 font bytes. Keep OFLs. | Check actual requests, swap fallback widths and line breaks at 320, 390, 768, 1440. Preload only opening faces. |
| Photos | One illustrative About placement. Generate 480, 768 and 1000 px variants from the existing source where beneficial. No upscaling. | Use sizes, width/height, lazy decoding below fold and fixed aspect boxes. Verify selected source at DPR 1 and 2. |
| Signature | DPR ≤1.5, dense desktop only. Current pixel mode evaluates 3 × 130 columns with 8 possible flank samples each, or 3 × 72 on narrow canvas. The older 880/276 dot counts describe a different mode. | Precompute static sample offsets on resize. One frame handle, no idle work after 1.2 s, SVG for touch/reduced/failed context. Profile CPU and paint during focus changes. |
| Layout | Keep native scrolling. No whole-page filters, continuous progress polling, forced synchronous geometry loops or persistent will-change. | Record a Performance trace from top to footer, fast reverse, resize and back navigation. Check long tasks over 50 ms, layout invalidation and detached listeners. |
| Interaction | Selection state updates synchronously. Animate transforms or opacity on bounded elements. | Stress rapid switching, keyboard focus, touch and repeated history restoration. Fall back to static if sustained missed frames appear. |

## After approval

Build the static proposal locally and serve the production output over loopback. Run three fresh mobile Lighthouse navigations per representative route (home, work, one service, contact) using the same installed Chrome and Lighthouse versions, default simulated mobile throttling and cleared storage. Save reports, versions, machine and settings. Aim for a median performance score ≥90 per route. Track LCP, CLS and blocking time separately. Intentional preview noindex remains in place.

Compare on a physical midrange Android device and Safari/iOS when available. Exercise offscreen pause, tab switching, font failure, disabled scripts and reduced preference before load and during the session. Target eventual field p75 LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1 per the kit. No telemetry in the pitch. Field assessment requires an approved production measurement plan.
