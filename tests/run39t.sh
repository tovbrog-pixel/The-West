# the last reruns on the final build: the graphics test with its tour, and the river test
cd "$(dirname "$0")"
for t in gfxtest rvtest; do timeout 3600 node $t.js > logs/$t.log 2>&1; echo "$t exit $?" >> logs/status39t.log; done
echo ALLDONE >> logs/status39t.log
