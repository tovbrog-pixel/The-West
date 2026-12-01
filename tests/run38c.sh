# reruns after the range road fix, one browser at a time; status in logs/status38c.log
cd "$(dirname "$0")"
for t in gfxtest introtest loosetest rvtest joetest; do
  grep -q "^$t exit 0" logs/status38c.log 2>/dev/null && continue
  timeout 3600 node $t.js > logs/$t.log 2>&1; echo "$t exit $?" >> logs/status38c.log
done
echo ALLDONE >> logs/status38c.log
