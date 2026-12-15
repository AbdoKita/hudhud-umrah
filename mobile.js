'use strict'
const mobile=(()=>{
 const isPhone=!!(navigator.userAgentData?.mobile||/Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent)||
  (navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<=1024))
 const lowPower=isPhone&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||4)<=4)
 const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const standalone=matchMedia('(display-mode: standalone)')
 const nativeApp=document.documentElement.classList.contains('native-app')||window.Capacitor?.isNativePlatform?.()===true
 const hosted=!nativeApp&&/^https?:$/.test(location.protocol)&&!!document.querySelector('link[rel="manifest"]')
 const canInstall=hosted&&window.isSecureContext&&window.top===window
 const byId=id=>document.getElementById(id)
 let deferred,installed=false,ready,queued=false,activeVoice=0
 function showInstall(){
  const b=byId('installGame')
  const enabled=canInstall&&!installed&&!standalone.matches&&!navigator.standalone
  b.hidden=!(enabled&&(apple||deferred))
  const help=byId('installHelp')
  if(help)help.hidden=!(enabled&&!apple&&!deferred&&/Android|Chrome|Edg\//i.test(navigator.userAgent))
 }
 window.addEventListener('beforeinstallprompt',event=>{
  if(!canInstall)return
  event.preventDefault();deferred=event;showInstall()
 })
 window.addEventListener('appinstalled',()=>{installed=true;deferred=null;showInstall()})
 standalone.addEventListener?.('change',showInstall)
 window.addEventListener('pageshow',showInstall)

 function promptVoice(kind){
  const copy=kind==='ios'?mobileCopy.ios:mobileCopy.offline+'. '+mobileCopy.more
  speak(tr(copy),false,mobileVoice[english?'en':'ar'][kind])
  activeVoice=voiceId
 }
 const glyph=type=>'<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+
  ({share:'M15 18H7v25h34V18h-8M24 30V4M14 14 24 4l10 10',add:'M6 13q0-7 7-7h22q7 0 7 7v22q0 7-7 7H13q-7 0-7-7zM24 14v20M14 24h20',finish:'M7 24l11 11L41 12'})[type]+'"/></svg>'
 const mascot=()=>'<img class="appBird" alt="" src="'+byId('speak').querySelector('img').src+'">'
 async function install(){
  if(apple){
   const steps=['share','add','finish'].map((item,i)=>'<li><b>'+(english?i+1:digits(i+1))+'</b>'+glyph(item)+'<span>'+mobileCopy[item]+'</span></li>').join('')
   modal(mobileCopy.install,'<div class="phoneHelp">'+mascot()+'<p>'+mobileCopy.ios+'</p></div><ul class="iosSteps">'+steps+'</ul>','iosHelp')
   promptVoice('ios');return
  }
  if(!deferred)return
  const event=deferred
  deferred=null;showInstall()
  try{await event.prompt();const result=await event.userChoice;if(result.outcome==='accepted')installed=true}catch{}finally{showInstall()}
 }
 function offline(){
  if(navigator.onLine!==false)return false
  modal(mobileCopy.offline,'<div class="phoneHelp">'+mascot()+'<p>'+mobileCopy.more+'</p></div><button class="aqua" id="savedPhotos">'+mobileCopy.local+'</button>','offline')
  byId('savedPhotos').onclick=()=>photoBook(free?places[free.key].city:0)
  promptVoice('offline')
  return true
 }
 function loadModels(){
  if(typeof landmarkData!=='undefined')return Promise.resolve()
  if(!ready)ready=new Promise((resolve,reject)=>{
   const el=document.createElement('script')
   el.src='landmarks.js'
   el.onload=()=>typeof landmarkData!=='undefined'?resolve():reject(new Error('Missing models'))
   el.onerror=reject
   document.head.append(el)
  }).catch(e=>{ready=null;throw e})
  return ready
 }
 function whenReady(fn){
  if(queued)return
  queued=true
  modal(mobileCopy.loading,mascot(),'modelsLoading')
  const token=byId('content').firstElementChild
  const pending=()=>pop.open&&token.isConnected
  loadModels().then(()=>{
   queued=false
   if(pending()){pop.close();fn()}
  },()=>{
   queued=false
   if(!pending())return
   modal(mobileCopy.fail,'<button id="retryModels">'+mobileCopy.retry+'</button>')
   byId('retryModels').onclick=()=>whenReady(fn)
  })
 }
 const version=Number(document.querySelector('meta[name="game-version"]')?.content)
 const newsKey='fitra.news.'+location.pathname.replace(/index\.html$/,'')
 const sw=hosted&&window.isSecureContext&&navigator.serviceWorker
 let registration,checking=false,lastCheck=0,state='',pending=null,newer=false,applying=false
 let applyTimer=0,retry=false,reloading=false,resumed=false
 // A tap on the update button survives one reload if the old worker is still busy.
 const applyKey=newsKey+'.apply'
 const watched=new WeakSet()
 function atHome(){return !byId('home').hidden&&!pop.open&&!document.hidden}
 function renderRelease(){
  const button=byId('releaseButton'),el=byId('offlineStatus')
  const available=!!pending||newer||retry||applying
  button.hidden=false
  button.classList.toggle('hasRelease',available)
  button.disabled=applying
  button.setAttribute('aria-busy',String(applying))
  button.setAttribute('aria-live','polite')
  button.querySelector('span').textContent=jt(applying?'newsLoading':retry?'newsRetry':available?'newsReady':'newsTitle')
  const status=applying?'newsLoading':available?'newsLater':state
  el.hidden=!status
  if(available)queueMicrotask(prompt)
  el.dataset.state=status
  el.textContent=!status?'':status.startsWith('news')?jt(status):tr(mobileCopy[status])
 }
 let offered=false
 function prompt(){
  if(applying||reloading||offered||!(pending||newer||retry)||document.hidden||byId('home').hidden||byId('firstSky'))return
  if(pop.open&&!pop.classList.contains('islandPanel'))return
  if(document.querySelector('dialog[open]:not(#popup)'))return
  if((pending||newer)&&!retry&&!resumed){
   if(pop.open)pop.close()
   if(atHome()){activateRelease();return}
  }
  offered=true
  const d=document.createElement('dialog')
  d.id='releasePrompt';d.dir=english?'ltr':'rtl';d.setAttribute('aria-labelledby','releaseTitle')
  d.innerHTML=mascot()+'<h2 id="releaseTitle">'+(english?'Update ready!':'التحديث جاهز!')+'</h2><p>'+(english?'Your progress stays on this device.':'تقدّمك محفوظ على الجهاز ده.')+'</p><button class="sunrise" id="applyNow">'+(english?'Update now':'حدّث دلوقتي')+'</button><button id="laterUpdate">'+(english?'Later':'بعدين')+'</button>'
  document.body.append(d);d.showModal()
  d.onclose=()=>d.remove()
  byId('laterUpdate').onclick=()=>d.close()
  byId('applyNow').onclick=()=>{
   d.close()
   if(pop.open)pop.close()
   activateRelease()
  }
  visitWelcome.send('update')
 }
 function showState(name){state=name;renderRelease()}
 function releaseNotes(upgraded=false){
  if(!atHome())return
  const rows=[[originalBird,'newsUpdates'],['','newsVoice']]
  if(!nativeApp)rows.push(['','newsMap'])
  const body=rows.map(([src,key])=>'<li>'+(src?'<img src="'+src+'" alt="">':icon('map'))+'<span>'+jt(key)+'</span></li>').join('')
  modal(jt(upgraded?'newsUpdated':'newsTitle'),'<div class="releaseNum">'+jt('newsVersion')+' '+(english?version:digits(version))+'</div><ul>'+body+'</ul><div class="releaseActions"><button id="readNews">'+icon('sound')+jt('newsListen')+'</button><button class="sunrise" id="doneNews">'+icon('play')+jt('newsPlay')+'</button></div>','releaseNotes')
  const feature=document.createElement('li');feature.textContent=english?'Explore 3D tours from the map and fly with Hudhud. New updates apply automatically when you return to the map.':'استكشف الجولات ثلاثية الأبعاد من الخريطة وطير مع هُدهُد. التحديثات الجديدة بتشتغل تلقائي لما ترجع للخريطة.'
  if(nativeApp)feature.textContent=english?'App updates come from Google Play.':'تحديثات التطبيق بتوصلك من Google Play.'
  pop.querySelector('ul').prepend(feature)
  byId('doneNews').onclick=()=>pop.close()
  if(sw){
   const check=document.createElement('button')
   check.id='manualUpdate';check.textContent=english?'Check for updates':'افحص تحديث اللعبة'
   check.onclick=()=>location.assign('./refresh.html')
   pop.querySelector('.releaseNum').after(check)
  }
  if(nativeApp)byId('readNews').hidden=true
  byId('readNews').onclick=()=>{
   if(!sound)setSound(true)
   hudhudLine(rows.map(([,key])=>jt(key)).join(' '),837)
   activeVoice=voiceId
  }
 }
 function confirmReload(){
  if(!applying||!newer||reloading||!atHome())return
  reloading=true
  clearTimeout(applyTimer)
  // Let the applying state paint first, even when another tab already activated the update.
  setTimeout(()=>{if(atHome())location.reload();else reloading=false},300)
 }
 function resumeFromHome(){
  try{
   sessionStorage.setItem(applyKey,JSON.stringify({version,time:Date.now()}))
   reloading=true;clearTimeout(applyTimer);location.reload();return true
  }catch{reloading=false;resumed=true;return false}
 }
 function activateRelease(){
  if(!atHome()||applying)return
  if(!pending&&!newer&&!retry){releaseNotes();return}
  try{sessionStorage.removeItem(newsKey)}catch{}
  const manualRetry=retry&&resumed&&registration?.waiting?.state==='installed'
  applying=true;retry=false;renderRelease()
  const hub=byId('hub')
  if(hub)hub.inert=true
  const banner=document.createElement('div')
  banner.id='updateProgress';banner.setAttribute('role','status')
  banner.textContent=jt('newsLoading');document.body.append(banner)
  // Release voices first: open media requests can keep the old worker busy.
  try{speak('')}catch{}
  for(const media of [narrationAudio,...document.querySelectorAll('audio,video')]){
   try{if(media){media.pause();media.removeAttribute('src');media.load()}}catch{}
  }
  // If even the resumed request timed out, an explicit retry starts with a
  // fresh client. Never schedule another automatic reload on a resumed page.
  if(manualRetry&&resumeFromHome())return
  let requested=null,requestedAt=0,started=Date.now(),resent=false
  function poll(){
   if(!applying||reloading)return
   if(newer){confirmReload();return}
   const worker=registration?.waiting||pending
   if(worker?.state==='installed'&&worker!==requested){
    try{worker.postMessage({type:'APPLY_RELEASE'});requested=worker;requestedAt=Date.now()}catch{}
   }
   // Still waiting: reload once. The new worker keeps its request and this page finishes it.
   if(requested?.state==='installed'&&!resumed&&Date.now()-requestedAt>=4000&&atHome()){
    if(resumeFromHome())return
   }
   // One bounded resend covers a message lost while the worker was waking.
   if(resumed&&!resent&&requested?.state==='installed'&&Date.now()-requestedAt>=1500){
    resent=true
    try{requested.postMessage({type:'APPLY_RELEASE'})}catch{}
   }
   // Don't keep the outgoing worker busy with version messages while it
   // needs to become idle. controllerchange will identify the new one.
   if(worker?.state!=='installed')identifyController()
   if(!worker&&!registration?.installing&&Date.now()-started<1000)checkRelease(true)
   if(Date.now()-started>15000){
    applying=false;retry=true;pending=registration?.waiting||null
    if(hub)hub.inert=false
    banner.remove();showState('newsInterrupted')
    return
   }
   applyTimer=setTimeout(poll,800)
  }
  poll()
 }
 function identifyController(){
  const worker=sw.controller
  if(!worker)return
  const channel=new MessageChannel()
  channel.port1.onmessage=event=>{
   channel.port1.close()
   if(worker!==sw.controller||!(event.data>version))return
   newer=true;pending=null
   if(applying)confirmReload()
   else renderRelease()
  }
  try{worker.postMessage({type:'RELEASE_VERSION'},[channel.port2])}catch{channel.port1.close();return}
  setTimeout(()=>channel.port1.close(),5000)
 }
 function watch(worker){
  if(!worker||watched.has(worker))return
  watched.add(worker)
  const changed=()=>{
   if(worker.state==='installing')showState(sw.controller?'newsLoading':'wait')
   if(worker.state==='installed'&&sw.controller&&sw.controller!==worker){
    pending=worker;retry=false;renderRelease()
   }
   if(worker.state==='redundant'){
    if(pending===worker)pending=null
    if(!registration.waiting&&!registration.installing)showState(sw.controller?'newsInterrupted':'nosave')
   }
   if(worker.state==='activated'){showState('ready');identifyController()}
  }
  worker.addEventListener('statechange',changed);changed()
 }
 async function checkRelease(force=false){
  if(!sw||checking||(applying&&!force)||navigator.onLine===false)return
  if(!force&&Date.now()-lastCheck<15000)return
  checking=true;lastCheck=Date.now()
  try{
   if(!registration){
    registration=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'})
    registration.addEventListener('updatefound',()=>watch(registration.installing))
   }
   if(registration.active&&!registration.installing&&!registration.waiting)await registration.update()
   watch(registration.waiting);watch(registration.installing)
   if(registration.active&&!registration.installing&&!registration.waiting)showState('ready')
   identifyController()
  }catch{showState(sw.controller?'newsInterrupted':'nosave')}
  finally{checking=false}
 }
 function register(){
  pop.addEventListener('close',()=>setTimeout(prompt,0))
  new MutationObserver(()=>queueMicrotask(prompt)).observe(byId('home'),{attributes:true,attributeFilter:['hidden']})
  document.addEventListener('visibilitychange',prompt)
  if(!sw)return
  sw.addEventListener('controllerchange',identifyController)
  sw.addEventListener('message',e=>{if(e.data?.type==='SHOW_NOTICE'&&(atHome()||pop.open&&pop.classList.contains('islandPanel'))){if(e.data.kind==='update'){offered=false;checkRelease(true);prompt()}else if(atHome())openIslands(true)}})
  window.addEventListener('online',()=>checkRelease(true))
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkRelease(true)})
  window.addEventListener('pageshow',()=>{confirmReload();checkRelease(true)})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)confirmReload()})
  pop.addEventListener('close',confirmReload)
  const onMap=()=>!document.hidden&&!byId('home').hidden&&(!pop.open||pop.classList.contains('islandPanel'))
  new MutationObserver(()=>{if(onMap()){prompt();checkRelease()}}).observe(pop,{attributes:true,attributeFilter:['open','class']})
  setInterval(()=>{if(onMap()&&!pending&&!newer)checkRelease()},60000)
  showState(sw.controller?'ready':'wait')
  if(navigator.onLine===false&&!sw.controller)showState('nosave')
  if(navigator.onLine===false)sw.getRegistration('./').then(r=>{
   if(r?.waiting){registration=r;watch(r.waiting)}
  }).catch(()=>{})
  checkRelease(true)
  let resume=0
  try{resume=JSON.parse(sessionStorage.getItem(applyKey));sessionStorage.removeItem(applyKey)}catch{}
  if(resume?.version===version&&Date.now()-resume.time<120000){
   resumed=true;offered=true
   let tries=0
   const again=()=>{
    if(applying||reloading)return
    if(registration&&atHome()&&(pending||newer||registration.waiting)){pending??=registration.waiting;activateRelease();return}
    if(tries++<40)setTimeout(again,500)
   }
   setTimeout(again,500)
   return
  }
  try{
   const old=Number(sessionStorage.getItem(newsKey))
   if(old&&version>old&&atHome()){
    sessionStorage.removeItem(newsKey)
    releaseNotes(true)
   }
  }catch{}
 }
 // Unlock the same element used for later, automatically timed narration on phones.
 function prime(){
  if(!sound||!narrationAudio.paused||narrationAudio.currentSrc)return
  const AC=window.AudioContext||window.webkitAudioContext
  if(AC)try{ctx??=new AC();ctx.resume().catch(()=>{})}catch{}
  if(!isPhone&&!apple)return
  const sample=new Uint8Array(124),v=new DataView(sample.buffer)
  for(const [i,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])for(let j=0;j<s.length;j++)sample[i+j]=s.charCodeAt(j)
  for(const [i,x] of [[4,116],[16,16],[24,8000],[28,8000],[40,80]])v.setUint32(i,x,true)
  for(const [i,x] of [[20,1],[22,1],[32,1],[34,8]])v.setUint16(i,x,true)
  sample.fill(128,44)
  narrationAudio.src='data:audio/wav;base64,'+btoa(String.fromCharCode(...sample))
  narrationAudio.play().catch(()=>{})
 }
 function init(){
  byId('releaseButton').onclick=activateRelease
  new MutationObserver(renderRelease).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  renderRelease()
  byId('installGame').querySelector('span').textContent=mobileCopy.install
  const help=document.createElement('button')
  help.id='installHelp';help.hidden=true
  help.innerHTML=glyph('add')+'<span>'+playHelp.installHelp[0]+'</span>'
  help.onclick=()=>modal(mobileCopy.install,'<div class="phoneHelp">'+mascot()+'<p>'+playHelp.manual[0]+'</p></div>','iosHelp')
  byId('installGame').after(help)
  byId('installGame').onclick=install;showInstall()
  document.addEventListener('touchend',prime,{capture:true,once:true,passive:true})
  document.addEventListener('click',prime,{capture:true,once:true})
  pop.addEventListener('close',()=>{if(activeVoice&&activeVoice===voiceId)speak('');activeVoice=0})
  document.addEventListener('click',e=>{
   const a=e.target.closest('a[href]')
   if(a&&navigator.onLine===false&&/^(?:[a-z0-9-]+\.)*(360riyadh\.com|aljazeera\.com)$/i.test(a.hostname)){
    e.preventDefault();e.stopPropagation();offline()
   }
  },true)
  window.addEventListener('offline',()=>{if(pop.open&&byId('pano'))offline()})
 }
 function afterWelcome(){
  // Defer the model bundle and offline prefetch until after the menu has painted.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   loadModels().catch(()=>{})
   register()
   if(!resumed)visitWelcome.start()
  }))
 }
 return {prompt,init,afterWelcome,isPhone,lowPower,whenReady,offline}
})()
