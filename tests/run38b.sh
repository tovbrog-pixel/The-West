# half B of the November 30 suite (run38); status in logs/status38b.log
cd "$(dirname "$0")"
for t in introtest hstest err xttest xttest3 gdtest frtest journeytest den4test wintest daytest haystest maptest camptest rvtest joetest wytest mortaltest; do
  n=$(echo $t | cut -d' ' -f1); grep -q "^$n exit 0" logs/status38b.log 2>/dev/null && continue
  timeout 2400 node $n.js $(echo $t | cut -s -d' ' -f2) > logs/$n.log 2>&1; echo "$n exit $?" >> logs/status38b.log
done
echo ALLDONE >> logs/status38b.log
