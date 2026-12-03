# Smart Campus Room Availability Checker (team workflow practice)

One fictional room (A-204), one fictional booking (10:00-11:00). The checker says whether a start time and a
duration are available. Nothing is booked or saved. Fictional data only; no secrets.

- `docs/CONTRACT.md` - acceptance criteria AC1-AC6, decision order, messages, common test inputs
- `code-based/` - HTML + JavaScript (Vite); rules in `src/`, tests in `tests/`

## Setup and tests (Node.js 24)

```
cd code-based
npm ci
npm test        # run all tests
npm run dev     # local server
npm run build   # static build in dist/
```

## Workflow

Issue -> branch -> commit -> pull request -> review -> tests -> merge. Nobody pushes to `main` directly and
nobody approves their own pull request. See `.github/pull_request_template.md`.
