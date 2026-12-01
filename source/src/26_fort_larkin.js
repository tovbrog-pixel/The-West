/* =================== FORT LARKIN =================== */
const BLANKET=lam(0x58606c), M_KEPI=0x1f2a44;
M.cedar=lam(0x3f5a3a);
function bunk(two){ for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.06,two?1.75:0.85,0.06,sx*0.4,0,sz*0.95,M.oak); box(0.85,0.06,1.95,0,0.35,0,M.oak); box(0.78,0.1,1.85,0,0.41,0,M.canvasD); box(0.8,0.04,1.3,0,0.5,-0.25,BLANKET); box(0.5,0.08,0.3,0,0.51,0.75,M.cream);
  if(two){ box(0.85,0.06,1.95,0,1.28,0,M.oak); box(0.78,0.1,1.85,0,1.34,0,M.canvasD); box(0.8,0.04,1.3,0,1.43,-0.25,BLANKET); box(0.5,0.08,0.3,0,1.44,0.75,M.cream); } col(-0.45,-1,0.45,1); }
function armsRack(n=8){ box(1.6,0.1,0.45,0,0,0,M.walnut); box(0.08,1.5,0.08,-0.76,0,0,M.walnut); box(0.08,1.5,0.08,0.76,0,0,M.walnut); box(1.6,0.08,0.2,0,1.25,0,M.walnut); for(let i=0;i<n;i++){ const x=-0.65+i*1.3/(n-1); boxC(0.05,1.25,0.07,x,0.72,(i%2?0.08:-0.08),M.walnut); boxC(0.025,0.55,0.025,x,1.5,(i%2?0.08:-0.08),M.iron); } col(-0.8,-0.25,0.8,0.25); }
function cannon(x,z,ry){ push(x,z,ry); wheel(-0.75,0.7,0,0.7,PI/2,0,M.olive); wheel(0.75,0.7,0,0.7,PI/2,0,M.olive); cylC(0.08,1.6,0,0.7,0,M.olive,0,0,PI/2,8); cylC(0.16,1.7,0,0.95,0.4,M.bronze,PI/2-0.05,0,0,12,0.12); sph(0.15,0,0.95,-0.45,M.bronze,10); boxC(0.25,0.18,2.6,0,0.45,-1.5,M.olive,0.25,0,0); pop(); col(x-1,z-1.2,x+1,z+1.2); }
M.olive=lam(0x4a5a3a); M.bronze=lam(0xa07a3a,null,0.5,{emissive:0x140c00});
const kansasMap=()=>ctex(512,320,(g,w,h)=>{ g.fillStyle='#efe6cc'; g.fillRect(0,0,w,h); g.strokeStyle='#3a2a1a'; g.lineWidth=3; g.strokeRect(30,40,450,240); g.beginPath(); g.moveTo(430,40); g.lineTo(450,55); g.lineTo(480,60); g.stroke(); g.strokeStyle='#2a4a8a'; g.lineWidth=2; for(const yy of [130,170,215]){ g.beginPath(); g.moveTo(30,yy); for(let x=30;x<=480;x+=30) g.lineTo(x,yy+Math.sin(x*0.05+yy)*8); g.stroke(); } g.strokeStyle='#1a1a1a'; g.setLineDash([6,4]); g.beginPath(); g.moveTo(480,110); g.lineTo(30,150); g.stroke(); g.setLineDash([]); g.fillStyle='#8a1a1a'; for(const [x,y,n] of [[440,100,'Ft. Leavenworth'],[300,140,'Ft. Harker'],[210,150,'Ft. Hays'],[90,160,'Ft. Wallace'],[330,135,'Ft. Larkin'],[250,240,'Ft. Larned'],[330,145,'']]){ g.beginPath(); g.arc(x,y,4,0,7); g.fill(); g.font='13px Georgia'; g.fillText(n,x+6,y-4); } g.fillStyle='#2a1a10'; g.font='bold 24px Georgia'; g.fillText('KANSAS',200,32); g.font='13px Georgia'; g.fillText('Smoky Hill R.',150,182); g.fillText('Kansas Pacific Ry.',300,125); });
INT.barracks=(b,S,w,d,h)=>{
  const xs=[]; for(let x=-13.6;x<=9.9;x+=1.7) xs.push(x); let n=0;
  for(const x of xs){ push(x,d-1.15,0); bunk(true); pop(); box(0.7,0.4,0.4,x,0,d-2.45,M.walnut); S['bunk'+n]=[x,d-2.12,PI,'in',{lie:1,sh:0.46,via:[[0,3.2],[x,4.25]]}]; n++; }
  for(const x of xs){ if(Math.abs(x)<1.3) continue; push(x,1.15,PI); bunk(false); pop(); box(0.7,0.4,0.4,x,0,2.45,M.walnut); S['bunk'+n]=[x,2.12,0,'in',{lie:1,sh:0.46,via:[[0,3.2],[x,4.25]]}]; n++; }
  for(const x of xs){ for(const zz of [d-0.25,0.3]) box(0.04,0.04,0.14,x+0.5,1.9,zz,M.iron); box(0.3,0.5,0.06,x+0.5,1.35,d-0.3,BLANKET); }
  push(-4,4.25,PI/2); armsRack(10); pop(); push(6.6,4.25,PI/2); armsRack(10); pop();
  stove(-10,4.25,h); stove(1.8,4.25,h);
  push(-7.2,4.25); table(2.2,0.8,M.weather2); pop(); for(const s of [-1,1]){ push(-7.2,4.25+s*0.68,s>0?PI:0); bench(2.2,M.weather2); pop(); } for(let i=0;i<3;i++){ S['table'+i]=[-8.0+i*0.8,3.57,0,'in',{seat:1}]; S['table'+(i+3)]=[-8.0+i*0.8,4.93,PI,'in',{seat:1}]; }
  wall('z',0.15,d-0.15,11,0.1,0,h,[{a0:3.6,a1:4.7,y0:0,y1:2.3,door:true}],M.weather2);
  push(13,1.0,PI); desk(1.3,0.7); pop(); seat(13,1.85,PI,M.walnut); push(13.8,d-1.15,0); bunk(false); pop(); push(12.4,d-1.15,0); bunk(false); pop(); box(0.8,0.5,0.5,14.4,0,4.2,M.walnut);
  lamp(-8,4.25,h-0.3); lamp(0,4.25,h-0.3); lamp(8,4.25,h-0.3); lamp(13,4.25,h-0.3);
  Object.assign(S,{ sgtdesk:[13,1.85,PI,'in',{seat:1,via:[[0,3.2],[10,4.15],[12,4.15]]}], sgtbunk:[13.8,d-2.12,PI,'in',{lie:1,sh:0.46,via:[[0,3.2],[10,4.15],[13.8,4.15]]}], sgtbunk2:[12.4,d-2.12,PI,'in',{lie:1,sh:0.46,via:[[0,3.2],[10,4.15],[12.4,4.15]]}],
    rack0:[-4,3.3,0,'in'], rack1:[6.6,5.2,PI,'in'], stove:[1.8,3.3,0,'in'], back:[-12,4.25,0,'hide'] });
  for(let i=0;i<4;i++) S['porch'+i]=[-11+i*1.0,-0.55,PI,'out',{seat:1}]; for(let i=0;i<3;i++) S['porch'+(i+4)]=[8+i*1.0,-0.55,PI,'out',{seat:1}];
  push(8.8,4.25); table(1.6,0.8,M.weather2); pop(); for(const s2 of [-1,1]){ push(8.8,4.25+s2*0.68,s2>0?PI:0); bench(1.6,M.weather2); pop(); } for(let i=0;i<2;i++){ S['table'+(6+i)]=[8.4+i*0.8,3.57,0,'in',{seat:1}]; S['table'+(8+i)]=[8.4+i*0.8,4.93,PI,'in',{seat:1}]; }
  for(let i=0;i<14;i++) S['line'+i]=[-8.45+i*1.3,-5.4,PI,'out'];
  S.sgtLine=[-10.5,-7.4,0,'out']; S.sgtLine2=[9.6,-7.4,0,'out'];
  b.outdoor=()=>{ push(-10.5,-0.45); bench(4,M.weather2,true); pop(); push(9,-0.45); bench(3,M.weather2,true); pop(); };
};
INT.messhall=(b,S,w,d,h)=>{
  let n=0; for(const z of [2.4,5.0]){ push(-2.2,z,0); table(9,0.85,M.weather2); pop(); for(const s of [-1,1]){ push(-2.2,z+s*0.65,s>0?PI:0); bench(9,M.weather2); pop(); } for(let i=0;i<9;i++){ const x=-6.2+i*1.0; S['mess'+(n++)]=[x,z-0.65,0,'in',{seat:1}]; S['mess'+(n++)]=[x,z+0.65,PI,'in',{seat:1}]; } for(let i=0;i<9;i++){ cyl(0.08,0.1,-6.2+i,0.74,z-0.2,M.tin,8); cyl(0.11,0.012,-6.2+i,0.74,z+0.2,M.tin,10); } }
  S.sgtMess=[-7.5,7.0,PI/2,'in']; S.sgtMess2=[3.0,7.0,-PI/2,'in'];
  wall('z',0.15,d-0.15,5,0.1,0,h,[{a0:6.6,a1:7.6,y0:0,y1:2.3,door:true},{a0:2.5,a1:4.5,y0:1.0,y1:1.8}],M.weather2);
  push(6.8,d-0.8); box(2.2,0.8,0.9,0,0,0,M.iron); box(2.3,0.05,0.95,0,0.8,0,M.ironL); cyl(0.1,h-0.8,0.8,0.8,-0.2,M.iron,8); for(let i=0;i<3;i++) cyl(0.22,0.35,-0.7+i*0.7,0.85,0.05,i%2?M.copper:M.iron,10,0.2); box(0.6,0.35,0.03,0,0.25,0.46,M.coal); pop(); col(5.6,d-1.3,8,d-0.3);
  push(6.6,4.0); table(1.8,0.8,M.pine); box(0.6,0.15,0.4,0,0.74,0,M.cream); pop(); barrel(7.6,1.2); barrel(6.8,1.2,M.weather2); for(let i=0;i<4;i++) sack(5.8,1.6+i*0.0+0.6*Math.floor(i/2),i%2?0.32:0,0.2);
  lamp(-4,3.7,h-0.3); lamp(1,3.7,h-0.3); lamp(6.5,4,h-0.3);
  Object.assign(S,{ cook:[6.8,d-1.75,0,'in',{via:[[4.2,7.1],[6.0,7.1]]}], cook2:[6.6,3.2,0,'in',{via:[[4.2,7.1],[6.0,7.1]]}], back:[7.5,2.6,0,'hide',{via:[[4.2,7.1],[6.0,7.1]]}] });
};
INT.officers=(b,S,w,d,h)=>{
  box(4,0.012,3,-1.6,0,2.8,M.rug);
  push(-2.2,1.5,0); bench(1.8,M.plush,true); pop(); seat(-3.6,3.0,PI/2,M.walnut); seat(-0.6,3.4,-PI/2,M.walnut); push(-2.0,3.0); table(0.8,0.8,M.walnut,M.cream); pop();
  push(-w/2+0.35,3.5,PI/2); shelves(2.4,2.2,0.35,M.walnut,'mixed',5); pop();
  push(w/2-1.0,2.0,-PI/2); desk(1.3,0.7); pop(); seat(w/2-1.85,2.0,PI/2,M.walnut);
  picture(-1,2.1,d*0.55-0.08,PI,0.7,0.5); picture(w/2-0.12,2.0,3.6,-PI/2,0.5,0.6); clock(1.5,1.5,d*0.55-0.1,PI);
  stove(1.2,4.0,h);
  wall('x',-w/2+0.15,w/2-0.15,d*0.55,0.1,0,h,[{a0:-0.6,a1:0.6,y0:0,y1:2.3,door:true}],M.plaster);
  push(-2.4,d-1.2,0); box(1.4,0.45,2.0,0,0,0,M.walnut); box(1.3,0.15,1.9,0,0.45,0,M.cream); box(1.32,0.06,1.4,0,0.6,-0.25,M.cloth1); box(0.5,0.12,0.3,0,0.62,0.7,M.cream); box(1.4,1.0,0.08,0,0,0.98,M.walnut); pop(); col(-3.1,d-2.2,-1.7,d-0.2);
  push(2.5,d-0.45,PI); box(1.0,1.9,0.55,0,0,0,M.walnut); pop(); col(2,d-0.75,3,d-0.15); push(0.6,d-0.5); box(0.7,0.8,0.45,0,0,0,M.walnut); cyl(0.2,0.12,0,0.8,0,M.cream,10,0.12); pop();
  lamp(-1.5,3,h-0.3); lamp(0,d-2,h-0.3);
  Object.assign(S,{ desk:[w/2-1.85,2.0,PI/2,'in',{seat:1}], parlor0:[-3.6,3.0,PI/2,'in',{seat:1}], parlor1:[-0.6,3.4,-PI/2,'in',{seat:1}], parlor2:[-2.2,1.5,0,'in',{seat:1}], bed:[-2.4,d-2.25,PI,'in',{lie:1,sh:0.62,via:[[0,d*0.55-0.8],[0,d*0.55+0.8]]}], back:[1.2,d-1.6,0,'hide',{via:[[0,d*0.55-0.8]]}], porch0:[-2.5,-0.55,PI,'out',{seat:1}], porch1:[-3.5,-0.55,PI,'out',{seat:1}] });
  b.outdoor=()=>{ push(-3,-0.45); bench(2.2,M.white,true); pop(); };
};
INT.hq=(b,S,w,d,h)=>{
  push(-3.2,2.6,0); desk(1.4,0.75); pop(); seat(-3.2,3.45,PI,M.walnut);
  push(-0.4,4.4,0); desk(1.3,0.7); pop(); seat(-0.4,5.2,PI,M.walnut);
  push(-3.4,6.0,0); desk(1.2,0.65); pop(); seat(-3.4,6.8,PI,M.walnut);
  wall('z',0.15,d-0.15,1.8,0.1,0,h,[{a0:1.4,a1:2.5,y0:0,y1:2.3,door:true}],M.plaster);
  push(3.8,5.5,0); desk(1.6,0.85); pop(); seat(3.8,6.4,PI,M.walnut); seat(3.4,4.4,0,M.walnut); seat(4.3,4.4,0,M.walnut);
  texPanel(kansasMap(),2.0,1.25,3.6,1.6,d-0.17,PI); texPanel(kansasMap(),1.6,1.0,-1.5,1.7,d-0.17,PI);
  push(5.6,d-0.5); cyl(0.03,2.4,0,0,0,M.walnut,6); boxC(0.02,0.8,1.1,0.05,1.9,0.55,lam(0xffffff,flagTexHQ(),1),0,0,0); pop();
  push(-w/2+0.35,6.5,PI/2); shelves(2.4,2.2,0.35,M.walnut,'mixed',5); pop();
  push(-w/2+0.4,2.0,PI/2); bench(1.6,M.walnut,true); pop();
  stove(0.6,7.4,h); lamp(-2,4,h-0.3); lamp(3.6,5,h-0.3); clock(-1.0,1.6,d-0.2,PI);
  Object.assign(S,{ adj:[-3.2,3.45,PI,'in',{seat:1}], sgtmaj:[-0.4,5.2,PI,'in',{seat:1}], clerk:[-3.4,6.8,PI,'in',{seat:1}], co:[3.8,6.4,PI,'in',{seat:1,via:[[1.0,1.9],[2.6,1.9],[2.6,7.2]]}], visitor:[3.4,4.4,0,'in',{seat:1,via:[[1.0,1.9],[2.6,1.9]]}], visitor2:[4.3,4.4,0,'in',{seat:1,via:[[1.0,1.9],[2.6,1.9]]}], orderly:[0.9,1.4,PI,'in'], waitb:[-w/2+0.4,2.0,PI/2,'in',{seat:1}], back:[-1,d-0.8,0,'hide'] });
};
const flagTexHQ=()=>flagTex();
INT.guardhouse=(b,S,w,d,h)=>{
  push(-1.5,2.2); table(1.6,0.8,M.weather2); box(0.4,0.02,0.3,0.2,0.74,0,M.paper); pop(); for(const [x,z,r] of [[-2.0,1.5,0],[-1.0,1.5,0],[-2.0,2.9,PI],[-1.0,2.9,PI]]) seat(x,z,r,M.weather2);
  push(w/2-0.3,2.2,-PI/2); rifleRack(2.2); pop(); stove(2.4,3.6,h);
  push(-w/2+0.5,4.2,PI/2); box(3.2,0.45,1.6,0,0,0,M.weather2); for(let i=0;i<3;i++) box(0.85,0.06,0.5,-1.0+i*1.05,0.45,0.2,BLANKET); pop(); col(-w/2+0.1,2.6,-w/2+1.3,5.8);
  for(let x=-w/2+0.2;x<w/2-0.15;x+=0.14){ if((x>-2.3&&x<-1.5)||(x>1.5&&x<2.3)) continue; box(0.025,2.3,0.025,x,0,5.5,M.iron); } box(w-0.3,0.06,0.06,0,2.3,5.5,M.iron); col(-w/2,5.45,-2.3,5.55); col(-1.5,5.45,1.5,5.55); col(2.3,5.45,w/2,5.55);
  for(let z=5.6;z<d-0.1;z+=0.14) box(0.025,2.3,0.025,0,0,z,M.iron); col(-0.05,5.5,0.05,d);
  for(const x of [-3,3]){ push(x,d-0.85); box(1.9,0.35,0.7,0,0,0,M.weather2); box(1.8,0.06,0.65,0,0.35,0,BLANKET); pop(); }
  push(1.8,0.55); bench(2.6,M.weather2); pop();
  lamp(0,3,h-0.3); lamp(0,6.5,h-0.3);
  Object.assign(S,{ gtable7:[3.2,2.4,PI/2,'in'], gtable8:[1.2,3.4,-0.6,'in'], gtable9:[0.4,2.0,0.8,'in'], gtable4:[0.9,0.55,0,'in',{seat:1}], gtable5:[1.8,0.55,0,'in',{seat:1}], gtable6:[2.7,0.55,0,'in',{seat:1}], otable0:[-2.0,1.5,0,'in',{seat:1}], otable1:[-1.0,1.5,0,'in',{seat:1}], gtable2:[-2.0,2.9,PI,'in',{seat:1}], gtable3:[-1.0,2.9,PI,'in',{seat:1}],
    gcot0:[-w/2+1.0,3.25,PI/2,'in',{lie:1,sh:0.5}], gcot1:[-w/2+1.0,4.3,PI/2,'in',{lie:1,sh:0.5}], gcot2:[-w/2+1.0,5.35,PI/2,'in',{lie:1,sh:0.5}], ocot:[-w/2+1.0,5.35,PI/2,'in',{lie:1,sh:0.5}],
    cell0:[-2.1,d-0.85,PI/2,'in',{lie:1,sh:0.42,via:[[-1.9,5.0],[-1.9,6.0]]}], cell1:[3.9,d-0.85,PI/2,'in',{lie:1,sh:0.42,via:[[1.9,5.0],[1.9,6.0]]}], rack:[w/2-1.0,2.2,PI/2,'in'], back:[2.0,1.2,0,'hide'] });
  S.gcot2=[-w/2+1.0,5.35-0.001,PI/2,'in',{lie:1,sh:0.5}]; S.ocot=[w/2-1.2,4.6,-PI/2,'in',{lie:1,sh:0.5}];
  push(w/2-1.2+0.9,4.6,-PI/2); pop();
};
INT.hospital=(b,S,w,d,h)=>{
  wall('z',0.15,d-0.15,-3.5,0.1,0,h,[{a0:1.2,a1:2.3,y0:0,y1:2.3,door:true}],M.plaster);
  for(let i=0;i<6;i++){ const back=i<4, x=back?-1.6+i*2.2:0.6+(i-4)*3.2, z=back?d-1.15:1.15; push(x,z,back?0:PI); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.05,0.75,0.05,sx*0.4,0,sz*0.95,M.ironL); box(0.85,0.08,1.95,0,0.45,0,M.ironL); box(0.8,0.1,1.85,0,0.5,0,M.cream); box(0.82,0.05,1.3,0,0.58,-0.25,M.white); box(0.5,0.08,0.3,0,0.6,0.75,M.cream); box(0.4,0.6,0.4,0.7,0,0.6,M.walnut); pop(); col(x-0.45,z-1,x+0.45,z+1); S['bed'+i]=back?[x,d-2.12,PI,'in',{lie:1,sh:0.6}]:[x,2.12,0,'in',{lie:1,sh:0.6}]; }
  push(-5.0,2.0,PI/2); desk(1.3,0.7); pop(); seat(-4.2,2.0,-PI/2,M.walnut); push(-w/2+0.35,6.4,PI/2); shelves(2.6,2.4,0.4,M.walnut,'bottles',6); pop(); push(-5.0,d-0.6); box(1.4,0.9,0.5,0,0,0,M.white); cyl(0.09,0.12,0.3,0.9,0,M.stone,10); pop();
  stove(2.0,4.5,h); lamp(1,4.5,h-0.3); lamp(4.5,4.5,h-0.3); lamp(-5,4.5,h-0.3);
  Object.assign(S,{ surgeon:[-4.2,2.0,-PI/2,'in',{seat:1,via:[[-2.8,1.75],[-3.9,1.75]]}], steward:[-5.6,d-1.25,0,'in',{via:[[-2.8,1.75],[-4.6,4.5]]}], round:[1.2,6.2,0,'in'], round2:[2.6,6.0,0.3,'in'], back:[-5.5,4.6,0,'hide',{via:[[-2.8,1.75]]}] });
};
INT.sutler=(b,S,w,d,h)=>{
  push(-3.8,5,PI/2); counter(6,0.65,1.0,M.walnut,M.oak); pop(); push(-w/2+0.35,5,PI/2); shelves(7,3.0,0.45,M.dark,'mixed',6); pop();
  push(3.5,d-1.3); counter(5,0.7,1.1,M.mahog,M.mahog); pop(); push(3.5,d-0.35,PI); box(5,1.0,0.4,0,0,0,M.mahog); goodsOn(4.8,1.0,0.3,'bottles'); box(4.6,1.2,0.03,0,1.15,0.18,M.mirror); pop(); col(1,d-0.6,6,d-0.1);
  push(3.0,4.6,0); box(1.4,0.1,2.6,0,0.72,0,M.walnut); box(1.25,0.03,2.45,0,0.82,0,M.felt); for(const [sx,sz] of [[-0.6,-1.2],[0.6,-1.2],[-0.6,1.2],[0.6,1.2]]) box(0.12,0.72,0.12,sx,0,sz,M.walnut); for(let i=0;i<6;i++) sph(0.03,-0.3+R()*0.6,0.86,-0.9+R()*1.8,pick([M.cream,M.trimR,M.black,M.trimY]),8); pop(); col(2.3,3.3,3.7,5.9);
  push(w/2-0.25,4.6,-PI/2); for(let i=0;i<5;i++) boxC(0.025,1.4,0.025,-0.3+i*0.15,1.1,0.05,M.oak,0,0,0.05); pop();
  tableSet(S,'tb',0.0,1.8,null); push(-1.0,d-0.6); barrel(0,0); pop();
  stove(-0.8,4.2,h); lamp(-2,3,h-0.3); lamp(3,4.6,h-0.4); lamp(3.5,d-2,h-0.3);
  Object.assign(S,{ trader:[-5.2,5,PI/2,'in',{via:[[-2.8,8.8],[-5.2,8.8]]}], tender:[3.5,d-0.8,PI,'in',{via:[[0.6,d-1.0]]}], cust0:[-2.95,4.2,-PI/2,'in'], cust1:[-2.95,6.0,-PI/2,'in'],
    bar0:[2.0,d-2.15,0,'in'], bar1:[3.4,d-2.15,0,'in'], bar2:[4.8,d-2.15,0,'in'], bar3:[5.8,d-2.15,0,'in'], bar4:[1.1,d-2.15,0.3,'in'], bar5:[1.0,d-3.1,0.4,'in'], bar6:[2.0,d-3.2,0,'in'], bar7:[4.6,d-3.2,0,'in'], bar8:[5.6,d-3.1,-0.4,'in'], bar9:[-0.3,2.9,0.8,'in'], bar10:[0.9,3.3,-1.2,'in'], bar11:[-0.4,5.5,2.4,'in'], bar12:[1.6,6.0,PI/2,'in'], bar13:[-1.6,6.4,1.2,'in'], bar14:[5.2,6.4,-1.0,'in'], bar15:[-1.8,3.6,0.9,'in'], cue0:[3.0,2.9,0,'in'], cue1:[3.0,6.3,PI,'in'], back:[-2.5,d-0.6,0,'hide'] });
};
INT.qm=(b,S,w,d,h)=>{
  for(let r=0;r<3;r++) for(let c=0;c<5;c++){ const x=-6+c*2.0, z=3.6+r*2.1; if(r===1&&c===2) continue; const k=(r+c)%3; if(k===0){ barrel(x,z); barrel(x+0.6,z); barrel(x+0.3,z,M.weather2,true); } else if(k===1){ for(let i=0;i<6;i++) sack(x+(i%2)*0.45,z+((i>>1)%2)*0.0,Math.floor(i/2)*0.3,0); col(x-0.3,z-0.4,x+0.8,z+0.4); } else { crate(x,z,0.8); crate(x+0.85,z,0.8); crate(x+0.4,z,0.7,0.65); } }
  push(5.0,2.0,0); desk(1.3,0.7); pop(); seat(5.0,2.85,PI,M.walnut); push(6.4,3.6); box(0.6,0.1,0.6,0,0.1,0,M.iron); box(0.08,1.1,0.08,0,0.1,-0.28,M.iron); box(0.5,0.05,0.05,0,1.2,-0.28,M.brass); pop();
  lamp(-3,4.6,h-0.3); lamp(3,4.6,h-0.3);
  Object.assign(S,{ clerk:[5.0,2.85,PI,'in',{seat:1}], stack0:[-2.0,6.75,0,'in'], stack1:[4.5,7.2,-PI/2,'in'], visitor:[4.4,1.2,0,'in'], back:[6.5,d-0.8,0,'hide'] });
};
INT.stables=(b,S,w,d,h)=>{
  b.horses=[]; const xs=[]; for(let x=-13;x<=13;x+=2.4) xs.push(x);
  xs.forEach((x,i)=>{ box(0.07,1.45,3.2,x-1.2,0,d-1.75,M.weather2); col(x-1.24,d-3.35,x-1.16,d-0.15); box(1.8,0.5,0.45,x,0.5,d-0.4,M.weather2); box(1.7,0.12,0.4,x,0.95,d-0.4,M.hay); if(i%5!==3) b.horses.push({p:W(x,d-1.9),ry:b.rot}); });
  for(let i=0;i<8;i++){ const x=-12+i*3.2;
    // wall saddle rack: a peg arm on a braced bracket, blanket folded over it, McClellan saddle on top, stirrups hanging
    box(0.09,0.09,0.62,x,1.2,0.47,M.weather2); boxC(0.07,0.07,0.62,x,0.98,0.38,M.weather2,0.72,0,0); box(0.3,0.5,0.04,x,0.9,0.17,M.weather2);
    boxC(0.56,0.025,0.56,x,1.305,0.48,BLANKET); for(const sd of [-1,1]) boxC(0.025,0.3,0.56,x+sd*0.28,1.17,0.48,BLANKET,0,0,sd*0.08);
    push(x,0.48,PI/2,1.33); sph(0.2,0,0.04,0,M.leather,12,1,0.28,1.3); boxC(0.18,0.14,0.05,0,0.11,0.2,M.leather,-0.3,0,0); boxC(0.2,0.12,0.05,0,0.1,-0.22,M.leather,0.3,0,0);
    for(const sd of [-1,1]){ boxC(0.02,0.42,0.07,sd*0.2,-0.2,0.03,M.leatherD,0,0,sd*0.06); torusAt(0.06,0.012,sd*0.22,-0.44,0.03,M.iron,0,PI/2); } pop(); }
  for(let i=0;i<3;i++) hayBale(10+i*0.95,1.4,0,0.1); hayBale(10.5,1.4,0.42,0.3); barrel(-14,1.2); barrel(-13.3,1.4,M.weather2);
  lamp(-8,4,h-0.3); lamp(0,4,h-0.3); lamp(8,4,h-0.3);
  Object.assign(S,{ groom0:[-11.8,d-3.3,0,'in'], groom1:[-6.9,d-3.3,0,'in'], groom2:[-2.1,d-3.3,0,'in'], groom3:[2.7,d-3.3,0,'in'], groom4:[7.5,d-3.3,0,'in'], groom5:[12.3,d-3.3,0,'in'], sgtS:[0,4.4,0,'in'], officerS:[1.6,3.8,-0.4,'in'], hay0:[10.4,2.3,PI,'in'], hay1:[9.4,2.4,PI,'in'], hay2:[11.4,2.6,PI,'in'], hay3:[8.6,3.2,PI/2,'in'], hay4:[12.2,3.0,-PI/2,'in'], hay5:[10.2,3.5,PI,'in'], hay6:[11.2,3.9,PI,'in'], groom6:[-9.4,d-3.3,0,'in'], groom7:[-4.5,d-3.3,0,'in'], groom8:[0.3,d-3.3,0,'in'], groom9:[5.1,d-3.3,0,'in'], groom10:[9.9,d-3.3,0,'in'], groom11:[-13.6,d-3.3,0.3,'in'], back:[-13.5,3.5,0,'hide'] });
};
INT.farrier=(b,S,w,d,h)=>{
  push(-w/2+1.1,d-1.0); box(1.6,0.85,1.2,0,0,0,M.brick); box(1.1,0.06,0.7,0,0.85,0.05,M.coal); boxC(1.4,0.7,1.1,0,1.9,0,M.brick); box(0.55,h+1.5,0.55,0,2.3,-0.2,M.brick); pop(); col(-w/2+0.2,d-1.7,-w/2+2.0,d-0.3);
  push(0.6,3.6); cyl(0.26,0.55,0,0,0,M.bark,10); box(0.55,0.12,0.18,0,0.55,0,M.iron); box(0.7,0.1,0.2,0.05,0.67,0,M.iron); pop(); col(0.25,3.35,0.95,3.85);
  push(w/2-0.4,3,-PI/2); box(2.4,1.0,0.06,0,1.0,0,M.weather2); for(let i=0;i<12;i++) torusAt(0.07,0.015,-1.0+i*0.18,1.5,0.05,M.iron,0,0); pop(); barrel(2.4,d-0.8,M.weather2,false);
  lamp(0,3,h-0.3);
  Object.assign(S,{ anvil:[1.5,3.6,-PI/2,'in'], forge:[-w/2+1.1,d-2.05,0,'in'], back:[2.5,1.2,0,'hide'] });
};
INT.bakery=(b,S,w,d,h)=>{
  push(-1.2,d-1.1); box(3.0,1.6,1.8,0,0,0,M.brick); boxC(0.8,0.5,0.05,0,0.9,0.92,M.coal); box(0.6,h+1.2,0.6,0,1.6,-0.3,M.brick); pop(); col(-2.7,d-2.0,0.3,d-0.2);
  push(2.0,2.4); table(1.8,0.9,M.pine); for(let i=0;i<5;i++) sph(0.12,-0.6+i*0.3,0.8,0,M.cream,8,1.4,0.6,1); pop();
  push(w/2-0.35,d-1.6,-PI/2); box(2.0,1.8,0.45,0,0,0,M.weather2); for(let r=0;r<4;r++){ box(1.9,0.03,0.42,0,0.3+r*0.42,0,M.weather2); for(let i=0;i<6;i++) sph(0.1,-0.75+i*0.3,0.38+r*0.42,0,M.tan,8,1.5,0.6,1); } pop(); col(w/2-0.6,d-2.6,w/2,d-0.6);
  for(let i=0;i<3;i++) sack(-3.0+i*0.5,1.0,0,0.2);
  lamp(0,2.5,h-0.3);
  Object.assign(S,{ oven:[-1.2,d-2.4,0,'in'], table:[2.0,1.65,0,'in'], back:[-3,2.6,0,'hide'] });
};
INT.magazine=(b,S,w,d,h)=>{ for(let i=0;i<8;i++) crate(-1.2+(i%3)*1.0,1.5+Math.floor(i/3)*1.0,0.7); lamp(0,2.5,h-0.3); };
const FX=-215, FZ=205;
const FORTDEFS=[
  {id:'coq',name:"Commanding Officer's Quarters",to:"the Major's quarters",side:'F',rot:0,x:-215,z:250,w:14,d:10,h:4.4,wall:M.white,front:M.white,trim:M.trimG,inner:M.wpGreen,door:{w:1.3},doorGlass:true,win:[[-5.5,-4.3],[-2.6,-1.4],[1.4,2.6],[4.3,5.5]],sideWin:[3,8],awning:true,awningMat:M.shingle,walkExtra:0,sign:["MAJ. T. CRANE","Commanding","#f2ede2","#1e2a44"],interior:INT.officers},
  {id:'oqa',name:"Officers' Quarters (Adjutant)",to:"the Adjutant's quarters",side:'F',rot:0,x:-245,z:250,w:12,d:9,h:4.2,wall:M.white,front:M.white,trim:M.trimG,inner:M.plaster,door:{w:1.2},win:[[-4.6,-3.5],[-2.2,-1.1],[1.1,2.2],[3.5,4.6]],sideWin:[3,7],awning:true,walkExtra:0,noSign:true,interior:INT.officers},
  {id:'oqb',name:"Officers' Quarters (Captain Ashby)",to:"the Captain's quarters",side:'F',rot:0,x:-185,z:250,w:12,d:9,h:4.2,wall:M.white,front:M.white,trim:M.trimG,inner:M.plaster,door:{w:1.2},win:[[-4.6,-3.5],[-2.2,-1.1],[1.1,2.2],[3.5,4.6]],sideWin:[3,7],awning:true,walkExtra:0,noSign:true,interior:INT.officers},
  {id:'barA',name:"Barracks, Company F, 5th Infantry",to:'the infantry barracks',side:'F',rot:PI,x:-240,z:160,w:30,d:8.5,h:4.0,ridgeX:true,pitch:0.45,wall:M.weather,front:M.weather,trim:M.trim,door:{w:1.4},win:[[-12.95,-12.05],[-9.45,-8.55],[-5.95,-5.05],[-2.95,-2.05],[2.05,2.95],[5.05,5.95],[8.55,9.45],[12.05,12.95]].map(a=>[a[0],a[1],1.2,2.5]),backWin:[-12.5,-9,-5.5,-2.5,2.5,5.5,9,12.5],sideWin:[4.25],awning:true,walkExtra:0,sign:["CO. F","5th U.S. Infantry","#efe6cc","#1e2a44"],interior:INT.barracks},
  {id:'barB',name:"Barracks, Company C, 7th Cavalry",to:'the cavalry barracks',side:'F',rot:PI,x:-190,z:160,w:30,d:8.5,h:4.0,ridgeX:true,pitch:0.45,wall:M.weather,front:M.weather,trim:M.trim,door:{w:1.4},win:[[-12.95,-12.05],[-9.45,-8.55],[-5.95,-5.05],[-2.95,-2.05],[2.05,2.95],[5.05,5.95],[8.55,9.45],[12.05,12.95]].map(a=>[a[0],a[1],1.2,2.5]),backWin:[-12.5,-9,-5.5,-2.5,2.5,5.5,9,12.5],sideWin:[4.25],awning:true,walkExtra:0,sign:["CO. C","7th U.S. Cavalry","#efe6cc","#7a5a10"],interior:INT.barracks},
  {id:'mess',name:'Mess Hall & Kitchen',to:'the mess hall',side:'F',rot:PI,x:-215,z:146,w:16,d:9,h:4.0,ridgeX:true,pitch:0.45,wall:M.weather2,front:M.weather2,door:{x:-2.2,w:1.3},win:[[-6.6,-5.6,1.1,2.4],[1.6,2.6,1.1,2.4],[5.4,6.4,1.1,2.4]],backWin:[-5,0,6],walk:false,noSign:true,interior:INT.messhall},
  {id:'hqb',name:'Post Headquarters',to:'headquarters',side:'F',rot:-PI/2,x:-270,z:225,w:12,d:9,h:4.2,wall:M.white,front:M.white,trim:M.trimB,inner:M.plaster,door:{x:1.0,w:1.2},win:[[-4.5,-3.3],[-1.9,-0.7],[2.6,3.8]],sideWin:[3,7],awning:true,walkExtra:0,sign:["HEADQUARTERS","Fort Larkin, Kansas","#f2ede2","#1e2a44"],interior:INT.hq},
  {id:'guard',name:'Guardhouse',to:'the guardhouse',side:'F',rot:-PI/2,x:-270,z:185,w:10,d:8,h:3.8,gable:true,pitch:0.45,wall:M.stone,front:M.stone,trim:M.weather2,door:{x:-1.9,w:1.1},win:[[1.6,2.4,1.4,2.2]],sideWin:[2.5],walk:false,sign:["GUARD HOUSE","","#3a3a3a","#efe6cc"],interior:INT.guardhouse},
  {id:'hosp',name:'Post Hospital',to:'the hospital',side:'F',rot:PI/2,x:-160,z:225,w:14,d:9,h:4.2,wall:M.white,front:M.white,trim:M.trimR,inner:M.plaster,door:{x:-2.4,w:1.3},win:[[-5.6,-4.6],[-0.6,0.6],[2.6,3.6],[4.8,5.8]],backWin:[-1.6,0.6,2.8,5.0],sideWin:[3,6.5],awning:true,walkExtra:0,sign:["POST HOSPITAL","","#f2ede2","#7a2a1e"],interior:INT.hospital},
  {id:'sutler',name:'Post Trader',to:"the post trader's",side:'F',rot:PI/2,x:-160,z:190,w:14,d:10,h:4.4,frontH:6.6,wall:M.weather,front:M.ochre,trim:M.trimR,inner:M.wpRed,door:{x:0,w:1.5},doorGlass:true,win:[[-6,-2,0.95,2.9,4,2],[2,6,0.95,2.9,4,2]],sideWin:[5],awning:true,walkExtra:0,sign:["A. FITCH, POST TRADER","Goods, Liquors, Tobacco & Billiards","#3a2418","#e9c46a"],interior:INT.sutler},
  {id:'qmb',name:"Quartermaster & Commissary Storehouse",to:'the storehouse',side:'F',rot:PI/2,x:-160,z:165,w:16,d:10,h:4.6,ridgeX:true,pitch:0.4,wall:M.weather2,front:M.weather2,door:{x:4.0,w:2.4},bigDoor:true,win:[[-5,-4,1.4,2.4],[0,1,1.4,2.4]],walk:false,sign:["Q.M. & COMMISSARY","","#efe6cc","#1e2a44"],interior:INT.qm},
  {id:'stab',name:'Cavalry Stables',to:'the stables',side:'F',rot:PI,x:-150,z:118,w:30,d:10,h:4.0,ridgeX:true,pitch:0.4,wall:M.weather2,front:M.weather2,floor:M.dirtFloor,door:{w:3.2,h:3.0},bigDoor:true,win:[[-11,-10,1.6,2.4],[-6,-5,1.6,2.4],[5,6,1.6,2.4],[10,11,1.6,2.4]],walk:false,noSign:true,interior:INT.stables},
  {id:'farrier',name:"Farrier's Shop",to:"the farrier's shop",side:'F',rot:PI,x:-178,z:118,w:8,d:7,h:3.6,gable:true,pitch:0.5,wall:M.weather2,front:M.weather2,floor:M.dirtFloor,door:{w:3.0,h:2.6},bigDoor:true,walk:false,noSign:true,interior:INT.farrier},
  {id:'bakery',name:'Post Bakery',to:'the bakery',side:'F',rot:PI,x:-265,z:135,w:8,d:6,h:3.4,gable:true,pitch:0.5,wall:M.stone,front:M.stone,trim:M.weather2,door:{x:1.5,w:1.1},win:[[-2.6,-1.6,1.3,2.2]],walk:false,noSign:true,interior:INT.bakery},
  {id:'mag',name:'Powder Magazine',to:'the magazine',side:'F',rot:-PI/2,x:-300,z:245,w:5,d:5,h:3.0,gable:true,pitch:0.5,wall:M.stone,front:M.stone,door:{w:1.0},walk:false,noSign:true,interior:INT.magazine}
];
function buildFort(){
  for(const b of FORTDEFS){ building(b); if(b.outdoor){ FR=b.M.clone().multiply(new THREE.Matrix4().makeTranslation(0,b.walk===false?0:0.3,0)); b.outdoor(); } }
  FR=new THREE.Matrix4();
  const pg=T.dirt.clone(); pg.repeat.set(8,6.5); pg.needsUpdate=true; const pm=new THREE.Mesh(new THREE.PlaneGeometry(100,80),new THREE.MeshLambertMaterial({map:pg,color:0xd8c8a8})); pm.rotation.x=-PI/2; pm.position.set(FX,0.035,FZ); pm.material.color.setHex(0xc0a882); pm.receiveShadow=true; scene.add(pm);
  // flagstaff & guns
  cyl(0.22,0.6,FX,0,FZ,M.stone,10,0.3); cyl(0.16,22,FX,0.6,FZ,M.white,10,0.08); sph(0.2,FX,22.7,FZ,M.brass,8); box(3.0,0.1,0.1,FX,18,FZ,M.white); for(let i=0;i<4;i++){ const a=i*PI/2+PI/4; box(0.05,0.05,2.6,FX+Math.cos(a)*1.3,0.3,FZ+Math.sin(a)*1.3,M.iron); }
  col(FX-0.3,FZ-0.3,FX+0.3,FZ+0.3);
  cannon(FX+7,FZ+0.5,PI); cannon(FX-7,FZ+0.5,PI);
  for(let i=0;i<4;i++){ sph(0.11,FX+6+i*0.24,0.11,FZ-1.4,M.iron,8); sph(0.11,FX-8+i*0.24,0.11,FZ-1.4,M.iron,8); }
  // sentry boxes
  for(const [x,z,ry] of [[-263.5,183,PI/2],[-140,104.5,PI]]){ push(x,z,ry); box(1.1,2.4,1.1,0,0,0,M.white); boxC(1.3,0.1,1.3,0,2.5,0,M.shingle,0.15,0,0); box(0.9,2.0,0.05,0,0.05,0.56,M.dark); pop(); }
  // picket line & woodpiles & wagons
  { // picket line: a hemp rope stretched between stout posts, with the troop horses tied along it
    const hemp=lam(0xa08e66); for(const x of [-162,-150,-138]){ box(0.2,1.65,0.2,x,0,124,M.weather2); cyl(0.11,0.06,x,1.65,124,M.weather2,8); col(x-0.12,123.88,x+0.12,124.12); }
    for(let k=0;k<24;k++){ const x0=-162+k, x1=x0+1, sag=a=>0.13*Math.sin(((a+162)%12)/12*PI); const y0=1.52-sag(x0), y1=1.52-sag(x1); boxC(1.02,0.03,0.03,(x0+x1)/2,(y0+y1)/2,124,hemp,0,0,Math.atan2(y1-y0,1)); }
    col(-162,123.97,-138,124.03);
    for(let i=0;i<6;i++){ const x=-159+i*3.6; boxC(0.016,0.42,0.016,x,1.6,123.86,hemp,-0.5,0,0); } }
  for(const [x,z] of [[-230,131],[-198,131]]){ for(let i=0;i<40;i++) cylC(0.09,1.0,x+(i%10)*0.22,0.1+Math.floor(i/10)*0.17,z,M.bark,PI/2,0,0,6); push(x+3,z+1.5); cyl(0.3,0.5,0,0,0,M.bark,8); pop(); }
  wagonStatic(-148,150,PI/2,true); wagonStatic(-148,142,PI/2,true); wagonStatic(-200,138,0,false);
  push(-188,137); box(1.5,1.1,2.8,0,0.6,0,M.olive); cyl(0.65,2.4,0,1.1,0,M.olive,10); for(const [wx,wz] of [[-0.8,1],[0.8,1],[-0.8,-1],[0.8,-1]]) wheel(wx,0.55,wz,0.55,PI/2,0,M.olive); pop();
  // laundresses' row
  for(let i=0;i<3;i++){ const z=160+i*11; push(-300,z,PI/2); box(4.2,2.3,3.6,0,0,0,M.weather2); boxC(4.6,0.07,4.2,0,2.4,0,M.canvasD,0.1,0,0); box(0.85,1.9,0.04,-0.8,0,1.81,M.dark); cyl(0.07,0.9,1.4,2.2,-1.0,M.iron,8); pop(); col(-301.8,z-2.1,-298.2,z+2.1);
    push(-296,z+3); cyl(0.38,0.5,0,0,0,M.tin,12,0.42); cyl(0.33,0.01,0,0.46,0,M.water,12); pop(); }
  push(-293,172); for(let i=0;i<3;i++){ const a=i/3*PI*2; boxC(0.04,1.3,0.04,Math.cos(a)*0.4,0.6,Math.sin(a)*0.4,M.iron,Math.sin(a)*0.3,0,-Math.cos(a)*0.3); } cyl(0.35,0.45,0,0.35,0,M.iron,10,0.3); pop();
  box(0.08,1.9,0.08,-292,0,178,M.weather2); box(0.08,1.9,0.08,-292,0,190,M.weather2); box(0.015,0.015,12,-292,1.85,184,M.canvasD); for(let i=0;i<9;i++) box(0.02,0.6,0.6+R()*0.3,-292,1.2,178.8+i*1.3,pick([M.cream,BLANKET,M.white,M.cloth2]));
  // fort sign and road
  push(-160,148,-0.8); box(0.15,2.6,0.15,-1.6,0,0,M.weather2); box(0.15,2.6,0.15,1.6,0,0,M.weather2); pop(); FR=new THREE.Matrix4(); signBoard('FORT LARKIN, KANSAS','Co. C, 7th Cavalry. Co. F, 5th Infantry',3.4,1.0,-160,2.1,148,'#efe6cc','#1e2a44',-0.8+PI);
  const road=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0); boxC(5,0.02,L,(x0+x1)/2,0.02,(z0+z1)/2,M.dirtFloor,0,Math.atan2(x1-x0,z1-z0),0); };
  road(-112,6,-140,80); road(-140,80,-145,108); road(-145,108,-163,150);
  flush(scene);
  // ford: open a gap in the creek
  for(const c of COLS){ if(c.z0===CREEK.z0 && c.x0<-150 && c.x1>-140){ const old=c.x1; c.x1=-150; COLS.push({x0:-140,x1:old,z0:c.z0,z1:c.z1}); break; } }
  const fd=new THREE.Mesh(new THREE.PlaneGeometry(10,CREEK.z1-CREEK.z0+1),new THREE.MeshLambertMaterial({color:0x8aa0a0,transparent:true,opacity:0.6})); fd.rotation.x=-PI/2; fd.position.set(-145,0.04,(CREEK.z0+CREEK.z1)/2); scene.add(fd);
  // stable horses & picket horses
  for(const s of PLACES.stab.b.horses){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x2a2018,0x6a4a2a]),false); h.g.position.set(s.p.x,F,s.p.z); h.g.rotation.y=s.ry; scene.add(h.g); ANIMALS.push(h); }
  for(let i=0;i<6;i++){ const h=makeHorse(pick([0x5a3a22,0x8a5a32,0x3a2a1a]),i%2===0); h.g.position.set(-159+i*3.6,0,125.3); h.g.rotation.y=PI; scene.add(h.g); ANIMALS.push(h); }
  // garrison flag
  const fg=new THREE.PlaneGeometry(4.6,2.4,16,8); const fm=new THREE.MeshLambertMaterial({map:flagTex(),side:THREE.DoubleSide}); FORTFLAG.mesh=new THREE.Mesh(fg,fm); FORTFLAG.base=fg.attributes.position.array.slice(); FORTFLAG.mesh.castShadow=true; scene.add(FORTFLAG.mesh);
  // places
  const P={id:'parade',name:'the parade ground',to:'the parade ground',kind:'out',street:null,spots:{}}; const ps=(k,x,z,ry,o={})=>{ P.spots[k]={name:k,x,z,ry,mode:'out',seat:!!o.seat,sh:o.sh,via:[]}; };
  let n=0; for(const zz of [181.5,178.5]) for(let i=0;i<5;i++) ps('d'+(n++),FX-6+i*3,zz,0);
  ps('sgtDrill',FX,186.5,PI); ps('officer',FX-3,190,PI); ps('officer2',FX+3,190,PI); ps('bugle',FX+2.2,FZ-1.2,PI); ps('flag0',FX-0.9,FZ-0.6,0.6); ps('flag1',FX+0.9,FZ-0.6,-0.6);
  ps('retreatOff',FX-2,FZ-4,PI); ps('retreat2',FX,FZ-4,PI); ps('retreat3',FX+2,FZ-4,PI); ps('gun0',FX+7,FZ+2.4,PI); ps('wood0',-229,132.8,0); ps('wood1',-197,132.8,0); ps('water',-188,134.8,PI); for(let i=0;i<6;i++) ps('wat'+i,-190.5+i*1.2,133.6-(i%2)*0.8,PI); ps('gun1',FX-7,FZ+2.4,PI); for(let i=4;i<8;i++) ps('police'+i,FX-38+(i-4)*24,FZ-20+(i%2)*30,R()*6);
  for(let i=0;i<4;i++) ps('police'+i,FX-30+i*20,FZ+15-(i%2)*25,R()*6); ps('pol_sgt',FX-12,FZ+3,PI/2); ps('pol_sgt2',FX+12,FZ-8,-PI/2);
  PLACES.parade=P;
  const post=(id,name,x,z,ry,ax,az,arx,rx,rz)=>{ PLACES[id]={id,name,to:name,kind:'out',street:null,spots:{ beat:{name:'beat',x,z,ry,mode:'out',via:[],alt:{x:ax,z:az,ry:arx}}, relieve:{name:'relieve',x:rx,z:rz,ry:faceTo(rx,rz,x,z),mode:'out',via:[]}, check:{name:'check',x:rx+0.8,z:rz+0.6,ry:faceTo(rx+0.8,rz+0.6,x,z),mode:'out',via:[]} }}; };
  post('post1','Post No. 1, the guardhouse',-263,177,0,-263,193,PI,-265,185); post('post2','Post No. 2, the stables',-162,104,PI/2,-138,104,-PI/2,-150,106.5);
  PLACES.suds={id:'suds',name:"the laundresses' row",to:'Suds Row',kind:'out',street:null,spots:{ tub0:{name:'tub0',x:-295.2,z:163.6,ry:-PI/2,mode:'out',via:[]}, tub1:{name:'tub1',x:-295.2,z:174.6,ry:-PI/2,mode:'out',via:[]}, kettle:{name:'kettle',x:-292.4,z:172.6,ry:PI,mode:'out',via:[]}, line:{name:'line',x:-291.2,z:184,ry:-PI/2,mode:'out',via:[]}, hut0:{name:'hut0',x:-298.6,z:160.8,ry:0,mode:'hide',via:[]}, hut1:{name:'hut1',x:-298.6,z:171.8,ry:0,mode:'hide',via:[]} }};
  POIS.push({name:'Fort Larkin',note:'An open frontier post across the creek: parade ground, barracks, officers\' row, stables and guardhouse.',x:FX,z:168,yaw:PI});
  POIS.push({name:'The ford',note:'Where the fort road crosses Bluestem Creek.',x:-145,z:84,yaw:PI});
}
const FORTFLAG={mesh:null,base:null,y:0};
