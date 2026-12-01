/* =================== animals runtime =================== */
function animAnimal(a,dt,moving=false){ a.ph+=dt; const t=a.ph;
  a.tail.rotation.z=Math.sin(t*1.3)*0.25+Math.sin(t*3.7)*0.08;
  if(moving){ const w=t*7; a.legs.forEach((l,i)=>l.rotation.x=Math.sin(w+(i===0||i===3?0:PI))*0.45); }
  else { a.legs.forEach(l=>l.rotation.x*=0.9); if(R()<dt*0.05) a.stamp=0.4; if(a.stamp>0){ a.stamp-=dt; a.legs[1].rotation.x=-Math.sin(a.stamp/0.4*PI)*0.4; } }
  if(a.kind==='cow'||(a.kind==='horse'&&!moving)){ a.graze+=dt*0.07; const gz=(Math.sin(a.graze*PI*2)>0.35)?1:0; a.gz=lerp(a.gz||0,gz,dt*1.5); if(a.kind==='cow'){ a.neck.rotation.x=a.gz*0.9; a.neck.position.y=1.1-a.gz*0.35; } else { a.neck.rotation.x=0.65+a.gz*0.9+Math.sin(t*0.8)*0.04; } }
  else a.neck.rotation.x=0.65+Math.sin(t*7)*0.05;
  a.head.rotation.y=Math.sin(t*0.4)*0.15;
}
