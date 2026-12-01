/* =================== renderer =================== */
const store = {get(k,d){try{const v=localStorage.getItem('bluestem_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}}, set(k,v){try{localStorage.setItem('bluestem_'+k,JSON.stringify(v))}catch(e){}}};
const GFXLEVEL = (()=>{ let raw=null; try{ raw=localStorage.getItem('bluestem_gfx'); const v=JSON.parse(raw??'null'); if(v===false) return 'fast'; if(v==='epic'||v==='ultra'||v==='full'||v==='fast') return v; }catch(e){ if(raw!==null) return 'ultra'; } return 'epic'; })();
const FULLGFX = GFXLEVEL!=='fast', ULTRA = GFXLEVEL==='ultra'||GFXLEVEL==='epic', EPIC = GFXLEVEL==='epic';
const GRASSK = EPIC?2:1;
const settings = { shadows: store.get('shadows', true), sharp: store.get('sharp2', 2), look: store.get('look', 1) };
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
function applySharp(){ const pr=[1,1.5,2][settings.sharp]; renderer.setPixelRatio(Math.min(devicePixelRatio||1, pr)); renderer.setSize(innerWidth, innerHeight); }
$('wrap').appendChild(renderer.domElement);
const canvas = renderer.domElement;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(68, innerWidth/innerHeight, 0.05, 1200);
camera.rotation.order = 'YXZ';
applySharp();
addEventListener('resize', ()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); applySharp(); });
