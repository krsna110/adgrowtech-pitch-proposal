# Signal / Studio · proposed production rules for the private build

## Composition

| Width | Grid | Geometry |
|---|---|---|
| ≥1100 | 12 columns, 24 px gap | Max 1280. At 1440 leave 80 each side. 80 px sticky header, 96–120 px chapter rhythm. |
| 768–1099 | 8 columns, 20 px gap | 36 px margins. 5+3 opening, 3+5 index rows. Switch to stacked content before squeezing a measure below 30 characters. |
| 320–767 | 4 columns, 16 px gap | 20 px margins, 68 px header, 48–64 px chapters. Stack controls when they wrap. |

Use the 8 px spacing scale with 4 px optical adjustments. Align headings with the left wordmark and the trailing work link with the last column. Aim for the first work name in the first 900 px on desktop and within the second screen at 390. Let zoom and translation extend the layout. No fixed content heights.

## Type

Use the packaged AG Manrope 700 at clamp(46px, 7.6vw, 112px) on larger screens, 0.99 leading, −0.055em tracking. Mobile opening uses clamp(40px, 13.5vw, 64px). Test “engineered.” with fallback fonts at 320. Two line groups, one semantic heading. Chapter sizes 44–64 / 34–44 mobile at 1.06. Project names 32–48 / 26–34. Inter 400 at 18/29 or 16/25, 58–65 characters. Inter 700 links 15–16, labels 12/16 at .08em, sentence case for sentences. Retire recurring serif emphasis, mono badges, decorative strokes and excessive tracking. Keep all OFLs and acknowledge the extra Instrument Serif file in inventory.

## Color and graphic construction

- Graphite #111310 under #F5F3ED and #C1C4B9 for opening, demo and footer. Parchment #F4F1E8 under ink #151714 and #51554E for reading. Soft white #FFFDFA reserved for inputs. Use #1B1E19 only where the workflow needs separation.
- Signal #FF7A38 with ink labels on actions. Terracotta #A33E11 for light-ground links and small accents. Sage #A8B09C is decorative. #D3D0C7 and #3B4037 are separators. Use stronger #51554E input boundaries. Errors #9E2A1C plus named text. Positive messages #1F5B3A plus text.
- Match the angle to the proposed wordmark slash. Draw three coherent lanes, spaced widely at entry and narrowing to one short diagonal band. Use square 2–4 px samples at regular intervals. One orange leading edge, quieter neutral lanes. Keep the left text area clear. The static SVG must share the same geometry. No axes, glow, fake values, random particles, full-screen grain or background grid.
- Original service diagrams illustrate relationships only. Use a single credited desk image on About, labeled as illustrative alongside the image. Keep [source and rights notes](../ASSET_MANIFEST.md). No stock on engagement routes. Real approved media can later use one 3:2 frame with a factual caption.

## Interaction rules

One filled orange action per local decision. Other links have a visible underline, optional arrow and descriptive label. Use 4 px corners and no shadows. Main controls ≥44 × 44 px. Active links use aria-current and a rule. Selection uses a check or text plus state. Use a 3 px ink outline on paper or soft white on dark, offset 3 px, with a contrasting spacer on orange. Preserve forced colors, skip link and scroll padding for header clearance. Aim for ≥4.5:1 body contrast and ≥3:1 meaningful boundaries. Verify actual states. See [motion inventory](MOTION_STORYBOARD.md).
