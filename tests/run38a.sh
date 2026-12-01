# half A of the November 30 suite (run38), for two at once on a two-core box; status in logs/status38a.log
cd "$(dirname "$0")"
for t in gfxtest moneytest histtest landtest xttest2 forttest wintertest cytest denvertest beattest immtest doortest horsetest tradetest "test basic" seastest loosetest; do
  n=$(echo $t | cut -d' ' -f1); grep -q "^$n exit 0" logs/status38a.log 2>/dev/null && continue
  timeout 2400 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status38a.log
done
echo ALLDONE >> logs/status38a.log
