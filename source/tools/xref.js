// list identifiers a region uses that neither core nor the region declares (they would be another region's, or a typo)
const fs=require('fs'), path=require('path'), espree=require('espree'), es=require('eslint-scope');
const SRC=path.join(__dirname,'..','src'); const REG=JSON.parse(fs.readFileSync(path.join(SRC,'regions.json')));
const files=fs.readdirSync(SRC).filter(f=>/^[0-9].*\.js$/.test(f)).sort(); const rOf=f=>Object.entries(REG).find(([r,p])=>p.some(x=>f.startsWith(x)))?.[0];
const parse=src=>{ const ast=espree.parse(src,{ecmaVersion:'latest',sourceType:'module',range:true}); return es.analyze(ast,{ecmaVersion:2022,sourceType:'module'}).globalScope; };
const coreG=parse(files.filter(f=>!rOf(f)).map(f=>fs.readFileSync(path.join(SRC,f),'utf8')).join('\n')); const coreVars=new Set(coreG.childScopes[0].variables.map(v=>v.name));
const globals=new Set(Object.getOwnPropertyNames(globalThis).concat(['window','document','performance','requestAnimationFrame','localStorage','navigator','location','Image','HTMLCanvasElement','AudioContext','alert','confirm','console','setTimeout','clearTimeout','setInterval','clearInterval','fetch','URL','Blob','innerWidth','innerHeight','devicePixelRatio','getComputedStyle','addEventListener','removeEventListener','screen','cancelAnimationFrame']));
// a region may use another region's bindings (a write is marked (w)); those are listed as "from <region>", anything else is unknown
const RV={}; for(const r of Object.keys(REG)){ const g=parse(files.filter(f=>rOf(f)===r).map(f=>fs.readFileSync(path.join(SRC,f),'utf8')).join('\n')); RV[r]={g,vars:new Set(g.childScopes[0].variables.map(v=>v.name))}; }
for(const r of Object.keys(REG)){ const g=RV[r].g; const bad=new Set(), from={}; for(const ref of g.childScopes[0].through){ const n=ref.identifier.name; if(coreVars.has(n)||globals.has(n)) continue; const q=Object.keys(RV).find(q=>q!==r&&RV[q].vars.has(n)); if(q){ (from[q]=from[q]||[]).push(n+(ref.isWrite()?'(w)':'')); } else bad.add(n); }
  const fr=Object.entries(from).map(([q,l])=>'from '+q+': '+[...new Set(l)].join(' ')).join('; '); console.log(r,':',([...bad].join(' ')||'ok')+(fr?'  ('+fr+')':'')); }
// core references to names no region and no core declare
const all=new Set(coreVars); for(const r of Object.keys(REG)){ const g=parse(files.filter(f=>rOf(f)===r).map(f=>fs.readFileSync(path.join(SRC,f),'utf8')).join('\n')); for(const v of g.childScopes[0].variables) all.add(v.name); }
const bad=new Set(); for(const ref of coreG.childScopes[0].through){ const n=ref.identifier.name; if(!all.has(n)&&!globals.has(n)) bad.add(n); } console.log('core :',[...bad].join(' ')||'ok');
