# Build the game into this tests folder (tests load ./index.html)
cd "$(dirname "$0")"; rm -f denver-*.js cheyenne-*.js gold-*.js abilene-*.js kc-*.js golden-*.js river-*.js
node ../source/tools/xref.js | grep -v ": ok"; OUTDIR="$PWD" node ../source/tools/split.js | tail -1
