# Parth Dhage — Portfolio

A responsive, dependency-free portfolio for Python development, machine learning, data applications, full-stack software, and eBAJA electrical systems. Hosted on Vercel as a static site.

## Preview

Serve the repository root using any static HTTP server, for example `python -m http.server 4173`, then open `http://localhost:4173`. No build step or package installation is required. Google Fonts is an optional enhancement with local sans-serif fallbacks.

## Update content

Content is based on the December 2026 master resume, the project repositories, and the owner's supplied Team VARCAS details. The eBAJA work is dated March 2025–March 2026. Every resume link uses `assets/Parth_Dhage_Master_Resume_Credentials.pdf`; no role-specific resumes are included. Replace that PDF at the same path when updating it, and update the visible project and profile content in `index.html` as appropriate.

Project metrics retain their evaluation context. The AI-Based Data Analyst is marked as in development; Agri-Handshake is identified as a team prototype on a local Hardhat network.

## Interactions and accessibility

- A personal workbench with a Team VARCAS vehicle render, an electrical systems overview, and an interactive torque-to-power calculator.
- Live links to Axlemetry and the Team VARCAS website.
- Project filters and native expandable case studies.
- Keyboard navigation, skip link, responsive menu, and visible focus styles.
- Reduced-motion support and a persistent animation pause control.
- Readable content without JavaScript.
- Direct PDF view and download, credential links, and email clipboard feedback.

## Design and assets

`style.css` provides the base layout; `workbench.css` supplies the workshop art direction and workbench interactions. Project images come from the owner's Teamvarcas repository: `public/images/car3.png`, `public/images/c.jpg`, and `public/images/teamphoto.jpg`. The vehicle render is credited as a team asset; the portfolio describes Parth's electrical contribution separately. The circuit visualization is a conceptual overview, not a wiring diagram. The calculator uses `P(kW) = 2π × torque(N·m) × rpm / 60,000`.

Live Axlemetry: https://axlemetry-baja-vehicle-calculation-made-easy.streamlit.app/
