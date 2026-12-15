// «علّم أهلك» (Claude): after a stage, the child explains what they learned to a grown-up.
// A button joins the stage summary (.j-summary .j-nextrow) in every world, without touching
// journey.js: it watches the shared #popup. The card shows the stage's own fact (.j-fact).
// A grown-up confirms through parentGate, and the child earns a "little teacher" badge.
// Saved on this device only in fitra.teach. Needs parentGate.js and ui.css. Load after a11y.js.
window.teachFamily=(()=>{
 const key='fitra.teach'
 const copy={
  ar:{button:'علّم أهلك',title:'علّم أهلك',
   lead:'احكِ لأهلك اللي اتعلّمته دلوقتي، بكلامك أنت!',
   tips:['اقرأ البطاقة بصوت عالٍ','اشرحها بكلامك','اسألهم سؤالًا عنها'],
   heard:'أهلي سمعوني ✓',later:'مش دلوقتي',
   badge:'وسام المعلّم الصغير!',count:n=>n===1?'علّمت أهلك مرّة واحدة':n===2?'علّمت أهلك مرّتين':'علّمت أهلك '+n+' مرّات',
   say:'ما شاء الله! أنت معلّم صغير. علّمت أهلك ما تعلّمته.'},
  en:{button:'Teach your family',title:'Teach your family',
   lead:'Tell your family what you just learned, in your own words!',
   tips:['Read the card out loud','Explain it your way','Ask them a question about it'],
   heard:'My family listened ✓',later:'Not now',
   badge:'Little teacher badge!',count:n=>'You taught your family '+n+(n===1?' time':' times'),
   say:'Masha’Allah! You are a little teacher. You taught your family what you learned.'}
 }
 const C=()=>copy[document.documentElement.lang==='en'?'en':'ar']
 const toArabic=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
 function load(){try{return JSON.parse(childProfiles.storage.getItem(key))||{}}catch{return {}}}
 function record(id){
  const d=load();d[id]=new Date().toISOString().slice(0,10)
  try{childProfiles.storage.setItem(key,JSON.stringify(d))}catch{}
  return Object.keys(d).length
 }
 let dialog=null
 function open(summary){
  dialog?.remove()
  const c=C(),en=document.documentElement.lang==='en'
  const factBox=summary.querySelector('.j-fact')
  const title=factBox?.querySelector('h3')?.textContent||'',text=factBox?.querySelector('p')?.textContent||''
  const id=(pop.dataset.world||'world')+':'+title
  dialog=document.createElement('dialog');dialog.className='ui-gate teachCard';dialog.dir=en?'ltr':'rtl';dialog.lang=en?'en':'ar'
  dialog.setAttribute('aria-label',c.title)
  dialog.innerHTML='<div class="ui-card ui-pop"><div class="teachHead"><img src="guide.svg" alt=""><div><div class="ui-title">'+c.title+'</div><div class="ui-small">'+c.lead+'</div></div></div>'+
   '<div class="teachFact"><b></b><p></p></div><ol class="teachTips">'+c.tips.map(t=>'<li>'+t+'</li>').join('')+'</ol>'+
   '<button class="ui-btn ui-primary teachHeard">'+c.heard+'</button><button class="ui-btn ui-secondary teachLater">'+c.later+'</button></div>'
  dialog.querySelector('.teachFact b').textContent=title
  dialog.querySelector('.teachFact p').textContent=text
  const close=()=>{dialog?.close();dialog?.remove();dialog=null}
  dialog.querySelector('.teachLater').onclick=close
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  dialog.querySelector('.teachHeard').onclick=()=>{
   close()
   // Only a grown-up confirms the lesson was taught.
   parentGate(()=>celebrate(record(id)))
  }
  document.body.append(dialog);dialog.showModal()
 }
 function celebrate(n){
  const c=C(),en=document.documentElement.lang==='en'
  dialog?.remove()
  dialog=document.createElement('dialog');dialog.className='ui-gate teachCard';dialog.dir=en?'ltr':'rtl';dialog.lang=en?'en':'ar'
  dialog.innerHTML='<div class="ui-card ui-pop teachWin"><div class="teachMedal" aria-hidden="true">'+uiSymbol('cap')+'</div><div class="ui-title"></div><div class="ui-small"></div><button class="ui-btn">'+(en?'Great!':'رائع!')+'</button></div>'
  dialog.querySelector('.ui-title').textContent=c.badge
  dialog.querySelector('.ui-small').textContent=en?c.count(n):toArabic(c.count(n))
  dialog.querySelector('button').onclick=()=>{dialog.close();dialog.remove();dialog=null}
  document.body.append(dialog);dialog.showModal()
  try{chime([523,659,784,1046])}catch{}
  try{hudhudLine(c.say,820)}catch{}
 }
 // Add the button whenever a stage summary is shown (not the invite screen, which has no fact).
 function inject(){
  if(!pop.open||!pop.classList.contains('j-summary')||pop.classList.contains('j-invite'))return
  const row=pop.querySelector('.j-nextrow');if(!row||row.querySelector('.teachOpen')||!pop.querySelector('.j-fact'))return
  const b=document.createElement('button');b.type='button';b.className='teachOpen'
  b.textContent=C().button
  b.onclick=()=>open(pop)
  row.append(b)
 }
 new MutationObserver(inject).observe(pop,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open']})
 return {open:()=>open(pop),count:()=>Object.keys(load()).length}
})()
