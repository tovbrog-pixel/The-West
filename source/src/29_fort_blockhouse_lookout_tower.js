/* =================== Fort: blockhouse & lookout tower =================== */
function buildFortWatch(){
  FR=new THREE.Matrix4();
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
