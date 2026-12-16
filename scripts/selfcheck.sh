#!/usr/bin/env bash
set -euo pipefail; cd "$(dirname "$0")/.."
npm test
PORT=4173 node server.mjs & SRV=$!; trap "kill $SRV" EXIT; sleep 1
curl -fs localhost:4173/health; echo
curl -fs localhost:4173/ | grep -q "StepFree Atlas" && echo "homepage OK"
curl -fs "localhost:4173/api/venues?q=harbour" | grep -q "Ferry" && echo "api search OK"
curl -fs localhost:4173/api/stats; echo
echo "SELFCHECK PASS"
