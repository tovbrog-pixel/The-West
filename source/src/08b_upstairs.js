/* =================== upper storeys: floors, partitions, railings and furnished bedrooms =================== */
// All helpers work in an interior frame (y=0 at the ground floor). lvl is the local height of the upper floor.
const QUILTS=[0x8a2a2a,0x2a4a7a,0x6a5a2a,0x3a5a3a,0x7a4a6a,0xb8a070,0x5a3a2a];
function upFloor(x0,z0,x1,z1,lvl,mat){ box(x1-x0,0.15,z1-z0,(x0+x1)/2,lvl-0.15,(z0+z1)/2,mat); FLOORUP=true; floorRect(x0,z0,x1,z1,F+lvl); FLOORUP=false; }
function upWall(axis,a0,a1,c,lvl,top,doors,mat,trim){ COLY=[F+lvl-0.3,F+top];
  wall(axis,a0,a1,c,0.1,lvl,top,doors.map(p=>({a0:p-0.45,a1:p+0.45,y0:lvl,y1:lvl+2.2,door:true})),mat);
  for(const p of doors){ if(axis==='x'){ boxC(1.1,0.1,0.16,p,lvl+2.25,c,trim); boxC(0.08,2.2,0.15,p-0.49,lvl+1.1,c,trim); boxC(0.08,2.2,0.15,p+0.49,lvl+1.1,c,trim); }
    else { boxC(0.16,0.1,1.1,c,lvl+2.25,p,trim); boxC(0.15,2.2,0.08,c,lvl+1.1,p-0.49,trim); boxC(0.15,2.2,0.08,c,lvl+1.1,p+0.49,trim); } }
  for(const p of doors) doorLeaf(axis,p,c,lvl,b_doorMat());
  COLY=null; }
function b_doorMat(){ return M.walnut; }
/* ---- hinged room doors: closed until someone comes near, then they swing open ---- */
const DOORS=[];
function doorLeaf(axis,p,c,lvl,mat){ const base=new THREE.Group(); const hx=axis==='x'?p-0.44:c, hz=axis==='x'?c:p-0.44;
  base.applyMatrix4(FR.clone().multiply(new THREE.Matrix4().makeRotationY(axis==='x'?0:-PI/2).setPosition(hx,lvl,hz)));
  const piv=new THREE.Group(); base.add(piv); const leaf=new THREE.Mesh(GEO.box,mat); leaf.scale.set(0.87,2.16,0.045); leaf.position.set(0.44,1.08,0); leaf.castShadow=FULLGFX; piv.add(leaf);
  for(const y of [0.55,1.5]) { const pn=new THREE.Mesh(GEO.box,M.dark); pn.scale.set(0.62,0.7,0.055); pn.position.set(0.44,y,0); piv.add(pn); }
  const kn=new THREE.Mesh(GEO.sph,M.brass); kn.scale.setScalar(0.03); kn.position.set(0.8,1.0,0.05); piv.add(kn); const kn2=kn.clone(); kn2.position.z=-0.05; piv.add(kn2);
  scene.add(base); base.updateMatrixWorld(true); const ctr=new THREE.Vector3(0.44,1.0,0).applyMatrix4(base.matrixWorld);
  DOORS.push({piv,ctr,a:0}); }
let DOOR_T=0;
function updateDoors(dt){ DOOR_T-=dt; const check=DOOR_T<=0; if(check) DOOR_T=0.12; const p=player.pos;
  for(const d of DOORS){ if(check){ let near=Math.abs(p.y+0.9-d.ctr.y)<1.6&&Math.hypot(p.x-d.ctr.x,p.z-d.ctr.z)<1.5; if(!near) for(const n of NPCS){ if(n.hidden||n.state!=='walk') continue; const q=n.g.position; if(Math.abs(q.y+1.0-d.ctr.y)<1.6&&Math.hypot(q.x-d.ctr.x,q.z-d.ctr.z)<1.6){ near=true; break; } } d.open=near; }
    d.a+=((d.open?1.5:0)-d.a)*Math.min(1,dt*5); d.piv.rotation.y=d.a; } }
function rail(axis,a0,a1,c,lvl,mat){ const L=a1-a0, m=(a0+a1)/2;
  if(axis==='x'){ box(L,0.08,0.1,m,lvl+0.95,c,mat); box(L,0.06,0.08,m,lvl+0.08,c,mat); for(let a=a0+0.09;a<a1;a+=0.17) box(0.035,0.87,0.035,a,lvl+0.08,c,mat); for(let a=a0;a<=a1+0.01;a+=Math.max(1.5,L/Math.ceil(L/2.2))) box(0.11,1.1,0.11,a,lvl,c,mat); boxC(L,0.22,0.06,m,lvl-0.26,c,mat); COLY=[F+lvl-0.3,F+lvl+3]; col(a0,c-0.06,a1,c+0.06); COLY=null; }
  else { box(0.1,0.08,L,c,lvl+0.95,m,mat); box(0.08,0.06,L,c,lvl+0.08,m,mat); for(let a=a0+0.09;a<a1;a+=0.17) box(0.035,0.87,0.035,c,lvl+0.08,a,mat); for(let a=a0;a<=a1+0.01;a+=Math.max(1.5,L/Math.ceil(L/2.2))) box(0.11,1.1,0.11,c,lvl,a,mat); boxC(0.06,0.22,L,c,lvl-0.26,m,mat); COLY=[F+lvl-0.3,F+lvl+3]; col(c-0.06,a0,c+0.06,a1); COLY=null; } }
// stairs rising from (x, zBottom) toward zTop; returns nothing, registers step floors and side colliders
function stairRun(x,w,zB,zT,lvl,mat){ const n=Math.max(1,Math.round(Math.abs(zT-zB)/0.3)), dir=Math.sign(zT-zB), run=Math.abs(zT-zB)/n, rise=lvl/n;
  for(let i=0;i<n;i++){ const z0=zB+dir*i*run, z1=z0+dir*run; box(w,rise*(i+1),run,x,0,(z0+z1)/2,mat); boxC(w+0.04,0.03,run+0.02,x,rise*(i+1),(z0+z1)/2,M.floorDk); FLOORUP=true; floorRect(x-w/2,Math.min(z0,z1),x+w/2,Math.max(z0,z1),F+rise*(i+1)); FLOORUP=false; } }
// a furnished bedroom inside the rectangle; bed head against the wall named by bedWall ('z0','z1','x0','x1'); returns the bed spot [x,z,ry]
function bedroom(x0,z0,x1,z1,lvl,bedWall,seed,opt={}){ const rnd=mulberry32(seed); const cx=(x0+x1)/2, cz=(z0+z1)/2; let bx,bz,ry;
  if(bedWall==='z1'){ bx=cx+(rnd()-0.5)*0.6; bz=z1-1.05; ry=PI; } else if(bedWall==='z0'){ bx=cx+(rnd()-0.5)*0.6; bz=z0+1.05; ry=0; } else if(bedWall==='x1'){ bx=x1-1.05; bz=cz+(rnd()-0.5)*0.6; ry=-PI/2; } else { bx=x0+1.05; bz=cz+(rnd()-0.5)*0.6; ry=PI/2; }
  const quilt=lam(QUILTS[(seed*7)%QUILTS.length],null,0.5), wood=pick([M.walnut,M.oak,M.mahog||M.walnut]);
  // bed: frame, mattress, quilt, pillows, headboard and footboard (local frame: head toward -z)
  push(bx,bz,ry,lvl); box(1.35,0.3,2.0,0,0.05,0,M.dark); box(1.3,0.18,1.95,0,0.33,0,M.cream); box(1.38,0.06,1.5,0,0.5,0.25,quilt); boxC(0.04,0.38,1.5,-0.69,0.36,0.25,quilt); boxC(0.04,0.38,1.5,0.69,0.36,0.25,quilt);
  for(const sx of [-0.33,0.33]) sph(0.24,sx,0.58,-0.78,M.cream,10,1.3,0.45,0.75);
  if(opt.brass){ for(const sx of [-0.68,0.68]){ cyl(0.025,1.25,sx,0,-1.0,M.brass,8); cyl(0.025,0.85,sx,0,1.0,M.brass,8); } box(1.4,0.04,0.04,0,1.22,-1.0,M.brass); box(1.4,0.04,0.04,0,0.82,1.0,M.brass); for(let i=0;i<7;i++){ box(0.02,0.6,0.02,-0.5+i*0.167,0.6,-1.0,M.brass); } }
  else { box(1.45,1.15,0.07,0,0,-1.03,wood); box(1.5,0.08,0.1,0,1.15,-1.03,wood); box(1.45,0.75,0.07,0,0,1.03,wood); }
  pop(); COLY=[F+lvl-0.3,F+lvl+2.5]; { const hw=ry===0||ry===PI?[0.72,1.08]:[1.08,0.72]; col(bx-hw[0],bz-hw[1],bx+hw[0],bz+hw[1]); }
  // washstand with basin and pitcher in a corner away from the bed
  const corners=[[x0+0.35,z0+0.4,0],[x1-0.35,z0+0.4,0],[x0+0.35,z1-0.4,PI],[x1-0.35,z1-0.4,PI]].filter(([x,z])=>Math.hypot(x-bx,z-bz)>1.8&&!(opt.avoid&&(Array.isArray(opt.avoid[0])?opt.avoid:[opt.avoid]).some(a=>Math.hypot(x-a[0],z-a[1])<1.3)));
  const wc=corners[(rnd()*corners.length)|0]||[cx,z0+0.4,0];
  push(wc[0],wc[1],wc[2],lvl); box(0.62,0.78,0.42,0,0,0,wood); box(0.66,0.03,0.46,0,0.78,0,M.cream); cyl(0.17,0.08,0,0.81,0,M.cream,14,0.2); cyl(0.07,0.24,0.2,0.81,0.05,M.cream,10,0.05); box(0.4,0.5,0.03,0,1.3,-0.2,M.mirror||M.glass); box(0.46,0.56,0.02,0,1.27,-0.215,wood); box(0.3,0.06,0.03,0.15,0.95,-0.2,M.cream); pop(); col(wc[0]-0.33,wc[1]-0.23,wc[0]+0.33,wc[1]+0.23);
  // chair, trunk at the foot of the bed, rag rug, wall pegs with a coat, oil lamp on the washstand
  const ch=corners.find(c=>c!==wc); if(ch){ push(ch[0]+(ch[0]<cx?0.25:-0.25),ch[1]+(ch[1]<cz?0.25:-0.25),rnd()*6,lvl); chair(M.oak); pop(); }
  const fx=bx+Math.sin(ry)*1.35, fz=bz+Math.cos(ry)*1.35; const av=opt.avoid?(Array.isArray(opt.avoid[0])?opt.avoid:[opt.avoid]):[]; if(rnd()<0.75&&fx>x0+0.4&&fx<x1-0.4&&fz>z0+0.3&&fz<z1-0.3&&av.every(a=>Math.hypot(fx-a[0],fz-a[1])>1.5)){ push(fx,fz,ry,lvl); box(0.9,0.42,0.48,0,0,0,M.leather); box(0.92,0.04,0.5,0,0.42,0,M.leatherD); for(const s of [-0.3,0.3]) box(0.04,0.44,0.5,s,0,0,M.brass); pop(); col(fx-0.46,fz-0.26,fx+0.46,fz+0.26); }
  box(Math.min(1.8,x1-x0-1),0.012,Math.min(1.2,z1-z0-1),cx,lvl,cz,M.rug);
  push(wc[0],wc[1],wc[2],lvl); cyl(0.06,0.04,-0.2,0.81,0.05,M.brass,8); cyl(0.045,0.16,-0.2,0.85,0.05,M.lampGlass,8); pop();
  COLY=null;
  // a lying figure's feet sit on the spot and the head extends 0.85 m behind it, so the spot is the foot end of the mattress
  return [bx+Math.sin(ry)*0.85,bz+Math.cos(ry)*0.85,ry]; }

/* ---- a lived-in second storey reached by an outside stair at the back ---- */
function upperPrep(b){ const u=b.upper; if(!u||u.done) return; u.done=1; b.hGround=b.h||4.2; u.U=u.U??b.hGround; b.h=F+u.U+3.0;
  u.n=Math.ceil((F+u.U)/0.29); u.xs=-b.w/2+0.45; u.doorX=u.xs+u.n*0.3+0.6; const y0=F+u.U+0.85, y1=F+u.U+2.3;
  b.win2=[...(b.win2||[]),[-b.w/4-0.55,-b.w/4+0.55,y0,y1],[b.w/4-0.55,b.w/4+0.55,y0,y1]];
  b.upWin={y0,y1,side:(b.upWin&&b.upWin.side)||[],back:[-b.w/4,b.w/4,0].filter(x=>Math.abs(x-u.doorX)>1.4).slice(0,2)}; }
function doubleBed(bd){ const c=Math.cos(bd[2]), s=-Math.sin(bd[2]); return [[bd[0]+c*0.3,bd[1]+s*0.3,bd[2]],[bd[0]-c*0.3,bd[1]-s*0.3,bd[2]]]; }
function dressForm(x,z){ cyl(0.012,1.0,x,0,z,M.iron,6); cyl(0.15,0.04,x,0,z,M.iron,10); sph(0.17,x,1.25,z,M.canvas,12,1,1.35,0.75); cyl(0.12,0.3,x,1.02,z,M.canvas,12,0.16); }
function upperStorey(b,S,w,d){ const u=b.upper, U=u.U, wood=M.weather2, inner=b.inner||M.plaster, trim=b.trim||M.trim, n=u.n, rise=(F+U)/n, xs=u.xs, xd=u.doorX, xTop=xs+n*0.3;
  // outside stair: open treads on stringers, a landing on posts, and a guard rail
  for(let i=0;i<n;i++){ const x=xs+i*0.3+0.15, y=rise*(i+1)-F; boxC(0.3,0.05,1.0,x,y-0.025,d+0.75,wood); FLOORUP=true; floorRect(xs+i*0.3,d+0.25,xs+i*0.3+0.3,d+1.25,rise*(i+1)); FLOORUP=false; }
  const L=Math.hypot(n*0.3,F+U), ang=Math.atan2(F+U,n*0.3); for(const z of [d+0.22,d+1.28]) boxC(L,0.22,0.05,xs+n*0.15,(F+U)/2-F-0.12,z,wood,0,0,ang);
  boxC(xd+0.75-xTop,0.12,1.3,(xTop+xd+0.75)/2,U-0.06,d+0.65,wood); FLOORUP=true; floorRect(xTop,d-0.22,xd+0.75,d+1.3,F+U); FLOORUP=false;
  for(const x of [xTop,xd+0.7]) for(const z of [d+0.25,d+1.25]){ box(0.12,F+U,0.12,x,-F,z,wood); }
  col(xd+0.64,d+1.19,xd+0.76,d+1.31); col(xTop-0.06,d+1.19,xTop+0.06,d+1.31);
  boxC(L,0.06,0.06,xs+n*0.15,(F+U)/2-F+0.9,d+1.28,wood,0,0,ang); for(let i=1;i<n;i+=2){ box(0.04,0.9,0.04,xs+i*0.3,rise*(i+1)-F,d+1.28,wood); }
  box(xd+0.75-xTop,0.06,0.06,(xTop+xd+0.75)/2,U+0.95,d+1.28,wood); box(0.06,0.06,1.3,xd+0.75,U+0.95,d+0.65,wood); for(let x=xTop;x<xd+0.75;x+=0.25) box(0.04,0.95,0.04,x,U,d+1.28,wood); for(let z=d+0.1;z<d+1.3;z+=0.25) box(0.04,0.95,0.04,xd+0.75,U,z,wood);
  COLY=[F+U*0.5,F+U+3]; col(xs,d+1.25,xd+0.8,d+1.33); col(xd+0.72,d,xd+0.8,d+1.33); COLY=null;
  boxC(1.1,0.12,0.24,xd,U+2.26,d-0.08,trim); box(0.05,2.16,0.86,xd-0.43,U,d-0.6,b.doorMat||M.dark);
  // floor, partition and rooms
  upFloor(-w/2+0.15,0.15,w/2-0.15,d-0.15,U,M.floor); if(u.kind==='lodging'){ upperLodging(b,S,w,d,U,xd,[[xs-0.6,d+0.75],[xTop-0.15,d+0.75],[xd,d+0.75],[xd,d-0.7]],inner,trim); COLY=null; return; } const zp=Math.round(d*0.55*10)/10, cx=0, kind=u.kind||'home';
  const fam=kind==='family'&&w>=12, doors=fam?[-w/4,w/4]:[xd>0?-1.2:1.2];
  upWall('x',-w/2+0.15,w/2-0.15,zp,U,U+2.9,doors,inner,trim); if(fam) upWall('z',0.15,zp,0,U,U+2.9,[],inner,trim);
  const OUT=[[xs-0.6,d+0.75],[xTop-0.15,d+0.75],[xd,d+0.75],[xd,d-0.7]];
  const viaTo=(dx)=>[...OUT,[dx,zp+0.7],[dx,zp-0.7]];
  if(fam){ const A=bedroom(-w/2+0.15,0.15,0,zp,U,'x0',b.x*3|0,{avoid:[doors[0],zp]}), B=bedroom(0,0.15,w/2-0.15,zp,U,'x1',b.x*5|0,{avoid:[doors[1],zp]}); const [a1,a2]=doubleBed(A);
    S.bedA=[a1[0],a1[1],a1[2],'out',{lie:1,sh:0.56,lvl:U,via:viaTo(doors[0])}]; S.bedB=[a2[0],a2[1],a2[2],'out',{lie:1,sh:0.56,lvl:U,via:viaTo(doors[0])}]; S.bedC=[B[0],B[1],B[2],'out',{lie:1,sh:0.56,lvl:U,via:viaTo(doors[1])}]; }
  else { const A=bedroom(-w/2+0.15,0.15,w/2-0.15,zp,U,doors[0]<0?'x1':'x0',(b.x*7|0)+3,{avoid:[doors[0],zp],brass:kind==='doctor'}); S.bedA=[A[0],A[1],A[2],'out',{lie:1,sh:0.56,lvl:U,via:viaTo(doors[0])}]; }
  // back room: kitchen and parlor, or a workroom
  COLY=[F+U-0.3,F+U+2.5]; const zb=(zp+d)/2, sideX=xd>0?-w/2+0.9:w/2-0.9; push(0,0,0,U);
  box(Math.min(2.4,w-2),0.012,1.6,cx,0,zb,M.rug);
  if(kind==='sewing'){ push(sideX*0.4,zb,0); table(1.6,0.8,M.walnut); box(1.2,0.04,0.6,0,0.76,0,lam(0xd8b8c8)); box(0.4,0.12,0.25,0.5,0.76,0.1,M.iron); pop(); seat(sideX*0.4,zb+0.75,PI,M.oak);
    dressForm(sideX,zp+0.8); dressForm(sideX,d-0.9); push(-sideX*0.9,d-0.4,PI); box(1.6,1.9,0.4,0,0,0,M.walnut); for(let i=0;i<10;i++) cylC(0.07,0.38,-0.65+(i%5)*0.32,0.35+Math.floor(i/5)*0.7,0,lam(pick([0x8a2a3a,0x2a4a6a,0xd8c8a0,0x4a6a3a,0x6a3a5a])),PI/2,0,0,10); pop();
    S.work=[sideX*0.4,zb+0.75,PI,'out',{seat:1,lvl:U,via:OUT}]; }
  else if(kind==='press'){ push(sideX,zb,sideX>0?-PI/2:PI/2); box(1.4,1.3,0.5,0,0,0,M.walnut); for(let r=0;r<5;r++) for(let c=0;c<3;c++) box(0.38,0.2,0.02,-0.45+c*0.45,0.12+r*0.24,0.26,M.dark); pop();
    for(let i=0;i<5;i++) box(0.6,0.25+(i%3)*0.12,0.45,-sideX*0.5+(i%2)*0.65,0,zp+0.6+Math.floor(i/2)*0.55,M.paper);
    push(-sideX*0.95,d-1.2,0); box(0.75,0.35,1.9,0,0,0,M.dark); box(0.7,0.12,1.85,0,0.35,0,M.canvasD); pop(); S.cot=[-sideX*0.95,d-0.4,0,'out',{lie:1,sh:0.48,lvl:U,via:OUT}]; }
  else if(kind==='doctor'){ push(sideX*0.8,zb,sideX>0?-PI/2:PI/2); desk(1.3,0.7); pop(); seat(sideX*0.8-Math.sign(sideX)*0.7,zb,sideX>0?PI/2:-PI/2,M.walnut);
    push(-sideX*0.95,zb,sideX>0?PI/2:-PI/2); box(2.0,2.2,0.4,0,0,0,M.walnut); for(let r=0;r<5;r++) for(let i=0;i<12;i++) box(0.05,0.28,0.24,-0.85+i*0.15,0.12+r*0.42,0,pick([M.leather,M.trimR,M.trimG,M.dark])); pop();
    S.study=[sideX*0.8-Math.sign(sideX)*0.7,zb,sideX>0?PI/2:-PI/2,'out',{seat:1,lvl:U,via:OUT}]; }
  else { push(0.2,zb,0); table(1.0,0.8,M.oak,M.cream); pop(); seat(-0.35,zb,PI/2); seat(0.75,zb,-PI/2); push(sideX,d-0.9,0); stove(0,0,2.9); pop();
    push(sideX,zp+0.5,PI); box(1.2,1.9,0.45,0,0,0,M.walnut); box(1.1,0.02,0.4,0,1.0,0,M.oak); for(let i=0;i<5;i++) cyl(0.08,0.02,-0.4+i*0.2,1.02,0.05,M.cream,10); pop();
    push(-sideX*0.9,zb+0.4,sideX>0?PI/2:-PI/2); chair(M.walnut); pop();
    S.parlor=[-0.35,zb,PI/2,'out',{seat:1,lvl:U,via:OUT}]; S.parlor2=[0.75,zb,-PI/2,'out',{seat:1,lvl:U,via:OUT}]; }
  lamp(0,zb,2.6); lamp(0,zp/2,2.6); pop();
  COLY=[F+U-0.3,F+U+2.5]; if(kind==='home'){ col(-0.3,zb-0.45,0.7,zb+0.45); col(sideX-0.45,d-1.35,sideX+0.45,d-0.45); } COLY=null; }
