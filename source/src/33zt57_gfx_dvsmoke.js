/* ---- Pass 57, Denver's chimneys: brick chimneys rise on the city's enterable buildings, and over every built frontage
   the stoves smoke at breakfast, dinner and supper and all day in the cold months. Denver burned pine from the
   foothills and, from 1871, coal from the Boulder field brought by the new railroad (History of the City of Denver),
   so the smoke runs greyer after 1871. Pass 17 left Denver out because the city slides with the depot; these ride
   with it. ---- */
const G57={pool:null,src:[],done:false};
function g57Build(){ G57.pool=g14Pool(900,0x7e7a74,10,8,0.24); }
function g57Make(){ G57.done=true; const r=mulberry32(5757), JZ0=typeof JZ!=='undefined'?JZ:-14000, L=[];
  for(const k of Object.keys(DV.st)){ const c=DV.st[k]; for(const bk of Object.keys(DV.blk)){ const [z0,z1]=DV.blk[bk]; for(let z=z0+4;z<z1-3;z+=DVLOT*1.5){ for(const s of [-1,1]){ let taken=true; try{ taken=dvTaken(k,s<0?'w':'e',z); }catch(e){} if(!taken||r()<0.35) continue; G57.src.push([c+s*(DV.hw+9+r()*4),7+r()*6,JZ0+z,r()]); } } } }
  for(const b of BUILDINGS){ if(b.town!=='denver'||!b.M||!b.w) continue; const h=(b.h||4.2)+(b.upper?b.upper.U||3:0); const p=new THREE.Vector3(b.w*0.25,h+0.6,(b.d||8)*0.3).applyMatrix4(b.M); GV.add(L,'box',0x8a4a3a,p.x,p.y,p.z,0.7,1.6,0.7); GV.add(L,'box',0x5a3a2e,p.x,p.y+0.85,p.z,0.85,0.12,0.85); G57.src.push([p.x,p.y+1,p.z,-1]); }
  const m=GV.mesh(L); if(m){ m.userData.noAO=true; DV.root.add(m); } }
function g57Tick(dt){ const P=G57.pool; g14Step(P,dt,0.25); if(typeof DV==='undefined'||!DV.root||GFX.place!=='denver') return; if(!G57.done&&DV.root.children.length) g57Make();
  const h=curHour(), cold=gfxCold?gfxCold():0; const meal=(h>5.5&&h<7.5)||(h>11&&h<12.8)||(h>17&&h<19)?1:0.22; const k=Math.max(meal,cold); const y=curDate().getFullYear(); P.p.material.uniforms.uC.value.setHex(y>=1871?0x6e6a66:0x8a8680);
  const v=new THREE.Vector3(), M=DV.root.matrixWorld; for(const s of G57.src){ if(s[3]>k) continue; if(Math.random()<dt*1.3){ v.set(s[0],s[1],s[2]).applyMatrix4(M); g14Emit(P,v.x,v.y,v.z,0.2,1.0,0.2,1.5,1); } } }
gfxPass('dvsmoke','Brick chimneys and stove smoke over Denver, greyer with Boulder coal from 1871',g57Build,g57Tick,1);
GFXX.dvsmoke=G57;
