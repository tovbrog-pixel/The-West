/* =================== architectural helpers =================== */
function wall(axis,a0,a1,c,t,y0,y1,ops,mat,collide=true){
  const cuts=[a0,a1]; for(const o of ops){ if(o.a0>a0&&o.a0<a1)cuts.push(o.a0); if(o.a1>a0&&o.a1<a1)cuts.push(o.a1); }
  const xs=[...new Set(cuts)].sort((p,q)=>p-q);
  for(let i=0;i<xs.length-1;i++){ const a=xs[i], b=xs[i+1]; if(b-a<0.001) continue; const m=(a+b)/2;
    const hits=ops.filter(o=>o.a0<m&&o.a1>m).sort((p,q)=>p.y0-q.y0);
    const seg=(q0,q1)=>{ if(q1-q0<0.002) return; if(axis==='x') box(b-a,q1-q0,t,m,q0,c,mat); else box(t,q1-q0,b-a,c,q0,m,mat); };
    // solid wall between and around every opening in this strip (a ground window and an upper door can share one)
    let yy=y0; for(const o of hits){ seg(yy,Math.max(yy,o.y0)); yy=Math.max(yy,Math.min(y1,o.y1)); } seg(yy,y1);
    if(collide){ const dr=hits.find(o=>o.door); const C=()=>{ if(axis==='x') col(a,c-t/2,b,c+t/2); else col(c-t/2,a,c+t/2,b); };
      if(!dr) C(); else if(dr.y0-y0>1.5){ const keep=COLY; COLY=[-10,W(0,0,dr.y0).y-0.4]; C(); COLY=keep; } }
  }
}
function windowFrame(axis,a0,a1,c,y0,y1,trim,panes=2,rows=2,t=0.15,glass=true){
  const L=a1-a0, m=(a0+a1)/2, H=y1-y0, ym=(y0+y1)/2, k=0.07, dep=t+0.08;
  const bx=(w,h,d,x,y,z)=>axis==='x'?boxC(w,h,d,x,y,z,trim):boxC(d,h,w,z,y,x,trim);
  bx(L+2*k,k,dep,m,y0-k/2,c); bx(L+2*k,k,dep,m,y1+k/2,c); bx(k,H,dep,a0-k/2,ym,c); bx(k,H,dep,a1+k/2,ym,c);
  bx(L+0.3,0.05,dep+0.1,m,y0-k-0.02,c);
  for(let i=1;i<panes;i++) bx(0.03,H,0.05,a0+L*i/panes,ym,c);
  for(let j=1;j<rows;j++) bx(L,0.03,0.05,m,y0+H*j/rows,c);
  if(glass){ if(axis==='x') boxC(L,H,0.012,m,ym,c,M.glass); else boxC(0.012,H,L,c,ym,m,M.glass); }
}
function gableTri(w,h0,rise,z,t,mat){ const s=new THREE.Shape(); s.moveTo(-w/2,0); s.lineTo(w/2,0); s.lineTo(0,rise); s.closePath(); const g=new THREE.ExtrudeGeometry(s,{depth:t,bevelEnabled:false}); const gi=g.index?g.toNonIndexed():g; _m.makeTranslation(0,h0,z); _m.premultiply(FR); addGeo(gi,mat,_m); }
function signTex(text, sub, wpx, hpx, bg, fg, font='Rye'){
  return ctex(wpx,hpx,(g,w,h)=>{ g.fillStyle=bg; g.fillRect(0,0,w,h); g.strokeStyle=fg; g.lineWidth=h*0.05; g.strokeRect(h*0.07,h*0.07,w-h*0.14,h*0.14>0?h-h*0.14:h); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle';
    let fs=h*(sub?0.46:0.6); g.font=`${fs}px ${font}, Georgia, serif`; while(g.measureText(text).width>w*0.9 && fs>8){ fs-=2; g.font=`${fs}px ${font}, Georgia, serif`; }
    g.fillText(text,w/2,sub?h*0.4:h*0.53);
    if(sub){ let f2=h*0.2; g.font=`${f2}px "IM Fell English", Georgia, serif`; while(g.measureText(sub).width>w*0.9&&f2>6){f2-=1; g.font=`${f2}px "IM Fell English", Georgia, serif`;} g.fillText(sub,w/2,h*0.77); }
    speckle(g,w,h,1200,['rgba(0,0,0,.06)','rgba(255,255,255,.06)'],1,3);
  });
}
const signGroup = new THREE.Group(); scene.add(signGroup);
function signBoard(text, sub, w, h, x, y, z, bg, fg, ry=PI){ // plane at local position, facing local -z by default (street)
  const tex=signTex(text,sub,1024,Math.round(1024*h/w),bg,fg); const mat=new THREE.MeshLambertMaterial({map:tex});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat); const m=new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),new V3(1,1,1)); m.premultiply(FR); mesh.applyMatrix4(m); mesh.receiveShadow=true; signGroup.add(mesh); return mesh; }
function texPanel(tex, w, h, x, y, z, ry){ const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshLambertMaterial({map:tex})); const m=new THREE.Matrix4().compose(new V3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,0)),new V3(1,1,1)); m.premultiply(FR); mesh.applyMatrix4(m); mesh.receiveShadow=true; signGroup.add(mesh); return mesh; }
