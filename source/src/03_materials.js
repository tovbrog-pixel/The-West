/* =================== materials =================== */
const MATS=[];
const BUMP=1.2;
function lam(color, map=null, uvs=0.5, opts={}){ let m; if(FULLGFX){ const o=Object.assign({color,map,roughness:0.9,metalness:0},opts); if(map&&o.bump!==false&&!o.transparent){ o.bumpMap=map; o.bumpScale=o.bumpScale??BUMP; } delete o.bump; m=new THREE.MeshStandardMaterial(o); } else { const o=Object.assign({color,map},opts); for(const k of ['roughness','metalness','bump','bumpScale']) delete o[k]; m=new THREE.MeshLambertMaterial(o); } m.userData.uvs=uvs; MATS.push(m); return m; }
const M = {
  weather: lam(0x9f9585,T.planks), weather2: lam(0x8a7f70,T.planks), pine: lam(0xd8b98c,T.planks),
  white: lam(0xefeadf,T.clap,0.5), red: lam(0x914030,T.planks), green: lam(0x627a55,T.clap,0.5), ochre: lam(0xcaa462,T.clap,0.5),
  blue: lam(0x8a9aa6,T.clap,0.5), tan: lam(0xd2bb94,T.clap,0.5), sage: lam(0xa9b29a,T.clap,0.5), rose: lam(0xc9a49a,T.clap,0.5),
  trim: lam(0xf4f0e6), trimG: lam(0x3f5236), trimR: lam(0x7a2a1e), trimB: lam(0x2f3a4a), trimY: lam(0xd6b25a),
  brick: lam(0xffffff,T.brick,0.6), floor: lam(0xb39470,T.planks,0.6), floorDk: lam(0x8a7055,T.planks,0.6), boardwalk: lam(0xa89a86,T.planks,0.6),
  shingle: lam(0x8c806e,T.shingle,0.45), tin: lam(0x9aa0a3), dirtFloor: lam(0x8c7658,T.dirt,0.25), stone: lam(0x9a9284),
  dark: lam(0x4e3622,T.planks,1.2), mahog: lam(0x5a2618,T.planks,1.2), oak: lam(0x93683c,T.planks,1.2), walnut: lam(0x3e2818,T.planks,1.2),
  iron: lam(0x2b2b2d), ironL: lam(0x55575a), brass: lam(0xc49b45,null,0.5,{emissive:0x1c1200}), copper: lam(0xa8643a),
  glass: FULLGFX?new THREE.MeshStandardMaterial({color:0x8aa2ac, transparent:true, opacity:0.38, roughness:0.04, metalness:0.1, emissive:0xffb060, emissiveIntensity:0, depthWrite:false, envMapIntensity:1.6}):new THREE.MeshLambertMaterial({color:0x92a9b2, transparent:true, opacity:0.32, emissive:0xffb060, emissiveIntensity:0, depthWrite:false}),
  lampGlass: lam(0xfff0cc,null,0.5,{emissive:0xffc070, emissiveIntensity:0}),
  coal: lam(0x401000,null,0.5,{emissive:0xff5a10, emissiveIntensity:1.6}),
  fireGlow: lam(0xff8a20,null,0.5,{emissive:0xff7a10, emissiveIntensity:2}),
  hay: lam(0xd4bd76,T.straw,1), canvas: lam(0xe4dac2), canvasD: lam(0xc9bc9c), leather: lam(0x7e4c28), leatherD: lam(0x4a2c18),
  paper: lam(0xf2ecdc), black: lam(0x161616), mirror: lam(0xb9c2c6,null,0.5,{emissive:0x22272a}),
  wpRed: lam(0xffffff,T.paper1,0.5), wpGreen: lam(0xffffff,T.paper2,0.5), plaster: lam(0xffffff,T.plaster,0.5),
  checks: lam(0xffffff,T.checks,1.4), felt: lam(0x2c5a34), velvet: lam(0x7a1f24), plush: lam(0x8a2228), water: lam(0x41606a,null,0.5,{emissive:0x0a1418}),
  board: lam(0x23302a), chalk: lam(0xe8e8e0), rug: lam(0xffffff,T.rug,0.33), pole: lam(0xffffff,T.pole,1),
  bark: lam(0x5b4a3a,T.planks,0.8), leaf: lam(0x7f8a45), leaf2: lam(0x96984f), cream: lam(0xe8dcc0), soot: lam(0x1c1a18),
  rail: lam(0x4a4644), tie: lam(0x5a4a3a,T.planks,1), ballast: lam(0x857a6a,T.dirt,0.4), cloth1: lam(0x6a3f5a), cloth2: lam(0x3f5a7a), cloth3: lam(0xb88a4a), cloth4: lam(0x7a6a3a)
};
if(FULLGFX){ const S=(m,r,me)=>{ m.roughness=r; m.metalness=me; }; S(M.brass,0.32,0.85); S(M.iron,0.5,0.6); S(M.ironL,0.45,0.65); S(M.tin,0.35,0.8); S(M.copper,0.38,0.85); S(M.mirror,0.05,1.0); M.mirror.color.setHex(0xd8dde0); S(M.mahog,0.45,0); S(M.walnut,0.55,0); S(M.oak,0.65,0); S(M.dark,0.7,0); S(M.water,0.08,0.1); S(M.lampGlass,0.3,0); S(M.leather,0.55,0); S(M.leatherD,0.55,0); S(M.felt,0.98,0); S(M.velvet,0.95,0); S(M.plush,0.95,0); S(M.rail,0.45,0.7); S(M.board,0.85,0); S(M.trim,0.75,0); S(M.trimG,0.7,0); S(M.trimR,0.7,0); S(M.trimB,0.7,0); S(M.trimY,0.6,0.2); }
M.glass.userData.uvs=0.5; M.glass.userData.noShadow=true; MATS.push(M.glass);
const GOODS = [0xa63a2a,0x2f5a8a,0xc9a040,0x4a6a3a,0x8a5a3a,0xd8d0b8,0x6a3a6a,0x2a2a2a,0xb87a3a,0x7a8a9a].map(c=>lam(c,null,0.5));
const BOTTLES = [0x3d5a2a,0x5a3a1a,0x8aa0a0,0x6a2a1a,0x2a3a5a].map(c=>lam(c,null,0.5,{emissive:c, emissiveIntensity:0.08, roughness:0.08, metalness:0.2}));
const HATCOL = [0xc9b8a0,0x7a4a5a,0x3a4a6a,0xe8e0d0,0x5a6a4a,0x9a6a8a].map(c=>lam(c));
