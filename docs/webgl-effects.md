# Interactive material effects

The local review uses Parth's approved petrol, stone, and highlighter-yellow palette. All portfolio facts and the master resume are preserved. The owner authorized publication to GitHub on 8 December 2026 after local review.

## Ten treatments

| Treatment | Implementation |
| --- | --- |
| Flowing ink | Two 192 × 128 RGBA8 buffers advect velocity and pigment, diffuse the wake, and add pointer impulses. Density gradients introduce curl. This is a decorative flow simulation with finite decay. |
| Distressed interactive type | Hero and footer glyphs are rasterized from the existing Inter font into textures. A fragment shader applies restrained erosion, localized elastic displacement, and yellow pigment on pointer proximity. Accessible DOM text remains in place. |
| Halftone portrait | The existing illustrated portrait becomes a halftone and engraved material. Pointer proximity reveals continuous detail, with a slight yellow tint. The original asset remains unchanged. |
| Liquid section edges | Small scissored shader regions form the light/dark boundaries. Wave contours respond while the visitor scrolls and settle with the rest of the scene. SVG curves provide the static fallback. |
| Project artwork | Seven procedural studies represent classification paths, data columns, agricultural contours, regression samples, mechanical profiles, connected pages, and vehicle geometry. The eBAJA photograph remains visible beneath a transparent mechanical overlay. These remain illustrative artwork. |
| Elastic distortion | Bounded proximity displacement bends type, portrait detail, and project artwork toward the pointer. The effect eases back when the pointer leaves. Native controls retain stable hit areas. |
| Highlighter strokes | Selected words receive finite compositor-driven yellow strokes with irregular edges. Text and highlighting remain readable with motion paused. |
| Depth | Small native-scroll offsets separate the hero annotations, ink field, and portrait sampling. Scrolling remains native. |
| Particle reconstruction | 5,040 points gather into the actual hero/footer glyph texture or project-specific geometry. Project particles disperse during the short transition to Build or Results. The visual settles into a static composition. |
| Closing signature | The footer wordmark reconstructs from particles on its first appearance and reveals yellow pigment under the pointer. |

## Rendering and fallbacks

Two WebGL 1 contexts cover the whole page. One draws the background ink and flow map. A second shared canvas draws every visible material surface using viewport and scissor rectangles. Adding projects does not add contexts. Textures are created when needed and deleted when their DOM surfaces are removed.

The shared renderer is capped at 30 fps, or 15 fps for software renderers. It caps resolution, reduces it further when submission costs rise, and stops its frame loop after input and finite reveals settle. Off-screen surfaces are skipped. Hidden tabs and open dialogs suspend decoration. Pointer events use cached bounds and do not update React state.

Phone and coarse-pointer layouts use the existing DOM portrait, SVG artwork, and static ink field. Small-screen layouts retain finite CSS highlights and native project tabs. Reduced motion, the persistent pause control, save-data, absent WebGL, and lost contexts restore readable DOM content. Forced colors disables the decorative layer. Resizing back to a capable desktop viewport recreates the GPU treatment.

The original SVG wear treatment remains available when GPU text is disabled. Body text, project summaries, forms, links, and buttons are rendered by the browser throughout.

## Verification

The production build passes. Local Chrome, Firefox, and WebKit checks cover widths from 320 to 1920 pixels, phone touch emulation, project tabs, keyboard navigation, dialogs, all seven projects, six credentials, and the original resume hash. Additional checks verify pointer-driven portrait pixel changes, idle frame shutdown, responsive reinitialization, forced colors, context loss, absent WebGL, and save-data fallbacks.

A synthetic local Chrome sample under 4× CPU throttling recorded zero layout recalculations during pointer movement and zero infinite CSS animations. These checks use Windows and emulated viewports. Physical phones, native macOS/Linux browsers, and Opera have not been tested directly.

Rendering decisions follow [MDN's WebGL guidance](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) and the browser's [reduced-motion preference](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/prefers-reduced-motion).
