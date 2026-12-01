/* =================== SOUND (synthesized, no files) =================== */
settings.sound=store.get('sound',true);
const AUD={ctx:null,master:null,noise:null};
function audioInit(){ if(AUD.ctx||!settings.sound) return; try{ const C=window.AudioContext||window.webkitAudioContext; AUD.ctx=new C(); AUD.master=AUD.ctx.createGain(); AUD.master.gain.value=0.6; AUD.master.connect(AUD.ctx.destination); const len=AUD.ctx.sampleRate*3; const b=AUD.ctx.createBuffer(1,len,AUD.ctx.sampleRate); const d=b.getChannelData(0); let last=0; for(let i=0;i<len;i++){ const w=Math.random()*2-1; d[i]=w; } AUD.noise=b; }catch(e){ AUD.ctx=null; } }
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{ audioInit(); if(AUD.ctx&&AUD.ctx.state!=='running') AUD.ctx.resume().catch(()=>{}); },{passive:true}));
function audOK(){ return settings.sound && AUD.ctx && AUD.ctx.state==='running'; }
function vol(x,z,maxd){ const d=Math.hypot(x-player.pos.x,z-player.pos.z); return Math.pow(clamp(1-d/maxd,0,1),1.5); }
function tone(f,t,d,v,cut=1700){ const c=AUD.ctx; const g=c.createGain(); const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=cut; lp.connect(g); g.connect(AUD.master);
  for(const [type,amp] of [['sawtooth',0.5],['triangle',1]]){ const o=c.createOscillator(); o.type=type; o.frequency.value=f; const og=c.createGain(); og.gain.value=amp; o.connect(og); og.connect(lp); o.start(t); o.stop(t+d+0.06); }
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+0.035); g.gain.setValueAtTime(v,t+Math.max(0.05,d-0.08)); g.gain.linearRampToValueAtTime(0,t+d); }
const BUG={G:392,C:523,E:659,g:784};
const CALLSEQ={ 'Reveille':'C.14 E.14 G.14 C.14 E.14 G.14 E.28 C.14 E.14 G.14 C.14 E.14 G.14 E.28 C.14 E.14 C.14 E.14 C.14 E.14 g.28 E.14 C.14 G.14 C.5',
  'Stable Call':'G.3 C.3 E.3 g.5 E.25 C.25 E.25 C.25 G.5 G.25 C.6',
  'Mess Call':'C.2 C.2 E.2 E.2 G.2 G.2 E.4 C.2 C.2 E.2 E.2 G.2 E.2 C.5',
  'Fatigue Call':'G.25 C.25 E.25 C.25 G.25 C.25 E.5 E.25 G.25 C.6',
  'Drill Call':'C.18 C.18 C.18 E.36 C.18 C.18 C.18 G.36 C.18 E.18 G.18 g.5',
  'Recall':'E.3 C.3 G.6 E.3 C.3 G.6 C.8',
  'Retreat':'G.5 C.5 E.5 C.5 E.5 g.9 E.5 C.5 E.5 C.5 G.5 C1.2',
  'Tattoo':'G.3 C.3 E.3 C.3 G.3 C.3 E.6 E.3 G.3 E.3 C.3 E.3 C.3 G.6 G.3 C.3 E.3 C.9',
  'Taps':'G.6 G.2 C1.4 G.5 C.2 E1.4 G.45 C.2 E.7 G.45 C.2 E.7 G.45 C.2 E1.3 C.5 E.2 g1.2 E.5 C.4 G1.2 G.6 G.2 C2' };
function playBugle(name,x,z){ if(!audOK()) return; const v=vol(x,z,650)*0.32; if(v<0.008) return; let t=AUD.ctx.currentTime+0.05; for(const tok of CALLSEQ[name].split(' ')){ const f=BUG[tok[0]], d=parseFloat(tok.slice(1)); tone(f,t,d*0.97,v); t+=d; } }
function noiseBurst(t,dur,v,type,freq,q=0.8){ const c=AUD.ctx; const s=c.createBufferSource(); s.buffer=AUD.noise; const f=c.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q; const g=c.createGain(); s.connect(f); f.connect(g); g.connect(AUD.master); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+0.004); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); s.start(t,Math.random()*1.5); s.stop(t+dur+0.05); }
function gunshot(x,z){ flashAt(x,1.4,z); if(!audOK()) return; const v=vol(x,z,500); if(v<0.01) return; const t=AUD.ctx.currentTime+0.02+Math.hypot(x-player.pos.x,z-player.pos.z)/343; noiseBurst(t,0.35,0.9*v,'bandpass',1100,0.6); noiseBurst(t,0.6,0.6*v,'lowpass',180,0.7); }
function thunder(delay){ if(!audOK()) return; const t=AUD.ctx.currentTime+delay; const c=AUD.ctx; const s=c.createBufferSource(); s.buffer=AUD.noise; const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=160; const g=c.createGain(); s.connect(f); f.connect(g); g.connect(AUD.master); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.9,t+0.25); g.gain.exponentialRampToValueAtTime(0.35,t+1.2); g.gain.exponentialRampToValueAtTime(0.0001,t+3.8); s.start(t); s.stop(t+4); }
function whistle(x,z){ if(!audOK()) return; const v=vol(x,z,900)*0.18; if(v<0.008) return; const c=AUD.ctx, t=c.currentTime+0.05; for(const f of [349,440,523]){ const o=c.createOscillator(); o.type='square'; o.frequency.setValueAtTime(f,t); o.frequency.linearRampToValueAtTime(f*0.97,t+1.8); const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1600; const g=c.createGain(); o.connect(lp); lp.connect(g); g.connect(AUD.master); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+0.12); g.gain.setValueAtTime(v,t+1.4); g.gain.linearRampToValueAtTime(0,t+1.9); o.start(t); o.stop(t+2); } }
function bell(x,z,strikes=6){ if(!audOK()) return; const v=vol(x,z,700)*0.35; if(v<0.008) return; const c=AUD.ctx; for(let k=0;k<strikes;k++){ const t=c.currentTime+0.05+k*2.1; for(const [m,a] of [[1,1],[2.0,0.5],[2.76,0.35],[5.4,0.15]]){ const o=c.createOscillator(); o.type='sine'; o.frequency.value=330*m; const g=c.createGain(); o.connect(g); g.connect(AUD.master); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v*a,t+0.01); g.gain.exponentialRampToValueAtTime(0.0001,t+2.4/m+0.3); o.start(t); o.stop(t+3); } } }
const FLASH={m:null,t:0};
function flashAt(x,y,z){ if(!FLASH.m){ FLASH.m=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,6),new THREE.MeshBasicMaterial({color:0xfff0a0})); scene.add(FLASH.m); } FLASH.m.position.set(x,y,z); FLASH.m.visible=true; FLASH.t=0.08; }
