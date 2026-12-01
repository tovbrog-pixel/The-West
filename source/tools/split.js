// Build: core module (index.html) plus one classic-script file per region.
// A region's code runs inside a function that receives __C, an object with a getter
// (and a setter where needed) for every core binding the region uses. Core code reaches
// region bindings through __R_<region>. Rewrites come from scope analysis (eslint-scope).
const fs=require('fs'), path=require('path'), crypto=require('crypto'), espree=require('espree'), es=require('eslint-scope');
const ROOT=path.join(__dirname,'..'), SRC=path.join(ROOT,'src'), OUT=process.env.OUTDIR||ROOT;
const REGIONS=JSON.parse(fs.readFileSync(path.join(SRC,'regions.json'),'utf8'));
const files=fs.readdirSync(SRC).filter(f=>/^[0-9].*\.js$/.test(f)).sort();
const regionOf=f=>{ for(const [r,pre] of Object.entries(REGIONS)) if(pre.some(p=>f.startsWith(p))) return r; return null; };
const parse=src=>{ const ast=espree.parse(src,{ecmaVersion:'latest',sourceType:'module',range:true}); const sm=es.analyze(ast,{ecmaVersion:2022,sourceType:'module'}); return {ast,mod:sm.globalScope.childScopes[0]}; };
// shorthand property nodes, so a rewritten identifier keeps its key
function shorthandSet(ast){ const s=new Set(); (function walk(n){ if(!n||typeof n.type!=='string') return; if(n.type==='Property'&&n.shorthand) s.add(n.value.range[0]); for(const k in n){ if(k==='parent') continue; const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); return s; }
function applyEdits(src,edits){ edits.sort((a,b)=>b[0]-a[0]); for(const [s,e,t] of edits) src=src.slice(0,s)+t+src.slice(e); return src; }

// core source with a marker where each region's files sat
// a region runs where its LAST file sat, so everything its files read at top level (rosters, places) is already declared
let coreSrc='', regSrc={}; const lastOf={}; for(const f of files){ const r=regionOf(f); if(r) lastOf[r]=f; }
for(const f of files){ const t=fs.readFileSync(path.join(SRC,f),'utf8'); const r=regionOf(f);
  if(r){ regSrc[r]=(regSrc[r]||'')+t+'\n'; if(lastOf[r]===f) coreSrc+='/*@@REGION:'+r+'@@*/\n'; }
  else coreSrc+=t+'\n'; }
const C=parse(coreSrc); const cvars=new Map(C.mod.variables.map(v=>[v.name,v]));
const coreShort=shorthandSet(C.ast);
const coreEdits=[]; const outFiles={};
// every region parsed first, so a region may read another region's bindings (through a core getter on __C)
const RS={}; for(const [r,rsrc] of Object.entries(regSrc)){ const R=parse(rsrc); RS[r]={R,rvars:new Map(R.mod.variables.map(v=>[v.name,v])),regShort:shorthandSet(R.ast)}; }
const ownerOf=n=>Object.keys(RS).find(q=>RS[q].rvars.has(n));
const xexp={}; for(const r of Object.keys(RS)){ for(const ref of RS[r].R.mod.through){ const n=ref.identifier.name; if(cvars.has(n)) continue; const q=ownerOf(n); if(q&&q!==r){ const m=xexp[q]=xexp[q]||new Map(); m.set(n,(m.get(n)||false)||ref.isWrite()); } } }
for(const [r,rsrc] of Object.entries(regSrc)){
  const {R,rvars,regShort}=RS[r];
  const markAt=coreSrc.indexOf('/*@@REGION:'+r+'@@*/');
  const coreWritten=n=>{ const v=cvars.get(n); return v.references.some(x=>x.isWrite()&&!x.init)||R.mod.through.some(x=>x.identifier.name===n&&x.isWrite()); };
  const used=new Map(); // core name -> 'snap'|'live'|'xreg:<region>'
  const regEdits=[];
  for(const ref of R.mod.through){ const n=ref.identifier.name; if(!cvars.has(n)){ const q=ownerOf(n); if(q&&q!==r) used.set(n,'xreg:'+q); continue; } const v=cvars.get(n), d=v.defs[0];
    const kind=d.type==='Variable'?d.parent.kind:d.type; // const|let|var|FunctionName|ClassName|ImportBinding
    const declAt=d.name.range[0];
    const live=kind==='let'||kind==='var'||coreWritten(n)||(kind!=='FunctionName'&&declAt>markAt);
    if(live||used.get(n)==='live') used.set(n,'live'); else used.set(n,'snap'); }
  for(const ref of R.mod.through){ const n=ref.identifier.name; const k=used.get(n); if(k!=='live'&&!(k&&k.startsWith('xreg:'))) continue; const id=ref.identifier;
    regEdits.push([id.range[0],id.range[1],(regShort.has(id.range[0])?n+':':'')+'__C.'+n]); }
  // core references to this region's bindings, and other regions' reads of them
  const exp=new Map();
  for(const ref of C.mod.through){ const n=ref.identifier.name; if(!rvars.has(n)) continue; const id=ref.identifier; exp.set(n,(exp.get(n)||false)||ref.isWrite());
    coreEdits.push([id.range[0],id.range[1],(coreShort.has(id.range[0])?n+':':'')+'__R_'+r+'.'+n]); }
  for(const [n,w] of (xexp[r]||new Map())) exp.set(n,(exp.get(n)||false)||w);
  const cObj=[...used].map(([n,k])=>{ if(k.startsWith('xreg:')){ const q=k.slice(5), w=xexp[q].get(n); return 'get '+n+'(){return __R_'+q+'.'+n+'}'+(w?', set '+n+'(v){__R_'+q+'.'+n+'=v}':''); } const v=cvars.get(n), d=v.defs[0]; const settable=k==='live'&&d.type!=='ImportBinding'&&!(d.type==='Variable'&&d.parent.kind==='const');
    return 'get '+n+'(){return '+n+'}'+(settable?', set '+n+'(v){'+n+'=v}':''); }).join(',\n');
  const snaps=[...used].filter(([,k])=>k==='snap').map(([n])=>n);
  const rObj=[...exp].map(([n,w])=>'get '+n+'(){return '+n+'}'+(w?', set '+n+'(v){'+n+'=v}':'')).join(',');
  const body=applyEdits(rsrc,regEdits);
  const code='(window.__RG=window.__RG||{})['+JSON.stringify(r)+']=function(__C){"use strict";\n'+(snaps.length?'const {'+snaps.join(',')+'}=__C;\n':'')+body+'\nreturn {'+rObj+'};\n};\n';
  outFiles[r+'.js']=code;
  coreEdits.push([markAt,markAt+('/*@@REGION:'+r+'@@*/').length,'const __R_'+r+'=window.__RG['+JSON.stringify(r)+']({\n'+cObj+'\n});']);
  const xr=[...used].filter(([,k])=>k.startsWith('xreg:')).length;
  console.log('region',r,':',rsrc.length,'chars,',snaps.length,'snapshot,',[...used].filter(([,k])=>k==='live').length,'live,',exp.size,'exported'+(xr?', '+xr+' from other regions':''));
}
const core=applyEdits(coreSrc,coreEdits);
const sh=fs.readFileSync(path.join(SRC,'shell.html'),'utf8');
// each region file carries a hash of its contents in its name, so a browser never pairs a new core with an old region
let tags=''; for(const f of fs.readdirSync(OUT)) if(/^[a-z]+-[0-9a-f]{8}\.js$/.test(f)&&outFiles[f.replace(/-[0-9a-f]{8}\.js$/,'.js')]) fs.unlinkSync(path.join(OUT,f));
for(const [f,code] of Object.entries(outFiles)){ const h=crypto.createHash('md5').update(code).digest('hex').slice(0,8); const name=f.replace(/\.js$/,'-'+h+'.js'); fs.writeFileSync(path.join(OUT,name),code); tags+='<script src="'+name+'"></script>\n'; }
const html=sh.replace('<script type="module">',tags+'<script type="module">').replace('\n/*@@SCRIPT@@*/\n',()=>core);
fs.writeFileSync(path.join(OUT,'index.html'),html);
console.log('built',files.length,'modules; core',html.length,'bytes;',Object.entries(outFiles).map(([f,c])=>f+' '+c.length).join(', '));
