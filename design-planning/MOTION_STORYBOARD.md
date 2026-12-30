# Motion storyboard · proposed, pending approval

**Signature interaction — follow the slash.** The three service links beneath the hero correspond in reading order to the three lanes of the field. Hover or focus a link to illuminate its lane through the shared slash. Keyboard focus takes precedence over pointer hover. The action is still a normal link. The canvas is decorative, with no pointer handling or extra tab stops.

## Timing contract

E = cubic-bezier(.22,1,.36,1) for entrances and feedback. X = cubic-bezier(.4,0,1,1) for exits. L = linear. Zero stagger unless specified. Times in milliseconds. “Once” means a single IntersectionObserver crossing at 15% visibility, then unobserve. No continuous scroll calculations. Start with final readable HTML, then run an optional effect. Never leave pending invisible styles. Deep links, focus, failed setup and restored history show settled content immediately.

Reduced motion at load or runtime cancels every tween, timer and frame, reveals final content and uses instant state changes. No smooth scrolling. Returning to motion never replays completed entrances. Mobile means touch or ≤767 px unless specified. Input states remain visible without movement. Costs are design estimates.

| Name and target | Trigger and scroll behavior | Start → end | Time / curve | Mobile alternative | Cost and purpose |
|---|---|---|---|---|---|
| Notice and sticky bar · lower rule | Top sentinel leaves or returns, native scroll | Transparent → visible separator, reverse at top | 180 E | Same stationary bar | Tiny border paint separates content from navigation |
| Navigation · text underline | Hover, focus or current route, independent of scroll | ScaleX 0 → 1 from left, reverse on leave unless active | 180 E, exit 140 X | Persistent active rule | Small transform confirms destination |
| Drawer · dialog contents | Open, close, Escape or wide breakpoint, no page scroll while modal | Opacity .85 and y −8 → 1 and 0, reverse before close | 220 E / 150 X | Same, instant on resize | One layer clarifies navigation context. Move focus on open and restore on close |
| Hero · two H1 lines | First fresh home visit, no scroll trigger | y 16 → 0 within padded line masks, no opacity loss | 660 E, second +80 | Static text | Two transforms establish reading order without delaying LCP text |
| Hero · explanation and actions | First paint, independent | Fully visible → unchanged | 0 | Same | No cost, immediately actionable |
| Slash · field entrance | First visible frame only, stop offscreen or hidden | Three settled tracks, brighter edge travels from entry to common slash, then rests | 1200 L, one pass | Static SVG | Bounded local canvas work explains convergence. No idle loop or flashing |
| Slash · discipline links and lane | Pointer enter or keyboard focus, no scroll binding | Neutral → selected orange track, others subdued. Blur or leave restores rest | 220 E / 160 X | Static mark, link underline on focus or press | Redraw only during change. Associates each path with the discipline. Cancel prior tween on rapid changes |
| Work · lead rule and name | Once, native scroll | Rule scaleX .3 → 1, name y 8 → 0 | 440 E together | Static | Two transforms guide attention to first case. Other names remain still |
| Work and CTA · link arrow | Hover or focus, independent | x 0 → 4 px → 0 on exit | 180 E / 140 X | Fixed arrow | Tiny transform indicates link direction |
| Work index · filters and count | Selection, preserve scroll and focus | Old selection → new rule, results and count update immediately | Rule 160 E, content 0 | Instant | One list reflow on request, no animated reordering. Confirms scope |
| Case detail · approved media only | Future, once when cleared image decoded | Inset bottom 8% → 0 within reserved frame | 520 E | Static | Local clip paint. Introduces real evidence. Omit entirely for current text cases |
| Services · open summary and content | Activate native disclosure, no scroll control | Marker rotates 0 → 45°, body y 6 → 0. Close body instantly, reverse marker | 200 E / 140 X | Instant body, marker only | Native reflow once, no height tween. Keeps answer with question |
| Workflow · connector and selected detail | Step button, Next or Restart, independent | Prior connector fraction → selected fraction via scaleX. New copy immediately present, opacity .82 → 1 | 260 E line, 180 E copy | Static numbered list, selected row expands locally | Bounded transforms and one status update. Shows handoff. Restart resets instantly |
| Process · rule beside output | Once per visible step | Short neutral rule → accent with scaleX 0 → 1 | 220 E, +50 per simultaneous step, max 150 | Plain vertical sequence | Four small transforms connect output to stage. No pin or scroll listener |
| About · credited image | Once after decode | Inner image scale 1.02 → 1 in fixed ratio | 500 E | Static | One temporary image layer settles attention. Caption always visible |
| Trust · source and legal references | Focus or hover, independent | Underline thickness 1 → 2 px, reverse on exit | 0 | Same | Immediate affordance. No testimonial rotation |
| FAQ · disclosure marker | Summary activation, native scroll | Plus rotates 45°, reverse on collapse. Answer appears immediately | 180 E / 140 X | Same | Small transform identifies open state without hiding text |
| Contact · fields and optional section | Focus, blur, local check or retry, no scroll animation | Neutral border → focused or invalid. Error and success text inserted immediately. Optional fields use native disclosure | 180 E border, status 0 | Same, focus first invalid | Local paint. Error text remains readable and associated. No shake or celebration |
| Footer · back to top | Link activation | Footer → top target and focus | Native instant, 0 | Same | No forced long travel. Footer otherwise static |
| Route entry and exit · all templates including 404 | Follow link or use history | Old document → new server-rendered page | Native, 0 | Same | No overlay or new router. Preserve history, anchor and keyboard behavior |

## Lifecycle tests

Use one frame handle. Stop on pagehide, hidden tab, offscreen, reduced preference or completion. Disconnect observers and remove listeners, then reinitialize once on persisted pageshow. If Canvas cannot mount, keep the SVG. Confirm touch needs only one tap, Tab and Shift+Tab mirror hover, fast selection never queues stale details, and focus is always visible. Profile scroll and resize while the field is active and at rest.
