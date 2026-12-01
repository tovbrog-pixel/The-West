/* =================== SOUNDSCAPE: placed music and murmur, footsteps by surface, beds of wind, crickets, birds, coyotes and cattle =================== */
const SS={on:false,c:null,rev:null,revG:null,out:null,wind:null,windG:null,windF:null,halls:{},steps:0,lastPos:null,npcSteps:new Map(),t:{},inB:null,mud:0};
// melodies in eighth-note units (all published before 1855): note name + octave, length
const TUNES={
  susanna:{m:'C5 1 D5 1 E5 2 G5 2 G5 3 A5 1 G5 2 E5 2 C5 3 D5 1 E5 2 E5 2 D5 2 C5 2 D5 6 C5 1 D5 1 E5 2 G5 2 G5 3 A5 1 G5 2 E5 2 C5 3 D5 1 E5 2 E5 2 D5 2 D5 2 C5 8',ch:'C C C G C C G C'},
  camptown:{m:'G5 2 G5 2 E5 2 G5 2 A5 2 G5 2 E5 4 E5 2 D5 6 E5 2 D5 6 G5 2 G5 2 E5 2 G5 2 A5 2 G5 2 E5 4 D5 2 D5 2 E5 2 D5 2 C5 8',ch:'C C C G C C G C'},
  buffalo:{m:'C5 2 C5 1 C5 1 E5 2 G5 2 G5 2 E5 2 C5 4 D5 2 D5 1 D5 1 F5 2 A5 2 A5 2 F5 2 D5 4 C5 2 C5 1 C5 1 E5 2 G5 2 G5 2 E5 2 C5 2 E5 2 D5 2 B4 2 G4 2 B4 2 C5 8',ch:'C C G G C C G C'},
  traveler:{m:'D5 1 E5 1 F#5 2 F#5 2 F#5 1 E5 1 F#5 1 G5 1 A5 2 A5 2 A5 2 B5 1 A5 1 G5 2 E5 2 E5 2 G5 1 E5 1 D5 2 B4 2 B4 2 D5 1 E5 1 F#5 2 F#5 2 F#5 1 E5 1 F#5 1 G5 1 A5 2 D6 2 D6 2 A5 2 G5 2 E5 2 F#5 1 E5 1 D5 8',ch:'D D A A D D A D'}
};
function noteHz(n){ const m=n.match(/^([A-G])(#?)(\d)$/); const st={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]?1:0)+12*(+m[3]+1); return 440*Math.pow(2,(st-69)/12); }
const CHORD={C:['C3','E4','G4'],G:['G2','B3','D4'],D:['D3','F#4','A4'],A:['A2','C#4','E4'],F:['F2','A3','C4']};
function chordHz(k){ return (CHORD[k]||CHORD.C).map(n=>noteHz(n.replace('C#','C#'))); }
function ssInit(){ if(SS.on||!audOK()) return; SS.on=true; const c=AUD.ctx; SS.c=c;
  const len=c.sampleRate*1.8, ir=c.createBuffer(2,len,c.sampleRate); for(let ch=0;ch<2;ch++){ const d=ir.getChannelData(ch); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8); }
  SS.rev=c.createConvolver(); SS.rev.buffer=ir; SS.revG=c.createGain(); SS.revG.gain.value=0; SS.rev.connect(SS.revG); SS.revG.connect(AUD.master);
  const loop=(freq,q,type='bandpass')=>{ const s=c.createBufferSource(); s.buffer=AUD.noise; s.loop=true; const f=c.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q; const g=c.createGain(); g.gain.value=0; s.connect(f); f.connect(g); s.start(); return {s,f,g}; };
  const w=loop(420,0.5); w.g.connect(AUD.master); SS.wind=w;
  // the two halls: a music bus and a crowd murmur, each run through a muffling filter and a stereo pan
  for(const id of ['bullshead','longhorn','h_shamrock','h_varieties']){ const bus=c.createGain(); const mf=c.createBiquadFilter(); mf.type='lowpass'; mf.frequency.value=9000; const g=c.createGain(); g.gain.value=0; const pan=c.createStereoPanner(); bus.connect(mf); mf.connect(g); g.connect(pan); pan.connect(AUD.master); g.connect(SS.rev);
    const mur=loop(380,1.1); mur.g.connect(bus); const mod=c.createOscillator(); mod.frequency.value=0.35; const mg=c.createGain(); mg.gain.value=0; mod.connect(mg); mg.connect(mur.g.gain); mod.start();
    SS.halls[id]={bus,mf,g,pan,mur,mg,next:0,ti:0,ni:0,tune:null}; } }
function ssPan(x,z){ const dx=x-player.pos.x, dz=z-player.pos.z, d=Math.hypot(dx,dz)||1; const rx=Math.cos(player.yaw), rz=-Math.sin(player.yaw); return clamp((dx*rx+dz*rz)/d,-1,1)*0.8; }
// a short sound routed with pan, distance and optional room echo
function ssBurst(x,z,dur,v,type,freq,q,maxd,echo){ if(!SS.on) return; const d=Math.hypot(x-player.pos.x,z-player.pos.z); const k=Math.pow(clamp(1-d/maxd,0,1),1.5)*v; if(k<0.003) return; const c=SS.c, t=c.currentTime+0.01;
  const s=c.createBufferSource(); s.buffer=AUD.noise; const f=c.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q; const g=c.createGain(); const p=c.createStereoPanner(); p.pan.value=ssPan(x,z); s.connect(f); f.connect(g); g.connect(p); p.connect(AUD.master); if(echo) g.connect(SS.rev);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(k,t+0.004); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); s.start(t,Math.random()*2); s.stop(t+dur+0.05); }
function ssTone(x,z,f0,f1,dur,v,type,maxd,cut=4000,at=0){ if(!SS.on) return; const d=Math.hypot(x-player.pos.x,z-player.pos.z); const k=Math.pow(clamp(1-d/maxd,0,1),1.3)*v; if(k<0.002) return; const c=SS.c, t=c.currentTime+0.02+at;
  const o=c.createOscillator(); o.type=type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur); const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=cut; const g=c.createGain(); const p=c.createStereoPanner(); p.pan.value=ssPan(x,z);
  o.connect(lp); lp.connect(g); g.connect(p); p.connect(AUD.master); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(k,t+Math.min(0.08,dur*0.2)); g.gain.setValueAtTime(k,t+dur*0.7); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); o.start(t); o.stop(t+dur+0.05); }
function pianoNote(bus,f,t,v,len){ const c=SS.c; const g=c.createGain(); g.connect(bus); for(const [mul,amp,type] of [[1,1,'triangle'],[2,0.25,'sine'],[3,0.08,'sine']]){ const o=c.createOscillator(); o.type=type; o.frequency.value=f*mul; o.detune.value=(Math.random()-0.5)*6; const og=c.createGain(); og.gain.value=amp; o.connect(og); og.connect(g); o.start(t); o.stop(t+len+0.6); }
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+0.006); g.gain.exponentialRampToValueAtTime(v*0.35,t+0.18); g.gain.exponentialRampToValueAtTime(0.0001,t+len+0.5); }
function fiddleNote(bus,f,t,v,len){ const c=SS.c; const o=c.createOscillator(); o.type='sawtooth'; o.frequency.value=f; const vib=c.createOscillator(); vib.frequency.value=5.5; const vg=c.createGain(); vg.gain.value=f*0.008; vib.connect(vg); vg.connect(o.frequency); const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2600; const g=c.createGain(); o.connect(lp); lp.connect(g); g.connect(bus);
  g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+0.04); g.gain.setValueAtTime(v*0.85,t+len*0.8); g.gain.exponentialRampToValueAtTime(0.0001,t+len+0.05); o.start(t); vib.start(t); o.stop(t+len+0.1); vib.stop(t+len+0.1); }
function scheduleMusic(H,inst){ const c=SS.c; const now=c.currentTime; if(H.next<now) H.next=now+0.05; const E=inst==='fiddle'?0.13:0.155;
  while(H.next<now+0.35){ if(!H.tune){ const keys=inst==='fiddle'?['traveler','buffalo','susanna']:['susanna','camptown','buffalo']; H.tune=TUNES[keys[(H.ti++)%keys.length]]; H.notes=H.tune.m.split(' '); H.ni=0; H.beat=0; H.chs=H.tune.ch.split(' '); }
    const n=H.notes[H.ni], L=+H.notes[H.ni+1]; const f=noteHz(n); const t=H.next;
    if(inst==='fiddle') fiddleNote(H.bus,f,t,0.09,L*E*0.95); else pianoNote(H.bus,f,t,0.16,L*E);
    if(inst!=='fiddle'){ for(let b=0;b<L;b++){ const beat=H.beat+b; if(beat%2===0){ const ch=chordHz(H.chs[Math.floor(beat/8)%H.chs.length]); const tb=t+b*E; if(beat%4===0) pianoNote(H.bus,ch[0],tb,0.11,E*1.5); else for(const cf of ch.slice(1)) pianoNote(H.bus,cf,tb,0.05,E); } } }
    H.beat+=L; H.next+=L*E; H.ni+=2; if(H.ni>=H.notes.length){ H.tune=null; H.next+=E*6; } } }
function playerSurface(){ const p=player.pos; if((player.fy??player.y)>0.22) return 'wood'; if(Math.abs(p.z-(inHays(p.z)?HOZ:0))<13&&p.x>-122&&p.x<122) return (SS.mud>0.35?'mud':'dirt'); return 'grass'; }
function stepSound(x,z,surf,v,echo){ if(surf==='wood'){ ssBurst(x,z,0.05,0.22*v,'bandpass',1300,1.6,30,echo); ssTone(x,z,140,90,0.07,0.12*v,'sine',30,800); }
  else if(surf==='mud'){ ssBurst(x,z,0.12,0.16*v,'lowpass',380,1.2,25,false); ssTone(x,z,190,70,0.12,0.06*v,'sine',25,500); }
  else if(surf==='dirt'){ ssBurst(x,z,0.07,0.14*v,'lowpass',650,0.8,25,false); } else ssBurst(x,z,0.1,0.07*v,'bandpass',3200,0.6,25,false); }
function updateSoundscape(dt,h,inB){ if(!audOK()) return; if(!SS.on) ssInit(); if(!SS.on) return; const c=SS.c, now=c.currentTime, p=player.pos; const night=typeof nightF==='number'?nightF:0; SS.inB=inB;
  const dust=typeof ATM!=='undefined'?ATM.dust:0, rain=WEATHER.k;
  // wind
  const windV=(0.025+0.08*rain+0.3*dust+0.02*Math.sin(now*0.13)**2)*(inB?0.25:1); SS.wind.g.gain.setTargetAtTime(windV,now,0.6); SS.wind.f.frequency.setTargetAtTime(inB?260:380+220*Math.sin(now*0.21)**2+400*dust,now,0.8);
  SS.revG.gain.setTargetAtTime(inB?0.45:0.0,now,0.3);
  // the halls: music when the musician is at his post, murmur by the size of the crowd
  for(const id in SS.halls){ const H=SS.halls[id], b=PLACES[id].b, lp=b.lampAt; const d=Math.hypot(lp.x-p.x,lp.z-p.z); const inside=inB&&inB.id===id;
    const crowd=NPCS.filter(n=>!n.hidden&&n.tPlace===id&&n.state==='act').length; const muffle=inside?1:(inB?0.25:0.6); const k=Math.pow(clamp(1-d/(inside?60:75),0,1),1.4)*muffle;
    H.g.gain.setTargetAtTime(k*(1+0.7*clamp((h-19)/5,0,1)),now,0.25); H.mf.frequency.setTargetAtTime(inside?9000:(inB?500:1300),now,0.2); H.pan.pan.setTargetAtTime(inside?0:ssPan(lp.x,lp.z),now,0.2);
    const ml=Math.min(1,crowd/12)*0.18; H.mur.g.gain.setTargetAtTime(ml,now,0.5); H.mg.gain.setTargetAtTime(ml*0.4,now,0.5);
    const player_=NPCS.find(n=>n.tPlace===id&&n.state==='act'&&!n.hidden&&n.entry&&(n.entry[3]==='piano'||n.entry[3]==='fiddle')); if(player_&&k>0.01) scheduleMusic(H,player_.entry[3]); else H.next=0; }
  // footsteps: the player's and nearby walkers'
  if(!SS.lastPos) SS.lastPos=p.clone(); const moved=Math.hypot(p.x-SS.lastPos.x,p.z-SS.lastPos.z); SS.lastPos.copy(p);
  if(!RIDE.on&&moved<1){ SS.steps+=moved; const run=PLAYER_SPEED>3.2; if(SS.steps>(run?0.95:0.72)){ SS.steps=0; const surf=playerSurface(); const fx=p.x-Math.sin(player.yaw)*0.2, fz=p.z-Math.cos(player.yaw)*0.2; stepSound(fx,fz,surf,run?1.2:0.9,!!inB); } }
  for(const n of NPCS){ if(n.hidden||n.state!=='walk'||n.mounted) { SS.npcSteps.delete(n); continue; } const q=n.g.position; const d=Math.hypot(q.x-p.x,q.z-p.z); if(d>14) continue; const last=SS.npcSteps.get(n); if(last){ const m=Math.hypot(q.x-last.x,q.z-last.z); last.acc+=m; last.x=q.x; last.z=q.z; if(last.acc>0.7){ last.acc=0; const surf=(n.y>0.22)?'wood':(Math.abs(q.z-(inHays(q.z)?HOZ:0))<13?(SS.mud>0.35?'mud':'dirt'):'grass'); stepSound(q.x,q.z,surf,0.55,!!inB); } } else SS.npcSteps.set(n,{x:q.x,z:q.z,acc:0}); }
  // beds: crickets at night, meadowlarks at dawn, coyotes far off, cattle near the herds
  const T=SS.t; const out=!inB; const tick=(k,lo,hi)=>{ T[k]=(T[k]??Math.random()*hi)-dt; if(T[k]<0){ T[k]=lo+Math.random()*(hi-lo); return true; } return false; };
  if(night>0.55&&out&&rain<0.3&&dust<0.2&&tick('cr',0.25,1.1)){ const a=Math.random()*PI*2, r=4+Math.random()*14; const x=p.x+Math.cos(a)*r, z=p.z+Math.sin(a)*r; for(let i=0;i<3;i++) ssTone(x,z,4300+Math.random()*300,4200,0.022,0.03,'sine',25,9000,i*0.055); }
  if(h>5.4&&h<9&&out&&rain<0.3&&tick('lark',7,18)){ const a=Math.random()*PI*2, r=25+Math.random()*40; const x=p.x+Math.cos(a)*r, z=p.z+Math.sin(a)*r; ssTone(x,z,2500,3100,0.22,0.06,'sine',90,8000,0); ssTone(x,z,2300,2200,0.1,0.05,'sine',90,8000,0.26); ssTone(x,z,2900,2400,0.32,0.06,'sine',90,8000,0.4); ssTone(x,z,3300,2600,0.18,0.05,'sine',90,8000,0.78); }
  if(night>0.7&&tick('coy',50,150)){ const a=Math.random()*PI*2; const x=p.x+Math.cos(a)*180, z=p.z+Math.sin(a)*180; ssTone(x,z,480,900,0.8,0.05,'sine',260,3000,0); ssTone(x,z,900,640,1.4,0.045,'sine',260,3000,0.8); for(let i=0;i<4;i++) ssTone(x,z,1100,800,0.12,0.03,'sine',260,3000,2.4+i*0.18); }
  if(tick('moo',4,11)){ let best=null,bd=130; for(const a of ANIMALS){ if(a.kind!=='cow') continue; const d=a.g.position.distanceTo(p); if(d<bd){ bd=d; best=a; } } if(best){ const q=best.g.position; ssTone(q.x,q.z,150,105,1.0+Math.random()*0.6,0.09,'sawtooth',140,650,0); ssTone(q.x,q.z,152,108,1.0,0.05,'sawtooth',140,500,0.02); } }
}
