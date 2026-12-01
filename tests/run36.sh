# the regression suite of November 8: run35's 31 tests plus moneytest; skips tests already passed in logs/status36.log, so it can be restarted
cd "$(dirname "$0")"
for t in moneytest histtest hstest landtest err xttest xttest2 xttest3 forttest gdtest wintertest frtest cytest journeytest denvertest den4test beattest wintest immtest daytest doortest haystest horsetest maptest tradetest camptest "test basic" rvtest seastest joetest loosetest wytest mortaltest; do
  n=$(echo $t | cut -d' ' -f1); grep -q "^$n exit 0" logs/status36.log 2>/dev/null && continue
  timeout 2400 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status36.log
done
echo ALLDONE >> logs/status36.log
