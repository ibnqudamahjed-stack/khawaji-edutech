# Validation

Local verification for v0.1.0:
- JavaScript syntax checks: passed.
- 18 automated rule tests: passed using Node.js 24.
- Local HTTP smoke check: HTML, JS and CSS routes returned HTTP 200; a non-allowlisted path returned HTTP 404.
- Browser interaction and visual testing: not completed because the environment did not contain a usable Chromium binary.
- GitHub Actions: configured, not run remotely yet.
- Production privacy, security and accessibility compliance: not certified.

Run npm run check after any changes. Before public release, open the app in a modern desktop and mobile browser and exercise each module.
