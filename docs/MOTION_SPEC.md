# Motion storyboard and implementation
Goal: visitors feel progression and craft, not an AI-template carnival. Use only one signature continuous animation, the hero's signal field. All other animation is one-shot, input-triggered, or user-controllable.

## Motion map
| Scene | Effect | Timing | Reduced motion / mobile |
|---|---|---|---|
| Header | Header background/border transition, underline hover/focus | 180–220ms | No animation when reduced; same active state |
| Hero heading | Two line masks, slight rise 16–20px | 650–750ms, second line +80ms | Fully visible from first paint |
| Hero copy / CTA | Brief fade/translation 8px, nonblocking | 350–450ms, after heading starts; never hide CTA | No delay |
| Hero signal field | Slowly bending wave of 880 coherent points, orange trajectory; no trails behind letters | continuous 0.32 rad/s phase, DPR cap 1.5 | 276 mobile points, pause when invisible/hidden, static SVG when reduced/no JS |
| Work | Image mask opens inside card bounds, then caption | 500–650ms; once | Static hero image, no scroll lock; tap accessible |
| Work link | Arrow 4px and media scale 1.02 | 180–240ms | Visible native focus; no motion on reduced |
| Capabilities | Numbered row fade/rise 12px with stagger once | 400–500ms | Static layout; no hidden items |
| AI workflow | Four/five stage connector and orange active state; demonstrate example, no fake live processing | 900–1400ms or step-by-step with button | All steps visible; click/tap independently; no auto loop |
| Process | Line progress/selected step with natural scroll | 180–260ms per step | Plain numbered list, no pinning |
| Contact | Focus border, button states, real local validation messages | 180ms | No shake animation; text errors and aria-live |
| Menu/FAQ | Simple opacity/height transition | 180–250ms | Instant, Escape and visible close |

## Implementation
Use starter/signal-field.js, which exports mountSignalField(canvas, options) returning disposable cleanup. No dependencies. Mount in a single client island; Canvas is aria-hidden and pointer-events:none. Place static SVG behind it; when animation successfully mounts, hide the static duplicate except for reduced/no JS. Canvas draw uses capped DPR and bounded particle counts, one rAF loop, resize observer, intersection observer, tab visibility and reduced-motion media listener. On unmount call cleanup. The provided Node test mocks these lifecycle conditions; actual browser FPS and layout are implementation QA, not claimed tested.

Canvas area desktop covers only hero, left fade protect text. Mobile: position field below CTA rather than behind critical content. Ensure Canvas does not intercept any clicks. Don't use WebGL/three.js just for a dot wave, no external requests. If performance is poor, use static SVG, reduce count or disable on low-power device. No flashing.
For content reveals, progressively enhance default visible HTML; avoid CSS that hides entire page while JS initializes. CSS transforms/opacity with IntersectionObserver or GSAP ScrollTrigger for a single complex timeline. Respect prefers-reduced-motion at setup and runtime. If scroll reveal fails, leave content visible. Use cubic-bezier(.22,1,.36,1) ease-out; no elastic bounce on text. Avoid animating layout, expensive filters, multiple blur layers or stacking fixed elements on mobile. Use plain native scroll, don't force scroll-jacking or custom cursor.

## Verification
Use the supplied mock test plus actual Chrome dev tools: page hidden pauses, scrolling out stops, browser resize and orientation change works, reduced-motion switches to static, route change leaves no duplicated rAF/observers/listeners. Verify on 390px with touch and midrange Android when possible. No animated text that changes meaning or repeats indefinitely. No claimed measured FPS until actually profiled.
