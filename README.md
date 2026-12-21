# Khawaji EduTech

An Arabic-first, bilingual, dependency-free school administration toolkit. Version 0.1.0 is an early runnable prototype using fictional records only.

## Why this project?

School staff often manage attendance, substitute teaching, internal circulars and activity reports across disconnected workflows. This project explores a reusable, transparent foundation for those tasks, especially in Arabic-speaking educational environments.

## Features

| Module | Working prototype |
|---|---|
| Attendance | Daily present, absent, late and unmarked states; counts; CSV |
| Substitutions | Ranked eligible teachers, period conflicts, 20-period weekly cap and two daily substitutions; assignment history and CSV |
| Circulars | Create notices, simulate unique acknowledgments, close acknowledgments and export CSV |
| Reports | Create categorized reports, demo approval, archive and CSV |

Arabic (RTL) and English (LTR) interfaces, responsive layout, browser-local persistence, and synthetic data. No packages or external services are needed.

## Quick start

Requires Node.js 20 or newer.

```sh
npm test
npm start
```

Open http://127.0.0.1:4173 in a browser. Use only fictional data. The demo server binds to loopback only. To publish a static demo on GitHub Pages, deploy the root static files (index.html and src/) after reviewing the license and privacy notes. GitHub Pages is optional.

## Project structure

- `index.html`, `src/app.js`, `src/style.css`: bilingual frontend
- `src/core.js`: pure, testable business logic
- `server.mjs`: minimal local static server
- `tests/`: automated regression tests
- `docs/`: architecture, Arabic guide and publication checklist
- `.github/workflows/ci.yml`: automated checks on GitHub

## Status and limitations

This is a newly created independent prototype inspired by school administration needs, not an export of any existing private school system. No real student or teacher records, official branding, deployment history, institutional endorsement, adoption metrics, or third-party integrations are included or claimed.

This is not production software. All operations are client-side; there is no authentication, authorization, encrypted server database, legally valid digital signature, audit trail, backup or concurrent multi-user support. The sample timetable and daily baseline are fixed. Substitution history is treated as one demonstration week; reset it before starting another week. The rules are configurable in code, not a statement of official policy. Do not use actual school data.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the [roadmap](docs/ROADMAP.md). Read the [Arabic guide](docs/README.ar.md).

## Maintainer and licensing

Prepared for Mohammed Abdulghani Khawaji, educator in Jeddah, Saudi Arabia. Proposed license: MIT, subject to owner review and acceptance before public release. No official institutional affiliation is implied.
