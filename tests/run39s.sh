# the second November 30 suite, one browser at a time (two at once crashed Chrome on this 8 GB box); skips tests passed in status39a/b/s
cd "$(dirname "$0")"
for t in introtest moneytest histtest hstest landtest err xttest xttest2 xttest3 forttest gdtest wintertest frtest cytest journeytest denvertest den4test beattest wintest immtest daytest doortest haystest horsetest maptest tradetest camptest "test basic" rvtest seastest joetest loosetest wytest mortaltest gfxtest; do
  n=$(echo $t | cut -d' ' -f1); grep -qh "^$n exit 0" logs/status39a.log logs/status39b.log logs/status39s.log 2>/dev/null && continue
  timeout 3600 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status39s.log
done
echo ALLDONE >> logs/status39s.log
