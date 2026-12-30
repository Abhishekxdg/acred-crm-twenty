#!/bin/sh
# Puts skin/acred.css on the running Twenty, with no restart. Open pages pick it up within seconds. ./skin.sh off removes it.
cd "$(dirname "$0")"; export DOCKER_HOST=unix:///Users/abhishek/.colima/lg094/docker.sock; C=twenty-fb-server; F=/app/packages/twenty-server/dist/front
rm -rf skin/out; mkdir -p skin/out
if [ "$1" = off ]; then echo "" > skin/out/skin.css; else node skin/build.mjs || exit 1; cp skin/fonts/*.woff2 skin/out/; fi
cp skin/skin.js skin/out/
printf '{"v":"%s"}' "$(shasum skin/out/skin.css | cut -c1-12)" > skin/out/version.json
docker cp -q skin/out/. $C:$F/skin/
# The page has to ask for the skin: added once to Twenty's index.html, whose copy in memory needs a restart to change
docker exec $C grep -q 'src="/skin/skin.js"' $F/index.html || { docker cp -q $C:$F/index.html skin/out/index.html; node -e '
const fs=require("fs"),p="skin/out/index.html";let h=fs.readFileSync(p,"utf8").replace(/<script id="acred-skin">[\s\S]*?<\/script>/,"");
h=h.replace(/<head([^>]*)>/,"<head$1><script src=\"/skin/skin.js\"></script>").replace("</head>","<link rel=\"stylesheet\" href=\"/skin/skin.css\" data-skin=\"first\"></head>");
fs.writeFileSync(p,h)'; docker cp -q skin/out/index.html $C:$F/index.html; echo "loader added"; }
echo "skin $(cat skin/out/version.json)"
