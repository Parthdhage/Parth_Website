# Parth Dhage — Computer Engineering Portfolio

A static portfolio centered on computer engineering, Python applications, machine learning, data processing, and full-stack software. Published through the existing GitHub/Vercel connection.

## Preview

Serve this directory with a static HTTP server, for example `python -m http.server 4173`, and open `http://localhost:4173`. There is no build step or dependency installation. Google Fonts is optional; system font fallbacks are included.

## Profile and content

The six main projects are Emotion Detection, AI-Based Data Analyst, Agri-Handshake, Student Performance Predictor, Axlemetry, and the Team VARCAS website. Their descriptions and evaluation context come from the master resume and the owner's repositories. The AI-Based Data Analyst remains labeled in development; Agri-Handshake is labeled as a team prototype on a local Hardhat network.

The eBAJA electrical work is retained separately in a collapsed additional-experience section, dated March 2025–March 2026, with Proteus, CATIA, Embedded C, integration, testing, and validation details. It does not define the site's visual identity.

Every resume link points to the original `assets/Parth_Dhage_Master_Resume_Credentials.pdf`. Replace that file at the same path for future resume updates. No role-specific resumes are included.

Live Axlemetry: https://axlemetry-baja-vehicle-calculation-made-easy.streamlit.app/

## Design and interactions

- Neutral dark surfaces, readable typography, restrained blue emphasis, and direct navigation.
- Project notes expose real software architecture, ML validation metrics, and data processing scope. They do not simulate a functioning model or chatbot.
- Filters and native expandable project details; desktop and mobile keyboard navigation; visible focus states and skip link.
- No entrance animation hides the profile or project content. Reduced-motion preference and the pause control are respected.
- The navigation identifies Parth by name without a monogram.

## Design research consulted

Reddit comments are anecdotal feedback, considered alongside UX guidance rather than as a universal hiring rule.

- https://www.reddit.com/r/webdev/comments/1qs35d7/portfolio_feedback/
- https://www.reddit.com/r/webdesign/comments/1wvs0vf/looking_for_inspiration_for_my_developer_portfolio/
- https://ux.stackexchange.com/questions/146889/using-videos-in-a-personal-web-site-how-good-of-an-ux-is-that
- https://www.nngroup.com/articles/homepage-design-principles/

The implementation prioritizes clear identity, inspectable projects, explicit results, direct demo/source links, and user-controlled interactions over a subject-themed hero.

## Interactive system view

The portfolio includes an original scroll-linked architecture scene for application development, ML inference, and data analysis. Visitors can select a scene, inspect each layer, and separate or collapse the stack. Hero architecture nodes reveal explanatory notes. Data packets and bounded pointer responses add movement within the same color, typography, and component system. The diagram is explicitly illustrative; it makes no network calls or model predictions.

Desktop scrolling is native. On smaller screens the scene uses touch-friendly controls and displays the selected explanation. No loader, scroll takeover, audio, WebGL, or OS-specific feature is required. Reduced motion and the pause button disable animation while retaining the content and controls. Offscreen CSS loops are disabled with IntersectionObserver.

Additional references reviewed for motion and interaction principles, without copying their visual identity:

- https://developer.apple.com/design/human-interface-guidelines/motion
- https://www.apple.com/iphone/
- https://linear.app/
- https://brittanychiang.com/
- https://rauno.me/
- https://dennissnellenberg.com/

## Verification

Checked Chromium, Firefox 153, and WebKit 26.5. Browser checks covered 320, 390, 768, 1024, 1440, and 1920 pixel widths; architecture selection and collapse; project filters; mobile touch controls; navigation; reduced-motion behavior; and the original resume response. Firefox and WebKit were run headlessly on Windows, not on physical macOS or Linux devices. Standard HTML, CSS, and JavaScript provide the cross-platform implementation; no OS integration is required.
