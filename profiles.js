// All child state (including the active child) lives in the same profile record.
// Bind writes to this page's child so late saves from another tab stay isolated.
window.childProfiles=(()=>{
 const store='fitra.profiles',pending='fitra.profiles.next'
 const device=k=>[store,pending,'umrah.language','umrah.fitra.opened','fitra.a11y','fitra.walkMode','fitra.touchWalk.1','fitra.app.reminder'].includes(k)||k.startsWith('fitra.news.')||k.startsWith('fitra.profiles.recovery.')
 const legacyKey=k=>/^(?:umrah|fitra)\./.test(k)&&!device(k)
 const newId=()=>'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)
 let memory={active:'c1',list:[{id:'c1',name:''}],data:{c1:{}}},temporary=false
 function current(){
  if(!temporary)try{
   const raw=localStorage.getItem(store)
   if(raw===null)return memory
   try{
    const parsed=JSON.parse(raw)
    if(!Array.isArray(parsed?.list)||!parsed.list.some(c=>c?.id===parsed.active)||parsed.data!=null&&parsed.data.constructor!==Object)throw Error('Invalid profiles')
    return parsed
   }catch{
    // Retain malformed input locally before replacing it. Never overwrite if full.
    localStorage.setItem('fitra.profiles.recovery.'+Date.now(),raw)
    // write() replaces the source only after the backup is durable.
   }
  }catch{temporary=true}
  return memory
 }
 function write(s){
  if(!temporary)localStorage.setItem(store,JSON.stringify(s))
  memory=s
 }
 // v43 and earlier kept the active child's saves in loose keys. Some tabs
 // can still finish an old session after v44 activates. Never apply their
 // writes to whichever sibling happens to be playing at the next launch.
 function mergeLate(k,prev,next){
  if(!prev)return next
  if(k==='fitra.daily'){
   const a=JSON.parse(prev),b=JSON.parse(next)
   a.days=[...new Set([...a.days,...b.days])].sort()
   return JSON.stringify(a)
  }
  if(k==='fitra.worlds.1'){
   const a=JSON.parse(prev),b=JSON.parse(next)
   for(const [id,other] of Object.entries(b.worlds)){
    if(!Object.hasOwn(a.worlds,id)){a.worlds[id]=other;continue}
    const world=a.worlds[id]
    world.stars??={}
    for(const [level,flags] of Object.entries(other.stars||{})){
     world.stars[level]=(world.stars[level]|flags)&7
    }
    if(other.legacyReached>0)world.legacyReached=Math.max(world.legacyReached||0,other.legacyReached)
   }
   return JSON.stringify(a)
  }
  if(k==='umrah.hudhud.1'){
   const a=JSON.parse(prev),b=JSON.parse(next)
   if(a.stage===b.stage&&a.lap>b.lap)return prev
  }
  return next
 }
 const initial=current()
 try{
  const keys=Object.keys(localStorage).filter(legacyKey)
  initial.data??={}
  const first=initial.schema!==2
  if(first){
   initial.legacyOwner=initial.active
   initial.updated=[]
   initial.schema=2
  }
  const id=initial.legacyOwner
  const me=initial.list.find(c=>c.id===id)
  const slot=me?(initial.data[id]??={}):null
  if(slot)for(const k of keys){
   const raw=localStorage.getItem(k)
   if(first)slot[k]=raw
   else if(!initial.updated?.includes(k)||k==='fitra.daily'||k==='fitra.worlds.1'){
    slot[k]=mergeLate(k,slot[k],raw)
   }
  }
  if(slot?.['fitra.childName'])me.name=slot['fitra.childName']
  const next=localStorage.getItem(pending)
  if(first&&initial.list.some(c=>c.id===next))initial.active=next
  if(first||keys.length&&id){
   write(initial)
   for(const k of [...keys,pending])localStorage.removeItem(k)
  }
 }catch{temporary=true;memory=initial}
 const owner=initial.active
 const storage={
  getItem(k){return current().data[owner]?.[k]??null},
  setItem(k,v){change(k,String(v))},
  removeItem(k){change(k,null)}
 }
 function change(k,v){
  const s=current(),child=s.list.find(c=>c.id===owner)
  if(!child)return
  const slot=s.data[owner]??={}
  if(v===null)delete slot[k]
  else slot[k]=v
  if(k==='fitra.childName')child.name=v||''
  if(s.legacyOwner===owner&&!(s.updated??=[]).includes(k))s.updated.push(k)
  write(s)
 }
 function reloadIfChanged(){
  if(current().active!==owner)location.reload()
 }
 addEventListener('pageshow',reloadIfChanged)
 addEventListener('storage',e=>{if(e.key===store)reloadIfChanged()})
 const nameOf=c=>c?.name||''
 function switchTo(id){
  const s=current()
  if(id===s.active||!s.list.some(c=>c.id===id))return
  s.active=id;write(s)
  location.reload()
 }
 function add(name){
  const s=current(),id=newId(),label=(name||'').trim().slice(0,24)
  s.list.push({id,name:label})
  s.data[id]=label?{'fitra.childName':label}:{}
  write(s);switchTo(id)
 }
 function rename(id,name){
  const s=current(),c=s.list.find(c=>c.id===id)
  if(!c)return
  c.name=(name||'').trim().slice(0,24)
  s.data[id]['fitra.childName']=c.name
  write(s)
 }
 // Removing a child deletes only their saved slot; the playing child cannot be removed.
 function remove(id){const s=current();if(id===s.active)return;s.list=s.list.filter(c=>c.id!==id);if(s.data)delete s.data[id];if(s.legacyOwner===id){delete s.legacyOwner;delete s.updated}write(s)}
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
   let n=storage.getItem('fitra.childName')||''
   if(!n){try{n=players[playerChoice?.current?.()||playerId]?.label||''}catch{}}
   const me=s.list.find(x=>x.id===s.active);if(n&&me&&me.name!==n){me.name=n;write(s)}
  }catch{}
  const label=(x,i)=>nameOf(x)||c.child(en()?i+1:String(i+1).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]))
  const rows=s.list.map((x,i)=>x.id===s.active
   ?'<div class="profRow on"><b>'+esc(label(x,i))+'</b><small>'+c.playing+'</small></div>'
   :'<div class="profRow"><b>'+esc(label(x,i))+'</b><button class="ui-btn ui-primary profPlay" data-id="'+x.id+'">'+c.play+'</button><button class="profDel" data-id="'+x.id+'" aria-label="'+c.remove+'">✕</button></div>').join('')
  dialog=document.createElement('dialog');dialog.className='ui-gate profCard';dialog.dir=en()?'ltr':'rtl';dialog.lang=en()?'en':'ar'
  dialog.setAttribute('aria-label',c.title)
  dialog.innerHTML='<div class="ui-card ui-pop"><div class="ui-title">'+uiSymbol('family')+' '+c.title+'</div><small class="profNote">'+c.note+'</small>'+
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
  b.innerHTML=uiSymbol('family')+' '+copy().open+' · '+(en()?current().list.length:String(current().list.length).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]));b.onclick=open
  const after=document.getElementById('hubReport')||pop.querySelector('.hubScore');after?after.after(b):document.getElementById('hubHelp')?.before(b)
 }
 addEventListener('DOMContentLoaded',()=>{
  current()
  const pop=document.getElementById('popup');if(pop)new MutationObserver(inject).observe(pop,{childList:true,subtree:true})
 })
 return {storage,current,switchTo,add,rename,remove,open}
})()
