/* =================== places & buildings =================== */
const TO={livery:'the livery',smithy:'the smithy',hotel:'the hotel',bullshead:"the Bull's Head",bank:'the bank',merc:"Greenbaum's store",chronicle:'the Chronicle office',barber:"Duval's shop",church:'the church',marshal:"the marshal's office",landoff:'the land agency',longhorn:'the Longhorn',chophouse:"Flynn's",drug:'the drug store',saddlery:"Kessler's shop",millinery:"Miss Bishop's shop",school:'the schoolhouse',depot:'the depot',gunsmith:"Holloway's shop",photo:'the photograph gallery',undertaker:"Moss's shop"};
const PLACES = {}; const BUILDINGS=[]; const SWINGDOORS=[];
const F = 0.4; // interior floor height
const SIGNS = {
  livery:["BECK'S LIVERY & FEED","Horses Boarded by the Day or Week","#7a2a1e","#f3e7cc"],
  smithy:["O. LINDQVIST","Blacksmith & Wagon Work","#2b2b2b","#e8d6a0"],
  hotel:["DROVERS' REST HOTEL","Board $2 per Day. Meals 50 Cents","#f3eee2","#2f4a2a"],
  bullshead:["BULL'S HEAD SALOON","Wines, Liquors & Cigars","#2f2418","#e9c46a"],
  bank:["CATTLEMEN'S BANK","Exchange on Chicago & St. Louis","#1f2f2a","#e6d39a"],
  merc:["J. GREENBAUM & CO.","General Merchandise. Outfitting for the Trail","#2f4a32","#f3e7cc"],
  chronicle:["THE BLUESTEM CHRONICLE","Job Printing Done","#e9e2cf","#2b2b2b"],
  barber:["A. DUVAL","Shaving, Hair Cutting & Hot Baths","#f2ede2","#8a2a22"],
  church:["FIRST UNION CHURCH","All Welcome","#f2ede2","#2b2b2b"],
  marshal:["CITY MARSHAL","Jail","#3a3a3a","#efe6cc"],
  landoff:["KANSAS PACIFIC LAND AGENCY","Railroad Lands $2 to $6 per Acre","#efe6d2","#3a2a1a"],
  longhorn:["LONGHORN DANCE HALL","Music Every Night","#8a2a1e","#f6e6b0"],
  chophouse:["FLYNN'S CHOP HOUSE","Meals at All Hours","#efe9dc","#3e5a32"],
  drug:["CITY DRUG STORE","E. Coombs, Druggist. Prescriptions Compounded","#f0ece2","#2a3a5a"],
  saddlery:["G. KESSLER","Saddles, Harness & Collars","#3a2414","#e6c27a"],
  millinery:["MISS C. BISHOP","Millinery & Dressmaking","#f2e8ea","#6a2a4a"],
  school:["DISTRICT SCHOOL No. 1","","#f2ede2","#2b2b2b"],
  depot:["BLUESTEM","Kansas Pacific Railway","#efe1b8","#3a2814"],
  gunsmith:["E. HOLLOWAY, GUNSMITH","Guns, Ammunition & Repairs","#3a2a1a","#e9d29a"],
  photo:["PHOTOGRAPHIC GALLERY","S. Weatherby. Cartes de Visite & Tintypes","#2a2a3a","#efe6cc"],
  undertaker:["J. MOSS","Cabinet Maker & Undertaker","#1e1e1e","#e8e2d0"]
};
function building(b){
  upperPrep(b);
  const rot = b.side==='F'?b.rot : b.side==='N'?0 : b.side==='S'?PI : -PI/2;
  const org = b.side==='N'?[b.x,0,15+(b.oz||0)] : b.side==='S'?[b.x,0,-15+(b.oz||0)] : [b.x,0,b.z||0];
  FR = new THREE.Matrix4().makeRotationY(rot).setPosition(org[0],org[1],org[2]);
  b.rot=rot; b.M=FR.clone();
  const w=b.w, d=b.d, h=b.h||4.2, t=0.15, pitch=b.pitch||(b.gable?0.5:0.24);
  const rise=(b.ridgeX?d/2:w/2)*Math.tan(pitch); const ridge=h+rise;
  const frontH = (b.gable||b.ridgeX)? h : Math.max(b.frontH||0, ridge+0.5);
  const fm=b.front||b.wall, wm=b.wall, trim=b.trim||M.trim;
  const dx=b.door?.x||0, dw=b.door?.w||1.3, dh=b.door?.h||2.4;
  // floor
  box(w,F,d,0,0,d/2,b.floor||M.floor); floorRect(-w/2,0,w/2,d,F);
  // front wall
  const fops=[{a0:dx-dw/2,a1:dx+dw/2,y0:F,y1:F+dh,door:true}];
  (b.win||[]).forEach(o=>fops.push({a0:o[0],a1:o[1],y0:o[2]??1.0,y1:o[3]??2.6}));
  (b.win2||[]).forEach(o=>fops.push({a0:o[0],a1:o[1],y0:o[2],y1:o[3]})); if(b.upDoor){ const [ux,uw,uy0,uy1]=b.upDoor; fops.push({a0:ux-uw/2,a1:ux+uw/2,y0:uy0,y1:uy1,door:true}); } if(b.balcony) b.balcony.doors.forEach(x=>fops.push({a0:x-0.45,a1:x+0.45,y0:b.balcony.y,y1:b.balcony.y+2.2,door:true}));
  wall('x',-w/2,w/2,t/2,t,0,frontH,fops,fm);
  (b.win||[]).forEach(o=>windowFrame('x',o[0],o[1],t/2,o[2]??1.0,o[3]??2.6,trim,o[4]||2,o[5]||2));
  (b.win2||[]).forEach(o=>{ windowFrame('x',o[0],o[1],t/2,o[2],o[3],trim,2,2); });
  if(b.balcony){ const gy=b.balcony.y, dep=1.6, wd=b.balcony.wood||M.weather2, tr=trim;
    for(const x of b.balcony.doors){ boxC(1.1,0.12,0.24,x,gy+2.26,t/2,tr); boxC(0.09,2.2,0.22,x-0.495,gy+1.1,t/2,tr); boxC(0.09,2.2,0.22,x+0.495,gy+1.1,t/2,tr); box(0.05,2.16,0.86,x-0.43,gy,t+0.45,b.doorMat||M.dark); box(0.056,0.9,0.6,x-0.43,gy+1.1,t+0.45,M.glass); }
    box(w+0.2,0.16,dep,0,gy-0.16,-dep/2,M.floorDk); boxC(w+0.25,0.28,0.08,0,gy-0.3,-dep+0.02,tr); FLOORUP=true; floorRect(-w/2-0.1,-dep,w/2+0.1,0.22,gy); FLOORUP=false;
    const px=[-w/2+0.15,-w/6,w/6,w/2-0.15]; px.forEach(x=>{ box(0.16,gy-0.3-0.16,0.16,x,0.3,-dep+0.12,wd); boxC(0.08,0.6,0.08,x,gy-0.5,-dep/2+0.2,wd,-0.9,0,0); col(x-0.09,-dep+0.03,x+0.09,-dep+0.21); box(0.12,1.15,0.12,x,gy,-dep+0.12,wd); });
    box(w+0.2,0.08,0.1,0,gy+0.95,-dep+0.12,wd); box(w+0.2,0.06,0.08,0,gy+0.1,-dep+0.12,wd); for(let x=-w/2;x<w/2;x+=0.2) box(0.04,0.85,0.04,x,gy+0.1,-dep+0.12,wd);
    for(const sx of [-1,1]){ box(0.1,0.08,dep,sx*(w/2+0.05),gy+0.95,-dep/2,wd); for(let z=-dep+0.3;z<0;z+=0.2) box(0.04,0.85,0.04,sx*(w/2+0.05),gy+0.1,z,wd); }
    COLY=[gy-0.3,gy+3]; col(-w/2-0.1,-dep+0.06,w/2+0.1,-dep+0.18); col(-w/2-0.2,-dep,-w/2,0); col(w/2,-dep,w/2+0.2,0); COLY=null; }
  if(b.upDoor){ const [ux,uw,uy0,uy1]=b.upDoor; boxC(uw+0.2,0.12,0.24,ux,uy1+0.06,t/2,trim); boxC(0.09,uy1-uy0,0.22,ux-uw/2-0.045,(uy0+uy1)/2,t/2,trim); boxC(0.09,uy1-uy0,0.22,ux+uw/2+0.045,(uy0+uy1)/2,t/2,trim); }
  // door frame
  boxC(dw+0.2,0.12,0.24,dx,F+dh+0.06,t/2,trim); boxC(0.09,dh,0.22,dx-dw/2-0.045,F+dh/2,t/2,trim); boxC(0.09,dh,0.22,dx+dw/2+0.045,F+dh/2,t/2,trim);
  boxC(dw+0.3,0.05,0.5,dx,F-0.025,-0.05,M.floorDk);
  if(!b.noLeaf && !b.batwing && !b.bigDoor){ push(dx-dw/2+0.04,t+dw/2-0.02); box(0.05,dh-0.04,dw-0.04,0,F,0,b.doorMat||M.dark); box(0.06,0.04,0.04,0.03,F+1.05,dw/2-0.15,M.brass); if(b.doorGlass){ boxC(0.055,0.7,dw-0.4,0,F+1.7,0,M.glass); } pop(); }
  // pilasters & cornice
  if(!b.gable && !b.ridgeX){ boxC(0.22,frontH,0.24,-w/2+0.11,frontH/2,0.04,trim); boxC(0.22,frontH,0.24,w/2-0.11,frontH/2,0.04,trim);
    boxC(w+0.4,0.28,0.5,0,frontH-0.1,-0.05,trim); boxC(w+0.2,0.12,0.36,0,frontH-0.32,-0.02,trim);
    for(let i=0;i<=Math.round(w/1.4);i++) boxC(0.12,0.22,0.22,-w/2+0.2+(w-0.4)*i/Math.round(w/1.4),frontH-0.5,-0.08,trim);
    boxC(w-0.2,0.08,0.2,0,h+0.15,0,trim);
  }
  // side walls
  const sideOps = (b.sideWin||[]).map(z=>({a0:z-0.45,a1:z+0.45,y0:F+0.9,y1:F+2.2})); const UW=b.upWin; if(UW) (UW.side||[]).forEach(z=>sideOps.push({a0:z-0.45,a1:z+0.45,y0:UW.y0,y1:UW.y1}));
  wall('z',0,d,-w/2+t/2,t,0,h,sideOps,wm); wall('z',0,d,w/2-t/2,t,0,h,sideOps,wm);
  (b.sideWin||[]).forEach(z=>{ windowFrame('z',z-0.45,z+0.45,-w/2+t/2,F+0.9,F+2.2,trim,2,2); windowFrame('z',z-0.45,z+0.45,w/2-t/2,F+0.9,F+2.2,trim,2,2); });
  if(UW) (UW.side||[]).forEach(z=>{ windowFrame('z',z-0.45,z+0.45,-w/2+t/2,UW.y0,UW.y1,trim,2,2); windowFrame('z',z-0.45,z+0.45,w/2-t/2,UW.y0,UW.y1,trim,2,2); });
  // back wall
  const bops=[]; if(b.backDoor){ bops.push({a0:b.backDoor[0]-b.backDoor[1]/2,a1:b.backDoor[0]+b.backDoor[1]/2,y0:F,y1:F+2.3,door:true}); }
  if(b.backWin) b.backWin.forEach(x=>bops.push({a0:x-0.45,a1:x+0.45,y0:F+1.0,y1:F+2.2})); if(b.upper) bops.push({a0:b.upper.doorX-0.45,a1:b.upper.doorX+0.45,y0:F+b.upper.U,y1:F+b.upper.U+2.2,door:true}); if(UW) (UW.back||[]).forEach(x=>bops.push({a0:x-0.45,a1:x+0.45,y0:UW.y0,y1:UW.y1}));
  wall('x',-w/2,w/2,d-t/2,t,0,h,bops,wm);
  (b.backWin||[]).forEach(x=>windowFrame('x',x-0.45,x+0.45,d-t/2,F+1.0,F+2.2,trim,2,2)); if(UW) (UW.back||[]).forEach(x=>windowFrame('x',x-0.45,x+0.45,d-t/2,UW.y0,UW.y1,trim,2,2));
  if(b.backDoor){ const [bx,bw]=b.backDoor; boxC(bw+0.2,0.12,0.24,bx,F+2.36,d-t/2,trim); }
  if(b.ridgeX){ for(const sx of [-1,1]){ push(sx*(w/2-t/2),d/2,PI/2); gableTri(d,h,rise,-t/2,t,wm); pop(); }
    const Lz=(d/2+0.4)/Math.cos(pitch), rw=w+0.6;
    for(const s2 of [-1,1]){ const cz=d/2+s2*(d/2+0.4)/2; const cy=h+((d/2+0.4)/2-0.4)*Math.tan(pitch)+0.05; boxC(rw,0.07,Lz,0,cy,cz,M.shingle,s2*pitch,0,0); boxC(rw,0.04,Lz,0,cy-0.06,cz,M.weather2,s2*pitch,0,0); }
    boxC(rw,0.12,0.12,0,ridge+0.06,d/2,M.shingle);
    for(let x=-w/2+1.5;x<w/2-0.5;x+=2.6){ boxC(0.08,0.12,d-0.3,x,h-0.06,d/2,M.weather2); boxC(0.08,rise-0.15,0.08,x,h+(rise-0.15)/2,d/2,M.weather2); }
  } else {
  gableTri(w,h,rise,d-t,t,wm);
  if(b.gable) gableTri(w,h,rise,0,t,fm);
  // roof
  const L=(w/2+0.4)/Math.cos(pitch), rd=d+(b.gable?0.6:0.3);
  for(const s of [-1,1]){ const cx=s*(w/2+0.4)/2; const cy=h+((w/2+0.4)/2-0.4)*Math.tan(pitch)+0.05; const rz=b.gable?d/2:d/2+0.15; boxC(L,0.07,rd,cx,cy,rz,M.shingle,0,0,-s*pitch); boxC(L,0.04,rd,cx,cy-0.06,rz,M.weather2,0,0,-s*pitch); }
  boxC(0.12,0.12,rd,0,ridge+0.06,b.gable?d/2:d/2+0.15,M.shingle);
  for(let z=1.5;z<d-0.5;z+=2.6){ boxC(w-0.3,0.12,0.08,0,h-0.06,z,M.weather2); boxC(0.08,rise-0.15,0.08,0,h+(rise-0.15)/2,z,M.weather2); }
  }
  // interior wall finish
  if(b.inner){ const o=0.09, ih=b.ceil||h; const io=sideOps.map(q=>({...q})); wall('z',0.16,d-0.16,-w/2+o+0.01,0.02,F,ih,io,b.inner,false); wall('z',0.16,d-0.16,w/2-o-0.01,0.02,F,ih,io,b.inner,false);
    wall('x',-w/2+0.16,w/2-0.16,d-o-0.01,0.02,F,ih,bops,b.inner,false); wall('x',-w/2+0.16,w/2-0.16,t+0.01,0.02,F,Math.min(ih,frontH),fops,b.inner,false);
    box(w-0.3,0.12,0.03,0,F,t+0.03,M.walnut); box(w-0.3,0.12,0.03,0,F,d-t-0.03,M.walnut); box(0.03,0.12,d-0.3,-w/2+t+0.03,F,d/2,M.walnut); box(0.03,0.12,d-0.3,w/2-t-0.03,F,d/2,M.walnut); }
  // boardwalk segment
  if(b.walk!==false){ box(w+(b.walkExtra||1.6),0.3,3,0,0,-1.5,M.boardwalk); floorRect(-w/2-(b.walkExtra||1.6)/2,-3,w/2+(b.walkExtra||1.6)/2,0,0.3); }
  else { box(dw+1.2,0.22,1.0,dx,0,-0.5,M.weather); box(dw+1.2,0.11,0.4,dx,0,-1.15,M.weather); floorRect(dx-dw/2-0.6,-1.4,dx+dw/2+0.6,0,0.22); }
  // awning
  if(b.awning){ const ah=b.awningH||3.5; const posts=w>11?[-w/2+0.25,0,w/2-0.25]:[-w/2+0.25,w/2-0.25]; posts.forEach(x=>{ if(Math.abs(x-dx)<0.9 && x===0) return; box(0.14,ah-0.3,0.14,x,0.3,-2.8,M.weather2); col(x-0.08,-2.88,x+0.08,-2.72); });
    boxC(w+0.3,0.06,3.2,0,ah-0.1,-1.55,b.awningMat||M.shingle,-0.12,0,0); boxC(w+0.3,0.14,0.1,0,ah-0.32,-2.85,M.weather2); }
  if(b.gallery){ const gh=4.0; [-w/2+0.25,-w/4,w/4,w/2-0.25].forEach(x=>{ box(0.14,gh-0.3,0.14,x,0.3,-2.8,M.white); box(0.12,2.6,0.12,x,gh,-2.8,M.white); col(x-0.08,-2.88,x+0.08,-2.72); });
    box(w+0.2,0.16,3.0,0,gh-0.16,-1.5,M.floorDk); box(w+0.2,0.08,0.08,0,gh+0.95,-2.85,M.white); for(let x=-w/2+0.1;x<w/2;x+=0.25) box(0.035,0.9,0.035,x,gh,-2.85,M.white); boxC(w+0.4,0.07,3.3,0,gh+2.65,-1.6,M.shingle,-0.1,0,0);  if(b.upDoor){ FLOORUP=true; floorRect(-w/2-0.1,-2.9,w/2+0.1,0.22,gh); FLOORUP=false; COLY=[gh-0.3,gh+3]; col(-w/2-0.1,-2.92,w/2+0.1,-2.8); col(-w/2-0.2,-2.9,-w/2-0.05,0); col(w/2+0.05,-2.9,w/2+0.2,0); COLY=null; for(const sx of [-1,1]){ box(0.08,0.08,2.9,sx*(w/2+0.1),gh+0.95,-1.45,M.white); for(let z=-2.8;z<0;z+=0.25) box(0.035,0.9,0.035,sx*(w/2+0.1),gh,z,M.white); } } }
  // sign
  const S=b.sign||SIGNS[b.id]; if(S && !b.noSign){ const sw=Math.min(w-0.8,13), sh=(b.gable||b.ridgeX)?0.6:Math.min(1.25,frontH-0.75-h); const sy=(b.gable||b.ridgeX)? F+dh+0.75 : (h+0.25+frontH-0.5)/2; signBoard(S[0],S[1],(b.gable||b.ridgeX)?Math.min(w-2,5):sw, (b.gable||b.ridgeX)?0.55:sh, 0, b.signY||sy, -0.075, S[2], S[3]); if(!(b.gable||b.ridgeX)) boxC(sw+0.16,sh+0.16,0.05,0,b.signY||sy,-0.035,trim); else boxC(Math.min(w-2,5)+0.12,0.67,0.05,0,b.signY||sy,-0.035,trim); }
  // record place
  const P={id:b.id,name:b.name,to:b.to||TO[b.id]||b.name,kind:'bldg',b,spots:{},warp:false};
  P.inDoor=W(dx,1.3); P.outDoor=W(dx,b.walk===false?-1.8:-1.25); P.street=W(dx,b.streetZ||-5.2);
  const a=W(-w/2+0.15,0.15), c=W(w/2-0.15,d-0.15); b.aabb={x0:Math.min(a.x,c.x),x1:Math.max(a.x,c.x),z0:Math.min(a.z,c.z),z1:Math.max(a.z,c.z)};
  b.lampAt=W(0,d/2,F+2.9);
  const spots={ inside:[dx,d/2,0,'in'], front:[dx+1.7,-1.0,PI,'out'], back:[0,d-1.0,0,'hide'] };
  push(0,0,0,F); if(b.upper) COLY=[-1,F+b.upper.U-0.2]; b.interior && b.interior(b,spots,w,d,b.upper?b.hGround:h); COLY=null; if(b.upper) upperStorey(b,spots,w,d); pop();
  Object.assign(spots,b.extraSpots||{});
  for(const [k,s] of Object.entries(spots)){ const p=W(s[0],s[1]); const o=s[4]||{}; P.spots[k]={name:k,x:p.x,z:p.z,ry:s[2]+rot,mode:s[3],seat:!!o.seat,sh:o.sh,lie:!!o.lie,lvl:o.lvl!=null?o.lvl+F:undefined,via:(o.via||[]).map(v=>W(v[0],v[1]))}; }
  PLACES[b.id]=P; BUILDINGS.push(b);
  if(b.batwing){ const g=new THREE.Group(); const m=FR.clone().multiply(new THREE.Matrix4().makeTranslation(dx,F,0.08)); g.applyMatrix4(m); const leaves=[]; for(const s of [-1,1]){ const hinge=new THREE.Group(); hinge.position.set(s*dw/2,0,0); const leaf=new THREE.Mesh(UNITBOX, b.batMat||M.ochre); leaf.scale.set(dw/2-0.04,1.1,0.04); leaf.position.set(-s*(dw/4),1.05,0); leaf.castShadow=true; hinge.add(leaf); const slats=new THREE.Mesh(UNITBOX,M.dark); slats.scale.set(dw/2-0.12,0.5,0.05); slats.position.set(-s*(dw/4),1.2,0); hinge.add(slats); g.add(hinge); leaves.push({hinge,s}); } scene.add(g); SWINGDOORS.push({pos:W(dx,0.1),leaves,ang:0,vel:0}); }
  return P;
}
