// More than one child on one device (Claude). Each child keeps their own progress, stars,
// character, name, reviews and medals; the device keeps its language, accessibility and walk
// settings. Switching happens at page start, before any game script reads storage, so the
// last writes of the previous child (made while the page unloads) land in their own slot.
// Must be the FIRST script in index.html. The list lives in «الأهل» behind parentGate.
window.childProfiles=(()=>{
 const store='fitra.profiles',pending='fitra.profiles.next'
 // These belong to the device, not to a child.
 const device=k=>k===store||k===pending||k==='umrah.language'||k==='umrah.fitra.opened'||k==='fitra.a11y'||
  k==='fitra.walkMode'||k==='fitra.touchWalk.1'||k.startsWith('fitra.news.')
 const childKey=k=>(k.startsWith('umrah.')||k.startsWith('fitra.'))&&!device(k)
 const read=()=>{try{return JSON.parse(localStorage.getItem(store))||null}catch{return null}}
 const write=s=>{try{localStorage.setItem(store,JSON.stringify(s))}catch{}}
 const snapshot=()=>{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(childKey(k))d[k]=localStorage.getItem(k)};return d}
 const clear=()=>{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(childKey(k))ks.push(k)};for(const k of ks)localStorage.removeItem(k)}
 const newId=()=>'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)
 // Page start: finish a switch asked for by the previous page.
 try{
  const next=localStorage.getItem(pending),s=read()
  if(next&&s){
   localStorage.removeItem(pending)
   if(next!==s.active){
    s.data??={};s.data[s.active]=snapshot()
    clear()
    for(const [k,v] of Object.entries(s.data[next]||{}))localStorage.setItem(k,v)
    delete s.data[next]
    s.active=next;write(s)
   }
  }
 }catch{}
 const nameOf=c=>c?.name||''
 function current(){
  let s=read()
  if(!s){
   // First use: today's child becomes the first profile, with whatever name they already have.
   let n='';try{n=localStorage.getItem('fitra.childName')||''}catch{}
   s={active:'c1',list:[{id:'c1',name:n}],data:{}};write(s)
  }
  return s
 }
 function switchTo(id){
  const s=current();if(id===s.active||!s.list.some(c=>c.id===id))return
  try{localStorage.setItem(pending,id)}catch{}
  location.reload()
 }
 function add(name){
  const s=current(),id=newId()
  s.list.push({id,name:(name||'').trim().slice(0,24)});s.data??={};s.data[id]={}
  if(name)s.data[id]['fitra.childName']=name.trim().slice(0,24)
  write(s);switchTo(id)
 }
 function rename(id,name){const s=current(),c=s.list.find(c=>c.id===id);if(!c)return;c.name=(name||'').trim().slice(0,24);write(s)}
 // Removing a child deletes only their saved slot; the playing child cannot be removed.
 function remove(id){const s=current();if(id===s.active)return;s.list=s.list.filter(c=>c.id!==id);if(s.data)delete s.data[id];write(s)}
 // ---------- UI (after the game has loaded) ----------
 const en=()=>document.documentElement.lang==='en'
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
 const copy=()=>en()?{open:'Children',title:'Who is playing?',playing:'Playing now',play:'Play',add:'Add a child',name:'Child’s name',
   save:'Add and play',close:'Done',remove:'Remove',sure:n=>'Remove '+n+'’s progress from this device?',yes:'Yes, remove',no:'Cancel',child:n=>'Child '+n,
   note:'Each child keeps their own stars, journey and badges on this device.'}
  :{open:'الأطفال',title:'مين بيلعب؟',playing:'بيلعب دلوقتي',play:'العب',add:'ضيف طفل',name:'اسم الطفل',
   save:'ضيفه وابدأ',close:'تمام',remove:'امسح',sure:n=>'نمسح تقدّم '+n+' من الجهاز ده؟',yes:'أيوه امسح',no:'لأ',child:n=>'طفل '+n,
   note:'كل طفل ليه نجومه ورحلته وأوسمته على الجهاز ده.'}
 let dialog=null
 function open(){
  dialog?.remove()
  const c=copy(),s=current()
  // Keep the playing child's name in step with the certificate name.
  // (or, with no certificate name yet, their character's name).
  try{
   let n=localStorage.getItem('fitra.childName')||''
   if(!n){try{n=players[playerChoice?.current?.()||playerId]?.label||''}catch{}}
   const me=s.list.find(x=>x.id===s.active);if(n&&me&&me.name!==n){me.name=n;write(s)}
  }catch{}
  const label=(x,i)=>nameOf(x)||c.child(en()?i+1:String(i+1).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]))
  const rows=s.list.map((x,i)=>x.id===s.active
   ?'<div class="profRow on"><b>'+esc(label(x,i))+'</b><small>'+c.playing+'</small></div>'
   :'<div class="profRow"><b>'+esc(label(x,i))+'</b><button class="ui-btn ui-primary profPlay" data-id="'+x.id+'">'+c.play+'</button><button class="profDel" data-id="'+x.id+'" aria-label="'+c.remove+'">✕</button></div>').join('')
  dialog=document.createElement('dialog');dialog.className='ui-gate profCard';dialog.dir=en()?'ltr':'rtl';dialog.lang=en()?'en':'ar'
  dialog.setAttribute('aria-label',c.title)
  dialog.innerHTML='<div class="ui-card ui-pop"><div class="ui-title">👨‍👩‍👧 '+c.title+'</div><small class="profNote">'+c.note+'</small>'+
   '<div class="profList">'+rows+'</div>'+
   '<form class="profAdd"><input maxlength="24" autocomplete="off" placeholder="'+c.name+'" aria-label="'+c.name+'"><button class="ui-btn ui-primary" type="submit">'+c.save+'</button></form>'+
   '<button class="ui-btn ui-secondary profClose">'+c.close+'</button></div>'
  const close=()=>{dialog?.close();dialog?.remove();dialog=null}
  dialog.querySelector('.profClose').onclick=close
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  for(const b of dialog.querySelectorAll('.profPlay'))b.onclick=()=>switchTo(b.dataset.id)
  for(const b of dialog.querySelectorAll('.profDel'))b.onclick=()=>{
   const x=s.list.find(y=>y.id===b.dataset.id),i=s.list.indexOf(x),row=b.closest('.profRow')
   row.innerHTML='<span>'+esc(c.sure(label(x,i)))+'</span><button class="ui-btn ui-secondary profNo">'+c.no+'</button><button class="ui-btn profYes">'+c.yes+'</button>'
   row.querySelector('.profNo').onclick=open
   row.querySelector('.profYes').onclick=()=>{remove(x.id);open()}
  }
  dialog.querySelector('.profAdd').onsubmit=e=>{e.preventDefault();add(dialog.querySelector('.profAdd input').value)}
  document.body.append(dialog);dialog.showModal()
 }
 function inject(){
  const pop=document.getElementById('popup')
  if(!pop?.open||!document.getElementById('hubReset')||document.getElementById('hubKids'))return
  const b=document.createElement('button');b.id='hubKids';b.type='button';b.className='ui-btn ui-secondary'
  b.textContent='👨‍👩‍👧 '+copy().open+' · '+(en()?current().list.length:String(current().list.length).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]));b.onclick=open
  const after=document.getElementById('hubReport')||pop.querySelector('.hubScore');after?after.after(b):document.getElementById('hubHelp')?.before(b)
 }
 addEventListener('DOMContentLoaded',()=>{
  current()
  const pop=document.getElementById('popup');if(pop)new MutationObserver(inject).observe(pop,{childList:true,subtree:true})
 })
 return {current,switchTo,add,rename,remove,open}
})()
