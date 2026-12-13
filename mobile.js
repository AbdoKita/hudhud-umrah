'use strict'
const mobile=(()=>{
 const isPhone=!!(navigator.userAgentData?.mobile||/Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent)||
  (navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<=1024))
 const lowPower=isPhone&&((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||4)<=4)
 const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 const standalone=matchMedia('(display-mode: standalone)')
 const hosted=/^https?:$/.test(location.protocol)&&!!document.querySelector('link[rel="manifest"]')
 const canInstall=hosted&&window.isSecureContext&&window.top===window
 const byId=id=>document.getElementById(id)
 let deferred,installed=false,ready,queued=false,activeVoice=0
 function showInstall(){
  const b=byId('installGame')
  b.hidden=!(canInstall&&!installed&&!standalone.matches&&!navigator.standalone&&(apple||deferred))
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
  try{await event.prompt();await event.userChoice}catch{}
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
 function showState(name){
  const el=byId('offlineStatus')
  el.hidden=false;el.dataset.state=name;el.textContent=mobileCopy[name]
 }
 async function register(){
  if(!hosted||!window.isSecureContext||!('serviceWorker' in navigator))return
  showState('wait')
  try{
   const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
   const worker=registration.installing
   if(worker&&!registration.active)worker.addEventListener('statechange',()=>{
    if(worker.state==='redundant'&&!registration.active)showState('nosave')
   })
   await navigator.serviceWorker.ready
   showState('ready')
  }catch{showState('nosave')}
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
  byId('installGame').querySelector('span').textContent=mobileCopy.install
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
  }))
 }
 return {init,afterWelcome,isPhone,lowPower,whenReady,offline}
})()
