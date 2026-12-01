# the second merge of December 1 (gap fixes of November 30 plus Places by view and the wheel-button click): targeted tests first
# (introtest, gfxtest, rvtest, maptest, choicetest rest), then the rest of the suite; restartable via logs/status42.log
cd "$(dirname "$0")"
for t in introtest gfxtest rvtest maptest "choicetest rest" loosetest moneytest histtest hstest landtest err xttest xttest2 xttest3 forttest gdtest wintertest frtest cytest journeytest denvertest den4test beattest wintest immtest daytest doortest haystest horsetest tradetest camptest "test basic" seastest joetest wytest mortaltest "choicetest A1" "choicetest A2"; do
  n=$(echo $t | cut -d' ' -f1); a=$(echo $t | cut -s -d' ' -f2); grep -q "^$n $a exit 0" logs/status42.log 2>/dev/null && continue
  timeout 3600 node $n.js $a > logs/${n}${a:+_$a}.log 2>&1; echo "$n $a exit $?" >> logs/status42.log
  [ "$n $a" = "choicetest rest" ] && echo TARGETED_DONE >> logs/status42.log
done
echo ALLDONE >> logs/status42.log
