cd "$(dirname "$0")"
for t in err wintertest wintest seastest loosetest wytest mortaltest; do timeout 2400 node $t.js > logs/$t.log 2>&1; echo "$t rerun exit $?" >> logs/status34.log; done
timeout 3300 node choicetest.js > logs/choicetest.log 2>&1; echo "choicetest alone exit $?" >> logs/status34.log; echo ALLDONE2 >> logs/status34.log
