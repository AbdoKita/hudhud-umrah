// Only a pointer to the last activity is new. The original saves remain authoritative.
const playableWorlds=Object.freeze({umrah:journey,prayer:prayerWorld.journey,prophets:prophets.journey,seerah:seerah.journey,hijra:hijra.journey})
const worldEnabled=id=>Object.hasOwn(playableWorlds,id)
window.homeHub=(()=>{
 const homePage=$('home'),hub=document.createElement('div'),C=hubCopy
 const ids=['umrah','prayer','prophets','madinah','aqsa','seerah','hijra','akhlaq']
 const available=ids.filter(worldEnabled)
 const text=k=>k==='tales'?(english?'Stories':'الحدوتة'):L(C[k]),worldName=k=>L(C.worldsList[ids.indexOf(k)]),number=n=>english?String(n):digits(n)
 const memory='fitra.home.1',get=k=>{try{return JSON.parse(childProfiles.storage.getItem(k))||{}}catch{return {}}}
 const data=get(memory)
 let session=0
 const write=()=>{try{childProfiles.storage.setItem(memory,JSON.stringify(data))}catch{}}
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
  delete data.trip;data.at=i;data.last=id;data.completed=finished;write()
 }
 function pause(){
  if(session){data.ms=(data.ms||0)+Math.max(0,Date.now()-session);session=0;write()}
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden)pause()
  else if(homePage.hidden&&!pop.open)session=Date.now()
 })
 addEventListener('pagehide',pause)
 const stats=id=>gameFor(id)?.summary().completed||0
 const total=()=>available.reduce((s,id)=>s+gameFor(id).summary().stars,0)
 const emblems={
 tales:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20M5 9L9 10M15 10L19 9M5 13L9 14M15 14L19 13',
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
 const heading=['worlds','tales','discover','passport','adult']
 const installBox=$('installBox')
 hub.id='hub';homePage.append(hub);homePage.classList.add('hubMode')
 const currentName=()=>playerChoice.current()
 function refresh(){
  const {id,i}=last(),names=Object.keys(players)
  const at=names.indexOf(currentName()),returning=at>=0&&!!data.last&&!!list(id)[i]
  // The child's own first name (typed by the child, kept on this device only) wins over the character's name.
  const own=window.childName?.get()||''
  const name=returning?text('welcomeBack')+' '+(own||tr(players[names[at]].label))+(english?'! ':'، ')+text('continueHere')+' '+L(list(id)[i])+(english?'?':'؟'):own?L(identityCopy.hi)+own+'!':L(C.greeting[at<0?4:at])
  const newPlayer=!data.last&&!saved()&&!total()&&!prayer().wudu
  hub.dir=english?'ltr':'rtl'
  hub.innerHTML='<header id="hubTop"><img id="hubLogo" alt="'+text('brand')+'" src="'+$('fitraLogo').src+'">'+
   '<div class="hubMeter"><span class="allStars">'+svg('star')+L(progressLabels.all)+' '+number(total())+'</span></div>'+
   '<button class="ui-btn ui-icon" id="hubOptions" aria-expanded="false" aria-label="'+text('options')+'">'+svg('options')+'</button></header>'+
   '<div class="hubCore"><div class="hubPicture"><div id="hubArt"></div></div><div class="hubAction">'+
   '<h1>'+L([C.header[0],C.bird[1]])+' <strong>'+L([C.bird[0],C.header[1]])+'</strong></h1><span class="hubBrand">'+text('brand')+'</span>'+
   '<div class="hubHello"><button id="hubWelcome" class="ui-btn"><img src="'+originalBird+'" alt=""><span aria-live="polite"></span></button><button id="hubMyName" class="ui-btn ui-secondary">'+L(identityCopy.name)+'</button></div>'+ 
   button('hubPlay','play','play','ui-primary ui-big')+
   '<span id="hubLast">'+(newPlayer?worldName('umrah'):worldName(id)+' · '+L(list(id)[i]))+'</span></div></div>'+
   '<nav id="hubNav">'+heading.map(k=>button('hub-'+k,k,k)).join('')+'</nav>'
  $('hubNav').before(installBox)
  $('hubPlay').onclick=()=>openIslands(true)
  const greet=$('hubWelcome'),bubble=greet.querySelector('span')
  bubble.textContent=name
  $('hubMyName').onclick=()=>childName.open()
  let restoreName
  greet.onclick=()=>{
   clearTimeout(restoreName)
   bubble.textContent=L(playHelp.helloTip)
   greet.classList.add('hello')
   if(!calmJourney())greet.querySelector('img').animate([{transform:'rotate(-12deg)'},{transform:'translateY(-7px) rotate(9deg)'},{transform:'none'}],460)
   if(returning&&english)hudhudLine(text('welcomeBack'),826)
   else if(own)childName.say()
   else speak(L(C.greeting[at<0?4:at]),false,welcome[english?'en':'ar'][at<0?4:at])
   restoreName=setTimeout(()=>{greet.classList.remove('hello');bubble.textContent=name},2600)
  }
  $('hubOptions').onclick=()=>settings(!document.body.classList.contains('hubSettings'))
  $('hub-tales').onclick=()=>{
   try{sessionStorage.setItem('tales.muted',sound?'0':'1')}catch{}
   stopEffects();speak('')
   location.assign('tales/islamona/index.html')
  }
  $('hub-worlds').onclick=()=>homeHub.worlds()
  $('hub-discover').onclick=discover
  $('hub-passport').onclick=()=>dashboard(false)
  $('hub-adult').onclick=()=>parentGate(()=>dashboard(true))
  window.dailyMission?.refresh()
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
 // Read current best flags without exposing the writable save.
 function completedLevels(){
  return available.flatMap(world=>{
   const levels=({umrah:umrahWorld,prayer:prayerWorld,prophets:prophetsWorld,seerah:seerahWorld,hijra:hijraWorld})[world].levels
   const {stages}=gameFor(world).summary()
   return levels.flatMap((entry,index)=>{
    const {flags,stars}=stages[index]
    if(!(flags&1))return []
    return [{world,level:entry.id,index,title:L(list(world)[index]),stars,flags}]
   })
  })
 }
 function collection(scroll=0){
  const cards=completedLevels()
  const shelf=cards.map((c,i)=>'<button data-print="'+i+'">'+stagePrint(c.level)+'<strong>'+c.title+'</strong><small>'+worldName(c.world)+' · '+number(c.stars)+' ★</small></button>').join('')
  const medals='<div class="firstKeepsake">'+svg('day')+text('teacherMedals')+' · '+number(window.teachFamily?.count()||0)+'</div>'
  modal(text('albumTitle'),button('albumBack','passport','passport')+medals+(cards.length?'<div class="illustratedGrid">'+shelf+'</div>':'<p>'+text('emptyAlbum')+'</p>'),'hubPanel')
  $('albumBack').onclick=()=>dashboard(false)
  $('content').scrollTop=scroll
  for(const b of pop.querySelectorAll('[data-print]'))b.onclick=()=>{
   const c=cards[Number(b.dataset.print)],top=$('content').scrollTop
   gameFor(c.world).illustrated(c.index,()=>{speak('');collection(top)})
  }
 }
 function dashboard(adult){
  const reviews=practiceCards.count(),medals=window.teachFamily?.count()||0
  const agePicker=adult?'<fieldset class="agePicker"><legend>'+L(ageCopy.title)+'</legend><div dir="ltr">'+
   ageBands.map((v,i)=>'<button data-age="'+v+'" aria-pressed="'+(ageBand()===v)+'">'+L(ageCopy.options[i])+'</button>').join('')+
   '</div><small role="status">'+L(ageCopy.descriptions[ageBands.indexOf(ageBand())])+'</small></fieldset>':''
  const rows=available.map(id=>{
   const g=gameFor(id),size=list(id).length
   const missing=list(id).filter((v,i)=>g&&(g.flags(i)&1)&&!(g.flags(i)&2)).map(L)
   return '<button class="ui-btn ui-secondary hubTrack" data-shelf="'+id+'" data-world="'+id+'"><b>'+worldName(id)+'</b><span dir="auto">'+L(progressLabels.stages)+' '+progressText(stats(id),size)+'</span></button>'+
    (adult&&missing.length?'<small>'+text('help')+' · '+missing.join(' · ')+'</small>':'')
  }).join('')
  modal(text(adult?'adult':'passport'),'<div class="hubScore">'+svg('star')+(english?'Stage stars':'نجوم المراحل')+' '+number(total())+(adult?' · '+number(Math.floor((data.ms||0)/60000))+' '+text('minutes'):'')+'</div>'+
   agePicker+(!adult&&window.wardrobe?'<button class="ui-btn ui-secondary" id="hubCloset">'+wardrobe.icon+L(closetCopy.title)+'</button>':'')+(!adult?button('hubCards','albumTitle','book','ui-secondary'):'')+
   (reviews?button('hubReview','practice','book','ui-primary'):'')+
   (medals?'<div class="firstKeepsake">'+svg('day')+text('teacherMedals')+' · '+number(medals)+'</div>':'')+
   (!adult&&data.firstStar?'<div class="firstKeepsake">'+svg('star')+text('souvenir')+'</div>':'')+
   (!adult?'<h3>'+text('albums')+'</h3>':'')+rows+
   (journey.flags(7)&1?button('hubAward','award','book'):'')+
   (adult?button('hubHelp','guide','book')+'<button class="ui-btn ui-secondary" id="hubNews">'+$('releaseButton').textContent+'</button>'+button('hubReset','again','play')+ '<small>'+$('offlineStatus').textContent+'</small>':'<small>'+text('unlock')+'</small>'),'hubPanel')
  window.hudhudFlight?.passport(adult)
  if(adult){
   visitWelcome.controls()
   const version=document.createElement('small')
   version.id='appVersion'
   const meta=name=>document.querySelector('meta[name="'+name+'"]').content
   const build=document.createElement('bdi')
   build.dir='ltr';build.textContent=meta('app-version')+' ('+meta('game-version')+')'
   version.append(english?'Version ':'الإصدار ',build)
   $('content').append(version)
  }
  for(const b of pop.querySelectorAll('[data-shelf]'))b.onclick=()=>{
   if(!b.isConnected||!pop.open)return
   const g=gameFor(b.dataset.shelf);if(!g)return
   g.showMap();$('j-passport').click()
  }
  for(const b of pop.querySelectorAll('[data-age]'))b.onclick=()=>{
   const index=ageBands.indexOf(b.dataset.age)
   if(index<0||!adult)return
   try{childProfiles.storage.setItem('fitra.ageBand',ageBands[index])}catch{return}
   for(const item of pop.querySelectorAll('[data-age]'))item.setAttribute('aria-pressed',String(item===b))
   pop.querySelector('.agePicker small').textContent=L(ageCopy.descriptions[index])
   chime([523,659])
  }
  if($('hubCloset'))$('hubCloset').onclick=()=>wardrobe.open(()=>dashboard(false))
  if($('hubCards'))$('hubCards').onclick=()=>collection()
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
 function rememberTrip(id,i){
  data.trip={id,i};write()
 }
 function destination(){
  const trip=data.trip
  if(trip?.id==='aqsa')return {id:'aqsa',started:true,title:qudsTrip.title(trip.i)}
  if(trip?.id==='madinah')return {id:'madinah',started:true,title:L([['مسجد قباء','Quba Mosque'],['المسجد النبوي','The Prophet’s Mosque'],['سوق المدينة','Madinah market']][trip.i]||C.worldsList[3])}
  const {id,i}=last()
  return {id,started:!!(data.last||saved()||total()||prayer().wudu),title:L(list(id)[i])}
 }
 function resumeDestination(){
  const {id}=destination()
  if(id==='aqsa')return qudsTrip.go(data.trip.i)
  if(id==='madinah'){madinahTrip.choose();$('cityStop'+data.trip.i)?.click();return}
  play()
 }
 return {destination,resumeDestination,rememberTrip,remember,refresh,leave,worlds,last,firstStar,completedLevels,total}
})()

// Miniature islets drawn here keep the map available offline without loading Three.js.
function openIslands(launch=false){
 const names=hubCopy.worldsList,ids=['umrah','prayer','prophets','madinah','aqsa','seerah','hijra','akhlaq']
 const runs=ids.map(id=>worldEnabled(id)?playableWorlds[id]:null),sizes=[umrahWorld.levels.length,prayerWorld.levels.length,prophetsWorld.levels.length,0,0,seerahWorld.levels.length,hijraWorld.levels.length]
 const label=k=>L(hubCopy[k])
 const activeId=homeHub.destination().id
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
  const progress=r?'<small dir="auto">'+progressText(count,sizes[i])+'</small>':'<small>'+(id==='madinah'?L(cityCopy.preview):id==='aqsa'?L(['جولة الأقصى','Al-Aqsa tour']):label('soon'))+'</small>'
  return '<button data-island="'+i+'" data-world="'+id+'" class="isle" style="left:'+x(slot)+'%;top:'+y(slot)+'px" '+(r||id==='madinah'||id==='aqsa'?'':'data-soon aria-describedby="islandIntro"')+'>'+island(i)+'<span>'+L(names[i])+progress+'</span>'+(activeId===id?'<img src="'+originalBird+'" alt="">':'')+'</button>'
 }).join('')
 modal(label('all'),'<p id="islandIntro" role="status" aria-live="polite">'+label('pick')+'</p><div id="islandScroll"><div id="seaPath">'+route+buttons+'</div></div>','islandPanel')
 const sc=$('islandScroll')
 const demo=document.createElement('button')
 demo.id='visitDemo';demo.className='ui-btn ui-secondary'
 demo.textContent=L(cityCopy.visit)
 demo.onclick=()=>madinahTrip.choose()
 demo.hidden=true;sc.before(demo)
 sc.scrollTop=y(Math.max(0,routeOrder.indexOf(ids.indexOf(activeId))))-sc.clientHeight*.66
 const intro=$('islandIntro')
 let resetMessage
 for(const b of sc.querySelectorAll('button[data-island]'))b.onclick=()=>{
  if(!b.isConnected||!pop.open||!pop.classList.contains('islandPanel'))return
  const k=Number(b.dataset.island)
  if(ids[k]==='madinah'){madinahTrip.choose();return}
  const r=worldEnabled(ids[k])&&ids[k]===b.dataset.world?runs[k]:null
  clearTimeout(resetMessage)
  if(!r){
   intro.textContent=label('building')
   hudhudLine(intro.textContent,821)
   resetMessage=setTimeout(()=>intro.replaceChildren(demo),3600)
   return
  }
  chime()
  r.showMap()
  if($('j-resume'))$('j-resume').onclick=()=>openIslands()
 }
 visitWelcome.map(sc,launch)
}

// Small offline landscape prints. Only architecture, plants, animals and objects.
function stagePrint(id){
 const palette={
  sea:['#5dbad9','#cef6f9','#289cbb','#086385'],night:['#253660','#6e73ac','#55437e','#293252'],
  sand:['#73cbe5','#fff2c2','#f1b86e','#c87546'],garden:['#52bcce','#f9f0b2','#8cbd64','#248369']
 }
 const path=(d,fill,stroke='none',width=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const rect=(x,y,w,h,fill,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>'
 const row=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('')
 const cream='#fff3cf',ink='#222639',gold='#ffcd58',brown='#955131',teal='#08605c'
 const palm=path('M0 0Q1-25 8-45','none',brown,5)+path('M8-44Q-9-61-19-37Q-4-44 6-42Q-10-41-10-23Q1-38 8-40Q25-33 24-25Q28-39 12-44Q21-50 33-42Q25-60 12-48Q10-61 0-60Z',teal)
 const kaaba=path('M-38-58 8-68 39-58V-8L8 3-38-6Z',ink)+path('M8-68 39-58V-8L8 3Z','#414355')+path('M-38-47 8-54 39-46V-41L8-48-38-41Z',gold)+rect(-9,-35,12,25,gold)+rect(-7,-32,8,18,'#bf7c25')
 const arch=path('M-18 0V-43H18V0H11V-18Q11-28 0-34Q-11-28-11-18V0Z',cream)+rect(-20,-45,40,5,gold)+rect(-17,-40,3,40,'#e8bf80')
 const gate=row(3,i=>group((i-1)*34,0,1,arch))+path('M-22-46Q-22-65 0-74Q22-65 22-46Z',teal)+path('M0-74V-81','none',gold,3)
 const hill=path('M-74 0-27-60-17-53-7-68 8-61 47-11 70 0Z','#994e42')+path('M-74 0-27-60-17-53-24-25-8-51-7-68 8-61 0-45 9-36-7-22-18 0Z','#dc8152')
 const star=path('M0-15 4-5 15-4 7 3 9 13 0 8-10 13-7 3-15-4-4-5Z',gold,cream,1.8)
 const drop=path('M0-69C-12-49-31-36-29-21C-27 10 27 10 29-21C31-36 12-49 0-69Z','#00a3d1',cream,4)+path('M-15-29Q-22-17-10-11','none','#b6f4ff',5)
 const boat=path('M-53-28H53L31 0H-28Z',brown)+path('M-39-15H40M0-28V-82','none','#e99550',5)+path('M-5-76-41-34H-5ZM6-68 36-34H6Z',cream)+row(3,i=>dot(i*16-16,-21,3,gold))
 const mosque=gate+row(2,i=>group(i?59:-59,0,.88,rect(-6,-72,12,72,cream)+path('M-8-72 0-94 8-72Z',teal)+rect(-9,-65,18,4,gold)))
 const tile=row(4,i=>row(i+2,j=>rect((j-(i+1)/2)*17-8,i*12-47,16,11,i%2?'#916348':'#bc8461',2)))
 const moon=path('M0-77A35 35 0 1 0 34-27A31 31 0 0 1 0-77',cream)+group(17,-60,.72,star)
 const wheat=path('M0 0V-55','none',brown,3)+row(4,i=>group(0,-11-i*13,1,path('M0 0Q-18-2-13-17Q-2-14 0 0Q18-2 13-17Q2-14 0 0Z',gold,brown,1)))
 const book=path('M0-46Q-18-64-44-58V-5Q-20-10 0 2 20-10 44-5V-58Q18-64 0-46Z',cream,brown,4)+path('M0-45V0','none',brown,3)+group(0,-65,.9,star)
 const scenes={
  ihram:['sand',path('M-17-72-46-51-31-36-26-42-28 0H28L26-42 31-36 46-51 17-72Q0-47-17-72Z','#fffdf5','#bf9459',2)+path('M-24-37 18-68M-12-32 25-58M-25-29H25','none','#a2cece',4)],
  gate:['garden',gate],stone:['night',path('M-28-34Q-16-86 18-69Q46-44 23-12Q2 13-24-7Z','#c0d8e2',cream,4)+path('M-15-25Q-9-60 10-54Q26-40 13-20Q-4-2-15-25Z',ink)],
  tawaf:['sand',kaaba+path('M47-30C100 10-90 19-48-26L-50-12M-48-26-63-24','none',cream,5)],
  zamzam:['garden',drop],hajar:['sand',hill+group(19,1,.54,drop)],
  sai:['garden',group(-48,0,.65,hill)+group(51,0,.74,hill)+path('M-15 0Q16-13-4-32','none',cream,8)],
  trim:['sand',dot(-16,-9,11,teal)+dot(16,-9,11,teal)+dot(-16,-9,6,cream)+dot(16,-9,6,cream)+path('M-11-18 19-72M11-18-19-72','none','#faf8ed',7)+dot(0,-38,4,gold)],
  full:['night',kaaba+group(42,-66,.91,star)],wudu:['sea',drop+row(3,i=>group((i-1)*22,-6,.27,drop))],
  adhan:['sand',mosque],qibla:['night',dot(0,-34,39,cream)+dot(0,-34,33,teal)+path('M-19-12-7-40 20-57 7-28Z',gold)+dot(0,-34,5,cream)],
  nuh:['sea',boat],ibrahim:['night',moon],yusuf:['garden',wheat+group(-26,0,.76,wheat)+group(26,0,.76,wheat)],
  yunus:['sea',path('M-59-15Q-53-62-8-47Q18-45 31-22Q43-50 66-43Q63-31 48-21Q64-20 70-6Q48-1 35-11Q-23 14-59-15Z','#205678')+dot(-39,-29,4,cream)+path('M-21-50Q-31-76-46-64M-17-50Q-15-79 0-70','none',cream,4)],
  musa:['sea',path('M-81 0Q-99-75-37-64Q-12-57-21-38Q-39-63-13 0ZM81 0Q99-75 37-64Q12-57 21-38Q39-63 13 0Z','#237aa2',cream,4)+path('M-18 9 0-40 18 9Z',gold)],
  sulayman:['garden',rect(-43,-59,86,57,cream,6)+path('M-40-56 0-23 40-56','none','#d69947',3)+dot(0,-28,12,'#bc4b43')+group(0,-29,.47,star)],
  all:['night',book],foundations:['sand',tile],elephant:['sand',kaaba+row(3,i=>group(23*i-37,-75-(i%2)*9,1,path('M-8 0Q-5-3 0 2Q5-3 8 0','none',ink,2)))],
  truth:['garden',rect(-38,-48,76,46,brown,7)+rect(-40,-42,80,6,gold)+rect(-7,-39,14,21,gold,3)+dot(0,-30,4,brown)],
  hira:['night',hill+group(24,-63,.89,star)],patience:['garden',path('M0 1V-52M0-14Q-35-16-34-45Q-10-47 0-14M0-30Q5-64 31-63Q36-39 0-30Z',teal,teal,3)],
  makkah:['sand',group(-54,0,.63,arch)+group(54,0,.63,arch)+kaaba],
  thawr:['night',hill+path('M-30 0Q-28-49-4-37Q10-29 17 0Z',ink)],coast:['sea',group(17,-9,.64,boat)+group(-57,0,1.2,palm)],
  masjid:['sand',group(0,0,.81,gate)+group(-54,0,1.15,palm)],brothers:['garden',group(-26,0,.8,palm)+group(18,0,1.12,palm)+group(0,-70,.65,star)],
  migration:['garden',group(0,0,.83,mosque)+path('M-30 21Q27 9 0-3','none',cream,8)]
 }
 const [kind,picture]=scenes[id]||['garden',book],colors=palette[kind]
 const grad='print-'+id
 return '<svg aria-hidden="true" viewBox="0 0 220 142" class="stagePrint"><defs><linearGradient id="'+grad+'" x2="0" y2="1"><stop stop-color="'+colors[0]+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient></defs>'+
 rect(0,0,220,142,'url(#'+grad+')')+dot(174,31,17,cream)+row(4,i=>group(20+i*46,14+i%2*20,.34,star))+
 path('M0 83Q53 63 104 87T220 79V142H0Z',colors[2])+path('M0 111Q59 94 119 112T220 98V142H0Z',colors[3])+
 (kind!=='sea'?group(19,111,.65,palm)+group(192,116,.76,palm):'')+group(110,111,1,picture)+'</svg>'
}

