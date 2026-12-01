/* =================== INTERIORS =================== */
const INT = {};
INT.livery=(b,S,w,d,h)=>{
  for(const side of [-1,1]){ for(let i=0;i<6;i++){ const z=3.6+i*2.6; box(3.3,1.45,0.07,side*(w/2-1.8),0,z,M.weather2); col(Math.min(side*(w/2-3.45),side*(w/2-0.15)),z-0.05,Math.max(side*(w/2-3.45),side*(w/2-0.15)),z+0.05); box(0.12,1.6,0.12,side*(w/2-3.45),0,z,M.weather2); }
    for(let i=0;i<5;i++){ const z=4.9+i*2.6; box(0.5,0.5,1.6,side*(w/2-0.45),0.5,z,M.weather2); box(0.4,0.15,1.5,side*(w/2-0.45),0.95,z,M.hay); } }
  box(w-0.3,0.15,5,0,2.8,d-2.6,M.floorDk); for(const x of [-w/2+3.5,-1.2,1.2,w/2-3.5]) box(0.18,2.8,0.18,x,0,d-5.05,M.weather2); col(-w/2+3.4,d-5.15,-w/2+3.6,d-4.95); col(w/2-3.6,d-5.15,w/2-3.4,d-4.95);
  for(let i=0;i<9;i++) hayBale(-w/2+1.2+(i%4)*1.0+R()*0.2,d-1.2-Math.floor(i/4)*0.7,2.95+(i>7?0.42:0),R()*0.3);
  for(let i=0;i<8;i++) box(0.06,0.04,0.5,-1.0,0.3+i*0.32,d-5.3,M.weather2); box(0.06,2.7,0.06,-1.25,0,d-5.3,M.weather2); box(0.06,2.7,0.06,-0.75,0,d-5.3,M.weather2);
  hayBale(2.2,d-6,0,0.2); hayBale(2.5,d-6.6,0,-0.1); hayBale(2.3,d-6.3,0.42,0.4);
  push(-w/2+1.2,2.2,PI/2); desk(1.1,0.6,M.weather2); pop(); seat(-w/2+1.9,2.2,-PI/2);
  for(let i=0;i<3;i++){ box(0.06,0.05,0.4,-w/2+0.25,1.3,0.9+i*0.55,M.weather2); box(0.35,0.18,0.42,-w/2+0.42,1.35,0.9+i*0.55,M.leather); }
  push(3.2,1.6,0.3); barrel(0,0,M.oak); pop(); push(4.0,1.4); box(0.5,0.6,0.5,0,0,0,M.pine); pop(); col(3.75,1.15,4.25,1.65);
  box(0.06,1.8,0.06,1.5,0,d-7,M.weather2); box(0.4,0.02,0.02,1.5,1.7,d-7,M.iron); // pitchfork
  lamp(0,d/2-2,h-0.3); lamp(0,d/2+3,h-0.3);
  Object.assign(S,{ office:[-w/2+1.9,2.2,-PI/2,'in',{seat:1}], aisle:[0,9,0,'in'], aisle2:[0.6,13,PI,'in'], stall:[3.0,8.3,PI/2,'in'], stall2:[-3.0,12.2,-PI/2,'in'], door:[1.6,1.5,PI,'in'],
    corral:[-13,5.5,-PI/2,'out',{via:[[-13,-1.4]]}], corral2:[-15.5,9,-PI/2,'out',{via:[[-13,-1.4]]}], back:[0,d-1.2,0,'hide'] });
  b.horses=[]; for(let i=0;i<5;i++){ const side=i%2?1:-1, z=4.9+Math.floor(i/2)*2.6+(i>3?2.6:0); b.horses.push({p:W(side*(w/2-1.7),z),ry:(side>0?PI/2:-PI/2)+b.rot}); }
};
INT.smithy=(b,S,w,d,h)=>{
  push(-w/2+1.1,d-1.2); box(1.7,0.85,1.3,0,0,0,M.brick); box(1.2,0.06,0.8,0,0.85,0.05,M.coal); box(1.8,0.12,1.4,0,0.85,0,M.stone); boxC(1.5,0.8,1.2,0,2.0,0,M.brick,0,0,0); box(0.6,h+1.6,0.6,0,2.4,-0.2,M.brick); pop(); col(-w/2+0.2,d-1.9,-w/2+2.0,d-0.5);
  push(-w/2+2.3,d-1.8,0.3); boxC(0.55,0.25,1.0,0,0.95,0,M.leather,0.25,0,0); boxC(0.6,0.04,1.1,0,1.1,0,M.oak,0.35,0,0); box(0.04,0.9,0.04,0,0,0.5,M.oak); pop();
  push(0,6.5); cyl(0.28,0.55,0,0,0,M.bark,10); box(0.55,0.12,0.18,0,0.55,0,M.iron); box(0.3,0.12,0.13,0,0.67,0,M.iron); box(0.72,0.1,0.2,0.05,0.79,0,M.iron); cylC(0.07,0.32,-0.45,0.84,0,M.iron,0,0,PI/2,8,0.005); box(0.04,0.03,0.25,0.3,0.84,0.12,M.iron); pop(); col(-0.4,6.25,0.45,6.75);
  push(-1.4,d-1.8); cyl(0.38,0.5,0,0,0,M.oak,12); cyl(0.33,0.01,0,0.47,0,M.water,12); pop(); col(-1.8,d-2.2,-1.0,d-1.4);
  push(w/2-0.3,5); box(0.08,1.6,2.4,0,0.6,0,M.weather2); for(let i=0;i<7;i++){ box(0.04,0.4,0.04,-0.08,1.4,-1+i*0.32,M.iron); box(0.06,0.08,0.12,-0.08,1.3,-1+i*0.32,M.iron);} pop();
  wheel(w/2-0.4,0.6,2.2,0.6,PI/2,0,M.oak); wheel(w/2-0.45,0.62,3.1,0.6,PI/2+0.1,0,M.weather2);
  push(3,d-1.5); box(0.12,0.7,0.5,-0.3,0,0,M.oak); box(0.12,0.7,0.5,0.3,0,0,M.oak); cylC(0.38,0.1,0,0.78,0,M.stone,0,0,PI/2,16); pop(); col(2.6,d-1.8,3.4,d-1.2);
  for(let i=0;i<6;i++) torusAt(0.07,0.015,-w/2+0.25,1.4,1.2+i*0.18,M.iron,0,PI/2);
  box(1.2,0.8,0.6,2.6,0,1.0,M.weather2); col(2,0.7,3.2,1.3); for(let i=0;i<4;i++) box(0.4,0.04,0.12,2.3+i*0.2,0.8,1.0,M.iron);
  crate(-3.8,1.4,0.6); barrel(-3.8,3.2,M.weather2);
  lamp(0,4,h-0.4);
  Object.assign(S,{ anvil:[0.95,6.5,-PI/2,'in'], forge:[-w/2+1.1,d-2.3,0,'in'], bellows:[-w/2+2.0,d-2.5,0.6,'in'], grind:[3,d-2.2,0,'in'], wait:[2.4,3.0,-PI/2,'in'], back:[3.6,d-0.8,0,'hide'] });
};
INT.hotel=(b,S,w,d,h)=>{
  const ceil=3.4, L=3.475; COLY=[0,F+2.9];
  box(w-0.3,0.15,d-8.65,0,ceil,(8.5+d-0.15)/2,M.floorDk); box(w-1.9,0.15,8.35,0.8,ceil,4.32,M.floorDk); box(1.6,0.15,1.35,-w/2+0.95,ceil,0.82,M.floorDk); box(1.6,0.15,3.2,-w/2+0.95,ceil,6.9,M.floorDk);
  // partition
  wall('x',-w/2+0.15,w/2-0.15,8.5,0.12,0,ceil,[{a0:-1,a1:1,y0:0,y1:2.4,door:true}],M.wpGreen);
  // desk
  push(4.6,4.8,PI/2); counter(3.4,0.6,1.05,M.walnut,M.oak); pop(); box(0.35,0.06,0.5,4.6,1.05,4.4,M.velvet); box(0.3,0.03,0.42,4.6,1.11,4.4,M.paper);
  push(w/2-0.25,4.8,-PI/2); box(1.8,1.0,0.14,0,1.2,0,M.walnut); for(let i=0;i<4;i++) for(let j=0;j<8;j++) box(0.02,0.07,0.02,-0.8+j*0.23,1.35+i*0.22,0.08,M.brass); pop();
  clock(w/2-0.2,1.5,7.2,-PI/2);
  // stairs
  COLY=null; stairRun(-w/2+0.85,1.3,1.45,5.05,L,M.floorDk); { const ang=Math.atan2(L,3.6); boxC(0.07,0.07,Math.hypot(3.6,L)+0.3,-w/2+1.55,0.95+L/2,3.25,M.walnut,-ang,0,0); for(let i=0;i<12;i++){ const z=1.6+i*0.3; box(0.035,0.95,0.035,-w/2+1.55,0.29*(i+1),z,M.walnut); } cyl(0.07,1.15,-w/2+1.55,0,1.45,M.walnut,8); }
  col(-w/2+1.5,1.4,-w/2+1.6,5.3); COLY=[0,F+2.9];
  // parlor
  box(3.6,0.012,2.6,-2.0,0,2.8,M.rug);
  push(-2.0,1.6); bench(1.6,M.plush,true); pop(); seat(-3.2,3.0,PI/2,M.walnut); seat(-0.8,3.4,-PI/2,M.walnut); push(-2,3.0); table(0.7,0.7,M.walnut); pop();
  stove(1.6,6.4,ceil); spittoon(0.6,5.4); spittoon(3.6,2.6);
  picture(-w/2+0.12,2.0,6.5,PI/2,0.6,0.45); picture(-3,2.1,8.4,PI,0.8,0.55); picture(2.5,2.1,8.4,PI,0.6,0.45);
  // dining
  for(const tx of [-3.4,3.0]){ push(tx,12.2,PI/2); table(4.6,1.05,M.oak,M.cream); pop(); for(const sz of [10.6,12.2,13.8]){ seat(tx-0.85,sz,PI/2); seat(tx+0.85,sz,-PI/2);} for(const sz of [10.6,12.2,13.8]){ cyl(0.12,0.012,tx-0.3,0.75,sz,M.cream,12); cyl(0.12,0.012,tx+0.3,0.75,sz,M.cream,12);} cyl(0.06,0.22,tx,0.75,12.2,M.tin,10,0.04); }
  push(0,d-0.45,PI); box(2.4,0.95,0.5,0,0,0,M.walnut); goodsOn(2.2,0.95,0.4,'bottles'); pop(); col(-1.2,d-0.7,1.2,d-0.2);
  lamp(-2,4.2,ceil-0.05); lamp(2,4.2,ceil-0.05); lamp(0,12.2,ceil-0.05);
  // upper floor curtains
  for(const x of [-6,-3,0,3,6]) box(1.2,1.8,0.04,x,4.4,0.35,M.velvet);
  COLY=null;
  // ---- upper floor: four front rooms (one a sitting room opening onto the gallery), three back rooms, corridor and landing
  FLOORUP=true; floorRect(-w/2+0.15,5.05,w/2-0.15,d-0.15,F+L); floorRect(-6.35,0.15,w/2-0.15,5.05,F+L); FLOORUP=false;
  box(w-0.3,0.12,d-0.3,0,6.55,d/2,M.trim);
  const wp=b.inner||M.wpGreen, tr=b.trim||M.trimG;
  upWall('x',-6.35,w/2-0.15,6.6,L,6.55,[-3.9,0,3.0,6.2],wp,tr); upWall('z',0.15,6.6,-6.35,L,6.55,[],wp,tr);
  for(const x of [-1.5,1.5,4.5]) upWall('z',0.15,6.6,x,L,6.55,[],wp,tr);
  upWall('x',-w/2+0.15,w/2-0.15,8.4,L,6.55,[-5.2,0,5.2],wp,tr); for(const x of [-2.6,2.6]) upWall('z',8.4,d-0.15,x,L,6.55,[],wp,tr);
  box(w-0.6,0.012,1.2,0.2,L,7.5,M.rug); for(const x of [-4,0,4]) lamp(x,7.5,6.4); picture(-w/2+0.12,L+1.6,7.4,PI/2,0.6,0.45); clock(w/2-0.2,L+1.5,7.5,-PI/2);
  const R1=bedroom(-6.35,0.15,-1.5,6.6,L,'x0',3,{avoid:[-3.9,6.6]}), R3=bedroom(1.5,0.15,4.5,6.6,L,'x1',5,{avoid:[3.0,6.6]}), R4=bedroom(4.5,0.15,w/2-0.15,6.6,L,'x1',7,{brass:1,avoid:[6.2,6.6]});
  const B1=bedroom(-w/2+0.15,8.4,-2.6,d-0.15,L,'x1',11,{avoid:[-5.2,8.4]}), B2=bedroom(-2.6,8.4,2.6,d-0.15,L,'x0',13,{brass:1,avoid:[0,8.4]}), B3=bedroom(2.6,8.4,w/2-0.15,d-0.15,L,'x0',17,{avoid:[5.2,8.4]});
  // upstairs sitting room behind the gallery door
  push(-1.2,3.65,PI/2,L); bench(1.6,M.plush,true); pop(); push(-0.35,3.65,0,L); table(0.6,0.9,M.walnut,M.cream); pop(); box(1.8,0.012,2.2,-0.3,L,3.6,M.rug); picture(-1.38,L+1.6,3.6,PI/2,0.7,0.5); seat(1.05,1.0,-PI/2-0.6,M.walnut);
  COLY=[F+L-0.3,F+L+2.5]; col(-1.45,2.85,-0.95,4.45); col(-0.65,3.2,-0.05,4.1); COLY=null;
  // route up the stairs from the lobby door
  const UP=[[-2.6,0.75],[-7.15,0.95],[-7.15,5.4],[-7.15,7.5]]; const room=(bd,door,zIn)=>[bd[0],bd[1],bd[2],'in',{lie:1,sh:0.56,lvl:L,via:[...UP,[door,7.5],[door,zIn]]}];
  Object.assign(S,{ room1:room(R1,-3.9,6.0), room2:room(R3,3.0,6.0), room3:room(R4,6.2,6.0), room4:room(B1,-5.2,9.0), room5:room(B2,0,9.0), room6:room(B3,5.2,9.0),
    upsit1:[-1.15,3.25,PI/2,'in',{seat:1,lvl:L,via:[...UP,[0,7.5],[0,5.6],[-1.0,4.6]]}], upsit2:[-1.15,4.05,PI/2,'in',{seat:1,lvl:L,via:[...UP,[0,7.5],[0,5.6],[-1.0,4.7]]}],
    gallery1:[-3.0,-1.2,PI,'out',{lvl:L+0.125,via:[...UP,[0,7.5],[0,5.6],[0.9,5.0],[0.9,1.0],[0,0.5],[0,-0.6]]}], gallery2:[3.5,-1.4,PI+0.3,'out',{lvl:L+0.125,via:[...UP,[0,7.5],[0,5.6],[0.9,5.0],[0.9,1.0],[0,0.5],[0,-0.6]]}] });
  COLY=[0,F+2.9];
  const sp={ desk:[6.1,4.8,-PI/2,'in',{via:[[3.6,7.6],[6.1,7.6]]}], guest:[3.6,4.8,PI/2,'in'], lobby1:[-3.2,3.0,PI/2,'in',{seat:1}], lobby2:[-0.8,3.4,-PI/2,'in',{seat:1}], lobby3:[-2.0,1.6,0,'in',{seat:1}], lobbyS:[0.5,3.8,0.5,'in'],
    serve:[0,11.4,0,'in'], serve2:[-0.2,13.6,PI,'in'], porch:[-3.2,-0.55,PI,'out',{seat:1}], porch2:[-4.6,-0.55,PI,'out',{seat:1}], porch3:[-6.6,-1.3,PI,'out'], kitchen:[w/2-1.0,d-1.0,0,'hide'], back:[-w/2+1.0,d-1.0,0,'hide'] };
  let k=1; for(const tx of [-3.4,3.0]) for(const sz of [10.6,12.2,13.8]){ sp['dine'+(k++)]=[tx-0.85,sz,PI/2,'in',{seat:1}]; sp['dine'+(k++)]=[tx+0.85,sz,-PI/2,'in',{seat:1}]; }
  Object.assign(S,sp); COLY=null;
  b.outdoor = ()=>{ push(-3.9,-0.45); bench(2.6,M.white,true); pop(); };
};
INT.bullshead=(b,S,w,d,h)=>{
  const U=3.8; COLY=[0,F+2.9];
  // ---- ground floor: bar, back bar, tables, faro layout, piano
  push(3.6,8,PI/2); counter(10,0.75,1.15,M.mahog,M.mahog); pop(); cylC(0.03,10,3.12,0.18,8,M.brass,PI/2,0,0,8); for(let z=3.2;z<13;z+=1.2) box(0.03,0.18,0.03,3.12,0,z,M.brass);
  push(w/2-0.35,8,-PI/2); box(8,1.0,0.5,0,0,0,M.mahog); box(8.2,0.05,0.55,0,1.0,0,M.mahog); box(7.4,1.4,0.03,0,1.2,-0.22,M.mirror); for(const x of [-3.9,-1.3,1.3,3.9]) box(0.18,1.6,0.12,x,1.05,-0.18,M.mahog); box(8.3,0.25,0.4,0,2.65,-0.1,M.mahog); goodsOn(7.8,1.05,0.35,'bottles'); box(7.4,0.03,0.25,0,1.75,-0.1,M.mahog); goodsOn(7.2,1.78,0.2,'bottles'); pop(); col(w/2-0.65,4,w/2,12);
  for(let i=0;i<5;i++) cyl(0.035,0.11,3.55,1.15,4+i*0.25,M.glass,8);
  tableSet(S,'tA',-4.2,4.2,null); tableSet(S,'tB',-1.2,7.0,null); tableSet(S,'tC',-4.2,10.4,null); tableSet(S,'tD',0.6,10.6,null);
  push(-3.5,14.5); table(1.6,1.0,M.walnut,M.felt); for(let i=0;i<13;i++) box(0.06,0.005,0.09,-0.65+i*0.11,0.76,0.15,M.paper); box(0.2,0.12,0.12,0,0.76,-0.3,M.brass); pop();
  seat(-3.5,15.3,PI); seat(-4.1,13.7,0); seat(-2.9,13.7,0);
  push(-w/2+0.45,11.2); box(1.5,1.3,0.6,0,0,0,M.walnut,PI/2); box(0.3,0.06,1.3,0.33,0.72,0,M.cream); box(0.08,0.4,1.4,0.1,1.3,0,M.walnut); pop(); col(-w/2+0.1,10.4,-w/2+0.8,12.0); push(-w/2+1.35,11.2); cyl(0.18,0.5,0,0,0,M.walnut,10); pop();
  stove(0.6,14.2,h); spittoon(2.8,5); spittoon(2.8,9); spittoon(-2.3,12.2);
  wall('x',-w/2+0.15,w/2-0.15,16,0.12,0,h,[{a0:-2,a1:-0.8,y0:0,y1:2.4,door:true}],M.wpRed);
  push(0,15.9); box(0.35,0.3,0.25,0,2.3,-0.05,M.cream); cylC(0.05,0.8,-0.45,2.55,0,M.cream,0,0,1.25,8,0.015); cylC(0.05,0.8,0.45,2.55,0,M.cream,0,0,-1.25,8,0.015); pop();
  picture(-w/2+0.12,2.1,13.6,PI/2,0.7,0.5); picture(2.6,2.2,15.9,PI,1.4,0.9);
  COLY=null;
  // ---- staircase along the west wall, rising toward the front walkway
  stairRun(-6.3,1.1,8.4,4.5,U,M.floorDk); { const ang=Math.atan2(U,3.9); boxC(0.07,0.07,Math.hypot(3.9,U)+0.3,-5.72,0.95+U/2,6.45,M.mahog,ang,0,0); for(let i=0;i<13;i++) box(0.035,0.95,0.035,-5.72,0.29*(i+1),8.25-i*0.3,M.mahog); cyl(0.07,1.2,-5.72,0,8.45,M.mahog,8); } col(-5.77,4.4,-5.67,8.5);
  // ---- street rooms across the front, a gallery round the hall on turned posts, rooms on the west side and across the back
  const flo=M.floorDk; upFloor(-w/2+0.15,0.15,w/2-0.15,4.5,U,flo); upFloor(-5.75,4.5,-2.4,8.4,U,flo); upFloor(-w/2+0.15,8.4,-2.4,d-2.15,U,flo); upFloor(-2.4,11.4,w/2-0.15,d-2.15,U,flo); upFloor(5.5,4.5,w/2-0.15,11.4,U,flo);
  for(const [x,z] of [[-2.4,4.5],[5.5,4.5],[5.5,11.4],[-2.4,11.4],[-2.4,8.0],[1.55,4.5],[1.55,11.4],[5.5,8.0]]){ cyl(0.09,U-0.15,x,0,z,M.mahog,10); for(const y of [0.5,U-0.6]) cyl(0.12,0.12,x,y,z,M.mahog,10); col(x-0.11,z-0.11,x+0.11,z+0.11); }
  rail('x',-2.4,5.5,4.5,U,M.mahog); rail('z',4.5,11.4,5.5,U,M.mahog); rail('x',-2.4,5.5,11.4,U,M.mahog); rail('z',4.5,11.4,-2.4,U,M.mahog); rail('z',4.5,8.4,-5.75,U,M.mahog);
  const wp=b.inner||M.wpRed, tr=b.trim||M.trimR, top=U+3.0;
  upWall('x',-w/2+0.15,w/2-0.15,3.3,U,top,[-3.6,0.6,3.6],wp,tr); for(const x of [-2.3,2.3]) upWall('z',0.15,3.3,x,U,top,[],wp,tr);
  upWall('z',8.4,12.6,-3.6,U,top,[10.0],wp,tr); upWall('x',-w/2+0.15,-3.6,8.4,U,top,[],wp,tr);
  upWall('x',-w/2+0.15,w/2-0.15,12.6,U,top,[-2.95,0,4.6],wp,tr); for(const x of [-2.3,2.3]) upWall('z',12.6,d-2.15,x,U,top,[],wp,tr);
  box(w-0.3,0.12,3.15,0,top,(0.15+3.3)/2,M.trim); box(3.25,0.12,4.2,(-w/2+0.15-3.6)/2,top,10.5,M.trim); box(w-0.3,0.12,3.25,0,top,(12.6+d-2.15)/2,M.trim);
  const F1=bedroom(-w/2+0.15,0.15,-2.3,3.3,U,'x0',31,{avoid:[[-3.6,3.3],[-3.9,0.15]]}), F2=bedroom(-2.3,0.15,2.3,3.3,U,'x0',33,{brass:1,avoid:[[0.6,3.3],[0.9,0.15]]}), F3=bedroom(2.3,0.15,w/2-0.15,3.3,U,'x1',35,{avoid:[[3.6,3.3],[3.4,0.15]]});
  const L1=bedroom(-w/2+0.15,8.4,-3.6,12.6,U,'x0',21,{avoid:[-3.6,10.0]});
  const B1=bedroom(-w/2+0.15,12.6,-2.3,d-2.15,U,'z1',25,{avoid:[-2.95,12.6]}), B2=bedroom(-2.3,12.6,2.3,d-2.15,U,'z1',27,{brass:1,avoid:[0,12.6]}), B3=bedroom(2.3,12.6,w/2-0.15,d-2.15,U,'z1',29,{avoid:[4.6,12.6]});
  // chairs and a little table out on the street balcony
  for(const [x,ry] of [[-1.5,PI+0.2],[-0.6,PI-0.2],[2.9,PI]]){ push(x,-0.55,ry,U); chair(M.oak); pop(); } push(-1.05,-0.5,0,U); cyl(0.25,0.7,0,0,0,M.walnut,12,0.08); cyl(0.3,0.03,0,0.7,0,M.walnut,14); pop();
  COLY=[F+U-0.3,F+U+2.5]; col(-1.85,-0.85,-0.3,-0.25); col(2.65,-0.85,3.15,-0.25); COLY=null;
  // lights: chandeliers hung low over the hall, lamps on the gallery
  lamp(-0.4,6.6,6.2); lamp(1.6,9.6,6.2); lamp(-4,6.4,U+2.6); lamp(6.2,7.6,U+2.6); lamp(1.5,12.0,U+2.6); lamp(0,3.9,U+2.6);
  picture(w/2-0.12,U+1.6,9.5,-PI/2,0.8,0.6); picture(-w/2+0.12,U+1.7,6.0,PI/2,0.6,0.45);
  // ---- routes up the stairs (from the batwing doors)
  const UP=[[-3.0,1.6],[-3.0,8.9],[-6.3,8.9],[-6.3,4.2],[-6.3,3.9]];
  const toWest=[...UP,[-4.5,3.9],[-3.0,5.5]], toBack=[...toWest,[-3.0,11.9]];
  const front=(walkDoor)=>[...UP,[walkDoor,3.9],[walkDoor,2.6]];
  const bedF=(bd,walkDoor)=>[bd[0],bd[1],bd[2],'in',{lie:1,sh:0.56,lvl:U,via:front(walkDoor)}];
  const bedB=(bd,door)=>[bd[0],bd[1],bd[2],'in',{lie:1,sh:0.56,lvl:U,via:[...toBack,[door,11.9],[door,13.3]]}];
  const privF=(bd,walkDoor)=>[(bd[0]+walkDoor)/2,1.6,0,'hide',{lvl:U,via:front(walkDoor)}];
  const bal=(x,walkDoor,balDoor,ry=PI,seat)=>[x,seat?-0.55:-1.15,ry,'in',Object.assign({lvl:U,via:[...front(walkDoor),[balDoor,0.7],[balDoor,-0.5]]},seat?{seat:1}:{})];
  Object.assign(S,{ bar:[5.1,6,-PI/2,'in',{via:[[2.4,14.4],[5.1,14.4]]}], bar2:[5.1,10.5,-PI/2,'in',{via:[[2.4,14.4],[5.1,14.4]]}],
    pat1:[2.7,5.2,PI/2,'in'], pat2:[2.7,7.0,PI/2,'in'], pat3:[2.7,8.8,PI/2,'in'], pat4:[2.7,10.6,PI/2,'in'], pat5:[2.7,12.2,PI/2,'in'], pat6:[1.9,6.1,PI/2+0.3,'in'], pat7:[1.9,9.7,PI/2-0.3,'in'], pat8:[1.8,11.3,PI/2,'in'],
    piano:[-w/2+1.35,11.2,-PI/2,'in',{seat:1,sh:0.5}], faro:[-3.5,15.3,PI,'in',{seat:1}], faro1:[-4.1,13.7,0,'in',{seat:1}], faro2:[-2.9,13.7,0,'in',{seat:1}],
    sweep:[0.5,3.2,0.6,'in'], back:[-1.4,17.2,0,'hide'],
    rail1:[-2.75,6.4,PI/2,'in',{lvl:U,via:toWest}], rail2:[0.6,4.15,0,'in',{lvl:U,via:UP}], rail3:[3.4,4.15,0.2,'in',{lvl:U,via:UP}],
    rail4:[6.0,8.0,-PI/2,'in',{lvl:U,via:[...UP,[6.1,3.9]]}], rail5:[1.0,11.75,PI,'in',{lvl:U,via:toBack}], rail6:[-2.75,9.8,PI/2,'in',{lvl:U,via:toWest}],
    bal1:bal(-5.6,-3.6,-3.9), bal2:bal(-3.0,-3.6,-3.9,PI+0.25), bal3:bal(0.4,0.6,0.9,PI-0.2), bal4:bal(5.8,3.6,3.4), bal5:bal(-1.5,0.6,0.9,PI+0.2,1), bal6:bal(-0.6,0.6,0.9,PI-0.2,1), bal7:bal(2.9,3.6,3.4,PI,1),
    roomF1:bedF(F1,-3.6), roomF2:bedF(F2,0.6), roomF3:bedF(F3,3.6), roomL1:[L1[0],L1[1],L1[2],'in',{lie:1,sh:0.56,lvl:U,via:[...toWest,[-3.0,10.0],[-4.3,10.0]]}],
    roomB1:bedB(B1,-2.95), roomB2:bedB(B2,0), roomB3:bedB(B3,4.6),
    privF1:privF(F1,-3.6), privF2:privF(F2,0.6), privF3:privF(F3,3.6) });
};
INT.bank=(b,S,w,d,h)=>{
  push(1.1,6.0); counter(7.8,0.6,1.05,M.walnut,M.oak); pop();
  for(let x=-2.75;x<5;x+=0.1){ if(x>1.0&&x<2.1) continue; box(0.015,1.2,0.015,x,1.05,6.0,M.brass); } box(7.8,0.05,0.06,1.1,2.25,6.0,M.brass); box(7.8,0.08,0.4,1.1,2.3,6.0,M.walnut);
  push(3.6,d-0.75); box(1.3,1.6,1.0,0,0,0,M.iron); box(1.0,1.2,0.02,0,0.2,0.51,M.ironL); cylC(0.1,0.04,0.15,1.0,0.53,M.brass,PI/2,0,0,14); box(0.05,0.25,0.04,-0.25,0.8,0.54,M.brass); pop(); col(2.95,d-1.25,4.25,d-0.25);
  push(-2.5,9.4); desk(1.4,0.75); pop(); seat(-2.5,10.25,PI,M.walnut); seat(-2.5,8.6,0,M.walnut);
  seat(-1.0,0.75,0,M.walnut); seat(0.1,0.75,0,M.walnut);
  clock(0,1.5,d-0.2,PI); picture(-w/2+0.12,2.1,9.5,PI/2,0.8,0.6); box(2.2,0.012,1.6,1.1,0,4.2,M.rug);
  lamp(0,3.5,h-0.3); lamp(0,8.5,h-0.3); stove(0.6,10.4,h);
  Object.assign(S,{ teller:[1.55,6.75,PI,'in',{via:[[-3.8,5.0],[-3.8,7.4],[1.55,7.4]]}], cust:[1.55,5.15,0,'in'], desk:[-2.5,10.25,PI,'in',{seat:1,via:[[-3.8,5.0],[-3.8,10.3]]}], visitor:[-2.5,8.6,0,'in',{seat:1,via:[[-3.8,5.0],[-3.8,8.3]]}], safe:[3.6,d-1.8,0,'in',{via:[[-3.8,5.0],[-3.8,7.6],[3.6,7.6]]}], wait1:[-1.0,0.75,0,'in',{seat:1}], wait2:[0.1,0.75,0,'in',{seat:1}], back:[-4,d-0.8,0,'hide',{via:[[-3.8,5.0]]}] });
};
INT.merc=(b,S,w,d,h)=>{
  for(const s of [-1,1]){ push(s*4.2,7.8,s>0?-PI/2:PI/2); counter(10.5,0.65,0.98,M.walnut,M.oak); pop(); push(s*(w/2-0.35),8,s>0?-PI/2:PI/2); shelves(13,3.3,0.45,M.dark,'mixed',6); pop(); }
  for(let i=0;i<4;i++){ box(0.5,0.12,0.75,-4.2+(i%2)*0.15,0.98+Math.floor(i/2)*0.12,4+i*0.9,pick([M.cloth1,M.cloth2,M.cloth3,M.cloth4])); }
  push(4.2,6,0); box(0.4,0.04,0.3,0,0.98,0,M.brass); box(0.06,0.3,0.06,0,0.98,0,M.brass); cyl(0.15,0.05,0,1.28,0,M.brass,12); pop();
  push(4.2,9.5,0); box(0.25,0.3,0.25,0,0.98,0,M.trimR); cylC(0.18,0.03,0,1.36,0,M.trimR,PI/2,0,0,12); pop();
  for(let i=0;i<4;i++) cyl(0.1,0.28,4.2,0.98,11+i*0.35,M.glass,10);
  stove(0,11,h);
  seat(0,12.1,PI); seat(-1.1,10.4,faceTo(-1.1,10.4,0,11)); seat(1.1,10.3,faceTo(1.1,10.3,0,11));
  push(-1.6,12.4); barrel(0,0,M.oak); box(0.4,0.01,0.4,0,0.86,0,M.checks); pop();
  barrel(2.0,4.4,M.oak); barrel(-1.3,4.6,M.weather2); for(let i=0;i<5;i++) sack(-0.8+(i%3)*0.45,6.8+Math.floor(i/3)*0.7,i>2?0.32:0,R());
  push(-5.4,1.4); table(1.4,0.8,M.oak); for(let i=0;i<3;i++){ lantern(-0.6+i*0.4,0.74,0); } box(0.5,0.08,0.3,0.55,0.74,0.1,M.ironL); pop();
  for(let i=0;i<5;i++) box(0.05,1.6,0.05,-1.5+i*0.12,0,1.0,M.oak); cyl(0.28,0.4,-1.3,0,1.2,M.oak,10);
  for(let i=0;i<10;i++){ const x=-3+i*0.65; box(0.01,0.5,0.01,x,h-0.5,6+((i*3)%5),M.iron); if(i%2) cyl(0.12,0.22,x,h-0.72,6+((i*3)%5),M.tin,10,0.15); else lantern(x,h-0.75,6+((i*3)%5)); }
  wall('x',-w/2+0.15,w/2-0.15,15,0.12,0,h,[{a0:-0.6,a1:0.6,y0:0,y1:2.4,door:true}],M.weather2);
  for(let i=0;i<6;i++) crate(-5+i*1.2,16.6,0.7); for(let i=0;i<4;i++) sack(-4+i*0.6,17.3,0.56,0.2); barrel(4,16.6); barrel(4.8,17.2);
  lamp(0,4.5,h-0.5); lamp(0,9,h-0.5);
  Object.assign(S,{ clerkL:[-5.55,7,PI/2,'in',{via:[[-1.6,14.1],[-5.55,14.1]]}], clerkR:[5.55,8,-PI/2,'in',{via:[[1.6,14.1],[5.55,14.1]]}], shelfL:[-5.9,10.5,-PI/2,'in',{via:[[-1.6,14.1],[-5.9,14.1]]}],
    custL:[-3.25,7,-PI/2,'in'], custR:[3.25,8,PI/2,'in'], cust3:[-5.4,2.1,PI,'in'], cust4:[3.2,10.6,PI/2,'in'],
    stove1:[0,12.1,PI,'in',{seat:1}], stove2:[-1.1,10.4,faceTo(-1.1,10.4,0,11),'in',{seat:1}], stove3:[1.1,10.3,faceTo(1.1,10.3,0,11),'in',{seat:1}],
    store:[0,16.2,0,'in',{via:[[1.8,11],[0,14.2]]}], porch1:[2.4,-0.55,PI,'out',{seat:1}], porch2:[3.6,-0.55,PI,'out',{seat:1}], walkS:[-2.5,-1.4,PI/2,'out'], back:[3,17.4,0,'hide',{via:[[1.8,11],[0,14.2]]}] });
  b.outdoor=()=>{ push(3.0,-0.45); bench(2.2,M.green,true); pop(); barrel(-5.2,-0.6,M.oak); barrel(-4.5,-0.5,M.weather2); push(-6,-0.6); box(0.6,0.6,0.5,0,0,0,M.pine); pop(); for(let i=0;i<4;i++) box(0.05,1.3,0.05,-3.4+i*0.1,0,-0.4,M.oak); };
};
INT.chronicle=(b,S,w,d,h)=>{
  push(-w/2+0.5,3.5,PI/2); desk(1.4,0.7); pop(); seat(-w/2+1.25,3.5,-PI/2,M.walnut);
  push(1.5,7); box(1.6,0.9,0.5,0,0,0,M.iron); box(0.12,1.9,0.12,-0.45,0.9,0,M.iron); box(0.12,1.9,0.12,0.45,0.9,0,M.iron); box(1.05,0.25,0.3,0,2.6,0,M.iron); box(0.7,0.1,0.55,0,1.2,0,M.ironL); cylC(0.03,0.8,0.7,1.6,0.25,M.iron,0,0,1.2,8); box(0.8,0.06,1.6,0,0.85,0.4,M.ironL); pop(); col(0.6,6.6,2.4,8.4);
  for(const z of [7,9]){ push(-w/2+0.6,z,PI/2); box(1.2,1.0,0.6,0,0,0,M.oak); boxC(1.2,0.05,0.7,0,1.15,0,M.dark,0.4,0,0); for(let i=0;i<6;i++) boxC(1.15,0.06,0.01,0,1.05+i*0.04,-0.25+i*0.1,M.oak,0.4,0,0); pop(); col(-w/2+0.2,z-0.6,-w/2+1.0,z+0.6); }
  push(w/2-0.7,9.8); table(0.9,0.9,M.weather2); cyl(0.04,0.3,0,0.74,0,M.black,8); box(0.6,0.01,0.5,0,0.74,0.1,M.black); pop();
  for(let i=0;i<4;i++) box(0.6,0.12+i*0.02,0.45,w/2-0.6,0+i*0.14,3+i*0.0,M.paper); col(w/2-0.95,2.75,w/2-0.25,3.25);
  for(let i=0;i<7;i++){ box(0.4,0.55,0.005,-1.6+i*0.55,2.5,5.2,M.paper); } box(4.2,0.01,0.01,0,3.05,5.2,M.iron);
  texPanel(signTex('THE BLUESTEM CHRONICLE','Thursday, September 8, 1870',512,320,'#efe8d6','#222'),0.9,0.56,-w/2+0.1,1.9,3.5,PI/2);
  lamp(0,3.5,h-0.3); lamp(0,8.5,h-0.3); stove(2.8,4.5,h);
  Object.assign(S,{ desk:[-w/2+1.25,3.5,-PI/2,'in',{seat:1}], press:[1.5,8.95,PI,'in',{via:[[3.1,6.0],[3.0,8.95]]}], cases:[-w/2+1.55,8,-PI/2,'in'], ink:[w/2-1.45,9.8,PI/2,'in',{via:[[3.0,6.0]]}], back:[0,d-0.9,0,'hide',{via:[[-0.4,5.5]]}] });
};
INT.barber=(b,S,w,d,h)=>{
  for(const z of [3.2,5.6]){ push(2.6,z,PI/2); cyl(0.2,0.3,0,0,0,M.iron,10); box(0.55,0.14,0.55,0,0.42,0,M.plush); boxC(0.55,0.75,0.12,0,0.95,-0.3,M.plush,-0.25,0,0); box(0.08,0.2,0.5,-0.3,0.56,0,M.walnut); box(0.08,0.2,0.5,0.3,0.56,0,M.walnut); box(0.4,0.05,0.25,0,0.2,0.45,M.iron); pop(); col(2.2,z-0.35,3.0,z+0.35); }
  box(0.03,1.1,4.2,w/2-0.12,1.2,4.4,M.mirror); push(w/2-0.3,4.4,-PI/2); box(4.2,0.06,0.35,0,1.0,0,M.walnut); goodsOn(4.0,1.06,0.25,'bottles'); box(4.3,1.0,0.35,0,0,0,M.walnut); pop(); col(w/2-0.5,2.2,w/2,6.6);
  for(const z of [2.5,3.6,4.7]) seat(-3.3,z,PI/2,M.oak); box(0.06,1.8,0.06,-3.6,0,6.0,M.walnut); for(let i=0;i<3;i++) hat(-3.6+Math.cos(i*2)*0.15,1.6+i*0.05,6.0+Math.sin(i*2)*0.15,pick(HATCOL));
  wall('x',-w/2+0.15,w/2-0.15,7.5,0.1,0,h,[{a0:-1.6,a1:-0.5,y0:0,y1:2.3,door:true}],M.plaster);
  for(const z of [8.7,10.1]){ push(1.5,z); cyl(0.35,0.55,0,0,0,M.tin,14,0.38); boxC(1.4,0.5,0.62,0,0.28,0,M.tin); boxC(1.3,0.02,0.52,0,0.45,0,M.water); pop(); col(0.8,z-0.35,2.2,z+0.35); }
  push(-2.6,9.8); cyl(0.32,1.2,0,0,0,M.copper,12); cyl(0.07,h-1.2,0,1.2,0,M.iron,8); box(0.25,0.18,0.04,0,0.3,0.32,M.coal); pop(); col(-3,9.4,-2.2,10.2);
  lamp(0,4,h-0.3); stove(0.4,6.5,h);
  Object.assign(S,{ barber:[2.25,2.45,0.35,'in'], cust1:[2.6,3.2,PI/2,'in',{seat:1,sh:0.56}], barber2:[2.25,4.85,0.35,'in'], cust2:[2.6,5.6,PI/2,'in',{seat:1,sh:0.56}],
    wait1:[-3.3,2.5,PI/2,'in',{seat:1}], wait2:[-3.3,3.6,PI/2,'in',{seat:1}], wait3:[-3.3,4.7,PI/2,'in',{seat:1}], bath:[-1.9,9.8,-PI/2,'in',{via:[[-1.05,6.8],[-1.05,8.4]]}], back:[0,d-0.7,0,'hide',{via:[[-1.05,6.8],[-1.05,8.4]]}] });
  b.outdoor=()=>{ cyl(0.09,1.9,w/2-0.5,0,-0.4,M.pole,12); sph(0.11,w/2-0.5,1.95,-0.4,M.white,10); };
};
INT.church=(b,S,w,d,h)=>{
  const pewZ=[3.6,4.8,6.0,7.2,8.4,9.6]; const sp={};
  let n=0; for(const z of pewZ){ for(const s of [-1,1]){ push(s*2.4,z,0); bench(3.2,M.walnut,true); pop(); for(const x of [-1,0,1]) sp['pew'+(n++)]=[s*2.4+x*1.0,z,0,'in',{seat:1,via:[[0,z-0.6],[s*2.4+x*1.0,z-0.6]]}]; } }
  box(w-0.3,0.35,3.6,0,0,d-1.95,M.floorDk); floorRect(-w/2,d-3.75,w/2,d,F+0.35);
  push(0,d-2.6); box(0.8,1.15,0.6,0,0.35,0,M.walnut); boxC(0.9,0.05,0.7,0,1.55,0,M.walnut,-0.3,0,0); box(0.3,0.04,0.22,0,1.55,0,M.velvet); pop(); col(-0.4,d-2.9,0.4,d-2.3);
  seat(-2.4,d-1.0,PI,M.walnut); seat(2.4,d-1.0,PI,M.walnut);
  push(3.8,d-4.2,0); box(1.2,1.1,0.55,0,0,0.0,M.walnut); box(1.2,0.05,0.3,0,0.85,-0.35,M.cream); box(1.2,0.3,0.6,0,1.1,0,M.walnut); pop(); col(3.2,d-4.5,4.4,d-3.9); seat(3.8,d-4.95,0,M.walnut);
  box(0.5,0.7,0.03,-3.8,1.6,d-0.2,M.board);
  lamp(0,5,h-0.3); lamp(0,10,h-0.3); stove(-4.2,2.0,h);
  Object.assign(S,sp,{ pulpit:[0,d-2.0,PI,'in'], organ:[3.8,d-4.95,0,'in',{seat:1,via:[[0,10.5]]}], front:[1.8,-1.6,PI,'out'], back:[-3.5,d-0.9,0,'hide',{via:[[0,10.5]]}] });
  b.outdoor=()=>{ // steeple
    push(0,0); box(2.4,3.4,2.4,0,h+0.8,0.8,M.white); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.25,2.0,0.25,sx*1.0,h+4.2,0.8+sz*1.0,M.white); box(2.6,0.2,2.6,0,h+4.2,0.8,M.trim); box(2.6,0.2,2.6,0,h+6.2,0.8,M.trim);
    cyl(0.35,0.5,0,h+5.1,0.8,M.brass,12,0.18); box(0.04,0.9,0.04,0,h+5.2,0.8,M.iron); const g=new THREE.ConeGeometry(1.5,5,4).toNonIndexed(); _e.set(0,PI/4,0,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(0,h+6.4+2.5,0.8),_q,_s.set(1,1,1)); _m.premultiply(FR); addGeo(g,M.shingle,_m); pop(); };
};
const WANTED_BILLS=[
  {name:'JACK BREEN',reward:'$500',dead:1,crime:'Horse Theft & Armed Robbery',desc:['About 40 years. 5 ft. 11 in.','Heavy black beard, dark eyes.','Wears a long dark coat.','Scar over the left eyebrow.'],beard:'full',hat:'wide'},
  {name:'IKE VARNER',reward:'$200',crime:'Horse Theft',desc:['About 30 years. 5 ft. 9 in.','Sandy hair, drooping mustache.','Slow talker. Rides a gray.','Missing two fingers, left hand.'],beard:'mus',hat:'wide'},
  {name:'TOBE SPARKS',reward:'$200',crime:'Robbery & Assault',desc:['About 28 years. 5 ft. 8 in.','Dark hair, goatee, thin face.','Wears a red neckerchief.','Known to cheat at cards.'],beard:'goatee',hat:'slouch'},
  {name:'"KANSAS" LASSITER',reward:'$100',crime:'Horse Theft',desc:['About 19 years. 5 ft. 6 in.','Fair hair, smooth face.','Light build. Quick with a pistol.','Answers to "Kid."'],beard:null,hat:'wide',young:1}];
function wantedTex(wb){ return ctex(512,712,(g,w,h)=>{ const ink='#241a12';
  g.fillStyle='#e9dcbc'; g.fillRect(0,0,w,h); for(let i=0;i<1600;i++){ g.fillStyle=`rgba(120,90,50,${Math.random()*0.06})`; g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*6,2+Math.random()*6); }
  const edge=g.createRadialGradient(w/2,h/2,h*0.3,w/2,h/2,h*0.75); edge.addColorStop(0,'rgba(0,0,0,0)'); edge.addColorStop(1,'rgba(110,70,30,0.35)'); g.fillStyle=edge; g.fillRect(0,0,w,h);
  g.strokeStyle=ink; g.lineWidth=5; g.strokeRect(14,14,w-28,h-28); g.lineWidth=1.5; g.strokeRect(22,22,w-44,h-44);
  g.fillStyle=ink; g.textAlign='center'; g.textBaseline='alphabetic';
  g.font='bold 92px Rye, Georgia, serif'; g.fillText('WANTED',w/2,110);
  g.font='bold 26px Georgia, serif'; g.fillText(wb.dead?'DEAD OR ALIVE':'FOR',w/2,144);
  // engraved portrait in an oval
  const cx=w/2, cy=275, rx=96, ry=118; g.save(); g.beginPath(); g.ellipse(cx,cy,rx,ry,0,0,7); g.fillStyle='#ddcfae'; g.fill(); g.clip();
  for(let y=cy-ry;y<cy+ry;y+=4){ g.strokeStyle='rgba(36,26,18,0.18)'; g.lineWidth=1; g.beginPath(); g.moveTo(cx-rx,y); g.lineTo(cx+rx,y); g.stroke(); }
  g.fillStyle='rgba(36,26,18,0.55)'; g.beginPath(); g.ellipse(cx,cy+150,120,80,0,0,7); g.fill();
  g.fillStyle='#cdb994'; g.beginPath(); g.ellipse(cx,cy+12,52,66,0,0,7); g.fill(); g.strokeStyle=ink; g.lineWidth=2.5; g.stroke();
  g.fillStyle='rgba(36,26,18,0.25)'; g.beginPath(); g.ellipse(cx+26,cy+18,22,56,0,0,7); g.fill();
  g.fillStyle=ink; for(const sd of [-1,1]){ g.beginPath(); g.ellipse(cx+sd*20,cy+2,7,4,0,0,7); g.fill(); g.lineWidth=3; g.beginPath(); g.moveTo(cx+sd*8,cy-12); g.lineTo(cx+sd*32,cy-14+(wb.dead&&sd<0?-4:0)); g.stroke(); }
  g.lineWidth=2; g.beginPath(); g.moveTo(cx,cy+2); g.lineTo(cx-5,cy+30); g.lineTo(cx+4,cy+32); g.stroke();
  if(wb.dead){ g.lineWidth=1.5; g.beginPath(); g.moveTo(cx-30,cy-26); g.lineTo(cx-14,cy-20); g.stroke(); }
  if(wb.beard==='full'){ g.beginPath(); g.moveTo(cx-50,cy+12); g.quadraticCurveTo(cx-48,cy+96,cx,cy+104); g.quadraticCurveTo(cx+48,cy+96,cx+50,cy+12); g.quadraticCurveTo(cx+30,cy+40,cx,cy+40); g.quadraticCurveTo(cx-30,cy+40,cx-50,cy+12); g.fill(); }
  else if(wb.beard==='mus'){ g.beginPath(); g.moveTo(cx-30,cy+52); g.quadraticCurveTo(cx,cy+30,cx+30,cy+52); g.quadraticCurveTo(cx,cy+40,cx-30,cy+52); g.fill(); g.lineWidth=2; g.beginPath(); g.moveTo(cx-12,cy+52); g.lineTo(cx+12,cy+52); g.stroke(); }
  else if(wb.beard==='goatee'){ g.beginPath(); g.ellipse(cx,cy+66,12,20,0,0,7); g.fill(); g.lineWidth=3; g.beginPath(); g.moveTo(cx-16,cy+42); g.quadraticCurveTo(cx,cy+36,cx+16,cy+42); g.stroke(); }
  else { g.lineWidth=2; g.beginPath(); g.moveTo(cx-14,cy+46); g.quadraticCurveTo(cx,cy+52,cx+14,cy+46); g.stroke(); }
  g.fillStyle=ink; g.beginPath(); if(wb.hat==='slouch'){ g.ellipse(cx,cy-46,88,16,-0.08,0,7); g.fill(); g.beginPath(); g.ellipse(cx,cy-66,52,34,0,PI,0); g.fill(); } else { g.ellipse(cx,cy-48,100,14,0,0,7); g.fill(); g.fillRect(cx-46,cy-104,92,58); g.beginPath(); g.ellipse(cx,cy-104,46,10,0,0,7); g.fill(); }
  g.restore(); g.strokeStyle=ink; g.lineWidth=3; g.beginPath(); g.ellipse(cx,cy,rx,ry,0,0,7); g.stroke();
  g.fillStyle=ink; g.font='bold 40px Rye, Georgia, serif'; let fs=40; while(g.measureText(wb.name).width>w-70&&fs>20){ fs-=2; g.font=`bold ${fs}px Rye, Georgia, serif`; } g.fillText(wb.name,w/2,438);
  g.font='italic 22px Georgia, serif'; g.fillText('Wanted for '+wb.crime,w/2,472);
  g.font='19px Georgia, serif'; wb.desc.forEach((l,i)=>g.fillText(l,w/2,506+i*25));
  g.font='bold 58px Rye, Georgia, serif'; g.fillText(wb.reward+' REWARD',w/2,640);
  g.font='15px Georgia, serif'; g.fillText('Apply to J. Doyle, City Marshal, Bluestem, Kansas.  Sept. 1870',w/2,672);
}); }
INT.marshal=(b,S,w,d,h)=>{
  push(-2,3.5,0); desk(1.4,0.75); pop(); seat(-2,4.35,PI,M.walnut); seat(-2.2,2.6,0,M.oak);
  push(-w/2+0.25,5.5,PI/2); rifleRack(2.2); pop();
  stove(2.5,4.5,h); push(w/2-0.5,2.4,-PI/2); bench(2,M.weather2,true); pop();
  // wanted bills on the bare stretch of the west wall, clear of the side window
  WANTED_BILLS.forEach((wb,i)=>texPanel(wantedTex(wb),0.46,0.64,-w/2+0.165,i<2?1.98:1.28,0.85+(i%2)*0.6,PI/2));
  // cells
  for(let x=-w/2+0.2;x<w/2-0.15;x+=0.14){ if(x>-2.15&&x<-0.95) continue; box(0.025,2.3,0.025,x,0,8,M.iron); } box(w-0.3,0.06,0.06,0,2.3,8,M.iron); box(w-0.3,0.06,0.06,0,1.1,8,M.iron);
  col(-w/2,7.95,-2.1,8.05); col(-1.0,7.95,w/2,8.05);
  for(let z=8.1;z<d-0.1;z+=0.14) box(0.025,2.3,0.025,0,0,z,M.iron); col(-0.05,8,0.05,d);
  push(-2.7,7.82,PI/2); for(let z=-0.5;z<0.55;z+=0.14) box(0.025,2.2,0.025,0,0.05,z,M.iron); box(0.04,0.06,1.1,0,1.1,0,M.iron); pop();
  for(const x of [-3,3]){ push(x,d-0.9); box(1.9,0.4,0.75,0,0,0,M.weather2); box(1.8,0.08,0.7,0,0.4,0,M.canvasD); pop(); col(x-0.95,d-1.3,x+0.95,d-0.5); cyl(0.12,0.25,x+1.2,0,d-1.8,M.tin,10); }
  push(w/2-0.9,7.2); box(1.8,0.4,0.7,0,0,0,M.weather2); box(1.7,0.08,0.65,0,0.4,0,M.cloth2); pop(); col(w/2-1.8,6.85,w/2,7.55);
  lamp(0,4,h-0.3); lamp(0,9.5,h-0.3);
  Object.assign(S,{ desk:[-2,4.35,PI,'in',{seat:1}], visitor:[-2.2,2.6,0,'in',{seat:1}], rack:[-w/2+1.0,5.5,-PI/2,'in'], stove:[2.5,3.7,0,'in'], bench:[w/2-0.5,2.4,-PI/2,'in',{seat:1}],
    cell:[-2.1,d-0.9,PI/2,'in',{lie:1,sh:0.45,via:[[-1.55,7.2],[-1.55,9.2],[-2.1,9.8]]}], cot:[w/2-0.12,7.2,PI/2,'in',{lie:1,sh:0.45}], back:[w/2-0.8,6.2,0,'hide'] });
  b.outdoor=()=>{ push(-2.6,-0.45); bench(1.8,M.weather2,false); pop(); };
};
INT.landoff=(b,S,w,d,h)=>{
  push(0.75,4.5); counter(6.2,0.6,1.05,M.oak,M.walnut); pop(); box(0.5,0.04,0.35,0.5,1.05,4.5,M.paper); box(0.3,0.02,0.4,1.5,1.05,4.4,M.paper);
  push(-0.6,7.4,0); desk(1.3,0.7); pop(); seat(-0.6,8.2,PI,M.walnut);
  push(-2.4,d-0.4,PI); box(2.4,2.0,0.4,0,0,0,M.walnut); for(let i=0;i<5;i++) for(let j=0;j<8;j++) box(0.25,0.01,0.3,-1.05+j*0.3,0.3+i*0.35,0,M.paper); pop(); col(-3.6,d-0.6,-1.2,d-0.2);
  texPanel(ctex(512,512,(g,W2,H2)=>{ g.fillStyle='#efe6cc'; g.fillRect(0,0,W2,H2); g.strokeStyle='#5a3a1a'; g.lineWidth=1; for(let i=0;i<=12;i++){ g.beginPath(); g.moveTo(20+i*39,20); g.lineTo(20+i*39,492); g.stroke(); g.beginPath(); g.moveTo(20,20+i*39); g.lineTo(492,20+i*39); g.stroke(); } g.lineWidth=4; g.strokeStyle='#2a3a6a'; g.beginPath(); g.moveTo(10,300); g.bezierCurveTo(150,250,300,360,500,280); g.stroke(); g.strokeStyle='#2a2a2a'; g.lineWidth=3; g.setLineDash([8,4]); g.beginPath(); g.moveTo(10,200); g.lineTo(502,215); g.stroke(); g.setLineDash([]); g.fillStyle='rgba(150,60,40,.35)'; for(let i=0;i<40;i++){ g.fillRect(20+(R()*12|0)*39,20+(R()*12|0)*39,39,39);} g.fillStyle='#2a1a10'; g.font='22px Georgia'; g.fillText('Township 13 S., Range 2 E.',120,50); }),2.0,1.6,1.4,1.4,d-0.17,PI);
  push(-w/2+0.5,2.2,PI/2); bench(2.2,M.weather2,true); pop();
  lamp(0,3,h-0.3); lamp(0,7.2,h-0.3); spittoon(-1.8,3.2);
  Object.assign(S,{ counter:[1.0,5.3,PI,'in',{via:[[-3.1,3.6],[-3.1,5.3]]}], claim:[1.0,3.7,0,'in'], claim2:[2.4,3.7,0,'in'], desk:[-0.6,8.2,PI,'in',{seat:1,via:[[-3.1,3.6],[-3.1,8.4]]}], bench:[-w/2+0.5,2.2,PI/2,'in',{seat:1}], map:[2.2,9.2,0,'in',{via:[[-3.1,3.6],[-3.1,8.7]]}], back:[-3,d-1.1,0,'hide',{via:[[-3.1,3.6]]}] });
};
INT.longhorn=(b,S,w,d,h)=>{
  push(0.5,15.5); counter(13,0.75,1.15,M.mahog,M.mahog); pop(); cylC(0.03,13,0.5,0.18,15.05,M.brass,0,0,PI/2,8);
  push(0.5,17.7); box(13,1.0,0.45,0,0,0,M.mahog); box(12,1.3,0.03,0,1.2,0.2,M.mirror); goodsOn(12.5,1.0,0.35,'bottles'); box(12.5,0.03,0.25,0,1.75,0.08,M.mahog); goodsOn(12,1.78,0.2,'bottles'); box(13,0.25,0.4,0,2.6,0.05,M.mahog); pop(); col(-6,17.45,7,17.95);
  wall('x',-w/2+0.15,w/2-0.15,18.25,0.12,0,h,[{a0:-8.2,a1:-6.8,y0:0,y1:2.4,door:true}],M.wpRed);
  box(3.6,0.45,3.6,-w/2+1.95,0,2.95,M.floorDk); floorRect(-w/2+0.15,1.15,-w/2+3.75,4.75,F+0.45); push(-w/2+1.95,2.95); box(0.08,1.1,0.08,0.6,0.45,-0.5,M.iron); boxC(0.4,0.3,0.02,0.6,1.6,-0.5,M.iron,-0.6,0,0); pop(); seat(-w/2+1.4,2.6,PI/2); seat(-w/2+2.3,3.6,PI/2+0.3);
  for(let z=6;z<14;z+=2.2){ push(-w/2+0.5,z,PI/2); bench(2,M.walnut,true); pop(); }
  tableSet(S,'tA',6.4,5.0,null); tableSet(S,'tB',6.4,8.6,null); tableSet(S,'tC',6.4,12.2,null);
  for(const [x,z] of [[-2,6],[2,11]]){ box(0.02,0.8,0.02,x,h-0.8,z,M.iron); torusAt(0.5,0.03,x,h-0.85,z,M.brass,PI/2,0); for(let a=0;a<6;a++){ sph(0.07,x+Math.cos(a)*0.5,h-0.8,z+Math.sin(a)*0.5,M.lampGlass,8,1,1.3,1); } LAMPS.push(W(x,z,h-0.8)); }
  for(let i=0;i<8;i++){ boxC(0.5,0.35,0.01,-6+i*1.8,h-0.4,0.25,i%2?M.trimR:M.trimB); }
  spittoon(-2,14.6); spittoon(3,14.6); stove(-5.5,10,h); picture(w/2-0.12,2.1,15,-PI/2,1.2,0.8);
  Object.assign(S,{ bar:[-0.5,16.6,PI,'in',{via:[[-7.5,14.6],[-7.5,16.6]]}], bar2:[3.5,16.6,PI,'in',{via:[[-7.5,14.6],[-7.5,16.6]]}],
    bf1:[-2,14.55,0,'in'], bf2:[0,14.55,0,'in'], bf3:[2,14.55,0,'in'], bf4:[4,14.55,0,'in'],
    fiddle:[-w/2+1.4,2.6,PI/2,'in',{seat:1}], fiddle2:[-w/2+2.3,3.6,PI/2+0.3,'in',{seat:1}],
    dance1:[-1.2,7.6,0.3,'in'], dance2:[-1.0,8.3,PI+0.3,'in'], dance3:[1.6,9.4,0.9,'in'], dance4:[2.1,9.9,PI+0.9,'in'],
    bench1:[-w/2+0.5,6,PI/2,'in',{seat:1}], bench2:[-w/2+0.5,8.2,PI/2,'in',{seat:1}], bench3:[-w/2+0.5,10.4,PI/2,'in',{seat:1}], bench4:[-w/2+0.5,12.6,PI/2,'in',{seat:1}],
    sweep:[0,5.5,0.4,'in'], back:[-7.5,19.2,0,'hide',{via:[[-7.5,14.6]]}] });
  b.outdoor=()=>{ lantern(-2.0,2.2,-0.3); lantern(2.0,2.2,-0.3); };
};
INT.chophouse=(b,S,w,d,h)=>{
  tableSet(S,'tA',-2.6,3.0,M.checks); tableSet(S,'tB',2.4,3.0,M.checks); tableSet(S,'tC',-2.6,6.6,M.checks); tableSet(S,'tD',2.4,6.6,M.checks);
  push(2,9.2); counter(6,0.55,1.0,M.walnut,M.oak); pop(); for(let i=0;i<4;i++){ push(0.2+i*1.1,8.45); cyl(0.17,0.04,0,0.66,0,M.walnut,10); cyl(0.04,0.66,0,0,0,M.iron,6); pop(); S['tE'+i]=[0.2+i*1.1,8.45,0,'in',{seat:1,sh:0.7}]; } cyl(0.16,0.45,1.2,1.0,9.2,M.brass,12,0.13); sph(0.06,1.2,1.5,9.2,M.brass,8); box(0.4,0.04,0.4,3.2,1.0,9.2,M.glass);
  push(4.4,10.2,PI); box(0.9,1.5,0.4,0,0,0,M.walnut); box(0.7,0.5,0.01,0,0.85,0.2,M.tin); pop();
  wall('x',-w/2+0.15,w/2-0.15,10.5,0.1,0,h,[{a0:-3.8,a1:-2.6,y0:0,y1:2.3,door:true},{a0:-1,a1:1,y0:1.0,y1:1.6}],M.plaster);
  push(1.5,13.2); box(1.8,0.8,0.8,0,0,0,M.iron); box(1.9,0.05,0.85,0,0.8,0,M.ironL); box(0.4,0.6,0.5,1.0,0.8,0.1,M.iron); cyl(0.09,h-1.0,0.85,0.8,-0.25,M.iron,8); cyl(0.16,0.25,-0.4,0.85,0,M.iron,10); cyl(0.13,0.18,0.3,0.85,0.1,M.copper,10); box(0.5,0.3,0.03,-0.3,0.25,0.41,M.coal); pop(); col(0.5,12.75,3.0,13.65);
  push(-1.6,12.5); table(1.6,0.8,M.pine); box(0.5,0.08,0.4,0.2,0.74,0,M.cream); pop(); barrel(-4,13.3); barrel(-4.4,12.4,M.weather2);
  for(let i=0;i<6;i++) cyl(0.09,0.03,-4.5+i*0.3,1.8,13.9,M.tin,10);
  lamp(-1,4.5,h-0.3); lamp(2,4.5,h-0.3); lamp(0,12.5,h-0.3); clock(-w/2+0.2,1.6,8.5,PI/2);
  Object.assign(S,{ cook:[1.5,12.3,0,'in',{via:[[-1.6,8.3],[-3.2,9.8],[-3.2,11.3]]}], counter:[2.2,9.85,PI,'in',{via:[[-1.6,8.3],[-3.2,9.8]]}], serve:[0,4.8,0.3,'in'], serve2:[0.2,8.2,PI,'in'], back:[-3.2,d-0.8,0,'hide',{via:[[-1.6,8.3],[-3.2,9.8]]}] });
};
INT.drug=(b,S,w,d,h)=>{
  push(w/2-0.35,6,-PI/2); shelves(10,3.0,0.4,M.walnut,'bottles',7); pop();
  push(2.6,5,PI/2); counter(6,0.6,1.0,M.walnut,M.oak); pop(); for(let i=0;i<6;i++) cyl(0.08,0.25,2.6,1.0,2.6+i*0.6,pick(BOTTLES),10);
  push(3,11.4); box(3.6,0.95,0.6,0,0,0,M.walnut); box(3.7,0.05,0.65,0,0.95,0,M.oak); cyl(0.09,0.12,-0.8,1.0,0,M.stone,10); box(0.3,0.15,0.2,0.4,1.0,0,M.brass); pop(); col(1.2,11.1,4.8,11.7);
  push(-2.6,2.2); box(2.2,0.9,0.6,0,0,0,M.walnut); box(2.1,0.3,0.55,0,0.9,0,M.glass); goodsOn(2.0,0.15,0.4,'bottles'); pop(); col(-3.7,1.9,-1.5,2.5);
  for(const [x,c] of [[-3.4,0xb02020],[3.4,0x2050b0]]){ const m=lam(c,null,0.5,{emissive:c,emissiveIntensity:0.25,transparent:true,opacity:0.8}); sph(0.22,x,1.25,0.45,m,12); cyl(0.05,0.85,x,0.4,0.45,M.brass,8); }
  wall('z',4,d-0.15,-1.0,0.1,0,h,[{a0:5,a1:6.2,y0:0,y1:2.3,door:true}],M.plaster);
  push(-3.8,7.0,0); desk(1.3,0.7); pop(); seat(-3.8,7.8,PI,M.walnut);
  push(-3.0,10.3); box(0.75,0.72,1.9,0,0,0,M.walnut); box(0.75,0.08,1.9,0,0.72,0,M.cloth2); pop(); col(-3.4,9.35,-2.6,11.25);
  push(-w/2+0.3,5.0,PI/2); box(1.0,2.0,0.4,0,0,0,M.walnut); box(0.9,1.1,0.02,0,0.8,0.2,M.glass); pop();
  lamp(0,3,h-0.3); lamp(2,8,h-0.3); lamp(-3,8.5,h-0.3);
  Object.assign(S,{ druggist:[3.75,5,-PI/2,'in',{via:[[1.6,9.4],[3.75,9.4]]}], mortar:[3,10.7,0,'in',{via:[[1.6,9.4]]}], cust:[1.6,5,PI/2,'in'], cust2:[1.6,3.6,PI/2,'in'],
    docdesk:[-3.8,7.8,PI,'in',{seat:1,via:[[-0.3,5.6],[-1.9,5.6],[-2.6,7.95]]}], patient:[-3.0,10.3,PI/2,'in',{seat:1,sh:0.78,via:[[-0.3,5.6],[-1.9,5.6],[-2.0,9.2]]}], exam:[-2.1,10.6,-PI/2,'in',{via:[[-0.3,5.6],[-1.9,5.6]]}], back:[0,d-0.9,0,'hide'] });
};
INT.saddlery=(b,S,w,d,h)=>{
  push(-w/2+0.5,6.5,PI/2); box(5,0.85,0.7,0,0,0,M.oak); box(5.1,0.06,0.75,0,0.85,0,M.oak); for(let i=0;i<6;i++) box(0.3,0.02,0.04,-2+i*0.7,0.91,0.1,M.iron); box(1.2,0.02,0.6,0.5,0.91,0,M.leather); pop(); col(-w/2+0.15,4,-w/2+0.85,9);
  for(let i=0;i<8;i++) box(0.04,0.25,0.02,-w/2+0.18,1.6,4.3+i*0.6,M.iron);
  for(const [x,z] of [[1.6,5.5],[1.6,7.7],[3.0,5.5],[3.0,7.7]]){ push(x,z,0); box(0.08,0.75,0.9,-0.18,0,0,M.weather2); box(0.08,0.75,0.9,0.18,0,0,M.weather2); box(0.45,0.06,0.9,0,0.75,0,M.weather2); boxC(0.55,0.22,0.75,0,0.92,0,M.leather); cylC(0.05,0.18,0,1.08,0.32,M.leatherD,0,0,0,8); boxC(0.04,0.55,0.25,-0.3,0.58,0,M.leatherD); boxC(0.04,0.55,0.25,0.3,0.58,0,M.leatherD); pop(); col(x-0.35,z-0.45,x+0.35,z+0.45); }
  for(let i=0;i<4;i++){ torusAt(0.32,0.07,w/2-0.25,1.6,2.5+i*1.5,M.leatherD,0,PI/2); box(0.06,0.06,0.2,w/2-0.15,1.95,2.5+i*1.5,M.iron); }
  for(let i=0;i<5;i++) box(1.6,0.04,1.1,1.2,i*0.04,d-1.2,i%2?M.leather:M.leatherD); col(0.4,d-1.75,2,d-0.65);
  push(-2.2,2.0); counter(2.4,0.55,0.98,M.walnut,M.oak); pop();
  lamp(0,4,h-0.3); lamp(0,8,h-0.3); stove(-2.6,10,h);
  Object.assign(S,{ bench:[-w/2+1.4,6.5,-PI/2,'in'], bench2:[-w/2+1.4,8.2,-PI/2,'in'], cust:[2.3,4.6,0,'in'], counter:[-2.2,2.75,PI,'in'], back:[-1.0,d-0.8,0,'hide',{via:[[0.2,4.0]]}] });
};
INT.millinery=(b,S,w,d,h)=>{
  push(-w/2+0.35,6,PI/2); shelves(5,2.4,0.4,M.white,'mixed',4); pop();
  for(let i=0;i<8;i++){ hat(-w/2+0.4,1.0+(i%4)*0.55+0.08,4.0+Math.floor(i/4)*2.2+((i%4)-1.5)*0.5,pick(HATCOL)); }
  push(2.4,5,PI/2); counter(4,0.55,0.95,M.white,M.walnut); pop(); for(let i=0;i<3;i++){ cyl(0.02,0.3,2.4,0.95,3.6+i*1.2,M.walnut,6); sph(0.09,2.4,1.35,3.6+i*1.2,M.cream,8); hat(2.4,1.38,3.6+i*1.2,pick(HATCOL)); }
  push(w/2-0.3,6,-PI/2); box(5,2.2,0.4,0,0,0,M.white); for(let i=0;i<10;i++) box(0.4,0.3,0.32,-2.2+(i%5)*0.95,0.4+Math.floor(i/5)*0.9,0,pick([M.cloth1,M.cloth2,M.cloth3,M.cloth4,M.velvet,M.cream])); pop(); col(w/2-0.5,3.5,w/2,8.5);
  push(-1.5,6.0); cyl(0.03,0.9,0,0,0,M.walnut,6); cyl(0.2,0.55,0,0.9,0,M.cloth1,12,0.15); cyl(0.16,0.15,0,1.45,0,M.cloth1,12,0.08); cyl(0.42,0.8,0,0.2,0,M.cloth1,14,0.2); pop(); col(-1.9,5.6,-1.1,6.4);
  push(-3,2.0); table(0.9,0.55,M.walnut); box(0.35,0.08,0.18,0,0.74,0,M.black); box(0.08,0.22,0.12,0.15,0.82,0,M.black); boxC(0.3,0.08,0.1,0.02,1.04,0,M.black); box(0.6,0.02,0.4,0,0.06,0,M.iron); pop(); seat(-3,2.75,PI);
  push(0.5,9.1,PI); box(0.6,1.7,0.08,0,0.1,0,M.walnut); box(0.5,1.4,0.02,0,0.25,0.05,M.mirror); pop();
  box(2.2,0.012,1.6,0,0,4.5,M.rug); wall('x',1.2,w/2-0.15,8.6,0.06,0,2.4,[],M.velvet,true);
  lamp(0,3.5,h-0.3); lamp(0,7.5,h-0.3);
  Object.assign(S,{ sew:[-3,2.75,PI,'in',{seat:1}], counter:[3.35,5,-PI/2,'in',{via:[[1.4,7.9],[3.35,7.9]]}], cust:[1.45,5,PI/2,'in'], cust2:[1.45,3.6,PI/2,'in'], mirror:[0.5,8.2,0,'in'], form:[-1.5,5.25,0,'in'], back:[-2,d-0.8,0,'hide'] });
};
INT.school=(b,S,w,d,h)=>{
  box(4.2,1.2,0.04,0,1.1,d-0.17,M.board); box(4.3,0.06,0.12,0,1.06,d-0.22,M.oak);
  texPanel(ctex(512,160,(g,W2,H2)=>{ g.fillStyle='#22302a'; g.fillRect(0,0,W2,H2); g.fillStyle='#e8e8e0'; g.font='32px "IM Fell English", Georgia'; g.fillText('Sept. 8th, 1870.  Lesson: Kansas',20,50); g.fillText('7 x 8 = 56     9 x 6 = 54',20,100); g.font='22px Georgia'; g.fillText('Topeka is the capital of our State.',20,140); }),4.1,1.15,0,1.7,d-0.2,PI);
  push(0,d-1.9); desk(1.3,0.7,M.oak); pop(); seat(0,d-1.1,PI,M.oak);
  const sp={}; let n=0; for(const z of [4,5.5,7]) for(const x of [-3,-1.2,1.2,3]){ push(x,z); box(0.9,0.05,0.45,0,0.68,0.12,M.oak); box(0.9,0.68,0.04,0,0,0.33,M.oak); box(0.9,0.04,0.32,0,0.4,-0.22,M.oak); box(0.04,0.4,0.32,-0.43,0,-0.22,M.oak); box(0.04,0.4,0.32,0.43,0,-0.22,M.oak); pop(); col(x-0.45,z-0.38,x+0.45,z+0.36); sp['p'+(n++)]=[x-0.2,z-0.22,0,'in',{seat:1,sh:0.42,via:[[x-0.9,3.2],[x-0.9,z-0.22]]}]; sp['p'+(n++)]=[x+0.2,z-0.22,0,'in',{seat:1,sh:0.42,via:[[x+0.9,3.2],[x+0.9,z-0.22]]}]; }
  stove(-3.8,9.5,h); push(3.8,1.2,-PI/2); bench(1.4,M.pine); pop(); cyl(0.16,0.3,3.8,0.45,1.0,M.oak,10);
  for(let i=0;i<6;i++) box(0.04,0.04,0.12,-w/2+0.2,1.5,1.0+i*0.3,M.iron);
  lamp(0,4,h-0.3); lamp(0,8,h-0.3);
  Object.assign(S,sp,{ teach:[-1.6,d-1.2,PI,'in',{via:[[-0.9,9.4]]}], tdesk:[0,d-1.1,PI,'in',{seat:1,via:[[0.9,9.4],[0.9,10.9]]}], yard1:[-3.5,-4.2,0.5,'out'], yard2:[-0.5,-5.8,PI,'out'], yard3:[2.5,-4.5,-0.8,'out'], yard4:[4.0,-6.5,PI/2,'out'], yardT:[0.5,-2.6,PI,'out'], back:[3.8,d-0.8,0,'hide'] });
  b.outdoor=()=>{ box(1.2,1.0,1.2,0,h+0.9,1.5,M.white); for(const sx of [-1,1]) for(const sz of [-1,1]) box(0.12,0.9,0.12,sx*0.5,h+1.9,1.5+sz*0.5,M.white); cyl(0.2,0.3,0,h+2.2,1.5,M.brass,10,0.12); boxC(1.5,0.1,1.5,0,h+2.85,1.5,M.shingle); };
};
INT.depot=(b,S,w,d,h)=>{
  wall('z',0.15,d-0.15,1.5,0.12,0,h,[{a0:1.1,a1:2.2,y0:0,y1:2.3,door:true},{a0:4.4,a1:5.6,y0:1.0,y1:1.8}],M.ochre);
  box(0.4,0.05,1.4,1.5,1.0,5,M.oak);
  push(4.5,d-0.6); table(1.6,0.7,M.walnut); box(0.12,0.04,0.06,-0.3,0.74,0,M.brass); box(0.1,0.12,0.08,0.1,0.74,0,M.brass); box(0.3,0.01,0.2,0.4,0.74,0,M.paper); pop(); seat(4.5,d-1.3,0,M.walnut);
  push(w/2-0.4,4,-PI/2); box(2.2,1.6,0.4,0,0,0,M.walnut); for(let i=0;i<4;i++) for(let j=0;j<6;j++) box(0.3,0.01,0.3,-0.9+j*0.36,0.3+i*0.35,0,M.paper); pop(); col(w/2-0.6,2.9,w/2,5.1);
  for(const z of [3,4.4,5.8]) { } push(-w/2+0.45,4.2,PI/2); bench(3.2,M.walnut,true); pop(); push(-5.0,d-0.5,PI); bench(2.4,M.walnut,true); pop();
  stove(-4.6,6.4,h); clock(1.4,1.8,3.0,-PI/2); texPanel(signTex('TIME TABLE','Westbound 11:00 A.M.  Eastbound 5:30 P.M.',512,400,'#efe6cc','#2a1a10'),0.7,0.55,-w/2+0.1,1.9,1.6,PI/2);
  lamp(-3,4,h-0.3); lamp(4,4,h-0.3);
  // platform
  box(w+4,0.4,3.5,0,-F,d+1.75,M.boardwalk); floorRect(-w/2-2,d,w/2+2,d+3.5,0.4);
  push(-4,d+1.4); box(1.6,0.12,0.8,0,0.45,0,M.oak); for(const wz of [0.42,-0.42]){ wheel(-0.6,0.25,wz,0.22,0,0,M.iron); wheel(0.6,0.25,wz,0.22,0,0,M.iron); } cylC(0.025,0.95,-0.6,0.25,0,M.iron,PI/2,0,0,8); cylC(0.025,0.95,0.6,0.25,0,M.iron,PI/2,0,0,8); box(0.7,0.45,0.5,-0.3,0.57,0,M.leather); box(0.5,0.35,0.4,0.4,0.57,0,M.canvasD); pop(); col(-4.8,d+1.0,-3.2,d+1.8);
  for(let i=0;i<3;i++) cyl(0.17,0.5,3+i*0.4,0,d+0.6,M.tin,10,0.12);
  Object.assign(S,{ telegraph:[4.5,d-1.3,0,'in',{seat:1,via:[[0.8,1.65],[2.4,1.65]]}], ticket:[2.25,5,-PI/2,'in',{via:[[0.8,1.65],[2.4,1.65]]}], ticketF:[0.75,5,PI/2,'in'],
    waiting1:[-w/2+0.45,3.2,PI/2,'in',{seat:1}], waiting2:[-w/2+0.45,4.6,PI/2,'in',{seat:1}], waiting3:[-5.0,d-0.5,PI,'in',{seat:1}],
    platform:[-2.0,d+1.6,0,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], platform2:[0.4,d+2.0,0,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], platform3:[2.2,d+1.4,0.3,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr1:[4.6,d+1.8,-0.3,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr2:[6.2,d+1.5,0.2,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr3:[-6.0,d+1.9,0.1,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], arr4:[-7.4,d+1.5,-0.2,'in',{via:[[-2,d-1.0],[-2,d+0.6]]}], back:[5.5,2.4,0,'hide',{via:[[0.8,1.65],[2.4,1.65]]}] });
};
