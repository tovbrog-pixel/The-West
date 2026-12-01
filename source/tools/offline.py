#!/usr/bin/env python3
"""Make the offline copy: one folder that runs from disk with no internet.

Browsers refuse ES module imports from file://, so three.js is bundled into the game's own inline module with esbuild,
and the import map is dropped. The region files stay as they are (classic scripts load fine from disk).

Usage:  python3 tools/offline.py BUILD_DIR OUT_DIR
  BUILD_DIR holds index.html and the region .js files from build.py
  OUT_DIR gets index.html plus the region files
Needs, in a scratch folder this script makes (tools/.offline): npm i three@0.160.0 esbuild
"""
import os, re, sys, shutil, subprocess
src, out = sys.argv[1], sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__)); work = os.path.join(here, '.offline'); os.makedirs(work, exist_ok=True)
if not os.path.exists(os.path.join(work, 'node_modules', 'esbuild')):
    open(os.path.join(work, 'package.json'), 'w').write('{"name": "bluestem-offline", "private": true}\n')  # npm init refuses a folder named .offline
    subprocess.run(['npm', 'i', 'three@0.160.0', 'esbuild'], cwd=work, check=True)
html = open(os.path.join(src, 'index.html'), encoding='utf-8').read()
html = re.sub(r'<script type="importmap">.*?</script>\s*', '', html, flags=re.S)
m = re.search(r'<script type="module">(.*?)</script>', html, flags=re.S)
if not m: sys.exit('no inline module found')
open(os.path.join(work, 'core.mjs'), 'w', encoding='utf-8').write(m.group(1))
subprocess.run([os.path.join(work, 'node_modules', '.bin', 'esbuild'), 'core.mjs', '--bundle', '--format=esm',
                '--alias:three/addons=three/examples/jsm', '--outfile=core.bundle.mjs', '--log-level=error'], cwd=work, check=True)
bundle = open(os.path.join(work, 'core.bundle.mjs'), encoding='utf-8').read().replace('</script', '<\\/script')
html = html[:m.start()] + '<script type="module">' + bundle + '</script>' + html[m.end():]
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(html)
refs = re.findall(r'<script src="([^"]+\.js)"', html)
for r in refs: shutil.copy(os.path.join(src, r), os.path.join(out, r))
print('offline copy:', out, 'index.html', len(html), 'bytes, region files', len(refs))
