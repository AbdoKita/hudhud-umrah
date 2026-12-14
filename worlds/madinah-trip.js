// Local tour prototype. Its clock and wudu prompt apply only to this visit.
// ar702 is the unedited human call by Aaqib Azeez, uploaded by Atcovi.
// https://commons.wikimedia.org/wiki/File:The_Adhan_-_Muslim_Call_to_Prayer_-_Aaqib_Azeez.mp3
window.madinahTrip=(()=>{
 const C=cityCopy,t=k=>C[k][+english],prayerName=()=>C.names[slot][+english]
 const root=document.createElement('div')
 root.id='cityTrip';root.hidden=true;$('game').append(root)
 let direct=false,slot=1,washed=false,goal='book',elapsed=0,called=false,onVisit=false,verseNo=0,lastNear
 const btn=(id,txt,action,main=false)=>{
  const b=document.createElement('button')
  b.id='city'+id;b.className='ui-btn '+(main?'ui-primary':'ui-secondary')
  b.textContent=txt;b.onclick=action
  return b
 }
 function open(title,copy,...actions){
  modal(title,'','cityPopup')
  if(copy){const p=document.createElement('p');p.textContent=copy;$('content').append(p)}
  $('content').append(...actions)
 }
 function choose(shortcut=false){
  direct=shortcut===true
  open(direct?salahSteps.map[+english]:t('title'),direct?salahSteps.pick[+english]:t('sim'),...C.names.map((name,i)=>btn('Prayer'+i,name[+english],()=>{
   slot=i;washed=called=false;goal='book';elapsed=0;verseNo=0;onVisit=true
   if(!direct){enter(false);return}
   goal='row';called=true
   const run=()=>{
    if(!onVisit||!pop.open||!$('cityPrayer'+i))return
    enter(true,{x:-3,z:4,face:Math.PI})
    check(row)
   }
   if(typeof landmarkData==='undefined')mobile.whenReady(run);else run()
  })))
 }
 function enter(inside,at=null){
  if(typeof landmarkData==='undefined')return mobile.whenReady(()=>{if(onVisit)enter(inside,at)})
  if(!onVisit)return
  world??=createWorld()
  if(pop.open)pop.close()
  clearInputs();speak('');clearTimeout(restore);clearTimeout(cameraHint)
  document.body.classList.add('roaming','cityMode')
  $('home').hidden=$('guide').hidden=$('progress').hidden=$('view').hidden=$('choices').hidden=$('walkers').hidden=$('map').hidden=$('freeUI').hidden=$('tour').hidden=true
  $('game').hidden=$('controls').hidden=root.hidden=false
  $('note').hidden=hint.hidden=true
  active=true;lastNear=null
  const id=playerChoice.current()||playerId||'adam'
  const key=inside?'pillars':'madina'
  free={key,trip:true,x:inside?3:0,z:inside?10:14,a:0,b:inside?.04:.35,face:Math.PI,y:1.67,fov:65,...at}
  world.set('visit',players[id].gender,key,id)
  root.replaceChildren(
   btn('Home',t('home'),home),
   btn('Call',prayerName()+' · '+t(slot?'call':'fajr'),call),
   btn('Water',t('wudu'),()=>wudu()),
   btn('Focus','',act,true)
  )
  if(inside)root.append(btn('Out',t('out'),()=>enter(false,{z:-13,a:Math.PI,b:.15,face:0})))
  const dial=document.createElement('i');dial.setAttribute('aria-hidden','true')
  $('cityFocus').prepend(dial,document.createElement('span'))
  tick(0)
  if(!at){
   const girl=players[id].gender==='girl'
   note(t(inside?'watch':'plaza'))
   if(!inside&&!english&&!girl)speak(t('welcome'),false,'voice/ar700.mp3')
   else speak(t(inside?'watch':girl?'welcomeGirl':'welcome'),true)
  }
 }
 function stop(){
  if(!onVisit)return
  onVisit=false;root.hidden=true;root.replaceChildren()
  if(free?.trip)free=null
  document.body.classList.remove('roaming','cityMode')
  $('walkers').hidden=$('guide').hidden=$('map').hidden=false
  active=false;speak('')
 }
 function wudu(next){
  const c=free,at={x:c.x,z:c.z,a:c.a,b:c.b,face:c.face}
  if(pop.open)pop.close()
  speak('');root.hidden=true;active=false;free=null
  document.body.classList.remove('roaming','cityMode')
  prayerWorld.practice(playerChoice.current()||playerId||'adam',()=>{
   if(!onVisit)return
   washed=true;enter(c.key==='pillars',at);next?.()
  })
 }
 function check(next){
  if(washed)return next()
  open(t('wudu'),t('pure'),btn('Wash',t('wudu'),()=>wudu(next),true),btn('Already',t('ready'),()=>{washed=true;next()}),btn('Cancel',t('back'),()=>pop.close()))
  speak(t('pure'),true)
 }
 function book(){
  const v=document.createElement('p');v.lang='ar';v.dir='rtl';v.id='cityVerse'
  v.textContent=C.verses[verseNo]+' ﴿'+String(verseNo+1).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n])+'﴾'
  const previous=btn('Previous',t('previous'),()=>{verseNo--;book()})
  previous.disabled=verseNo===0
  const next=btn('Next',t(verseNo===6?(slot?'call':'fajr'):'next'),()=>{
   if(verseNo===6)call();else{verseNo++;book()}
  },true)
  open(t('verse'),null,v,previous,next,btn('Return',t('back'),()=>pop.close()))
 }
 function call(){
  called=true
  const play=()=>{
   if(!sound)setSound(true)
   speak(t('call'),false,slot?'voice/ar702.mp3':'voice/ar421.mp3')
   narrationAudio.playbackRate=1
  }
  open(prayerName(),t(slot?'listen':'fajrNote'),btn('Listen',t('again'),play),
    btn('Prepare',t('pray'),()=>check(()=>{
     goal='row';pop.close();lastNear=null
     if(free.key==='pillars')faceGoal()
     tick(0)
    }),true),btn('Return',t('back'),()=>pop.close()))
  play()
 }
 // Teach a sequence at the child's pace. No timers, recording of worship or stars.
 function lesson(){
  const n=[2,4,4,3,4][slot],sequence=[]
  for(let unit=1;unit<=n;unit++){
   const steps=['stand','bow','rise','down','sit','second']
   if(unit===1)steps.unshift('open')
   if(unit===n)steps.push('last','peace')
   else if(unit===2)steps.push('first')
   for(const step of steps)sequence.push({unit,step})
  }
  const txt=k=>salahSteps[k][+english],num=i=>english?String(i):digits(i)
  const c=free;let index=0
  pop.close();clearInputs();$('controls').hidden=true;$('note').hidden=true
  const panel=document.createElement('section')
  panel.id='cityPractice'
  panel.innerHTML='<div class="unitProgress"></div><div class="stepCopy" aria-live="polite"></div><div class="lessonActions"></div>'
  const actions=panel.lastChild,progress=panel.firstChild,copy=panel.children[1]
  const close=()=>{delete c.practice;enter(true,{x:c.x,z:c.z,a:0,b:.04,face:Math.PI})}
  const back=btn('PrevStep',txt('back'),()=>paint(index-1))
  const next=btn('NextStep',txt('next'),()=>paint(index+1),true)
  const replay=btn('StepVoice',txt('again'),()=>{if(!sound)setSound(true);speak(copy.textContent,true)})
  const quit=btn('StopStep',txt('close'),close)
  root.replaceChildren(panel,quit)
  actions.append(back,replay,next)
  function paint(i){
   if(i<0)return
   if(i===sequence.length){
    goal='book';close()
    open(prayerName(),txt('end'),btn('Other',txt('choose'),()=>{home();choose(direct)},true),btn('Done',txt('close'),()=>pop.close()))
    return
   }
   index=i
   const {unit,step}=sequence[i]
   c.practice=step;c.walking=false
   back.disabled=!i
   progress.textContent=prayerName()+' · '+txt('unit')+' '+num(unit)+' '+txt('of')+' '+num(n)
   copy.textContent=salahSteps.steps[step][+english]
   speak(copy.textContent,true)
  }
  paint(0)
 }

 function row(){
  free.a=0;free.b=.045;free.face=Math.PI;tick(0)
  const count=[2,4,4,3,4][slot]
  open(prayerName(),t('count')+' · '+(english?count:digits(count)),btn('Try',salahSteps.try[+english],lesson,true),btn('OK',t('back'),()=>{goal='book';lastNear=null;pop.close()}))
  const dots=document.createElement('div');dots.id='cityUnits'
  for(let i=0;i<count;i++){const s=document.createElement('b');s.textContent=english?String(i+1):digits(i+1);dots.append(s)}
  const p=document.createElement('p');p.textContent=t('learn')
  $('cityTry').before(dots,p)
 }
 function point(c){return c.key==='madina'?[0,-17]:goal==='book'?[3,2.74]:[-3,4]}
 function faceGoal(){
  const c=free,[x,z]=point(c)
  c.a=Math.atan2(x-c.x,c.z-z);c.b=.06
 }
 function act(){
  if(!free?.trip)return
  if(!lastNear){faceGoal();return}
  if(free.key==='madina')enter(true)
  else check(goal==='row'?row:book)
 }
 function tick(dt){
  const c=free,inside=c.key==='pillars'
  if(c.practice){world.draw(dt,0,0,0,false,0,c);return}
  const key=(a,b)=>Number(keys.has(a)||keys.has(b))
  const forward=joyY+key('ArrowUp','KeyW')-key('ArrowDown','KeyS')
  const side=joyX+key('ArrowRight','KeyD')-key('ArrowLeft','KeyA')
  const mag=Math.hypot(forward,side),speed=(inside?2.85:4.8)/Math.max(1,mag)
  const dx=(Math.sin(c.a)*forward+Math.cos(c.a)*side)*speed*dt
  const dz=(-Math.cos(c.a)*forward+Math.sin(c.a)*side)*speed*dt
  const can=(x,z)=>permitted(c.key,x,z,1.67)&&(!inside||Math.hypot(x-3,z-1.6)>.88)
  const x0=c.x,z0=c.z
  if(mag>.09){
   if(can(c.x+dx,c.z))c.x+=dx
   if(can(c.x,c.z+dz))c.z+=dz
  }
  c.walking=Math.hypot(c.x-x0,c.z-z0)>.0001
  if(c.walking){
   const angle=Math.atan2(c.x-x0,c.z-z0)-c.face
   c.face+=Math.atan2(Math.sin(angle),Math.cos(angle))*(calmJourney()?1:1-Math.exp(-dt*17))
  }
  c.goalPoint=point(c)
  const [x,z]=c.goalPoint
  const near=Math.hypot(x-c.x,z-c.z)<(inside?1.55:3.2)
  const b=$('cityFocus')
  if(lastNear!==near){
   lastNear=near
   const text=t(near?(inside?(goal==='book'?'sit':'start'):'door'):(inside?goal:'doorTarget'))
   b.lastChild.textContent=text;b.ariaLabel=near?text:t('turn')+' · '+text
   b.firstChild.hidden=near
  }
  b.firstChild.style.transform='rotate('+(Math.atan2(x-c.x,c.z-z)-c.a)+'rad)'
  world.draw(dt,0,0,0,c.walking,0,c)
  if(inside&&!called&&(elapsed+=dt)>45&&sound)call()
 }

 // Add optional practice to the prayer map only. Leave lesson progression and locks alone.
 new MutationObserver(()=>{
  if(!pop.open||!pop.classList.contains('j-map')||pop.dataset.world!=='prayer'||active||prayerWorld.playing()||$('cityFive'))return
  const resume=$('j-resume')
  if(!resume)return
  resume.before(btn('Five',salahSteps.map[+english],()=>choose(true),true))
 }).observe($('content'),{childList:true})
 return {choose,stop,tick}
})()
