/* =================== The ticket window: walk up and the agent comes to serve you =================== */
const WINDOWS=[
 {key:'bluestem',agent:'mulroney',place:'depot',spot:'ticket',pub:'ticketF',from:'telegraph',name:'Mr. Mulroney',
  greet:["Morning. Where are you bound?","Help you? The westbound's at eleven and the eastbound at half past five.","Ticket, is it? Name your town."],
  info:"Westbound at eleven in the morning: Ellsworth a dollar seventy, Hays City three sixty, and through to Denver twenty-seven sixty. You change nothing; she runs all night past Hays and gets in about half past nine. Eastbound at half past five for Salina, a dollar ninety-five, and on to Kansas City. Be on the platform when she's in; she stands half an hour and waits for nobody."},
 {key:'hays',agent:'hpruitt',place:'h_depot',spot:'ticket',pub:'ticketF',from:'telegraph',name:'Mr. Pruitt',
  greet:["Afternoon. Going east or west?","Ticket? Bluestem's east, Denver's west, and nothing in between worth the fare.","What can I do for you?"],
  info:"Eastbound for Bluestem at half past one, three dollars sixty. Westbound for Denver at twenty past three, twenty-four dollars. It's eighteen hours to Denver: supper at Fort Wallace, Kit Carson in the night, breakfast at a section house. A Pullman berth is two dollars more from the porter, and your back will thank you."},
 {key:'denver',agent:'jagent',place:'jstation',spot:'jagent',pubXZ:[17.6,2],from:'jdesk',name:'Mr. Fenwick',
  greet:["Good day. Eastbound, is it?","The window's open. Where to?","Yes, sir. What can I do for you?"],
  info:"One train east a day: she comes in at half past four and leaves at five. Hays City twenty-four dollars, Bluestem twenty-seven sixty through. Supper at a section house, Kit Carson late, Fort Wallace in the small hours, Hays before noon. The Denver Pacific runs north to Cheyenne for the Union Pacific, if you're going farther than Kansas."}];
const WIN={};
function winPub(W){ if(W.pubAbs) return W.pubAbs; if(W.pubXZ) return {x:W.pubXZ[0],z:JZ+W.pubXZ[1]}; const s=PLACES[W.place]&&PLACES[W.place].spots[W.pub]; return s?{x:s.x,z:s.z}:null; }
function updateWindows(dt){ const p=player.pos;
  for(const W of WINDOWS){ const S=WIN[W.key]=WIN[W.key]||{}; const pub=winPub(W); if(!pub) continue; const n=npcById(W.agent); if(!n) continue;
    const d=Math.hypot(p.x-pub.x,p.z-pub.z); const atWin=d<1.4&&Math.abs(player.y-(n.y||0))<1.0;
    if(atWin&&!S.serving&&!talkNPC){ if(n.hidden){ if(!S.shut){ S.shut=true; toast('The window is shut. A card in it reads: BACK DIRECTLY.'); toastT=4; } continue; }
      const inOffice=n.tPlace===W.place&&(n.tSpot===W.from||n.tSpot===W.spot);
      if(!inOffice){ if(!S.away){ S.away=true; toast(W.name+' is out on the platform. He sells tickets there too, or you can wait for him here.'); toastT=5; } continue; }
      S.serving=true; S.opened=false; S.t=0; if(n.tSpot!==W.spot){ ovr(n,gameMin,gameMin+40,W.place,W.spot,'stand',"At the ticket window."); n.ovrW=n.ovr[n.ovr.length-1]; n.entryKey=null; toast(W.name+' looks up, sets down his pen and comes to the window.'); toastT=4; } }
    if(!atWin&&d>2.2){ S.shut=false; S.away=false; }
    if(S.serving){ S.t+=dt; const arrived=n.tSpot===W.spot&&n.state==='act'&&Math.hypot(n.g.position.x-pub.x,n.g.position.z-pub.z)<2.2;
      if(arrived&&!S.opened&&atWin&&!talkNPC){ S.opened=true; openTalk(n); talkSay(n,pick(W.greet)); }
      // walk away and he goes back to his desk
      if(d>3.0||S.t>240){ S.serving=false; if(n.ovrW){ n.ovrW.to=gameMin; n.ovrW=null; n.entryKey=null; } } } } }
function windowButtons(n,btn){ const W=WINDOWS.find(w=>w.agent===n.p.id); if(!W||n.tSpot!==W.spot) return; btn('Ask about the trains',()=>talkSay(n,W.info)); }
