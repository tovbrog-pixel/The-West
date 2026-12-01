/* =================== HAYS VARIETIES: a two-storey variety theatre, painted and gilded like a stage set =================== */
function chandelier(x,z,y,r=0.9){ push(x,z,0,y); cyl(0.012,1.0,0,0,0,M.brass,4); torusAt(r,0.035,0,-0.05,0,M.brass,PI/2,0); torusAt(r*0.55,0.03,0,0.15,0,M.brass,PI/2,0); for(let i=0;i<10;i++){ const a=i/10*PI*2; cyl(0.02,0.12,Math.cos(a)*r,-0.05,Math.sin(a)*r,M.brass,6); sph(0.07,Math.cos(a)*r,0.14,Math.sin(a)*r,M.lampGlass,8,1,1.3,1); } for(let i=0;i<6;i++){ const a=i/6*PI*2+0.3; sph(0.035,Math.cos(a)*r*0.8,-0.2,Math.sin(a)*r*0.8,M.glass,6,1,2.2,1); } sph(0.12,0,-0.25,0,M.brass,10,1,1.4,1); pop(); LAMPS.push(W(x,z,y-0.1)); }
function bunting(axis,a0,a1,c,y,sag=0.35){ const L=a1-a0, n=Math.max(2,Math.round(L/2.2)), cols=[M.trimR,M.white,M.trimB]; for(let k=0;k<n;k++){ const s0=a0+L*k/n, s1=a0+L*(k+1)/n; for(let j=0;j<10;j++){ const t0=j/10, t1=(j+1)/10, m=(s0+s1)/2+(t0+t1)/2*0; const p=(t0+t1)/2, u=s0+(s1-s0)*p, dy=-sag*4*p*(1-p); for(let b=0;b<3;b++){ const hh=0.09, yy=y+dy-b*hh; if(axis==='x') box((s1-s0)/10+0.01,hh,0.02,u,yy,c,cols[b]); else box(0.02,hh,(s1-s0)/10+0.01,c,yy,u,cols[b]); } } if(axis==='x') sph(0.07,s1,y-0.05,c,M.trimY,6); else sph(0.07,c,y-0.05,s1,M.trimY,6); } }
function fringe(axis,a0,a1,c,y){ if(axis==='x'){ box(a1-a0,0.05,0.03,(a0+a1)/2,y,c,M.trimY); for(let a=a0;a<a1;a+=0.09) box(0.02,0.12,0.02,a,y-0.12,c,M.trimY); } else { box(0.03,0.05,a1-a0,c,y,(a0+a1)/2,M.trimY); for(let a=a0;a<a1;a+=0.09) box(0.02,0.12,0.02,c,y-0.12,a,M.trimY); } }
function playbill(title,lines,bg='#f0e2b8'){ return ctex(256,384,(g,w,h)=>{ g.fillStyle=bg; g.fillRect(0,0,w,h); g.strokeStyle='#8a1a1a'; g.lineWidth=6; g.strokeRect(8,8,w-16,h-16); g.fillStyle='#8a1a1a'; g.textAlign='center'; let fs=40; g.font=`${fs}px Rye, Georgia`; while(g.measureText(title).width>w-30&&fs>14){ fs-=2; g.font=`${fs}px Rye, Georgia`; } g.fillText(title,w/2,62); g.fillStyle='#1a2a5a'; g.font='22px "IM Fell English", Georgia'; lines.forEach((l,i)=>{ g.font=(i===0?'bold 26px':'20px')+' Georgia'; g.fillStyle=i%2?'#1a2a5a':'#2a1a10'; g.fillText(l,w/2,112+i*36); }); g.fillStyle='#c09020'; g.fillRect(30,h-60,w-60,4); g.fillStyle='#2a1a10'; g.font='18px Georgia'; g.fillText('ADMISSION 25 CENTS',w/2,h-30); }); }
function canyonBackdrop(){ return ctex(1024,384,(g,w,h)=>{ const s=g.createLinearGradient(0,0,0,h); s.addColorStop(0,'#3a2a7a'); s.addColorStop(0.35,'#d8582a'); s.addColorStop(0.6,'#f4b040'); s.addColorStop(1,'#e8c070'); g.fillStyle=s; g.fillRect(0,0,w,h); g.fillStyle='#ffe090'; g.beginPath(); g.arc(w*0.55,h*0.62,60,0,7); g.fill();
  const mesa=(c,pts)=>{ g.fillStyle=c; g.beginPath(); g.moveTo(0,h); pts.forEach(p=>g.lineTo(p[0]*w,p[1]*h)); g.lineTo(w,h); g.fill(); }; mesa('#8a3a3a',[[0,0.5],[0.12,0.5],[0.15,0.62],[0.3,0.62],[0.33,0.42],[0.45,0.42],[0.48,0.7],[0.7,0.7],[0.72,0.38],[0.86,0.38],[0.9,0.6],[1,0.6]]); mesa('#5a2a3a',[[0,0.8],[0.2,0.76],[0.4,0.84],[0.6,0.78],[0.8,0.86],[1,0.8]]);
  g.fillStyle='#2a3a1a'; for(let i=0;i<9;i++){ const x=40+i*115; g.fillRect(x,h*0.78,10,h*0.2); g.fillRect(x-14,h*0.84,8,14); g.fillRect(x+16,h*0.82,8,16); } }); }
function flatTex(kind){ return ctex(256,512,(g,w,h)=>{ if(kind==='tree'){ g.fillStyle='#6a9a4a'; g.fillRect(0,0,w,h); g.fillStyle='#3a6a2a'; for(let i=0;i<40;i++){ g.beginPath(); g.arc(Math.random()*w,Math.random()*h*0.7,20+Math.random()*30,0,7); g.fill(); } g.fillStyle='#5a3a1a'; g.fillRect(w*0.42,h*0.6,w*0.16,h*0.4); } else { g.fillStyle='#b84a5a'; g.fillRect(0,0,w,h); g.fillStyle='#e8c070'; for(let y=20;y<h;y+=60) for(let x=20;x<w;x+=60){ g.beginPath(); g.arc(x,y,8,0,7); g.fill(); } g.fillStyle='#5a2a1a'; g.fillRect(0,h*0.78,w,h*0.22); g.fillStyle='#f0e0c0'; g.fillRect(w*0.3,h*0.25,w*0.4,h*0.3); } g.strokeStyle='#d8c8a8'; g.lineWidth=10; g.strokeRect(0,0,w,h); }); }

INT.h_varieties=(b,S,w,d,h)=>{ const E=w/2, U=3.6, SL=0.9, Z0=14.6, PZ=16.4, BZ=21.6, RZ=22.8, UL=SL+3.0; const GROUND=[-1,F+3.3];
  COLY=GROUND;
  // ---------- stage, apron, wings and backstage all stand 0.9 m above the hall ----------
  box(w-0.3,SL,d-0.15-Z0,0,0,(Z0+d-0.15)/2,M.floorDk); floorRect(-E+0.15,Z0,E-0.15,d-0.15,F+SL); col(-E,Z0-0.02,-7.4,Z0+0.02); col(-6.2,Z0-0.02,6.2,Z0+0.02); col(7.4,Z0-0.02,E,Z0+0.02);
  for(const sx of [-1,1]){ box(1.2,0.3,0.4,sx*6.8,0,Z0-0.6,M.floorDk); floorRect(sx*6.8-0.6,Z0-0.8,sx*6.8+0.6,Z0-0.4,F+0.3); box(1.2,0.6,0.4,sx*6.8,0,Z0-0.2,M.floorDk); floorRect(sx*6.8-0.6,Z0-0.4,sx*6.8+0.6,Z0,F+0.6); for(const zz of [Z0-0.8,Z0]) box(0.06,1.0,0.06,sx*7.45,0.3,zz,M.brass); }
  box(w-0.3,0.12,0.06,0,SL-0.12,Z0+0.03,M.trimY); for(let x=-6;x<=6.01;x+=0.75){ box(0.2,0.12,0.12,x,SL,Z0+0.12,M.tin); sph(0.05,x,SL+0.1,Z0+0.2,M.lampGlass,6); } LAMPS.push(W(0,Z0+0.3,SL+0.3));
  // proscenium: gilt frame, velvet drapes with gold fringe, painted header, crossed flags
  wall('x',-E+0.15,E-0.15,PZ,0.25,0,h,[{a0:-6.8,a1:-5.8,y0:0,y1:SL+2.3,door:true},{a0:-5.4,a1:5.4,y0:0,y1:SL+5.0,door:true},{a0:5.8,a1:6.8,y0:0,y1:SL+2.3,door:true}],M.wpRed);
  for(const sx of [-1,1]){ boxC(0.35,5.0,0.35,sx*5.55,SL+2.5,PZ-0.15,M.trimY); for(let k=0;k<5;k++) boxC(0.42,0.08,0.42,sx*5.55,SL+0.6+k*1.1,PZ-0.15,M.brass); boxC(1.1,4.8,0.12,sx*4.9,SL+2.45,PZ+0.1,M.velvet||M.trimR); for(let k=0;k<4;k++) boxC(0.08,4.8,0.14,sx*(4.45+k*0.3),SL+2.45,PZ+0.12,M.velvet||M.trimR); boxC(0.25,0.15,0.3,sx*4.5,SL+1.6,PZ+0.15,M.trimY); }
  boxC(11.2,0.25,0.35,0,SL+5.05,PZ-0.15,M.trimY); boxC(11.0,0.9,0.15,0,SL+4.55,PZ+0.08,M.velvet||M.trimR); fringe('x',-5.5,5.5,PZ-0.02,SL+4.1); for(let k=0;k<5;k++){ const x=-4.4+k*2.2; boxC(1.6,0.06,0.16,x,SL+4.05-0.25,PZ-0.02,M.velvet||M.trimR,0,0,0); }
  signIn('HAYS VARIETIES','Theatre Comique · 1870',3.2,0.7,0,SL+5.7,PZ-0.36,PI,'#7a1420','#f0d070');
  for(const sx of [-1,1]){ push(sx*2.6,PZ-0.37,PI,SL+5.9); texPanel(flagTex(),1.1,0.62,0,0,0,sx*0.35); pop(); boxC(0.03,1.3,0.03,sx*2.15,SL+5.8,PZ-0.4,M.walnut,0,0,sx*0.6); }
  // the stage: painted canyon backdrop, chairs for a parlor scene, a lamp post prop
  texPanel(canyonBackdrop(),10.6,3.6,0,SL+1.8,BZ-0.1,PI); box(10.8,0.08,0.08,0,SL+3.7,BZ-0.12,M.walnut);
  push(0,0,0,SL); seat(-3.2,19.8,PI-0.4,M.trimR); push(3.4,20.0); box(0.08,2.2,0.08,0,0,0,M.iron); lantern(0,2.2,0); pop(); pop();
  S.stage=[0,18.6,PI,'in']; S.stageL=[-2.2,19.0,PI,'in']; S.stageR=[2.2,19.0,PI,'in']; S.foot=[2.0,15.1,0,'in'];
  // west wing: fly lines, the pin rail, painted flats, the prompt desk
  push(-E+0.2,19.6,PI/2,0); box(2.6,0.14,0.18,0,SL+1.1,0,M.oak); for(let i=0;i<12;i++){ cyl(0.025,0.16,-1.2+i*0.22,SL+1.24,0.0,M.oak,6); cylC(0.012,h-SL-1.3,-1.2+i*0.22,(h+SL+1.3)/2,0.05,M.canvasD,0,0,0,4); } for(let i=0;i<5;i++) sph(0.16,-1.0+i*0.5,SL+0.55+i*0.08,0.15,M.canvasD,8,1,1.4,1); pop(); col(-E,18.2,-E+0.45,21.0);
  for(let i=0;i<3;i++){ push(-E+0.35+i*0.08,20.6+i*0.12,PI/2+0.02,SL); texPanel(flatTex(i%2?'tree':'parlor'),1.4,2.8,0,1.4,0,0); pop(); } col(-E,19.8,-E+0.65,21.5);
  push(-E+0.55,17.4,PI/2,SL); box(0.7,1.1,0.5,0,0,0,M.walnut); boxC(0.75,0.04,0.55,0,1.15,0.05,M.walnut,-0.3,0,0); box(0.3,0.01,0.22,0,1.18,0.05,M.paper); pop(); col(-E,17.0,-E+0.85,17.8);
  S.prompt=[-6.5,17.4,-PI/2,'in']; S.flyrail=[-6.6,19.5,-PI/2,'in']; S.paint=[-6.2,20.9,-PI/2,'in']; push(-6.2,21.2,0,SL); cyl(0.1,0.18,0,0,0,M.tin,8); box(0.02,0.3,0.02,0.05,0.1,0,M.walnut); pop();
  // east wing: curtain winch, the stair up to the office, the empty piano crate
  push(5.65,17.6,0,SL); box(0.4,1.0,0.4,0,0,0,M.iron); cylC(0.12,0.5,0,0.8,0,M.walnut,0,0,PI/2,8); cylC(0.02,0.4,0.3,0.6,0.15,M.iron,0,0,0,6); pop(); col(5.45,17.4,5.85,17.8); S.wingE=[6.25,17.6,PI/2+PI,'in'];
  for(let i=0;i<10;i++){ const y=SL+0.3*(i+1), z0=17.0+i*0.42; box(1.0,0.3*(i+1),0.42,7.35,SL,z0+0.21,M.floorDk); FLOORUP=true; floorRect(6.85,z0,7.85,z0+0.42,F+y); FLOORUP=false; }
  { const keep=COLY; COLY=[F+SL+0.3,F+UL-0.1]; col(6.78,17.3,6.86,21.2); COLY=keep; } boxC(0.06,0.06,5.0,6.82,SL+2.2,19.1,M.walnut,0.62,0,0);
  push(4.5,20.9,0.2,SL); box(1.2,1.0,0.6,0,0,0,M.pine); signIn('THIS SIDE UP','Piano · Kranz · St. Louis',0.9,0.3,0,0.6,-0.31,PI,'#d8b98c','#2a1a10'); pop(); col(3.9,20.5,5.1,21.3);
  // backstage: crossover behind the backdrop, the star's room, the green room, the chorus room
  upWall('x',-E+0.15,E-0.15,RZ,SL,UL-0.15,[-4.6,0,4.6],M.wpRed,M.trimY); upWall('z',RZ,d-0.15,-2.6,SL,UL-0.15,[],M.wpRed,M.trimY); upWall('z',RZ,d-0.15,2.6,SL,UL-0.15,[],M.wpRed,M.trimY); COLY=GROUND;
  signIn('MISS RANSOM','',0.8,0.22,-4.6,SL+2.45,RZ-0.07,PI,'#f0d070','#6a1a1a'); signIn('LADIES OF THE CHORUS','',1.1,0.22,4.6,SL+2.45,RZ-0.07,PI,'#f0d070','#6a1a1a'); signIn('GREEN ROOM','Quiet!',0.7,0.28,0,SL+2.45,RZ-0.07,PI);
  push(0,0,0,SL); const st=cotAt(-5.2,24.9,PI/2,lam(0xb83a5a)); pop();
  push(-3.0,23.9,-PI/2,SL); box(1.0,0.75,0.5,0,0,0,M.walnut); box(0.9,0.9,0.03,0,1.15,-0.22,M.mirror); for(let i=0;i<5;i++) sph(0.04,-0.4+i*0.2,2.05,-0.2,M.lampGlass,6); for(let i=0;i<4;i++) cyl(0.03,0.09,-0.3+i*0.2,0.75,0.05,pick(BOTTLES),6); cyl(0.08,0.25,0.35,0.75,0.05,M.glass,8); sph(0.12,0.35,1.05,0.05,lam(0xd83a4a),8); pop(); col(-3.25,23.4,-2.65,24.4);
  push(-7.3,23.3,PI/2,SL); for(let i=0;i<4;i++) boxC(0.4,1.2,0.06,-0.5+i*0.35,1.4,0,pick([lam(0xd83a6a),lam(0x3a7ad8),lam(0xf0c040),lam(0x2aa86a)])); box(1.4,0.04,0.04,0,2.0,0,M.brass); pop(); push(-6.6,23.3,0.3,SL); box(0.04,1.6,1.2,0,0,0,lam(0xe8c8a0)); pop(); picture(-E+0.12,SL+1.9,24.8,PI/2,0.5,0.6);
  S.star=[st[0],st[1],st[2],'in',{lie:1,sh:0.46}]; S.starmirror=[-3.75,23.9,PI/2,'in'];
  push(0,0,0,SL); const c1=cotAt(4.0,25.1,-PI/2,lam(0xe86a8a)), c2=cotAt(6.6,25.1,-PI/2,lam(0x6a8ae8)); pop();
  for(const x of [3.3,6.7]){ push(x,RZ+0.3,PI,SL); box(1.2,0.75,0.45,0,0,0,M.walnut); box(1.0,0.8,0.03,0,1.0,0.2,M.mirror); for(let i=0;i<3;i++) sph(0.035,-0.3+i*0.3,1.9,0.2,M.lampGlass,6); pop(); col(x-0.6,RZ+0.05,x+0.6,RZ+0.55); }
  for(let i=0;i<6;i++) boxC(0.3,1.0,0.05,E-0.2,SL+1.3,23.4+i*0.3,pick([lam(0xf04a7a),lam(0x4ad0d0),lam(0xf0d040),lam(0xa04ae0)]),0,PI/2,0);
  S.chorus1=[c1[0],c1[1],c1[2],'in',{lie:1,sh:0.46}]; S.chorus2=[c2[0],c2[1],c2[2],'in',{lie:1,sh:0.46}]; S.chmirror1=[3.3,23.75,PI,'in']; S.chmirror2=[6.7,23.75,PI,'in'];
  push(0,25.45,PI,SL); box(2.0,0.42,0.75,0,0,0,lam(0x2a6a4a)); box(2.0,0.6,0.15,0,0.42,0.3,lam(0x2a6a4a)); for(const sx of [-1,1]) box(0.15,0.3,0.75,sx*1.0,0.42,0,M.walnut); pop(); col(-1.05,25.0,1.05,d);
  push(-1.6,24.0,0,SL); table(0.8,0.8,M.walnut,M.felt); for(let i=0;i<5;i++) box(0.06,0.005,0.09,-0.2+i*0.1,0.76,0,M.paper); cyl(0.03,0.2,0.25,0.75,0.2,BOTTLES[1],6); pop(); col(-2.0,23.6,-1.2,24.4); picture(2.45,SL+1.9,24.0,-PI/2,0.6,0.45); clock(-2.47,SL+1.9,24.6,PI/2);
  S.green1=[-0.5,25.2,PI,'in',{seat:1}]; S.green2=[0.5,25.2,PI,'in',{seat:1}]; push(0,0,0,SL); for(const [x,z] of [[0,23.6],[-4.6,24.0],[5.2,24.0]]) lamp(x,z,UL-0.6); pop();
  // ---------- upstairs over backstage: Pettit's office and the wardrobe ----------
  upFloor(-E+0.15,BZ,E-0.15,d-0.15,UL,M.floor); upFloor(6.85,21.2,7.85,BZ,UL,M.floor);
  upWall('x',-E+0.15,E-0.15,BZ,UL,UL+2.9,[7.35],M.wpGreen,M.trim); upWall('z',BZ,d-0.15,-1.5,UL,UL+2.9,[23.7],M.wpGreen,M.trim); COLY=[F+UL-0.3,F+UL+2.5];
  push(0,0,0,UL); push(-E+0.55,23.0,PI/2); desk(1.3,0.7); pop(); seat(-6.7,23.0,-PI/2,M.walnut); const oc=cotAt(-4.0,25.2,PI/2,lam(0x6a4a2a));
  push(-7.3,25.3,PI/2); box(0.8,0.9,0.6,0,0,0,M.iron); cylC(0.07,0.03,0,0.55,0.31,M.brass,PI/2,0,0,10); pop(); col(-7.6,24.9,-7.0,25.7);
  texPanel(playbill('MISS BELLE RANSOM',['The Nightingale','of the Prairie','in Song & Story']),0.55,0.82,-2.5,1.6,BZ+0.07,0); texPanel(playbill('GRAND OLIO',['Clog Dancing','Comic Songs','Tableaux Vivants'],'#e8d0f0'),0.55,0.82,-3.4,1.6,BZ+0.07,0); texPanel(playbill('PROF. KRANZ',['at the Pianoforte','Late of Vienna'],'#d0e8f0'),0.55,0.82,-4.3,1.6,BZ+0.07,0);
  for(let i=0;i<5;i++){ const x=0.4+i*1.5; box(0.04,1.8,0.04,x-0.6,0,24.4,M.brass); box(0.04,1.8,0.04,x+0.6,0,24.4,M.brass); box(1.25,0.04,0.04,x,1.75,24.4,M.brass); for(let k=0;k<4;k++) boxC(0.28,1.1,0.08,x-0.45+k*0.3,1.15,24.4,pick([lam(0xd83a4a),lam(0x3a6ad8),lam(0xf0b830),lam(0x3ab86a),lam(0xc84ad8),M.white]),0,0.25,0); } col(-0.3,24.3,7.4,24.5);
  dressForm(0.4,22.4); dressForm(1.4,22.3); push(4.4,25.3); box(1.0,0.45,0.55,0,0,0,M.leather); box(1.0,0.45,0.55,0,0.45,0,lam(0x6a3a2a)); pop(); push(6.4,25.3); box(0.9,0.5,0.5,0,0,0,M.leatherD); pop(); push(3.0,22.5); table(1.2,0.6,M.walnut); box(0.4,0.12,0.25,0.2,0.75,0,M.iron); pop(); col(2.4,22.2,3.6,22.8);
  lamp(-4.5,23.6,2.6); lamp(3.0,23.5,2.6); pop(); COLY=GROUND;
  const UPV=[[1.2,12.6],[3.6,13.0],[6.8,13.4],[6.8,15.4],[6.3,15.9],[6.3,16.85],[7.35,16.75],[7.35,21.0],[7.35,21.9],[4.5,23.6]];
  S.wardrobe=[2.4,23.4,0,'in',{lvl:UL,via:UPV}]; S.office=[-6.7,23.0,-PI/2,'in',{seat:1,lvl:UL,via:[...UPV,[0,23.7],[-2.2,23.7]]}]; S.officecot=[oc[0],oc[1],oc[2],'in',{lie:1,sh:0.46,lvl:UL,via:[...UPV,[0,23.7],[-2.2,23.7]]}];
  // ---------- the hall: tables, a dance floor, benches, the bar under the east balcony, the orchestra ----------
  const SV=[[1.2,12.6],[3.6,13.0],[6.8,13.4],[6.8,15.2]], WINGE=[...SV,[6.3,15.9],[6.3,16.85]], WINGW=[...SV,[4.5,15.6],[-4.6,15.6],[-6.3,15.9],[-6.3,16.85]];
  for(const k of ['stage','stageL','stageR','foot']) S[k][4]={via:[...SV,[4.6,16.0]]}; for(const k of ['prompt','flyrail','paint']) S[k][4]={via:WINGW}; S.wingE[4]={via:WINGE};
  const BACK=[...WINGE,[6.3,22.2]]; S.star[4].via=[...BACK,[-4.6,22.2],[-4.6,23.4]]; S.starmirror[4]={via:[...BACK,[-4.6,22.2],[-4.6,23.4]]}; for(const k of ['chorus1','chorus2']) S[k][4].via=[...BACK,[4.6,22.2],[4.6,23.4]];
  S.chmirror1[4]={via:[...BACK,[4.6,22.2],[4.6,23.4],[3.3,23.6]]}; S.chmirror2[4]={via:[...BACK,[4.6,22.2],[4.6,23.4],[6.0,23.8]]}; S.chorus1[4].via.push([3.0,24.2]); S.chorus2[4].via.push([5.6,24.2]);
  S.green1[4].via=[...BACK,[0,22.2],[0,23.4],[0.0,24.6]]; S.green2[4].via=S.green1[4].via;
  push(-3.6,14.3,PI); box(1.5,1.35,0.6,0,0,0,M.walnut); box(1.4,0.05,0.25,0,0.75,0.4,M.white); for(let i=0;i<14;i++) box(0.02,0.03,0.12,-0.65+i*0.1,0.81,0.38,M.black); box(1.55,0.06,0.65,0,1.35,0,M.walnut); for(let i=0;i<2;i++) cyl(0.04,0.12,-0.5+i,1.4,0,M.brass,8); sph(0.1,0.4,1.5,0,lam(0xe83a5a),8); pop(); col(-4.35,13.95,-2.85,14.65);
  push(-3.6,13.4,0); box(0.5,0.45,0.35,0,0,0,M.walnut); pop(); S.piano=[-3.6,13.4,0,'in',{seat:1}];
  seat(-1.9,13.5,0.3,M.walnut); seat(-1.1,13.5,-0.2,M.walnut); S.fiddle=[-1.9,13.5,0.3,'in',{seat:1}]; S.fiddle2=[-1.1,13.5,-0.2,'in',{seat:1}]; box(0.04,1.1,0.04,-1.5,0,14.1,M.iron); boxC(0.35,0.25,0.02,-1.5,1.1,14.08,M.paper,-0.4,0,0);
  tableSet(S,'tA',-3.2,6.2,M.cream,3); tableSet(S,'tB',3.2,6.2,M.cream,3); tableSet(S,'tC',-3.0,11.0,M.cream,3); tableSet(S,'tD',3.0,11.0,M.cream,3); S.tC1[4].via=[[-1.4,12.3]]; S.tD1[4].via=[[1.4,12.3]];
  S.dance1=[-0.4,9.0,PI/2,'in']; S.dance3=[0.4,9.0,-PI/2,'in']; S.dance2=[0.6,10.2,PI,'in']; S.dance4=[0.6,9.6,0,'in']; S.sweep=[0,8,0,'in'];
  push(-E+0.45,11.4,PI/2); bench(2.4,M.walnut,true); pop(); [10.6,11.4,12.2].forEach((z,i)=>S['bench'+(i+1)]=[-E+0.55,z,PI/2,'in',{seat:1}]);
  push(-5.0,2.6,0); bench(2.4,M.walnut,true); pop(); [-5.6,-4.4].forEach((x,i)=>S['bench'+(i+4)]=[x,2.65,0,'in',{seat:1,via:[[x,3.4]]}]);
  push(5.4,9.0,PI/2); counter(6.0,0.7,1.15,M.walnut,M.oak); pop(); cylC(0.03,6.0,4.95,0.18,9.0,M.brass,PI/2,0,0,8); push(E-0.3,9.0,-PI/2); box(5.6,1.0,0.45,0,0,0,M.walnut); box(5.0,1.2,0.03,0,1.15,-0.2,M.mirror); boxC(5.4,0.12,0.08,0,2.38,-0.2,M.trimY); for(const x of [-2.6,2.6]) boxC(0.12,1.3,0.08,x,1.8,-0.2,M.trimY); goodsOn(5.2,1.0,0.35,'bottles'); pop(); col(E-0.55,6.2,E,11.8);
  for(let i=0;i<6;i++) cyl(0.035,0.11,5.4,1.15,6.6+i*0.9,M.glass,8); const BRV=[[1.2,12.4],[3.8,12.8],[6.6,12.8]]; S.bar=[6.6,7.4,-PI/2,'in',{via:BRV}]; S.bar2=[6.6,10.0,-PI/2,'in',{via:BRV}];
  S.bf1=[1.6,1.6,PI,'in']; S.bf2=[4.4,7.6,PI/2,'in']; S.bf3=[4.4,9.8,PI/2,'in']; S.bf4=[-2.2,3.0,0,'in'];
  // box office in the lobby
  wall('z',0.15,3.2,4.8,0.1,0,3.2,[{a0:1.2,a1:2.2,y0:1.0,y1:1.9}],M.wpRed); wall('x',4.8,E-0.15,3.2,0.1,0,3.2,[{a0:5.9,a1:6.8,y0:0,y1:2.3,door:true}],M.wpRed); box(0.1,0.05,1.0,4.8,1.0,1.7,M.oak); box(0.04,0.6,0.04,4.8,1.3,1.2,M.brass); box(0.04,0.6,0.04,4.8,1.3,2.2,M.brass);
  signIn('TICKETS','25¢ · Boxes 50¢',0.8,0.35,4.74,2.3,1.7,-PI/2,'#7a1420','#f0d070'); push(5.6,1.7,PI/2); box(0.5,0.75,0.9,0,0,0,M.walnut); box(0.3,0.01,0.3,0,0.75,0,M.paper); pop(); seat(6.4,1.7,-PI/2,M.walnut);
  S.ticket=[6.4,1.7,-PI/2,'in',{seat:1,via:[[3.6,4.2],[6.35,4.2],[6.35,2.6]]}]; S.tix=[4.1,1.7,PI/2,'in'];
  // the balcony: front gallery over the lobby, side galleries down both walls, all on gilt posts
  stairRun(-7.25,1.1,8.6,4.7,U,M.floorDk); { const ang=Math.atan2(U,3.9); boxC(0.07,0.07,Math.hypot(3.9,U)+0.3,-6.68,0.95+U/2,6.65,M.trimY,ang,0,0); for(let i=0;i<13;i++) box(0.035,0.95,0.035,-6.68,0.28*(i+1),8.45-i*0.3,M.walnut); cyl(0.07,1.2,-6.68,0,8.65,M.trimY,8); } col(-6.73,4.6,-6.63,8.7);
  upFloor(-E+0.15,0.15,E-0.15,4.7,U,M.floorDk); upFloor(-6.7,4.7,-4.6,14.6,U,M.floorDk); upFloor(-E+0.15,8.6,-6.7,14.6,U,M.floorDk); upFloor(4.6,4.7,E-0.15,14.6,U,M.floorDk);
  rail('x',-4.6,4.6,4.75,U,M.trimY); rail('z',4.75,14.6,-4.6,U,M.trimY); rail('z',4.75,14.6,4.6,U,M.trimY); rail('x',-E+0.15,-4.6,14.6,U,M.trimY); rail('x',4.6,E-0.15,14.6,U,M.trimY); rail('z',4.75,8.6,-6.65,U,M.trimY);
  for(const [a,b2,c,ax] of [[-4.6,4.6,4.8,'x'],[4.8,14.6,-4.65,'z'],[4.8,14.6,4.65,'z']]){ if(ax==='x') box(b2-a,0.5,0.06,(a+b2)/2,U-0.65,c,M.cream); else box(0.06,0.5,b2-a,c,U-0.65,(a+b2)/2,M.cream); bunting(ax,a,b2,ax==='x'?c+0.05:c+(c<0?0.05:-0.05),U-0.15,0.3); }
  for(const sx of [-1,1]) for(const z of [4.8,8.0,11.3,14.5]){ cyl(0.11,U-0.15,sx*4.6,0,z,M.walnut,10); cyl(0.17,0.12,sx*4.6,U-0.27,z,M.trimY,10); cyl(0.17,0.1,sx*4.6,0,z,M.trimY,10); { const keep=COLY; COLY=GROUND; col(sx*4.6-0.13,z-0.13,sx*4.6+0.13,z+0.13); COLY=keep; } }
  const BV=[[-5.6,4.2],[-6.0,9.6],[-7.25,9.2],[-7.25,4.45]];
  push(0,0,0,U); for(let r=0;r<2;r++) for(let i=0;i<9;i++){ const x=-4+i, z=r?2.3:3.6; seat(x,z,0,M.trimR); S['bal'+(r*9+i+1)]=[x,z,0,'in',{seat:1,lvl:U,via:[...BV,r?[-5.6,3.0]:[-6.0,4.3],[x,r?3.0:4.3]]}]; }
  for(const sx of [-1,1]) for(let i=0;i<4;i++){ const z=6.0+i*2.0, x=sx*5.3, ry=faceTo(x,z,0,19); seat(x,z,ry,M.trimR); S[(sx<0?'sbW':'sbE')+(i+1)]=[x,z,ry,'in',{seat:1,lvl:U,via:[...BV,[-6.0,4.3],...(sx<0?[[-6.0,z]]:[[6.2,4.3],[6.2,z]])]}]; }
  pop(); chandelier(0,8.5,h-1.2,1.1); chandelier(0,12.0,h-1.2,0.8); chandelier(0,5.2,h-0.9,0.7);
  // the walls of the hall: playbills, gilt mirrors, flags, bunting along the side walls
  const PB=[['MISS BELLE RANSOM',['The Nightingale','of the Prairie','Every Evening']],['GRAND OLIO',['Clog Dancing','Comic Songs','Living Statuary'],'#e8d0f0'],['THE GREAT VANCE',['Comic Vocalist','Sensation of','the Season'],'#d0f0d8'],['TABLEAUX VIVANTS',['Scenes from the','Bible & Shakespeare','Ladies Invited'],'#f0e0c8']];
  PB.forEach((p,i)=>texPanel(playbill(p[0],p[1],p[2]),0.6,0.9,-E+0.17,1.9,1.2+i*0.75,PI/2)); texPanel(playbill('PROF. KRANZ',['at the Pianoforte','Late of Vienna','Requests Taken'],'#d0e8f0'),0.6,0.9,-1.0,1.9,0.17,0);
  for(const sx of [-1,1]){ bunting('z',5.0,14.4,sx*(E-0.18),U+2.6,0.45); push(sx*(E-0.14),9.6,sx<0?PI/2:-PI/2,U+0.9); boxC(1.4,1.0,0.06,0,0.6,0,M.trimY); box(1.2,0.8,0.02,0,0.2,0.03,M.mirror); pop(); }
  for(const z of [7.0,12.6]) spittoon(-E+1.0,z); spittoon(4.2,8.4); spittoon(4.2,11.2); plantPot(-1.6,1.0); plantPot(2.0,1.0); hideRug(0,1.6,PI/2);
  signIn('NO SPURS','On the Dance Floor',0.9,0.4,-E+0.17,2.3,8.2,PI/2); signIn('DANCE 25¢','Pay at the Bar',0.9,0.4,E-0.17,2.6,13.2,-PI/2);
  COLY=null; S.back=[1.8,24.0,0,'hide',{via:[...BACK,[0,22.2],[0,23.4]]}]; };
