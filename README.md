# CampusVision
Indoor campus wayfinding for Cosmo Hacks 2026.

CampusVision helps students find rooms using a searchable floor plan, shortest-path routing, step-free routing and QR landmark check-in.

## Run
Run `python3 -m http.server 8000` in the repository and open http://localhost:8000. No API key or package installation is required. Camera scanning requires a supported BarcodeDetector browser and HTTPS or localhost. Manual landmark selection works everywhere.

## Demo
Choose Entrance as the starting point and AI Lab as the destination. Compare standard and step-free routes. Use the floor selector to inspect each level. QR codes can contain a landmark ID such as entrance or lab.

## Limitations
The building is fictional. Routes are illustrative, not certified accessibility or emergency guidance. QR recognition is not continuous AR positioning. No real campus survey has been performed. No AI model is used at runtime. ChatGPT assisted with design and code generation.

## Tests
Run `node --test routing.test.mjs` with Node.js 20+.
