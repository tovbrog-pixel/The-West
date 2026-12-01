/* ---- Pass 48, the levee underfoot: pass 28's granite setts are relaid as a working wharf looks, dark grey and brown
   blocks of uneven length, their edges rounded by iron tires and hooves, mud and straw packed in the joints, dung and
   spilled grain on the stones, and the lower levee dark and wet where the river last stood. The street above the levee
   gets wheel tracks and hoof-churned mud. ---- */
const G48={done:null};
function g48Setts(){ const t=RVB.cobble&&RVB.cobble.map; if(!t||!t.image||!t.image.getContext) return false; const c=t.image, g=c.getContext('2d'), w=c.width, h=c.height; const r=mulberry32(1870);
  g.fillStyle='#3a3530'; g.fillRect(0,0,w,h); const rows=18, bh=h/rows;
  for(let row=0;row<rows;row++){ let x=-(r()*30); while(x<w){ const bw=14+r()*26; const v=72+r()*58|0, br=r()*14-4; g.fillStyle=`rgb(${v+br|0},${v-2|0},${v-8-br|0})`; const inset=1.6+r()*1.2;
      g.beginPath(); const x0=x+inset, y0=row*bh+inset, x1=x+bw-inset, y1=row*bh+bh-inset, rr=2.5+r()*2; g.moveTo(x0+rr,y0); g.lineTo(x1-rr,y0); g.quadraticCurveTo(x1,y0,x1,y0+rr); g.lineTo(x1,y1-rr); g.quadraticCurveTo(x1,y1,x1-rr,y1); g.lineTo(x0+rr,y1); g.quadraticCurveTo(x0,y1,x0,y1-rr); g.lineTo(x0,y0+rr); g.quadraticCurveTo(x0,y0,x0+rr,y0); g.fill();
      const gr=g.createLinearGradient(0,y0,0,y1); gr.addColorStop(0,'rgba(255,250,240,0.10)'); gr.addColorStop(0.5,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,0.25)'); g.fillStyle=gr; g.fill();
      for(let k=0;k<4;k++){ g.fillStyle=`rgba(${r()<0.5?30:200},${r()<0.5?28:192},${r()<0.5?24:180},0.18)`; g.fillRect(x0+r()*(bw-6),y0+r()*(bh-6),1+r()*2.5,1+r()*2); } x+=bw; } }
  for(let i=0;i<220;i++){ const x=r()*w, y=r()*h; g.fillStyle=r()<0.6?'rgba(70,56,40,0.5)':r()<0.5?'rgba(190,170,110,0.45)':'rgba(40,34,26,0.45)'; g.beginPath(); g.ellipse(x,y,2+r()*7,1+r()*3,r()*3,0,7); g.fill(); }
  t.needsUpdate=true; const m=RVB.cobble; if(m.normalMap&&typeof normalFromCanvas==='function'){ const n=normalFromCanvas(c,3.6); n.repeat.copy(m.normalMap.repeat); n.offset.copy(m.normalMap.offset); m.normalMap=n; m.needsUpdate=true; } return true; }
function g48Build(){}
function g48Tick(){ if(typeof RVB==='undefined'||!RVB.cobble||G48.done===RVB.cobble) return; if(!(GFXX.river&&GFXX.river.setts)) return; if(!g48Setts()) return; G48.done=RVB.cobble;
  g2Patch(RVB.cobble,'g48',{},`{ float wet=smoothstep(-49.0,-44.5,vPW.z-(`+RVZ.toFixed(1)+`)); float lane=g2n(vPW.xz*vec2(0.08,0.4)); diffuseColor.rgb*=1.0-wet*0.35; diffuseColor.rgb*=0.92+lane*0.12; }`,null,`roughnessFactor=mix(roughnessFactor,0.35,smoothstep(-49.0,-44.5,vPW.z-(`+RVZ.toFixed(1)+`)));`); }
gfxPass('stlpaving','Worn granite setts, muddy joints and the wet lower levee at St. Louis',g48Build,g48Tick,1);
GFXX.stlpaving=G48;
