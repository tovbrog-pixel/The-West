cd "$(dirname "$0")"
rm -f logs/status35.log
for t in err xttest xttest2 xttest3 forttest gdtest wintertest frtest cytest journeytest denvertest den4test beattest wintest immtest daytest doortest haystest horsetest maptest tradetest camptest landtest "test basic" hstest rvtest seastest joetest loosetest wytest mortaltest histtest; do
  n=$(echo $t | cut -d' ' -f1); timeout 2400 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status35.log
done
echo ALLDONE >> logs/status35.log
