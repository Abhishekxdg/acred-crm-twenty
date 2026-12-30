#!/bin/sh
# Sets the CRM up on a fresh Ubuntu 24.04 server (arm64 or amd64, 4 GB of memory or more). Run as root, in the unpacked folder:
#   sudo ./setup.sh crm.example.com
# The name must already point at this server (an A record), or the certificate cannot be issued.
set -e
DOMAIN=$1; [ -n "$DOMAIN" ] || { echo "usage: sudo ./setup.sh <the CRM's host name>"; exit 1; }
[ "$(id -u)" = 0 ] || { echo "run with sudo"; exit 1; }
SRC=$(cd "$(dirname "$0")" && pwd); D=/opt/acred-crm
. "$SRC/VERSIONS"

echo "1/6 Docker and Caddy"
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq && apt-get install -y -qq docker.io caddy curl >/dev/null
systemctl enable --now docker >/dev/null

echo "2/6 Forkbase $forkbase and its engine"
curl -fsSL "https://github.com/2090-labs/forkbase/releases/download/v$forkbase/install.sh" -o /tmp/forkbase-install.sh
env FORKBASE_INSTALL_DIR=/usr/local/bin FORKBASE_ENGINE=1 FORKBASE_SETUP=0 FORKBASE_VERSION="v$forkbase" sh /tmp/forkbase-install.sh --yes
have=$(/usr/local/bin/chronos --version | awk '{print $2}')
[ "$have" = "$chronos" ] || echo "NOTE: the engine here is $have; the data was written by $chronos. A newer engine reads older data; an older one may not."

echo "3/6 files into $D"
id crm >/dev/null 2>&1 || useradd --system --home "$D" --shell /usr/sbin/nologin crm
[ -e "$D/.forkbase" ] && { echo "$D already holds data. Nothing was changed. Move it away first if you mean to replace it."; exit 1; }
mkdir -p "$D/logs"; cp -R "$SRC/.forkbase" "$SRC/shim" "$SRC/policies" "$SRC/front" "$SRC/forkbase.toml" "$SRC/crm.sh" "$SRC/Dockerfile" "$SRC/VERSIONS" "$D/"
sed "s#__SERVER_URL__#https://$DOMAIN#" "$SRC/twenty.env" > "$D/twenty.env"; chmod 600 "$D/twenty.env"
chown -R crm:crm "$D"; chown -R 1000:1000 "$D/logs"; chmod 700 "$D/.forkbase"

echo "4/6 Forkbase as a service"
sed "s#__DIR__#$D#" "$SRC/forkbase.service" > /etc/systemd/system/forkbase.service
systemctl daemon-reload; systemctl enable --now forkbase >/dev/null
for i in $(seq 60); do curl -sf 127.0.0.1:8030/health >/dev/null && break; sleep 1; done
curl -sf 127.0.0.1:8030/health >/dev/null || { echo "Forkbase did not start: journalctl -u forkbase"; exit 1; }

echo "5/6 Twenty with our front end"
docker build -q -t acred-crm:"$twenty" --build-arg TWENTY="$twenty" "$D" >/dev/null
docker volume create acred-crm-files >/dev/null
docker run --rm -v acred-crm-files:/v -v "$SRC":/s:ro alpine sh -c 'tar -xzf /s/files.tgz -C /v && chown -R 1000:1000 /v'
"$D/crm.sh" start

echo "6/6 HTTPS"
printf '%s {\n\tencode zstd gzip\n\treverse_proxy 127.0.0.1:3000\n}\n' "$DOMAIN" > /etc/caddy/Caddyfile
systemctl reload caddy || systemctl restart caddy
echo "done: https://$DOMAIN  (sign-ins are the same as on the Mac; $D/crm.sh status shows the parts)"
