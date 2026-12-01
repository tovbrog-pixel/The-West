/* =================== WARES: commodities you can buy, carry, use, give and sell, priced town by town =================== */
const WARES={
  coffee:{name:"Arbuckle's coffee, a pound",short:'coffee',wt:0.5,use:'Drinking a cup sobers you up.'},
  tobacco:{name:'Plug tobacco',short:'a plug of tobacco',wt:0.2,use:'A welcome gift to most men.'},
  whiskey:{name:'Whiskey, a quart bottle',short:'a bottle of whiskey',wt:1.3,use:'Drink it, give it to a hunter or drover, or sell it at the camp.'},
  calico:{name:'Calico, five yards',short:'five yards of calico',wt:1.0,use:'A welcome gift to most women; milliners and housekeepers buy it.'},
  provisions:{name:'Provisions, flour and bacon',short:'a sack of provisions',wt:16,use:'Hunters going out on the range pay well for them.'},
  oats:{name:'Oats, a feed bag',short:'a feed bag of oats',wt:4,use:'Feed your horse so she is fresh in the morning without boarding.'},
  liniment:{name:"Horse liniment",short:'a bottle of liniment',wt:0.3,use:'Rub it on a lame horse to cure her.'},
  robe:{name:'Buffalo robe, tanned',short:'a buffalo robe',wt:5,use:'Sleep out under it anywhere at night. Sells high back East and in Bluestem.'},
  hidecow:{name:'Green cow hide',short:'a cow hide',wt:22,use:'Hollis pays best for prime cow hides at Hays City.'},
  lantern:{name:'Tin lantern and coal oil',short:'a lantern',wt:1.5,use:'Light it on the range at night. You can see, and anything out there can see you.'},
  hidebull:{name:'Green bull hide',short:'a bull hide',wt:38,use:'Heavy. Hollis at Hays City buys them, for less than a cow hide.'}
};
const INV={coffee:0,tobacco:0,whiskey:0,calico:0,provisions:0,oats:0,liniment:0,robe:0,hidecow:0,hidebull:0,lantern:0,gifts:{}};
function invWeight(){ let w=0; for(const k in WARES) w+=INV[k]*WARES[k].wt; return Math.round(w*10)/10; }
function invCap(){ const H=HORSE; return 25+((H.own&&!H.stolen&&!H.boarded&&!H.ship)?55:0); }
// who sells, who buys, at what base price in cents
const MARKET=[
  {ids:['greenbaum','hannah'],place:'merc',sells:{coffee:35,tobacco:50,calico:60,provisions:300,lantern:75},buys:{robe:700,hidecow:200,hidebull:160}},
  {ids:['coombs'],place:'drug',sells:{liniment:40}},
  {ids:['beck'],place:'livery',sells:{oats:15}},
  {ids:['pettibone','keane'],place:'bullshead',sells:{whiskey:150}},
  {ids:['bishop'],place:'millinery',buys:{calico:85}},
  {ids:['hhollis','hekdahl'],place:'h_rath',sells:{coffee:55,tobacco:75,calico:90,provisions:420,robe:400,lantern:100},buys:{hidecow:250,hidebull:200}},
  {ids:['hfenn'],place:'h_drug',sells:{liniment:60}},
  {ids:['htully'],place:'h_livery',sells:{oats:25}},
  {ids:['hrourke'],place:'h_shamrock',sells:{whiskey:200}},
  {ids:['hannie'],place:'h_cafe',buys:{coffee:45,provisions:380}},
  {ids:['hgibbs'],place:'h_hotel',buys:{calico:110}},
  {ids:['hsawyer','hbram'],place:'hcamp',buys:{whiskey:300,coffee:60,tobacco:80,provisions:450}}
];
function priceOf(k,base,id){ const d=curDay(); let f=1;
  const tie={coffee:"Coffee, Arbuckle's, per lb.",tobacco:'Tobacco, plug',calico:'Calico, per yard',provisions:'Flour, per 100 lbs.'}[k];
  if(tie&&PRICES.items[tie]&&(id==='greenbaum'||id==='hannah')){ const b=PRICEBASE.find(p=>p[0]===tie); if(b) f=PRICES.items[tie]/b[1]; }
  else { const R=mulberry32(d*131+[...(k+id)].reduce((a,c)=>a+c.charCodeAt(0),0)); f=0.9+R()*0.2; }
  if((k==='robe'||k==='hidecow'||k==='hidebull')&&id.startsWith('h')) f*=HAYSW.price/250;
  f*=priceTilt(id)*seasonPrice(k); const c=base*f; return c>=100?Math.round(c/5)*5:Math.max(1,Math.round(c)); }
function giftName(n){ const nm=n.p.name; return /^(Mr\.|Mrs\.|Miss|Dr\.|Col\.|Capt\.|Don|Doña|Officer|Marshal|Reverend|Professor|[A-Z]\.) /.test(nm)?nm:nm.split(' ')[0]; }
function goodsButtons(n,btn){ const id=n.p.id;
  for(const m of MARKET){ if(!m.ids.includes(id)) continue; const here=m.place==='hcamp'?(n.tPlace==='hcamp'&&!n.hidden):at(n,m.place); if(!here) continue;
    for(const [k,b] of Object.entries(m.sells||{})){ const c=priceOf(k,b,id); if(PURSE.c<c||invWeight()+WARES[k].wt>invCap()) continue; btn('Buy '+WARES[k].short+', '+money(c),()=>{ if(spend(c,'Bought '+WARES[k].short)){ INV[k]++; talkSay(n,pick(['There you are.','Anything else?','Pleasure doing business.'])); } }); }
    for(const [k,b] of Object.entries(m.buys||{})){ if(!INV[k]) continue; const c=priceOf(k,b,id); btn('Sell '+WARES[k].short+', '+money(c),()=>{ if(!INV[k]) return; INV[k]--; earn(c,'Sold '+WARES[k].short+' to '+n.p.name); talkSay(n,k==='robe'?"A fine robe. They sell in Chicago faster than I can get them.":k==='whiskey'?"Now that is the right kind of freight. Obliged.":"I can use that. Here is your money."); }); } }
  // gifts: one a day to anybody; tobacco to men, calico to women, whiskey to the rough trade
  const v=voiceOf(n), d=curDay(), woman=!!n.p.look.dress, given=INV.gifts[id]===d;
  if(given||n.hidden||n.p.look.child||n.p.cheyenne||n.p.noGift) return;
  const give=(k,label,reply,after)=>{ if(!INV[k]) return; btn(label,()=>{ INV[k]--; INV.gifts[id]=d; giftRival(id); (n.mem=n.mem||{}).gift=d; addFact('deed',{what:'gave '+n.p.name+' '+WARES[k].short,giverId:id,town:n.p.town||'bluestem'}); talkSay(n,reply); if(after) after(); }); };
  if(!woman) give('tobacco','Give '+giftName(n)+' a plug of tobacco',v==='law'?"Obliged. Don't think it buys you anything with the law, mind.":"Well now. That is neighborly. Obliged to you.");
  if(woman) give('calico','Give '+n.p.name.replace(/^(Mrs\.|Miss) /,'').split(' ')[0]+' five yards of calico',"Oh, how pretty. You shouldn't have. I will make it up into something.");
  if(['drover','soldier','outlaw','plain'].includes(v)&&!woman) give('whiskey','Give '+giftName(n)+' a bottle of whiskey',v==='outlaw'?"Now there is a man who understands. I won't forget it.":"You are a gentleman and a scholar.",()=>{ if(v==='outlaw'){ REP.outlaw+=1; } }); }
// using what you carry, from the journal
function goodsUses(){ const L=[], H=HORSE, near=horseNear(8); const p=player.pos;
  if(INV.coffee) L.push(['Drink a cup of coffee',()=>{ INV.coffee--; DRINK.lvl=Math.max(0,DRINK.lvl-1.2); toast('Black coffee, strong enough to float a horseshoe. Your head clears.'); toastT=4; }]);
  if(INV.whiskey) L.push(['Drink from the whiskey bottle',()=>{ INV.whiskey--; DRINK.lvl=Math.min(3,DRINK.lvl+1.6); toast('You pull the cork and take a long swallow. Then another.'); toastT=4; }]);
  if(INV.oats&&near&&!H.mounted) L.push(['Feed oats to '+H.name,()=>{ INV.oats--; H.stam=1; H.blown=false; H.fedDay=curDay(); H.hungry=false; toast(H.name+' eats every grain and noses the bag for more. She will be fresh in the morning.'); toastT=4; refreshPaceLabel(); }]);
  if(INV.liniment&&near&&H.lame&&!H.mounted) L.push(['Rub liniment on '+H.name+"'s leg",()=>{ INV.liniment--; H.lame=false; toast('You work the liniment into the swollen leg. She stands square on it again.'); toastT=4; refreshPaceLabel(); }]);
  const h=curHour(); if(INV.robe&&!inBuildingAny()&&!HORSE.mounted&&!RIDE.on&&(h>=19||h<5)) L.push(['Sleep out under the buffalo robe',()=>sleepOut()]);
  lanternUse(L); return L; }
function sleepOut(){ openJournal(false); $('fade').style.opacity=1; const t=townOf(player.pos.z), oz=t==='hays'?HOZ:0, inTown=Math.abs(player.pos.z-oz)<45&&player.pos.x>-130&&player.pos.x<130;
  setTimeout(()=>{ const d=curDay(); gameMin=(curHour()>=6.5?d+1:d)*1440+6.5*60; NPCS.forEach(n=>n.snap()); DRINK.lvl=0; if(inTown) addFact('sleptout',{town:t,w:5}); toast(inTown?'You sleep rolled in the robe in the lee of a building. A dog sniffs you at dawn, and so do the early risers.':'You sleep rolled in the robe under the stars. Coyotes sing you to sleep. It is cold at dawn.'); toastT=6; setTimeout(()=>{ $('fade').style.opacity=0; },400); },700); }
function goodsHTML(){ let h='<h4>Carrying '+invWeight()+' of '+invCap()+' kg'+(invCap()>25?' (saddlebags on your horse)':'')+'</h4>'; let any=false;
  for(const [k,g] of Object.entries(WARES)){ if(!INV[k]) continue; any=true; h+='<p class="hand"><b>'+INV[k]+' × '+g.name+'</b>. '+g.use+'</p>'; }
  if(!any) h+='<p class="hand">Nothing in your pack. Greenbaum, Rath & Hollis, the druggists, the liveries and the saloons sell goods; prices differ between Bluestem and Hays City.</p>';
  if(invWeight()>25) h+='<p class="hand">You are carrying more than you can walk easily with. On foot you go slowly.</p>';
  h+='<div id="useRow"></div>'; return h; }
function goodsBind(){ const row=$('useRow'); if(!row) return; for(const [label,fn] of goodsUses()){ const b=document.createElement('button'); b.textContent=label; b.onclick=()=>{ fn(); if($('journal').style.display==='block') drawJournal(); }; row.appendChild(b); } }
