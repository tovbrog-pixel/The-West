// Cross-reference report between core files and a region's files.
const fs=require('fs'), path=require('path'), espree=require('espree'), es=require('eslint-scope');
const SRC=path.join(__dirname,'..','src');
const region=process.argv[2].split(',');
const files=fs.readdirSync(SRC).filter(f=>/^[0-9].*\.js$/.test(f)).sort();
const isReg=f=>region.some(r=>f.startsWith(r));
const core=files.filter(f=>!isReg(f)), reg=files.filter(isReg);
function analyze(list){
  const parts=[]; let off=0; const src=list.map(f=>{ const t=fs.readFileSync(path.join(SRC,f),'utf8'); parts.push([off,f]); off+=t.length+1; return t; }).join('\n');
  const ast=espree.parse(src,{ecmaVersion:'latest',sourceType:'module',range:true,loc:true});
  const sm=es.analyze(ast,{ecmaVersion:2022,sourceType:'module'});
  const mod=sm.globalScope.childScopes[0];
  const fileAt=i=>{ let f=parts[0][1]; for(const [o,n] of parts) if(o<=i) f=n; return f; };
  return {src,ast,mod,fileAt};
}
const C=analyze(core), R=analyze(reg);
const cvars=new Map(C.mod.variables.map(v=>[v.name,v])), rvars=new Map(R.mod.variables.map(v=>[v.name,v]));
const out={coreToReg:{},regToCoreMut:{},regToCoreConst:new Set(),regWritesCore:{}};
for(const r of C.mod.through){ const n=r.identifier.name; if(rvars.has(n)){ (out.coreToReg[n]=out.coreToReg[n]||new Set()).add(C.fileAt(r.identifier.range[0])+(r.isWrite()?'(W)':'')); } }
for(const r of R.mod.through){ const n=r.identifier.name; if(!cvars.has(n)) continue; const v=cvars.get(n); const kind=v.defs[0].type+':'+(v.defs[0].parent&&v.defs[0].parent.kind||''); const written=v.references.some(x=>x.isWrite()&&!x.init)||R.mod.through.some(x=>x.identifier.name===n&&x.isWrite());
  if(r.isWrite()) (out.regWritesCore[n]=out.regWritesCore[n]||new Set()).add(R.fileAt(r.identifier.range[0]));
  if(written||/let|var/.test(kind)) (out.regToCoreMut[n]=kind); else out.regToCoreConst.add(n); }
console.log('CORE -> REGION:'); for(const [k,v] of Object.entries(out.coreToReg)) console.log(' ',k,[...v].join(' '));
console.log('REGION writes core:'); for(const [k,v] of Object.entries(out.regWritesCore)) console.log(' ',k,[...v].join(' '));
console.log('REGION -> core mutable:',Object.entries(out.regToCoreMut).map(([k,v])=>k+'['+v+']').join(' '));
console.log('REGION -> core const count:',out.regToCoreConst.size);
