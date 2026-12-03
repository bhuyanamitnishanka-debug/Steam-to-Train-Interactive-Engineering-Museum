# 🚂 Steam-to-Train: Interactive EdTech & Engineering-Innovation Module

Steam-to-Train is an open-source engineering-learning project connecting steam-power history with interactive simulation, thermodynamic concepts, and engineering experimentation.

* **Live GitHub Pages site:** [Open the simulator](https://bhuyanamitnishanka-debug.github.io/Steam-to-Train-Interactive-Engineering-Museum/)
* **Source code:** [GitHub repository](https://github.com)

The simulator's Project overview section is designed to accompany this README: it summarizes current capabilities and roadmap concepts, while this document provides the fuller project, technical, and proposal context.


The simulator's **Project overview** section is designed to accompany this README: it summarizes current capabilities and roadmap concepts, while this document provides the fuller project, technical, and proposal context.

## Project overview

The project explores four stages of steam-engine development—atmospheric piston, separate condenser, high-pressure boiler, and locomotive drive—alongside engineering pioneers, blueprint material, and a browser-based innovation lab. The simulator page includes an expandable overview with project purpose, technology status, clean-tech portfolio context, and a short pitch.

## Available in this proof of concept

- Interactive simulator controls for the four historical stages.
- Educational simulation outputs, including pressure, temperature, RPM, efficiency, and tractive-force estimates.
- Engineering pioneer and blueprint sections, plus a quiz.
- Innovation lab with custom simulation formulas and live telemetry collection.
- Browser-based React application that runs without a required application server.

These are educational simulations and estimates, not validated engineering design tools or safety certification.

## Proposed roadmap and concepts

The following are proposed directions, not guarantees of current functionality, commercial availability, or funding:

- Expanded Hindi and Odia localization.
- CAD collaboration pipelines, native lab video capture, and broader multi-IDE workflows.
- Multi-monitor learning and engineering workflows.
- B2B/white-label educational licensing, sponsored R&D, and contributor revenue sharing.
- A separate Biogas-Ghati-Yantra CCHP data-center concept. That hardware concept is distinct from this software project and requires independent engineering, performance, and safety validation.

## Technology and implementation status

The current application is built with **React, TypeScript, Vite, Tailwind CSS, and browser APIs**. It is not a Vanilla JavaScript-only project. The browser-first design keeps the learning experience accessible without requiring a dedicated backend for the simulator itself. Feature status can change; consult the code and release history for the latest implementation details.

## SelectUSA inquiry letter (draft)

*Draft for the founder to customize. Verify personal details, program eligibility, and all technical claims before sending.*

**Subject: Founder inquiry and technical portfolio submission — clean-tech and engineering-innovation startup expansion to the United States**

Dear SelectUSA Team,

I am writing to introduce my engineering-focused technology initiative and explore pathways for establishing and scaling research, development, and commercial operations in the United States through SelectUSA.

As an independent founder and systems builder from Odisha, India, my work focuses on practical technology for industrial, energy, and engineering challenges. My objective is to build a lawful, sustainable technology enterprise that develops intellectual property, creates employment, and contributes to economic development.

My portfolio includes software and engineering projects, including these two initiatives:

1. **Public proof of concept — Steam-to-Train Engineering-Innovation Module:** An interactive mechanical-learning and simulation platform exploring thermodynamics, engineering history, and browser-based experimentation.
   - Repository: [Steam-to-Train on GitHub](https://github.com/bhuyanamitnishanka-debug/Steam-to-Train-Interactive-Engineering-Museum)
   - Live site: [Steam-to-Train simulator](https://bhuyanamitnishanka-debug.github.io/Steam-to-Train-Interactive-Engineering-Museum/)
2. **Clean-tech R&D concept — Biogas-Ghati-Yantra trigeneration (CCHP) for data centers:** A proposed renewable-energy and thermal-recovery system combining biogas steam generation, mechanical water-pumping loops, and steam-driven absorption cooling. Its performance, safety, and feasibility require engineering validation.

I am preparing further CAD assemblies and thermodynamic validation materials, and would welcome guidance on relevant SelectUSA Tech programs, U.S. R&D validation partnerships, and investment ecosystems aligned with clean energy and engineering software.

Thank you for your time and consideration. I would welcome the opportunity to share technical documentation and discuss how these initiatives may contribute to the U.S. innovation economy.

Sincerely,

[Founder name]  
[Title]  
[Email] | [Phone] | [LinkedIn]  
[City, State/Region, Country]

## 30-second elevator pitch

> Steam-to-Train is an open-source engineering-learning platform that turns the history of steam power into an interactive browser-based sandbox. Learners can explore four stages of engine development, study pioneering engineers, and experiment with simulation controls and telemetry. The project is building toward a broader collaboration model connecting education, engineering workflows, and sustainable innovation.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

The live site is linked above. GitHub Pages deployment is managed through the repository's Actions workflow. In repository **Settings → Pages**, select **GitHub Actions** as the deployment source if it is not already enabled. Check the **Actions** tab for build and deployment status; changes appear on the live site after a successful deployment.

## Contributing

Issues and pull requests are welcome. Run `npm run build` before submitting changes and describe experimental or unimplemented functionality accurately.
