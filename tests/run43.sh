# the build with src/33zu_perf.js (December 1): perftest first, then the 35 tests one at a time, then choicetest in three parts;
# skips what already passed in logs/status43.log, so it can be restarted
cd "$(dirname "$0")"
for t in perftest introtest gfxtest rvtest maptest loosetest moneytest histtest hstest landtest err xttest xttest2 xttest3 forttest gdtest wintertest frtest cytest journeytest denvertest den4test beattest wintest immtest daytest doortest haystest horsetest tradetest camptest "test basic" seastest joetest wytest mortaltest "choicetest rest" "choicetest A1" "choicetest A2"; do
  n=$(echo $t | cut -d' ' -f1); a=$(echo $t | cut -s -d' ' -f2); grep -q "^$n $a exit 0" logs/status43.log 2>/dev/null && continue
  timeout 3600 node $n.js $a > logs/${n}${a:+_$a}.log 2>&1; echo "$n $a exit $?" >> logs/status43.log
done
echo ALLDONE >> logs/status43.log
