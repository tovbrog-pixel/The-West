/* =================== people =================== */
const matCache=new Map();
function mc(c,rough=0.86,metal=0){ const k=c+'_'+rough+'_'+metal; let m=matCache.get(k); if(!m){ m=FULLGFX?new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal}):new THREE.MeshLambertMaterial({color:c}); matCache.set(k,m);} return m; }
const GEO={ box:new THREE.BoxGeometry(1,1,1), sph:new THREE.SphereGeometry(1,14,10), cyl:new THREE.CylinderGeometry(1,1,1,14), cone:new THREE.CylinderGeometry(0.55,1,1,16), cap:new THREE.CapsuleGeometry(1,1,4,10), blob:new THREE.CircleGeometry(1,16),
  sphHi:new THREE.SphereGeometry(1,20,14), taper:new THREE.CylinderGeometry(0.84,1,1,18), taperUp:new THREE.CylinderGeometry(1,0.86,1,18), ring:new THREE.TorusGeometry(1,0.12,6,22), disc:new THREE.CylinderGeometry(1,1,1,24) };
const CAPS=new Map(); function capG(r,l){ const k=r+'_'+l; let g=CAPS.get(k); if(!g){ g=new THREE.CapsuleGeometry(r,l,4,10); CAPS.set(k,g);} return g; }
const SKIRT=new THREE.LatheGeometry([[0.16,0.02],[0.2,-0.12],[0.27,-0.38],[0.35,-0.66],[0.42,-0.88],[0.43,-0.92]].map(p=>new THREE.Vector2(p[0],p[1])),24);
const blobMat=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.28,depthWrite:false});
function part(parent,geo,mat,sx,sy,sz,x,y,z){ const m=new THREE.Mesh(geo,mat); m.scale.set(sx,sy,sz); m.position.set(x,y,z); parent.add(m); return m; }
function cp(parent,r,l,mat,x,y,z,rx=0,rz=0){ const m=new THREE.Mesh(capG(r,l),mat); m.position.set(x,y,z); m.rotation.set(rx,0,rz); parent.add(m); return m; }
function shade(c,k){ const col=new THREE.Color(c); col.multiplyScalar(k); return col.getHex(); }
function makePerson(L){
  const s=L.child?0.74:(L.short?0.95:1); const root=new THREE.Group(); const body=new THREE.Group(); root.add(body); body.scale.setScalar(s);
  const skinC=L.skin||0xd9a882;
  const skin=mc(skinC,0.62), skinD=mc(shade(skinC,0.82),0.7), hairC=L.hair||0x4a3020, hair=mc(hairC,0.9), coat=mc(L.coat||0x3a3a3a,0.92), pants=mc(L.pants||0x4a4036,0.94), shirt=mc(L.shirt||0xe8e0d0,0.9), boot=mc(L.boot||0x2a1a10,0.5), leather=mc(0x4a2c18,0.6), white=mc(0xf2eee6,0.85), dark=mc(0x141210,0.5), lip=mc(shade(skinC,0.72),0.6);
  const brass=mc(0xc8a24a,0.35,0.8);
  const hips=new THREE.Group(); hips.position.y=0.92; body.add(hips);
  const legs=[], shins=[];
  const tall=!L.dress && (L.chaps||L.gunbelt||L.hat==='kepi'||L.boots);
  for(const sd of [-1,1]){ const leg=new THREE.Group(); leg.position.set(sd*0.092,0,0); hips.add(leg);
    cp(leg,0.074,0.32,pants,0,-0.23,0); if(L.chaps) cp(leg,0.084,0.3,mc(0x6a4a2a,0.6),sd*0.006,-0.23,0.004);
    const shin=new THREE.Group(); shin.position.y=-0.47; leg.add(shin);
    cp(shin,0.06,0.3,pants,0,-0.2,0); if(L.chaps) cp(shin,0.07,0.28,mc(0x6a4a2a,0.6),0,-0.19,0.004);
    if(tall) part(shin,GEO.taperUp,boot,0.066,0.24,0.072,0,-0.3,0); else part(shin,GEO.cyl,boot,0.062,0.08,0.068,0,-0.38,0);
    const ft=cp(shin,0.048,0.15,boot,0,-0.43,0.055,PI/2,0); ft.scale.set(1.05,1,0.8); part(shin,GEO.box,dark,0.08,0.025,0.06,0,-0.465,-0.02);
    legs.push(leg); shins.push(shin); }
  let skirt=null; if(L.dress){ skirt=new THREE.Mesh(SKIRT,mc(L.dress,0.92)); skirt.material.side=THREE.DoubleSide; skirt.position.y=0.04; hips.add(skirt); legs.forEach(l=>l.visible=false); part(hips,GEO.sph,mc(L.dress,0.92),0.2,0.06,0.15,0,0.03,0); }
  else { part(hips,GEO.sph,pants,0.18,0.12,0.125,0,0.03,0); }
  const torso=new THREE.Group(); hips.add(torso);
  const chest=new THREE.Group(); chest.position.y=0.12; torso.add(chest);
  const topC=L.dress?mc(L.bodice||L.dress,0.9):(L.vest?mc(L.vest,0.88):shirt);
  part(chest,GEO.taper,L.dress?topC:shirt,0.185,0.48,0.125,0,0.2,0); part(chest,GEO.sph,L.dress?topC:shirt,0.168,0.13,0.118,0,-0.02,0.0);
  if(!L.dress && L.vest){ part(chest,GEO.taper,topC,0.192,0.38,0.13,0,0.15,0); part(chest,GEO.box,shirt,0.07,0.2,0.01,0,0.3,0.127); for(let i=0;i<4;i++) part(chest,GEO.sph,brass,0.008,0.008,0.006,0,0.24-i*0.06,0.131); }
  if(!L.dress && L.coat){ part(chest,GEO.taper,coat,0.2,0.5,0.138,0,0.21,0); const strip=L.vest?topC:shirt; part(chest,GEO.box,strip,0.1,0.36,0.012,0,0.27,0.135);
    for(const sd of [-1,1]){ const lp=part(chest,GEO.box,coat,0.055,0.22,0.012,sd*0.062,0.36,0.138); lp.rotation.z=sd*0.32; }
    part(chest,GEO.taper,coat,0.198,0.2,0.138,0,-0.08,0); if(L.longcoat){ const tail=part(torso,GEO.taperUp,coat,0.205,0.58,0.15,0,-0.2,-0.01); tail.material=coat; }
    for(let i=0;i<3;i++) part(chest,GEO.sph,brass,0.009,0.009,0.006,0.055,0.25-i*0.08,0.14); }
  if(L.dress&&!L.plain){ part(chest,GEO.box,white,0.08,0.03,0.02,0,0.44,0.1); for(let i=0;i<5;i++) part(chest,GEO.sph,mc(0xf0e8d8,0.5),0.007,0.007,0.005,0,0.38-i*0.06,0.126); }
  const shC=L.coat&&!L.dress?coat:(L.dress?mc(L.sleeve||L.bodice||L.dress,0.9):shirt);
  for(const sd of [-1,1]) part(chest,GEO.sph,shC,0.07,0.065,0.075,sd*0.175,0.42,0);
  part(chest,GEO.cyl,L.dress?white:white,0.058,0.045,0.058,0,0.5,0.005);
  if(L.apron) part(torso,GEO.box,mc(L.apron,0.95),0.33,0.72,0.015,0,0.1,0.135);
  if(L.bandana){ part(chest,GEO.cyl,mc(L.bandana,0.9),0.07,0.06,0.07,0,0.49,0.005); const tip=part(chest,GEO.cone,mc(L.bandana,0.9),0.05,0.09,0.02,0,0.43,0.07); tip.rotation.x=PI; }
  if(!L.dress){ part(torso,GEO.cyl,leather,0.185,0.045,0.128,0,0.065,0); part(torso,GEO.box,brass,0.03,0.03,0.01,0,0.065,0.13); }
  if(L.gunbelt){ part(torso,GEO.cyl,leather,0.19,0.05,0.133,0,0.0,0); cp(torso,0.035,0.12,mc(0x3a2414,0.6),0.2,-0.08,0.02); part(torso,GEO.box,mc(0x6a5a40,0.4,0.3),0.02,0.06,0.04,0.2,0.03,0.04); }
  if(L.badge){ const b=part(chest,GEO.cyl,mc(0xe0c870,0.3,0.8),0.022,0.006,0.022,-0.1,0.33,0.132); b.rotation.x=PI/2; }
  if(L.stripe && !L.dress) legs.forEach((lg,ix)=>part(lg,GEO.box,mc(L.stripe,0.8),0.012,0.62,0.02,(ix?1:-1)*0.072,-0.32,0));
  if(L.shoulder) for(const sd of [-1,1]) part(chest,GEO.box,mc(L.shoulder,0.4,0.6),0.09,0.02,0.06,sd*0.16,0.47,0);
  if(L.sash) part(torso,GEO.cyl,mc(L.sash,0.8),0.19,0.07,0.135,0,0.1,0);
  if(L.blanket){ const bm=mc(L.blanket,0.95); part(chest,GEO.taper,bm,0.222,0.4,0.158,0,0.13,0); part(chest,GEO.box,mc(L.blanketS||0xe8e0c8,0.9),0.226,0.045,0.162,0,0.05,0); part(torso,GEO.taperUp,bm,0.215,0.36,0.16,0,-0.1,0); }
  const arms=[], fores=[];
  for(const sd of [-1,1]){ const arm=new THREE.Group(); arm.position.set(sd*0.235,0.52,0); torso.add(arm);
    cp(arm,0.052,0.2,shC,0,-0.14,0); const fore=new THREE.Group(); fore.position.y=-0.29; arm.add(fore);
    cp(fore,0.045,0.18,shC,0,-0.12,0); part(fore,GEO.cyl,L.coat&&!L.dress?shirt:shC,0.046,0.03,0.046,0,-0.235,0);
    const hand=new THREE.Group(); hand.position.y=-0.285; fore.add(hand); part(hand,GEO.sph,skin,0.038,0.052,0.024,0,-0.01,0.004); const th=cp(hand,0.012,0.03,skin,-sd*0.028,0.0,0.014,0.4,sd*0.5);
    arms.push(arm); fores.push(fore); }
  if(L.chev) arms.forEach(a=>{ for(let i=0;i<3;i++){ const c=part(a,GEO.box,mc(L.stripe||0xc8a030,0.7),0.108,0.012,0.11,0,-0.1-i*0.02,0.0); c.rotation.z=0.0; } });
  const neck=part(torso,GEO.cyl,skin,0.048,0.1,0.046,0,0.66,0.0);
  const head=new THREE.Group(); head.position.y=0.66; torso.add(head);
  part(head,GEO.sphHi,skin,0.098,0.112,0.104,0,0.15,0);
  part(head,GEO.sphHi,skin,0.082,0.062,0.086,0,0.08,0.014);
  part(head,GEO.sph,skin,0.03,0.022,0.03,0,0.045,0.07);
  const nose=cp(head,0.014,0.03,skinD,0,0.125,0.1,-0.35,0); part(head,GEO.sph,skinD,0.016,0.012,0.014,0,0.107,0.105);
  for(const sd of [-1,1]){ part(head,GEO.sph,skin,0.012,0.03,0.018,sd*0.098,0.14,-0.005); part(head,GEO.sph,skinD,0.03,0.014,0.02,sd*0.05,0.107,0.072); }
  const eyes=[]; for(const sd of [-1,1]){ const eg=new THREE.Group(); eg.position.set(sd*0.036,0.152,0.087); head.add(eg); part(eg,GEO.sph,mc(0xf4f0e8,0.4),0.017,0.012,0.008,0,0,0); part(eg,GEO.sph,mc(L.eyes||pick([0x3a2a1a,0x2a3a5a,0x4a5a3a,0x2a1a10]),0.3),0.0085,0.0085,0.006,0,0,0.006); part(eg,GEO.sph,dark,0.004,0.004,0.003,0,0,0.0095); eyes.push(eg);
    const br=part(head,GEO.box,mc(L.brow||hairC,0.95),0.038,0.008,0.012,sd*0.037,0.173,0.093); br.rotation.z=-sd*0.12; }
  const mouth=part(head,GEO.box,lip,0.035,0.008,0.01,0,0.083,0.095);
  const nPl0=head.children.length;
  if(L.plume){ const pl=part(head,GEO.sphHi,mc(L.plume,0.9),0.025,0.11,0.035,0.07,0.25,-0.04); pl.rotation.z=-0.5; pl.rotation.x=-0.3; part(head,GEO.sph,mc(0xd8b040,0.4,0.6),0.018,0.018,0.018,0.065,0.18,-0.02); }
  const plumeParts=head.children.slice(nPl0);
  if(L.hairStyle==='braids'){ for(const sd of [-1,1]){ const br=part(head,GEO.cyl,hair,0.024,0.34,0.024,sd*0.088,-0.07,0.045); br.rotation.z=sd*0.08; part(head,GEO.sph,mc(L.braidTie||0xb03020,0.8),0.03,0.03,0.03,sd*0.09,-0.23,0.05); } }
  if(L.hairStyle==='bun'){ part(head,GEO.sphHi,hair,0.104,0.08,0.11,0,0.19,-0.006); part(head,GEO.sph,hair,0.1,0.09,0.09,0,0.13,-0.035); part(head,GEO.sph,hair,0.055,0.05,0.05,0,0.17,-0.12); }
  else { part(head,GEO.sphHi,hair,0.104,0.072,0.112,0,0.192,-0.006); part(head,GEO.sph,hair,0.097,0.08,0.085,0,0.13,-0.04); for(const sd of [-1,1]) part(head,GEO.box,hair,0.012,0.045,0.025,sd*0.096,0.13,0.03); }
  const fh=mc(L.beardC||hairC,0.95);
  if(L.beard==='mus') cp(head,0.012,0.055,fh,0,0.1,0.1,0,PI/2);
  if(L.beard==='walrus'){ cp(head,0.018,0.07,fh,0,0.098,0.098,0,PI/2); for(const sd of [-1,1]) cp(head,0.012,0.02,fh,sd*0.042,0.083,0.094,0,sd*0.3); }
  if(L.beard==='full'){ part(head,GEO.sph,fh,0.088,0.08,0.075,0,0.06,0.035); cp(head,0.014,0.06,fh,0,0.1,0.1,0,PI/2); }
  if(L.beard==='goatee'){ part(head,GEO.sph,fh,0.024,0.036,0.022,0,0.05,0.08); cp(head,0.01,0.05,fh,0,0.1,0.1,0,PI/2); }
  if(L.beard==='mutton'){ for(const sd of [-1,1]) part(head,GEO.sph,fh,0.03,0.06,0.04,sd*0.078,0.1,0.04); cp(head,0.012,0.06,fh,0,0.1,0.1,0,PI/2); }
  const nHead0=head.children.length;
  const hc=mc(L.hatC||0x3b2f25,0.9), band=mc(shade(L.hatC||0x3b2f25,0.55),0.8);
  if(L.hat==='stetson'){ part(head,GEO.disc,hc,0.215,0.012,0.235,0,0.22,0); part(head,GEO.ring,hc,0.21,0.12,0.23,0,0.228,0).rotation.x=PI/2; part(head,GEO.taperUp,hc,0.1,0.12,0.112,0,0.29,0); part(head,GEO.box,band,0.006,0.03,0.12,0,0.345,0); part(head,GEO.cyl,band,0.104,0.025,0.116,0,0.24,0); }
  else if(L.hat==='slouch'){ const b=part(head,GEO.disc,hc,0.2,0.01,0.205,0,0.215,0.01); b.rotation.x=0.12; part(head,GEO.sphHi,hc,0.104,0.085,0.112,0,0.255,0); part(head,GEO.cyl,band,0.103,0.02,0.11,0,0.235,0); }
  else if(L.hat==='bowler'){ part(head,GEO.disc,hc,0.145,0.01,0.155,0,0.215,0); part(head,GEO.ring,hc,0.143,0.09,0.152,0,0.22,0).rotation.x=PI/2; part(head,GEO.sphHi,hc,0.104,0.1,0.11,0,0.235,0); part(head,GEO.cyl,band,0.104,0.02,0.11,0,0.235,0); }
  else if(L.hat==='top'){ part(head,GEO.disc,hc,0.145,0.01,0.155,0,0.215,0); part(head,GEO.cyl,hc,0.094,0.2,0.098,0,0.32,0); part(head,GEO.cyl,band,0.096,0.03,0.1,0,0.24,0); }
  else if(L.hat==='sombrero'){ part(head,GEO.disc,hc,0.31,0.012,0.31,0,0.22,0); part(head,GEO.ring,hc,0.3,0.14,0.3,0,0.232,0).rotation.x=PI/2; part(head,GEO.cone,hc,0.1,0.18,0.1,0,0.31,0); }
  else if(L.hat==='cap'){ part(head,GEO.sphHi,hc,0.108,0.07,0.115,0,0.21,0); part(head,GEO.box,hc,0.13,0.01,0.07,0,0.2,0.11); }
  else if(L.hat==='kepi'){ const k2=part(head,GEO.taper,hc,0.105,0.115,0.112,0,0.265,-0.005); k2.rotation.x=-0.16; part(head,GEO.box,mc(0x111111,0.3),0.15,0.01,0.065,0,0.21,0.105).rotation.x=0.12; part(head,GEO.cyl,mc(0x111111,0.4),0.106,0.012,0.113,0,0.218,0); }
  else if(L.hat==='bonnet'){ part(head,GEO.sphHi,hc,0.135,0.145,0.135,0,0.165,-0.02); const br=part(head,GEO.disc,hc,0.14,0.012,0.08,0,0.2,0.1); br.rotation.x=1.2; for(const sd of [-1,1]) part(head,GEO.box,hc,0.012,0.12,0.012,sd*0.07,0.03,0.07); }
  else if(L.hat==='ladyhat'){ part(head,GEO.disc,hc,0.12,0.012,0.12,0,0.265,0.01); part(head,GEO.cyl,hc,0.07,0.06,0.07,0,0.295,0); part(head,GEO.sph,mc(0xa03a4a,0.8),0.03,0.03,0.03,0.06,0.315,0.03); }
  const hatParts=head.children.slice(nHead0);
  const blob=new THREE.Mesh(GEO.blob,blobMat); blob.rotation.x=-PI/2; blob.scale.setScalar(0.32*s); blob.position.y=0.02; root.add(blob);
  const props={};
  const handR=fores[1];
  props.broom=new THREE.Group(); part(props.broom,GEO.cyl,mc(0xb08a5a),0.015,1.3,0.015,0,0.05,0); part(props.broom,GEO.box,mc(0xc9a85a),0.2,0.25,0.05,0,-0.65,0); props.broom.position.set(0,-0.28,0.0); props.broom.rotation.x=0.4; handR.add(props.broom);
  props.hammer=new THREE.Group(); part(props.hammer,GEO.cyl,mc(0x8a6a4a),0.015,0.35,0.015,0,-0.1,0.05); part(props.hammer,GEO.box,mc(0x2a2a2a,0.4,0.7),0.05,0.06,0.13,0,-0.27,0.05); props.hammer.position.set(0,-0.28,0); props.hammer.rotation.x=PI/2; handR.add(props.hammer);
  props.glass=part(handR,GEO.cyl,mc(0xd8b070,0.15),0.03,0.09,0.03,0,-0.32,0.03);
  props.paper=part(fores[0],GEO.box,mc(0xf0e8d4),0.25,0.01,0.33,0.08,-0.3,0.08);
  props.fiddle=new THREE.Group(); part(props.fiddle,GEO.sph,mc(0x8a3a1a,0.35),0.1,0.04,0.18,0,0,0); part(props.fiddle,GEO.box,mc(0x1a1a1a),0.03,0.02,0.25,0,0.03,0.25); props.fiddle.position.set(-0.15,0.5,0.14); props.fiddle.rotation.set(0.3,0.6,0); torso.add(props.fiddle);
  props.cards=part(fores[0],GEO.box,mc(0xf4f0e6),0.07,0.01,0.1,0,-0.3,0.04);
  props.book=part(fores[0],GEO.box,mc(0x2a1a1a),0.14,0.03,0.2,0.05,-0.3,0.08);
  props.pole=new THREE.Group(); part(props.pole,GEO.cyl,mc(0x8a7a50),0.012,2.4,0.012,0,1.15,0); props.pole.position.set(0,-0.28,0.02); props.pole.rotation.x=0.5; handR.add(props.pole);
  props.rifle=new THREE.Group(); part(props.rifle,GEO.box,mc(0x4a2c18,0.5),0.045,1.05,0.065,0,0,0); part(props.rifle,GEO.cyl,mc(0x2a2a2a,0.35,0.8),0.013,0.5,0.013,0,0.75,0); part(props.rifle,GEO.box,mc(0x3a2a1a,0.5),0.055,0.22,0.1,0,-0.55,0); part(props.rifle,GEO.box,mc(0x5a5a5a,0.3,0.9),0.03,0.08,0.05,0,0.12,0.03); torso.add(props.rifle);
  props.bugle=new THREE.Group(); part(props.bugle,GEO.cone,brass,0.035,0.3,0.035,0,0,0).rotation.x=PI/2; props.bugle.position.set(0,-0.3,0.14); fores[1].add(props.bugle);
  props.spy=part(fores[0],GEO.cyl,mc(0x2a2a2a,0.4,0.5),0.03,0.24,0.03,0.06,-0.32,0.06); props.spy.rotation.x=PI/2;
  props.cue=new THREE.Group(); part(props.cue,GEO.cyl,mc(0xc8a060,0.5),0.012,1.4,0.012,0,0,0); props.cue.position.set(0,-0.3,0.35); props.cue.rotation.x=PI/2-0.2; fores[1].add(props.cue);
  props.pistol=new THREE.Group(); part(props.pistol,GEO.box,mc(0x222222,0.35,0.8),0.035,0.045,0.2,0,0,0.04); part(props.pistol,GEO.box,mc(0x5a3a20,0.6),0.03,0.09,0.04,0,-0.05,-0.04); props.pistol.position.set(0,-0.32,0.05); fores[1].add(props.pistol);
  for(const k in props) props[k].visible=false;
  return {root,body,hips,torso,chest,legs,shins,arms,fores,head,eyes,mouth,skirt,props,s,neck,hatParts,plumeParts,L};
}
