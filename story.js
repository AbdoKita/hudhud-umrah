'use strict'
// Plays the stages of story worlds (worlds/prophets.js) over a registered 3D scene.
// The Umrah stages stay in game.js; this player shares its guide box, buttons and toolbar.
var storyScenes=window.storyScenes||(window.storyScenes={})
const storyCopy={
 next:['التالي','Next'],done:['أحسنت!','Well done!'],again:['لنحاول مرة أخرى','Let’s try again'],
 verse:['الآية','The verse'],listen:['اسمع','Listen'],open:['قصص الأنبياء','Prophets’ stories']
}
for(const [ar,en] of Object.values(storyCopy))enText[ar]=en
const L=pair=>pair[english?1:0]

// Used only while a world's own scene file is not loaded yet: a calm sea under a warm sky.
function quietScene(T){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.1,200)
 scene.background=new T.Color('#bfe9f2');scene.fog=new T.Fog('#bfe9f2',30,90)
 scene.add(new T.HemisphereLight(0xffffff,0x88b0c0,2.2))
 const sea=new T.Mesh(new T.PlaneGeometry(200,200,40,40),new T.MeshStandardMaterial({color:'#3fa7c4',flatShading:true}))
 sea.rotation.x=-Math.PI/2;scene.add(sea)
 let t=0
 return {draw(renderer,aspect,dt){
  t+=dt;camera.aspect=aspect;camera.updateProjectionMatrix()
  camera.position.set(Math.sin(t*.1)*3,4,14);camera.lookAt(0,1,0)
  renderer.render(scene,camera)
 }}
}

function createStoryPlayer(config){
 // Closing the summary or the map after a finished stage returns to the main menu.
 const journey=createJourney({...config,quiet:['mapCue','fly'],play:i=>begin(i),closed:pending=>{if(pending)home()}})
 const raycaster=new THREE.Raycaster()
 let cur=null
 function scene(){return world?.story()}
 // A checkpoint belongs to one story, independently of the stars earned on past plays.
 const checkpointKey=id=>'fitra.story.1.'+config.id+'.'+id
 function signature(s){return [s.type,s.page,s.target,s.count,s.words?.join(' ')].join('|')}
 function restorePoint(level,steps){
  try{
   const p=JSON.parse(childProfiles.storage.getItem(checkpointKey(level.id)))
   if(!Number.isInteger(p?.at)||!steps[p.at]||p.signature!==signature(steps[p.at]))return null
   return p
  }catch{return null}
 }
 function checkpoint(extra={},advance=false){
  if(!cur)return
  const at=cur.at+(advance?1:0),s=cur.steps[at]
  if(!s)return
  const p={...(advance?{}:cur.point),...extra,at,signature:signature(s),missed:cur.missed}
  if(!advance)cur.point=p
  try{childProfiles.storage.setItem(checkpointKey(cur.level.id),JSON.stringify(p))}catch{}
 }
 function begin(i){
  if(!worldEnabled(config.id)||!journey.unlocked(i))return
  const level=config.levels[i],steps=config.stories[level.id]
  if(!steps)return
  // Story scenes build their own geometry and never read the Umrah landmarks.
  try{world??=createWorld()}catch(e){
   console.error(e)
   modal('العرض ثلاثي الأبعاد غير متاح','<p>تحتاج اللعبة إلى WebGL. جرّب متصفحًا حديثًا مع تشغيل تسريع الرسومات. يمكنك استكشاف الصور من القائمة الرئيسية.</p>')
   return
  }
  storyScenes[level.id]??=quietScene
  if(globalThis.storyPlayer!==player)globalThis.storyPlayer?.stop()
  globalThis.storyPlayer=player
  window.homeHub?.remember(config.id,i)
  const point=restorePoint(level,steps)||{}
  cur={i,level,steps,point,at:point.at??0,missed:!!point.missed}
  active=false;cancelPraise();clearInputs()
  $('home').hidden=true;$('game').hidden=false;homeButton.hidden=false
  $('controls').hidden=$('progress').hidden=$('view').hidden=$('tour').hidden=true
  $('game').classList.add('story')
  $('guide').removeAttribute('data-intro')
  $('speak').firstElementChild.src=config.narrator
  world.set('scene:'+level.id)
  chime();step()
 }
 function stop(){
  if(!cur)return
  cur=null
  $('choices').removeAttribute('data-passage')
  $('map').removeAttribute('aria-label')
  $('game').classList.remove('story')
  $('speak').firstElementChild.src=originalBird
  $('speak').title=tr(defaultReplay);$('speak').setAttribute('aria-label',tr(defaultReplay))
 }
 function title(){return L(config.text.levels[cur.i])}
 function button(label,cls,fn){
  const b=document.createElement('button');b.textContent=label;b.className=cls||'';if(/[ۡٱ]/.test(label))b.classList.add('quranText')
  b.onclick=()=>{chime();fn(b)};$('choices').append(b);return b
 }
 function reference(ref){
  if(!ref)return
  const r=document.createElement('small');r.className='s-ref';r.textContent=L(ref)
  $('choices').append(r)
 }
 function forward(){speak('');cur.at++;cur.point={};step()}
 function step(){
  if(!cur)return
  cur.tap=null;cur.walk=null
  $('choices').removeAttribute('data-passage')
  delete $('choices').dataset.step
  $('speak').title=jt('grandpaReplay');$('speak').setAttribute('aria-label',jt('grandpaReplay'))
  // Keep stable step numbers and all narrated pages, verse tasks and the first choice.
  if(ageBand()==='4-6'){
   while(cur.steps[cur.at]?.type==='choice'&&cur.steps.slice(0,cur.at).some(x=>x.type==='choice'))cur.at++
  }
  const s=cur.steps[cur.at]
  $('choices').replaceChildren();$('choices').hidden=false;$('choices').className=''
  if(!s){finish();return}
  checkpoint()
  $('map').hidden=false
  $('map').innerHTML=icon('map')
  $('map').setAttribute('aria-label',jt('short'))
  scene()?.page?.(s.page??0)
  ;({tell,choice,tap,order,walk})[s.type](s)
  if(s.ref&&['tap','walk','choice'].includes(s.type))reference(s.ref)
 }
 function tell(s){
  ask(title(),L(s.text),juniorCopy.story(cur,s))
  reference(s.ref)
  button(L(storyCopy.next),'sunrise',forward)
 }
 function choice(s){
  ask(title(),L(s.q),juniorCopy.story(cur,s))
  const options=s.options.map((o,k)=>[o,k===0]).sort(()=>Math.random()-.5)
  for(const [o,right] of options){
   button(L(o),'',b=>{
    if(right){
     for(const x of $('choices').querySelectorAll('button'))x.disabled=true
     b.classList.add('aqua','j-right');burstFrom(b,20)
     speak('');congratulate($('choices').querySelector('.noor'),false)
     // Muting or replaying changes voiceId. The answer still belongs to this question.
     checkpoint({},true)
     const question=cur
     const go=()=>{
      if(cur!==question||!b.isConnected||cur.steps[cur.at]!==s)return
      if(pop.open){pop.addEventListener('close',go,{once:true});return}
      if(document.hidden){document.addEventListener('visibilitychange',go,{once:true});return}
      forward()
     }
     setTimeout(go,1000)
    }else{
     practiceCards.add(config.id,'story',cur.level.id+':'+cur.at)
     cur.missed=true;checkpoint();b.disabled=true
     if(!calmJourney())b.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:300})
     guide(L(s.hint),true,littleReader()?s.options[0]:null)
    }
   })
  }
  $('choices').append(friendBadge())
 }
 function walk(s){
  ask(title(),L(s.text),juniorCopy.story(cur,s))
  let distance=Number.isFinite(cur.point.distance)?Math.min(s.count-.01,Math.max(0,cur.point.distance)):0
  const current=cur,go=button('', 'sunrise',()=>advance(1))
  const update=()=>{go.textContent=L(s.help)+' · '+progressText(Math.floor(distance),s.count)}
  update();scene().progress(0);scene().progress(distance)
  function advance(amount){
   if(!cur||cur!==current||cur.steps[cur.at]!==s||pop.open||go.disabled)return
   if(amount<=0)return
   const old=Math.floor(distance),tick=Math.floor(distance*5)
   distance=Math.min(distance+amount,s.count)
   scene().progress(distance)
   if(tick!==Math.floor(distance*5))checkpoint({distance},distance>=s.count)
   if(old<Math.floor(distance)){update();chime([523+old*82,659+old*82])}
   if(distance>=s.count){
    speak('');go.disabled=true
    setTimeout(()=>{if(cur===current&&cur.steps[cur.at]===s&&go.isConnected)forward()},680)
   }
  }
  cur.walk=advance
 }
 function tap(s){
  ask(title(),L(s.text),juniorCopy.story(cur,s))
  let got=Number.isInteger(cur.point.got)?Math.min(s.count-1,Math.max(0,cur.point.got)):0
  const picks=Array.isArray(cur.point.picks)?cur.point.picks.slice(0,got):[]
  scene()?.progress?.(0)
  if(got)scene()?.progress?.(got,picks)
  const help=button(L(s.help),'',()=>{
   // Other worlds use the button as the main action, e.g. “Add pillars”.
   if(s.assisted)cur.missed=true
   collect()
  })
  const current=cur
  const counter=()=>{if(config.id==='seerah'||config.id==='hijra')help.textContent=L(s.actions?.[got]||s.help)+' · '+progressText(got,s.count)}
  counter()
  function collect(x,y,id=null){
   if(cur!==current||got>=s.count)return
   got++;picks.push(id);checkpoint({got,picks},got>=s.count);counter();scene()?.progress?.(got);chime([523+got*60,659+got*60])
   if(x!==undefined)burst(x,y,12);else burstFrom(help,12)
   if(got>=s.count){speak('');help.disabled=true;setTimeout(()=>{if(cur===current&&cur.steps[cur.at]===s&&help.isConnected)forward()},900)}
  }
  cur.tap=(x,y,ndcX,ndcY)=>{
   const id=scene()?.pick?.(ndcX,ndcY,raycaster)
   if(id&&id.startsWith(s.target)&&got<s.count)collect(x,y,id)
  }
 }
 // REVIEW: Spoken teaching samples only. Have a qualified reader check pronunciation.
 // REVIEW: Hold Hud 11:41 for an expert check of imalah in مَجْر۪ىٰهَا.
 // SHARIA-REVIEW #1: the old verse clips (config.passages, voice/ar341-345, ar566-568, ar649) were
 // generated speech. No Quranic text is voiced by a machine; verses are shown only, until a licensed
 // human recitation (Quran Foundation, through a server) replaces them.
 const passages={}
 function verseClip(){return ''}
 // True when the line is the verse of the current ordering step, so speak() stays silent.
 function isVerse(line){
  const s=cur?.steps[cur.at]
  return s?.type==='order'&&!!line&&(line===s.words.join(' ')||line===s.words.join(' ۝ '))
 }
 function readNote(){
  const p=document.createElement('p');p.className='verseNote'
  p.textContent=L(['اقْرَأْهَا مَعَ أَهْلِكَ','Read it with your family'])
  $('choices').append(p)
 }
 function order(s){
  if(cur.level.id==='elephant')$('choices').dataset.passage='surah'
  const recorded=!!passages[cur.level.id]
  if(cur.point.assembling){assemble(s);return}
  if(recorded){
   $('speak').title=jt('verseReplay');$('speak').setAttribute('aria-label',jt('verseReplay'))
  }
  const verse=document.createElement('div')
  verse.className='s-verse whole versePreview'
  verse.dir='rtl';verse.lang='ar';verse.textContent=s.words.join(cur.level.id==='elephant'?' ۝ ':' ')
  $('choices').append(verse)
  readNote()
  reference(s.ref)
  if(recorded){
   const replay=button(jt('listen'),'verseReplay',()=>$('speak').click())
   replay.insertAdjacentHTML('afterbegin',icon('sound'))
  }
  const start=button(jt('versePlay'),'sunrise versePlay',()=>{
   $('choices').replaceChildren()
   assemble(s)
  })
  start.insertAdjacentHTML('afterbegin',icon('play'))
  ask(title(),recorded?jt('verseListen'):L(s.intro),juniorCopy.story(cur,s))
 }
 function assemble(s){
  checkpoint({assembling:true})
  if(passages[cur.level.id])ask(title(),L(s.intro))
  else speak('')
  // Replaying the instruction cannot read the verse.
  if(passages[cur.level.id])currentCue=s.words.join(' ')
  const line=document.createElement('div');line.className='s-verse';line.dir='rtl';line.lang='ar'
  const pool=document.createElement('div');pool.className='s-words';pool.dir='rtl';pool.lang='ar'
  $('choices').append(line,pool)
  let next=Number.isInteger(cur.point.words)?Math.min(s.words.length,Math.max(0,cur.point.words)):0
  function addWord(w,k){
   const word=document.createElement('span');word.textContent=w
   line.append(word,cur.level.id==='elephant'&&k<s.words.length?' ۝ ':' ')
  }
  for(let k=0;k<next;k++)addWord(s.words[k],k+1)
  if(next===s.words.length){whole();return}
  const chips=s.words.map((w,k)=>[w,k]).slice(next).sort(()=>Math.random()-.5)
  if(chips.every(([,i],j)=>i===j))chips.push(chips.shift())
  for(const [w,k] of chips){
   const b=document.createElement('button');b.textContent=w;b.lang='ar'
   b.onclick=()=>{
    if(w!==s.words[next]){
     practiceCards.add(config.id,'word',cur.level.id+':'+cur.at+':'+next)
     cur.missed=true;checkpoint();chime([220])
     if(!calmJourney())b.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'none'}],{duration:300})
     return
    }
    next++;chime([523,784]);burstFrom(b,8)
    addWord(w,next);checkpoint({words:next})
    b.remove()
    if(next===s.words.length)whole()
   }
   pool.append(b)
  }
  function whole(){
     pool.remove();line.classList.add('whole')
     readNote()
     reference(s.ref)
     if(english&&s.meaning){const m=document.createElement('p');m.className='s-meaning';m.textContent=s.meaning[0];$('choices').append(m)}
     if(passages[cur.level.id])speak(s.words.join(' '))
     else speak('')
     button(L(storyCopy.next),'sunrise',forward)
  }
 }
 function finish(){
  const {i,missed}=cur
  try{childProfiles.storage.removeItem(checkpointKey(cur.level.id))}catch{}
  journey.complete(i,!missed)
 }
 function tapAt(e){
  if(!cur?.tap)return false
  const r=$('world').getBoundingClientRect()
  cur.tap(e.clientX,e.clientY,(e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1)
  return true
 }
 function refresh(){if(cur)step()}
 const player={footsteps:()=>!!cur?.steps[cur.at]?.footsteps,journey,begin,stop,tapAt,refresh,verseClip,isVerse,playing:()=>!!cur,showMap:()=>journey.showMap(cur?.i),
  clip:(lang,line)=>config.lines?.[lang]?.[line],walkStep:amount=>{if(!cur?.walk)return false;cur.walk(amount);return true}}
 return player
}

const prophets=createStoryPlayer(prophetsWorld)
const seerah=createStoryPlayer(seerahWorld)
const hijra=createStoryPlayer(hijraWorld)
globalThis.storyPlayer=prophets
// Home menu entry for the new world.
{
 const b=document.createElement('button')
 b.id='prophetsStart';b.className='big';b.dataset.icon='book'
 b.innerHTML=icon('book')+storyCopy.open[0]
 b.onclick=()=>{chime();prophets.journey.showMap()}
 $('start').after(b)
}

// SHARIA-REVIEW #2 (Claude, v30): text between ﴿﴾ anywhere on the page (story lines, Umrah, qibla)
// is wrapped so it is drawn in Amiri Quran only, never mixed with the body face.
{
 const run=/﴿[^﴾]*﴾/g
 function wrapQuran(node){
  if(!node||!node.isConnected||node.closest?.(".quranText,.mdPage"))return
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,{acceptNode:t=>
   t.nodeValue.includes('﴿')&&!t.parentElement?.closest('.quranText,.mdPage,script,style,textarea,input')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP})
  const found=[];while(walker.nextNode())found.push(walker.currentNode)
  for(const t of found){
   const text=t.nodeValue,parts=document.createDocumentFragment();let last=0
   for(const m of text.matchAll(run)){
    parts.append(text.slice(last,m.index))
    const q=document.createElement('span');q.className='quranText';q.lang='ar';q.dir='rtl';q.textContent=m[0]
    parts.append(q);last=m.index+m[0].length
   }
   if(!last)continue
   parts.append(text.slice(last));t.replaceWith(parts)
  }
 }
 new MutationObserver(list=>{for(const m of list){
  if(m.type==='characterData')wrapQuran(m.target.parentNode||document.body)
  else for(const n of m.addedNodes)if(n.nodeType===1||n.nodeType===3)wrapQuran(n.nodeType===3?n.parentNode:n)
 }}).observe(document.body,{childList:true,subtree:true,characterData:true})
 wrapQuran(document.body)
}
