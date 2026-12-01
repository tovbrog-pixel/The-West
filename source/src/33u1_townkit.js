/* =================== Town kit: materials, the sign atlas and frontage building styles shared by every city region ===================
   Local frame for the styles: front at z=0 facing -z, depth toward +z. Signs batch into atlases flushed per region. */
const DVM={};
function dvMats(){ DVM.brick=lam(0xb87058,T.brick); DVM.brickD=lam(0x8a4e3e,T.brick); DVM.brickP=lam(0xd2a084,T.brick); DVM.stone=lam(0xc4b89e,T.stone);
  DVM.win=new THREE.MeshLambertMaterial({color:0x3a4048,emissive:0xffb868,emissiveIntensity:0}); DVM.shop=new THREE.MeshLambertMaterial({color:0x565a56,emissive:0xffc070,emissiveIntensity:0}); DVM.stoneT=lam(0xe8e0cc);
  DVM.adobe=lam(0xc8a47c,T.plaster); DVM.adobeL=lam(0xdcbc94,T.plaster); DVM.log=lam(0x7a5a3a,T.wood); DVM.paint=[M.cream,M.white,M.tan,M.ochre,M.sage,M.blue,M.rose,M.green,M.red,M.olive].filter(Boolean);
  const dt=T.dirt.clone(); dt.repeat.set(4,60); dt.needsUpdate=true; DVM.street=lam(0xc8b48c,dt); const ct=T.dirt.clone(); ct.repeat.set(30,4); ct.needsUpdate=true; DVM.cross=lam(0xc8b48c,ct);
  const st=T.dirt.clone(); st.repeat.set(60,6); st.needsUpdate=true; DVM.sand=lam(0xe0cfa4,st); const lt=T.dirt.clone(); lt.repeat.set(6,10); lt.needsUpdate=true; DVM.lot=lam(0x9a8a66,lt); }
// lamplight in the windows after dark: the shops close by nine, the upper rooms stay lit till late
function dvLights(){ if(!DVM.win) return; const h=curHour(), n=nightF; const shop=(h>=17&&h<21.5)?1:0, up=(h>=17||h<1)?1:(h<5.5?0.15:0); DVM.shop.emissiveIntensity=n*0.85*shop; DVM.win.emissiveIntensity=n*0.55*up; }
// ---------------- the sign atlas: one texture for every small shop sign in the city ----------------
const DVSIGN={cw:512,ch:96,cols:4,rows:42,list:[],meshes:[]};
function dvSign(text,sub,bg,fg,w,h,x,y,z){ DVSIGN.list.push({text,sub,bg,fg,w,h,m:FR.clone().multiply(new THREE.Matrix4().makeRotationY(PI).setPosition(x,y,z))}); }
function dvFlushSigns(){ const L=DVSIGN.list; if(!L.length) return; const per=DVSIGN.cols*DVSIGN.rows; const atlases=Math.ceil(L.length/per);
  for(let a=0;a<atlases;a++){ const part=L.slice(a*per,(a+1)*per); const W2=DVSIGN.cw*DVSIGN.cols, H2=DVSIGN.ch*DVSIGN.rows;
    const tex=ctex(W2,H2,(g)=>{ part.forEach((s,i)=>{ const cx=(i%DVSIGN.cols)*DVSIGN.cw, cy=Math.floor(i/DVSIGN.cols)*DVSIGN.ch; g.fillStyle=s.bg; g.fillRect(cx,cy,DVSIGN.cw,DVSIGN.ch); g.strokeStyle=s.fg; g.lineWidth=3; g.strokeRect(cx+6,cy+6,DVSIGN.cw-12,DVSIGN.ch-12); g.fillStyle=s.fg; g.textAlign='center'; g.textBaseline='middle';
      let fs=s.sub?40:50; g.font=fs+'px Rye, Georgia'; while(g.measureText(s.text).width>DVSIGN.cw-40&&fs>16){ fs-=2; g.font=fs+'px Rye, Georgia'; } g.fillText(s.text,cx+DVSIGN.cw/2,cy+(s.sub?38:DVSIGN.ch/2+2));
      if(s.sub){ let f2=20; g.font='italic '+f2+'px "IM Fell English", Georgia'; while(g.measureText(s.sub).width>DVSIGN.cw-40&&f2>11){ f2--; g.font='italic '+f2+'px "IM Fell English", Georgia'; } g.fillText(s.sub,cx+DVSIGN.cw/2,cy+72); } }); });
    tex.wrapS=tex.wrapT=THREE.ClampToEdgeWrapping; const geos=[];
    part.forEach((s,i)=>{ const g2=new THREE.PlaneGeometry(s.w,s.h); const u0=(i%DVSIGN.cols)/DVSIGN.cols, u1=u0+1/DVSIGN.cols, v1=1-Math.floor(i/DVSIGN.cols)/DVSIGN.rows, v0=v1-1/DVSIGN.rows; const uv=g2.attributes.uv; for(let k=0;k<uv.count;k++){ uv.setXY(k,uv.getX(k)?u1:u0,uv.getY(k)?v1-0.002:v0+0.002); } g2.applyMatrix4(s.m); geos.push(g2); });
    const mesh=new THREE.Mesh(mergeGeometries(geos),new THREE.MeshLambertMaterial({map:tex})); mesh.receiveShadow=true; scene.add(mesh); DVSIGN.meshes.push(mesh); }
  DVSIGN.list=[]; }
// ---------------- names over the doors ----------------
const DVNAMES=['Ashby','Brennan','Carver','Dorsey','Eberle','Fitch','Gaines','Hurd','Ingersoll','Jessup','Kohler','Lantz','Mayhew','Nettleton','Orcutt','Pruett','Quimby','Rourke','Stuckey','Tolliver','Ulrich','Vance','Whitlock','Yeager','Zimmer','Haas','Lindauer','Mendel','Steinberg','Wolcott','Burkhardt','Coffin','Dwyer','Esterly','Fauble','Gerlach','Hendrie','Jacobs','Kellogg','McNasser','Nye','Ottenheimer','Pease','Redfield','Sopris','Tritch','Voorhees','Weil','Archer','Bancroft','Clough','Delaney','Eckles','Frey','Gilman','Hatch'];
const DVTRADES=[['DRY GOODS','Silks, Calicoes & Notions'],['GROCERIES','Wholesale & Retail'],['HARDWARE','Stoves, Tinware & Mining Tools'],['BOOTS & SHOES','Made to Order'],['CLOTHING','Gents\' Furnishing Goods'],['TIN & SHEET IRON WARE',''],['JEWELER & WATCHMAKER','Gold Dust Bought'],['BAKERY','Bread, Pies & Crackers'],['MEAT MARKET','Beef, Mutton & Game'],['CIGARS & TOBACCO','Imported & Domestic'],['BOOKS & STATIONERY','News Depot'],['FURNITURE','Bedsteads & Mattresses'],['CROCKERY & GLASSWARE',''],['WINES & LIQUORS','Wholesale'],['BILLIARD HALL','Four Tables'],['BEER HALL','Lager on Draught'],['RESTAURANT','Meals at All Hours'],['OYSTER SALOON','Fresh Shell Oysters by Express'],['ATTORNEY AT LAW','Up Stairs'],['REAL ESTATE & LOANS','Town Lots'],['ASSAYER','Ores Tested'],['MINING SUPPLIES','Powder, Fuse & Steel'],['FLOUR & FEED','Colorado Flour'],['COMMISSION MERCHANTS','Produce & Wool'],['AUCTION HOUSE','Sales Every Saturday'],['MERCHANT TAILOR','Fine Cloths'],['PAINTS, OILS & GLASS',''],['DENTIST','Teeth Extracted'],['STEAM LAUNDRY',''],['CONFECTIONERY','Ice Cream in Season'],['PIANOS & ORGANS','Sheet Music'],['HARNESS & COLLARS',''],['DRUGS & MEDICINES','Prescriptions'],['HATS & CAPS',''],['SADDLERY HARDWARE',''],['GUNS & AMMUNITION',''],['TRUNKS & VALISES',''],['QUEENSWARE','China & Lamps'],['FANCY GOODS','Toys & Notions'],['BOARDING','By the Day or Week']];
const DVBARBERS=[['ALLISON & DOROTHY','Barbers · G and Blake'],['J. FEY','Barber · 40 Blake'],['M. LOUD','Barber · 29 Blake'],['E. J. SANDERLIN','Barber · Larimer'],['HARDING & GREEN','Barbers · Larimer']];
const DVCOL=[['#f0e6cc','#2a1a10'],['#2a1a10','#ecd8a0'],['#1e2e24','#e8d6a0'],['#5a1e16','#f3e7cc'],['#e9e2cf','#3a2a5a'],['#1a2a3a','#efe6cc'],['#3a2a1a','#e9c46a'],['#f2ede2','#7a2a22']];
let dvRand=mulberry32(4759); const dr=()=>dvRand(), dpick=a=>a[Math.floor(dr()*a.length)];
function dvTradeSign(){ const r=dr(); if(r<0.06) return dpick(DVBARBERS).concat(dpick(DVCOL)); const nm=dpick(DVNAMES), t=dpick(DVTRADES); const who=r<0.35?nm.toUpperCase()+' & CO.':r<0.55?nm.toUpperCase()+' BROS.':dpick('ABCDEFGHJLMSTW'.split(''))+'. '+nm.toUpperCase(); return [who,t[0]+(t[1]?' · '+t[1]:''),...dpick(DVCOL)]; }
// ---------------- the building styles: local frame, front at z=0 facing -z, depth toward +z ----------------
function dvWin(x,y,w,h,arch,trim){ box(w,h,0.08,x,y,-0.03,DVM.win); boxC(w+0.22,0.14,0.14,x,y+h+0.07,-0.06,trim||M.trim); if(arch) boxC(w*0.82,0.2,0.12,x,y+h+0.24,-0.05,DVM.stoneT); boxC(w+0.16,0.08,0.18,x,y-0.04,-0.08,trim||M.trim); }
function dvCorner(w,d,h,side,mat,paint){ if(!side) return; const x=side*w/2; for(let zz=2.2;zz<d-1.2;zz+=2.6){ for(let y=1.1;y<h-2.2;y+=3.8){ push(x,zz,side>0?-PI/2:PI/2); dvWin(0,y,0.8,1.7,y>2,M.trim); pop(); } }
  if(paint&&h>6){ push(x,d*0.55,side>0?-PI/2:PI/2); dvSign(paint[0],paint[1],paint[2],paint[3],Math.min(d-4,11),1.6,0,h-2.6,-0.06); pop(); } }
function dvWalk(w,awn){ box(w,0.3,3,0,0,-1.5,M.boardwalk); floorRect(-w/2,-3,w/2,0,0.3); if(awn){ const ah=3.4; for(const x of [-w/2+0.2,w/2-0.2]){ box(0.12,ah-0.3,0.12,x,0.3,-2.8,M.weather2); col(x-0.08,-2.88,x+0.08,-2.72); } boxC(w,0.06,3.1,0,ah-0.08,-1.5,awn,-0.12,0,0); } }
function dvRail(x,z){ for(const dx of [-1.1,1.1]) box(0.12,1.0,0.12,x+dx,0,z,M.weather2); box(2.5,0.1,0.1,x,0.95,z,M.weather2); col(x-1.2,z-0.06,x+1.2,z+0.06); }
function dvRailZ(x,z){ for(const dz of [-1.1,1.1]) box(0.12,1.0,0.12,x,0,z+dz,M.weather2); box(0.1,0.1,2.5,x,0.95,z,M.weather2); col(x-0.06,z-1.2,x+0.06,z+1.2); }
function dvBrick(w,d,fl,mat,sign,o={}){ const fh=fl===3?12.0:8.4; box(w,fh,d,0,0,d/2,mat); col(-w/2,0,w/2,d); dvCorner(w,d,fh,o.corner,mat,o.corner&&dr()<0.7?[sign[0],sign[1].split(' · ')[0],'#7a2a1e','#f0e6cc']:null);
  const n=Math.max(1,Math.round(w/7.4)); for(let k=0;k<n;k++){ const sw=w/n, cx=-w/2+(k+0.5)*sw; box(1.15,2.5,0.12,cx,0.3,-0.05,M.dark); box(1.4,0.1,0.16,cx,2.8,-0.07,M.trim); box(sw/2-1.05,1.9,0.08,cx-sw/4-0.3,0.95,-0.04,DVM.shop); box(sw/2-1.05,1.9,0.08,cx+sw/4+0.3,0.95,-0.04,DVM.shop); box(sw-0.3,0.65,0.1,cx,0.3,-0.05,o.base||M.trim); }
  boxC(w,0.32,0.34,0,3.2,-0.12,o.trim||M.trim); boxC(0.34,fh,0.3,-w/2+0.17,fh/2,-0.08,o.pil||mat); boxC(0.34,fh,0.3,w/2-0.17,fh/2,-0.08,o.pil||mat);
  for(let f=1;f<fl;f++){ const y=3.95+(f-1)*3.8, m=Math.max(2,Math.floor(w/1.9)); for(let k=0;k<m;k++) dvWin(-w/2+(k+0.5)*w/m,y,0.82,1.75,!o.flat,o.trim); boxC(w,0.12,0.18,0,y+2.5,-0.05,o.trim||M.trim); }
  boxC(w+0.3,0.42,0.7,0,fh-0.2,-0.18,o.trim||M.trim); for(let x=-w/2+0.4;x<w/2;x+=1.3) boxC(0.14,0.36,0.42,x,fh-0.6,-0.12,o.trim||M.trim); box(w,0.55,0.25,0,fh,0.12,mat);
  if(sign) dvSign(sign[0],sign[1],sign[2],sign[3],Math.min(w-1.2,8.4),0.62,0,3.62,-0.12);
  dvWalk(w,o.awn); if(o.chim!==false&&dr()<0.6) box(0.6,1.4,0.6,(dr()-0.5)*w*0.6,fh,d*0.7,DVM.brickD); }
function dvFrameB(w,d,color,sign,o={}){ const hb=3.6+(o.two?2.6:0), hf=hb+1.8+dr()*1.0; box(w,hb,d,0,0,d/2,M.weather); col(-w/2,0,w/2,d); dvCorner(w,d,hb,o.corner,M.weather,null); box(w,hf,0.18,0,0,0.09,color);
  const pitch=0.5, rise=w/2*Math.tan(pitch); for(const s of [-1,1]) boxC((w/2+0.3)/Math.cos(pitch),0.07,d,s*(w/4+0.15),hb+rise/2-0.05,d/2+0.1,M.shingle,0,0,-s*pitch); gableTri(w,hb,rise,d-0.15,0.15,M.weather);
  boxC(w+0.3,0.22,0.36,0,hf-0.11,-0.1,M.trim); box(1.1,2.4,0.1,w>5?-w/4:0,0.3,-0.04,M.dark); if(w>5) box(w/2-0.6,1.7,0.08,w/4,1.0,-0.03,DVM.shop); if(o.two){ for(const x of [-w/4,w/4]) dvWin(x,4.2,0.8,1.5,false); }
  if(sign) dvSign(sign[0],sign[1],sign[2],sign[3],Math.min(w-0.6,7.2),0.7,0,hf-1.1,-0.12);
  dvWalk(w,o.awn); }
function dvHouse(w,d,color){ const bw=Math.min(w-2.2,8), bd=7+dr()*2.5, sb=4.5, h=3.0, pitch=0.6, rise=bw/2*Math.tan(pitch);
  box(bw,h,bd,0,0,sb+bd/2,color); col(-bw/2,sb,bw/2,sb+bd); gableTri(bw,h,rise,sb,0.12,color); gableTri(bw,h,rise,sb+bd-0.12,0.12,color);
  const L=(bw/2+0.4)/Math.cos(pitch); for(const s of [-1,1]){ const cx=s*(bw/2+0.4)/2, cy=h+((bw/2+0.4)/2-0.4)*Math.tan(pitch)+0.05; boxC(L,0.07,bd+0.5,cx,cy,sb+bd/2,M.shingle,0,0,-s*pitch); }
  box(bw,0.25,1.8,0,0,sb-0.9,M.weather2); for(const x of [-bw/2+0.15,bw/2-0.15]) box(0.12,2.6,0.12,x,0.25,sb-1.7,M.white); boxC(bw+0.2,0.06,2.0,0,2.9,sb-0.9,M.shingle,-0.15,0,0);
  box(1.0,2.2,0.1,-bw/4,0.25,sb-0.04,M.dark); dvWin(bw/4,1.0,0.8,1.4,false,M.white); box(0.55,1.6,0.55,bw/2-0.7,h+rise-0.9,sb+bd/2,DVM.brickD);
  for(let x=-w/2+0.3;x<w/2-0.2;x+=0.4){ if(Math.abs(x)<0.7) continue; box(0.06,0.95,0.04,x,0,0.6,M.white); } box(w-0.6,0.07,0.05,0,0.75,0.62,M.white); col(-w/2+0.2,0.55,-0.7,0.68); col(0.7,0.55,w/2-0.2,0.68);
  box(1.1,2.1,1.1,(dr()<0.5?-1:1)*(w/2-1.2),0,d-1.6,M.weather2); if(dr()<0.4){ box(0.06,1.8,0.06,-w/2+0.8,0,sb+bd+1.2,M.weather2); box(0.06,1.8,0.06,w/2-0.8,0,sb+bd+1.2,M.weather2); box(w-1.6,0.02,0.02,0,1.75,sb+bd+1.2,M.white); }
  if(dr()<0.5) dvTree(-w/2+1.4,sb+bd+2.5,0.8+dr()*0.4); }
function dvCabin(w,d){ const bw=Math.min(w-1,6.5), bd=6, sb=1.5; box(bw,2.5,bd,0,0,sb+bd/2,DVM.log); col(-bw/2,sb,bw/2,sb+bd); for(let y=0.3;y<2.5;y+=0.32) boxC(bw+0.25,0.1,0.12,0,y,sb-0.02,M.weather2);
  for(const s of [-1,1]) boxC(bw/2+0.5,0.12,bd+0.6,s*(bw/4+0.12),2.85,sb+bd/2,dr()<0.5?M.sodRoof||M.shingle:M.weather2,0,0,-s*0.26); box(0.95,2.0,0.1,0.8,0,sb-0.05,M.weather2); box(0.6,0.6,0.08,-1.4,1.1,sb-0.04,DVM.win); box(0.7,3.4,0.7,-bw/2+0.4,0,sb+bd-0.6,M.stone); }
function dvAdobe(w,d){ const bw=Math.min(w-0.6,dr()<0.5?7:11), bd=7+dr()*4, h=2.9; const m=dr()<0.5?DVM.adobe:DVM.adobeL; box(bw,h,bd,0,0,bd/2,m); col(-bw/2,0,bw/2,bd); box(bw,0.4,0.3,0,h,0.15,m); box(bw,0.4,0.3,0,h,bd-0.15,m);
  for(let x=-bw/2+0.6;x<bw/2-0.3;x+=1.1) cylC(0.09,0.9,x,h-0.35,-0.25,M.bark,PI/2,0,0,6); box(1.0,2.1,0.1,dr()<0.5?-bw/4:bw/5,0,-0.03,dr()<0.5?M.blue||M.dark:M.dark); box(0.6,0.7,0.1,bw/3,1.1,-0.03,DVM.win); for(let k=0;k<3;k++) box(0.04,0.7,0.04,bw/3-0.2+k*0.2,1.1,-0.07,M.iron);
  box(0.6,0.7,0.1,-bw/4,1.1,bd+0.01,DVM.win); box(0.9,2.0,0.1,bw/4,0,bd+0.01,M.dark); for(let x=-bw/2+0.6;x<bw/2-0.3;x+=1.1) cylC(0.09,0.7,x,h-0.35,bd+0.2,M.bark,PI/2,0,0,6);
  if(dr()<0.35){ push(bw/2+1.4,1.5); sph(0.75,0,0.55,0,m,10,1,0.75,1); box(0.4,0.4,0.1,0,0.2,-0.68,M.dark); pop(); col(bw/2+0.6,0.7,bw/2+2.2,2.3); } }
function dvWarehouse(w,d,sign){ const h=6.2, m=dr()<0.5?DVM.brickD:M.weather2; box(w,h,d,0,0,d/2,m); col(-w/2,0,w/2,d); boxC(w+0.2,0.3,0.4,0,h-0.15,-0.1,M.trim);
  const n=Math.max(1,Math.round(w/7)); for(let k=0;k<n;k++){ const cx=-w/2+(k+0.5)*w/n; box(3.0,3.4,0.12,cx,1.1,-0.05,M.weather2); box(3.2,0.15,0.14,cx,4.5,-0.06,M.trim); dvWin(cx,4.8,0.7,0.9,false); }
  box(w,1.1,2.4,0,0,-1.2,M.weather2); col(-w/2,-2.4,w/2,0); for(let i=0;i<5;i++){ const x=-w/2+1+dr()*(w-2); if(dr()<0.5) barrel(x,-1.4); else crate(x,-1.5,0.7,1.1,dr()); }
  if(sign) dvSign(sign[0],sign[1],sign[2],sign[3],Math.min(w-1,9),0.75,0,5.3,-0.12); }
function dvStable(w,d,sign){ const bw=Math.min(w-2,14), bd=14, h=4.8, pitch=0.62, rise=bw/2*Math.tan(pitch); box(bw,h,bd,0,0,bd/2+4,M.weather2); col(-bw/2,4,bw/2,4+bd); gableTri(bw,h,rise,4,0.12,M.weather2); gableTri(bw,h,rise,4+bd-0.12,0.12,M.weather2);
  const L=(bw/2+0.4)/Math.cos(pitch); for(const s of [-1,1]) boxC(L,0.07,bd+0.4,s*(bw/2+0.4)/2,h+((bw/2+0.4)/2-0.4)*Math.tan(pitch)+0.05,4+bd/2,M.shingle,0,0,-s*pitch); box(3.2,3.2,0.1,0,0,3.95,M.dark); box(1.0,1.0,0.1,0,h+0.6,3.95,M.dark);
  for(let x=-w/2+0.3;x<=w/2;x+=2.4){ box(0.14,1.5,0.14,x,0,0.4,M.weather2); } for(const y of [0.5,1.0,1.4]) box(w-0.4,0.1,0.06,0,y,0.4,M.weather2); col(-w/2,0.33,-1.6,0.47); col(1.6,0.33,w/2,0.47);
  for(let i=0;i<3;i++) hayBale(-bw/2+1+i*1.0,2.6,0,0.1); if(sign) dvSign(sign[0],sign[1],sign[2],sign[3],Math.min(bw-2,7),0.7,0,h+0.2,3.88); }
function dvLumber(w,d){ for(let i=0;i<Math.floor(w/4);i++){ const x=-w/2+2+i*4; for(let k=0;k<6;k++) box(3.0,0.18,4.5+dr(),x,k*0.2+0.2,6+dr(),M.pine); box(0.2,0.2,4,x,0,6.5,M.weather2); col(x-1.5,4,x+1.5,9); }
  box(6,3.2,5,0,0,15,M.weather); col(-3,12.5,3,17.5); for(const s of [-1,1]) boxC(3.4,0.07,5.4,s*1.6,3.4,15,M.shingle,0,0,-s*0.3); dvSign('LUMBER YARD','Pine, Sash, Doors & Blinds','#f0e6cc','#2a1a10',5.2,0.7,0,3.9,12.4); }
function dvVacant(w,d){ const r=dr(); if(r<0.3){ for(let i=0;i<8;i++) box(0.5+dr()*0.6,0.4,0.5+dr()*0.6,(dr()-0.5)*w,0,4+dr()*10,M.stone); for(let i=0;i<3;i++) box(1.6,0.9,1.2,(dr()-0.5)*w*0.7,0,dr()*6+2,DVM.brick); }
  else if(r<0.55){ for(let i=0;i<5;i++) box(4,0.1,0.3,(dr()-0.5)*w*0.5,0.05*i,3+dr()*6,M.weather2); barrel((dr()-0.5)*w*0.6,6); }
  else if(r<0.7){ wagonStatic((dr()-0.5)*w*0.4,8,dr()*6,dr()<0.5); } }
function dvTree(x,z,s=1){ push(x,z,dr()*6); cyl(0.26*s,3.2*s,0,0,0,M.bark,7,0.19*s); for(let i=0;i<5;i++){ const a=i*1.25; sph((1.5+dr()*0.7)*s,Math.cos(a)*1.0*s,(4.2+dr()*1.4)*s,Math.sin(a)*1.0*s,i%2?M.leaf:M.leaf2,7,1,0.8,1); } pop(); col(x-0.26*s,z-0.26*s,x+0.26*s,z+0.26*s); }
// ---------------- landmarks with interiors, cloned from the Kansas towns' buildings ----------------
