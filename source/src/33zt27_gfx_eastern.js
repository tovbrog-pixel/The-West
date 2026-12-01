/* ---- Pass 27, Abilene and Kansas City: while the Texas trade holds Abilene (the drive seasons of 1870 and 1871; the
   trade leaves for Newton and Ellsworth in 1872, 33tg_history), the dust of the herds held on the grass round town
   hangs over the horizon on dry days. In Kansas City's West Bottoms, Plankington & Armour's packing house steams and
   smokes, hardest in the winter pork-packing season (November to March), and the Bottoms' chimneys burn soft coal,
   so their smoke runs darker than prairie wood smoke. ---- */
const G27={dust:[],pack:null,steam:null,coal:null,kcStacks:[]};
function g27Build(){ const tex=ctex(256,128,(g,w,h)=>{ g.clearRect(0,0,w,h); const r=mulberry32(27); for(let i=0;i<60;i++){ const x=w*0.1+r()*w*0.8, y=h*0.35+r()*h*0.5, rr=14+r()*34; const gr=g.createRadialGradient(x,y,0,x,y,rr); gr.addColorStop(0,'rgba(200,170,120,0.32)'); gr.addColorStop(1,'rgba(200,170,120,0)'); g.fillStyle=gr; g.fillRect(0,0,w,h); } });
  if(XT.abilene&&XT.abilene.root){ for(let i=0;i<3;i++){ const m=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:0,fog:true})); const a=PI*0.15+i*0.7, r=380+i*60; m.position.set(Math.cos(a)*r,24,AZ+Math.sin(a)*r); m.scale.set(140+i*30,46,1); m.userData.ph=i*2; XT.abilene.root.add(m); G27.dust.push(m); } }
  G27.steam=g14Pool(300,0xf0f2f4,3.5,5,0.4); G27.coal=g14Pool(600,0x4a4644,8,7,0.28);
  const pa=BUILDINGS.find(b=>/Plankington/.test(b.name||'')); if(pa&&pa.M){ const h=(pa.frontH||pa.h||6); G27.pack=[new THREE.Vector3(-pa.w*0.25,h+3,pa.d*0.6).applyMatrix4(pa.M),new THREE.Vector3(pa.w*0.2,h+1.5,pa.d*0.4).applyMatrix4(pa.M)]; }
  for(const b of BUILDINGS){ if(b.town!=='kc'||!b.M||G27.kcStacks.length>10||/Plankington/.test(b.name||'')) continue; if(((b.x*7+b.d*3)|0)%3) continue; G27.kcStacks.push(new THREE.Vector3((b.w||6)*0.2,(b.h||4.5)+1.2,(b.d||10)*0.7).applyMatrix4(b.M)); } }
function g27Tick(dt){ const w=GFX.place, y=curDate().getFullYear(), md=seasMD(); const dry=(typeof WEATHER==='undefined'||WEATHER.k<0.1)&&G12.wet<0.3;
  const herds=w==='abilene'&&y<=1871&&md>=601&&md<=1020&&dry; for(const m of G27.dust){ const want=herds?0.55*(1-nightF*0.8):0; m.material.opacity+=(want-m.material.opacity)*Math.min(1,dt*0.3); m.visible=m.material.opacity>0.01; m.userData.ph+=dt*0.05; m.scale.x=150+Math.sin(m.userData.ph)*20; m.material.rotation=Math.sin(m.userData.ph*0.7)*0.03; }
  if(w==='kc'){ G27.acc=(G27.acc||0)+dt; if(G27.acc>0.15){ G27.acc=0; const pork=md>=1101||md<=331; const h=curHour(); const work=h>5&&h<19;
      if(G27.pack&&work){ const [a,b]=G27.pack; g14Emit(G27.coal,a.x,a.y,a.z,GW.x*GW.speed*0.4,1.2,GW.z*GW.speed*0.4,1.1,pork?3:1); g14Emit(G27.steam,b.x,b.y,b.z,0,1.5,0,0.8,pork?3:1); }
      for(const s of G27.kcStacks) if(Math.random()<((h>5&&h<9)||(h>16&&h<20)||md>=1015||md<=331?0.5:0.15)) g14Emit(G27.coal,s.x,s.y,s.z,GW.x*GW.speed*0.4,0.8,GW.z*GW.speed*0.4,0.6,1); } }
  g14Step(G27.coal,dt,0.25); g14Step(G27.steam,dt,1.0); }
gfxPass('eastern','Herd dust over Abilene, packing-house steam and coal smoke in Kansas City',g27Build,g27Tick,1);
GFXX.eastern=G27;
