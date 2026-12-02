# 🚂 Steam-to-Train: Interactive EdTech & Engineering-Innovation Module

**Steam-to-Train** is an open-source engineering-learning project connecting the history of steam power with interactive simulation, thermodynamic concepts, and engineering experimentation.

> **Live site:** [Open the Steam-to-Train simulator](https://bhuyanamitnishanka-debug.github.io/Steam-to-Train-Interactive-Engineering-Museum/)
> **Source:** [GitHub repository](https://github.com/bhuyanamitnishanka-debug/Steam-to-Train-Interactive-Engineering-Museum)

## Why this project exists

- **Make mechanical engineering more accessible:** Turn historical diagrams and principles into an interactive browser-based learning experience.
- **Encourage open experimentation:** Give learners and contributors a place to explore simulations, telemetry, formulas, and CAD-related workflows.
- **Explore sustainable development:** Consider institutional licensing, sponsored R&D, and contributor compensation as proposed ways to support the project.

## What the proof of concept covers

The project presents four stages of steam-engine development—atmospheric piston, separate condenser, high-pressure boiler, and locomotive drive—alongside an archive of engineering pioneers and a browser-based innovation lab.

### Core areas

1. **Kinematics and thermodynamics simulator** — Explore the four historical stages and inspect simulation outputs such as pressure, temperature, RPM, efficiency, and tractive force.
2. **Pioneers and blueprints** — Learn about Savery, Newcomen, Watt, Trevithick, and Stephenson through historical context and conceptual engineering material.
3. **Innovation lab** — Experiment with custom formulas and telemetry. CAD collaboration, advanced recording, and multi-IDE integrations are possible future extensions, not claims of currently implemented integrations.
4. **Browser-first workstation concept** — The project aims to keep learning accessible on common hardware and support workflows across multiple displays.

## Technology and implementation status

This repository's current web application is built with **React, TypeScript, Vite, Tailwind CSS, and browser APIs**. It is not currently a Vanilla JavaScript-only application. The client-side, browser-native approach is intended to keep the learning experience lightweight; individual capabilities and future integrations should be evaluated against the current code and roadmap.

The simulator includes interactive controls and live telemetry. Hindi and Odia accessibility, CAD contribution pipelines, native `.webm` lab recording, and external AI coding-tool integrations are roadmap concepts and should not be assumed available unless separately implemented and documented.

## Proposed sustainability model

The following are proposals for exploration, not existing guarantees or commitments:

- **B2B EdTech licensing:** Potential white-label deployments for colleges, polytechnics, and STEM training programs.
- **Contributor recognition and revenue sharing:** A possible transparent model for compensating eligible contributions to commercial deployments or sponsored R&D.
- **Clean-tech portfolio connection:** The project is intended to complement the founder's separate Biogas-Ghati-Yantra CCHP data-center concept. That hardware concept is distinct from this software POC and requires independent engineering validation.

## Formal SelectUSA inquiry letter (draft)

*Customize the bracketed fields and independently verify all program details and technical claims before sending.*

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

## GitHub Pages

The site is deployed from the `main` branch using GitHub Pages. In **Settings → Pages**, select **GitHub Actions** as the deployment source if it is not already enabled. Deployment runs are available in the repository's **Actions** tab.

## Contributing

Issues and pull requests are welcome. Please run `npm run build` before submitting changes and describe any unimplemented or experimental functionality accurately.
