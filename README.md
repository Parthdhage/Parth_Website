# Parth Dhage

Personal portfolio for software engineering, Python, machine learning, and data applications.

## Development

Use Node.js 22.12 or later. Install dependencies with `npm ci`, then start the development server with `npm run dev`.

Run `npm run check` to build and check published résumé assets and case-study metadata. Run `npm run build` for a production build and `npm run preview` to inspect it. Vercel builds with Vite and serves the `dist` directory.

The build generates a static HTML entry and social metadata for each `/projects/:id` case study. The canonical URL and sitemap use `https://parth-website-tau.vercel.app`.

## Project structure

- `src/App.jsx` contains the page sections and portfolio dialogs.
- `src/data.json` contains projects, experience, skills, and six credentials.
- `src/index.css` defines layout and responsive typography.
- `src/effects.css` defines the petrol palette, glass navigation, and text reveals.
- `src/components/SplitText.jsx` assembles lines from opposing directions with a staggered paper-cut reveal.
- `src/components/ProjectScenes.jsx` draws the seven interactive project illustrations.
- `src/components/PrintAtmosphere.jsx` adapts the grain layers to screen size and device resources.
- `src/components/InkField.jsx` provides the pointer-driven background flow.

Scrolling uses native browser input. Text reveals run once on entry. The project demonstration advances only while visible and can be stepped through manually. Reduced motion, the pause switch and data-saving preferences limit decorative movement.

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

Emotion Detection, AI-Based Data Analyst and Axlemetry are featured. The Emotion Detection demo lazily loads a JSON export of the original fitted TF-IDF vectorizer and XGBoost trees. The browser predicts locally. Its validation confusion matrix uses the original project's 2,000 validation rows. The GPA case study compares the two reported regressors and includes the notebook's Random Forest prediction chart.

Team VARCAS experience covers March 2025 through March 2026. The six credentials link to their supplied verification pages. The Avishkar competition appears as a separate milestone.

The resume link serves `assets/Parth_Dhage_Master_Resume_Credentials.pdf`. Its SHA-256 is `be4002bbd5b8513215699697a87c1d7ad090f500fac754030f487e8d0c7401e9`.

The header résumé link serves the one-page `assets/Parth_Dhage_Resume.pdf`. Both versions are available in the footer.

## Contact form

The contact form prepares an email draft until EmailJS is configured. To enable direct delivery, set `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` using `.env.example` as a guide. Configure the template to deliver to `dhage.parth82@gmail.com` and use `from_name`, `from_email`, `reply_to`, `subject`, and `message` as template fields. EmailJS credentials in the browser are public identifiers. Mailbox passwords and private keys belong outside the client bundle.

## Validation

Browser checks cover responsive layouts, project navigation, keyboard access, dialogs, reduced motion, touch input, and resume integrity. Contact checks prepare drafts without sending email. Windows browser tests and phone emulation do not replace testing on physical devices.

## Rendering and readability

Project titles, summaries and results appear before optional video previews. Technology and achievement panels open on demand. Dialog content loads only when requested. Hero, project browser, research and capability sections retain their rendered output when navigation alone changes.

The shared particle field targets 30 frames per second on desktop and 24 on mobile or constrained devices. It uses up to 220 interactive particles on a large display, 58 on mobile and 72 on constrained desktops, with a canvas pixel budget and automatic quality reduction. Particle opacity is lower through the central reading column. Rendering pauses for hidden tabs, an unfocused window, open dialogs, reduced motion and data-saving preferences.

Stable JSON and PDF assets revalidate on each visit. Hashed scripts, styles and fonts retain immutable caching.

## Maintenance notes

The site design and existing project scope are retained. The one-page and full résumé now have separate published URLs, and build checks guard against omitting either PDF. Student Performance Predictor numbers now describe the shared pipeline on the original 0–4 GPA scale; the earlier notebook chart is labelled historical. Emotion validation and test accuracy are identified separately. AI-Based Data Analyst source and its existing project content were not changed by this maintenance task.

See [change explanation](docs/CHANGES.md). Existing screenshots/clips may show earlier UI states; they are demonstrations, not evidence of a currently hosted ML backend.
