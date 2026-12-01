(window.__RG=window.__RG||{})["fort"]=function(__C){"use strict";
const {lam,M,box,col,boxC,push,wheel,PI,cylC,sph,pop,ctex,INT,stove,table,bench,wall,desk,seat,lamp,cyl,barrel,sack,shelves,picture,clock,texPanel,flagTex,rifleRack,counter,goodsOn,pick,tableSet,crate,W,torusAt,hayBale,building,THREE,T,scene,wagonStatic,signBoard,flush,COLS,CREEK,PLACES,makeHorse,F,ANIMALS,faceTo,POIS,floorRect,playBugle,TRAIN,whistle,TRAIN_X,bell,player}=__C;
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
  push(3.0,4.6,0); box(1.4,0.1,2.6,0,0.72,0,M.walnut); box(1.25,0.03,2.45,0,0.82,0,M.felt); for(const [sx,sz] of [[-0.6,-1.2],[0.6,-1.2],[-0.6,1.2],[0.6,1.2]]) box(0.12,0.72,0.12,sx,0,sz,M.walnut); for(let i=0;i<6;i++) sph(0.03,-0.3+__C.R()*0.6,0.86,-0.9+__C.R()*1.8,pick([M.cream,M.trimR,M.black,M.trimY]),8); pop(); col(2.3,3.3,3.7,5.9);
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
  for(const b of FORTDEFS){ building(b); if(b.outdoor){ __C.FR=b.M.clone().multiply(new THREE.Matrix4().makeTranslation(0,b.walk===false?0:0.3,0)); b.outdoor(); } }
  __C.FR=new THREE.Matrix4();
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
  box(0.08,1.9,0.08,-292,0,178,M.weather2); box(0.08,1.9,0.08,-292,0,190,M.weather2); box(0.015,0.015,12,-292,1.85,184,M.canvasD); for(let i=0;i<9;i++) box(0.02,0.6,0.6+__C.R()*0.3,-292,1.2,178.8+i*1.3,pick([M.cream,BLANKET,M.white,M.cloth2]));
  // fort sign and road
  push(-160,148,-0.8); box(0.15,2.6,0.15,-1.6,0,0,M.weather2); box(0.15,2.6,0.15,1.6,0,0,M.weather2); pop(); __C.FR=new THREE.Matrix4(); signBoard('FORT LARKIN, KANSAS','Co. C, 7th Cavalry. Co. F, 5th Infantry',3.4,1.0,-160,2.1,148,'#efe6cc','#1e2a44',-0.8+PI);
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
  ps('retreatOff',FX-2,FZ-4,PI); ps('retreat2',FX,FZ-4,PI); ps('retreat3',FX+2,FZ-4,PI); ps('gun0',FX+7,FZ+2.4,PI); ps('wood0',-229,132.8,0); ps('wood1',-197,132.8,0); ps('water',-188,134.8,PI); for(let i=0;i<6;i++) ps('wat'+i,-190.5+i*1.2,133.6-(i%2)*0.8,PI); ps('gun1',FX-7,FZ+2.4,PI); for(let i=4;i<8;i++) ps('police'+i,FX-38+(i-4)*24,FZ-20+(i%2)*30,__C.R()*6);
  for(let i=0;i<4;i++) ps('police'+i,FX-30+i*20,FZ+15-(i%2)*25,__C.R()*6); ps('pol_sgt',FX-12,FZ+3,PI/2); ps('pol_sgt2',FX+12,FZ-8,-PI/2);
  PLACES.parade=P;
  const post=(id,name,x,z,ry,ax,az,arx,rx,rz)=>{ PLACES[id]={id,name,to:name,kind:'out',street:null,spots:{ beat:{name:'beat',x,z,ry,mode:'out',via:[],alt:{x:ax,z:az,ry:arx}}, relieve:{name:'relieve',x:rx,z:rz,ry:faceTo(rx,rz,x,z),mode:'out',via:[]}, check:{name:'check',x:rx+0.8,z:rz+0.6,ry:faceTo(rx+0.8,rz+0.6,x,z),mode:'out',via:[]} }}; };
  post('post1','Post No. 1, the guardhouse',-263,177,0,-263,193,PI,-265,185); post('post2','Post No. 2, the stables',-162,104,PI/2,-138,104,-PI/2,-150,106.5);
  PLACES.suds={id:'suds',name:"the laundresses' row",to:'Suds Row',kind:'out',street:null,spots:{ tub0:{name:'tub0',x:-295.2,z:163.6,ry:-PI/2,mode:'out',via:[]}, tub1:{name:'tub1',x:-295.2,z:174.6,ry:-PI/2,mode:'out',via:[]}, kettle:{name:'kettle',x:-292.4,z:172.6,ry:PI,mode:'out',via:[]}, line:{name:'line',x:-291.2,z:184,ry:-PI/2,mode:'out',via:[]}, hut0:{name:'hut0',x:-298.6,z:160.8,ry:0,mode:'hide',via:[]}, hut1:{name:'hut1',x:-298.6,z:171.8,ry:0,mode:'hide',via:[]} }};
  POIS.push({name:'Fort Larkin',note:'An open frontier post across the creek: parade ground, barracks, officers\' row, stables and guardhouse.',x:FX,z:168,yaw:PI});
  POIS.push({name:'The ford',note:'Where the fort road crosses Bluestem Creek.',x:-145,z:84,yaw:PI});
}
const FORTFLAG={mesh:null,base:null,y:0};

/* =================== People: garrison, herd, outlaws, visitors =================== */
const SOLD={coat:0x26304a,pants:0x7f9cbf,hat:'kepi',hatC:M_KEPI,boot:0x111111};
function soldierLook(o={}){ return Object.assign({},SOLD,{skin:pick([0xd9a882,0xe8b898,0xc89870,0xf0c0a0]),hair:pick([0x2a1a10,0x6a4a2a,0xa0602a,0x3a2a1a]),beard:pick(['mus',null,null,'mutton','full']),beardC:undefined},o); }
const CALLS=[[5.5,'Reveille'],[6.0,'Stable Call'],[6.5,'Mess Call'],[7.25,'Fatigue Call'],[8.5,'Drill Call'],[10.5,'Recall'],[12,'Mess Call'],[13,'Fatigue Call'],[16,'Stable Call'],[17.5,'Mess Call'],[18.6,'Retreat'],[21,'Tattoo'],[21.4,'Taps']];
function mergeInserts(base,ins){ // ins: [t0,t1,entry]
  const out=base.map(e=>e.slice()); const at=t=>{ let idx=0; for(let i=0;i<base.length;i++) if(base[i][0]<=t) idx=i; return base[idx]; };
  for(const [t0,t1,e] of ins){ const b=at(t1); out.push([t0,...e]); out.push([t1,...b.slice(1)]); }
  out.sort((a,b)=>a[0]-b[0]); return out; }
const TXT={
  reveille:"Answering roll call. The first sergeant reads every name and woe to the man who sleeps through it.",
  groom:"Stable call. Grooming my horse. The sergeant runs a white glove over every one.",
  breakfast:"Breakfast. Hash, hardtack and coffee black as the Major's boots.",
  police:"Policing the parade ground. Every scrap of paper and every cigar butt.",
  drill:"At drill. Shoulder arms, right face, forward march, the whole morning long.",
  rifle:"Cleaning my Springfield. It must shine for Sunday inspection.",
  carbine:"Cleaning my carbine and oiling my saddle.",
  dinner:"Dinner. Bean soup and boiled beef, same as yesterday.",
  wood:"Fatigue detail, chopping wood for the kitchens.",
  water:"Fatigue detail, hauling water from the creek in the water wagon.",
  hay:"Forking hay for the horses.",
  supper:"Supper. Bread, coffee and what is left of the beef.",
  retreat:"Standing retreat formation while the flag comes down.",
  tattoo:"Tattoo roll call. Then lights out.",
  sutler:"Taking a glass at the post trader's. Fitch waters his whiskey, but it is the only whiskey there is.",
  billiards:"Watching the officers at billiards.",
  porch:"Sitting on the barracks porch, mending my socks.",
  letter:"Writing a letter home.",
  pass:"On pass in town. Sixteen dollars a month does not go far in Bluestem."
};
function infLine(id,name,bar,bunk,origin,extra={}){
  const s=[[0,bar,'bunk'+bunk,'sleep',""],[5.45,bar,'line*','stand',TXT.reveille],[5.9,bar,'porch*','sit',"Blacking my shoes before breakfast."],[6.45,'mess','mess*','eat',TXT.breakfast],[7.2,'parade',extra.fat1||'police*','sweep',TXT.police],[8.45,'parade','d*','drill',TXT.drill],[10.5,bar,'table*','work',TXT.rifle],[11.95,'mess','mess*','eat',TXT.dinner],[13,'parade',extra.fat2||'police*',extra.fat2a||'sweep',extra.fat2t||TXT.police],[16,bar,extra.free||'porch*','sit',TXT.letter],[17.45,'mess','mess*','eat',TXT.supper],[18.5,bar,'line*','stand',TXT.retreat],[19,extra.eve||'sutler',extra.eveSpot||'bar*',extra.eveA||'drink',extra.eveT||TXT.sutler],[20.9,bar,'line*','stand',TXT.tattoo],[21.4,bar,'bunk'+bunk,'sleep',""]];
  return {id,name,role:'Private, Co. F, 5th Infantry',look:soldierLook(extra.look),who:"Private "+name.split(' ').slice(-1)[0]+", Company F, Fifth Infantry. "+origin,news:extra.news,s,soldier:1};
}
function cavLine(id,name,bunk,origin,extra={}){
  const bar='barB';
  const s=[[0,bar,'bunk'+bunk,'sleep',""],[5.45,bar,'line*','stand',TXT.reveille],[5.95,'stab','groom*','work',TXT.groom],[6.45,'mess','mess*','eat',TXT.breakfast],[7.2,'stab','hay*','work',TXT.hay],[8.45,'stab','back','hide',"At mounted drill."],[10.6,bar,'table*','work',TXT.carbine],[11.95,'mess','mess*','eat',TXT.dinner],[13,'parade',extra.fat||'wat*','work',extra.fatT||TXT.water],[15.95,'stab','groom*','work',TXT.groom],[17.45,'mess','mess*','eat',TXT.supper],[18.5,bar,'line*','stand',TXT.retreat],[19,extra.eve||'sutler',extra.eveSpot||'bar*',extra.eveA||'drink',extra.eveT||TXT.sutler],[20.9,bar,'line*','stand',TXT.tattoo],[21.4,bar,'bunk'+bunk,'sleep',""]];
  return {id,name,role:'Private, Co. C, 7th Cavalry',look:soldierLook(Object.assign({stripe:0xc8a030},extra.look)),who:"Private "+name.split(' ').slice(-1)[0]+", Company C, Seventh Cavalry. "+origin,news:extra.news,s,soldier:1,rides:1};
}
function guardLine(id,name,relief,post,bunkGuard,origin){
  const s=[]; for(let b=0;b<12;b++){ const t=b*2; const on=(b%3)===relief; if(on) s.push([t,'post'+post,'beat',post===3?'spy':'patrol',post===3?"Watching from the lookout tower. You can see the whole country from up here, clear to the breaks.":"Walking Post Number "+post+". Halt! Who comes there?"]); else { const night=(t<5||t>=21)&&((b+relief)%2===0); s.push([t,'guard',night?'gcot*':'gtable*',night?'sleep':'sit',night?"":"Off relief. A guard sleeps in his clothes and eats when he can."]); } }
  if(relief!==2) { s.push([6.45,'mess','mess*','eat',TXT.breakfast]); s.push([6.95,'guard','gtable*','sit',"Off relief, waiting on the next turn."]); }
  s.sort((a,b)=>a[0]-b[0]); const clean=[]; for(const e of s){ if(clean.length&&clean[clean.length-1][0]===e[0]) clean[clean.length-1]=e; else clean.push(e); }
  return {id,name,role:'Private, Co. F, on guard',look:soldierLook(),who:"Private "+name.split(' ').slice(-1)[0]+", Company F, Fifth Infantry, on guard today. "+origin,s:clean,soldier:1,guard:1};
}
const PEOPLE2=[
 {id:'crane',name:'Maj. Thaddeus Crane',role:'Commanding Officer, Fort Larkin',look:{coat:0x1e2a44,longcoat:1,pants:0x2a3550,hat:'kepi',hatC:M_KEPI,beard:'full',beardC:0x9a9a9a,hair:0x9a9a9a,badge:0,shoulder:0xd8b040},
  who:"Major Thaddeus Crane, commanding Fort Larkin. Brevet colonel of volunteers in the late war, major of regulars in this one.",
  news:["Department headquarters at Leavenworth wants the Breen gang taken before the paymaster comes through. I have sent Captain Ashby into the breaks twice.","The Kansas Pacific runs to Denver now. Half our work these days is guarding the line."],
  s:[[0,'coq','bed','sleep',""],[6.5,'coq','parlor0','eat',"Breakfast in my quarters. Mrs. Crane stayed in Leavenworth, so I eat alone."],[7.5,'hqb','co','write',"Reviewing the morning report. Two sick, one in the guardhouse, four on detached service."],[9,'parade','officer','stand',"Watching Sergeant Bauer drill the infantry."],[10.5,'hqb','co','write',"Signing orders and answering letters from Leavenworth."],[12,'coq','parlor0','eat',"Dinner in my quarters."],[13,'hqb','co','write',"Reading court-martial papers. Private Grady again."],[15,'hosp','round2','stand',"Inspecting the hospital with Doctor Hart."],[16,'coq','parlor2','read',"Reading the Army and Navy Journal."],[18.45,'parade','retreatOff','stand',"Taking retreat. The flag comes down at sunset."],[19,'coq','parlor0','eat',"Supper."],[20,'coq','parlor2','read',"Reading by the lamp."],[22,'coq','bed','sleep',""]]},
 {id:'pell',name:'1st Lt. Edwin Pell',role:'Post Adjutant',look:{coat:0x1e2a44,pants:0x2a3550,hat:'kepi',hatC:M_KEPI,beard:'mus',hair:0x6a4a2a,shoulder:0xd8b040},
  who:"First Lieutenant Edwin Pell, post adjutant. I write every order the Major signs and a good many he never reads.",
  news:["The paymaster is due from Fort Harker in ten days with four months' pay for the garrison. Half the town knows it, which worries me."],
  s:[[0,'oqa','bed','sleep',""],[6.4,'oqa','parlor1','eat',"Breakfast."],[7,'hqb','adj','write',"Making up the morning report."],[12,'oqa','parlor1','eat',"Dinner."],[13,'hqb','adj','write',"Copying orders into the order book."],[16,'depot','ticketF','stand',"Wiring the morning report to Leavenworth."],[17,'hqb','adj','write',"Back at my desk."],[18.45,'parade','retreat2','stand',"Taking retreat."],[19,'sutler','tb*','sit',"Taking a glass at Fitch's with the other officers."],[21.5,'oqa','bed','sleep',""]],rides:1},
 {id:'ashby',name:'Capt. Robert Ashby',role:'Commanding Co. C, 7th Cavalry',look:{coat:0x1e2a44,pants:0x2a3550,hat:'slouch',hatC:0x1a1a1a,beard:'goatee',hair:0xa06030,shoulder:0xd8b040,gunbelt:1,stripe:0xc8a030},
  who:"Captain Robert Ashby, Company C, Seventh Cavalry. I rode with Sheridan in the Shenandoah and with the regiment to the Washita.",
  news:["We trailed the Breen gang into the Smoky Hill breaks last month and lost them in the cedars. Tanner swears they have a dugout in there."],
  s:[[0,'oqb','bed','sleep',""],[5.95,'stab','officerS','stand',"Inspecting stable call."],[7,'oqb','parlor1','eat',"Breakfast."],[8.45,'stab','back','hide',"Leading mounted drill."],[10.6,'hqb','visitor','sit',"Reporting to the Major."],[11.2,'oqb','desk','write',"Writing up the company returns."],[12,'oqb','parlor1','eat',"Dinner."],[14,'sutler','cue0','cue',"Playing billiards with Dorsey. He owes me four dollars already."],[15.95,'stab','officerS','stand',"Inspecting evening stable call."],[17.5,'oqb','parlor1','eat',"Supper."],[18.45,'parade','retreat3','stand',"Taking retreat."],[19,'hotel','dine*','eat',"Dining in town with Colonel Hale, the cattle buyer. He knows horses."],[21.3,'oqb','bed','sleep',""]],rides:1},
 {id:'dorsey',name:'2nd Lt. Frank Dorsey',role:'Officer of the Day, 5th Infantry',look:{coat:0x1e2a44,pants:0x2a3550,hat:'kepi',hatC:M_KEPI,beard:null,hair:0xc09050,shoulder:0xd8b040,sash:0xa02020},
  who:"Second Lieutenant Frank Dorsey, Fifth Infantry. West Point, class of '69, and officer of the day today, which means I sleep at the guardhouse.",
  news:["Officer of the day inspects the guard at midnight and again before dawn. The sentries know my step by now."],
  s:[[0,'guard','ocot','sleep',""],[5.3,'parade','retreat2','stand',"Taking reveille."],[6.2,'oqa','parlor0','eat',"Breakfast with Pell."],[7.3,'post1','check','stand',"Inspecting the guard."],[8.45,'parade','officer2','stand',"Watching the drill."],[10.5,'qmb','visitor','stand',"Counting the commissary stores with Sergeant Price."],[12,'oqa','parlor0','eat',"Dinner."],[13,'sutler','cue1','cue',"Practicing at billiards before Ashby comes."],[16,'post2','check','stand',"Inspecting the stable sentry."],[17,'guard','otable0','write',"Writing up the guard report."],[18.6,'oqa','parlor0','eat',"Supper."],[20,'guard','otable0','sit',"Sitting up with the guard."],[22,'guard','ocot','sleep',""]]},
 {id:'hart',name:'Dr. Lucius Hart',role:'Assistant Surgeon, U.S. Army',look:{coat:0x1e2a44,longcoat:1,pants:0x2a3550,hat:'kepi',hatC:M_KEPI,beard:'mutton',hair:0x5a4a3a,shoulder:0x2a6a3a},
  who:"Assistant Surgeon Lucius Hart, Medical Department. I treat ague, dysentery, saddle galls, broken heads and the occasional arrow.",
  news:["Quinine is the soldier's bread out here. I dose half the garrison every morning at sick call."],
  s:[[0,'hosp','back','hide',""],[6,'hosp','round','stand',"Morning rounds. Private Coyle has the shakes again."],[7.5,'hosp','surgeon','write',"Sick call. Every malingerer in the post lines up at once."],[10,'hosp','round','stand',"Changing Wills's bandages."],[11,'hosp','surgeon','write',"Writing the sick report."],[12,'hosp','back','hide',""],[13,'hosp','surgeon','write',"Reading the Medical Record."],[15,'hosp','round','stand',"Rounds with the Major."],[16,'drug','cust','stand',"Comparing notes with Doctor Whitcomb in town."],[17.5,'hosp','surgeon','write',"Back at the hospital."],[19,'sutler','tb*','sit',"Taking a glass at Fitch's."],[21,'hosp','back','hide',""]],rides:1},
 {id:'rourke',name:'1st Sgt. Michael Rourke',role:'First Sergeant, Co. F, 5th Infantry',look:soldierLook({beard:'walrus',hair:0x8a8a8a,stripe:0x2a5aa0,chev:1}),
  who:"First Sergeant Michael Rourke, Company F. Twenty-two years in the army: Mexico, the war, and now this. County Mayo before that.",
  news:["Three men of H Company deserted last week for the Colorado mines. The army pays sixteen dollars a month and the mines pay five a day."],
  s:[[0,'barA','sgtbunk','sleep',""],[5.3,'barA','sgtLine','teach',"Calling the roll. Answer up, ye heathens."],[6,'barA','sgtdesk','write',"Making up the company morning report."],[6.45,'mess','sgtMess','stand',"Seeing the men fed."],[7.2,'parade','pol_sgt','stand',"Supervising police call."],[8.45,'barA','sgtdesk','write',"Writing up the duty roster."],[10.5,'hqb','orderly','stand',"Bringing the company report to headquarters."],[11.3,'barA','sgtdesk','write',"Back at my desk."],[11.95,'mess','sgtMess','stand',"Seeing the men fed."],[13,'parade','pol_sgt','stand',"Supervising the fatigue details."],[16,'barA','sgtdesk','write',"Checking the clothing accounts."],[17.45,'mess','sgtMess','stand',"Seeing the men fed."],[18.4,'barA','sgtLine','teach',"Forming the company for retreat."],[19,'sutler','bar*','drink',"One glass. A first sergeant drinks one glass where the men can see him."],[20.8,'barA','sgtLine','teach',"Tattoo roll call."],[21.5,'barA','sgtbunk','sleep',""]]},
 {id:'bauer',name:'Sgt. Hans Bauer',role:'Sergeant, Co. F, 5th Infantry',look:soldierLook({beard:'full',beardC:0xc8a060,hair:0xc8a060,stripe:0x2a5aa0,chev:1}),
  who:"Sergeant Hans Bauer, Company F. Born in Baden, fought at Gettysburg with the Eleventh Corps, and now I teach Irish farm boys to march.",
  news:["My brother writes that the Prussians have Metz under siege. Germany will be one country before Christmas."],
  s:[[0,'barA','sgtbunk2','sleep',""],[5.4,'barA','sgtLine2','stand',"Standing reveille."],[6.45,'mess','sgtMess2','eat',"Breakfast."],[7.2,'barA','table*','sit',"Reading the drill manual. Upton's new tactics."],[8.4,'parade','sgtDrill','teach',"Drilling the company. Shoulder arms! Right face! By company, forward, march!"],[10.5,'barA','porch*','sit',"Resting my voice."],[11.95,'mess','sgtMess2','eat',"Dinner."],[13,'parade','pol_sgt2','stand',"Supervising the wood detail."],[16,'barA','table*','sit',"Playing cards with the corporals."],[17.45,'mess','sgtMess2','eat',"Supper."],[18.4,'barA','sgtLine2','stand',"Forming for retreat."],[19,'sutler','bar*','drink',"Taking a beer. Fitch's beer is a crime against Bavaria."],[20.8,'barA','sgtLine2','stand',"Tattoo."],[21.5,'barA','sgtbunk2','sleep',""]]},
 {id:'cobb',name:'Sgt. Isaiah Cobb',role:'Sergeant, Co. C, 7th Cavalry',look:soldierLook({beard:'mus',hair:0x3a2a1a,stripe:0xc8a030,chev:1,gunbelt:1}),
  who:"Sergeant Isaiah Cobb, Company C, Seventh Cavalry. Ohio farm boy. I have been in the saddle since '62.",
  news:["Four horses went missing off our picket line in August. Tanner tracked them toward the breaks before the rain washed the trail out."],
  s:[[0,'barB','sgtbunk','sleep',""],[5.3,'barB','sgtLine','teach',"Calling the roll."],[5.95,'stab','sgtS','stand',"Running stable call. Curry that horse, Hobbs, do not pet him."],[6.45,'mess','mess*','eat',"Breakfast."],[7.2,'barB','sgtdesk','write',"Making up the horse list."],[8.45,'stab','back','hide',"At mounted drill."],[10.6,'farrier','back','hide',"Seeing the farrier about shoes."],[11.2,'barB','sgtdesk','write',"Writing up the stable report."],[11.95,'mess','mess*','eat',"Dinner."],[13,'parade','water','stand',"Overseeing the water detail."],[15.95,'stab','sgtS','stand',"Running evening stable call."],[17.45,'mess','mess*','eat',"Supper."],[18.4,'barB','sgtLine','teach',"Forming for retreat."],[19,'sutler','bar*','drink',"Taking a glass."],[20.8,'barB','sgtLine','teach',"Tattoo roll call."],[21.5,'barB','sgtbunk','sleep',""]],rides:1},
 {id:'price',name:'Sgt. Alonzo Price',role:'Quartermaster Sergeant',look:soldierLook({beard:'mutton',hair:0x5a5a5a,stripe:0x8a8a8a,chev:1}),
  who:"Quartermaster Sergeant Alonzo Price. Every barrel of pork, every sack of flour and every horseshoe nail on this post passes through my book.",
  s:[[0,'qmb','back','hide',""],[6.45,'mess','mess*','eat',"Breakfast."],[7.2,'qmb','clerk','write',"Issuing rations to the company cooks."],[9,'qmb','stack0','work',"Counting barrels of salt pork. The count never matches."],[11,'qmb','clerk','write',"Posting the ledger."],[11.95,'mess','mess*','eat',"Dinner."],[13,'qmb','stack1','work',"Checking the new wagonload of grain."],[15,'qmb','clerk','write',"Writing the monthly return."],[17.45,'mess','mess*','eat',"Supper."],[19,'sutler','bar*','drink',"Taking a glass."],[21,'qmb','back','hide',""]]},
 {id:'whitlow',name:'Cpl. Dan Whitlow',role:'Corporal of the Guard',look:soldierLook({beard:null,hair:0x8a5a2a,stripe:0x2a5aa0,chev:1}),guardCpl:1,
  who:"Corporal Dan Whitlow, corporal of the guard. I post the reliefs every two hours, day and night, and the flag goes up and down by my hand.",
  s:[]},
 {id:'kelly',name:'Trumpeter Tim Kelly',role:'Trumpeter, Co. C, 7th Cavalry',look:soldierLook({beard:null,hair:0xc06030,stripe:0xc8a030,short:1}),bugler:1,rides:1,
  who:"Trumpeter Timothy Kelly, Company C. I am seventeen and I wake the whole post every morning, and every man in it hates me before breakfast.",
  s:[]},
 {id:'lacey',name:'Farrier Ned Lacey',role:'Farrier, Co. C, 7th Cavalry',look:soldierLook({coat:0x8a8a80,hat:'none',hair:0x3a2a1a,beard:'full',apron:0x3a2a1a}),
  who:"Farrier Edward Lacey, Company C. A cavalry horse throws a shoe every forty miles and I put it back.",
  s:[[0,'barB','bunk20','sleep',""],[5.45,'barB','line*','stand',TXT.reveille],[6.1,'farrier','forge','work',"Lighting the forge."],[6.6,'mess','mess*','eat',TXT.breakfast],[7.2,'farrier','anvil','hammer',"Shaping shoes. Number twos for the company bays."],[11.95,'mess','mess*','eat',TXT.dinner],[13,'farrier','anvil','hammer',"Shoeing Sergeant Cobb's gray."],[17.45,'mess','mess*','eat',TXT.supper],[18.5,'barB','line*','stand',TXT.retreat],[19,'barB','table*','sit',"Playing seven-up."],[20.9,'barB','line*','stand',TXT.tattoo],[21.4,'barB','bunk20','sleep',""]]},
 {id:'lenz',name:'Pvt. Otto Lenz',role:'Company Cook',look:soldierLook({coat:0xd8d0c0,hat:'none',hair:0xd0b080,beard:'mus',apron:0xf0ece0}),
  who:"Private Otto Lenz, cook. I came from Hesse to feed the American army beans, and I do it very well.",
  s:[[0,'barA','bunk22','sleep',""],[4.5,'mess','cook','work',"Boiling coffee and frying hash for two companies."],[6.4,'mess','cook2','work',"Dishing up breakfast."],[7.3,'mess','cook','work',"Starting the bean soup for dinner."],[11.9,'mess','cook2','work',"Dishing up dinner."],[13,'mess','cook','work',"Scrubbing the kettles."],[15,'barA','porch*','sit',"Resting before supper."],[16.3,'mess','cook','work',"Cooking supper."],[17.4,'mess','cook2','work',"Dishing up supper."],[19,'mess','cook','work',"Cleaning up."],[20.5,'barA','bunk22','sleep',""]]},
 {id:'mohr',name:'Pvt. Gustav Mohr',role:'Post Baker',look:soldierLook({coat:0xe8e0d0,hat:'none',hair:0xa08060,beard:null,apron:0xf0ece0}),
  who:"Private Gustav Mohr, post baker. Eighteen ounces of soft bread for every man every day, if the flour holds out.",
  s:[[0,'bakery','table','work',"Kneading the dough. Bread for two hundred rations."],[2.5,'bakery','oven','work',"Firing the oven."],[6.4,'mess','mess*','eat',TXT.breakfast],[7,'bakery','oven','work',"Drawing the loaves."],[9.5,'barA','bunk23','sleep',""],[16.5,'barA','porch*','sit',"Just woke. A baker lives upside down."],[17.45,'mess','mess*','eat',TXT.supper],[19,'sutler','bar*','drink',"A glass before work."],[21.5,'bakery','table','work',"Setting the sponge for tomorrow's bread."]]},
 {id:'phelps',name:'Steward John Phelps',role:'Hospital Steward',look:soldierLook({coat:0x26304a,hat:'kepi',hair:0x5a3a2a,beard:'mus',stripe:0x2a7a3a,chev:1}),
  who:"Hospital Steward John Phelps. I roll the pills, keep the books and hold the patients down while the doctor works.",
  s:[[0,'hosp','back','hide',""],[6,'hosp','steward','work',"Measuring out the quinine for sick call."],[8,'hosp','round','work',"Dressing wounds."],[9,'hosp','steward','work',"Mixing a blue mass."],[12,'mess','mess*','eat',TXT.dinner],[13,'hosp','steward','work',"Taking inventory of the dispensary."],[17.5,'mess','mess*','eat',TXT.supper],[18.5,'hosp','round','stand',"Sitting with the sick."],[21,'hosp','back','hide',""]]},
 {id:'fitch',name:'Ambrose Fitch',role:'Post Trader',look:{coat:0x5a4a3a,vest:0x8a6a3a,shirt:0xf0ece0,pants:0x3a3a3a,hat:'bowler',hatC:0x3a2a1a,beard:'mutton',hair:0x7a6a5a},
  who:"Ambrose Fitch, post trader. The Secretary of War himself appointed me, and I pay a pretty penny for the privilege of selling soldiers tobacco.",
  news:["I sell canned peaches at fifty cents and the boys buy every can. A man will pay anything for a taste of something besides beans."],
  s:[[0,'sutler','back','hide',""],[7,'sutler','trader','stand',"Minding the store. Tobacco, writing paper, canned fruit, boots."],[12,'sutler','back','hide',""],[13,'sutler','trader','stand',"Minding the store."],[18,'sutler','tender','wipe',"Tending the bar myself while Greer eats."],[19,'sutler','trader','stand',"Minding the store."],[22,'sutler','back','hide',""]]},
 {id:'greer',name:'Nat Greer',role:"Clerk, Post Trader's",look:{shirt:0xf0ece0,vest:0x3a3a2a,pants:0x2a2a2a,hat:'none',hair:0x2a1a10,beard:'mus',apron:0xece6d6},
  who:"Nat Greer, clerk for Mr. Fitch. I pour, I sweep and I keep the billiard balls from walking off.",
  s:[[0,'sutler','tender','wipe',"Pouring for the last of the sergeants."],[1,'sutler','back','hide',""],[10,'sutler','tender','wipe',"Opening the bar."],[17.5,'sutler','back','hide',""],[19,'sutler','tender','wipe',"Pouring. Tattoo is at nine and the men drink fast."]]},
 {id:'nolan',name:'Mrs. Maggie Nolan',role:'Laundress',look:{dress:0x6a5a4a,bodice:0x5a4a3a,hair:0xa04a20,hairStyle:'bun',apron:0xe8e0d0,skin:0xf0c8a8},
  who:"Mrs. Margaret Nolan, laundress to Company F. The army pays me a dollar a month from each man for his washing, and I earn every cent.",
  news:["Sergeant Rourke is courting the widow at the Drovers' Rest. Every laundress on Suds Row knows it, and he thinks it is a secret."],
  s:[[0,'suds','hut0','hide',""],[6,'suds','kettle','work',"Boiling the wash. Lye soap and creek water."],[8,'suds','tub0','work',"Scrubbing shirts on the board."],[12,'suds','hut0','hide',""],[13,'suds','line','work',"Hanging the wash."],[15,'suds','tub0','work',"Scrubbing. Two companies sweat a good deal."],[18,'suds','hut0','hide',""]]},
 {id:'delgado',name:'Mrs. Rosa Delgado',role:'Laundress',look:{dress:0x8a3a2a,bodice:0x6a2a1a,hair:0x1a1410,hairStyle:'bun',apron:0xe8e0d0,skin:0xb88060},
  who:"Mrs. Rosa Delgado, laundress to Company C. My husband is a corporal of cavalry and I followed him from San Antonio.",
  s:[[0,'suds','hut1','hide',""],[6.5,'suds','tub1','work',"Washing the cavalry's shirts. Horse sweat does not come out easy."],[11,'suds','line','work',"Hanging the wash."],[12,'suds','hut1','hide',""],[13,'suds','tub1','work',"Washing."],[16,'suds','kettle','work',"Boiling the last load."],[18,'suds','hut1','hide',""]]},
 {id:'tanner',name:'Lige Tanner',role:'Civilian Scout',look:{shirt:0xc8b088,coat:0x8a6a3a,pants:0x6a5038,hat:'slouch',hatC:0x5a4a3a,beard:'full',beardC:0x8a7a6a,hair:0x8a7a6a,chaps:0,bandana:0x8a2a1a,gunbelt:1},rides:1,
  who:"Elijah Tanner. Folks call me Lige. I scout for the post at a hundred dollars a month, which is more than the Major gets, so he tells me.",
  news:["I found shod tracks going into the cedar breaks south of town, four horses, one a bay that toes out on the left hind. That is the marshal's stolen mare.","The Breen gang keeps a lookout on the high ridge in the breaks. You can see a man up there with a spyglass most mornings."],
  s:[[0,'qmb','back','hide',""],[6.5,'mess','mess*','eat',"Taking breakfast with the soldiers."],[7.5,'hills','scout1','spy',"Glassing the breaks. There is a man on the far ridge who does not want to be seen."],[11,'hills','scout2','spy',"Working along the ridges for sign."],[13,'sutler','bar*','drink',"Wetting my whistle."],[14,'marshal','visitor','sit',"Telling Doyle what I saw in the breaks."],[15,'bullshead','pat*','drink',"Telling lies to drovers."],[18,'sutler','tb*','sit',"Playing seven-up with the sergeants."],[22,'qmb','back','hide',""]]}
];
// generated privates
(function(){
  const ORIG=["Enlisted in Boston after the mills shut down.","Came over from County Cork in '66 and the army was the first to hire me.","Served in the volunteers in the war and found I missed it.","From Baden. I learn the English still.","Left a farm in Ohio to see the West, and I have seen a good deal of it.","A Philadelphia printer once. Now I print my name on the pay roll.","From New York City. I enlisted under another name and that is my business.","Came from Bohemia with my brother. He went to the mines.","Joined up in St. Louis when the river work dried up.","From Vermont. My mother thinks I am a clerk in Chicago."];
  const N={inf:['Owen McCaffrey','Fritz Schultz','Daniel Brennan','Silas Hendricks','Martin Daley','Jacob Ostrander'],guard:['Patrick Doolan','Karl Huber','Thomas Reilly','Henry Atwood','Josef Novak','Edwin Fenton'],cav:['Francis Burke','Ludwig Stein','James Corcoran','Samuel Hobbs','Michael Mahoney','Asa Pruett']};
  N.inf.forEach((nm,i)=>{ const fat=[{fat2:'wood0',fat2a:'hammer',fat2t:TXT.wood},{fat2:'wood1',fat2a:'hammer',fat2t:TXT.wood},{},{},{fat2:'gun0',fat2a:'work',fat2t:"Polishing the brass on the field guns."},{}][i];
    PEOPLE2.push(infLine('inf'+i,'Pvt. '+nm,'barA',i*2,ORIG[i%ORIG.length],Object.assign({},fat,i===3?{eve:'barA',eveSpot:'table*',eveA:'sit',eveT:"Playing seven-up for matches. Payday is three months off."}:{},i===5?{eve:'sutler',eveSpot:'tb*',eveA:'sit',eveT:TXT.billiards}:{}))); });
  N.guard.forEach((nm,i)=>PEOPLE2.push(guardLine('grd'+i,'Pvt. '+nm,Math.floor(i/2),(i%2)+1,i%3,ORIG[(i+3)%ORIG.length])));
  ['Josiah Crum','Peter Lund','Hugh Moran'].forEach((nm,i)=>PEOPLE2.push(guardLine('grdt'+i,'Pvt. '+nm,i,3,i,ORIG[(i+1)%ORIG.length])));
  N.cav.forEach((nm,i)=>{ const town=i<2; PEOPLE2.push(cavLine('cav'+i,'Pvt. '+nm,i*2,ORIG[(i+6)%ORIG.length],town?{eve:i?'longhorn':'bullshead',eveSpot:i?'bf*':'pat*',eveT:TXT.pass,news:["The Major gave four of us a pass to town tonight. We must be back by tattoo or Sergeant Cobb will have our hides."]}:(i===4?{fat:'gun1',fatT:"Polishing the guns."}:{}))); });
  PEOPLE2.push({id:'grady',name:'Pvt. William Grady',role:'Prisoner, Co. F',look:soldierLook({coat:0x8a8a80,hat:'none',hair:0xa0602a,beard:'full',beardC:0xa0602a}),
    who:"Private William Grady. I am in the guardhouse for being drunk on post. Third time. Ten days' hard labor and half my pay.",
    news:["The guardhouse is warmer than the barracks, I will say that for it."],
    s:[[0,'guard','cell0','sleep',""],[7.5,'parade','wood1','hammer',"Chopping wood under guard. Hard labor, ten days."],[11.9,'guard','cell0','sleep',"Back in the cell."]]});
  PEOPLE2.push({id:'coyle',name:'Pvt. Michael Coyle',role:'Patient, Post Hospital',look:soldierLook({coat:0xe8e0d0,hat:'none'}),who:"Private Coyle, Company F. Down with the ague. Shaking one hour, burning the next.",s:[[0,'hosp','bed0','sleep',"Lying sick with the ague. The surgeon doses me with quinine every four hours."]]});
  PEOPLE2.push({id:'wills',name:'Pvt. George Wills',role:'Patient, Post Hospital',look:soldierLook({coat:0xe8e0d0,hat:'none'}),who:"Private Wills, Company C. Kicked by my own horse at stable call. Two ribs cracked.",s:[[0,'hosp','bed3','sleep',"Lying still. It hurts to breathe."]]});
  // corporal of the guard: post the reliefs, raise and lower the flag
  const w=PEOPLE2.find(p=>p.id==='whitlow'); const base=[[0,'guard','otable1','sit',"Waiting to post the next relief."],[21.5,'guard','otable1','sit',"Sitting up with the guard. A corporal sleeps in snatches."]]; const ins=[];
  for(let t=0;t<24;t+=2){ ins.push([t===0?0.01:t-0.15,t+0.15,['post1','relieve','stand',"Posting the relief at Number One."]]); ins.push([t+0.15,t+0.45,['post2','relieve','stand',"Posting the relief at Number Two."]]); }
  ins.push([5.35,5.65,['parade','flag0','work',"Raising the garrison flag at reveille."]]); ins.push([18.5,18.75,['parade','flag0','work',"Hauling down the flag at retreat."]]);
  ins.sort((a,b)=>a[0]-b[0]); const filt=[]; let last=-1; for(const x of ins){ if(x[0]>=last){ filt.push(x); last=x[1]; } } w.s=mergeInserts(base,filt);
  // trumpeter
  const k=PEOPLE2.find(p=>p.id==='kelly'); const kb=cavLine('kellyb','x',12,'').s.map(e=>e.slice()); const kins=CALLS.map(([t,nm])=>[t-0.2,t+0.06,['parade','bugle','bugle',"Sounding "+nm+"."]]); k.s=mergeInserts(kb,kins).filter((e,i,a)=>!(i>0&&a[i-1][0]===e[0]));
})();
const OUTLAWS=[
 {id:'breen',name:'Jack Breen',role:'Horse Trader, so he says',outlaw:1,rides:1,look:{coat:0x2a2420,longcoat:1,vest:0x5a3a2a,shirt:0xc8b898,pants:0x3a3226,hat:'stetson',hatC:0x1a1410,beard:'full',beardC:0x2a1a10,hair:0x2a1a10,gunbelt:1,bandana:0x2a2a2a},
  who:"Name's Smith. John Smith. I raise horses back in these breaks, and I do not care for visitors.",
  news:["News? I heard the paymaster comes through from Fort Harker in ten days. Funny what a man hears."],
  s:[[0,'hideout','bunk0','sleep',""],[8,'hideout','fire0','sit',"Drinking coffee. You came a long way to watch a man drink coffee."],[10,'hideout','cards0','cards',"Playing cards with the boys. It is a friendly game, so far."],[13,'hideout','fire0','sit',"Thinking. You ought to try it before you ride into a man's camp."],[16,'hideout','horses','work',"Looking over my horses. Every one of them has a bill of sale, if anybody asks."],[18,'hideout','cards0','cards',"Cards."],[23,'hideout','bunk0','sleep',""]]},
 {id:'varner',name:'Ike Varner',role:'Stranger',outlaw:1,rides:1,look:{coat:0x4a3a2a,shirt:0x8a7a6a,pants:0x3a3a3a,hat:'stetson',hatC:0x5a4a3a,beard:'mus',hair:0x5a4a3a,gunbelt:1},
  who:"Just a man passing through. Name don't matter.",
  news:["I hear that bank keeps its gold in a Hall's safe. Is that so? Just curious about safes."],
  s:[[0,'hideout','bunk1','sleep',""],[9,'hideout','fire1','sit',"Waiting on breakfast."],[11,'hideout','cards1','cards',"Cards. A man has to pass the time somehow."],[12.5,'chophouse','t*','eat',"Eating. Mind your own plate."],[13.5,'longhorn','bf*','drink',"Drinking. Alone, if it is all the same to you."],[15,'hideout','cards1','cards',"Cards."],[19.5,'longhorn','t*','sit',"Watching the dancing and the people who watch the dancing."],[22.5,'hideout','bunk1','sleep',""]]},
 {id:'sparks',name:'Tobe Sparks',role:'Stranger',outlaw:1,rides:1,look:{coat:0x3a3a3a,shirt:0xb8a888,pants:0x4a4030,hat:'slouch',hatC:0x2a2a2a,beard:'goatee',hair:0x3a2a1a,gunbelt:1,bandana:0x8a2a1a},
  who:"Tobe. Just Tobe. That is all the name you need.",
  s:[[0,'hideout','bunk2','sleep',""],[5.5,'hideout','lookout','spy',"Watching the trail with a spyglass. Pretty country. I like to see who is coming across it."],[10,'hideout','bunk2','sleep',""],[15,'hideout','horses2','work',"Picketing the horses."],[17,'hideout','cards2','cards',"Cards."],[22,'hideout','bunk2','sleep',""]]},
 {id:'lassiter',name:'Kansas Lassiter',role:'Young Stranger',outlaw:1,rides:1,look:{shirt:0x7a8a9a,vest:0x3a2a1a,pants:0x5a4a38,hat:'stetson',hatC:0xa08a60,beard:null,hair:0xd0a060,gunbelt:1,short:1,bandana:0xa8a020},
  who:"They call me Kansas. I am nineteen and I am going to be famous. You will see my name in the papers.",
  news:["Jack says if I keep my mouth shut I will have a gold watch by Christmas. Forget I said that."],
  s:[[0,'hideout','bunk3','sleep',""],[9,'hideout','horses','work',"Watering the horses. Jack says the bay mare is mine now."],[12,'hideout','cards3','cards',"Losing at cards."],[14,'gunsmith','cust','stand',"Buying cartridges. Forty-four rimfire, two boxes."],[15,'bullshead','pat*','drink',"Drinking. I can hold my liquor."],[16.5,'hideout','fire2','sit',"Sitting by the fire."],[18,'hideout','cards3','cards',"Cards."],[23,'hideout','bunk3','sleep',""]]}
];
const ROCKR=[
 {id:'rountree',name:'Clay Rountree',role:'Trail Boss, Rocking R',rides:1,look:{shirt:0x6a5a4a,vest:0x2a2a2a,pants:0x5a4a38,hat:'stetson',hatC:0x6a5040,beard:'mus',hair:0x5a4a3a,bandana:0x2a4a6a,chaps:1,skin:0xc89870},
  who:"Clay Rountree, trail boss for the Rocking R. We are taking three thousand head of stockers north to the Platte for a Wyoming outfit.",
  news:["We rest the herd here three days, then cross the Smoky Hill and push for the Republican. Grass is good this year."],
  s:[[0,'camp2','bed0','sleep',""],[5,'camp2','fire0','sit',"Drinking coffee and planning the crossing."],[6.5,'camp2','herd3','stand',"Riding around the herd."],[10,'depot','ticketF','stand',"Wiring the owners in Cheyenne."],[11,'merc','cust*','stand',"Buying flour, bacon and coffee to see us to the Platte."],[12,'chophouse','t*','eat',"Eating a meal I did not cook."],[13.8,'bank','cust','stand',"Changing gold for drafts."],[14.5,'camp2','herd4','stand',"Back with the herd."],[19,'camp2','fire1','sit',"Telling the boys we leave Monday."],[22,'camp2','bed0','sleep',""]]},
 {id:'jessup',name:"'Dad' Jessup",role:'Cook, Rocking R',look:{shirt:0xd8d0b8,pants:0x4a4030,hat:'slouch',hatC:0x5a4a3a,beard:'full',beardC:0xb0a898,hair:0xb0a898,apron:0xd8d0c0},
  who:"They call me Dad, on account of I am older than God and twice as cranky. I cook for the Rocking R.",
  s:[[0,'camp2','bed6','sleep',""],[3.5,'camp2','cook','work',"Making sourdough biscuits. The starter crossed the Red River in my shirt."],[10,'camp2','fire2','sit',"Resting my bones."],[11,'camp2','cook','work',"Cooking beans and beef."],[15,'camp2','fire2','sit',"Resting."],[16,'camp2','cook','work',"Cooking supper."],[21,'camp2','bed6','sleep',""]]},
 {id:'cole',name:'Andy Cole',role:'Drover, Rocking R',rides:1,look:{shirt:0x8a3a2a,pants:0x4a3a2a,hat:'stetson',hatC:0x3a2a1a,skin:0x5a3a28,hair:0x1a1410,beard:'mus',bandana:0xd8c8a0,chaps:1,gunbelt:1},
  who:"Andy Cole, Rocking R. Best bronc rider between the Nueces and the Platte, and I will race any horse in this town for five dollars.",
  s:[[0,'camp2','herd','stand',"Night guard, singing to the cattle."],[2,'camp2','bed1','sleep',""],[8,'camp2','fire3','sit',"Eating."],[9,'camp2','remuda','stand',"Topping off a bronc."],[13,'camp2','herd2','stand',"On herd."],[17,'livery','corral','stand',"Looking at Beck's horses."],[18,'bullshead','pat*','drink',"Drinking. Will race any man for five dollars."],[21,'longhorn','bf*','drink',"At the dance hall."],[23,'camp2','bed1','sleep',""]]},
 {id:'salazar',name:'Ramón Salazar',role:'Vaquero, Rocking R',rides:1,look:{shirt:0xe8dcc0,vest:0x3a1a10,pants:0x2a1a10,hat:'sombrero',hatC:0x7a5a3a,beard:'mus',hair:0x1a1410,bandana:0x8a2a1a,chaps:1,skin:0xa87048},
  who:"Ramón Salazar, from Laredo. I rope for the Rocking R. These Kansas men call any rope a lariat, but a true reata is braided rawhide.",
  s:[[0,'camp2','bed2','sleep',""],[2,'camp2','herd','stand',"Night guard."],[6,'camp2','fire4','sit',"Breakfast."],[7,'camp2','herd5','stand',"On herd."],[13,'church','pew*','sit',"Praying a little. It is a long way to the Platte."],[14,'saddlery','cust','stand',"Asking about a new cinch."],[15,'camp2','remuda','stand',"With the horses."],[19,'longhorn','t*','sit',"Listening to the fiddle."],[22.5,'camp2','bed2','sleep',""]]},
 {id:'biggs',name:'Shorty Biggs',role:'Drover, Rocking R',rides:1,look:{shirt:0x5a7a5a,pants:0x5a4a38,hat:'stetson',hatC:0xc8b090,beard:null,hair:0xc0904a,bandana:0xa82a2a,chaps:1,short:1,gunbelt:1},
  who:"Shorty Biggs. I am called Shorty on account of I am short. Cowboys ain't clever with names.",
  s:[[0,'camp2','bed3','sleep',""],[6,'camp2','fire5','sit',"Breakfast."],[7,'camp2','herd','stand',"On herd."],[12,'camp2','fire5','sit',"Dinner."],[13,'gunsmith','cust','stand',"Getting my pistol looked at. It shoots left."],[14,'photo','wait1','sit',"Waiting on a tintype for my girl in Fort Worth."],[15,'bullshead','pat*','drink',"Drinking."],[17,'camp2','herd','stand',"Back on herd."],[22,'camp2','bed3','sleep',""]]},
 {id:'avery',name:'Tom Avery',role:'Drover, Rocking R',rides:1,look:{shirt:0x9a8a6a,vest:0x4a3a2a,pants:0x4a3a2a,hat:'slouch',hatC:0x6a5a40,beard:'goatee',hair:0x6a4a2a,chaps:1,bandana:0x2a5a3a},
  who:"Tom Avery, Rocking R. Third drive north. The first one I swore was my last.",
  s:[[0,'camp2','bed4','sleep',""],[4,'camp2','herd2','stand',"Morning guard."],[8,'camp2','fire0','sit',"Breakfast."],[9,'camp2','remuda2','stand',"With the horses."],[15,'barber','wait*','sit',"Waiting on a bath. First since the Washita."],[16.5,'bullshead','pat*','drink',"Drinking."],[19.5,'longhorn','bf*','drink',"Buying dance tickets."],[22.5,'camp2','bed4','sleep',""]]}
];
const VISITORS=[
 {id:'ruiz',name:'Pete Ruiz',role:'Rocking R Hand, Hurt',look:{shirt:0x9a6a4a,vest:0x3a2a1a,pants:0x5a4a38,hat:'stetson',hatC:0x8a6a4a,bandana:0x2a4a8a,chaps:1,beard:'mus',hair:0x1a1410,skin:0xb88a60,gunbelt:1},
  who:"Pete Ruiz, with the Rocking R outfit out of San Antonio. A roan horse kicked me at the river crossing.",
  news:["The doc says two ribs are cracked. He says rest. The boss says the herd does not rest."],
  s:[[0,'road','gone','hide',""],[9.4,'doctor','wait*','sit',"Waiting on the doctor. Every breath hurts, so I do not breathe much."],[9.9,'doctor','patient','sleep',"Lying still while the doctor pokes my ribs."],[10.8,'doctor','cot','sleep',"Resting in the doctor's back room. He gave me something that made the ceiling swim."],[13,'road','gone','hide',""]]},
 {id:'kitty',name:'Kitty Malone',role:"Sporting Woman, Bull's Head",look:{dress:0x8a1a2a,bodice:0x5a0a1a,sleeve:0x8a1a2a,hair:0xa8401a,hairStyle:'bun',plume:0xe8e0d0,skin:0xf0c8a8},
  who:"Kitty Malone. Folks in Bluestem call us sporting women, and the preacher calls us worse. I came out from St. Louis on the cars two summers ago.",
  news:["Mr. Keane pays us a commission on every drink a cowboy buys us. Cold tea in my glass, whiskey in his, and both at whiskey prices.","The Texas boys get paid off at the end of the drive and spend it in a week. Most of them are only lonesome."],
  s:[[0,'bullshead','tA*','drink',"Keeping a trail hand company. He has six months of wages and a sweetheart in Texas he will not stop talking about."],[2.5,'bullshead','roomF1','sleep',""],[11,'bullshead','privF1','hide',""],[13,'millinery','cust*','stand',"Buying a yard of ribbon and some hat feathers. Miss Bishop takes my money and will not look me in the eye."],[14,'chophouse','t*','eat',"Taking a late breakfast. Mrs. Flynn serves anybody with four bits."],[15,'bullshead','bal*','lean',"Taking the air on the balcony and waving at the drovers riding in. Half of them tip their hats and the other half blush."],[17.5,'bullshead','rail*','lean',"Watching the room fill up from the gallery. You can tell from up here which ones have money."],[19,'bullshead','pat*','drink',"Letting a drover buy me a drink. He thinks I am sweet on him."],[21,'bullshead','rail*','lean',"Looking down on the faro table. That dealer has a cold deck and every man in the room but the players knows it."],[22.5,'bullshead','tC*','drink',"Sitting with a cattle buyer from Kansas City. He tips in gold."]]},
 {id:'rose',name:'Rose Devereaux',role:"Sporting Woman, Bull's Head",look:{dress:0x3a1a4a,bodice:0x2a0a3a,sleeve:0x3a1a4a,hair:0x161010,hairStyle:'bun',plume:0x1a1a1a,skin:0xe8b898},
  who:"They call me French Rose. I came up the river from New Orleans and over from Abilene when the herds moved west. Whether I am French is between me and the Lord.",
  news:["The Kansas wind is hard on a lady's complexion, and the Kansas men are hard on a lady's patience.","Marshal Doyle comes by on the first of the month to collect the fine. The town calls it a license and spends it on the school."],
  s:[[0,'bullshead','rail*','lean',"Watching the dance from up here. My feet have done their work for the night."],[1.5,'bullshead','roomF2','sleep',""],[10.5,'bullshead','privF2','hide',""],[13.5,'chophouse','t*','eat',"Taking my dinner. Mrs. Flynn seats me in the corner, away from the decent folk."],[14.5,'bullshead','bal5','sit',"Sitting out on the balcony in the shade. The respectable ladies cross the street to walk on the other side."],[18,'bullshead','rail*','lean',"Looking over the crowd. A quiet room early means a loud one by midnight."],[19.5,'bullshead','tB*','drink',"Keeping company with a gentleman who says he owns half of Fort Worth."],[21.5,'bullshead','pat*','drink',"Taking a glass at the bar. Lew pours mine from the tea bottle."],[23,'bullshead','rail*','lean',"Waving down at the boys from Texas. They wave back with their hats."]]},
 {id:'lottie',name:'Lottie Sinclair',role:"Sporting Woman, Bull's Head",look:{dress:0x1a5a4a,bodice:0x0a3a2a,sleeve:0x1a5a4a,hair:0xd8b060,hairStyle:'bun',plume:0xd85a7a,skin:0xf4d0b0},
  who:"Lottie Sinclair, from Sedalia, Missouri. I sew a fine seam, but there is no living in sewing for a girl alone out here.",
  news:["I send money home every month. My mother thinks I keep house for a doctor in Kansas.","One of the Rocking R boys asked me to marry him last night. He was drunk. They always ask when they are drunk."],
  s:[[0,'bullshead','tB*','drink',"Sitting with a young cowboy who has not said ten words. He keeps turning his hat around in his hands."],[2,'bullshead','roomF3','sleep',""],[11.5,'bullshead','privF3','hide',""],[13.5,'merc','cust3','stand',"Buying thread and a paper of needles. I still do my own mending."],[14.5,'bullshead','bal*','lean',"Leaning on the balcony rail to watch the street. You see everything that happens in Bluestem from up here."],[17,'bullshead','rail*','lean',"Leaning on the gallery rail till the evening trade comes in."],[18.5,'bullshead','tD*','drink',"Keeping a trail boss company. He wants to know if I can cook."],[20.5,'bullshead','rail*','lean',"Catching my breath up here. The piano player knows only four tunes and plays them all night."],[22,'bullshead','pat*','drink',"Laughing at a drover's joke at the bar. It was not a good joke."]]},
 {id:'percival',name:'Dr. Aurelius Percival',role:'Traveling Physician',visitor:1,look:{coat:0x6a2a5a,longcoat:1,vest:0xd8b040,shirt:0xf6f2ea,pants:0x2a2a2a,hat:'top',hatC:0x2a2a2a,beard:'goatee',hair:0x2a2a2a},
  who:"Dr. Aurelius Percival, late of Edinburgh and Philadelphia, discoverer of the Miracle Prairie Elixir. One dollar the bottle, six for five dollars.",
  news:["The Elixir cures ague, rheumatism, dyspepsia, female complaints and the bite of the rattlesnake. Coombs the druggist says otherwise. Coombs is jealous."],
  s:[[0,'road','gone','hide',""]]},
 {id:'stranger',name:'A Texas Hand',role:'Drover passing through',visitor:1,rides:1,look:{shirt:0x9a5a3a,pants:0x5a4a38,hat:'stetson',hatC:0x8a7050,beard:'mus',hair:0x6a4a2a,bandana:0x8a2a1a,chaps:1,gunbelt:1},
  who:"Who wants to know? I come up with a herd and I am going home with a hangover.",
  s:[[0,'road','gone','hide',""]]}
];
const PLACES_EXTRA=()=>{ PLACES.street.spots.bankwatch={name:'bankwatch',x:-20.5,z:-12.6,ry:0,mode:'out',via:[]}; };

/* =================== Fort: blockhouse & lookout tower =================== */
function buildFortWatch(){
  __C.FR=new THREE.Matrix4();
  // two-story stone blockhouse, octagonal, after the one at Fort Hays
  const bx=-287, bz=263, R0=3.6, n=8, doorA=-PI/2-PI/8;
  for(let i=0;i<n;i++){ const a0=i/n*PI*2+PI/8, a1=(i+1)/n*PI*2+PI/8, am=(a0+a1)/2; const L=2*R0*Math.sin(PI/n); const x=bx+Math.cos(am)*R0*Math.cos(PI/n), z=bz+Math.sin(am)*R0*Math.cos(PI/n); const isDoor=Math.abs(((am-doorA+PI*3)%(PI*2))-PI)<0.2;
    push(x,z,-am+PI/2);
    if(isDoor){ box(L,6.6-2.3,0.6,0,2.3,0,M.stone); box(0.25,2.3,0.6,-L/2+0.12,0,0,M.stone); box(0.25,2.3,0.6,L/2-0.12,0,0,M.stone); box(L-0.6,2.25,0.05,-0.0,0,-0.4,M.dark,0); }
    else { box(L,6.6,0.6,0,0,0,M.stone); for(const y of [1.5,4.6]) box(0.12,0.5,0.62,0,y,0,M.black); col(-L/2,-0.3,L/2,0.3); }
    pop(); }
  push(bx,bz); cyl(R0+0.6,0.3,0,6.6,0,M.weather2,8); cyl(R0+0.75,1.6,0,6.9,0,M.shingle,8,0.2); cyl(R0-0.2,0.15,0,0,0,M.floorDk,8); floorRect(-R0+0.6,-R0+0.6,R0-0.6,R0-0.6,0.15);
  for(let i=0;i<10;i++) box(0.5,0.05,0.06,1.4,0.35+i*0.4,0.6,M.oak); box(0.06,4.2,0.06,1.15,0,0.6,M.oak); box(0.06,4.2,0.06,1.65,0,0.6,M.oak); box(R0*2-0.8,0.15,R0*2-0.8,0,4.2,0,M.floorDk);
  push(-2.2,0.2,PI/2); rifleRack(2.2); pop(); crate(0.8,-1.8,0.6); crate(1.6,-1.6,0.6); barrel(-1.0,1.8); lamp(0,0,3.8); pop();
  signBoard('BLOCKHOUSE','',1.6,0.35,bx+Math.cos(doorA)*(R0+0.32),2.75,bz+Math.sin(doorA)*(R0+0.32),'#3a3a3a','#efe6cc',-doorA+PI/2+PI);
  // wooden lookout tower over the fort road
  const tx=-138, tz=165, H=8;
  for(const sx of [-1,1]) for(const sz of [-1,1]){ boxC(0.22,H+3.2,0.22,tx+sx*1.6,(H+3.2)/2,tz+sz*1.6,M.weather2,sz*0.04,0,-sx*0.04); col(tx+sx*1.6-0.15,tz+sz*1.6-0.15,tx+sx*1.6+0.15,tz+sz*1.6+0.15); }
  for(const y of [2.5,5.2]){ for(const s of [-1,1]){ boxC(3.4,0.12,0.12,tx,y,tz+s*1.6,M.weather2,0,0,0.6*s); boxC(0.12,0.12,3.4,tx+s*1.6,y,tz,M.weather2,0.6*s,0,0); } }
  box(3.8,0.15,3.8,tx,H,tz,M.floorDk); for(const s of [-1,1]){ box(3.8,1.0,0.08,tx,H+0.15,tz+s*1.88,M.weather2); box(0.08,1.0,3.8,tx+s*1.88,H+0.15,tz,M.weather2); }
  boxC(4.4,0.08,4.4,tx,H+3.2,tz,M.shingle); for(let i=0;i<22;i++) box(0.5,0.05,0.06,tx,0.3+i*0.36,tz-1.75,M.oak); box(0.06,H,0.06,tx-0.25,0,tz-1.75,M.oak); box(0.06,H,0.06,tx+0.25,0,tz-1.75,M.oak);
  floorRect(tx-1.8,tz-1.8,tx+1.8,tz+1.8,H+0.15);
  flush(scene);
  PLACES.post3={id:'post3',name:'the lookout tower',to:'the lookout tower',kind:'out',street:null,spots:{ beat:{name:'beat',x:tx+0.6,z:tz+1.1,ry:PI/2+0.4,mode:'out',via:[]}, relieve:{name:'relieve',x:tx-0.6,z:tz-2.6,ry:0,mode:'out',via:[]} }};
  POIS.push({name:'Lookout tower',note:'Walk in under it to climb. The sentry can see clear to the Smoky Hill breaks.',x:tx-1,z:tz-6,yaw:PI});
  POIS.push({name:'Stone blockhouse',note:'Two stories of loopholed limestone at the northwest corner of the post.',x:bx+6,z:bz-7,yaw:0.7});
}

/* =================== FORT CLOCKWORK: bugle, flag, whistles, bells =================== */
let lastH=null;
function crossed(prev,h,t){ if(prev==null) return false; if(Math.abs(h-prev)>0.5) return false; return prev<t && h>=t; }
function updateFort(dt,h,dow){
  for(const [t,name] of CALLS){ if(crossed(lastH,h,t)) playBugle(name,FX,FZ); }
  for(const r of TRAIN.runs){ if(crossed(lastH,h,r.arr-0.083)) whistle(TRAIN_X,TRAIN.oz-40*r.dir); if(crossed(lastH,h,r.dep)) whistle(TRAIN_X,TRAIN.oz+24*r.dir); }
  if(dow===0 && crossed(lastH,h,9.6)) bell(95,22,7);
  lastH=h;
  const F2=FORTFLAG; if(!F2.mesh) return; let f=0; if(h>=5.45&&h<5.6) f=(h-5.45)/0.15; else if(h>=5.6&&h<18.55) f=1; else if(h>=18.55&&h<18.72) f=1-(h-18.55)/0.17;
  F2.mesh.visible=f>0.02; if(!F2.mesh.visible) return; F2.mesh.position.set(FX+2.35,2.4+f*(20.6-2.4),FZ);
  if(F2.mesh.position.distanceTo(player.pos)<260){ const a=F2.mesh.geometry.attributes.position, b=F2.base, t=performance.now()/1000; for(let i=0;i<a.count;i++){ const x=b[i*3]+2.3; a.array[i*3+2]=Math.sin(x*1.6-t*3.2)*0.18*x+Math.sin(x*3-t*5)*0.04*x; a.array[i*3+1]=b[i*3+1]-x*x*0.01; } a.needsUpdate=true; F2.mesh.geometry.computeVertexNormals(); }
}


return {get buildFort(){return buildFort},get buildFortWatch(){return buildFortWatch},get FX(){return FX},get updateFort(){return updateFort},get BLANKET(){return BLANKET},get soldierLook(){return soldierLook},get ROCKR(){return ROCKR},get M_KEPI(){return M_KEPI},get PLACES_EXTRA(){return PLACES_EXTRA},get PEOPLE2(){return PEOPLE2},get OUTLAWS(){return OUTLAWS},get VISITORS(){return VISITORS},get FZ(){return FZ},get FORTFLAG(){return FORTFLAG}};
};
