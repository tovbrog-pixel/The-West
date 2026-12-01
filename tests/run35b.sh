cd "$(dirname "$0")"
for t in maptest tradetest camptest landtest "test basic" hstest rvtest seastest joetest loosetest wytest mortaltest histtest; do
  n=$(echo $t | cut -d' ' -f1); grep -q "^$n exit 0" logs/status35.log && continue
  timeout 2400 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status35.log
done
echo ALLDONE >> logs/status35.log
