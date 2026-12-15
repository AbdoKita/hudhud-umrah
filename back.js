'use strict'
;(()=>{
 if(!mobile.isPhone)return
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
    if(active||free||window.storyPlayer?.playing()||window.prayerWorld?.playing())pop.close()
    else openIslands(true)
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
   if(!backDialog(top)&&top.dispatchEvent(new Event('cancel',{cancelable:true})))top.close()
   return
  }
  if(document.body.classList.contains('hubSettings')&&tap('hubOptions'))return
  if(get('qudsGuide')){if(!tap('qudsPrev'))tap('qudsMenu');return}
  if(free?.trip){madinahTrip.back();return}
  if(free){exitTour();return}
  if(window.prayerWorld?.playing()){prayerWorld.journey.showMap();return}
  if(window.storyPlayer?.playing()){storyPlayer.showMap();return}
  if(active){if(!tap('stepBack'))journey.showMap();return}
  if(get('home').hidden&&!get('firstSky'))home()
 }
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
 document.addEventListener('click',arm,{once:true,capture:true})
})()
