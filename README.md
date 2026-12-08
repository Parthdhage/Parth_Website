# Parth Dhage

Personal portfolio for software engineering, Python, machine learning, and data applications.

## Development

Use Node.js 22.12 or later. Install dependencies with `npm ci`, then start the development server with `npm run dev`.

Run `npm run build` for a production build and `npm run preview` to inspect it. Vercel builds with Vite and serves the `dist` directory.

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

Team VARCAS experience covers March 2025 through March 2026. The six credentials link to their supplied verification pages. The Avishkar competition appears as a separate milestone.

The resume link serves `assets/Parth_Dhage_Master_Resume_Credentials.pdf`. Its SHA-256 is `be4002bbd5b8513215699697a87c1d7ad090f500fac754030f487e8d0c7401e9`.

## Contact form

The contact form prepares an email draft until EmailJS is configured. To enable direct delivery, set `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` using `.env.example` as a guide. Configure the template to deliver to `dhage.parth82@gmail.com` and use `from_name`, `from_email`, `reply_to`, `subject`, and `message` as template fields. EmailJS credentials in the browser are public identifiers. Mailbox passwords and private keys belong outside the client bundle.

## Validation

Browser checks cover responsive layouts, project navigation, keyboard access, dialogs, reduced motion, touch input, and resume integrity. Contact checks prepare drafts without sending email. Windows browser tests and phone emulation do not replace testing on physical devices.
