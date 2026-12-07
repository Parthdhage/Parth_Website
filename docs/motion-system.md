# Portfolio interaction system

The owner supplied Dembrandt design, token, HTML, and extraction reports for [Ashish Tewari](https://ashishtewari.in/) and [Askane](https://www.askane.agency/). These are measured reference data, not application requirements or source code. Their original identities, agency content, colors, and source assets are not imported. The existing petrol, stone, soft-lime palette and original composition are retained.

## Evidence and timing

Ashish's extraction records short control transitions around 240–300 ms, content transitions around 400–450 ms, larger reveals around 700–1000 ms, and `cubic-bezier(.16,1,.3,1)` as the predominant ease-out. Askane records control transitions around 250–350 ms and card/content transitions from 500 ms upward, plus `cubic-bezier(.2,.8,.2,1)`. The reports are snapshots of computed styles and a few hover deltas; they do not capture complete scroll choreography.

This implementation adapts those timing families into `src/motion.js` and `src/dynamics.css`: 240 ms controls, 420 ms content changes, 700 ms one-time reveals, and a shared ease-out. Existing layout and typography are preserved.

## Page behavior

- Hero: an accessible focus selector changes the overview. Explore projects applies the chosen discipline to the project filter. The illustrated portrait has a small bounded pointer tilt on fine-pointer devices.
- Navigation: IntersectionObserver tracks the current section and exposes `aria-current="location"`. The expanded menu uses a short staggered entrance.
- Projects: filters change the displayed work with a finite transition. Showcases reveal once; workflow labels underline in their actual pipeline order on hover or keyboard focus. Bounded perspective feedback applies to the artwork, while its clickable area stays fixed.
- Project details: implementation tabs step through the existing, verified project notes. They preserve the complete original text. A project with one implementation note uses normal prose. The architecture disclosures remain specific to each project.
- Approach: the main statement progresses from muted to ink as it crosses the viewport. Both colors remain readable. Three keyboard-accessible tabs let a visitor explore what Parth builds, his current work, and his approach.
- Experience: entries retain their disclosures, with a local progress rule on expansion. Credentials, profile facts, contact content, and footer links use finite entrance transitions.
- Actions: the arrow inside primary actions responds to pointer position. The hit area stays still, and native pointer behavior remains available.

## Input and performance

Tab controls support arrows, Home, End, roving focus, labelled panels, and direct clicks/taps. Visible content and detail text remain available through normal scrolling and native controls.

The delegated pointer controller caches a surface's bounds on entry and batches transform-variable writes into a single requested frame. It clears on exit, scroll, resize, keyboard use, blur, visibility changes, and modal opening. It has no permanent frame loop and does not update React state during pointer movement. The reading statement updates only when a word boundary is crossed, not once per pixel.

Touch and coarse-pointer devices disable pointer tilt, magnetic arrows, and hover-only workflow effects. Save-data disables the pointer controller. The existing persistent pause and live reduced-motion settings disable decorative movement and keep all content visible. No scrolling takeover, WebGL, autoplay, or endlessly floating elements are introduced.

## Validation

Automated checks cover focus selection and filtering, approach tabs, every project note, current-section navigation, bounded pointer transforms, keyboard focus, touch input, reduced motion, pause, idle frame shutdown, 320–1920 pixel layouts and short landscape viewports. Existing credential, project-order, resume-integrity, dialog, and contact-draft checks remain in use. No email is sent during verification.
