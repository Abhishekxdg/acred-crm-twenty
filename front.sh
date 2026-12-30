#!/bin/sh
# Twenty's own front end, changed in our fork (labs/twenty-acred, github.com/2090-labs/twenty, branch acred) and built on GitHub,
# because the build needs 8 GB of heap. ./front.sh takes the newest finished build and puts it in the running CRM.
# ./front.sh <run id> takes that one. ./front.sh off goes back to the front end that came with the image.
cd "$(dirname "$0")"; export DOCKER_HOST=unix:///Users/abhishek/.colima/lg094/docker.sock; R=2090-labs/twenty; C=twenty-fb-server; F=/app/packages/twenty-server/dist/front
if [ "$1" = off ]; then rm -f front/current; docker rm -f twenty-fb-server twenty-fb-worker >/dev/null 2>&1; ./start.sh; echo "back to the image's own front end"; exit; fi
RUN=${1:-$(gh run list -R $R --workflow acred-front.yaml --branch acred --status success --limit 1 --json databaseId --jq '.[0].databaseId')}
[ -n "$RUN" ] || { echo "no finished build yet"; exit 1; }
SHA=$(gh run view "$RUN" -R $R --json headSha --jq '.headSha[0:7]'); D="front/$RUN-$SHA"
if [ ! -f "$D/index.html" ]; then rm -rf "$D" front/tmp; mkdir -p "$D" front/tmp; gh run download "$RUN" -R $R -n front -D front/tmp || exit 1; tar -xzf front/tmp/front.tgz -C "$D" && rm -rf front/tmp; fi
[ -f "$D/index.html" ] || { echo "that build has no index.html"; exit 1; }
ln -sfn "$RUN-$SHA" front/current
# Into the container: the old files go, the new ones come, then the server writes its settings into index.html as it starts
docker exec -u 0 $C sh -c "rm -rf $F.old && cp -a $F $F.old && find $F -mindepth 1 -maxdepth 1 ! -name skin -exec rm -rf {} +" && docker cp -q "$D/." $C:$F/ && docker exec -u 0 $C sh -c "chown -R \$(stat -c %u:%g $F.old) $F; rm -rf $F.old; touch $F/.acred"
./skin.sh >/dev/null; ./brand.sh >/dev/null; docker restart -t 3 $C >/dev/null; for i in $(seq 60); do curl -sf localhost:3010/healthz >/dev/null && break; sleep 1; done
echo "front end from build $RUN ($SHA) is running"
