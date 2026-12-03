# Steam-to-Train: Interactive Engineering Museum & Simulator

Steam-to-Train is an open-source engineering-learning project connecting steam-power history with interactive browser-based simulation, thermodynamic concepts, and hands-on experimentation.

- **Live Simulator:** [Open on GitHub Pages](https://bhuyanamitnishanka-debug.github.io/Steam-to-Train-Interactive-Engineering-Museum/)
- **Source Code:** [GitHub Repository](https://github.com/bhuyanamitnishanka-debug/Steam-to-Train-Interactive-Engineering-Museum)

## Project Overview

This application explores four key stages of steam-engine evolution—atmospheric piston, separate condenser, high-pressure boiler, and locomotive drive—alongside historical engineering pioneers, blueprint diagrams, and a browser-based innovation lab.

## Current Capabilities

- **Interactive Stage Controls:** Adjust operating parameters across four historical steam-engine configurations.
- **Real-Time Simulation Outputs:** View educational estimates for pressure, temperature, RPM, thermal efficiency, and tractive force.
- **Pioneers, Blueprints & Quiz:** Explore historical engineering context, technical diagrams, and interactive knowledge checks.
- **Browser-Based Innovation Lab:** Experiment with custom simulation formulas and live telemetry collection without requiring a backend server.

## Limitations

**Educational use only:** All simulation outputs are simplified educational models and estimates. They are not validated engineering design tools and do not provide safety certification.

## Technology Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Runtime:** Browser-native APIs (runs entirely client-side without a dedicated application server)

## Run Locally

Requires Node.js (v20+) and npm.

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Deployment Status

This repository deploys to GitHub Pages through the [Build and Deploy Vite to Pages workflow](.github/workflows/static.yml) on pushes to `main` and manual workflow dispatch.

- **Publishing source:** In **Settings → Pages**, set the source to **GitHub Actions**.
- **Build output:** The workflow builds the Vite app into `./dist` using Node.js 20.
- **Live site:** [Open the simulator](https://bhuyanamitnishanka-debug.github.io/Steam-to-Train-Interactive-Engineering-Museum/)

## Contributing

Issues and pull requests are welcome. Before submitting changes:

- Run `npm run build` locally to check for TypeScript or bundling errors.
- Document experimental features and educational limitations accurately.
