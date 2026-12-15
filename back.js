'use strict'
;(()=>{
 const nativeApp=document.documentElement.classList.contains('native-app')||window.Capacitor?.isNativePlatform?.()===true
 const get=id=>document.getElementById(id)
 function tap(id){
  const b=get(id)
  if(!b||b.disabled||!b.getClientRects().length)return false
  b.click();return true
 }
 function backDialog(d){
  if(d.id==='placeViewer'&&d.classList.contains('placeLarge')){
   d.querySelector('.placeZoom')?.click();return true
  }
  if(d!==pop)return false
  if(pop.classList.contains('destinations')){
   if(free)pop.close()
   else openIslands(true)
   return true
  }
  if(pop.classList.contains('book')&&tap('bookHome'))return true
  if(pop.classList.contains('islandPanel')){pop.close();return true}
  if(pop.classList.contains('qudsPanel')){
   if(!tap('qudsAgain'))openIslands(true)
   return true
  }
  if(pop.classList.contains('cityPopup')){
   if(get('cityReadHere')&&free?.trip){
    if(get('cityAlready')&&get('cityBack')?.dataset.parent==='prayers')tap('cityBack')
    else pop.close()
   }else if(tap('cityBack'))return true
   else if(pop.classList.contains('mdMap'))openIslands(true)
   else madinahTrip.choose()
   return true
  }
  if(pop.classList.contains('journey')){
   if(pop.classList.contains('j-map')){
    // End the underlying session before showing the islands. Otherwise
    // closing the islands would take the child straight back to the level.
    if(free)exitTour()
    else if(active||window.storyPlayer?.playing()||window.prayerWorld?.playing())home()
    openIslands(true)
   }else if(!tap('j-back')){
    const target=playableWorlds[pop.dataset.world]
    if(target)target.showMap()
    else pop.close()
   }
   return true
  }
  if(tap('backToRounds')||tap('practiceBack')||tap('backVisit'))return true
  return false
 }
 // Android may cancel a native dialog without traversing the history entry.
 document.addEventListener('cancel',e=>{
  if(e.target instanceof HTMLDialogElement&&backDialog(e.target))e.preventDefault()
 },true)
 function back(){
  const dialogs=[...document.querySelectorAll('dialog[open]')]
  const top=dialogs.find(d=>d.contains(document.activeElement))||dialogs.at(-1)
  if(top){
   if(top.id==='flyDialog'&&tap('flyLeave'))return true
   if(!backDialog(top)&&top.dispatchEvent(new Event('cancel',{cancelable:true})))top.close()
   return true
  }
  if(document.body.classList.contains('hubSettings')&&tap('hubOptions'))return true
  if(get('qudsGuide')){if(!tap('qudsPrev'))tap('qudsMenu');return true}
  if(free?.trip){madinahTrip.back();return true}
  if(free){exitTour();destinations();return true}
  if(window.prayerWorld?.playing()){prayerWorld.journey.showMap();return true}
  if(window.storyPlayer?.playing()){storyPlayer.showMap();return true}
  if(active){journey.showMap();return true}
  if(get('firstSky')){tap('starSkip');return true}
  if(get('fitraSplash'))return true
  if(get('home').hidden){home();return true}
  return false
 }
 // Native Android owns the physical back event. False means home is clear.
 window.hudhudGameBack=back
 if(nativeApp||(!mobile.isPhone&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone))return
 // Keep one in-document entry. A reload reuses it. No forward jumps or timers.
 const key='hudGameBack'
 function arm(){
  if(history.state?.[key])return
  try{history.pushState({...history.state,[key]:true},'')}catch{}
 }
 window.addEventListener('popstate',event=>{
  if(event.state?.[key])return
  arm();back()
 })
 window.addEventListener('pageshow',arm)
 document.addEventListener('click',arm,{capture:true})
 // Native dialogs already own the platform close request. Only watch the game
 // canvas when no dialog is open, so one Android Back cannot close two layers.
 let watcher
 function sync(){
  if(!window.CloseWatcher)return
  if(document.hidden||document.querySelector('dialog[open]')){
   watcher?.destroy();watcher=null;return
  }
  if(watcher)return
  try{
   watcher=new CloseWatcher()
   watcher.onclose=()=>{
    watcher=null
    if(!document.querySelector('dialog[open]'))back()
    setTimeout(sync,0)
   }
  }catch{}
 }
 const observe=new MutationObserver(sync)
 observe.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
 document.addEventListener('beforetoggle',e=>{
  if(e.target instanceof HTMLDialogElement&&e.newState==='open'){watcher?.destroy();watcher=null}
 },true)
 document.addEventListener('close',sync,true)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('pageshow',sync)
 window.addEventListener('pagehide',()=>{watcher?.destroy();watcher=null})
 window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&!e.repeat){
   e.preventDefault();e.stopImmediatePropagation();back()
  }
 },true)
 sync()
})()
