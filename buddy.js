// Hudhud is always around (Claude): when a child pauses, the Hudhud already on screen wakes up,
// hops, and the one important button glows. Any touch calms him again.
// Home: the greeting Hudhud and «العب». Stage map: the map's Hudhud (#j-bird) and the next stage.
// Never during play, where the game's own guide talks. Calm motion (html.a11yCalm) turns it off.
window.hudhudBuddy=(()=>{
 const wait=9000
 let timer=0
 function place(){
  const pop=document.getElementById('popup')
  if(pop?.open)return pop.classList.contains('j-map')&&pop.querySelector('.j-node.ready, .j-node.current')?'buddyMap':''
  if(document.querySelector('dialog[open]'))return ''
  const home=document.getElementById('home')
  return home&&!home.hidden&&document.getElementById('hubPlay')?.offsetParent?'buddyHome':''
 }
 function hide(){document.body.classList.remove('buddyHome','buddyMap')}
 function show(){const p=place();if(p)document.body.classList.add(p)}
 function arm(){clearTimeout(timer);hide();timer=setTimeout(show,wait)}
 for(const ev of ['pointerdown','keydown','wheel'])addEventListener(ev,arm,{capture:true,passive:true})
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else arm()})
 // A new screen (map opened, home shown) restarts the wait.
 const pop=document.getElementById('popup')
 if(pop)new MutationObserver(arm).observe(pop,{attributes:true,attributeFilter:['open','class']})
 arm()
 return {show,hide}
})()
