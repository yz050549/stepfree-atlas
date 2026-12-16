# ♿ StepFree Atlas
Community-verified accessibility audits with a transparent score — for the AWS Amplify Your Ideas Hackathon, **#social-good**.
A wheelchair icon says a place *claims* to be accessible. StepFree Atlas says when it was last checked, whether visitors confirmed or disputed it, and whether your whole trip works — because a trip is only as accessible as its hardest stop.
## Run locally (one command)
```bash
npm start        # http://localhost:4173  (Node ≥22, zero dependencies)
npm test         # 7 unit tests for scoring / filtering / trip readiness
./scripts/selfcheck.sh
```
## Features
Search + must-have filters · transparent score (features 70% + freshness 15% + community confidence 15%) · confirm/dispute voting · stale-audit recheck queue · trip readiness with blockers + printable checklist · add your own audit · JSON export. Sample venues are fictional and labelled as such.
## Deploy on AWS Amplify (Gen 3, free Basic plan)
```bash
aws agent-toolkit add-skill --skill-name aws-amplify   # proof-of-skill requirement
aws amplifygen3 deploy                                  # preview URL
aws amplifygen3 deploy --env production
```
`amplify.jsonc` hosts `public/` statically. For the managed Postgres backend: `aws amplifygen3 local init --type fullstack`, then apply `migrations/` (venues/audits/votes with row-level security). Cost on Basic: **$0/month**, resources pause at allowance instead of billing.
## Architecture
`public/core.js` — pure scoring/filter/trip logic shared by browser and tests · `public/app.js` — UI + localStorage demo persistence · `server.mjs` — zero-dependency local server + `/api/venues`, `/api/stats` · `migrations/` — Postgres schema + RLS for Amplify backend.
MIT licensed.
