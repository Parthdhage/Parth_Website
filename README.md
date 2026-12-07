# Parth Dhage â€” Computer Engineering Portfolio

A React/Vite portfolio for Python applications, machine learning, data tools, and full-stack software. The visual system uses an original page composition, a petrol/stone/highlighter-yellow palette selected by the owner, an illustrated treatment of his portrait, and project-specific artwork.

## Run and deploy

Use Node.js 22.12+ or 24 LTS. Run `npm ci`, then `npm run dev`. Production: `npm run build` and `npm run preview`. Vercel uses Vite, `npm run build`, and `dist/` as configured in `vercel.json`.

Before development/build, `scripts/prepare-assets.mjs` prepares the original master resume, favicon, and the selected WebP images. Generated files, dependencies, and environment settings are ignored by Git.

## Design and interaction system

The current local review version follows the owner's supplied Propagande layout guide. It uses six numbered chapters: hero, profile, selected projects, capabilities, experience, and contact. The personal palette is deep petrol `#102f37`, pale stone `#edf1ed`, and highlighter yellow `#f2ff3d`. Oversized Inter display type is a deliberate open-font substitute for the reference's Lay Grotesk. No reference fonts, images, agency projects, or source scripts are imported.

The page uses generous gutters, a 12-column desktop rhythm, a four-column mobile rhythm, full-width project presentations, a grayscale illustrated profile portrait, and flat paper-strip links. Project summaries and all verified portfolio data are retained. Only the original master resume is linked.

Two original WebGL contexts provide the material treatments. The background combines a Voronoi ink field with a small ping-pong velocity/pigment simulation. A shared renderer draws distressed interactive type, the halftone portrait, seven project studies, liquid boundaries, and particle reconstruction. Finite highlighter strokes and native-scroll depth complete the treatment. Resolution and frame rates are capped, off-screen work is skipped, and idle rendering stops. Touch, save-data, reduced motion, failed WebGL, and the persistent pause restore DOM/SVG treatments. Full details are in [interactive material effects](docs/webgl-effects.md).

Project preview strips expose Overview, Build, and Results through keyboard-accessible tabs and touch scrolling. Every project preserves a complete overview and a detail dialog. Project-specific implementation walkthroughs and architecture disclosures remain available inside those dialogs. Capabilities are an accessible vertical tab list, with software disciplines first and systems integration last. Native dialogs retain focus trapping/restoration, Escape/backdrop closing, and contact validation.

Detailed design transfer decisions and review status: [Propagande adaptation](docs/propagande-adaptation.md). The owner reviewed the local preview and authorized publication to GitHub on 8 December 2026.

## Content maintenance

Edit `src/data.json` for the seven projects, three experience/education entries, six credentials, and complete toolkit. `src/architecture.js` supplies conceptual project-layer explanations. `src/profile.js` selects the owner's portrait. The page is in `src/App.jsx`, reusable components in `src/components/`, and the responsive design system in `src/index.css` and `src/effects.css`.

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

The current production build is verified with installed Chrome, Firefox, and WebKit on Windows at 320, 390, 768, 1024, 1440, and 1920 pixel widths, including short landscape viewports, plus emulated phone touch contexts. Checks cover portrait loading, overflow, global liquid surfaces, idle frame shutdown, full-screen navigation and focus trapping/restoration, project disclosure/filtering/ordering, keyboard access to project controls, six credentials, experience details, architecture controls, the original PDF hash, contact validation/draft creation, persisted pause, and live reduced-motion changes.

No actual email is sent during automation. The browsers are tested on Windows, not on physical macOS/Linux/mobile hardware. Opera desktop is targeted through standard Chromium-compatible features; a runnable native Opera installation was not available. The local Chrome motion sample uses 4Ã— CPU throttling. Synthetic timings describe this test machine and are not a frame-rate guarantee on every device.

Architecture diagrams are available only inside the relevant Emotion Detection, AI-Based Data Analyst, and Agri-Handshake project details, with the diagram fixed to that project. There is no standalone Behind the build section.
