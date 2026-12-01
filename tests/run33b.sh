cd "$(dirname "$0")"
for t in camptest landtest "test basic" hstest rvtest seastest joetest loosetest maptest choicetest; do
  n=$(echo $t | cut -d' ' -f1); timeout 3000 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status33.log
done
echo ALLDONE >> logs/status33.log
