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
- `src/components/SmoothScroll.jsx` integrates Lenis for desktop wheel scrolling.
- `src/components/StudioEffects.jsx` renders artwork inside its own DOM elements.
- `src/components/InkField.jsx` provides the background flow effect.

The desktop wheel scroll uses Lenis 1.3.30. Touch, reduced-motion, and paused modes use native scrolling. Native dialogs preserve focus and keyboard controls. Artwork rendering stops at rest and releases resources when off screen. Text always uses the browser's normal layout. Static texture masks give display type a worn printed finish. Decorative paper objects use vector geometry and bounded scroll movement.

## Content

The seven projects appear in the following order.

1. Emotion Detection
2. AI-Based Data Analyst
3. Agri-Handshake
4. Student Performance Predictor
5. Axlemetry
6. Team VARCAS Website
7. eBAJA Vehicle Electrical System

Three featured projects appear initially. Visitors can show all seven or filter by discipline. Each project retains its full summary, implementation details, evaluation context, and status.

Team VARCAS experience covers March 2025 through March 2026. The six credentials link to their supplied verification pages. The Avishkar competition appears as a separate milestone.

The resume link serves `assets/Parth_Dhage_Master_Resume_Credentials.pdf`. Its SHA-256 is `5a4fc0f2ff60be970da195c278c0236eed5fb27f8c0c8c7d3d65206d16768d3c`.

## Contact form

The contact form prepares an email draft until EmailJS is configured. To enable direct delivery, set `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` using `.env.example` as a guide. Configure the template to deliver to `dhage.parth82@gmail.com` and use `from_name`, `from_email`, `reply_to`, `subject`, and `message` as template fields. EmailJS credentials in the browser are public identifiers. Mailbox passwords and private keys belong outside the client bundle.

## Validation

Browser checks cover responsive layouts, project navigation, keyboard access, dialogs, reduced motion, touch input, and resume integrity. Contact checks prepare drafts without sending email. Windows browser tests and phone emulation do not replace testing on physical devices.
