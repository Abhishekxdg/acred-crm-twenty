#!/bin/sh
# The CRM's containers on the server: ./crm.sh start | stop | status | logs. Forkbase itself is the systemd service "forkbase".
D=$(cd "$(dirname "$0")" && pwd); . "$D/VERSIONS"; IMG=acred-crm:$twenty
run() { name=$1; mem=$2; heap=$3; shift 3
  docker start "$name" >/dev/null 2>&1 || docker run -d --name "$name" --network host --restart unless-stopped -m "$mem" \
    -v "$D/shim:/shim:ro" -v "$D/logs:/logs" -v acred-crm-files:/app/packages/twenty-server/.local-storage \
    -e NODE_OPTIONS="--max-old-space-size=$heap --require /shim/pg-shim.js" --env-file "$D/twenty.env" --entrypoint node "$IMG" "$@" >/dev/null; }
case "$1" in
  start)
    until curl -sf 127.0.0.1:8030/health >/dev/null; do sleep 1; done
    docker start acred-crm-redis >/dev/null 2>&1 || docker run -d --name acred-crm-redis --network host --restart unless-stopped -m 200m redis:8-alpine --bind 127.0.0.1 --maxmemory-policy noeviction >/dev/null
    run acred-crm-server 1600m 1100 dist/main
    run acred-crm-worker 1200m 800 dist/queue-worker/queue-worker
    for i in $(seq 360); do curl -sf 127.0.0.1:3000/healthz >/dev/null && { echo "the CRM answers on 127.0.0.1:3000"; exit 0; }; sleep 1; done
    echo "the CRM did not answer in 6 minutes: ./crm.sh logs"; exit 1;;
  stop) docker stop -t 10 acred-crm-worker acred-crm-server acred-crm-redis >/dev/null; echo stopped;;
  status) systemctl is-active forkbase | sed 's/^/forkbase: /'; docker ps -a --filter name=acred-crm --format '{{.Names}}: {{.Status}}';;
  logs) docker logs --tail 80 acred-crm-server;;
  *) echo "usage: $0 start|stop|status|logs"; exit 1;;
esac
