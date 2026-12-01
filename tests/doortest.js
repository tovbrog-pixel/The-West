// walks the player through every upstairs doorway and stair, synchronously, and reports failures
const { chromium } = require('playwright'); const path=require('path');
(async()=>{ const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}); const pg=await b.newPage({viewport:{width:400,height:240}});
 const errs=[]; pg.on('pageerror',e=>errs.push(e.message));
 await pg.route('https://cdn.jsdelivr.net/npm/three@0.160.0/**',r=>{ const u=r.request().url().replace('https://cdn.jsdelivr.net/npm/three@0.160.0/',''); r.fulfill({path:path.join(__dirname,'node_modules/three',u),contentType:'application/javascript'}); });
 await pg.route('https://fonts.googleapis.com/**',r=>r.fulfill({body:'',contentType:'text/css'}));
 await pg.addInitScript(()=>{ try{ localStorage.setItem('bluestem_nobody','1'); }catch(e){} });
 await pg.goto('file://'+path.join(__dirname,'index.html'));
 for(let i=0;i<120;i++){ await pg.waitForTimeout(1000); if(await pg.evaluate(()=>window.__ready===true)) break; }
 const res=await pg.evaluate(()=>{ const T=window.__town, D=T.dbg, P=T.player; T.NPCS.forEach(n=>n.g.visible=false);
   const B=id=>T.PLACES[id].b; const Wd=(b,x,z)=>{ const c=Math.cos(b.rot), s=Math.sin(b.rot); const o=new T.player.pos.constructor(x,0,z).applyMatrix4(b.M); return [o.x,o.z]; };
   const tests=[]; const add=(name,bid,a,bb,y0,y1)=>tests.push({name,b:B(bid),a,bb,y0,y1});
   const SU=4.2; // saloon upper floor
   for(const x of [-3.6,0.6,3.6]) { add('saloon front room->walkway x'+x,'bullshead',[x,2.2],[x,4.1],SU,SU); add('saloon walkway->front room x'+x,'bullshead',[x,4.1],[x,2.2],SU,SU); }
   for(const x of [-3.9,0.9,3.4]) { add('saloon room->balcony x'+x,'bullshead',[x,1.2],[x,-1.0],SU,SU); add('saloon balcony->room x'+x,'bullshead',[x,-1.0],[x,1.2],SU,SU); }
   add('saloon walkway->west room','bullshead',[-2.9,10.0],[-4.3,10.0],SU,SU); add('saloon west room->walkway','bullshead',[-4.3,10.0],[-2.9,10.0],SU,SU);
   for(const x of [-2.95,0,4.6]) { add('saloon walkway->back room x'+x,'bullshead',[x,11.9],[x,13.6],SU,SU); add('saloon back room->walkway x'+x,'bullshead',[x,13.6],[x,11.9],SU,SU); }
   add('saloon stairs up','bullshead',[-6.3,9.0],[-6.3,3.9],0.4,SU); add('saloon stairs down','bullshead',[-6.3,3.9],[-6.3,9.0],SU,0.4);
   add('saloon walkway round W','bullshead',[-4.5,3.9],[-3.0,11.9],SU,SU); add('saloon walkway round E','bullshead',[6.1,3.9],[6.1,11.0],SU,SU); add('saloon back walkway','bullshead',[-3.0,11.9],[6.0,11.9],SU,SU);
   const HU=0.4+3.475;
   for(const x of [-3.9,3.0,6.2]) { add('hotel hall->front room x'+x,'hotel',[x,7.5],[x,5.6],HU,HU); add('hotel front room->hall x'+x,'hotel',[x,5.6],[x,7.5],HU,HU); }
   for(const x of [-5.2,0,5.2]) { add('hotel hall->back room x'+x,'hotel',[x,7.5],[x,9.4],HU,HU); add('hotel back room->hall x'+x,'hotel',[x,9.4],[x,7.5],HU,HU); }
   add('hotel hall->sitting room','hotel',[0,7.5],[0.9,5.0],HU,HU); add('hotel sitting room->gallery','hotel',[0.0,1.0],[0,-1.2],HU,4.0); add('hotel gallery->sitting room','hotel',[0,-1.2],[0,1.0],4.0,HU);
   add('hotel stairs up','hotel',[-7.15,0.9],[-7.15,5.6],0.4,HU); add('hotel stairs down','hotel',[-7.15,5.6],[-7.15,0.9],HU,0.4);
   for(const id of ['merc','chronicle','drug','saddlery','millinery','doctor']){ const b=B(id), u=b.upper, U=0.4+u.U, d=b.d, xTop=u.xs+u.n*0.3;
     add(id+' back stairs up',id,[u.xs-0.7,d+0.75],[xTop+0.2,d+0.75],0,U); add(id+' landing->door',id,[xTop+0.2,d+0.75],[u.doorX,d-0.9],U,U); add(id+' door->landing',id,[u.doorX,d-0.9],[u.doorX,d+0.75],U,U);
     add(id+' stairs down',id,[xTop+0.2,d+0.75],[u.xs-0.8,d+0.75],U,0);
     const zp=Math.round(d*0.55*10)/10; const doors=(u.kind==='family'&&b.w>=12)?[-b.w/4,b.w/4]:[u.doorX>0?-1.2:1.2]; for(const x of doors){ add(id+' back room->bedroom x'+x,id,[x,zp+0.8],[x,zp-0.8],U,U); add(id+' bedroom->back room x'+x,id,[x,zp-0.8],[x,zp+0.8],U,U); } }
   const out=[];
   for(const t of tests){ const [ax,az]=Wd(t.b,...t.a), [bx,bz]=Wd(t.b,...t.bb); T.setPlayer(ax,az,0,t.y0); P.pitch=0; let minY=P.y, maxY=P.y, ok=false, i=0, stuck=0, last=[P.pos.x,P.pos.z];
     for(;i<900;i++){ const dx=bx-P.pos.x, dz=bz-P.pos.z; if(Math.hypot(dx,dz)<0.3){ ok=true; break; } P.yaw=Math.atan2(-dx,-dz); D.keys.KeyW=true; D.movePlayer(1/60); minY=Math.min(minY,P.y); maxY=Math.max(maxY,P.y);
       if(i%60===59){ if(Math.hypot(P.pos.x-last[0],P.pos.z-last[1])<0.05){ stuck++; if(stuck>2) break; } last=[P.pos.x,P.pos.z]; } }
     D.keys.KeyW=false; for(let k=0;k<60;k++) D.movePlayer(1/60);
     const yEnd=P.y; const yok=Math.abs(yEnd-t.y1)<0.3 && (t.y0===t.y1? minY>t.y0-0.3 : true);
     if(!ok||!yok) out.push('FAIL '+t.name+': reached='+ok+' at '+P.pos.x.toFixed(2)+','+P.pos.z.toFixed(2)+' target '+bx.toFixed(2)+','+bz.toFixed(2)+' yEnd='+yEnd.toFixed(2)+' want '+t.y1.toFixed(2)+' minY='+minY.toFixed(2));
   }
   return tests.length+' tests\n'+(out.join('\n')||'all passed'); });
 console.log(res); console.log('ERR',errs.slice(0,5).join('\n')); await b.close(); })();
