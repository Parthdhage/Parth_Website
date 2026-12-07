# Parth Dhage â€” Computer Engineering Portfolio

A React/Vite portfolio for Python applications, machine learning, data tools, and full-stack software. The visual system uses an original page composition, a petrol/stone/soft-lime palette selected by the owner, an illustrated treatment of his portrait, and project-specific artwork.

## Run and deploy

Use Node.js 22.12+ or 24 LTS. Run `npm ci`, then `npm run dev`. Production: `npm run build` and `npm run preview`. Vercel uses Vite, `npm run build`, and `dist/` as configured in `vercel.json`.

Before development/build, `scripts/prepare-assets.mjs` prepares the original master resume, favicon, and the selected WebP images. Generated files, dependencies, and environment settings are ignored by Git.

## Design and interaction system

The owner's supplied design blueprint and [reference portfolio](https://ashishtewari.in/) inform the condensed display type, editorial body text, thin rules, generous spacing, rounded media, and scoped motion. The page uses its own composition: a stacked name beside a separate arched portrait, an early resume/repository strip, alternating project spreads before the approach section, credentials beside the timeline, a text-led profile, and a two-column contact/footer. The theme is centralized in `src/index.css`: deep petrol `#163e46`, pale stone `#edf1ed`, and soft lime `#d0e793`, with supporting accessible text and surface tokens.

- Inter is the primary typeface; Big Shoulders supplies the hero and footer; IBM Plex Mono handles supporting metadata. Font loading uses swap and system fallbacks.
- The owner's supplied portrait has a clean editorial cartoon treatment and is an optimized 79 KB illustrated alpha WebP, used once in a separate arched hero frame. Desktop portrait parallax uses transforms; mobile keeps the portrait stationary.
- Project showcases use adequate two-sentence overviews (about 30â€“34 words), consistent status labels, verified metrics, and original HTML/CSS workflow illustrations. Each detail view follows Overview, My contribution, Tools & stack, Implementation, Evaluation when applicable, and Project status. Cards and visuals use the same central project data; decorative statistics have been removed. Generous section and panel spacing provides room without removing explanatory content. The software visuals are illustrative project graphics, not screenshots or functioning live demonstrations. The final eBAJA project uses the existing vehicle photograph. The Team VARCAS website project has a software workflow visual; no team group photograph is published.
- The project spreads alternate media and explanatory text on desktop, with a single-column media-first layout at smaller widths. All projects use normal document flow with accessible keyboard controls.
- A full-screen native menu, project details, profile/toolkit, credentials, and contact form share native modal focus handling, Escape/backdrop closing, and focus restoration.
- A single liquid pointer controller serves all the heading surfaces. It caches bounds on entry, updates a local elliptical text mask without React pointer renders, and stops requestAnimationFrame after settling or on pointer exit, scrolling, keyboard input, blur, or page visibility changes. It works in the hero, introduction, project titles, profile, experience, contact, footer, and expanded navigation.
- Clip-path entrance reveals run once. Observers watch unclipped wrappers so an initially clipped child cannot prevent its reveal. Focused content, reduced motion, pause, and missing clip-path support have visible-content fallbacks.
- The native pointer is preserved. Touch, save-data, reduced motion, and paused motion disable the liquid effect. The global cursor enhancement is disabled for coarse pointers and keyboard navigation. Image controls add a small View cue.
- No fake loading counter, scroll takeover, autoplay video, WebGL, full-page pointer mask, background grid, or endless decorative animation is used. Rounded panels are reserved for the hero, selected project surfaces, media, and important actions.

## Content maintenance

Edit `src/data.json` for the seven projects, three experience/education entries, six credentials, and complete toolkit. `src/architecture.js` supplies conceptual project-layer explanations. `src/profile.js` selects the owner's portrait. The page is in `src/App.jsx`, reusable components in `src/components/`, and the complete responsive design system in `src/index.css`.

The seven projects remain in this order: Emotion Detection, AI-Based Data Analyst, Agri-Handshake, Student Performance Predictor, Axlemetry, Team VARCAS Website, and eBAJA Vehicle Electrical System. Three featured projects appear first, with all seven and discipline filters available on demand. The data analyst remains in development; Agri-Handshake remains a team prototype using a local Hardhat network. There is no fabricated client or employment history.

Team VARCAS experience remains dated March 2025â€“March 2026. The final eBAJA project preserves Proteus, CATIA, Embedded C, electrical/control architecture, integration, testing, and validation. Computer engineering and software remain the main identity. All six credential titles, issuers, and dates follow the owner-provided LinkedIn screenshot. Three supplied Credly links are preserved; other credentials clearly link to LinkedIn. Avishkar remains a separate milestone.

Only `assets/Parth_Dhage_Master_Resume_Credentials.pdf` is published. Every rÃ©sumÃ© link refers to this original file, unchanged: SHA-256 `5a4fc0f2ff60be970da195c278c0236eed5fb27f8c0c8c7d3d65206d16768d3c`.

Live Axlemetry: https://axlemetry-baja-vehicle-calculation-made-easy.streamlit.app/

Team VARCAS: https://teamvarcas.netlify.app/

Portrait production, exact prompt, and saved asset: [portrait notes](docs/portrait-production.md).

## EmailJS setup

Direct delivery is not enabled until an EmailJS account, email service, template, and all three environment variables are configured. Without configuration, the form validates the visitor's input and prepares a `mailto:` draft for them to review and send through their email app. It never reports a message as sent in this mode.

1. Create an [EmailJS account](https://www.emailjs.com/) and connect an email service in its dashboard. Keep the service ID.
2. Create a template with **To email** fixed to `dhage.parth82@gmail.com`, **From name** set to `{{from_name}}`, and **Reply-To** set to `{{reply_to}}`. Use your connected service's verified default sender address for From email. Keep the template ID.
3. Set the template subject to `Portfolio enquiry: {{subject}}`. Its body can use:

```text
Hello {{to_name}},

{{from_name}} ({{from_email}}) sent a portfolio enquiry:

{{message}}
```

4. Copy the account's public key. Add `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` to Vercel's project environment variables and redeploy. For local development, copy `.env.example` to `.env.local` and fill the same values.
5. Add the production domain and any intended preview domains to EmailJS's allowed origins. Test delivery from the deployed site and check your inbox and spam folder.

These three identifiers are public browser configuration. Do not put an EmailJS private key, mailbox password, or SMTP credentials in any `VITE_` variable. A successful send is shown only after EmailJS returns HTTP 200. Errors preserve an email-draft fallback. Native validation, field limits, a honeypot, and SDK rate limiting are included. No analytics or external form database is added.

SDK reference: https://www.emailjs.com/docs/sdk/send/

## Verification

The current production build is verified with installed Chrome and Firefox on Windows at 320, 390, 768, 1024, 1440, and 1920 pixel widths, including short landscape viewports, plus emulated phone touch contexts. Checks cover portrait loading, overflow, global liquid surfaces, idle frame shutdown, full-screen navigation and focus trapping/restoration, project disclosure/filtering/ordering, keyboard access to project controls, six credentials, experience details, architecture controls, the original PDF hash, contact validation/draft creation, persisted pause, and live reduced-motion changes.

The WebKit runtime crashed during the current automated run, so this revision does not claim a completed WebKit check.

No actual email is sent during automation. The browsers are tested on Windows, not on physical macOS/Linux/mobile hardware. Opera desktop is targeted through standard Chromium-compatible features; a runnable native Opera installation was not available. The local Chrome motion sample uses 4Ã— CPU throttling. Synthetic timings describe this test machine and are not a frame-rate guarantee on every device.

Architecture diagrams are available only inside the relevant Emotion Detection, AI-Based Data Analyst, and Agri-Handshake project details, with the diagram fixed to that project. There is no standalone Behind the build section.
