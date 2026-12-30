#!/bin/sh
# Packs the whole CRM on this Mac into one file for a Linux server: the data, uploaded files, our front end,
# the shim, the policies and the settings. The file holds secrets (database password, encryption key, Forkbase keys):
# it is written with owner-only access into deploy/aws/out/, which is not for sharing.
# Usage: deploy/aws/pack.sh            (run from anywhere; the CRM must be running)
set -e
cd "$(dirname "$0")/../.."; ROOT=$PWD; export DOCKER_HOST=unix:///Users/abhishek/.colima/lg094/docker.sock
OUT=$ROOT/deploy/aws/out; W=$OUT/acred-crm; rm -rf "$W"; mkdir -p "$W"; chmod 700 "$OUT"
curl -sf 127.0.0.1:8030/health >/dev/null || { echo "the CRM is not running: ./start.sh first"; exit 1; }

echo "1/5 backing up the data"
before=$(ls .forkbase/backups 2>/dev/null | sort | tail -1)
./backup.sh >/dev/null
latest=$(ls .forkbase/backups | sort | tail -1)
[ -n "$latest" ] && [ "$latest" != "$before" ] || { echo "no new backup appeared in .forkbase/backups"; exit 1; }
mkdir -p "$W/.forkbase/chronos"
cp -R ".forkbase/backups/$latest" "$W/.forkbase/chronos/db"
cp .forkbase/secrets.json .forkbase/api-keys.json "$W/.forkbase/"
[ -d .forkbase/storage ] && cp -R .forkbase/storage "$W/.forkbase/storage"

echo "2/5 uploaded files"
docker run --rm -v twenty-fb-files:/v:ro -v "$W":/o alpine tar -czf /o/files.tgz -C /v .

echo "3/5 front end as it runs now"
mkdir -p "$W/front"; docker cp -q twenty-fb-server:/app/packages/twenty-server/dist/front/. "$W/front/"
[ -f "$W/front/.acred" ] || { echo "the running front end is not ours: ./front.sh first"; exit 1; }

echo "4/5 settings"
cp -R shim policies "$W/"; rm -f "$W/shim/rule-test.cjs"
sed -e 's#^bin = .*#bin = "/usr/local/bin/chronos"#' forkbase.toml > "$W/forkbase.toml"
# The server's Twenty talks to Forkbase and Redis on the machine itself; SERVER_URL is filled in by setup.sh
grep -v '^AUTH_COOKIE_ALLOWED_ORIGINS=\|^# Our front end on this Mac' twenty.env \
  | sed -e 's#@host.docker.internal:#@127.0.0.1:#' -e 's#^REDIS_URL=.*#REDIS_URL=redis://127.0.0.1:6379#' -e 's#^SERVER_URL=.*#SERVER_URL=__SERVER_URL__#' > "$W/twenty.env"
cp deploy/aws/server/* "$W/"; chmod +x "$W"/*.sh
printf 'forkbase=%s\nchronos=%s\ntwenty=v2.75.3\npacked=%s\nfront=%s\n' "$(bin/forkbase --version | awk '{print $2}')" "$(bin/chronos --version | awk '{print $2}')" "$(date -u +%Y-%m-%dT%H:%MZ)" "$(basename "$(readlink front/current)")" > "$W/VERSIONS"

echo "5/5 one file"
COPYFILE_DISABLE=1 tar --no-xattrs -czf "$OUT/acred-crm.tgz" -C "$OUT" acred-crm; chmod 600 "$OUT/acred-crm.tgz"; rm -rf "$W"
echo "packed: $OUT/acred-crm.tgz ($(du -h "$OUT/acred-crm.tgz" | cut -f1)). It holds secrets."
