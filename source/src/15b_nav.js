/* =================== walking routes: grid pathfinding around buildings, fences and the creek =================== */
const NAVB={cs:1,x0:-340,z0:-420,W:600,H:700,g:null,cache:new Map()}; const NAVH={cs:1,x0:-340,z0:2760,W:600,H:480,g:null,cache:new Map(),hays:1}; const NAVD={cs:1,x0:-140,z0:-14800,W:700,H:890,g:null,cache:new Map(),den:1}; const NAVC={cs:1,x0:-130,z0:-21000,W:480,H:1200,g:null,cache:new Map(),den:1}; const NAVF={cs:1,x0:-70,z0:-26040,W:140,H:320,g:null,cache:new Map(),den:1}; const NAVL={cs:1,x0:-120,z0:-30110,W:240,H:300,g:null,cache:new Map(),den:1}; const NAVG={cs:1,x0:-200,z0:-36600,W:400,H:900,g:null,cache:new Map(),den:1}; let NAV=NAVB;
function navPick(z){ return z>1500?NAVH:z<-42000?(xtNav(z)||NAVG):z<-34000?NAVG:z<-28000?NAVL:z<-24000?NAVF:z<-18000?NAVC:z<-5000?NAVD:NAVB; }
function navBuild(){ const N=NAV, g=new Uint8Array(N.W*N.H); N.g=g;
  const mark=(x0,z0,x1,z1)=>{ const i0=Math.max(0,Math.floor((x0-N.x0)/N.cs)), i1=Math.min(N.W-1,Math.floor((x1-N.x0)/N.cs)), j0=Math.max(0,Math.floor((z0-N.z0)/N.cs)), j1=Math.min(N.H-1,Math.floor((z1-N.z0)/N.cs)); for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++) g[j*N.W+i]=1; };
  for(const c of COLS) if(!(c.y0>1.5)) mark(c.x0-0.45,c.z0-0.45,c.x1+0.45,c.z1+0.45);
  for(const b of BUILDINGS){ const a=b.aabb; if(a) mark(a.x0-0.3,a.z0-0.3,a.x1+0.3,a.z1+0.3); }
  // Bluestem Creek: wade it only at the ford on the fort road
  if(!N.hays&&!N.den) mark(-340,CREEK.z0-0.4,-151,CREEK.z1+0.4); if(!N.hays&&!N.den) mark(-139,CREEK.z0-0.4,260,CREEK.z1+0.4);
}
function navFree(x,z){ const N=NAV; const i=Math.floor((x-N.x0)/N.cs), j=Math.floor((z-N.z0)/N.cs); if(i<0||j<0||i>=N.W||j>=N.H) return false; return !N.g[j*N.W+i]; }
function inBuilding(x,z){ for(const b of BUILDINGS){ const a=b.aabb; if(a&&x>a.x0&&x<a.x1&&z>a.z0&&z<a.z1) return true; } return false; }
function navClear(a,b,skip=1.0){ const L=Math.hypot(b.x-a.x,b.z-a.z); if(L<2*skip) return true; const n=Math.ceil(L/0.4); for(let k=0;k<=n;k++){ const d=k/n*L; if(d<skip||d>L-skip) continue; const t=k/n; if(!navFree(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)) return false; } return true; }
function navSnap(x,z){ const N=NAV; const ci=Math.floor((x-N.x0)/N.cs), cj=Math.floor((z-N.z0)/N.cs); for(let r=0;r<8;r++){ let best=-1,bd=1e9; for(let j=cj-r;j<=cj+r;j++) for(let i=ci-r;i<=ci+r;i++){ if(Math.max(Math.abs(i-ci),Math.abs(j-cj))!==r) continue; if(i<0||j<0||i>=N.W||j>=N.H||N.g[j*N.W+i]) continue; const d=(i-ci)**2+(j-cj)**2; if(d<bd){ bd=d; best=j*N.W+i; } } if(best>=0) return best; } return -1; }
function navAstar(s,t){ const N=NAV, W=N.W, n=W*N.H; const G=new Float32Array(n).fill(1e9), P=new Int32Array(n).fill(-1), shut=new Uint8Array(n); const ti=t%W, tj=(t/W)|0;
  const heap=[], hf=[]; const push=(id,f)=>{ heap.push(id); hf.push(f); let i=heap.length-1; while(i>0){ const p=(i-1)>>1; if(hf[p]<=hf[i]) break; [heap[p],heap[i]]=[heap[i],heap[p]]; [hf[p],hf[i]]=[hf[i],hf[p]]; i=p; } };
  const pop=()=>{ const top=heap[0]; const lid=heap.pop(), lf=hf.pop(); if(heap.length){ heap[0]=lid; hf[0]=lf; let i=0; for(;;){ const l=2*i+1, r=l+1; let m=i; if(l<heap.length&&hf[l]<hf[m]) m=l; if(r<heap.length&&hf[r]<hf[m]) m=r; if(m===i) break; [heap[m],heap[i]]=[heap[i],heap[m]]; [hf[m],hf[i]]=[hf[i],hf[m]]; i=m; } } return top; };
  const hh=(i,j)=>{ const dx=Math.abs(i-ti), dz=Math.abs(j-tj); return Math.max(dx,dz)+0.414*Math.min(dx,dz); };
  G[s]=0; push(s,hh(s%W,(s/W)|0)); let it=0;
  while(heap.length && it++<400000){ const c=pop(); if(shut[c]) continue; if(c===t) break; shut[c]=1; const ci=c%W, cj=(c/W)|0;
    for(let dj=-1;dj<=1;dj++) for(let di=-1;di<=1;di++){ if(!di&&!dj) continue; const i=ci+di, j=cj+dj; if(i<0||j<0||i>=W||j>=N.H) continue; const id=j*W+i; if(N.g[id]||shut[id]) continue; if(di&&dj&&(N.g[cj*W+i]||N.g[j*W+ci])) continue; const ng=G[c]+(di&&dj?1.414:1); if(ng<G[id]){ G[id]=ng; P[id]=c; push(id,ng+hh(i,j)); } } }
  if(P[t]<0&&s!==t) return null; const out=[]; for(let c=t;c>=0;c=P[c]) out.push(c); return out.reverse(); }
// intermediate points to walk from a to b outdoors (b itself not included); empty when the straight line is clear
function navLeg(a,b){ const NP=navPick(a.z); if(NP!==navPick(b.z)) return []; NAV=NP; if(!NAV.g) navBuild(); if(Math.hypot(b.x-a.x,b.z-a.z)<2.5) return []; if(inBuilding(a.x,a.z)||inBuilding(b.x,b.z)) return []; if(navClear(a,b)) return [];
  const key=a.x.toFixed(1)+','+a.z.toFixed(1)+'>'+b.x.toFixed(1)+','+b.z.toFixed(1); if(NAV.cache.has(key)) return NAV.cache.get(key);
  const s=navSnap(a.x,a.z), t=navSnap(b.x,b.z); let res=[]; const cells=(s>=0&&t>=0)?navAstar(s,t):null;
  if(cells){ const N=NAV; const pts=cells.map(c=>new V3(N.x0+(c%N.W+0.5)*N.cs,0,N.z0+(((c/N.W)|0)+0.5)*N.cs)); const all=[new V3(a.x,0,a.z),...pts,new V3(b.x,0,b.z)];
    // pull the string tight so they walk straight lines between corners
    let i=0; while(i<all.length-1){ let j=all.length-1; while(j>i+1 && !navClear(all[i],all[j],i===0||j===all.length-1?1.0:0)) j--; if(j<all.length-1) res.push(all[j]); i=j; } }
  if(NAV.cache.size>3000) NAV.cache.clear(); NAV.cache.set(key,res); return res; }
