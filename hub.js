// Only a pointer to the last activity is new. The original saves remain authoritative.
const playableWorlds=Object.freeze({umrah:journey,prayer:prayerWorld.journey,prophets:prophets.journey,seerah:seerah.journey,hijra:hijra.journey})
const worldEnabled=id=>Object.hasOwn(playableWorlds,id)
window.homeHub=(()=>{
 const homePage=$('home'),hub=document.createElement('div'),C=hubCopy
 const ids=['umrah','prayer','prophets','madinah','aqsa','seerah','hijra','akhlaq']
 const available=ids.filter(worldEnabled)
 const text=k=>L(C[k]),worldName=k=>L(C.worldsList[ids.indexOf(k)]),number=n=>english?String(n):digits(n)
 const memory='fitra.home.1',get=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
 const data=get(memory)
 let session=0
 const write=()=>{try{localStorage.setItem(memory,JSON.stringify(data))}catch{}}
 const list=id=>id==='hijra'?hijraWorld.text.levels:id==='seerah'?seerahWorld.text.levels:id==='prophets'?prophetsWorld.text.levels:id==='prayer'?C.prayer:journeyText.levels
 const gameFor=id=>worldEnabled(id)?playableWorlds[id]:null
 const prayer=()=>get('fitra.prayer.1')
 function last(){
  let id=data.last
  if(!available.includes(id)){
   const old=saved()
   id=old&&old.stage!=='choose'?'umrah':prayer().wudu?'prayer':prophets.journey.total()?'prophets':'umrah'
  }
  const run=gameFor(id)
  let i=run?.current()||0
  if(id==='umrah'){
   const state=saved()
   if(state&&state.stage!=='done'&&!state.run?.pending)i=state.run?.i??umrahWorld.levels.findIndex(l=>l.steps.includes(state.stage))
  }else if(id===data.last&&Number.isInteger(data.at)&&run?.unlocked(data.at)&&!data.completed)i=data.at
  return {id,i:Math.max(0,Math.min(list(id).length-1,i))}
 }
 function remember(id,i=0,finished=false){
  if(!worldEnabled(id))return
  if(!session&&!document.hidden)session=Date.now()
  data.at=i;data.last=id;data.completed=finished;write()
 }
 function pause(){
  if(session){data.ms=(data.ms||0)+Math.max(0,Date.now()-session);session=0;write()}
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)pause()
  else if(homePage.hidden&&!pop.open)session=Date.now()
 })
 addEventListener('pagehide',pause)
 const stats=id=>{const g=gameFor(id);return list(id).filter((l,i)=>g?g.flags(i)&1:prayer().completed?.[prayerWorld.levels[i].id]).length}
 const total=()=>available.reduce((s,id)=>s+(gameFor(id)?.total()||0),0)
 const streak=()=>Math.max(...available.map(id=>gameFor(id)?.streak()||0))
 const emblems={
 worlds:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20Z',
 discover:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16.8 7.2l-2.9 6.7-6.7 2.9 2.9-6.7Z',
 passport:'M5 2h13a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm10.7 8a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 1 1 7.6 0ZM9 10h6m-7 7h8',
 adult:'M14 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M11.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM16 5a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 5 5v1',
 options:'M9.5 2h5l.6 2.6 2 .9 2.4-1 2.4 4.3-2 1.7v3l2 1.7-2.4 4.3-2.4-1-2 .9-.6 2.6h-5l-.6-2.6-2-.9-2.4 1-2.4-4.3 2-1.7v-3l-2-1.7 2.4-4.3 2.4 1 2-.9ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0Z',
 star:'M12 2l3 6.3 7 1-5 5 .9 7-5.9-3.2-6 3.2 1-7-5-5 7-1Z',
 day:'M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2ZM3 9h18M7 2v4M17 2v4M8 15l3 3 5-6'
 }
 const svg=k=>emblems[k]?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k==='star'?'#ffcd35':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+ '<path d="'+emblems[k]+'"/></svg>':icon(k)
 const button=(id,key,ico,kind='ui-secondary')=>'<button id="'+id+'" class="ui-btn '+kind+'">'+svg(ico)+text(key)+'</button>'
 const heading=['worlds','discover','passport','adult']
 const installBox=$('installBox')
 hub.id='hub';homePage.append(hub);homePage.classList.add('hubMode')
 const currentName=()=>playerChoice.current()
 function refresh(){
  const {id,i}=last(),names=Object.keys(players)
  const at=names.indexOf(currentName()),name=L(C.greeting[at<0?4:at])
  const newPlayer=!data.last&&!saved()&&!total()&&!prayer().wudu
  hub.dir=english?'ltr':'rtl'
  hub.innerHTML='<header id="hubTop"><img id="hubLogo" alt="'+text('brand')+'" src="'+$('fitraLogo').src+'">'+
   '<div class="hubMeter"><span title="'+text('stars')+'">'+svg('star')+number(total())+'</span><span title="'+text('days')+'">'+svg('day')+number(streak())+'</span></div>'+
   '<button class="ui-btn ui-icon" id="hubOptions" aria-expanded="false" aria-label="'+text('options')+'">'+svg('options')+'</button></header>'+
   '<div class="hubCore"><div class="hubPicture"><div id="hubArt"></div></div><div class="hubAction">'+
   '<h1>'+L([C.header[0],C.bird[1]])+' <strong>'+L([C.bird[0],C.header[1]])+'</strong></h1><span class="hubBrand">'+text('brand')+'</span>'+
   '<button id="hubWelcome" class="ui-btn"><img src="'+originalBird+'" alt="">'+name+'</button>'+
   button('hubPlay','play','play','ui-primary ui-big')+
   '<span id="hubLast">'+(newPlayer?worldName('umrah'):worldName(id)+' · '+L(list(id)[i]))+'</span></div></div>'+
   '<nav id="hubNav">'+heading.map(k=>button('hub-'+k,k,k)).join('')+'</nav>'
  $('hubNav').before(installBox)
  $('hubPlay').onclick=play
  $('hubWelcome').onclick=()=>{if(!sound)setSound(true);speak(name,false,welcome[english?'en':'ar'][at<0?4:at])}
  $('hubOptions').onclick=()=>settings(!document.body.classList.contains('hubSettings'))
  $('hub-worlds').onclick=()=>homeHub.worlds()
  $('hub-discover').onclick=discover
  $('hub-passport').onclick=()=>dashboard(false)
  $('hub-adult').onclick=()=>parentGate(()=>dashboard(true))
 }
 function settings(open){
  document.body.classList.toggle('hubSettings',open)
  $('hubOptions')?.setAttribute('aria-expanded',String(open))
 }
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('#tools,#hubOptions,#installBox'))settings(false)},true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')settings(false)})
 function play(){
  const {id,i}=last()
  settings(false);chime()
  if(id==='prayer')return prayerWorld.resume(i)
  if(id==='prophets')return prophets.begin(i)
  if(id==='hijra')return hijra.begin(i)
  if(id==='seerah')return seerah.begin(i)
  if(saved()?.run?.pending&&i>0&&journey.unlocked(i))return start(false,i)
  start()
 }
 function discover(){
  modal(text('discover'),button('hubTour','fly','map')+button('hubPano','pano','pano')+button('hubPhotos','photo','book'),'hubPanel')
  $('hubTour').onclick=destinations;$('hubPano').onclick=()=>tours();$('hubPhotos').onclick=()=>photoBook(0)
 }
 function dashboard(adult){
  const reviews=practiceCards.count(),medals=window.teachFamily?.count()||0
  const rows=available.map(id=>{
   const g=gameFor(id),size=list(id).length
   const missing=list(id).filter((v,i)=>g&&(g.flags(i)&1)&&!(g.flags(i)&2)).map(L)
   return '<button class="ui-btn ui-secondary hubTrack" data-shelf="'+id+'" data-world="'+id+'"><b>'+worldName(id)+'</b><span dir="auto">'+progressText(stats(id),size)+'</span></button>'+
    (adult&&missing.length?'<small>'+text('help')+' · '+missing.join(' · ')+'</small>':'')
  }).join('')
  modal(text(adult?'adult':'passport'),'<div class="hubScore">'+svg('star')+number(total())+' '+text('stars')+(adult?' · '+number(Math.floor((data.ms||0)/60000))+' '+text('minutes'):'')+'</div>'+
   (reviews?button('hubReview','practice','book','ui-primary'):'')+
   (medals?'<div class="firstKeepsake">'+svg('day')+text('teacherMedals')+' · '+number(medals)+'</div>':'')+
   (!adult&&data.firstStar?'<div class="firstKeepsake">'+svg('star')+text('souvenir')+'</div>':'')+
   (!adult?'<h3>'+text('albums')+'</h3>':'')+rows+
   (journey.flags(7)&1?button('hubAward','award','book'):'')+
   (adult?button('hubHelp','guide','book')+'<button class="ui-btn ui-secondary" id="hubNews">'+$('releaseButton').textContent+'</button>'+button('hubReset','again','play')+ '<small>'+$('offlineStatus').textContent+'</small>':'<small>'+text('unlock')+'</small>'),'hubPanel')
  for(const b of pop.querySelectorAll('[data-shelf]'))b.onclick=()=>{
   if(!b.isConnected||!pop.open)return
   const g=gameFor(b.dataset.shelf);if(!g)return
   g.showMap();$('j-passport').click()
  }
  if($('hubReview'))$('hubReview').onclick=()=>practiceCards.open(()=>dashboard(adult))
  if($('hubAward'))$('hubAward').onclick=certificate
  if(adult){
   $('hubHelp').onclick=parentGuide
   $('hubReset').onclick=()=>$('restart').click()
   $('hubNews').onclick=()=>{pop.close();$('releaseButton').click()}
  }
 }
 const welcome={ar:['voice/ar380.mp3','voice/ar381.mp3','voice/ar382.mp3','voice/ar383.mp3','voice/ar384.mp3'],en:['voice/en380.mp3','voice/en381.mp3','voice/en382.mp3','voice/en383.mp3','voice/en384.mp3']}
 const leave=()=>{pause();settings(false);queueMicrotask(refresh)}
 new MutationObserver(()=>{
  if(homePage.hidden){settings(false);if(!session)session=Date.now()}
  else{pause();refresh()}
 }).observe(homePage,{attributes:true,attributeFilter:['hidden']})
 new MutationObserver(()=>{if(!homePage.hidden)refresh()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 // Story players remember their world and stage directly, even after a language change.
 new MutationObserver(()=>{
  if(!pop.open)return
  pause()
  if(pop.classList.contains('j-summary')&&pop.dataset.world===data.last&&!data.completed){data.completed=true;write()}
  if(pop.classList.contains('j-map')){
   const gate=pop.querySelector('.j-gate')
   if(gate&&!gate.querySelector('.toIslands')){
    gate.innerHTML=button('toIslands','worlds','worlds','ui-primary toIslands')
    $('toIslands').onclick=()=>{home();worlds()}
   }
  }
 }).observe($('content'),{childList:true})
 pop.addEventListener('close',()=>{if(!pop.open&&pop.classList.contains('islandPanel'))speak('')})
 pop.addEventListener('close',()=>{if(!pop.open&&homePage.hidden&&!document.hidden)session=Date.now()})
 refresh()
 function worlds(){openIslands()}
 function firstStar(ready){
  if(data.firstStar||data.last||saved()||total()||prayer().wudu||currentName())return false
  const scene=document.createElement('section')
  scene.id='firstSky';scene.dir=english?'ltr':'rtl'
  scene.innerHTML='<img class="skyBrand" src="'+$('fitraLogo').src+'" alt="'+text('brand')+'">'+
   '<button id="starSkip">'+text('skipStar')+'</button><div class="skyPlay">'+
   '<img class="skyBird" src="'+originalBird+'" alt=""><button id="firstStar" aria-label="'+text('touchStar')+'">'+
   '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="starSun" x1="0" y1="0" x2="0.3" y2="1"><stop stop-color="#fff8a8"/><stop offset=".53" stop-color="#ffdb47"/><stop offset="1" stop-color="#ffab18"/></linearGradient></defs><path fill="url(#starSun)" stroke="#fffbe1" stroke-width="6" stroke-linejoin="round" d="M60 9 76 41 112 46 86 72 92 108 60 91 28 108 34 72 8 46 44 41Z"/><path d="M48 55 59 33" stroke="#fffbe1" stroke-width="6" stroke-linecap="round"/></svg></button></div>'+
   '<p role="status">'+text('touchStar')+'</p>'
  document.body.append(scene)
  const star=$('firstStar'),skip=$('starSkip')
  const leave=()=>{scene.remove();ready()}
  skip.onclick=leave
  star.onclick=()=>{
   if(star.disabled)return
   star.disabled=skip.disabled=true;data.firstStar=true;write()
   scene.classList.add('found');scene.querySelector('p').textContent=text('firstWin')
   burstFrom(star,26);chime([523,659,784,1047])
   speak(L(C.greeting[4]),false,welcome[english?'en':'ar'][4])
   setTimeout(leave,1200)
  }
  return true
 }
 return {remember,refresh,leave,worlds,last,firstStar}
})()

// Miniature islets drawn here keep the map available offline without loading Three.js.
function openIslands(){
 const names=hubCopy.worldsList,ids=['umrah','prayer','prophets','madinah','aqsa','seerah','hijra','akhlaq']
 const runs=ids.map(id=>worldEnabled(id)?playableWorlds[id]:null),sizes=[umrahWorld.levels.length,prayerWorld.levels.length,prophetsWorld.levels.length,0,0,seerahWorld.levels.length,hijraWorld.levels.length]
 const label=k=>L(hubCopy[k])
 const activeId=homeHub.last().id
 const places=[
  '<path fill="#26374b" d="M61 46l38-11 41 11v45l-41 12-38-12Z"/><path fill="#101e32" d="M99 57l41-11v45l-41 12Z"/><path fill="#53657b" d="M61 46l38-11 41 11-41 12Z"/><path fill="#ffc954" d="M61 55l38 12 41-12v7L99 74 61 62Zm49 22 12-4v19l-12 4Z"/>',
  '<path fill="#ffc669" d="M52 94V57h79v37Z"/><path fill="#e67b36" d="M49 59l16-22h55l16 22Z"/><path fill="#fff1b3" d="M77 97V62l20-20 20 20v35Z"/><path d="M76 61l21-21 21 21" stroke="#0b7768" stroke-width="7" fill="none"/><path d="M87 97V78a10 10 0 0 1 20 0v19Z" fill="#85432f"/><path d="M59 69h10v12H59zm66 0h10v12h-10Z" fill="#22868d"/><path d="M138 84V35h10v49Z" fill="#fff9cf"/><path d="M137 36l6-18 7 18" fill="#008f84"/><path d="M139 48h8" stroke="#ffc441" stroke-width="7"/>',
  '<path d="M50 82h104l-20 21H71Z" fill="#9a4c27"/><path d="M50 82h104M62 92h79" stroke="#ffbf54" stroke-width="6"/><path d="M99 24v59" stroke="#733926" stroke-width="5"/><path d="M94 29L55 73h39Zm11 6 39 38h-39Z" fill="#fffcde"/><path d="M101 22l27 6-27 8Z" fill="#ff5a50"/><path d="M62 102q10-8 20 0t20 0 20 0 20 0" stroke="#4de3f4" fill="none" stroke-width="6"/>',
  '<path fill="#ffefcc" d="M53 97V68h95v29ZM56 67V34h8v35m76-1V27h7v44"/><path d="M78 68c0-33 24-29 24-47 0 18 24 14 24 47Z" fill="#06845e"/><path d="M55 34l5-14 5 14m74-7 5-16 5 16" fill="#ffbf36"/><path stroke="#916245" stroke-width="10" d="M70 82v15m20-15v15m20-15v15m20-15v15"/>',
  '<path d="M54 73l23-13h47l22 13v24H54Z" fill="#147fbd"/><path d="M79 64V51h44v13" fill="#ffedaf"/><path d="M72 54a29 29 0 0 1 58 0Z" fill="#ffbc17"/><path d="M101 18v9M56 75h88M60 94h81" stroke="#ffe282" stroke-width="4"/><path fill="#1c4d85" d="M92 96V86a9 9 0 0 1 18 0v10Z"/>',
  '<path d="M41 94l40-60 12 17 18-25 46 68Z" fill="#a95636"/><path d="M41 94l40-60-8 59m14 1 24-68 7 66" fill="#f8b258"/><path d="M95 94l7-18 15-3 12 21Z" fill="#633c33"/>',
  '<path d="M41 94q16-57 33-42t31 2q14-32 29-13l29 53Z" fill="#ce8452"/><path fill="#614040" d="M85 94l9-23 18-8 18 31Z"/><circle cx="71" cy="26" r="15" fill="#ffce50"/>',
  '<path fill="#f34c73" d="M100 100 60 60C40 25 89 12 100 42 111 12 160 25 140 60Z"/><path d="M81 37Q70 40 71 50" fill="none" stroke="#ffbbc6" stroke-width="7" stroke-linecap="round"/>'
 ]
 function island(i){
  return '<svg class="islet" viewBox="0 0 200 136" aria-hidden="true"><ellipse cx="100" cy="108" rx="93" ry="24" fill="#ecfffc85"/><ellipse cx="100" cy="102" rx="87" ry="25" fill="#237a8c"/><ellipse cx="100" cy="98" rx="87" ry="25" fill="#ffd285"/><ellipse cx="100" cy="93" rx="83" ry="23" fill="#43a958"/><ellipse cx="100" cy="90" rx="80" ry="21" fill="#99e669"/><ellipse cx="100" cy="90" rx="55" ry="13" fill="#fff0ab"/>'+
   [-1,1].map((d,j)=>'<g transform="translate('+(100+d*62)+' '+(j?94:99)+') scale('+(j?.68:.95)+')"><path d="M0 0Q-4-17 4-38" stroke="#995428" stroke-width="6" fill="none"/><path d="M4-36Q-17-55-23-29Q-9-37 3-32Q-16-30-11-13Q-1-29 5-32Q20-30 22-18Q29-42 7-37Q24-48 27-39Q20-60 5-41Q-4-59-16-49Z" fill="#007851"/><path d="M1-34Q0-66 21-55Q6-48 6-34" fill="#6ac841"/></g>').join('')+places[i]+'</svg>'
 }
 const y=i=>1130-i*144,x=i=>[37,63,37,63][i%4]
 const line=ids.map((_,i)=>i?'C'+x(i-1)+' '+(y(i)+72)+' '+x(i)+' '+(y(i)+72)+' '+x(i)+' '+y(i):'M'+x(0)+' '+y(0)).join(' ')
 const route='<svg class="hubTrail" viewBox="0 0 100 1260" preserveAspectRatio="none"><path d="'+line+'"/><path d="'+line+'"/></svg>'
 // Keep the stable indexes for names, progress and artwork. Only the route changes.
 const routeOrder=ids.map((_,i)=>i).sort((a,b)=>Number(!!runs[b])-Number(!!runs[a]))
 const buttons=routeOrder.map((i,slot)=>{
  const id=ids[i]
  const r=runs[i],count=r?Array.from({length:sizes[i]},(_,j)=>r.flags(j)&1).reduce((a,b)=>a+b,0):0
  const progress=r?'<small dir="auto">'+progressText(count,sizes[i])+'</small>':'<small>'+label('soon')+'</small>'
  return '<button data-island="'+i+'" data-world="'+id+'" class="isle" style="left:'+x(slot)+'%;top:'+y(slot)+'px" '+(r?'':'data-soon aria-describedby="islandIntro"')+'>'+island(i)+'<span>'+L(names[i])+progress+'</span>'+(activeId===id?'<img src="'+originalBird+'" alt="">':'')+'</button>'
 }).join('')
 modal(label('all'),'<p id="islandIntro" role="status" aria-live="polite">'+label('pick')+'</p><div id="islandScroll"><div id="seaPath">'+route+buttons+'</div></div>','islandPanel')
 const sc=$('islandScroll')
 sc.scrollTop=y(Math.max(0,routeOrder.indexOf(ids.indexOf(activeId))))-sc.clientHeight*.66
 const intro=$('islandIntro')
 let resetMessage
 for(const b of sc.querySelectorAll('button[data-island]'))b.onclick=()=>{
  if(!b.isConnected||!pop.open||!pop.classList.contains('islandPanel'))return
  const k=Number(b.dataset.island)
  const r=worldEnabled(ids[k])&&ids[k]===b.dataset.world?runs[k]:null
  clearTimeout(resetMessage)
  if(!r){
   intro.textContent=label('building')
   speak(intro.textContent)
   resetMessage=setTimeout(()=>{intro.textContent=label('pick')},3600)
   return
  }
  chime()
  r.showMap()
  if($('j-resume'))$('j-resume').onclick=openIslands
 }
}
