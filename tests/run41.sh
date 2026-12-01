# the merged build of November 30 (graphics passes 1 to 60 plus Places by view and the wheel-button click): the 35 tests one at a time,
# then choicetest in three parts; skips what already passed in logs/status41.log, so it can be restarted
cd "$(dirname "$0")"
for t in introtest gfxtest maptest loosetest moneytest histtest hstest landtest err xttest xttest2 xttest3 forttest gdtest wintertest frtest cytest journeytest denvertest den4test beattest wintest immtest daytest doortest haystest horsetest tradetest camptest "test basic" rvtest seastest joetest wytest mortaltest "choicetest rest" "choicetest A1" "choicetest A2"; do
  n=$(echo $t | cut -d' ' -f1); a=$(echo $t | cut -s -d' ' -f2); grep -q "^$n $a exit 0" logs/status41.log 2>/dev/null && continue
  timeout 3600 node $n.js $a > logs/${n}${a:+_$a}.log 2>&1; echo "$n $a exit $?" >> logs/status41.log
done
echo ALLDONE >> logs/status41.log
