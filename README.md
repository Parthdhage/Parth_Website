# Parth Dhage

Personal portfolio for software engineering, Python, machine learning, and data applications.

## Development

Use Node.js 22.12 or later. Install dependencies with `npm ci`, then start the development server with `npm run dev`.

Run `npm run check` to build and verify the résumé PDFs, project actions, case-study metadata and analytics allowlist. Run `npm run build` for a production build and `npm run preview` to inspect it. Vercel builds with Vite and serves the `dist` directory.

The build generates a static HTML entry and social metadata for each `/projects/:id` case study. The canonical URL and sitemap use `https://parth-website-tau.vercel.app`.

The shareable recruiter view is `/?view=recruiter`. It has a print layout and uses the same project data as the homepage. The homepage keeps the existing section anchors and provides `#all-projects` for the full index and `#credentials` for certifications.

## Project structure

- `src/App.jsx` contains the page sections and portfolio dialogs.
- `src/data.json` contains projects, experience, skills, and six credentials.
- `src/index.css` defines layout and responsive typography.
- `src/effects.css` defines the petrol palette, glass navigation, and text reveals.
- `src/components/SplitText.jsx` assembles lines from opposing directions with a staggered paper-cut reveal.
- `src/components/ProjectScenes.jsx` draws the seven interactive project illustrations.
- `src/components/PrintAtmosphere.jsx` adapts the grain layers to screen size and device resources.
- `src/components/InkField.jsx` provides the pointer-driven background flow.

Scrolling uses native browser input. The printed name reveal runs once on entry. The project demonstration advances only while visible and can be stepped through manually. Reduced motion, the pause switch and data-saving preferences limit decorative movement.

## Content

The seven projects appear in the following order.

1. Emotion Detection
2. AI-Based Data Analyst
3. Agri-Handshake
4. Student Performance Predictor
5. Axlemetry
6. Team VARCAS Website
7. eBAJA Vehicle Electrical System

The index shows all seven titles together. Visitors can filter by discipline and inspect one project at a time. Each project retains its full summary, implementation details, evaluation context, and status.

Emotion Detection, AI-Based Data Analyst and Axlemetry are featured. The analyst’s CSV example shows a verified local FastAPI response excerpt on synthetic data. Axlemetry’s case study links to its recorded demonstration and source. Its Streamlit URL returned a sign-in redirect during review. The Emotion Detection demo lazily loads a JSON export of the original fitted TF-IDF vectorizer and XGBoost trees. The browser predicts locally and supports pinning a prediction to compare all six label scores. Its validation confusion matrix uses the original project's 2,000 validation rows. The GPA case study compares the two reported regressors and includes the notebook's Random Forest prediction chart.

Team VARCAS experience covers March 2025 through March 2026. The six credentials link to their supplied verification pages. The Avishkar competition appears as a separate milestone.

The hero opens a résumé preview that switches between both versions and provides direct PDF links. The header résumé link serves the one-page `assets/Parth_Dhage_Resume.pdf`. Both versions are available in the footer.

## Contact form

The contact form prepares an email draft until EmailJS is configured. To enable direct delivery, set `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` using `.env.example` as a guide. Configure the template to deliver to `dhage.parth82@gmail.com` and use `from_name`, `from_email`, `reply_to`, `subject`, and `message` as template fields. EmailJS credentials in the browser are public identifiers. Mailbox passwords and private keys belong outside the client bundle.

Configure the identifiers in Vercel Preview and rebuild before testing. Use a fixed template recipient, set the reply-to field to the visitor address, and allow the intended site origins in EmailJS. Confirm receipt with a single authorized test before adding Production variables.

## Optional analytics

Vercel Web Analytics is disabled by default. After reviewing disclosure and consent requirements, enable it on the project and set `VITE_PORTFOLIO_ANALYTICS=true` on the intended Vercel environment, then rebuild. The event code drops page views and uses the canonical homepage URL in event metadata. It records predefined actions and allowlisted values only. It excludes classifier and search inputs, terminal commands and contact fields. Compare case-study views, project source/live clicks and résumé downloads by placement after sufficient traffic. Résumé events count link clicks.

## Validation

Use a production preview to check the responsive project rows, both résumé downloads, section hashes, reduced motion, and search via More or Ctrl/Command+K. Test draft mode without opening the mail app and simulate provider acceptance and failure in a browser before testing delivery. Windows browser tests and phone emulation do not replace testing on physical devices.

## Rendering and readability

Project titles, summaries and results appear before optional video previews. Technology and achievement panels open on demand. Dialog content loads only when requested. Hero, project browser, research and capability sections retain their rendered output when navigation alone changes.

The shared particle field targets 30 frames per second on desktop and 24 on mobile or constrained devices. It uses up to 220 interactive particles on a large display, 58 on mobile and 72 on constrained desktops, with a canvas pixel budget and automatic quality reduction. Particle opacity is lower through the central reading column. Rendering pauses for hidden tabs, an unfocused window, open dialogs, reduced motion and data-saving preferences.

Stable JSON and PDF assets revalidate on each visit. Hashed scripts, styles and fonts retain immutable caching.

## Maintenance notes

The one-page and full résumé now have separate published URLs, and build checks guard against omitting either PDF. Student Performance Predictor numbers now describe the shared pipeline on the original 0–4 GPA scale; the earlier notebook chart is labelled historical. Emotion validation and test accuracy are identified separately.

See [change explanation](docs/CHANGES.md). Existing screenshots/clips may show earlier UI states; they are demonstrations, not evidence of a currently hosted ML backend.

## Deployment checklist

Before each public release: run `npm run check`, review the published PDFs for private identifiers and credentials that should not be public, manually test mobile navigation and keyboard/focus behavior, and confirm EmailJS restricts allowed origins and recipients. Client-side honeypots and throttling are not server-side rate limits. For a public production contact endpoint, add backend abuse controls; the existing email draft fallback remains available.
