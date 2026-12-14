// Accessibility settings (Claude): bigger text, calmer motion, slower narration.
// A small "Aa" button joins #tools and opens three switches. Saved on this device only.
// Needs game.js (modal, narrationAudio) and ui.css (.a11y styles). Load after game.js.
window.a11ySettings=(()=>{
 const key='fitra.a11y'
 const copy={
  ar:{button:'إعدادات القراءة والحركة',title:'القراءة والحركة',
   big:['خطّ أكبر','الكلام والأزرار أكبر وأسهل في القراءة'],
   calm:['حركة أهدأ','نوقف القفز والوميض والحركات السريعة'],
   slow:['كلام أبطأ','هُدهُد وجدّو يتكلّمان على مهل'],
   on:'شغّال',off:'مقفول',done:'تمام'},
  en:{button:'Reading and motion settings',title:'Reading and motion',
   big:['Bigger text','Words and buttons are larger and easier to read'],
   calm:['Calmer motion','No bouncing, flashing or fast movement'],
   slow:['Slower voice','Hudhud and Grandpa speak more slowly'],
   on:'On',off:'Off',done:'Done'}
 }
 const prefersCalm=matchMedia('(prefers-reduced-motion: reduce)').matches
 let state={big:false,calm:prefersCalm,slow:false}
 try{Object.assign(state,JSON.parse(localStorage.getItem(key))||{})}catch{}
 const rate=()=>state.slow?.82:1
 function apply(){
  const root=document.documentElement
  root.classList.toggle('a11yBig',!!state.big)
  root.classList.toggle('a11yCalm',!!state.calm)
  try{narrationAudio.playbackRate=rate();narrationAudio.preservesPitch=true}catch{}
 }
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
 // Recorded narration: a new src resets playbackRate in some browsers, so set it on every play.
 try{narrationAudio.addEventListener('play',()=>{narrationAudio.playbackRate=rate();narrationAudio.preservesPitch=true})}catch{}
 // Spoken fallback (speechSynthesis) gets the same pace.
 const synth=window.speechSynthesis
 if(synth){const speakNow=synth.speak.bind(synth);synth.speak=u=>{if(state.slow&&u)u.rate=(u.rate||1)*.85;return speakNow(u)}}
 function open(){
  const c=copy[document.documentElement.lang==='en'?'en':'ar']
  const rows=['big','calm','slow'].map(k=>
   '<button type="button" class="a11yRow" data-k="'+k+'" role="switch" aria-checked="'+!!state[k]+'">'+
   '<span><b>'+c[k][0]+'</b><small>'+c[k][1]+'</small></span><i>'+(state[k]?c.on:c.off)+'</i></button>').join('')
  modal(c.title,'<div class="a11yList">'+rows+'</div><button type="button" class="btn sunrise" id="a11yDone">'+c.done+'</button>')
  for(const b of document.querySelectorAll('.a11yRow'))b.onclick=()=>{
   const k=b.dataset.k;state[k]=!state[k];save();apply()
   b.setAttribute('aria-checked',String(state[k]));b.querySelector('i').textContent=state[k]?c.on:c.off
  }
  document.getElementById('a11yDone').onclick=()=>pop.close()
 }
 function addButton(){
  const tools=document.getElementById('tools');if(!tools||document.getElementById('a11y'))return
  const b=document.createElement('button');b.id='a11y';b.type='button';b.textContent='Aa'
  const label=()=>copy[document.documentElement.lang==='en'?'en':'ar'].button
  b.setAttribute('aria-label',label());b.title=label()
  new MutationObserver(()=>{b.setAttribute('aria-label',label());b.title=label()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  b.onclick=open
  const full=document.getElementById('full');full?full.after(b):tools.append(b)
 }
 apply();addButton()
 return {open,state:()=>({...state})}
})()
