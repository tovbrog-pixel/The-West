# Main Street, Bluestem, Kansas 1870

A walkable 3D frontier game for the PC browser, by Tov Binyamin Brog. You start on Main Street in Bluestem, a Kansas Pacific cattle town, on Thursday, September 8, 1870, with $12.50. From there the map runs west to Hays City, Denver, Golden, Central City, Cheyenne and Fort Laramie, and east to Abilene, Kansas City and down the Missouri River to St. Louis.

Live version: https://claude.ai/artifact/MMiSjsf5DE7ZmL4KbaP7g1 (artifact slug a4db3071-c8e4-4ccf-8c0f-89da3451a06e)

## What is in this package

| Folder | What it holds |
|---|---|
| `source/src/` | The game, 170 JavaScript modules plus `shell.html` (the page around the game) and `regions.json` |
| `source/tools/` | The build: `split.js` (bundler), `xref.js` (cross-reference check), `analyze.js` |
| `source/build.py` | Runs the build |
| `tests/` | Playwright test scripts, the build-for-tests script and the suite runner |
| `build/` | The current build: `index.html` plus 11 region files, exactly as published |
| `offline/Bluestem1870/` | A copy that runs from disk with no internet: double-click `index.html` |
| `docs/` | `HANDOFF.md` (where work stands), `FEATURES.md` (what the game does), `PROJECT_INSTRUCTIONS.md` (the rules to paste into the new project) |

## Running it

- **Online:** open the artifact link above.
- **Offline:** unzip, keep the 11 files in `offline/Bluestem1870/` together, double-click `index.html` in Chrome or Edge. Saves live in that browser for that folder. The two Google fonts fall back to Georgia.
- **Controls:** W A S D to walk, drag to look, E to talk or use, J journal, M map (click the map's zoom button to step out to the whole West; mouse wheel zooms the West sheet), T clock speed, H and G for your horse. An Xbox controller works (left stick walk, right stick look, A use, B back, X walk or run, Y map, RB clock; on the West sheet the right stick zooms, the left stick pans and pressing the right stick resets; the D-pad walks the go-anywhere panel).
- **Testing cheat:** Shift + ` (the ~ key) opens a list of every place in the game, grouped by territory and town, with a search box. Click one to go there.
- **Graphics passes:** `localStorage.bluestem_gfxoff = "sky,trees"` switches passes off by id; `window.__town.dbg.gfx.passes()` lists them.

## Building

Needs Node 18 or later and Python 3.

```
cd source/tools && npm install          # espree and eslint-scope, once
cd .. && python3 build.py               # writes index.html and the region files next to build.py
```

Set `OUTDIR=/some/folder` to build elsewhere. The build:

1. Concatenates every `src/NN_*.js` file in name order.
2. Files whose names start with a prefix listed in `src/regions.json` go to their own region file (`denver-<hash>.js` and so on). Everything else is the core, inlined into `index.html` as one ES module.
3. A region's code runs inside a function, at the point where the region's last file sat, that receives `__C`, an object with getters (and setters where assigned) for every core binding the region uses and for any other region's bindings it uses. Core code reaches region bindings through `__R_<region>`. `split.js` works this out by scope analysis, so you write ordinary code and the bundler rewires the references.
4. `three.js` 0.160.0 loads from cdn.jsdelivr.net through an import map, plus the addons EffectComposer, GTAOPass, OutputPass, RenderPass, ShaderPass and BufferGeometryUtils.

Region files: hays (09c, 14b, 22b, 22c), fort (26_, 28_, 29_, 32_), range (33l, 33o, 33q, 33r), denver (33v to 33y, 33xa), cheyenne (33za to 33ze), gold (33zf to 33zh), abilene (33zi to 33zk), kc (33zl, 33zm), golden (33zn, 33zo), river (33zp to 33zr), gfx (33zt: the sixty graphics passes of November 30, 2026, with their two helper modules).

### Building the offline copy

ES module imports are blocked from `file://`, so the offline copy bundles three.js into the inline module with esbuild:

```
# pull the inline <script type="module"> out of index.html into core.mjs, then:
npm i three@0.160.0 esbuild
npx esbuild core.mjs --bundle --format=esm --alias:three/addons=three/examples/jsm --outfile=core.bundle.mjs
# put it back inline (escape any "</script" inside it), drop the import map, keep the region <script src> tags
```

## Code conventions

- One frame of reference per place. Bluestem sits at the origin; Hays City at z = +3000 (HOZ); the journey frame at z = -14000 (JZ, Denver); Cheyenne -20000; the freight road -26000 and Fort Laramie -30000; Central City -36000; Abilene, Kansas City and Golden each have their own Z below -42000; the riding road -56000; the river -60000. `JOURNEY.at` says which place is live (null means Kansas).
- Wrap, do not edit, when adding behaviour across modules: `const _f=f; f=function(...a){ ... _f(...a) ... }`. Most systems hook in this way.
- Every NPC is a `PEOPLE` entry with a look, a voice, `who` and `news` lines and a schedule `s:[[hour,place,spot,anim,text],...]`. The runtime in `15_npc_runtime.js` walks them between spots on the nav grid in `15b_nav.js`.
- Choices the player can make go through talk buttons (`btn(label,fn)`), `USABLES` (place-bound actions with `cond` and `fn`) or `choicePanel`.
- Save and load: each system has a `xxxSave`/`xxxLoad` pair gathered in `33k_world.js`.
- Debug handle for tests: `window.__town.dbg` (see `34_boot.js`).

## Testing

```
cd tests && npm i playwright three@0.160.0 && npx playwright install chromium
bash build.sh            # builds into this folder
bash run38.sh            # the whole suite; results in logs/status38.log (run39a.sh and run39b.sh are its two halves, as run for passes 31 to 60)
# or on a two-core box, both halves at once: bash run38a.sh & bash run38b.sh (logs/status38a.log, status38b.log)
# gfxtest.js checks the graphics passes at Ultra (GFXTEST_LEVEL=full or epic; GFXTEST_PART=checks skips the 211-place tour)
```

Each test boots the game headless (SwiftShader WebGL), drives it through `window.__town.dbg` and prints a log. Exit code 0 means pass. In a cloud workspace a full run takes over an hour; individual tests take 2 to 10 minutes.

## Tests on GitHub

Every push to `main` that touches `source/` or `tests/` runs the 37 tests on GitHub Actions (choicetest runs whole there, in six minutes) (`.github/workflows/tests.yml`): 10 parallel jobs, each building the game and running its share with `tests/run_ci.sh`; logs and screenshots are attached to the run. The same script runs a list by hand: `cd tests && bash run_ci.sh introtest "choicetest rest"`.
