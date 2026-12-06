# Parth Dhage — Computer Engineering Portfolio

React portfolio for Python applications, machine learning, data tools, and full-stack software. Published through the existing GitHub/Vercel connection.

## Run locally

Requires Node.js 22.12+ or 24 LTS.

```sh
npm ci
npm run dev
```

For a production preview:

```sh
npm run build
npm run preview
```

Vercel uses the Vite framework, `npm run build`, and `dist/`, as specified in `vercel.json`. Install dependencies from the committed lockfile. The asset preparation script copies the original master resume, favicon, robots file, and sitemap into the generated public directory before development/build. Generated files and local environment settings are ignored by Git.

## Implementation

- React with Vite, compiled Tailwind CSS v4, Framer Motion, Lucide icons, and the EmailJS browser SDK.
- Instrument Serif headings; DM Sans body and product titles; IBM Plex Mono technical titles and metrics. Google Fonts uses `display=swap`, with system fallbacks.
- Framer Motion handles architecture layers, project filtering and layout, detail dialogs, experience expansion, mobile navigation, reading progress, and a spring-based cursor halo.
- Three featured projects appear first. Visitors can reveal all seven, filter by discipline, and open implementation details when needed. Profile/toolkit, credentials, and contact details use accessible native dialogs.
- Fixed scene/layer controls support touch and keyboard. Decorative architecture movement pauses during inspection and offscreen. Native scrolling is retained.
- The pause control persists locally. OS reduced-motion changes take effect without a reload. The cursor halo preserves the native pointer and hides for touch, keyboard, paused animations, and reduced motion.
- Native dialog modality, explicit keyboard focus cycling, Escape/backdrop close, focus restoration, visible focus states, and a skip link are included. A no-JavaScript fallback exposes the profile, resume, GitHub, and email.

## Content updates

Edit `src/data.json` for projects, experience, skills, and credentials; edit `src/architecture.js` for architecture scene explanations. Components are in `src/components/` and the page is in `src/App.jsx`. Tailwind theme tokens and custom visual rules are in `src/index.css`.

The seven projects remain in this order: Emotion Detection, AI-Based Data Analyst, Agri-Handshake, Student Performance Predictor, Axlemetry, Team VARCAS Website, and eBAJA Vehicle Electrical System. The first three are initially visible; all seven are available through Show all projects. The data analyst remains in development and Agri-Handshake is a team prototype using a local Hardhat network.

Team VARCAS experience is dated March 2025–March 2026. The final eBAJA project preserves Proteus, CATIA, Embedded C, control/interlock design, electrical integration, testing, and validation. Computer engineering and software remain the primary identity.

All six credential titles, issuers, and dates follow the owner-provided LinkedIn screenshot. The three supplied Credly links are preserved. Other credentials link to the owner's profile with a clear LinkedIn label. The Avishkar Zonal Level Competition is a separate milestone.

Every resume link points to the original `assets/Parth_Dhage_Master_Resume_Credentials.pdf`. No role-specific resume is published. The source PDF is unchanged: SHA-256 `5a4fc0f2ff60be970da195c278c0236eed5fb27f8c0c8c7d3d65206d16768d3c`.

Axlemetry: https://axlemetry-baja-vehicle-calculation-made-easy.streamlit.app/

Team VARCAS: https://teamvarcas.netlify.app/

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

## Design references

The design uses restrained dark surfaces, blue emphasis, real project facts, editorial type, and user-controlled motion. Reddit feedback is anecdotal and was considered alongside UX guidance.

- https://www.reddit.com/r/webdev/comments/1qs35d7/portfolio_feedback/
- https://www.reddit.com/r/webdesign/comments/1wvs0vf/looking_for_inspiration_for_my_developer_portfolio/
- https://ux.stackexchange.com/questions/146889/using-videos-in-a-personal-web-site-how-good-of-an-ux-is-that
- https://www.nngroup.com/articles/homepage-design-principles/
- https://developer.apple.com/design/human-interface-guidelines/motion
- https://www.apple.com/iphone/
- https://linear.app/
- https://brittanychiang.com/
- https://rauno.me/
- https://dennissnellenberg.com/

## Validation

The production build is checked with Chromium, Firefox, and WebKit on Windows. Checks cover widths from 320 through 1920 pixels; touch and keyboard controls; project disclosure and filters; architecture scenes and layer selection; modal focus handling; credentials; resume integrity; persisted pause and live reduced-motion changes; contact validation and draft generation. No actual email is sent during automated checks. These are browser-engine checks, not tests on physical macOS, Linux, or mobile hardware.
