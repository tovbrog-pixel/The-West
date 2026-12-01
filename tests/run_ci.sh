# Runs the tests named on the command line one after another (a name with a part, such as "choicetest A1", is one argument),
# writes each log to logs/<name>[_part].log and a status line to logs/status_ci.log, and exits 1 if any test failed.
# Used by .github/workflows/tests.yml; works the same way by hand: bash run_ci.sh introtest "choicetest rest".
cd "$(dirname "$0")"; mkdir -p logs shots; fail=0
for t in "$@"; do
  n=${t%% *}; a=""; [ "$t" != "$n" ] && a=${t#* }
  echo "== $n $a  $(date -u +%H:%M:%S)"
  timeout 3600 node $n.js $a > logs/${n}${a:+_$a}.log 2>&1; r=$?
  echo "$n $a exit $r" | tee -a logs/status_ci.log
  tail -3 logs/${n}${a:+_$a}.log; [ $r -ne 0 ] && grep -nE '^FAIL|^not ok|rror' logs/${n}${a:+_$a}.log | head -30
  [ $r -ne 0 ] && fail=1
done
exit $fail
