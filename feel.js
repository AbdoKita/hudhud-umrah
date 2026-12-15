// Every touch answers (Claude): a soft "tok", a tiny vibration and a springy pop on any button.
// Quiet on purpose, so the game's own chimes for right answers still stand out.
// Silent when sound is off; no pop when «حركة أهدأ» (html.a11yCalm) is on. Needs game.js (sound, ctx).
window.touchFeel=(()=>{
 let audio=null
 function tok(){
  try{
   if(typeof sound!=='undefined'&&!sound)return
   audio??=(typeof ctx!=='undefined'&&ctx)||new AudioContext()
   if(audio.state==='suspended')audio.resume().catch(()=>{})
   const t=audio.currentTime,o=audio.createOscillator(),g=audio.createGain()
   o.type='sine';o.frequency.setValueAtTime(720,t);o.frequency.exponentialRampToValueAtTime(420,t+.07)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.03,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.09)
   o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.1)
  }catch{}
 }
 const calm=()=>document.documentElement.classList.contains('a11yCalm')
 // Walking and other held buttons already give their own feedback; long presses should not buzz.
 const skip=b=>b.disabled||b.id==='walk'||b.closest('#world,#flyDialog,#flyNow,.j-node[disabled]')
 document.addEventListener('pointerdown',e=>{
  const b=e.target.closest('button,[role=button],.j-node,a.btn')
  if(!b||skip(b))return
  tok()
  try{if(e.pointerType==='touch')navigator.vibrate?.(8)}catch{}
  if(calm())return
  b.classList.remove('feelPop');void b.offsetWidth;b.classList.add('feelPop')
  b.addEventListener('animationend',()=>b.classList.remove('feelPop'),{once:true})
 },{capture:true,passive:true})
 return {tok}
})()
