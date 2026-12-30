#!/bin/sh
# Puts the ACRED OS name and mark on Twenty's front end: app icons, the installed-app name, the tab title and icon.
# ./brand.sh applies it to the running CRM on this Mac; front.sh runs it after each install. The overlay it builds
# (skin/brand/out) is also what goes on the server. The workspace name itself is a row in core.workspace.
cd "$(dirname "$0")"; export DOCKER_HOST=unix:///Users/abhishek/.colima/lg094/docker.sock; C=twenty-fb-server; F=/app/packages/twenty-server/dist/front
SRC=front/current; O=skin/brand/out; NAME="ACRED OS"
[ -f "$SRC/index.html" ] || { echo "no front end build: ./front.sh first"; exit 1; }
rm -rf "$O"; mkdir -p "$O/skin"
cp skin/brand/icon.png "$O/skin/brand-icon.png"
# Every square app icon, in its own size
(cd "$SRC" && find images/icons -type f -name '*.png') | while read -r f; do
  w=$(sips -g pixelWidth "$SRC/$f" | awk '/pixelWidth/{print $2}'); h=$(sips -g pixelHeight "$SRC/$f" | awk '/pixelHeight/{print $2}')
  [ "$w" = "$h" ] || continue
  mkdir -p "$O/$(dirname "$f")"; sips -z "$h" "$w" skin/brand/icon.png --out "$O/$f" >/dev/null 2>&1
done
sed -e "s/\"short_name\": \"Twenty\"/\"short_name\": \"$NAME\"/" -e "s/\"name\": \"Twenty\"/\"name\": \"$NAME\"/" "$SRC/manifest.json" > "$O/manifest.json"
[ "$1" = build ] && { echo "overlay in $O"; exit 0; }
docker cp -q "$O/." $C:$F/ && docker exec -u 0 $C sh -c "sed -i 's#<title>Twenty</title>#<title>$NAME</title>#' $F/index.html; chown -R \$(stat -c %u:%g $F/manifest.json) $F/images $F/skin $F/manifest.json 2>/dev/null; true"
echo "brand applied: $NAME"
