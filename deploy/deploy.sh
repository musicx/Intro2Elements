#!/usr/bin/env bash
# Test, build and publish Intro2Elements to https://elements.mxquant.duckdns.org. Run: deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")/.."
npm test
npm run build
rsync -az --delete dist/ oracle:/srv/intro2elements/
curl -fsS -o /dev/null -w 'live: HTTP %{http_code}\n' https://elements.mxquant.duckdns.org/
