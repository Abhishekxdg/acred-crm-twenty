#!/bin/sh
# Backs up the whole CRM (Forkbase copies its engine folder while it serves). Kept in .forkbase/backups. To go back: ./stop.sh, put the folder in place of .forkbase/chronos/db, ./start.sh
cd "$(dirname "$0")"; K=$(bin/forkbase keys 2>/dev/null | node -pe 'JSON.parse(require("fs").readFileSync(0,"utf8")).service_role')
curl -s -m 100 -X POST 127.0.0.1:8030/platform/v1/backups -H "authorization: Bearer $K" -H 'content-type: application/json' -d '{}' | cut -c1-400; echo
