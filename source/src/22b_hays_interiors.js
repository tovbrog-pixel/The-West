/* =================== Hays City interiors: a rougher, hide-trade town, furnished room by room =================== */
// ---- small props used only in Hays ----
function buffaloHead(x,y,z,ry,s=1){ push(x,z,ry,y); box(0.55*s,0.7*s,0.06,0,-0.35*s,0,M.walnut);
  sph(0.33*s,0,0.02*s,0.22*s,M.leatherD,10,1.05,1.0,1.2); sph(0.36*s,0,0.18*s,0.12*s,M.leather,10,1.25,0.85,1.0); sph(0.24*s,0,-0.14*s,0.48*s,M.leatherD,10,0.85,0.85,1.0); sph(0.12*s,0,-0.2*s,0.66*s,M.dark,8,1.2,0.8,0.8);
  sph(0.15*s,0,-0.42*s,0.4*s,M.leatherD,8,1,1.7,0.8); for(const sx of [-1,1]){ cylC(0.05*s,0.26*s,sx*0.3*s,0.16*s,0.26*s,M.black,0,0,sx*1.2,6,0.012*s); sph(0.035*s,sx*0.13*s,0.0,0.52*s,M.black,6); } pop(); }
function skullAt(x,y,z,ry,s=1){ push(x,z,ry,y); sph(0.2*s,0,0,0,M.cream,8,1.0,0.8,1.4); sph(0.1*s,0,-0.05*s,0.28*s,M.cream,8,1,0.7,1); for(const sx of [-1,1]) cylC(0.035*s,0.22*s,sx*0.2*s,0.06*s,-0.05*s,M.black,0,0,sx*1.3,6,0.01*s); pop(); }
function hideOnWall(x,y,z,ry,w=1.4,h=1.8){ push(x,z,ry,y); box(w,h,0.03,0,0,0,M.leatherD); box(w*0.8,h*0.85,0.035,0,h*0.06,0,M.leather); for(const sx of [-1,1]) for(const sy of [0.05,0.95]) box(0.25,0.06,0.04,sx*w*0.5,h*sy,0,M.leatherD); pop(); }
function hideRug(x,z,ry){ push(x,z,ry); box(1.7,0.015,2.3,0,0,0,M.leatherD); box(1.4,0.02,2.0,0,0,0,M.leather); pop(); }
function cotAt(x,z,ry,blanket){ push(x,z,ry); box(0.85,0.32,2.0,0,0.06,0,M.oak); box(0.8,0.12,1.95,0,0.36,0,M.canvasD); box(0.84,0.05,1.4,0,0.47,0.25,blanket||BLANKET); sph(0.2,0,0.52,-0.75,M.cream,8,1.4,0.45,0.8); pop(); const c=Math.abs(Math.cos(ry)), s=Math.abs(Math.sin(ry)); col(x-(c*0.45+s*1.0),z-(s*0.45+c*1.0),x+(c*0.45+s*1.0),z+(s*0.45+c*1.0)); return [x+Math.sin(ry)*0.85,z+Math.cos(ry)*0.85,ry]; }
function keg(x,z,y=0,side=false){ if(side){ push(x,z,0,y); cylC(0.24,0.6,0,0.24,0,M.oak,PI/2,0,0,10,0.24); for(const k of [-0.2,0.2]) cylC(0.25,0.03,0,0.24,k,M.iron,PI/2,0,0,10); pop(); } else { cyl(0.24,0.6,x,y,z,M.oak,10,0.22); for(const k of [0.1,0.48]) cyl(0.25,0.03,x,y+k,z,M.iron,10); } }
function signIn(t,s,w,hh,x,y,z,ry,bg='#e9dfc4',fg='#2a1a10'){ texPanel(signTex(t,s,512,Math.round(512*hh/w),bg,fg),w,hh,x,y,z,ry); }
function plantPot(x,z){ cyl(0.16,0.3,x,0,z,M.red,10,0.12); sph(0.3,x,0.55,z,M.leaf||M.sage,8,1,0.9,1); }
function hangingPots(x,z,y){ for(let i=0;i<4;i++){ cyl(0.012,0.25,x-0.45+i*0.3,y-0.25,z,M.iron,4); cyl(0.11+i*0.015,0.14,x-0.45+i*0.3,y-0.42,z,i%2?M.copper||M.brass:M.iron,10,0.1+i*0.015); } box(1.2,0.04,0.04,x,y,z,M.iron); }
function plat(){ return ctex(256,256,(g,w,h)=>{ g.fillStyle='#ece2c4'; g.fillRect(0,0,w,h); g.strokeStyle='#5a4a32'; g.lineWidth=1; for(let i=0;i<=12;i++){ g.beginPath(); g.moveTo(14+i*19,14); g.lineTo(14+i*19,242); g.stroke(); g.beginPath(); g.moveTo(14,14+i*19); g.lineTo(242,14+i*19); g.stroke(); } g.fillStyle='rgba(160,60,40,.35)'; for(let k=0;k<26;k++){ const i=(Math.random()*12)|0, j=(Math.random()*12)|0; g.fillRect(15+i*19,15+j*19,18,18); } g.strokeStyle='#3a5a8a'; g.lineWidth=3; g.beginPath(); g.moveTo(0,170); g.bezierCurveTo(80,140,140,210,256,160); g.stroke(); g.fillStyle='#2a1a10'; g.font='14px Georgia'; g.fillText('T. 13 S.  R. 18 W.',70,10+0); }); }
const HPOSTERS=[["WANTED","Jack Breen, horse thief. $500. Apply to A. Lyle, Deputy Sheriff, Hays City."],["MULES STOLEN","Six mules, branded HR on the left shoulder. $10 each on return. Rath & Hollis."],["NOTICE TO HUNTERS","No hides will be bought that are cut, tainted or wormy. Rath & Hollis."],["GRAND BALL","At the Varieties Saturday. Miss Belle Ransom will sing. Ladies free."],["KANSAS PACIFIC","Hides shipped East at reduced rates. Apply to W. Pruitt, Agent."],["ORDINANCE","Discharging firearms in the town limits, fine $10. By order, Ellis County."]];

// ---- SHAMROCK SALOON: long bar, faro, billiards, and Rourke's room at the back ----
INT.h_shamrock=(b,S,w,d,h)=>{ const E=w/2;
  push(3.9,7.6,PI/2); counter(9.2,0.7,1.15,M.walnut,M.oak); pop(); cylC(0.03,9.2,3.4,0.18,7.6,M.brass,PI/2,0,0,8); for(let z=3.4;z<12;z+=1.15) box(0.03,0.18,0.03,3.4,0,z,M.brass);
  for(let i=0;i<7;i++) cyl(0.035,0.11,3.85,1.15,3.6+i*1.2,M.glass,8); cyl(0.04,0.28,3.9,1.15,6.1,BOTTLES[1],8); box(0.4,0.02,0.3,3.9,1.15,9.0,M.paper);
  push(E-0.35,7.6,-PI/2); box(8.4,1.0,0.5,0,0,0,M.walnut); box(8.6,0.05,0.55,0,1.0,0,M.walnut); box(7.6,1.3,0.03,0,1.2,-0.22,M.mirror); for(const x of [-4.0,-1.3,1.3,4.0]) box(0.16,1.5,0.12,x,1.05,-0.18,M.walnut); box(8.6,0.25,0.4,0,2.55,-0.1,M.walnut); goodsOn(8.0,1.05,0.35,'bottles'); box(7.6,0.03,0.25,0,1.7,-0.1,M.walnut); goodsOn(7.4,1.73,0.2,'bottles'); pop(); col(E-0.65,3.4,E,11.8);
  buffaloHead(E-0.2,3.4,7.6,-PI/2,1.1); push(E-0.18,5.0,-PI/2,3.0); boxC(1.3,0.06,0.06,0,0,0.02,M.walnut); boxC(0.9,0.04,0.04,0.25,0.03,0.04,M.iron); pop();
  signIn('NO TRUST','Cash or Hides Only',1.0,0.45,E-0.17,3.0,10.6,-PI/2);
  // faro layout, card tables
  push(-3.6,8.6); table(1.6,1.0,M.walnut,M.felt); for(let i=0;i<13;i++) box(0.06,0.005,0.09,-0.65+i*0.11,0.76,0.12,M.paper); box(0.2,0.12,0.12,0,0.76,-0.3,M.brass); for(let i=0;i<6;i++) cyl(0.02,0.012*(1+i%3),0.4+i*0.05,0.76,-0.25,pick([M.trimR,M.white,M.trimB]),8); pop(); col(-4.4,8.1,-2.8,9.1);
  seat(-3.6,9.35,PI,M.walnut); seat(-3.6,7.85,0); seat(-2.6,8.6,-PI/2);
  const AV=[1.4,11.5]; S.faro=[-3.6,9.35,PI,'in',{seat:1,via:[AV,[-3.6,11.5]]}]; S.faro1=[-3.6,7.85,0,'in',{seat:1}]; S.faro2=[-2.6,8.6,-PI/2,'in',{seat:1}];
  const two=(p,x,z)=>{ tableSet(S,p,x,z,null,2); seat(x+0.72,z,-PI/2); S[p+'2']=[x+0.72,z,-PI/2,'in',{seat:1}]; };
  two('tA',-3.6,4.2); two('tB',-3.6,13.0); tableSet(S,'tC',-0.6,6.6,null); tableSet(S,'tD',-0.6,10.2,null);
  S.tB1[4].via=[AV,[-5.6,11.5],[-5.6,13.9]]; S.tB0[4].via=[AV,[-3.6,11.5]]; S.tB2[4].via=[AV,[-2.2,11.6]]; S.tC1[4].via=[[1.4,7.6]]; S.tD0[4].via=[[1.4,8.6]]; S.tD1[4].via=[AV]; S.tD3[4].via=[AV]; S.tD2[4].via=[AV,[-1.6,11.5]];
  // billiard table under a twin-shaded lamp
  push(-0.6,14.5); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.14,0.72,0.14,sx*1.15,0,sz*0.6,M.walnut); box(2.6,0.14,1.4,0,0.66,0,M.walnut); box(2.34,0.02,1.14,0,0.8,0,M.felt); for(const sz of [-0.62,0.62]) box(2.6,0.06,0.16,0,0.8,sz,M.walnut); for(const sx of [-1.24,1.24]) box(0.16,0.06,1.4,sx,0.8,0,M.walnut);
    for(const [px,pz] of [[-1.15,-0.55],[0,-0.57],[1.15,-0.55],[-1.15,0.55],[0,0.57],[1.15,0.55]]) cyl(0.05,0.02,px,0.81,pz,M.black,8);
    for(let i=0;i<7;i++) sph(0.03,0.4+(i%3)*0.07,0.85,-0.1+Math.floor(i/3)*0.07,pick([M.trimR,M.white,M.trimY,M.trimB,M.black]),8); sph(0.03,-0.6,0.85,0.05,M.white,8); boxC(1.45,0.025,0.025,-0.2,0.86,0.2,M.oak,0,0.3,0); pop(); col(-1.95,13.75,0.75,15.25);
  box(1.6,0.04,0.04,-0.6,h-0.8,14.5,M.iron); for(const x of [-1.2,0]){ cyl(0.012,0.6,-0.6+x+0.6,h-0.8-0.6,14.5,M.iron,4); cyl(0.22,0.14,-0.6+x+0.6,h-1.55,14.5,M.trimG,10,0.08); } LAMPS.push(W(-0.6,14.5,h-1.6));
  push(-E+0.16,14.5,PI/2); box(0.9,0.06,0.12,0,0.6,0,M.walnut); box(0.9,0.06,0.12,0,1.5,0,M.walnut); for(let i=0;i<5;i++) boxC(0.025,1.4,0.025,-0.35+i*0.18,1.05,0.05,M.oak); pop();
  S.pool1=[-0.6,13.15,0,'in',{via:[AV]}]; S.pool2=[-0.6,15.85,PI,'in',{via:[AV,[1.0,15.0]]}];
  // stove corner
  stove(1.6,16.2,h); seat(0.85,16.2,PI/2,M.oak); seat(1.6,15.4,0,M.oak); S.stove1=[0.85,16.2,PI/2,'in',{seat:1,via:[AV,[1.1,15.5]]}]; S.stove2=[1.6,15.4,0,'in',{seat:1,via:[AV]}];
  // bar patrons, barkeeps
  for(let i=0;i<8;i++) S['pat'+(i+1)]=[3.0,3.6+i*1.1,PI/2,'in']; for(const z of [5.2,8.5,11.6]) spittoon(2.75,z);
  const bv={via:[[2.6,13.0],[5.2,12.9]]}; S.bar=[5.25,5.6,-PI/2,'in',bv]; S.bar2=[5.25,9.6,-PI/2,'in',bv]; S.sweep=[-1.8,3.0,0,'in'];
  // west wall: hides, a painting, the shotgun rule
  hideOnWall(-E+0.17,1.4,6.4,PI/2,1.3,1.6); picture(-E+0.12,2.2,10.6,PI/2,1.4,0.9); signIn('GENTS','Check your Sharps at the bar',1.1,0.5,-E+0.17,2.1,2.6,PI/2);
  for(const z of [4,8,12]) lamp(-1.2,z,h-0.3); lamp(4.6,6,h-0.3); hideRug(-1.0,2.6,0.2);
  box(1.0,0.9,0.45,2.6,0,1.0,M.walnut); box(0.96,0.4,0.42,2.6,0.92,1.0,M.glass); for(let i=0;i<6;i++) cylC(0.02,0.14,2.25+i*0.13,0.98,1.0,M.leatherD,PI/2,0,0,6); col(2.1,0.75,3.1,1.25);
  // Rourke's back room: a cot, the stock, the strongbox
  upWall('x',-E+0.15,E-0.15,17.0,0,h-0.05,[-5.2],M.wpGreen,M.trim); COLY=b.upper?[-1,F+b.upper.U-0.2]:null;
  const bed=cotAt(-1.0,18.6,-PI/2,lam(0x2a5a2a)); S.roomB1=[bed[0],bed[1],bed[2],'in',{lie:1,sh:0.46,via:[[-5.9,3.0],[-5.9,16.3],[-5.2,17.8]]}]; push(-6.3,d-0.45,PI); box(0.6,0.75,0.4,0,0,0,M.oak); cyl(0.15,0.07,0,0.78,0,M.cream,12,0.18); pop(); col(-6.6,d-0.65,-6.0,d-0.25); for(let i=0;i<3;i++) cyl(0.012,0.18,-E+0.25,1.6,17.6+i*0.4,M.iron,4); hat(-E+0.3,1.75,17.6,M.dark); box(0.04,0.8,0.5,-E+0.2,0.9,18.4,M.leatherD);
  for(let i=0;i<4;i++) keg(2.2+i*0.6,d-0.6); for(let i=0;i<3;i++) crate(2.5+i*0.6,17.6,0.5); crate(2.8,17.6,0.45,0.42); col(1.9,d-0.9,4.6,d-0.3);
  push(E-0.6,18.6,-PI/2); box(0.8,0.6,0.55,0,0,0,M.iron); box(0.82,0.04,0.57,0,0.6,0,M.ironL); cylC(0.05,0.03,0,0.35,0.29,M.brass,PI/2,0,0,10); pop(); col(E-0.95,18.15,E-0.15,19.05);
  S.back=[3.0,18.6,0,'hide']; };

// ---- GIBBS HOUSE: desk, parlor, one long boarding-house table, kitchen, Mrs. Gibbs's room; lodgers' rooms upstairs ----
INT.h_hotel=(b,S,w,d,h)=>{ const E=w/2, CY=()=>{ COLY=[-1,F+b.upper.U-0.2]; };
  push(4.6,4.0,0); counter(4.4,0.6,1.05,M.walnut,M.oak); pop(); box(0.5,0.05,0.35,4.0,1.05,4.0,M.paper); cyl(0.05,0.05,5.2,1.05,4.0,M.brass,8); sph(0.05,5.2,1.12,4.0,M.brass,8);
  push(4.6,6.3,PI,0); box(2.2,1.0,0.08,0,1.4,0,M.walnut); for(let r=0;r<3;r++) for(let c=0;c<6;c++){ box(0.32,0.28,0.04,-0.85+c*0.34,1.45+r*0.31,0.05,M.dark); if((r+c)%3) box(0.03,0.08,0.02,-0.85+c*0.34,1.5+r*0.31,0.08,M.brass); } pop();
  S.desk=[4.6,5.0,PI,'in',{via:[[1.8,5.0]]}]; const DV=[[-1.5,5.6],[-1.5,7.2]], WV=[...DV,[-3.3,7.6],[-3.3,10.9]]; S.guest=[4.6,3.0,0,'in'];
  // parlor: horsehair sofa, armchair, antelope head, stove
  push(-E+0.55,3.0,PI/2); box(1.9,0.42,0.75,0,0,0,M.velvet||M.trimR); box(1.9,0.55,0.15,0,0.42,-0.33,M.velvet||M.trimR); for(const sx of [-1,1]) box(0.15,0.25,0.75,sx*0.95,0.42,0,M.walnut); pop(); col(-E+0.15,2.0,-E+0.95,4.0);
  S.lobby1=[-E+0.75,2.6,PI/2,'in',{seat:1}]; S.lobby2=[-E+0.75,3.4,PI/2,'in',{seat:1}]; seat(-4.6,5.3,PI,M.walnut); S.lobby3=[-4.6,5.3,PI,'in',{seat:1}];
  push(-4.0,3.0); table(0.6,0.6,M.walnut,M.cream,0.7); pop(); cyl(0.06,0.25,-4.0,0.7,3.0,M.lampGlass,8); col(-4.3,2.7,-3.7,3.3); plantPot(-1.2,0.8); plantPot(2.0,0.8);
  stove(0.8,5.5,h); push(-E+0.17,3.0,PI/2,2.6); sph(0.14,0,0,0.12,M.tan,8,1,1.1,1.4); for(const sx of [-1,1]) cylC(0.02,0.3,sx*0.08,0.2,0.1,M.black,0.3,0,sx*0.2,5); pop(); picture(-0.2,2.1,0.13,0,0.6,0.45); clock(E-0.12,1.9,1.4,-PI/2);
  signIn('ROOMS','Up the back stair. Ring for Mrs. Gibbs.',0.9,0.42,3.2,1.85,6.33,PI);
  wall('x',-E+0.15,E-0.15,6.4,0.12,0,h,[{a0:-2.3,a1:-0.7,y0:0,y1:2.5,door:true}],M.wpGreen);
  // dining room: one long table, twelve chairs
  push(0.5,9.3); table(6.0,1.1,M.walnut,M.cream); for(let i=0;i<6;i++){ cyl(0.11,0.015,-2.5+i*1.0,0.75,-0.3,M.cream,12); cyl(0.11,0.015,-2.5+i*1.0,0.75,0.3,M.cream,12); } cyl(0.09,0.22,0,0.75,0,M.white,10,0.07); cyl(0.07,0.25,-1.5,0.75,0,M.brass,8,0.04); cyl(0.07,0.25,1.6,0.75,0,M.brass,8,0.04); pop(); col(-2.5,8.75,3.5,9.85);
  for(let i=0;i<6;i++){ const x=-2.0+i; seat(x,10.15,PI,M.walnut); seat(x,8.45,0,M.walnut); S['dine'+(i+1)]=[x,10.15,PI,'in',{seat:1,via:WV}]; S['dine'+(i+7)]=[x,8.45,0,'in',{seat:1,via:DV}]; }
  push(E-0.4,9.3,-PI/2); box(2.0,0.9,0.5,0,0,0,M.walnut); box(2.05,0.04,0.55,0,0.9,0,M.oak); for(let i=0;i<5;i++) cyl(0.11,0.02,-0.7+i*0.35,0.92,0,M.cream,12); box(1.8,0.9,0.05,0,1.2,-0.22,M.walnut); for(let i=0;i<8;i++) cylC(0.12,0.02,-0.8+i*0.23,1.5,-0.18,M.cream,PI/2-0.2,0,0,12); pop(); col(E-0.7,8.3,E-0.1,10.3);
  S.serve=[4.4,9.3,-PI/2,'in',{via:[...DV,[4.4,7.4]]}]; S.serve2=[-3.4,9.3,PI/2,'in',{via:[...DV,[-3.4,7.6]]}]; picture(-E+0.12,2.2,9.3,PI/2,1.0,0.7); lamp(0.5,9.3,h-0.4); lamp(-3,3,h-0.4); lamp(3,3,h-0.4);
  // kitchen and Mrs. Gibbs's room behind
  upWall('x',-E+0.15,E-0.15,12.2,0,h-0.05,[-4.0,4.0],M.wpGreen,M.trim); upWall('z',12.2,d-0.15,0.5,0,h-0.05,[],M.plaster,M.trim); CY();
  push(5.6,d-0.55,PI); box(1.6,0.85,0.75,0,0,0,M.iron); box(1.65,0.04,0.8,0,0.85,0,M.ironL); for(const x of [-0.45,0.05,0.5]) cyl(0.15,0.15,x,0.89,0.05,M.iron,10,0.13); box(0.3,0.5,0.3,0.6,0.85,-0.2,M.iron); cyl(0.08,h-1.4,0.6,1.35,-0.2,M.iron,8); box(0.25,0.18,0.03,-0.4,0.3,0.39,M.fireGlow); pop(); col(4.8,d-0.95,6.4,d-0.15);
  push(2.4,14.0); table(1.5,0.8,M.pine); box(0.5,0.04,0.35,-0.3,0.74,0,M.board); sph(0.1,0.3,0.8,0.1,M.cream,8,1.4,0.5,1); pop(); col(1.65,13.6,3.15,14.4); hangingPots(4.4,13.0,h-0.6); barrel(1.3,d-0.5); push(E-0.35,13.8,-PI/2); shelves(2.0,1.9,0.4,M.walnut,'mixed',3); pop(); col(E-0.6,12.8,E-0.1,14.8);
  S.kitchen=[5.6,d-1.35,0,'in',{via:[...WV,[4.0,11.4],[4.0,12.9]]}];
  const gb=bedroom(-E+0.15,12.3,0.4,d-0.15,0,'x0',77,{avoid:[[-4.0,12.3],[-E+2.55,14.07]]}); CY(); S.room1=[gb[0],gb[1],gb[2],'in',{lie:1,sh:0.56,via:[...WV,[-4.0,11.4],[-4.0,12.9]]}]; lamp(-3,14.2,h-0.4); lamp(3.5,14.2,h-0.4);
  S.back=[3.0,15.0,0,'hide',{via:[...WV,[4.0,11.4],[4.0,12.9]]}];
  // front porch benches on the walk
  for(const x of [-4.6,4.4]){ push(x,-0.45,PI,-F+0.3); bench(1.7,M.weather2,true); pop(); }
  S.porch1=[-5.1,-0.45,PI,'out',{seat:1}]; S.porch2=[-4.1,-0.45,PI,'out',{seat:1}]; S.porch3=[4.4,-0.45,PI,'out',{seat:1}]; };
// the lodgers' floor: a hall from the back stair door to the front, five rooms off it
function upperLodging(b,S,w,d,U,xd,OUT,inner,trim){ const E=w/2, xa=xd-0.75, xb=xd+0.75;
  const r1=v=>Math.round(v*10)/10, h2=r1(d/2), t1=r1(d/3), t2=r1(2*d/3);
  upWall('z',0.15,d-0.15,xa,U,U+2.9,[r1(d/4),r1(3*d/4)],inner,trim); upWall('z',0.15,d-0.15,xb,U,U+2.9,[r1(d/6),h2,r1(5*d/6)],inner,trim);
  upWall('x',-E+0.15,xa,h2,U,U+2.9,[],inner,trim); upWall('x',xb,E-0.15,t1,U,U+2.9,[],inner,trim); upWall('x',xb,E-0.15,t2,U,U+2.9,[],inner,trim);
  const rooms=[['room2',-E+0.15,0.15,xa,h2,'x0',r1(d/4)],['room3',-E+0.15,h2,xa,d-0.15,'x0',r1(3*d/4)],['room4',xb,0.15,E-0.15,t1,'x1',r1(d/6)],['room5',xb,t1,E-0.15,t2,'x1',h2],['room6',xb,t2,E-0.15,d-0.15,'x1',r1(5*d/6)]];
  rooms.forEach(([nm,x0,z0,x1,z1,bw,zc],i)=>{ const side=bw==='x0'?xa:xb; const B=bedroom(x0,z0,x1,z1,U,bw,91+i*13,{avoid:[[side,zc],[bw==='x0'?x0+2.4:x1-2.4,(z0+z1)/2]]}); S[nm]=[B[0],B[1],B[2],'out',{lie:1,sh:0.56,lvl:U,via:[...OUT,[xd,zc],[side+(bw==='x0'?-0.9:0.9),zc]]}]; });
  push(0,0,0,U); box(1.0,0.012,d-1.2,xd,0,d/2,M.rug); lamp(xd,4,2.6); lamp(xd,11,2.6); pop(); }

// ---- RATH & HOLLIS: two counters, Sharps rifles, powder and lead, a hide press and the office safe ----
INT.h_rath=(b,S,w,d,h)=>{ const E=w/2, CY=()=>{ COLY=[-1,F+b.upper.U-0.2]; };
  push(-4.6,7.5,PI/2); counter(8,0.7,1.0,M.walnut,M.oak); pop(); push(-E+0.3,7.5,PI/2); shelves(9,2.6,0.4,M.dark,'mixed',5); pop(); col(-E,2.9,-E+0.55,12.1);
  for(let i=0;i<3;i++) box(0.45,0.35,0.35,-4.6,1.0,4.5+i*1.8,pick(GOODS)); box(0.5,0.03,0.4,-4.6,1.0,9.6,M.paper);
  push(4.6,6.5,-PI/2); counter(7,0.7,1.0,M.walnut,M.oak); pop(); push(E-0.2,6.5,-PI/2); rifleRack(5.5); pop(); col(E-0.35,3.7,E,9.3); for(let i=0;i<3;i++) box(0.5,0.14,0.35,4.6,1.0,4.2+i*1.5,M.leather);
  for(let i=0;i<4;i++) keg(E-0.45,10.4+i*0.55); for(let i=0;i<6;i++) box(0.4,0.12,0.1,E-0.5,0.85+i*0.13,12.8,M.ironL); signIn('SHARPS RIFLES','Big Fifty .50-70 · $65',1.2,0.5,E-0.17,2.9,6.5,-PI/2); signIn('POWDER','Keep Fire Away',0.7,0.3,E-0.17,1.6,11.2,-PI/2,'#c03020','#f6efd8');
  S.clerkL=[-5.6,6.0,PI/2,'in',{via:[[-3.6,12.3],[-5.6,12.3]]}]; S.shelfL=[-5.6,9.6,PI/2,'in',{via:[[-3.6,12.3],[-5.6,12.3]]}]; const EV2=[2.0,4.0]; S.clerkR=[5.6,6.5,-PI/2,'in',{via:[EV2,[3.6,11.0],[5.6,10.3]]}];
  S.custL=[-3.5,6.0,-PI/2,'in']; S.cust3=[-3.5,8.6,-PI/2,'in']; S.custR=[3.5,6.5,PI/2,'in',{via:[EV2]}]; S.cust4=[3.5,9.0,PI/2,'in',{via:[EV2]}];
  // the island: flour, coffee, bacon sides, a stack of buffalo robes
  for(let i=0;i<6;i++) sack(-0.4+(i%2)*0.5,6.2+Math.floor(i/2)*0.7,0,PI/2); sack(-0.15,6.6,0.3,PI/2); sack(-0.15,7.3,0.3,PI/2); barrel(0.5,8.6); barrel(-0.3,8.6); for(let i=0;i<6;i++) box(1.2,0.08,1.6,0.1,i*0.08,10.0,i%2?M.leatherD:M.leather); col(-0.8,5.8,0.9,10.9);
  box(0.06,0.06,8,0.1,h-0.6,7.5,M.iron); for(let i=0;i<7;i++){ const z=4.5+i; cyl(0.012,0.35,0.1,h-0.95,z,M.iron,4); if(i%2) lantern(0.1,h-1.2,z); else cyl(0.15,0.22,0.1,h-1.2,z,M.tin,10,0.12); }
  // stove and the cracker-barrel chairs
  stove(1.4,12.0,b.upper.U); seat(0.6,12.0,PI/2); seat(1.4,12.8,PI); seat(2.2,12.0,-PI/2); barrel(0.6,13.0); S.stove1=[0.6,12.0,PI/2,'in',{seat:1,via:[[-1.4,11.4]]}]; S.stove2=[1.4,12.8,PI,'in',{seat:1,via:[EV2,[2.8,11.4],[2.6,13.0]]}]; S.stove3=[2.2,12.0,-PI/2,'in',{seat:1,via:[EV2]}];
  // back: hide press, scale, bundled hides
  push(3.6,15.6); for(const sx of [-1,1]) box(0.25,2.6,0.25,sx*0.9,0,0,M.oak); box(2.1,0.3,0.3,0,2.6,0,M.oak); cyl(0.07,1.0,0,1.6,0,M.iron,8); boxC(1.2,0.06,0.06,0,2.2,0,M.iron,0,0.6,0); box(1.6,0.12,1.2,0,0.6,0,M.oak); for(let i=0;i<5;i++) box(1.5,0.08,1.1,0,0.72+i*0.08,0,i%2?M.leather:M.leatherD); box(1.6,0.12,1.2,0,1.12,0,M.oak); pop(); col(2.5,15.3,4.7,15.9);
  push(6.2,13.6); box(1.0,0.12,1.0,0,0,0,M.iron); box(0.1,1.6,0.1,-0.45,0,-0.45,M.iron); box(0.8,0.05,0.05,-0.05,1.55,-0.45,M.brass); pop(); col(5.7,13.1,6.7,14.1);
  for(let i=0;i<3;i++){ push(5.8,16.4+i*0.0,0,i*0.4); box(1.5,0.4,1.0,0,0,0,M.leatherD); for(const x of [-0.5,0.5]) box(0.04,0.42,1.02,x,0,0,M.canvasD); pop(); } col(5.0,15.9,6.6,16.9);
  // Hollis's office in the back west corner, with the safe the hunters' money sleeps in
  upWall('x',-E+0.15,-2.6,13.0,0,b.upper.U-0.25,[-4.4],M.plaster,M.trim); upWall('z',13.0,d-0.15,-2.6,0,b.upper.U-0.25,[],M.plaster,M.trim); CY();
  push(-E+0.55,15.0,PI/2); desk(1.4,0.7); pop(); seat(-E+1.35,15.0,-PI/2,M.walnut); S.office=[-E+1.35,15.0,-PI/2,'in',{seat:1,via:[[-4.4,12.3],[-4.4,13.7]]}];
  push(-3.3,d-0.6,PI); box(0.9,1.2,0.7,0,0,0,M.iron); box(0.92,0.06,0.72,0,1.2,0,M.ironL); cylC(0.08,0.03,0,0.75,0.36,M.brass,PI/2,0,0,12); box(0.5,0.03,0.02,0,1.05,0.36,M.brass); signIn('RATH & HOLLIS','',0.6,0.15,0,0.45,0.37,0); pop(); col(-3.8,d-0.95,-2.8,d-0.25);
  S.safe=[-3.3,d-1.4,0,'in',{via:[[-4.4,12.3],[-4.4,13.7]]}]; texPanel(plat(),1.0,1.0,-E+0.17,1.9,16.4,PI/2); lamp(-4.6,15.2,b.upper.U-0.5);
  for(const z of [4,8]) lamp(-2,z,b.upper.U-0.4); lamp(3,6.5,b.upper.U-0.4); hideRug(1.6,2.4,0.3);
  S.store=[-4.2,14.5,0,'in',{via:[[-4.4,12.3],[-4.4,13.7]]}]; S.porch1=[-6.2,-0.45,PI,'out',{seat:1}]; push(-6.2,-0.45,PI,-F+0.3); bench(1.4,M.weather2,false); pop(); S.porch2=[-6.7,-0.45,PI,'out',{seat:1}]; S.walkS=[4.5,-1.4,PI,'out'];
  S.back=[0,15.5,0,'hide']; };

// ---- DUTCH ANNIE'S: two long hunters' tables, a counter with the pie safe, a big range ----
INT.h_cafe=(b,S,w,d,h)=>{ const E=w/2;
  for(const [p,x] of [['tA',-2.4],['tB',2.4]]){ push(x,5.6); box(0.9,0.05,6.0,0,0.7,0,M.pine); for(const sz of [-2.6,0,2.6]) box(0.8,0.7,0.08,0,0,sz,M.pine); for(let i=0;i<5;i++){ cyl(0.11,0.015,-0.22,0.73,-2.4+i*1.2,M.cream,12); cyl(0.11,0.015,0.22,0.73,-2.4+i*1.2,M.cream,12); cyl(0.04,0.09,-0.05,0.73,-2.0+i*1.2,M.tin,8); } cyl(0.05,0.2,0,0.73,0,M.trimR,8); pop(); col(x-0.45,2.6,x+0.45,8.6);
    for(const sx of [-1,1]){ push(x+sx*0.72,5.6,PI/2); bench(6.0,M.pine,false); pop(); for(let i=0;i<5;i++){ const z=3.2+i*1.2, outer=Math.sign(x)===sx, ox=x+sx*1.7; S[p+(sx<0?i:i+5)]=[x+sx*0.72,z,sx<0?PI/2:-PI/2,'in',{seat:1,via:outer?[[Math.sign(x)*1.0,2.0],[ox,2.0],[ox,z]]:[]}]; } } }
  push(1.9,10.0,0); counter(5.6,0.6,1.0,M.walnut,M.oak); pop(); push(3.4,10.0); box(0.7,0.7,0.4,0,1.0,0,M.walnut); box(0.6,0.55,0.02,0,1.08,0.21,M.tin); pop(); cyl(0.17,0.55,1.0,1.0,10.0,M.brass,10,0.14); sph(0.1,1.0,1.6,10.0,M.brass,8); for(let i=0;i<4;i++) cyl(0.04,0.08,-0.2+i*0.2,1.0,9.85,M.tin,8);
  signIn('BILL OF FARE','Buffalo hump 50¢ · Tongue 50¢ · Kuchen 10¢',1.6,0.7,-2.6,2.0,13.83,PI,'#2a2a28','#ece6d0');
  // kitchen
  push(2.6,d-0.55,PI); box(2.0,0.85,0.8,0,0,0,M.iron); box(2.05,0.04,0.85,0,0.85,0,M.ironL); for(const x of [-0.6,0,0.6]) cyl(0.18,0.2,x,0.89,0.05,M.iron,10,0.15); cyl(0.2,0.35,-0.6,0.9,0.05,M.copper||M.brass,10,0.18); box(0.3,0.5,0.3,0.7,0.85,-0.25,M.iron); cyl(0.09,h-1.4,0.7,1.35,-0.25,M.iron,8); box(0.4,0.2,0.03,-0.3,0.3,0.42,M.fireGlow); pop(); col(1.55,d-0.98,3.65,d-0.15);
  push(-2.6,12.2); table(1.6,0.8,M.pine); box(0.6,0.04,0.4,-0.3,0.74,0,M.board); sph(0.12,0.35,0.8,0,M.cream,8,1.4,0.5,1.0); cyl(0.12,0.08,0.2,0.74,-0.25,M.cream,10,0.14); pop(); col(-3.4,11.8,-1.8,12.6);
  push(-E+0.35,12.4,PI/2); box(1.8,1.9,0.45,0,0,0,M.walnut); box(1.85,0.04,0.5,0,0.9,0,M.oak); for(let r=0;r<3;r++) for(let i=0;i<7;i++) cylC(0.1,0.02,-0.75+i*0.25,1.15+r*0.3,-0.15,pick([M.cream,M.trimB,M.cream]),PI/2-0.2,0,0,10); pop(); col(-E,11.4,-E+0.6,13.4);
  barrel(-0.4,d-0.5); barrel(0.2,d-0.5,M.oak); hangingPots(2.6,12.4,h-0.5); clock(E-0.12,2.0,6.0,-PI/2); push(E-0.15,8.6,-PI/2,2.5); box(1.4,0.05,0.2,0,0,0.08,M.walnut); for(let i=0;i<6;i++) cyl(0.06,0.18,-0.55+i*0.22,0.05,0.08,pick([M.cream,M.trimB,M.tin]),8); pop(); picture(-E+0.12,2.1,5.6,PI/2,0.6,0.45);
  const kv={via:[[0,8.8],[-1.7,9.4],[-1.7,11.0]]}; S.cook=[2.6,d-1.4,0,'in',kv]; S.counter=[2.0,10.9,PI,'in',kv]; S.serve=[0.1,6.0,-PI/2,'in']; S.serve2=[0.1,3.5,PI/2,'in'];
  for(const z of [4,8]) lamp(0,z,h-0.4); lamp(0,12.4,h-0.4); S.back=[0,12.6,0,'hide',kv]; };

// ---- SHERIFF'S OFFICE: a stone jail, desk and rifle rack in front, two strap-iron cells behind ----
INT.h_sheriff=(b,S,w,d,h)=>{ const E=w/2;
  push(2.0,3.6,PI); desk(1.4,0.7); pop(); seat(2.0,4.35,PI,M.walnut); seat(2.0,2.8,0,M.oak); S.desk=[2.0,4.35,PI,'in',{seat:1,via:[[0.4,4.7]]}]; S.visitor=[2.0,2.8,0,'in',{seat:1}];
  push(E-0.15,4.4,-PI/2); rifleRack(2.2); pop(); col(E-0.3,3.2,E,5.6); S.rack=[E-0.85,4.4,PI/2,'in'];
  stove(-2.6,5.4,h); S.stove=[-2.6,4.6,0,'in']; push(-E+0.45,2.6,PI/2); bench(2.0,M.oak,true); pop(); S.bench=[-E+0.55,2.6,PI/2,'in',{seat:1}];
  HPOSTERS.slice(0,3).forEach((p,i)=>texPanel(posterTex(p[0],p[1]),0.42,0.6,-E+0.17,1.8,3.6+i*0.6,PI/2)); push(E-0.15,1.4,-PI/2,1.6); box(0.6,0.04,0.12,0,0,0,M.dark); for(let i=0;i<4;i++) cyl(0.012,0.25,-0.22+i*0.15,-0.25,0.04,M.iron,4); pop();
  clock(-E+0.12,2.1,5.6,PI/2); lamp(0,3.5,h-0.4); hideRug(0.2,2.2,1.4);
  // the cells: strap-iron cages along the back
  const cz=7.4; for(let x=-E+0.2;x<E-0.15;x+=0.16){ if(x>-0.4&&x<0.4) continue; box(0.025,2.4,0.03,x,0,cz,M.iron); } for(const y of [0.1,1.2,2.35]) box(w-0.3,0.06,0.04,0,y,cz,M.iron); for(let z=cz;z<d-0.15;z+=0.16) box(0.03,2.4,0.025,0,0,z,M.iron); box(0.06,2.4,d-0.15-cz,0,0,(cz+d-0.15)/2,M.iron);
  col(-E,cz-0.05,E,cz+0.05); col(-0.05,cz,0.05,d);
  const c1=cotAt(-2.6,10.0,PI/2,BLANKET), c2=cotAt(2.6,10.0,-PI/2,BLANKET); S.cell=[c1[0],c1[1],c1[2],'in',{lie:1,sh:0.46}]; S.cot=[c2[0],c2[1],c2[2],'in',{lie:1,sh:0.46}];
  cyl(0.16,0.3,-1.2,0,d-0.5,M.tin,10,0.14); cyl(0.16,0.3,1.2,0,d-0.5,M.tin,10,0.14); lamp(0,6.5,h-0.4);
  S.back=[-2.6,5.6,0,'hide']; };

// ---- MOREAU'S: two barber chairs before a long mirror, shaving mugs, and a bathhouse behind ----
INT.h_barber=(b,S,w,d,h)=>{ const E=w/2;
  const bchair=(x,z)=>{ push(x,z,PI/2); cyl(0.2,0.35,0,0,0,M.iron,10,0.25); box(0.6,0.12,0.6,0,0.35,0,M.iron); box(0.55,0.14,0.55,0,0.45,0,M.trimR); box(0.55,0.75,0.12,0,0.55,-0.28,M.trimR); box(0.3,0.2,0.08,0,1.3,-0.3,M.trimR); for(const sx of [-1,1]) box(0.08,0.12,0.5,sx*0.32,0.72,0,M.walnut); box(0.4,0.06,0.3,0,0.15,0.45,M.iron); pop(); col(x-0.35,z-0.35,x+0.35,z+0.35); };
  bchair(2.0,3.0); bchair(2.0,5.6); S.cust1=[2.0,3.0,PI/2,'in',{seat:1}]; S.cust2=[2.0,5.6,PI/2,'in',{seat:1}]; S.barber=[1.2,2.3,PI/2,'in']; S.barber2=[1.2,4.9,PI/2,'in'];
  push(E-0.2,4.3,-PI/2); box(4.0,0.9,0.4,0,0,0,M.walnut); box(4.05,0.04,0.45,0,0.9,0,M.stone); box(3.8,1.2,0.03,0,1.1,-0.18,M.mirror); goodsOn(3.6,0.93,0.3,'bottles'); pop(); col(E-0.45,2.3,E,6.3);
  push(-E+0.15,4.0,PI/2,1.3); for(let r=0;r<4;r++){ box(1.6,0.03,0.16,0,r*0.26,0.08,M.walnut); for(let c=0;c<7;c++) cyl(0.04,0.09,-0.66+c*0.22,r*0.26+0.03,0.08,pick([M.cream,M.white,M.trimB,M.cream]),8); } for(const sx of [-1,1]) box(0.04,0.85,0.16,sx*0.8,0,0.08,M.walnut); pop();
  push(-E+0.45,2.6,PI/2); bench(2.4,M.oak,true); pop(); for(let i=0;i<3;i++) S['wait'+(i+1)]=[-E+0.55,1.8+i*0.8,PI/2,'in',{seat:1}];
  signIn('SHAVE 15¢','Haircut 25¢ · Bath 25¢',0.9,0.42,0,2.2,6.95,PI); lamp(1.2,3.2,h-0.4); lamp(1.2,5.6,h-0.4); spittoon(-E+1.2,4.4); hat(-E+0.6,1.9,1.0,M.dark);
  upWall('x',-E+0.15,E-0.15,7.0,0,h-0.05,[-2.0],M.plaster,M.trim); COLY=b.upper?[-1,F+b.upper.U-0.2]:null;
  for(const z of [9.4,11.9]){ push(-2.6,z,PI/2); cyl(0.45,0.55,0,0,0,M.tin,14,0.5); cyl(0.42,0.03,0,0.48,0,M.water,14); pop(); col(-3.1,z-0.5,-2.1,z+0.5); push(-1.6,z,PI/2); box(0.04,1.7,1.2,0,0,0,M.canvas); pop(); }
  push(2.6,d-0.6); cyl(0.4,1.4,0,0,0,M.iron,12,0.38); cyl(0.07,h-1.4,0,1.4,0,M.iron,8); box(0.3,0.2,0.03,0,0.2,-0.4,M.fireGlow); cylC(0.03,1.6,-0.7,1.0,0,M.copper||M.brass,0,0,PI/2,6); pop(); col(2.2,d-1.0,3.0,d-0.2);
  box(0.015,0.015,4,E-0.4,1.9,9.6,M.canvasD); for(let i=0;i<5;i++) box(0.02,0.6,0.45,E-0.4,1.3,8.2+i*0.6,M.cream); for(const x of [0.8,1.3]) cyl(0.16,0.32,x,0,d-0.45,M.oak,10,0.15);
  S.bath=[2.6,d-1.45,0,'in',{via:[[-2.0,6.4],[-2.0,7.6]]}]; S.tub1=[-2.6,9.4,PI/2,'in',{seat:1,via:[[-2.0,6.4],[-2.0,7.6],[-1.3,8.6]]}]; lamp(0,10.2,h-0.4);
  S.back=[0.6,11.0,0,'hide',{via:[[-2.0,6.4],[-2.0,7.6]]}];
  // striped pole outside
  push(-E+0.3,-0.5,0,-F+0.3); for(let i=0;i<8;i++) cyl(0.07,0.25,0,0.2+i*0.25,0,i%2?M.trimR:M.white,10); sph(0.09,0,2.25,0,M.brass,8); pop(); col(-E+0.2,-0.6,-E+0.4,-0.4); };

// ---- HAYS CITY DRUG STORE and Dr. Fenn's consulting room ----
INT.h_drug=(b,S,w,d,h)=>{ const E=w/2, CY=()=>{ COLY=[-1,F+b.upper.U-0.2]; };
  push(0,6.5,0); counter(7,0.6,1.0,M.walnut,M.oak); pop(); for(let i=0;i<4;i++) box(0.5,0.4,0.35,-2.8+i*1.8,1.0,6.5,M.glass); cyl(0.09,0.12,-2.0,1.0,6.4,M.stone,10,0.07); cylC(0.015,0.2,-1.95,1.12,6.4,M.walnut,0.6,0,0,6);
  push(-1.4,8.8,PI); shelves(6.6,2.4,0.35,M.walnut,'bottles',5); pop();
  for(const x of [-3.2,3.2]){ cyl(0.05,0.9,x,0,0.5,M.brass,8); sph(0.25,x,1.15,0.5,x<0?lam(0x3a6a9a,null,0.5,{transparent:true,opacity:0.8}):lam(0x9a2a3a,null,0.5,{transparent:true,opacity:0.8}),12); }
  push(-E+0.3,3.0,PI/2); shelves(3.4,2.2,0.35,M.walnut,'bottles',4); pop(); col(-E,1.2,-E+0.5,4.8); for(const sx of [-1,1]){ push(sx*2.8,3.0); table(0.9,0.6,M.walnut,M.cream,0.8); goodsOn(0.8,0.8,0.4,'bottles'); pop(); col(sx*2.8-0.45,2.7,sx*2.8+0.45,3.3); } push(1.6,6.5,0,1.0); box(0.3,0.04,0.2,0,0,0,M.brass); cyl(0.01,0.25,0,0,0,M.brass,6); box(0.35,0.015,0.02,0,0.25,0,M.brass); for(const sx of [-1,1]) cyl(0.07,0.01,sx*0.17,0.2,0,M.brass,10); pop(); spittoon(-1.0,4.2); signIn('DR. HOSTETTER\'S','Celebrated Stomach Bitters',0.9,0.4,E-0.17,2.0,3.0,-PI/2,'#efe1b8','#6a1a1a');
  const dv={via:[[4.2,6.0],[4.2,7.4]]}; S.druggist=[0,7.4,PI,'in',dv]; S.mortar=[-2.0,7.4,PI,'in',dv]; S.cust=[0,5.6,0,'in']; S.cust2=[-2.0,5.6,0,'in'];
  wall('x',-E+0.15,E-0.15,9.0,0.12,0,b.upper.U-0.1,[{a0:3.1,a1:4.1,y0:0,y1:2.3,door:true}],M.plaster);
  push(-E+0.5,10.5,PI/2); desk(1.3,0.7); pop(); seat(-3.7,10.5,-PI/2,M.walnut); seat(-2.6,9.7,-PI/2-0.6,M.oak); S.docdesk=[-3.7,10.5,-PI/2,'in',{seat:1,via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}]; S.patient=[-2.6,9.7,-PI/2-0.6,'in',{seat:1,via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}];
  push(2.6,11.3); box(2.0,0.85,0.7,0,0,0,M.walnut); box(2.0,0.08,0.7,0,0.85,0,M.leather); box(0.4,0.1,0.5,-0.8,0.93,0,M.leather); pop(); col(1.6,10.95,3.6,11.65); S.exam=[2.6,10.4,0,'in',{via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}];
  push(E-0.3,10.4,-PI/2); box(1.0,1.8,0.35,0,0,0,M.walnut); box(0.9,1.4,0.02,0,0.3,0.18,M.glass); for(let r=0;r<3;r++) for(let i=0;i<5;i++) box(0.12,0.02,0.2,-0.3+i*0.15,0.4+r*0.45,0,M.ironL); pop(); col(E-0.5,9.8,E,11.0);
  push(-0.4,d-0.25,0,0.8); cyl(0.07,0.18,0,1.35,0,M.cream,8); box(0.36,0.42,0.12,0,0.85,0,M.cream); for(const sx of [-1,1]){ box(0.04,0.55,0.04,sx*0.24,0.3,0,M.cream); box(0.05,0.75,0.05,sx*0.09,-0.5,0,M.cream); } box(0.02,0.25,0.02,0,1.55,0,M.iron); pop();
  signIn('A. FENN, M.D.','Surgeon · Hours 10 to 12 & 4 to 6',1.0,0.4,-E+0.17,2.0,10.5,PI/2); lamp(0,4,b.upper.U-0.4); lamp(0,10.4,b.upper.U-0.4);
  S.back=[-1.0,11.0,0,'hide',{via:[[4.2,6.0],[4.2,7.4],[3.6,8.4],[3.6,9.6]]}]; };

// ---- ELLIS COUNTY LAND OFFICE: plats on every wall, a map table, the agent's desk ----
INT.h_land=(b,S,w,d,h)=>{ const E=w/2;
  push(-1.4,4.6,0); counter(4.9,0.6,1.05,M.walnut,M.oak); pop(); box(0.5,0.03,0.35,-2.2,1.05,4.6,M.paper); box(0.3,0.08,0.22,-0.6,1.05,4.6,M.dark);
  push(-1.8,2.4); table(1.4,0.9,M.oak); box(1.2,0.01,0.75,0,0.75,0,M.paper); pop(); col(-2.5,1.95,-1.1,2.85); texPanel(plat(),1.15,0.7,-1.8,0.755+F*0,2.4,0);
  S.claim=[-1.8,1.55,0,'in']; S.claim2=[-1.8,3.25,PI,'in']; S.map=[2.9,2.4,PI/2,'in']; texPanel(plat(),1.3,1.3,E-0.17,1.9,2.4,-PI/2); push(-E+0.45,2.4,PI/2); bench(1.6,M.oak,true); pop(); S.bench=[-E+0.55,2.4,PI/2,'in',{seat:1}];
  const cv={via:[[2.4,4.0],[2.4,5.6]]}; S.counter=[-1.5,5.3,PI,'in',cv];
  push(-2.4,7.6,PI); desk(1.3,0.7); pop(); seat(-2.4,8.35,PI,M.walnut); S.desk=[-2.4,8.35,PI,'in',{seat:1,via:[...cv.via,[-0.5,8.7]]}];
  texPanel(signTex('KANSAS PACIFIC LANDS','5,000,000 Acres · $2 to $6 per Acre · Long Credit',512,320,'#efe6cc','#2a1a10'),1.8,1.1,0.8,1.9,d-0.17,PI); push(E-0.35,8.0,-PI/2); box(1.4,1.6,0.4,0,0,0,M.walnut); for(let r=0;r<5;r++) for(let c=0;c<5;c++) box(0.24,0.25,0.02,-0.5+c*0.26,0.15+r*0.29,0.21,M.paper); pop(); col(E-0.55,7.3,E,8.7);
  push(1.4,d-0.6); box(0.6,0.75,0.5,0,0,0,M.iron); cyl(0.05,0.4,0,0.75,0,M.iron,8); box(0.7,0.06,0.06,0,1.2,0,M.iron); pop(); col(1.1,d-0.85,1.7,d-0.35); lamp(0,2.4,h-0.4); lamp(-1,7.6,h-0.4); S.back=[0.8,8.4,0,'hide',{via:cv.via}]; };

// ---- MURPHY'S: forge and anvil on one side, a hide wagon going together on the other ----
INT.h_smithy=(b,S,w,d,h)=>{ const E=w/2;
  push(-3.8,d-1.2); box(2.0,0.9,1.4,0,0,0,M.brick); box(1.4,0.05,0.9,0,0.9,0,M.coal); box(1.0,0.06,0.6,0,0.92,0,M.fireGlow); boxC(1.8,0.9,1.2,0,2.2,0,M.iron,0,0,0); cyl(0.25,h,0,2.6,0.2,M.iron,8); pop(); col(-4.8,d-1.9,-2.8,d-0.5); LAMPS.push(W(-3.8,d-1.2,1.2));
  push(-5.4,d-1.6,PI/2); box(1.0,0.5,0.6,0,0.6,0,M.leatherD); box(1.0,0.06,0.6,0,0.85,0,M.oak); pop(); col(-E+0.15,d-2.2,-E+0.85,d-1.0);
  cyl(0.28,0.6,-2.2,0,d-3.4,M.bark,10); push(-2.2,d-3.4,0,0.6); box(0.6,0.25,0.22,0,0,0,M.iron); boxC(0.3,0.12,0.12,0.38,0.18,0,M.iron,0,0,-0.4); pop(); col(-2.5,d-3.7,-1.9,d-3.1); cyl(0.32,0.55,-1.0,0,d-2.0,M.oak,12,0.3);
  push(-E+0.15,6.0,PI/2,0.9); box(3.0,0.08,0.06,0,0,0,M.dark); for(let i=0;i<10;i++) box(0.04,0.5,0.04,-1.35+i*0.3,-0.5,0.04,M.iron); pop();
  push(1.8,d-1.2,PI/2); for(const sx of [-1,1]) box(0.08,0.8,0.08,0,0,sx*0.35,M.oak); cylC(0.4,0.12,0,0.9,0,M.stone,0,0,PI/2,14); pop(); col(1.5,d-1.6,2.1,d-0.8);
  // the wagon on trestles, one wheel off, spokes and felloes on the bench
  push(3.2,6.0); for(const z of [-1.3,1.3]) box(1.6,0.5,0.25,0,0,z,M.oak); box(1.5,0.5,3.6,0,0.75,0,M.weather); box(1.5,0.06,3.7,0,0.7,0,M.weather2); wheel(-0.85,0.62,1.2,0.62,PI/2,0,M.weather2); wheel(0.85,0.62,-1.2,0.55,PI/2,0,M.weather2); wheel(-0.85,0.62,-1.2,0.55,PI/2,0,M.weather2); pop(); col(2.3,4.1,4.1,7.9);
  wheel(E-0.3,0.65,9.6,0.65,0,0.15,M.weather2); wheel(E-0.35,0.62,10.6,0.6,0,0.12,M.weather2); col(E-0.6,8.9,E,11.2);
  push(E-0.45,12.6,-PI/2); box(2.4,0.85,0.7,0,0,0,M.oak); for(let i=0;i<9;i++) boxC(0.06,0.06,0.9,-0.9+i*0.2,0.9,0,M.pine,0,0.1,0); pop(); col(E-0.85,11.4,E,13.8);
  for(let i=0;i<5;i++) box(0.25,0.12,4.0,-E+0.4,i*0.14,4.2,M.pine); col(-E+0.25,2.2,-E+0.55,6.2);
  const fv={via:[[0,4.0]]}; S.forge=[-3.8,d-2.3,0,'in',fv]; S.bellows=[-5.3,d-2.7,0,'in',fv]; S.anvil=[-2.2,d-4.2,0,'in',fv]; S.grind=[1.0,d-1.2,PI/2,'in',fv]; S.wait=[-0.5,3.0,0,'in']; S.wagon=[2.0,6.2,PI/2,'in']; S.wheel=[E-1.2,10.1,PI/2,'in'];
  lamp(0,5,h-0.4); S.back=[0,d-1.5,0,'hide']; };

// ---- ELLIS COUNTY LIVERY: mule stalls each side of the aisle, a tack wall, a pen at the back ----
INT.h_livery=(b,S,w,d,h)=>{ const E=w/2; b.horses=[];
  for(const sx of [-1,1]) for(let i=0;i<4;i++){ const z0=3.4+i*3.6; box(0.1,1.1,3.4,sx*2.2,0,z0+1.7,M.weather2); box(0.06,0.06,3.4,sx*2.2,1.1,z0+1.7,M.oak); box(sx>0?E-2.2:E-2.2,1.4,0.1,sx*(2.2+(E-2.2)/2),0,z0,M.weather2); col(sx>0?2.15:-2.25,z0+0.3,sx>0?2.25:-2.15,z0+3.1); col(sx>0?2.2:-E,z0-0.05,sx>0?E:-2.2,z0+0.05);
    box(0.6,0.5,0.4,sx*(E-0.5),0.5,z0+1.7,M.oak); if(i!==1||sx<0) b.horses.push({p:W(sx*4.8,z0+1.8),ry:sx>0?-PI/2:PI/2}); }
  for(const sx of [-1,1]) col(sx>0?2.2:-E,17.75,sx>0?E:-2.2,17.85);
  push(-E+0.15,1.6,PI/2,1.2); box(2.6,0.08,0.1,0,0,0,M.dark); for(let i=0;i<4;i++){ box(0.5,0.25,0.45,-1.0+i*0.65,0.1,0.25,M.leather); boxC(0.04,0.6,0.02,-1.0+i*0.65,-0.3,0.5,M.leatherD); } pop();
  push(-E+0.8,1.6,PI/2); desk(1.2,0.6); pop(); seat(-E+1.5,1.6,-PI/2,M.oak); S.office=[-E+1.5,1.6,-PI/2,'in',{seat:1}];
  for(let i=0;i<3;i++) barrel(E-0.5,1.0+i*0.6); for(let i=0;i<6;i++) hayBale(-1.3+(i%2)*0.0,19.2+Math.floor(i/2)*0.5,(i%2)*0.42);
  // loft over the back half with hay
  box(w-0.3,0.12,d/2,0,3.0,d*0.75,M.floorDk); for(let i=0;i<10;i++) hayBale(-5+(i%5)*2.2,d*0.55+Math.floor(i/5)*2.5,3.12,R()*0.3); for(let i=0;i<9;i++) box(0.08,0.06,0.5,-1.8,0.3+i*0.32,d/2-0.1,M.oak); box(0.06,3.0,0.06,-2.1,0,d/2-0.1,M.oak); box(0.06,3.0,0.06,-1.5,0,d/2-0.1,M.oak);
  // the back pen
  for(let x=-E+0.3;x<E;x+=1.6) box(0.1,1.3,0.1,x,0,18.2,M.weather2); box(w-0.4,0.08,0.06,0,0.6,18.2,M.weather2); box(w-0.4,0.08,0.06,0,1.15,18.2,M.weather2); col(-E,18.15,-0.8,18.25); col(0.8,18.15,E,18.25); box(1.4,0.6,0.5,3.5,0,20.4,M.weather2); box(1.3,0.02,0.4,3.5,0.55,20.4,M.water); col(2.8,20.15,4.2,20.65);
  b.horses.push({p:W(-3.5,20.4),ry:0.4},{p:W(1.0,20.8),ry:-2.6});
  S.aisle=[0,6,0,'in']; S.aisle2=[0,12,PI,'in']; S.stall=[-1.7,8.8,-PI/2,'in']; S.stall2=[1.7,13.9,PI/2,'in']; S.door=[0,1.6,PI,'in']; S.corral=[-1.4,17.4,0,'in']; S.corral2=[1.6,17.4,0,'in'];
  for(const z of [5,11,16]) lantern(0,2.6,z); S.back=[-4.0,1.6,0,'hide']; };

// ---- KANSAS PACIFIC DEPOT, HAYS CITY: waiting room, ticket office, freight room full of baled hides ----
INT.h_depot=(b,S,w,d,h)=>{
  wall('z',0.15,d-0.15,1.5,0.12,0,h,[{a0:1.1,a1:2.2,y0:0,y1:2.3,door:true},{a0:4.4,a1:5.6,y0:1.0,y1:1.8}],M.ochre);
  box(0.4,0.05,1.4,1.5,1.0,5,M.oak); push(4.5,d-0.6); table(1.6,0.7,M.walnut); box(0.12,0.04,0.06,-0.3,0.74,0,M.brass); box(0.1,0.12,0.08,0.1,0.74,0,M.brass); box(0.3,0.01,0.2,0.4,0.74,0,M.paper); cyl(0.04,0.12,0.6,0.74,0.1,M.lampGlass,8); pop(); seat(4.5,d-1.3,0,M.walnut);
  push(w/2-0.4,4,-PI/2); box(2.2,1.6,0.4,0,0,0,M.walnut); for(let i=0;i<4;i++) for(let j=0;j<6;j++) box(0.3,0.01,0.3,-0.9+j*0.36,0.3+i*0.35,0,M.paper); pop(); col(w/2-0.6,2.9,w/2,5.1);
  push(5.6,1.2); box(0.9,0.9,0.7,0,0,0,M.iron); cylC(0.07,0.03,0,0.55,0.36,M.brass,PI/2,0,0,10); signIn('WELLS FARGO','',0.6,0.14,0,0.8,0.36,0); pop(); col(5.1,0.8,6.1,1.6);
  push(-w/2+0.45,3.2,PI/2); bench(2.4,M.walnut,true); pop(); push(-5.0,d-0.4,PI); bench(2.0,M.walnut,true); pop();
  // freight corner: baled hides waiting for the cars
  for(let i=0;i<6;i++){ push(-5.4+(i%2)*1.1,5.2,0.05*(i%3),Math.floor(i/2)*0.42); box(1.0,0.4,1.4,0,0,0,M.leatherD); for(const x of [-0.3,0.3]) box(0.03,0.42,1.42,x,0,0,M.canvasD); pop(); } col(-6.0,4.45,-3.75,5.95); signIn('FREIGHT','Hides Billed East',0.8,0.35,-w/2+0.1,2.0,5.6,PI/2);
  stove(-4.4,3.0,h); clock(1.4,1.8,3.0,-PI/2); texPanel(signTex('TIME TABLE','Eastbound 1:30 P.M.  Westbound 3:20 P.M.',512,400,'#efe6cc','#2a1a10'),0.7,0.55,-w/2+0.1,1.9,1.6,PI/2); skullAt(-0.5,2.6,d-0.2,PI,1.0); texPanel(posterTex(HPOSTERS[4][0],HPOSTERS[4][1]),0.42,0.6,0.6,1.8,d-0.18,PI);
  cyl(0.18,0.55,-3.0,0,d-0.4,M.cream,10,0.16); cyl(0.04,0.1,-3.0,0.55,d-0.2,M.brass,6); lamp(-3,4,h-0.3); lamp(4,4,h-0.3);
  // platform
  box(w+4,0.4,3.5,0,-F,d+1.75,M.boardwalk); floorRect(-w/2-2,d,w/2+2,d+3.5,0.4);
  push(-4,d+1.4); box(1.6,0.12,0.8,0,0.45,0,M.oak); for(const wz of [0.42,-0.42]){ wheel(-0.6,0.25,wz,0.22,0,0,M.iron); wheel(0.6,0.25,wz,0.22,0,0,M.iron); } box(0.7,0.4,0.6,-0.3,0.57,0,M.leatherD); box(0.6,0.4,0.6,0.4,0.57,0,M.leatherD); pop(); col(-4.8,d+1.0,-3.2,d+1.8);
  for(let i=0;i<4;i++){ push(6.4+(i%2)*0.0,d+0.9+Math.floor(i/2)*0.0,0,(i%2)*0.42+Math.floor(i/2)*0.84-F+0.4); box(1.0,0.4,1.3,0,0,0,M.leatherD); for(const x of [-0.3,0.3]) box(0.03,0.42,1.32,x,0,0,M.canvasD); pop(); } col(5.9,d+0.25,6.9,d+1.55);
  for(let i=0;i<2;i++) sack(-6.8+i*0.5,d+0.8,-F+0.4,0.3);
  Object.assign(S,{ telegraph:[4.5,d-1.3,0,'in',{seat:1,via:[[0.8,1.65],[2.4,1.65]]}], ticket:[2.25,5,-PI/2,'in',{via:[[0.8,1.65],[2.4,1.65]]}], ticketF:[0.75,5,PI/2,'in'],
    waiting1:[-w/2+0.45,2.6,PI/2,'in',{seat:1}], waiting2:[-w/2+0.45,3.8,PI/2,'in',{seat:1}], waiting3:[-5.0,d-0.4,PI,'in',{seat:1}],
    platform:[-2.0,d+1.6,0,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], platform2:[0.4,d+2.0,0,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], platform3:[2.2,d+1.4,0.3,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr1:[4.4,d+1.9,-0.3,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr2:[5.2,d+2.6,0.2,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr3:[-6.0,d+1.9,0.1,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr4:[-7.4,d+1.5,-0.2,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], back:[5.5,2.4,0,'hide',{via:[[0.8,1.65],[2.4,1.65]]}] }); };
