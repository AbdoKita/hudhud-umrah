// One entry point, separate progress from Umrah and the story maps.
window.prayerWorld=(()=>{
 const levels=[{id:'wudu',icon:'drop'},{id:'adhan',icon:'call'},{id:'qibla',icon:'compass'}]
 const key='fitra.prayer.1',root=document.createElement('section'),canvas=$('world')
 const en=()=>english,L=pair=>pair[+english],t=k=>L(prayerCopy[k])
 const voices={ar:['voice/ar350.mp3','voice/ar351.mp3','voice/ar352.mp3','voice/ar353.mp3','voice/ar354.mp3','voice/ar355.mp3','voice/ar356.mp3','voice/ar357.mp3','voice/ar358.mp3','voice/ar359.mp3','voice/ar360.mp3','voice/ar361.mp3','voice/ar362.mp3','voice/ar363.mp3','voice/ar364.mp3','voice/ar365.mp3','voice/ar366.mp3','voice/ar367.mp3','voice/ar368.mp3'],
  en:['voice/en350.mp3','voice/en351.mp3','voice/en352.mp3','voice/en353.mp3','voice/en354.mp3','voice/en355.mp3','voice/en356.mp3','voice/en357.mp3','voice/en358.mp3','voice/en359.mp3','voice/en360.mp3','voice/en361.mp3','voice/en362.mp3','voice/en363.mp3','voice/en364.mp3','voice/en365.mp3','voice/en366.mp3','voice/en367.mp3','voice/en368.mp3']}
 const female=()=>players[playerChoice.current()]?.gender==='girl'
 const line=i=>L(female()&&prayerCopy.girlLines[i]||prayerCopy.lines[i])
 const labelFor=k=>t(female()&&k&&prayerCopy['girl'+k[0].toUpperCase()+k.slice(1)]?'girl'+k[0].toUpperCase()+k.slice(1):k)
 const read=i=>{
  const special=!english&&female()&&prayerCopy.girlLines[i]
  const clip=special?prayerCopy.girlAudio?.[i]:voices[english?'en':'ar'][i]
  const audio=clip?clip+'?v=36':clip
  speak(line(i),!audio,audio)
 }
 root.id='prayerUI';root.hidden=true;$('game').append(root)
 let current=null,scene=null,snapshot={},picking=false
 function load(){
  try{return JSON.parse(childProfiles.storage.getItem(key))||{}}catch{return {}}
 }
 function patch(values){
  snapshot={...load(),...snapshot,...values}
  try{childProfiles.storage.setItem(key,JSON.stringify(snapshot))}catch{}
 }
 const journey=createJourney({
  id:'prayer',levels,text:prayerLesson,
  audio:{ar:{...journeyAudio.ar,...prayerAudio.ar},en:{...journeyAudio.en,...prayerAudio.en}},
  quizzes:[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14]],
  corrections:{1:'facts0',4:'facts0',6:'facts1',9:'facts3',11:'facts2',14:'facts4'},
  glyphs:{call:'M3 21h18M6 21V8h5v13M5 8l3.5-6L12 8ZM14 6q5 4 0 8m3-11q9 7 0 14',compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 7l-3 7-7 3 3-7Z'},
  play:i=>resume(i,false),closed:pending=>{if(pending||!current&&$('home').hidden)home()}
 })
 // Import a completed practice from the earlier preview once, without inventing a quiz score.
 const old=load()
 for(const [i,l] of levels.entries())if((old.completed?.[l.id]||!i&&old.wudu?.step===15)&&!(journey.flags(i)&1))journey.award(i)
 function resume(i,quick=true){
  if(!journey.unlocked(i)){journey.showMap();return true}
  const id=levels[i].id,d=load(),p=d[id]
  const child=playerChoice.current()||(Object.hasOwn(players,d.wudu?.id)?d.wudu.id:'adam')
  const step=Number.isInteger(p?.step)&&p.step>=0&&p.step<[15,8,3][i]?p.step:0
  if(!i&&(!quick||!p)&&!window.childName?.chosen())enter.click()
  else begin(id,child,step)
  return true
 }
 const routes=document.createElement('div'),enter=document.createElement('button')
 routes.className='prayerPair';enter.id='prayerStart'
 const drop='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1C10 6 4 10 4 15a8 8 0 0 0 16 0C20 10 14 6 12 1Z" fill="currentColor"/><path d="M8 15q0 4 4 4" stroke="#1594bd" fill="none" stroke-width="2" stroke-linecap="round"/></svg>'
 function label(){enter.innerHTML=drop+t('open')}
 label();new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 $('prophetsStart').before(routes);routes.append($('prophetsStart'),enter)
 enter.onclick=()=>{
  snapshot=load();chime()
  modal(t('house'),'<p>'+t('choose')+'</p><div id="prayerCast"></div>','prayerChoose')
  picking=true
  for(const [id,profile] of Object.entries(players)){
   $('prayerCast').append(portraitCard(id,profile,()=>begin('wudu',id,0)))
  }
  const saved=snapshot.wudu
  if(saved&&Object.hasOwn(players,saved.id)&&Number.isInteger(saved.step)&&saved.step>0&&saved.step<15){
   const resume=document.createElement('button')
   resume.className='sunrise';resume.id='continueWudu'
   resume.textContent=t('resume')+' • '+tr(players[playerChoice.current()||saved.id].label)+' • '+L(prayerCopy.titles[saved.step])
   resume.onclick=()=>begin('wudu',playerChoice.current()||saved.id,saved.step)
   $('content').append(resume)
  }
  read(18)
 }
 pop.addEventListener('close',()=>{if(picking&&!pop.open){picking=false;speak('');if($('home').hidden)home()}})
 const input=()=>({x:joyX+Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA')),
 y:joyY+Number(keys.has('ArrowUp')||keys.has('KeyW'))-Number(keys.has('ArrowDown')||keys.has('KeyS'))})
 window.addEventListener('keydown',e=>{
  if(!current||pop.open)return
  if(e.code==='Escape'){home();return}
  if(['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){
   e.preventDefault();keys.add(e.code)
  }
 })
 function begin(id,child,step,practiceDone=null){
  if(!worldEnabled('prayer')||!journey.unlocked(levels.findIndex(l=>l.id===id))||!storyScenes[id])return
  stop();snapshot=load();picking=false;pop.close();active=false;clearInputs();cancelPraise()
  const index=levels.findIndex(l=>l.id===id)
  let missed=!!(snapshot[id]?.missed&&(step||id!=='wudu'))
  try{world??=createWorld();world.set('scene:'+id)}catch(e){
   console.error(e);modal(t('house'),'<p>'+tr('تحتاج اللعبة إلى WebGL. جرّب متصفحًا حديثًا مع تشغيل تسريع الرسومات. يمكنك استكشاف الصور من القائمة الرئيسية.')+'</p>');return
  }
  playerChoice.select(child);current=id;scene=world.story();if(!practiceDone)globalThis.homeHub?.remember('prayer',levels.findIndex(l=>l.id===id))
  $('home').hidden=true;homeButton.hidden=$('game').hidden=root.hidden=false
  $('game').classList.add('prayerActive')
  $('tour').hidden=$('view').hidden=$('controls').hidden=true
  let finished=false,spoken
  root.dataset.world='prayer';root.dataset.lesson=id
  if(index){
   root.innerHTML='<button id="prayerListen" class="ui-btn ui-icon" aria-label="'+t('listen')+'">'+icon('sound')+'</button>'
   $('prayerListen').onclick=()=>{if(!sound)setSound(true);else say(spoken)}
  }
  function say(k){
   if(!k||!prayerSpeech[k])return
   spoken=k
   speak(L(prayerSpeech[k]),false,prayerAudio[english?'en':'ar'][k])
  }
  const saveStep=(n,washes=0)=>!practiceDone&&patch({[id]:{id:child,step:n,missed,...(id==='wudu'?{washes}:{})}})
  function mark(){
   if(practiceDone)return
   patch({completed:{...load().completed,[id]:true}})
   journey.award(index,!missed);homeHub.remember('prayer',index,true)
  }
  scene.start({root,canvas,input,en,say,mark,miss:()=>{if(!missed){missed=true;saveStep(snapshot[id]?.step||0,snapshot[id]?.washes||0)}},finish(){
   if(finished||current!==id)return
   finished=true;if(practiceDone){stop();practiceDone();return}mark();patch({[id]:{id:child,step:0,missed:false}});stop();journey.complete(index,!missed)
  },t:labelFor,L,line:i=>littleReader()&&juniorCopy.wudu[i]?L(juniorCopy.wudu[i]):line(i),child,step,read,drop,save:saveStep,washes:step&&snapshot[id]?.step===step?snapshot[id].washes:0})
 }
 function stop(){
  if(!current)return
  scene.stop();scene=null;current=null
  root.replaceChildren();root.hidden=true;$('controls').hidden=true
  $('game').classList.remove('prayerActive');clearInputs()
 }
 return {practice:(id,done)=>begin('wudu',id,0,done),levels,journey,resume,open:()=>enter.click(),playing:()=>!!current,refresh:()=>scene?.refresh(),stop}
})()
