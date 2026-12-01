/* =================== ADDITIONS: new interiors =================== */
const coffinCache={};
function coffin(x,y,z,ry,upright,mat,L=1.95,Wd=0.62,H=0.38){ const k=L+'_'+Wd+'_'+H; let g=coffinCache[k]; if(!g){ const s=new THREE.Shape(); s.moveTo(-Wd*0.33,0); s.lineTo(Wd*0.33,0); s.lineTo(Wd/2,L*0.72); s.lineTo(Wd*0.4,L); s.lineTo(-Wd*0.4,L); s.lineTo(-Wd/2,L*0.72); s.closePath(); g=new THREE.ExtrudeGeometry(s,{depth:H,bevelEnabled:false}); if(g.index) g=g.toNonIndexed(); coffinCache[k]=g; }
  _e.set(upright?-0.1:-PI/2,ry,0,'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(x,y,z+(upright?0:L/2)),_q,_s.set(1,1,1)); _m.premultiply(FR); addGeo(g,mat,_m); }
const bullseye=()=>ctex(256,256,(g,w,h)=>{ g.fillStyle='#efe6cc'; g.fillRect(0,0,w,h); for(let i=6;i>0;i--){ g.beginPath(); g.arc(128,128,i*19,0,7); g.fillStyle=i%2?'#efe6cc':'#2a2a2a'; g.fill(); } g.fillStyle='#8a2a1a'; for(let i=0;i<9;i++){ g.beginPath(); g.arc(128+(R()-0.5)*80,128+(R()-0.5)*80,3,0,7); g.fill(); } });
INT.gunsmith=(b,S,w,d,h)=>{
  push(-w/2+0.45,6,PI/2); box(5,0.9,0.7,0,0,0,M.oak); box(5.1,0.06,0.75,0,0.9,0,M.oak); for(let i=0;i<5;i++){ boxC(0.9,0.05,0.07,-1.8+i*0.9,0.98,0.1,M.walnut,0,0.3*i-0.6,0); boxC(0.55,0.03,0.03,-1.65+i*0.9,1.0,0.1,M.iron,0,0.3*i-0.6,0); } box(0.25,0.2,0.2,1.9,0.96,0.15,M.iron); box(0.08,0.12,0.25,1.9,1.16,0.15,M.iron); pop(); col(-w/2+0.1,3.5,-w/2+0.8,8.5);
  push(-w/2+0.12,6,PI/2); box(4,1.0,0.03,0,1.4,0,M.weather2); for(let i=0;i<10;i++) box(0.04,0.25,0.04,-1.8+i*0.4,1.6,0.04,M.iron); pop();
  push(-2.4,d-1.6,0); box(1.6,0.08,0.4,0,0.9,0,M.iron); box(0.1,0.9,0.4,-0.7,0,0,M.iron); box(0.1,0.9,0.4,0.7,0,0,M.iron); torusAt(0.32,0.04,-0.6,0.45,0.3,M.iron,0,PI/2); box(0.5,0.04,0.3,-0.3,0.08,0.2,M.oak); box(0.2,0.2,0.2,0.5,0.98,0,M.ironL); pop(); col(-3.3,d-2.0,-1.5,d-1.2);
  push(1.1,3.2); box(4.2,0.8,0.6,0,0,0,M.walnut); box(4.2,0.3,0.6,0,0.8,0,M.glass); box(4.25,0.04,0.62,0,1.1,0,M.walnut); for(let i=0;i<7;i++){ push(-1.7+i*0.55,0.05,0.3,0.82); box(0.22,0.035,0.05,0.04,0,0,M.iron); box(0.06,0.035,0.11,-0.06,0,-0.04,M.walnut); pop(); } pop(); col(-1.0,2.9,3.2,3.5);
  push(w/2-0.25,6.5,-PI/2); rifleRack(4.4); pop();
  push(1.5,d-0.35,PI); shelves(3,2.2,0.35,M.walnut,'mixed',4); pop();
  texPanel(bullseye(),0.7,0.7,-0.6,1.7,d-0.17,PI);
  stove(3.4,6.5,h); lamp(0,4,h-0.3); lamp(0,8.5,h-0.3);
  Object.assign(S,{ bench:[-w/2+1.45,6,-PI/2,'in',{via:[[-1.6,2.6]]}], counter:[1.1,4.0,PI,'in',{via:[[-1.6,2.6],[-1.6,4.0]]}], cust:[1.1,2.45,0,'in'], lathe:[-2.4,d-2.35,0,'in',{via:[[-1.6,2.6]]}], back:[2.5,d-0.8,0,'hide',{via:[[-1.6,2.6],[-1.6,4.2]]}] });
};
const backdropTex=()=>ctex(512,400,(g,w,h)=>{ const gr=g.createLinearGradient(0,0,0,h); gr.addColorStop(0,'#c9c4b4'); gr.addColorStop(0.6,'#9a9a88'); gr.addColorStop(1,'#6a6a5a'); g.fillStyle=gr; g.fillRect(0,0,w,h); g.fillStyle='rgba(60,70,50,.6)'; for(let i=0;i<5;i++){ g.beginPath(); g.ellipse(40+i*110,190,60,90,0,0,7); g.fill(); } g.fillStyle='#d8d2c0'; g.fillRect(0,250,w,30); for(let x=10;x<w;x+=34){ g.fillRect(x,280,14,90); } g.fillRect(0,370,w,30); g.fillStyle='#bdb6a2'; g.fillRect(380,60,60,320); g.fillRect(370,50,80,20); });
INT.photo=(b,S,w,d,h)=>{
  push(-2.6,1.2,0); bench(1.8,M.plush,true); pop();
  push(-w/2+0.5,3.6,PI/2); desk(1.2,0.6); pop(); seat(-w/2+1.25,3.6,-PI/2,M.walnut);
  for(let i=0;i<9;i++) picture(w/2-0.12,1.4+(i%3)*0.55,1.0+Math.floor(i/3)*1.1,-PI/2,0.32,0.42);
  push(3.0,0.9,PI); box(0.05,1.4,0.05,-0.3,0,0,M.walnut); box(0.05,1.4,0.05,0.3,0,0,M.walnut); box(0.05,1.5,0.05,0,0,-0.35,M.walnut); box(0.7,0.5,0.03,0,1.0,0.03,M.walnut); box(0.55,0.4,0.01,0,1.05,0.05,M.cream); pop();
  wall('x',-w/2+0.15,w/2-0.15,5,0.1,0,h,[{a0:-0.5,a1:2,y0:0,y1:2.6,door:true}],M.plaster);
  push(0.6,7.2); for(let i=0;i<3;i++){ const a=i/3*PI*2; boxC(0.04,1.3,0.04,Math.sin(a)*0.25,0.62,Math.cos(a)*0.25,M.walnut,Math.cos(a)*0.2,0,-Math.sin(a)*0.2); } box(0.36,0.36,0.5,0,1.25,0,M.walnut); box(0.3,0.3,0.25,0,1.28,0.3,M.leatherD); cylC(0.08,0.2,0,1.43,0.52,M.brass,PI/2,0,0,12); boxC(0.42,0.5,0.35,0,1.4,-0.3,M.black,0.2,0,0); pop(); col(0.25,6.85,0.95,7.55);
  seat(0.6,11.2,PI,M.plush); push(0.6,11.7); box(0.05,1.3,0.05,0,0,0,M.iron); cyl(0.14,0.03,0,0,0,M.iron,8); box(0.18,0.03,0.04,0,1.3,0,M.iron); pop();
  push(1.6,11.0); table(0.6,0.6,M.walnut,M.velvet); box(0.18,0.04,0.25,0,0.75,0,M.leatherD); cyl(0.05,0.22,0.15,0.75,0.1,M.cream,8,0.03); pop();
  texPanel(backdropTex(),3.2,2.5,0.6,1.5,d-0.17,PI);
  wall('z',10,d-0.15,-1.6,0.08,0,h,[{a0:10.3,a1:11.1,y0:0,y1:2.3,door:true}],M.weather2); wall('x',-w/2+0.15,-1.6,10,0.08,0,h,[],M.weather2);
  push(-w/2+0.5,12,PI/2); box(3,0.9,0.6,0,0,0,M.weather2); for(let i=0;i<3;i++) box(0.45,0.06,0.35,-0.8+i*0.6,0.9,0,M.tin); goodsOn(2.6,0.96,0.2,'bottles'); pop(); col(-w/2+0.15,10.5,-w/2+0.85,13.5);
  sph(0.08,-3,2.4,12.2,lam(0xffb040,null,0.5,{emissive:0xff9020,emissiveIntensity:0.9}),8);
  lamp(0,2.5,h-0.3); lamp(0.6,9,h-0.3);
  Object.assign(S,{ camera:[0.6,6.55,0,'in',{via:[[1.2,4.4]]}], sitter:[0.6,11.2,PI,'in',{seat:1,via:[[1.2,4.4],[1.8,9.5]]}], dark:[-3.0,12.0,-PI/2,'in',{via:[[1.2,4.4],[-0.8,10.7],[-2.0,10.7]]}], desk:[-w/2+1.25,3.6,-PI/2,'in',{seat:1}], wait1:[-3.0,1.2,0,'in',{seat:1}], wait2:[-2.2,1.2,0,'in',{seat:1}], back:[3.2,d-0.8,0,'hide',{via:[[1.2,4.4],[3.2,8]]}] });
  b.outdoor=()=>{ const p=0.24, cx=(w/2+0.4)/2, cy=h+((w/2+0.4)/2-0.4)*Math.tan(p)+0.15-0.3, L=(w/2+0.4)/Math.cos(p); boxC(L*0.75,0.04,d*0.55,cx,cy,d*0.6,M.glass,0,0,-p); boxC(L*0.78,0.06,0.08,cx,cy+0.01,d*0.6-d*0.275,M.walnut,0,0,-p); boxC(L*0.78,0.06,0.08,cx,cy+0.01,d*0.6+d*0.275,M.walnut,0,0,-p); for(let i=1;i<6;i++) boxC(L*0.78,0.05,0.04,cx,cy+0.01,d*0.6-d*0.275+i*d*0.55/6,M.walnut,0,0,-p); };
};
INT.undertaker=(b,S,w,d,h)=>{
  push(w/2-0.45,7,-PI/2); box(5,0.88,0.75,0,0,0,M.oak); box(5.1,0.06,0.8,0,0.88,0,M.oak); for(let i=0;i<4;i++) box(1.0,0.03,0.25,-1.6+i*1.1,0.94,0.1,M.pine); box(0.4,0.15,0.15,1.8,0.94,0.2,M.iron); for(let i=0;i<4;i++) box(0.05,0.3,0.03,-1.5+i*0.4,1.5,-0.35,M.iron); pop(); col(w/2-0.85,4.5,w/2-0.05,9.5);
  push(0,8.5); for(const z of [-0.6,0.6]){ box(0.7,0.65,0.08,0,0,z,M.weather2); } coffin(0,0.65,0,0,false,M.pine); pop(); col(-0.4,7.3,0.4,9.7);
  for(let i=0;i<3;i++){ push(-w/2+0.2,4.6+i*1.0,PI/2); coffin(0,0,0,0,true,i===1?M.walnut:M.pine,i===2?1.2:1.95,i===2?0.45:0.62); pop(); } col(-w/2,4.1,-w/2+0.7,7.2);
  push(2.6,1.7,0.4); chair(M.walnut); for(const s of [-1,1]) torusAt(0.45,0.02,s*0.19,0.12,0,M.walnut,0,PI/2); pop();
  push(3.7,0.6,PI); box(1.1,1.1,0.5,0,0,0,M.walnut); for(let i=0;i<3;i++){ box(0.95,0.28,0.02,0,0.12+i*0.32,0.26,M.mahog); box(0.08,0.03,0.03,0,0.26+i*0.32,0.28,M.brass);} box(0.9,0.7,0.03,0,1.1,-0.2,M.mirror); pop(); col(3.1,0.3,4.3,0.9);
  push(1.4,2.8); table(0.8,0.6,M.walnut); pop();
  for(let i=0;i<10;i++) box(3.2,0.04,0.22,-2.6,i*0.045,d-1.0+(i%2)*0.25,M.pine); col(-4.3,d-1.3,-0.9,d-0.5);
  for(let i=0;i<3;i++){ push(w/2-0.25,5.5+i*1.0,-PI/2,1.9); chair(M.oak); pop(); }
  stove(-3.8,10.0,h); lamp(0,4,h-0.3); lamp(0,9,h-0.3);
  Object.assign(S,{ bench:[w/2-1.4,7,PI/2,'in'], coffin:[0.9,8.5,-PI/2,'in'], cust:[-3.4,5.6,-PI/2,'in'], cust2:[1.4,3.6,PI,'in'], back:[2,d-0.8,0,'hide'] });
  b.outdoor=()=>{ push(-8.2,4,PI/2,-0.3); box(1.3,1.4,2.6,0,0.7,0,M.black); box(1.4,0.08,2.8,0,2.1,0,M.black); for(const s of [-1,1]){ box(0.02,0.9,1.8,s*0.66,1.0,0,M.glass); } for(const [x,z] of [[-0.65,1.3],[0.65,1.3],[-0.65,-1.3],[0.65,-1.3]]){ box(0.06,0.5,0.06,x,2.15,z,M.black); sph(0.1,x,2.75,z,M.black,6,1,1.6,1); } for(const [wx,wz,r] of [[-0.78,0.95,0.45],[0.78,0.95,0.45],[-0.78,-0.95,0.55],[0.78,-0.95,0.55]]) wheel(wx,r,wz,r,PI/2,0,M.black); box(1.2,0.1,0.4,0,1.6,1.6,M.black); box(0.08,0.08,2.2,0,0.45,2.5,M.black); pop(); col(-9.6,3.3,-6.8,4.7); };
};

/* ---- Dr. Whitcomb's office: waiting room, examining room, dispensary and back room ---- */
INT.doctor=(b,S,w,d,h)=>{
  // waiting room and office
  push(-w/2+0.45,2.6,PI/2); bench(2.6,M.walnut,true); pop(); seat(-1.2,0.9,0,M.walnut); seat(-0.2,0.9,0,M.walnut);
  push(2.6,3.4,PI); desk(1.4,0.75); pop(); seat(2.6,4.2,PI,M.walnut); seat(2.6,2.55,0,M.oak); box(0.3,0.04,0.22,2.3,0.78,3.3,M.leather); box(0.22,0.02,0.3,2.9,0.78,3.4,M.paper);
  push(w/2-0.3,1.6,-PI/2); box(1.8,2.2,0.4,0,0,0,M.walnut); for(let r=0;r<5;r++) for(let i=0;i<11;i++) box(0.06,0.3,0.25,-0.75+i*0.15,0.12+r*0.42,0,pick([M.leather,M.trimR,M.trimG,M.dark])); pop(); col(w/2-0.55,0.65,w/2,2.55);
  picture(w/2-0.12,2.0,3.7,-PI/2,0.5,0.4); picture(w/2-0.12,2.0,4.4,-PI/2,0.5,0.4); clock(-w/2+0.12,2.2,4.3,PI/2); stove(0.8,4.3,h); spittoon(-3.6,4.2);
  push(-w/2+0.5,4.5); cyl(0.03,1.8,0,0,0,M.walnut,6); for(let i=0;i<4;i++) boxC(0.02,0.02,0.22,Math.cos(i*PI/2)*0.08,1.7,Math.sin(i*PI/2)*0.08,M.walnut,0,i*PI/2,0.6); pop();
  wall('x',-w/2+0.15,w/2-0.15,5.0,0.12,0,h,[{a0:-2.9,a1:-1.9,y0:0,y1:2.3,door:true}],M.plaster);
  // examining room
  push(0.5,7.3); box(0.75,0.72,1.9,0,0,0,M.walnut); box(0.72,0.12,1.85,0,0.72,0,M.leather); box(0.6,0.1,0.35,0,0.84,-0.7,M.cream); pop(); col(0.1,6.33,0.9,8.27);
  push(w/2-0.3,7.3,-PI/2); box(1.4,1.9,0.4,0,0,0,M.walnut); box(1.3,1.2,0.02,0,0.6,0.21,M.glass); for(let i=0;i<8;i++) box(0.12,0.02,0.05,-0.5+i*0.14,1.1,0.05,M.ironL||M.iron); goodsOn(1.2,0.7,0.3,'bottles'); pop(); col(w/2-0.55,6.55,w/2,8.05);
  push(-w/2+0.5,8.6,PI/2); box(0.6,0.8,0.42,0,0,0,M.walnut); box(0.64,0.03,0.46,0,0.8,0,M.cream); cyl(0.17,0.08,0,0.83,0,M.cream,14,0.2); cyl(0.07,0.24,0.2,0.83,0.05,M.cream,10,0.05); pop();
  push(2.2,6.0); table(0.5,0.4,M.walnut); box(0.36,0.02,0.26,0,0.76,0,M.tin); for(let i=0;i<5;i++) box(0.12,0.01,0.012,-0.1,0.78,-0.08+i*0.04,M.ironL||M.iron); pop();
  push(-2.8,8.9); box(0.5,0.06,0.4,0,0,0,M.iron); cyl(0.025,1.2,0,0,-0.15,M.iron,6); box(0.6,0.04,0.05,0,1.2,-0.15,M.brass); pop();
  texPanel(signTex('THE HUMAN FRAME','Anatomical Plate No. 3',256,360,'#ece4cc','#3a2a1a'),0.55,0.78,-w/2+0.12,1.9,6.6,PI/2);
  wall('x',-w/2+0.15,w/2-0.15,9.6,0.12,0,h,[{a0:1.5,a1:2.5,y0:0,y1:2.3,door:true}],M.plaster);
  // dispensary and back room: shelves of physic, a mixing counter, a recovery cot
  push(-w/2+0.35,11.7,PI/2); shelves(3.4,2.6,0.4,M.dark,'bottles',5); pop(); col(-w/2+0.15,10.0,-w/2+0.6,13.4);
  push(-2.2,11.6,PI/2); counter(2.0,0.6,0.95,M.walnut,M.oak); pop(); cyl(0.08,0.12,-2.2,0.95,11.2,M.stone||M.cream,10,0.1); cylC(0.02,0.18,-2.15,1.08,11.2,M.stone||M.cream,0.4,0,0,6); box(0.25,0.02,0.18,-2.2,0.95,12.0,M.brass);
  push(3.1,12.3); box(0.8,0.38,1.9,0,0,0,M.dark,PI/2); box(1.85,0.12,0.75,0,0.38,0,M.canvasD); box(0.5,0.1,0.35,-0.65,0.5,0,M.cream); pop(); col(2.15,11.9,4.05,12.7);
  cyl(0.38,0.32,0.9,0,13.3,M.tin,14,0.42); stove(0.4,10.6,h);
  lamp(0,2.6,h-0.3); lamp(0.3,7.3,h-0.3); lamp(0,11.8,h-0.3);
  const W1=[[-2.4,4.4],[-2.4,5.6]], W2=[...W1,[-2.4,9.0],[2.0,9.0],[2.0,10.2]];
  Object.assign(S,{ docdesk:[2.6,4.2,PI,'in',{seat:1}], visitor:[2.6,2.55,0,'in',{seat:1}], wait1:[-w/2+0.75,2.0,PI/2,'in',{seat:1}], wait2:[-w/2+0.75,3.0,PI/2,'in',{seat:1}], wait3:[-1.2,0.9,0,'in',{seat:1}],
    exam:[1.3,7.6,-PI/2,'in',{via:W1}], patient:[0.5,6.5,PI,'in',{lie:1,sh:0.84,via:W1}], dispense:[-1.55,11.6,-PI/2,'in',{via:W2}], cot:[2.3,12.3,-PI/2,'in',{lie:1,sh:0.5,via:W2}], back:[0,d-0.8,0,'hide',{via:W2}] });
};
