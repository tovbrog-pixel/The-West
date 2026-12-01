import os,subprocess,sys
# Core goes to index.html; each region in src/regions.json goes to its own .js file.
# Set OUTDIR to build somewhere else. Needs node and tools/node_modules (npm install in tools/).
here=os.path.dirname(os.path.abspath(__file__))
r=subprocess.run(['node',os.path.join(here,'tools','split.js')],env=dict(os.environ))
sys.exit(r.returncode)
