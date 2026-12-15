'use strict'
const $=id=>document.getElementById(id)
const paths={
 play:'M7 4L20 12 7 20Z',pause:'M6 5h4v14H6zM14 5h4v14h-4z',
 pano:'M3 6c5 3 13 3 18 0v12c-5-3-13-3-18 0z M8 12h8m-2-2 2 2-2 2',
 expand:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
 sound:'M11 4 5.5 9H2v6h3.5L11 20zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14',
 mute:'M11 4 5.5 9H2v6h3.5L11 20z M16 9l6 6M16 15l6-6',
 close:'M6 6l12 12M18 6 6 18',up:'M5 15l7-7 7 7',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
 eye:'M2 12Q12 -3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 feet:'M5 14q-3-10 2-11 4 0 3 10zm1 3 4-1q1 5-2 4zm13-5q4-9-1-10-4 0-4 9zm-1 3-4-1q-1 5 2 4z',
 home:'M2 11 12 3l10 8M5 9v12h14V9M10 20v-7h4v7'
}
function icon(name){
 return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="'+(['play','pause','feet'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[name]+'"/></svg>'
}
document.querySelectorAll('[data-icon]').forEach(a=>a.insertAdjacentHTML('afterbegin',icon(a.dataset.icon)))
for(let i=0;i<27;i++){
 let mote=document.createElement('i')
 mote.style.cssText='left:'+Math.random()*95+'%;top:'+(20+Math.random()*86)+'%;animation-delay:-'+9*Math.random()+'s'
 $('dust').append(mote)
}
const digits=v=>String(v).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
const synth=window.speechSynthesis
let sound=true,ctx,voices=[],voiceId=0,voiceMissing=false
function refresh(){
 const language=english?'en':'ar'
 voices=synth?.getVoices().filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===language)||[]
}
refresh();synth?.addEventListener('voiceschanged',refresh)
const narrationAudio=new Audio()
const playEffects=new Set()
function stopEffects(){for(const node of playEffects)try{node.stop()}catch{}playEffects.clear()}
let guideClips=english?narrationEn:narration
let currentCue='',normalCue='',voiceRetry=0
// A follow-up belongs only to the clip that queued it, never to the next scene.
let pendingLine=null
function afterNarration(fn){
 if(!sound)return
 const id=voiceId
 if(pendingLine)narrationAudio.removeEventListener('ended',pendingLine)
 pendingLine=()=>{
  pendingLine=null
  if(id===voiceId&&!document.hidden&&narrationAudio.ended)fn()
 }
 narrationAudio.addEventListener('ended',pendingLine,{once:true})
}
let lapVoice=null,deviceLap=null
// A new source can be set as soon as the old track is finished, but not before its ended event.
narrationAudio.addEventListener('ended',()=>{if(narrationAudio.ended)lapVoice=null})
narrationAudio.addEventListener('playing',()=>{
 if(!lapVoice||!shortRounds||window.a11ySettings?.state().slow)return
 if(narrationAudio.duration>roundDuration(stage,lap,true,true)){
  narrationAudio.preservesPitch=true
  narrationAudio.playbackRate=1.12
 }
})
function speak(text,backup=false,override=''){
 lapVoice=deviceLap=null
 const id=++voiceId
 clearTimeout(voiceRetry)
 if(pendingLine){narrationAudio.removeEventListener('ended',pendingLine);pendingLine=null}
 $('speak').classList.remove('needsTap')
 synth?.cancel();narrationAudio.pause()
 if(!text)stopEffects()
 if(!sound||!text)return
 const lang=english?'en':'ar',intro=hudhudIntro[lang]
 const story=!!globalThis.storyPlayer?.playing()&&!pop.open
 // stage belongs to Umrah and may still be "choose" throughout another world.
 const introducing=active&&!story&&stage==='choose'&&text===intro.title+'. '+intro.text
 const line=story&&text===normalCue?guideText:text
 const verse=story&&globalThis.storyPlayer?.verseClip?.(line)
 const storyClip=story&&(verse||storyPlayer.clip(lang,line)||window.storyRecordings?.[lang]?.[line])
 const clip=override||(introducing?guideClips.choose:storyClip||hajar.clip(text)||journeyClip(text)||guideClips[text])
 if(!backup&&clip){
   if((stage==='tawaf'||stage==='sai')&&text===normalCue&&!pop.open){
    lapVoice={stage,lap,clock:0,changed:performance.now()}
   }
   narrationAudio.src=clip
   // A delayed mobile unlock must not leave the actual narrator muted.
   narrationAudio.muted=false
   narrationAudio.play().then(()=>{if(id===voiceId)voiceMissing=false}).catch(error=>{
    if(voiceId!==id)return
    if(verse||(storyClip&&error.name==='NotAllowedError')){
     voiceMissing=false
     $('speak').classList.add('needsTap')
     note(jt(verse?'verseReplay':'grandpaReplay'))
     return
    }
    speak(text,true)
   })
   return
 }
 if(!synth||!window.SpeechSynthesisUtterance){voiceMissing=true;return}
 refresh()
 if(!voices.length&&!backup){
   voiceRetry=setTimeout(()=>{if(id===voiceId)speak(text,true)},450)
   return
 }
 const u=new SpeechSynthesisUtterance(story?line:spokenText(text))
 // Verse word-order activities keep the original Arabic even in the English UI.
 const arabicLine=story&&english&&/^[\u0600-\u06ff]/.test(line)
 const pool=arabicLine?synth.getVoices().filter(v=>/^ar\b/i.test(v.lang)):voices
 const male=story&&pool.find(v=>/Hamed|Shakir|Majed|Maged|Naayf|Omar|Ali |Guy |Daniel|David|George|Andrew|James|Ryan|\bMale\b/i.test(v.name))
 const selected=male||pool.find(v=>v.localService)||pool.find(v=>/Egypt|Salma|Saudi/.test(v.name))||pool[0]
 if(selected)u.voice=selected
 u.lang=selected?.lang||(english&&!arabicLine?'en-US':'ar-SA')
 u.rate=story ? .89 : .92
 u.pitch=story ? .9 : 1.06
 u.onerror=e=>{if(id===voiceId&& !['interrupted','canceled'].includes(e.error))voiceMissing=true}
 u.onstart=()=>{if(id===voiceId)voiceMissing=false}
 if(text===normalCue&&!pop.open&&(stage==='tawaf'||stage==='sai')){
   // Only this lap's speech can affect walking. Some device voices miss their end event.
   deviceLap={stage,lap,until:performance.now()+20000}
   u.onend=()=>{if(id===voiceId)deviceLap=null}
 }
 synth.speak(u)
}
function chime(notes=[660,880]){
 if(!sound||!window.AudioContext)return
 ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 notes.forEach((f,i)=>{
  const t=ctx.currentTime+i*.105,o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.042,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+.42)
  o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.43)
 })
}
function setSound(enabled){
 sound=enabled;$('sound').innerHTML=icon(sound?'sound':'mute');$('sound').setAttribute('aria-label',sound?'كتم الصوت':'تشغيل الصوت')
 if(!sound){stopEffects();speak('')}
 else if(globalThis.prayerWorld?.playing())prayerWorld.refresh()
 else {chime();if((active&&!free)||globalThis.storyPlayer?.playing())speak(praiseNext?friendsCopy.praise:currentCue)}
 if(praiseNext)waitForNoor()
}
$('sound').onclick=()=>setSound(!sound)
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{modal('ملء الشاشة','<p>افتح اللعبة في نافذة مستقلة أو استخدم وضع ملء الشاشة من قائمة المتصفح.</p>')}
}
const pop=$('popup')
function modal(title,contents,kind=''){
 if(praiseNext)finishPraise()
 clearTimeout(restore);clearInputs();speak('');$('heading').textContent=title;pop.className=kind;$('content').innerHTML=contents
 if(!pop.open)pop.showModal()
}
// Stop a dialog clip before the next scene starts, not on the delayed close event.
pop.addEventListener('beforetoggle',e=>{if(e.newState==='closed')speak('')})
$('close').onclick=()=>{$('content').replaceChildren();pop.close()}
pop.addEventListener('close',()=>{
 if(pop.open)return
 if([guideClips[friendsCopy.praise],guideClips[friendsCopy.award]].includes(narrationAudio.getAttribute('src'))&&!praiseNext)speak('')
 $('content').replaceChildren();if(active)save()
})
bindExplorer()
function about(){parentGate(parentGuide)}
function parentGuide(){
 modal('دليل الأهل',`<p class="fitraLead">رحلتي للعمرة لعبة تعليمية من أكاديمية فِطْرَة</p><p>تجربة تعليمية للطفل مع أسرته. نتخيّل أننا قادمون من خارج المواقيت، ونبدأ قبل دخول مكة. المسافات والأزمنة والمباني تقريبية، ولا تُعدّ المحاكاة أداءً للعبادة.</p>
 <h3>كيف نلعب؟</h3><p>اختر شخصية واتبع هُدهُد. اضغط مطوّلًا للمشي، أو حرّك العصا، أو استخدم الأسهم أو W A S D. يضبط «امشِ معي» الاتجاه تلقائيًا. اسحب المشهد لتلتفت واضغط العين لتغيير الكاميرا. اضغط الخريطة لإيقاف الرحلة.</p>
 <p>اضغط هُدهُد لإعادة الشرح. التعليق الصوتي مولّد آليًا بالعربية والإنجليزية، وقد يختلف نطق بعض الكلمات. استمعوا للتلبية والأذكار من معلّم أيضًا. يُحفظ التقدّم في هذا المتصفح إن سمح بذلك. لا حاجة لاسم الطفل أو حساب.</p>
 <p>${prayerCopy.washNote[+english]}<small>${prayerCopy.washRef[+english]}</small></p>
 <h3>لنتعلّم معًا</h3><p>الإحرام نية الدخول في النسك. من محظوراته استعمال الطيب بعد الإحرام وقصّ الشعر والأظافر قبل التحلّل. نلازم الأهل ونتجنّب التدافع. في الطواف يُسنّ للرجل الاضطباع وكشف الكتف الأيمن، والرَّمَل في الثلاثة الأولى إن تيسّر بلا أذى. وفي السعي يسرع الرجال بين العلامتين الخضراوين إن تيسّر.</p>
 <p>اقتصرنا على محطات أساسية وسنن مختارة. راجعوا التفاصيل مع معلّم موثوق، خاصة عند وجود عذر أو اختلافٍ في مكان بدء الرحلة.</p>
 <a href="https://haj.gov.sa/-/media/Project/HAJJ/Awareness-Guides/UMRAH-VISIT-GUIDE/Arabic/AR-Umrah-Visit-Guide.pdf#page=8" target="_blank" rel="noopener">دليل العمرة والزيارة · وزارة الحج والعمرة ↗</a>
 <a href="https://alharamain.gov.sa/public/?page=umrah-description-ar" target="_blank" rel="noopener">صفة العمرة · شؤون الحرمين ↗</a>
 <small>صور مكة والمدينة البانورامية من 360Riyadh وتُحمّل عند طلبها فقط. في الجولات الحرّة استخدم العصا أو الأسهم، واسحب للنظر، وجرّب الارتفاع بمفتاح E والهبوط بمفتاح Q. اضغط اسم المكان للخريطة أو اسم المعلم لقصته. المشاهد المجسّمة رسوم تعليمية أصلية.</small>
 <details class="fitraDetails"><summary>عن أكاديمية فِطْرَة</summary>
 <img src="${$('fitraOnCream').src}" alt=""><p>أكاديمية إسلامية تفاعلية للأطفال من ٤ إلى ١٢ سنة. يتعلّم الأطفال العقيدة والسيرة النبوية والقيم والأخلاق والقرآن الكريم واللغة العربية بالعربية والإنجليزية.</p>
 <h3>من إصدارات فِطْرَة</h3><ul><li>كتيّب «أذكار المسلم الصغير» وجدول المتابعة الأسبوعي</li><li>كتاب «أسماء الله الحسنى للأطفال»</li><li>«رحلتي مع القرآن» كتاب الطالب</li><li>سلسلة «أنا مسلم في الغرب» بجزأيها</li><li>«السيرة النبوية للأطفال» و«قصص الأنبياء»</li><li>فيديوهات العقيدة عن الله والإسلام والنبي محمد ﷺ ومعنى أن أكون مسلمًا</li></ul>
 <p>واتساب الأكاديمية لأولياء الأمور</p><b dir="ltr">01062543229</b>
 </details>
 <small class="fitraRights">© ٢٠٢٦ أكاديمية فِطْرَة، جميع الحقوق محفوظة</small>`)
}
$('about').onclick=about
const steps=[
 ['choose','شخصيتي',0],['family',familyCopy.label,0],['clothes','الإحرام',1],['intent','الإحرام',1],['talbiya','الإحرام',1],
 ['approach','الوصول',2],['enter','الوصول',2],['arrival','الوصول',2],
 ['stone','الطواف',3],['align','الطواف',3],['direction','الطواف',3],['tawaf','الطواف',3],['rounds','الطواف',3],['pray','الركعتان',4],['water','زمزم',4],
 ['hajar',journeyText.levels[5][0],5],['safa','السعي',5],['sai','السعي',5],['finish','التحلّل',6],['done','الختام',7]
]
// Stage order and progress live in worlds/umrah.js.
const key='umrah.hudhud.1'
let playerId='adam',companions=[]
const familyMax=mobile.lowPower?2:3
let elderGap=0,waiting=false,matchedPace=false
let active=false,stage='choose',gender='boy',lap=0,f=0,lane=0,world,autowalk=false,hold=false,joyX=0,joyY=0
let guideText='',restore,notice,reversing=false,inGreen=false,sinceSave=0,turn=0
const keys=new Set()
const walking=()=>['approach','tawaf','sai','align'].includes(stage)
function saved(){
 try{
  const data=JSON.parse(localStorage.getItem(key))
  if(data&&steps.some(([s])=>s===data.stage)&&['boy','girl'].includes(data.gender)&&Number.isInteger(data.lap)&&data.lap>=0&&data.lap<(data.stage==='hajar'?5:7)&&data.f>=0&&data.f<1&&Number.isFinite(data.f)){
   if(!Object.hasOwn(players,data.playerId))data.playerId=data.gender==='girl'?'maryam':'adam'
   data.gender=players[data.playerId].gender
   data.companions=Array.isArray(data.companions)?[...new Set(data.companions.filter(id=>typeof id==='string'&&Object.hasOwn(familyCast,id)))].slice(0,familyMax):[]
   return data
  }
 }catch{}
}
// Keep one explicit child choice across worlds without modifying their checkpoints.
const playerChoice=(()=>{
 const storage='fitra.avatar.1'
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
 const valid=id=>typeof id==='string'&&Object.hasOwn(players,id)
 const prayerId=read('fitra.prayer.1')?.wudu?.id
 const umrahId=saved()?.stage!=='choose'?saved()?.playerId:null
 const ids=read('fitra.home.1')?.last==='prayer'?[prayerId,umrahId]:[umrahId,prayerId]
 let current=[read(storage),...ids].find(valid)
 function select(id){
  if(!valid(id))return
  current=playerId=id;gender=players[id].gender
  try{localStorage.setItem(storage,JSON.stringify(id))}catch{}
 }
 if(current){playerId=current;gender=players[current].gender}
 return {select,current:()=>current}
})()
function save(){
 if(!active||free)return
 try{localStorage.setItem(key,JSON.stringify({stage,gender,playerId,companions,lap,f,position:walking()?{lane,behind}:undefined,echoStep:stage==='talbiya'?echoStep:undefined,hajar:stage==='hajar'?hajar.snapshot():undefined,run:journey.snapshot()}))}catch{}
}
function home(){
 window.madinahTrip?.stop()
 clearEntry();clearTimeout(restore);document.body.classList.remove('umrahPlaying')
 $('map').classList.remove('tightMap');if($('stepBack'))$('stepBack').hidden=true
 globalThis.homeHub?.leave()
 globalThis.prayerWorld?.stop()
 hajar.hide()
 globalThis.storyPlayer?.stop()
 cancelPraise()
 save();clearInputs();active=false;speak('')
 if(pop.open)pop.close()
 delete $('choices').dataset.step
 $('home').hidden=false;$('game').hidden=$('view').hidden=$('tour').hidden=homeButton.hidden=true
 const d=saved(),resume=d&&d.stage!=='choose'&&(d.stage!=='done'||d.run?.pending)
 $('start').innerHTML=icon('play')+(resume?'أكمل الرحلة':'ابدأ الرحلة')
 $('restart').hidden=!resume
}
function map(){journey.showMap()}
// One home button for every in-game screen. home() saves before leaving.
const homeButton=document.createElement('button')
homeButton.id='goHome';homeButton.hidden=true;homeButton.innerHTML=icon('home');homeButton.setAttribute('aria-label',journeyText.home[0])
homeButton.onclick=()=>{chime();home()}
$('tools').prepend(homeButton)
const journey=createJourney(umrahWorld)
journey.migrate(saved())
$('openMap').append(journeyText.short[0])
enText[journeyText.short[0]]=journeyText.short[1]
$('openMap').onclick=()=>journey.showMap()
$('map').onclick=()=>globalThis.storyPlayer?.playing()?storyPlayer.showMap():journey.showMap()
function start(fresh=false,selection=null){
 if(typeof landmarkData==='undefined')return mobile.whenReady(()=>start(fresh,selection))
 const d=journey.begin(fresh?null:saved(),selection,fresh)
 try{
  world??=createWorld()
 }catch(e){
  console.error(e)
  modal('العرض ثلاثي الأبعاد غير متاح','<p>تحتاج اللعبة إلى WebGL. جرّب متصفحًا حديثًا مع تشغيل تسريع الرسومات. يمكنك استكشاف الصور من القائمة الرئيسية.</p>')
  return
 }
 active=true;document.body.classList.add('umrahPlaying');$('home').hidden=true;$('game').hidden=$('tour').hidden=homeButton.hidden=false;chime()
 if(d){playerChoice.select(playerChoice.current()||d.playerId);companions=d.companions;go(d.stage,d.lap,d.f,d.hajar,d.echoStep,d.position);journey.restorePanel()}
 else {companions=[];go(window.childName?.chosen()?'family':'choose')}
}
$('start').onclick=()=>start()
$('restart').onclick=()=>{
 modal('نبدأ من جديد؟','<p>بدء رحلة جديدة يستبدل التقدّم المحفوظ.</p><button class="sunrise" id="confirm">ابدأ من الميقات</button>')
 $('confirm').onclick=()=>{pop.close();start(true)}
}
function note(t){
 clearTimeout(notice);$('note').textContent=t;$('note').hidden=false
 notice=setTimeout(()=>$('note').hidden=true,2700)
}
function guide(text,warning=false){
 clearTimeout(restore)
 $('msg').textContent=text;$('guide').classList.toggle('warn',warning)
 if(!warning){
  guideText=text
  normalCue=$('title').textContent+'. '+text
 }else restore=setTimeout(restoreGuide,6000)
 currentCue=warning?text:normalCue
 speak(currentCue)
}
function restoreGuide(){
 clearTimeout(restore)
 currentCue=normalCue
 $('msg').textContent=guideText
 $('guide').classList.remove('warn')
}
$('speak').onclick=()=>{
 if(!sound)setSound(true)
 else speak(currentCue)
 if(voiceMissing)note('تحقّق من تشغيل الصوت في المتصفح')
}
const friendImages={noor:'fitra/characters/noor.png',wow:'fitra/characters/noor-wow.png',hakim:'fitra/characters/hakeem.png',present:'fitra/characters/hakeem-talk.png'}
const questions=new Set(['clothes','intent','enter','stone','direction','rounds','pray','hajar','safa','finish'])
let praiseNext='',praiseTimer=0
function friendBadge(friend='noor'){
 const box=document.createElement('div'),image=new Image(),label=document.createElement('span')
 box.className='friendBadge '+friend
 box.setAttribute('role','status')
 image.src=friendImages[friend];image.alt=''
 label.textContent=friend==='hakim'?friendsCopy.hakim:friendsCopy.prompt
 box.append(image,label)
 return box
}
function congratulate(badge,read=true){
 badge.classList.add('correct')
 badge.firstChild.src=friendImages.wow
 badge.lastChild.textContent=friendsCopy.praise
 if(read)speak(friendsCopy.praise,false,guideClips[friendsCopy.praise])
}
function cancelPraise(){
 clearTimeout(praiseTimer);praiseNext=''
 narrationAudio.removeEventListener('ended',finishPraise)
}
function waitForNoor(){
 clearTimeout(praiseTimer)
 narrationAudio.removeEventListener('ended',finishPraise)
 if(sound)narrationAudio.addEventListener('ended',finishPraise,{once:true})
 // Allow the line to finish in either language. Keep the game moving if audio is unavailable.
 praiseTimer=setTimeout(finishPraise,sound?4500:930)
}
function finishPraise(){
 const next=praiseNext
 cancelPraise()
 if(next&&active&&!free){if(stage==='enter'&&next==='arrival')crossGate();else journey.advance(next)}
}
function celebrateAnswer(button,next){
 if(praiseNext)return
 clearTimeout(restore)
 if(stage==='clothes'){world.set('miqat',gender,undefined,playerId,companions);$('game').classList.add('outfitOn')}
 praiseNext=next
 placeCards.umrahStop(null)
 if($('stepBack'))$('stepBack').disabled=true
 for(const b of $('choices').querySelectorAll('button'))b.disabled=true
 button.classList.add('aqua','j-right')
 burstFrom(button,20)
 restoreGuide()
 congratulate($('choices').querySelector('.noor'))
 waitForNoor()
}
const choiceLabels=new WeakMap()
function answer(label,to,cls=''){
 const b=document.createElement('button');b.textContent=label;b.className=cls;choiceLabels.set(b,label)
 b.onclick=()=>{
  chime()
  if(typeof to==='function')to()
  else if(questions.has(stage))celebrateAnswer(b,to)
  else journey.advance(to)
 }
 $('choices').append(b)
 return b
}
function retry(label,hint){
 const b=answer(label,()=>{
  const other=[...$('choices').querySelectorAll('button')].find(o=>o!==b)
  if(other&&choiceLabels.has(other))practiceCards.add('umrah','choice',stage+'-'+gender+'-'+label,{prompt:guideText,cue:normalCue,answer:choiceLabels.get(other),other:label,hint})
  journey.miss();guide(hint,true)
  b.classList.add('retryChoice')
  b.setAttribute('aria-invalid','true')
  for(const other of $('choices').querySelectorAll('button:not(.retryChoice)'))if(other!==b)other.classList.add('tryInstead')
 })
 return b
}
function ask(title,msg){$('title').textContent=title;guide(msg)}
const defaultReplay=$('speak').title,originalBird=$('speak').firstElementChild.src
function portraitCard(id,profile,action){
 const b=document.createElement('button'),picture=document.createElement('span'),label=document.createElement('span')
 b.type='button';b.className='portraitCard';b.dataset.person=id
 picture.className='portrait';label.textContent=profile.label
 const image=new Image()
 image.alt='';image.src=window.wardrobe?.card(id)||profile.picture;image.draggable=false
 picture.append(image);b.append(picture,label)
 b.onclick=()=>{chime();action(id)}
 return b
}
function chooseChild(id){
 playerChoice.select(id)
 go('family')
}
function familyChoices(){
 ask(familyCopy.title,familyCopy.invite)
 const choices=$('choices')
 const next=document.createElement('button')
 next.id='familyNext';next.className='sunrise'
 next.onclick=()=>{chime();go(umrahWorld.levels[journey.snapshot().i].steps[0]||'clothes')}
 function refreshFamily(){
  world.previewFamily(companions)
  next.textContent=companions.length?familyCopy.next:familyCopy.skip
  for(const button of choices.querySelectorAll('[data-relative]')){
   button.setAttribute('aria-pressed',String(companions.includes(button.dataset.relative)))
  }
 }
 for(const [id,profile] of Object.entries(familyCast)){
  const b=document.createElement('button')
  b.dataset.relative=id;b.textContent=profile.label
  b.onclick=()=>{
   if(companions.includes(id))companions=companions.filter(x=>x!==id)
   else if(companions.length===familyMax){guide(familyCopy.limit,true);return}
   else companions.push(id)
   restoreGuide();speak('');chime();refreshFamily();save()
  }
  choices.append(b)
 }
 answer(familyCopy.back,'choose')
 choices.append(next);refreshFamily()
}
function showIntro(){
 const introLanguage=english?'en':'ar'
 const copy=hudhudIntro[introLanguage]
 $('speak').title=copy.replay
 $('speak').setAttribute('aria-label',copy.replay)
 ask(copy.title,copy.text)
}
function toggleLanguage(){
 speak('');english=!english
 applyLanguage()
 guideClips=english?narrationEn:narration
 refresh()
 world?.relabel()
 if(active&&!free&&!praiseNext)placeCards.umrahStop(stage,f)
 if(globalThis.prayerWorld?.playing()){prayerWorld.refresh();return}
 if(globalThis.storyPlayer?.playing()){storyPlayer.refresh();return}
 if(!active||free)return
 stepBack()
 if(walking())setInputMode(inputMode)
 if(stage==='choose')showIntro()
 else if(praiseNext){
  speak(friendsCopy.praise)
  waitForNoor()
 }else speak(currentCue)
}
$('lang').onclick=toggleLanguage
// The primary walking action stays visible. Other input modes are opt-in.
let inputMode='joystick',cameraHint,entryTime=0,echoStep=0,stoneTap=null
const touchDevice=matchMedia('(any-pointer: coarse)').matches||navigator.maxTouchPoints>0||innerWidth<=640
const walkPreference=touchDevice?'fitra.preview360.touch':'fitra.preview360.keyboard'
const walkModes=['joystick','hold','companion']

try{const m=localStorage.getItem(walkPreference);if(walkModes.includes(m)&&m!=='arrows')inputMode=m}catch{}
const options=document.createElement('button'),hint=document.createElement('span')
options.id='playTools';options.type='button'
options.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8"/><circle cx="9" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="18" r="2"/></svg>'
options.setAttribute('aria-label',playHelp.gear[0]);options.title=playHelp.gear[0]
$('tools').append(options)
hint.id='turnHint';hint.textContent=playHelp.swipe[0];$('controls').append(hint)
const pad=document.createElement('div')
pad.id='touchArrows';pad.dir='ltr'
pad.innerHTML='<button id="walkLeft">'+icon('up')+'</button><button id="walkForward" class="sunrise"></button><button id="walkRight">'+icon('up')+'</button>'
$('controls').append(pad)
let arrowLane=0,behind=0,heading=null
const routeDial=document.createElement('button')
routeDial.id='routeDial';routeDial.type='button'
routeDial.innerHTML='<i aria-hidden="true"><b></b></i><span></span>'
$('controls').append(routeDial)
routeDial.onpointerdown=routeDial.onclick=()=>{world.center();showRoute()}
function widthLimit(){return {approach:5.5,align:4.4,tawaf:2.48,sai:2.6}[stage]||0}
function backLimit(){return {approach:-.65,align:-.45,tawaf:-1,sai:-.053}[stage]||0}
function showRoute(){
 if(!walking()||inputMode!=='joystick'||free)return
 const yaw=world.pan(),across=stage==='tawaf'?lane:-lane
 const near=(stage==='approach'||stage==='align')&&f>.85&&Math.abs(lane)>1.25
 const steer=Math.atan2(-across,near?.1:3.8)+yaw
 const msg=near?'close':reversing&&stage==='tawaf'?'left':Math.cos(steer)<-.25?'turn':'path'
 const label=moveCopy[msg][+english]
 if(routeDial.lastChild.textContent!==label)routeDial.lastChild.textContent=label
 routeDial.firstChild.style.transform='rotate('+steer+'rad)'
 routeDial.classList.toggle('correct',near||reversing||Math.cos(steer)<.35)
}
function headingAt(u){
 if(stage==='tawaf')return Math.atan2(5.4,5.8)+Math.PI/2+2*Math.PI*u
 if(stage==='align')return Math.PI+Math.atan2(5.4,5.8)
 return lap%2?0:Math.PI
}
function freeVector(dt,forward,side){
 // Rotate the full analogue vector into the local ground plane. The camera orbits
 // the child independently. Lateral displacement remains when the pad is released.
 const v=forward?1:keys.has('KeyS')||keys.has('ArrowDown')?-1:joyY
 const magnitude=Math.hypot(side,v),yaw=world.pan()
 if(magnitude<.09){reversing=false;return {speed:0,strafe:false}}
 const scale=Math.min(1,(magnitude-.09)/.91)/magnitude
 const along=(v*Math.cos(yaw)+side*Math.sin(yaw))*scale
 const right=(side*Math.cos(yaw)-v*Math.sin(yaw))*scale
 const target=headingAt(f+behind)-Math.atan2(right,along)
 const delta=target-(heading??target)
 heading=target-delta+Math.atan2(Math.sin(delta),Math.cos(delta))*(calmJourney()?1:1-Math.exp(-dt*18))
 const last=lane,limit=widthLimit()
 const lateral=stage==='tawaf'?7:stage==='sai'?5.4:3.9
 lane=clamp(lane+dt*lateral*right*(stage==='tawaf'?1:-1),-limit,limit)
 reversing=along<-.12
 return {speed:Math.abs(along)<.001?0:along,strafe:Math.abs(last-lane)>.00001}
}
function padLabels(){
 $('walkLeft').ariaLabel=playHelp.stepLeft[+english];$('walkRight').ariaLabel=playHelp.stepRight[+english]
 const b=$('walkForward')
 b.setAttribute('aria-pressed',String(autowalk))
 b.innerHTML=icon(autowalk?'pause':'up')+'<span>'+(autowalk?playHelp.stopSteps:playHelp.startSteps)[+english]+'</span>'
}
function moveArrow(direction){
 if(!active||free||pop.open||!walking()||inputMode!=='arrows')return
 hint.hidden=true
 if(direction===0)auto(!autowalk)
 else arrowLane=clamp(arrowLane+direction*.5,-1,1)
}
$('walkForward').onclick=()=>moveArrow(0)
$('walkLeft').onclick=()=>moveArrow(-1)
$('walkRight').onclick=()=>moveArrow(1)
let shortRounds=true
try{shortRounds=localStorage.getItem('fitra.shortRounds')!=='off'}catch{}
function roundDuration(which,n,audioOn,short){
 // Base walking time. The current clip can extend only the part still being walked.
 // Short, but long enough for the lap's spoken reminder (about 6-7 s) to finish naturally.
 if(short)return which==='tawaf'?(n===0?8:6.5):(n===0?7:5.5)
 return which==='tawaf'?(audioOn&&n===0?14:12):(audioOn&&n===0?12:9)
}
function setInputMode(mode){
 inputMode=mode
 $('game').dataset.control=mode
 routeDial.hidden=mode!=='joystick'||!walking()
 routeDial.ariaLabel=moveCopy.reset[+english]
 padLabels();hint.textContent=L(mode==='joystick'?moveCopy.tip:playHelp.swipe)
 $('walk').innerHTML=icon('feet')+L(gender==='girl'?playHelp.holdGirl:playHelp.hold)
 $('game').classList.toggle('walkingNow',walking())
 clearTimeout(cameraHint);hint.hidden=!walking()
 if(!hint.hidden)cameraHint=setTimeout(()=>hint.hidden=true,4600)
}
options.onclick=()=>{
 if(!active||free||praiseNext||entryTime)return
 const kinds=walkModes
 const controls=walking()?kinds.map(m=>'<button data-method="'+m+'" aria-pressed="'+(inputMode===m)+'">'+playHelp[m][0]+'</button>').join(''):''
 const pace=stage==='tawaf'||stage==='sai'?'<button id="shortRounds" aria-pressed="'+shortRounds+'">'+L(playHelp.brisk)+'</button>':''
 modal(playHelp.gear[0],controls+pace+'<button id="changeFull">'+$('full').getAttribute('aria-label')+'</button>'+(walking()?'<button id="changeView">'+$('view').getAttribute('aria-label')+'</button>':'')+'<button id="panoParent">'+$('tour').getAttribute('aria-label')+'</button>','playSettings')
 for(const b of pop.querySelectorAll('[data-method]'))b.onclick=()=>{
  clearInputs();setInputMode(b.dataset.method)
  try{localStorage.setItem(walkPreference,inputMode)}catch{}
  pop.close()
 }
 if($('shortRounds'))$('shortRounds').onclick=()=>{
  shortRounds=!shortRounds
  try{localStorage.setItem('fitra.shortRounds',shortRounds?'on':'off')}catch{}
  $('shortRounds').setAttribute('aria-pressed',String(shortRounds))
 }
 $('changeFull').onclick=()=>{pop.close();$('full').click()}
 if($('changeView'))$('changeView').onclick=()=>{pop.close();$('view').click()}
 $('panoParent').onclick=()=>{pop.close();tourImages()}
}
function echoTalbiya(){
 const choices=$('choices')
 choices.replaceChildren()
 if(echoStep>=4){answer(playHelp.next[0],'approach','sunrise');return}
 const info=document.createElement('div')
 info.className='echoPrompt';info.textContent=playHelp.repeat[0]
 const beads=document.createElement('div')
 beads.className='echoBeads';beads.dir='ltr'
 for(let j=0;j<4;j++){
  const bead=document.createElement('b')
  bead.className=j<echoStep?'lit':j===echoStep?'pulse':''
  beads.append(bead)
 }
 choices.append(info,beads)
 const chunk=answer(playHelp.pieces[echoStep][0],()=>{
  if(!chunk.isConnected)return
  burstFrom(chunk,8);echoStep++;echoTalbiya();save()
 },'sunrise echoWord')
}
let footClock=0,roomClock=0,noiseBuffer
function walkingSound(dt,moving,storySteps=false){
 if(!sound||!ctx||ctx.state!=='running'||(!storySteps&&!walking())||pop.open||document.hidden)return
 if(!noiseBuffer){
  noiseBuffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*2),ctx.sampleRate)
  const a=noiseBuffer.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 }
 const hush=(span,volume,pitch,attack)=>{
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain(),t=ctx.currentTime
  src.buffer=noiseBuffer;filter.type='lowpass';filter.frequency.value=pitch
  gain.gain.setValueAtTime(.00001,t);gain.gain.linearRampToValueAtTime(volume,t+attack)
  gain.gain.exponentialRampToValueAtTime(.00001,t+span)
  src.connect(filter).connect(gain).connect(ctx.destination);src.start(t);src.stop(t+span)
  playEffects.add(src);src.onended=()=>{playEffects.delete(src);src.disconnect();filter.disconnect();gain.disconnect()}
 }
 if(storySteps){if(moving&&(footClock-=dt)<=0){footClock=.48;hush(.19,.054,600+Math.random()*200,.018)}return}
 roomClock-=dt
 if(roomClock<=0){roomClock=1.46;hush(1.94,.019,640,.81)}
 if(moving&&(footClock-=dt)<=0){footClock=.345;hush(.17,.077,540+Math.random()*190,.013)}
}
function crossGate(){
 if(entryTime)return
 if(calmJourney())return go('arrival')
 speak('');clearInputs();entryTime=1.38
 if($('stepBack'))$('stepBack').disabled=true
 $('game').classList.add('throughGate')
 $('choices').replaceChildren();$('guide').hidden=true
}
function clearEntry(){
 entryTime=0
 if($('game').classList.contains('throughGate')){$('game').classList.remove('throughGate');$('guide').hidden=false}
}
// Step back (Claude): one fixed button next to the map chip returns to the step before
// inside the current stage. Hidden on a stage's first step: the map chip beside it covers that.
function placeStepBack(){
 const b=$('stepBack'),m=$('map');if(!b||b.hidden||!m.getClientRects().length)return
 if(!active||free||!b.getClientRects().length)return
 m.classList.remove('tightMap')
 b.classList.remove('iconBack')
 const tools=$('tools').getBoundingClientRect(),guide=$('guide').getBoundingClientRect()
 let r=m.getBoundingClientRect()
 const onRight=r.left+r.width/2>innerWidth/2
 const needed=()=>onRight?r.left-Math.max(tools.right,guide.top<r.bottom?guide.right:0)-12:
    Math.min(tools.left,guide.top<r.bottom?guide.left:innerWidth)-r.right-12
 if(needed()<b.offsetWidth)b.classList.add('iconBack')
 if(needed()<b.offsetWidth){
  m.classList.add('tightMap')
  r=m.getBoundingClientRect()
 }
 const below=needed()<b.offsetWidth
 b.style.top=(below?r.bottom+8:r.top)+'px'
 b.style.height=Math.max(44,r.height)+'px'
 b.style.left=(onRight?(below?r.right:r.left-6)-b.offsetWidth:below?r.left:r.right+6)+'px'
}
function stepBack(){
 let b=$('stepBack')
 if(!b){
  b=document.createElement('button');b.id='stepBack';b.className='chip';$('map').after(b)
  b.onclick=()=>{
   const p=b.dataset.prev
   if(!active||free||praiseNext||entryTime||pop.open||b.hidden||b.disabled||!p||b.dataset.from!==stage)return
   b.disabled=true
   if(stage==='rounds'&&p==='tawaf'){
    // The checkpoint stays on the question, even on refresh. Never replay a completed lap.
    b.disabled=false
    modal(L(playHelp.reviewRound),'<p>'+tr(reminders[6])+'</p><button id="backToRounds" class="sunrise">'+L(playHelp.returnQuestion)+'</button>')
    $('backToRounds').onclick=()=>{pop.close();restoreGuide();speak(normalCue)}
    speak('الطواف · الشوط '+digits(7)+'. '+reminders[6])
    return
   }
   go(p)
  }
  addEventListener('resize',placeStepBack)
  document.fonts?.ready.then(placeStepBack)
 }
 const level=umrahWorld.levels.find(l=>l.steps.includes(stage)),k=level?level.steps.indexOf(stage):-1
 $('map').classList.remove('tightMap')
 b.disabled=!!(praiseNext||entryTime);b.dataset.from=stage
 b.dataset.prev=k>0?level.steps[k-1]:''
 b.hidden=!level||k<1
 const label=journeyText.back[english?1:0]
 b.title=label;b.setAttribute('aria-label',label)
 b.innerHTML='<span dir="ltr" aria-hidden="true">'+(english?'‹':'›')+'</span><b>'+label+'</b>'
 requestAnimationFrame(placeStepBack)
}
function go(next,round=0,progress=0,valleySave,repetitions=0,position){
 clearEntry();clearTimeout(restore);stoneTap=null;drag=null
 echoStep=Number.isInteger(repetitions)?clamp(repetitions,0,4):0
 $('game').classList.remove('outfitOn')
 globalThis.homeHub?.remember('umrah')
 hajar.prepare(next,round,valleySave)
 cancelPraise()
 clearInputs();$('note').hidden=true
 $('choices').hidden=false;stage=next;lap=round;f=progress;lane=0;inGreen=false;turn=0
 behind=0;heading=null
 if(walking()&&position){
  if(Number.isFinite(position.lane))lane=clamp(position.lane,-widthLimit(),widthLimit())
  if(!f&&Number.isFinite(position.behind))behind=clamp(position.behind,backLimit(),0)
 }
 $('guide').toggleAttribute('data-intro',stage==='choose')
 if(stage!=='choose'){
   $('speak').title=defaultReplay
   $('speak').setAttribute('aria-label',defaultReplay)
 }
 const girl=gender==='girl'
 const [,name,n]=steps.find(([s])=>s===stage)
 $('map').removeAttribute('aria-label')
 $('map').innerHTML=icon('map')+name
 stepBack()
 $('choices').replaceChildren();$('choices').classList.toggle('cast',stage==='choose')
 $('choices').classList.toggle('familyPicker',stage==='family')
 elderGap=0;waiting=false;matchedPace=false
 $('controls').hidden=$('progress').hidden=$('view').hidden=!walking()
 $('dots').hidden=stage==='approach'||stage==='align'
 setInputMode(inputMode)
 $('choices').dataset.step=stage
 $('game').dataset.umrah=stage
 placeCards.umrahStop(stage,f)
 const scene=stage==='clothes'?'clothes':n===1?'miqat':stage==='rounds'?'arrival':stage
 world.set(scene,gender,undefined,playerId,companions)
 $('speak').firstElementChild.src=stage==='hajar'?friendImages.hakim:originalBird
 if(stage==='hajar'){
  $('speak').title=$('speak').ariaLabel=journeyText.listen[0]
  $('map').innerHTML=icon('map')
  $('map').setAttribute('aria-label',journeyText.short[0])
 }
 $('game').classList.toggle('story',stage==='hajar')
 switch(stage){
 case 'choose':
   showIntro()
   for(const [id,p] of Object.entries(players))$('choices').append(portraitCard(id,p,chooseChild))
   break
 case 'family':
   familyChoices()
   break
 case 'clothes':
   ask('قبل دخول مكة','نستعدّ للإحرام، ويُستحبّ أن نغتسل. ما اللباس المناسب؟')
   if(girl){
    retry('نقاب وقفّازان','المُحرِمة لا تلبس النقاب ولا القفّازين. تختار لباسًا ساترًا.')
    answer('ملابس ساترة وحجاب','intent')
   }else{
    answer('إزار ورداء','intent')
    retry('قميص وبنطال','يلبس المُحرِم إزارًا حول خصره ورداءً على كتفيه، ويكشف رأسه.')
   }
   break
 case 'intent':
   ask('وصلنا إلى الميقات','عند الميقات ننوي بقلبنا الدخول في العمرة، ونقول «لبّيك اللهمّ عمرة». متى نُحرم؟')
   retry('بعد دخول مكة','نحن قادمون من خارج المواقيت بقصد العمرة. نُحرِم عند الميقات قبل أن نتجاوزه.')
   answer('عند الميقات','talbiya')
   break
 case 'talbiya':
   ask('نردّد التلبية في الطريق','لبّيك اللهمّ لبّيك، لبّيك لا شريك لك لبّيك، إنّ الحمد والنعمة لك والملك، لا شريك لك.')
   echoTalbiya()
   break
 case 'approach':
   ask('وصلنا إلى مكة','هيا نمشي مع أهلنا نحو باب المسجد الحرام.')
   break
 case 'enter':
   ask('عند باب المسجد','نقول «اللهمّ افتح لي أبواب رحمتك». بأيّ قدم يُستحبّ أن ندخل؟')
   retry('اليسرى','نبدأ بالقدم اليمنى عند دخول المسجد، وباليسرى عند الخروج.');answer('اليمنى','arrival')
   break
 case 'arrival':
   ask('ها هي الكعبة!','قبل الطواف نتأكّد من الوضوء، ونتوقّف عن التلبية عند بدء الطواف. نحافظ على الهدوء ونبقى مع أهلنا.')
   answer(girl?'أنا مستعدّة للطواف':'أنا مستعدّ للطواف','stone','sunrise')
   break
 case 'stone':
   ask('من أين نبدأ الطواف؟','نبحث عن ركن الكعبة الذي فيه الحجر الأسود. لا نزاحم أحدًا.')
   retry('من باب الكعبة','الباب الذهبيّ علامة جميلة. نبدأ من محاذاة الحجر الأسود في الركن، قبل الباب.')
   answer('من محاذاة الحجر الأسود','align').id='stoneAnswer'
   break
 case 'align':
   ask('لنصل إلى نقطة البداية','اتبع الأسهم إلى الدائرة الذهبية في محاذاة الحجر الأسود. لا نحتاج إلى الاقتراب منه أو لمسِه.')
   break
 case 'direction':
   ask('الله أكبر','نشير إلى الحجر الأسود بيميننا من بعيد ونكبّر. على أيّ جانب تكون الكعبة ونحن نطوف؟')
   answer('على يساري','tawaf')
   retry('على يميني','لندُر بحيث تبقى الكعبة على يسارنا، مع اتجاه الطائفين.')
   break
 case 'tawaf':case 'sai':
   walkingGuide();break
 case 'rounds':
   ask(journeyText.roundsTitle[0],journeyText.roundsQ[0])
   retry(journeyText.five[0],journeyText.roundsHint[0]);answer(journeyText.seven[0],'pray')
   break
 case 'pray':
   ask('أتممنا سبعة أشواط','نغطّي الكتفين ونصلّي ركعتين خلف مقام إبراهيم إن تيسّر. ماذا لو كان المكان مزدحمًا؟')
   answer('نصلّي في مكان مناسب من الحرم','water')
   retry('نقف في طريق الطائفين','نترك الطريق مفتوحًا. يمكننا صلاة الركعتين في مكان آخر من المسجد.')
   break
 case 'water':
   ask('ماء زمزم','بعد الركعتين نستطيع شرب ماء زمزم والدعاء. والآن نتبع اللوحات إلى المسعى.')
   answer(journeyText.toStory[0],'hajar','sunrise')
   break
 case 'hajar':
   hajar.show()
   break
 case 'safa':
   ask('بين الصفا والمروة','نقرأ عند الاقتراب من الصفا «إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ». من أين نبدأ السعي؟')
   retry('من المروة','نبدأ بالصفا، ونصل إلى المروة في نهاية الشوط الأوّل.')
   answer('من الصفا','sai')
   break
 case 'finish':
   ask('انتهى السعي عند المروة','بقي التحلّل بمساعدة الكبار. '+(girl?'ما الذي تفعله المُعتمرة؟':'ما الذي يفعله المُعتمر؟'))
   if(girl){
    answer('تقصّر من أطراف شعرها','done')
    retry('تحلق رأسها','المرأة تقصّر من أطراف شعرها قدر أُنملة تقريبًا، ولا تحلقه.')
   }else{
    retry('يقصّ خصلة واحدة','نحلق شعر الرأس أو نقصّر من جميعه بمساعدة الكبار.')
    answer('يحلق أو يقصّر من كلّ الرأس','done')
   }
   break
 case 'done':
   ask(girl?'أحسنتِ! أتممتِ رحلة التعلّم':'أحسنتَ! أتممتَ رحلة التعلّم', (girl?'تقصّر المرأة من أطراف شعرها قدر أُنملة. ':'بعد الحلق أو التقصير نتحلّل. ')+'تعلّمنا الإحرام والطواف والسعي والتحلّل. تقبّل الله منّا ومنكم.')
   chime([523,659,784,1047]);answer('بطاقة إنجازي',certificate,'sunrise');answer(journeyText.finish[0],map);answer('الرئيسية',home)
   break
 }
 if(questions.has(stage)&&(stage!=='hajar'||lap===4))$('choices').append(friendBadge())
 if(stage==='done'){
  const portrait=new Image()
  portrait.src=friendImages.hakim;portrait.alt=friendsCopy.hakim
  $('choices').firstElementChild.prepend(portrait)
 }
 updateBar();save();world.draw(0,f+behind,lane,lap,false,0,null,0,walking()&&inputMode==='joystick'?{heading}:null);showRoute()
}

// Certificate with the child's own name (Claude). The name stays on this device only.
const childNameKey='fitra.childName'
function drawCertificate(name,hero){
 const a=document.createElement('canvas');a.width=1200;a.height=820;const c=a.getContext('2d')
 c.fillStyle='#056A4A';c.fillRect(0,0,1200,820);c.fillStyle='#F1EEE7';c.fillRect(24,24,1152,772)
 c.strokeStyle='#efb237';c.lineWidth=4;c.strokeRect(44,44,1112,732)
 c.drawImage($('fitraOnCream'),542,68,116,160)
 c.fillStyle='#056A4A'
 for(const x of [90,1110]){
  c.beginPath();c.arc(x,90,34,0,Math.PI*2);c.fill()
  c.drawImage($('fitraWhiteMark'),x-21,69,42,41)
 }
 c.drawImage($('speak').firstElementChild,985,626,125,125)
 // The child's own character, framed in gold opposite Hudhud.
 if(hero&&hero.complete&&hero.naturalWidth){
  c.save();c.beginPath();c.arc(150,688,74,0,Math.PI*2);c.fillStyle='#fff6df';c.fill();c.clip()
  // Card art is 390x564 with the child standing in the middle; crop to the child.
  const k=hero.naturalWidth/390
  c.drawImage(hero,82*k,168*k,226*k,226*k,76,614,148,148);c.restore()
  c.strokeStyle='#efb237';c.lineWidth=5;c.beginPath();c.arc(150,688,74,0,Math.PI*2);c.stroke()
 }
 c.textAlign='center';c.direction=english?'ltr':'rtl'
 function line(text,y,font,color='#113c59',raw){c.font=english?(font.includes('show')?font.replace(/show/,'"Segoe UI",Arial').replace(/^(\d)/,'900 $1'):font.replace('body','"Segoe UI",Arial')):font;c.fillStyle=color;c.fillText(raw?text:tr(text),600,y,1050)}
 const named=!!name,shift=named?-14:0
 line('شهادة من أكاديمية فِطْرَة',282,'800 40px body','#056A4A')
 line('بطاقة إنجاز',380+shift,'84px show','#056A4A')
 if(named){
  line(name,468,'72px show','#b77400',true)
  c.strokeStyle='#efb237';c.lineWidth=3;c.beginPath();c.moveTo(380,490);c.lineTo(820,490);c.stroke()
 }
 line('أتممتُ رحلة تعلّم العمرة مع هُدهُد',named?556:505,'800 '+(named?46:51)+'px body')
 line('الإحرام   ✦   الطواف   ✦   السعي   ✦   التحلّل',named?628:594,'800 '+(named?40:44)+'px body','#946100')
 line('تعلّمتُ أن أرافق أهلي وأرفق بالناس',named?682:663,'700 '+(named?31:34)+'px body')
 const day=new Date().toLocaleDateString(english?'en-GB':'ar-EG',{day:'numeric',month:'long',year:'numeric'})
 line(day,731,'700 27px body','#455e69',true)
 return a.toDataURL()
}
function certificate(){
 let name='';try{name=(localStorage.getItem(childNameKey)||'').slice(0,24)}catch{}
 const ask=certificateFields.name[english?1:0],hint=certificateFields.hint[english?1:0]
 modal('بطاقة إنجازي','<label class="certName"><span>'+ask+'</span><input id="certName" maxlength="24" autocomplete="off" enterkeyhint="done" dir="auto" placeholder="'+hint+'"></label>'+
  '<img id="certImage" style="display:block;width:100%;height:auto;object-fit:contain;flex:none" alt="'+tr('أتممت رحلة تعلم العمرة مع هدهد')+'"><a class="btn" id="certSave">'+tr('احفظ البطاقة')+'</a>')
 const input=$('certName'),img=$('certImage'),save=$('certSave')
 const hero=new Image();hero.onload=()=>paint();hero.src=window.wardrobe?.card(playerId)||(players[playerId]||players.adam).picture
 // Hudhud congratulates the child by name once the name is finished (blur or Enter).
 let cheered=''
 const cheer=()=>{const n=input.value.replace(/[<>]/g,'').trim().slice(0,24);if(!n||n===cheered)return;cheered=n
  // Never pass a child's name to a network speech service.
  if(!sound)return
  refresh()
  const localVoice=voices.find(v=>v.localService)
  if(!localVoice||!window.SpeechSynthesisUtterance){speak(friendsCopy.praise,false,guideClips[friendsCopy.praise]);return}
  speak('')
  const line=new SpeechSynthesisUtterance(certificateFields.congratulate[+english]+n+'!')
  line.voice=localVoice;line.lang=localVoice.lang;synth.speak(line)
 }
 input.onchange=()=>{childName.set(input.value);cheer()}
 input.value=name
 const paint=()=>{
  const n=input.value.replace(/[<>]/g,'').trim().slice(0,24),url=drawCertificate(n,hero)
  img.src=url;save.href=url;save.download=(n?n+' - ':'')+tr('رحلتي للعمرة.png')
  if(input.isConnected)childName.set(n)
 }
 let wait;input.oninput=()=>{clearTimeout(wait);wait=setTimeout(paint,180)}
 input.onkeydown=e=>{if(e.key==='Enter')input.blur()}
 paint()
 const gift=friendBadge('hakim')
 gift.firstChild.src=friendImages.present
 gift.lastChild.textContent=friendsCopy.award
 $('content').prepend(gift)
 speak(friendsCopy.award)
}
const reminders=[
 'نتبع الأسهم، والكعبة على يسارنا. نعود إلى محاذاة الحجر الأسود لإكمال كلّ شوط.',
 'مررنا بالحجر الأسود، نكبّر ونواصل السير مع الطائفين.',
 'يمكننا الدعاء بما نحب. لا نحتاج إلى دعاء خاصّ لكلّ شوط.',
 'نبقى خارج الحِجر، وهو الجدار القصير المقوّس بجوار الكعبة.',
 'نترك مسافة للآخرين ونطوف بهدوء مع أهلنا.',
 'لنذكر الله وندعو لأهلنا وللمسلمين.',
 'هذا آخر شوط. ننهيه عند محاذاة الحجر الأسود.'
]
function walkingGuide(){
 if(stage==='tawaf')ask('الطواف · الشوط '+digits(lap+1),reminders[lap])
 else ask('إلى '+(lap%2?'الصفا':'المروة')+' · الشوط '+digits(lap+1),[
  'نستقبل القبلة عند الصفا ونذكر الله وندعو، ثم نمشي إلى المروة. هذا شوط واحد.',
  'عند المروة نذكر الله وندعو ثم نعود. العودة شوط آخر.',
  'نستطيع ذكر الله والدعاء بما نحبّ ونحن نسعى.',
  'رائع! الآن نعود إلى الصفا مع أهلنا.',
  'نترك ممرًّا للآخرين ونمشي برفق.',
  'هذا آخر رجوع إلى الصفا. بعده يبقى شوط واحد.',
  'آخر شوط، ينتهي عند المروة.'
 ][lap])
}
function updateBar(){
 if(!walking())return
 $('count').textContent=stage==='approach'?'إلى المسجد':stage==='align'?'بداية الطواف':digits(lap)+' من ٧ مكتملة'
 $('dots').innerHTML=Array.from({length:7},(_,i)=>'<b class="'+(i<lap?'done':i===lap?'now':'')+'"></b>').join('')
 $('track').firstElementChild.style.width=(f*100)+'%'
}
function auto(on){
 autowalk=on;padLabels();$('auto').classList.toggle('on',on)
 $('auto').innerHTML=icon(on?'pause':'play')+(on?'توقّف':'امشِ معي')
}
function clearInputs(){
 clearPad();raise=0;arrowLane=0;auto(false);keys.clear();hold=false;reversing=false
}
$('auto').onclick=()=>auto(!autowalk)
$('view').onclick=()=>note(['خلف الشخصية','بعينيك','من أعلى'][world.view()])
let drag=null
$('world').onpointerdown=e=>{
 if(!pop.open&&globalThis.storyPlayer?.tapAt(e))return
 if(!active||pop.open||window.placeCards?.active())return
 if(stage==='stone'&&!free&&world.onStone(e.clientX,e.clientY))stoneTap=[e.clientX,e.clientY]
 drag=[e.clientX,e.clientY];hint.hidden=true;$('world').setPointerCapture(e.pointerId)
}
$('world').onpointermove=e=>{
 if(!drag)return
 if(free){
   endOrbit()
   const sensitivity=.005*free.fov/65
   free.a-=(e.clientX-drag[0])*sensitivity
   free.b=clamp(free.b+(e.clientY-drag[1])*sensitivity,-1.48,1.4)
 }else world.turn(e.clientX-drag[0],e.clientY-drag[1])
 drag=[e.clientX,e.clientY]
}
$('world').onpointerup=e=>{
 if(stoneTap&&stage==='stone'&&!free&&Math.hypot(stoneTap[0]-e.clientX,stoneTap[1]-e.clientY)<11)$('stoneAnswer')?.click()
 stoneTap=null;drag=null
}
$('world').onlostpointercapture=()=>{stoneTap=null;drag=null}
$('world').ondblclick=()=>{if(free){free.zoom=65;free.b=0}else world?.center()}
$('walk').onpointerdown=e=>{hint.hidden=true;auto(false);hold=true;$('walk').setPointerCapture(e.pointerId)}
$('walk').onlostpointercapture=$('walk').onpointercancel=$('walk').onpointerup=()=>hold=false
$('walk').onclick=e=>{if(e.detail===0)auto(!autowalk)}
// The outer keys and the analogue thumb both drive the existing ground-plane vector.
const stick=$('stick'),thumb=stick.lastElementChild
const ringKeys=[],vectors=[[0,1],[1,1],[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[-1,1]]
let padPointer=null,pressed=-1,origin=null,stepLeft=0,stepping=false
stick.firstElementChild.remove()
stick.classList.add('ringPad')
thumb.setAttribute('aria-hidden','true')
vectors.forEach(([x,y],i)=>{
 const b=document.createElement('button')
 b.type='button';b.className='padKey';b.dataset.dir=i
 b.style.setProperty('--col',x+2);b.style.setProperty('--row',2-y)
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" style="transform:rotate('+i*45+'deg)"><path d="M5 12 12 5 19 12M12 5V19" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.2"/></svg>'
 b.onclick=e=>{
  if(e.detail===0&&padPointer===null&&!pop.open){clearPad();pressKey(i);stepLeft=.16;stepping=true}
 }
 ringKeys.push(b);stick.insertBefore(b,thumb)
})
function labelRing(){
 stick.setAttribute('aria-label',moveCopy.tip[+english])
 ringKeys.forEach((b,i)=>b.setAttribute('aria-label',moveCopy.directions[i][+english]))
}
labelRing()
new MutationObserver(labelRing).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
function setAxis(x,y,i=-1){
 joyX=x;joyY=y
 if(pressed!==i){
  ringKeys[pressed]?.classList.remove('pushed');ringKeys[i]?.classList.add('pushed');pressed=i
 }
 thumb.style.transform=(x||y)?'translate('+(x*16)+'px,'+(-y*16)+'px)':''
}
function pressKey(i){
 const [x,y]=vectors[i],length=Math.hypot(x,y)
 setAxis(x/length,y/length,i)
}
function clearPad(){
 padPointer=null;origin=null;stepLeft=0;stepping=false;setAxis(0,0)
}
function joystick(e){
 if(padPointer!==e.pointerId||!origin)return
 const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=r.top+r.height/2-e.clientY
 if(origin.index>=0&&Math.hypot(e.clientX-origin.x,e.clientY-origin.y)<10)return
 origin.index=-1;stepLeft=0
 const scale=Math.max(r.width*.32,Math.hypot(x,y))
 setAxis(x/scale,y/scale,Math.hypot(x,y)<20?-1:(Math.round(Math.atan2(x,y)*4/Math.PI)+8)%8)
}
stick.onpointerdown=e=>{
 if(padPointer!==null||pop.open||e.button!==0)return
 clearPad();padPointer=e.pointerId;hint.hidden=true;auto(false)
 const index=ringKeys.indexOf(e.target.closest('.padKey'))
 origin={index,x:e.clientX,y:e.clientY}
 stick.setPointerCapture(e.pointerId)
 if(index<0)joystick(e)
 else{pressKey(index);stepLeft=.16;stepping=true}
}
stick.onpointermove=joystick
stick.onpointerup=e=>{
 if(e.pointerId!==padPointer)return
 padPointer=null;origin=null
 if(stepLeft<=0)clearPad()
}
stick.onlostpointercapture=stick.onpointercancel=e=>{if(e.pointerId===padPointer)clearPad()}
stick.oncontextmenu=e=>e.preventDefault()
function tickRing(dt){
 if(!stepping&&padPointer===null)return
 if(pop.open||$('controls').hidden||$('game').hidden){clearPad();return}
 if(stepping&&stepLeft<=0&&padPointer===null){clearPad();return}
 stepLeft=Math.max(0,stepLeft-dt)
}

window.addEventListener('keydown',e=>{
 if(e.target.closest?.('.padKey')&&['Space','Enter'].includes(e.code))return
 if(!active||pop.open||window.placeCards?.active())return
 if(free){
  if(e.code==='Escape'){if(free.trip)home();else locations();return}
  if(['KeyW','KeyA','KeyS','KeyD','KeyQ','KeyE','PageUp','PageDown','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code)){keys.add(e.code);e.preventDefault()}
  return
 }
 if(e.code==='Escape'){journey.showMap();return}
 if(walking()&&['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyW','KeyA','KeyS','KeyD','Space'].includes(e.code)){
   e.preventDefault()
   if(autowalk&&!['ArrowRight','ArrowLeft','KeyA','KeyD'].includes(e.code))auto(false)
   keys.add(e.code)
 }
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>{clearInputs();save()})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  cancelAnimationFrame(frameId);frameId=0
  clearInputs();speak('');save()
 }else resumeDrawing()
})
window.addEventListener('pagehide',()=>{speak('');save()})
// Track the extra distance beyond Grandpa's place in the group, in scene units.
function remainingLapVoice(){
 const line=lapVoice,a=narrationAudio
 if(!line&&sound&&deviceLap?.stage===stage&&deviceLap.lap===lap&&synth?.speaking&&performance.now()<deviceLap.until)return .5
 if(!line||line.stage!==stage||line.lap!==lap||!sound)return 0
 const now=performance.now()
 if(a.currentTime!==line.clock){line.changed=now;line.clock=a.currentTime}
 // An unavailable recording must never strand the walker, including on a weak connection.
 if(now-line.changed>2500){lapVoice=null;return 0}
 if(a.ended||a.paused)return now-line.changed<320?.06:0
 if(!Number.isFinite(a.duration))return .5
 return Math.max(.02,a.duration-a.currentTime)/Math.max(.1,a.playbackRate)
}
function elderPace(dt,speed){
 const length=stage==='tawaf'?97.39:48
 const base=1/roundDuration(stage,lap,false,shortRounds)
 const pace=base*.78
 if(waiting){
  elderGap=Math.max(0,elderGap-dt*1.12)
  if(elderGap<.05){waiting=false;matchedPace=true;restoreGuide()}
  return 0
 }
 const together=matchedPace?Math.min(speed,pace):speed*.94
 elderGap=Math.max(0,elderGap+(together-pace)*dt*length)
 if(elderGap>2.85){
  waiting=true
  guide(familyCopy.wait,true)
 }
 return together
}
function update(dt){
 if(turn>0){turn=Math.max(0,turn-dt/(shortRounds?.78:1.35));return false}
 const forward=hold||autowalk||keys.has('ArrowUp')||keys.has('KeyW')||keys.has('Space')
 const back=joyY<-.27||keys.has('ArrowDown')||keys.has('KeyS')
 const side=joyX+Number(keys.has('ArrowRight')||keys.has('KeyD'))-Number(keys.has('ArrowLeft')||keys.has('KeyA'))
 let speed=forward?1:0,strafe=false
 if(inputMode==='joystick'){
  const vector=freeVector(dt,forward,side)
  speed=vector.speed;strafe=vector.strafe
 }else{
 if(back&&!reversing)guide(stage==='tawaf'?'انتبه للاتجاه. الكعبة على يسارنا، نتحرّك للأمام مع الطائفين.':'هيا نتبع الأسهم للأمام مع أهلنا.',true)
 reversing=back
 if(back){if(waiting)elderPace(dt,0);return false}
 if(Math.abs(side)>.2){
   lane+=side*dt*2.1
   if(Math.abs(lane)>1.05&&!$('guide').classList.contains('warn'))guide('لنبقَ في الممرّ مع أهلنا. حرّك العصا إلى الأمام.',true)
   lane=Math.min(1.05,Math.max(-1.05,lane))
   arrowLane=lane
 }else if(inputMode==='arrows')lane+=(arrowLane-lane)*(1-Math.exp(-dt*10))
 else lane*=Math.exp(-dt*3.1)
 speed=forward?1:joyY>.18?joyY:0
 }
 const withGrandpa=(stage==='tawaf'||stage==='sai')&&companions.includes('grandpa-reda')
 if(!speed){
  if(withGrandpa)elderPace(dt,0)
  if(strafe&&(sinceSave+=dt)>1){sinceSave=0;save()}
  return strafe
 }
 if(!waiting&&$('guide').classList.contains('warn')&&Math.abs(side)<.2)restoreGuide()
 const z=(24-48*f)*(lap%2?-1:1),green=stage==='sai'&&z>10&&z<20
 if(green&&!inGreen)note(gender==='girl'?'نواصل المشي بين العلامتين':'هنا يُسرع الرجال إن تيسّر')
 inGreen=green
 const duration=stage==='approach'?(sound?10:5):stage==='align'?(sound?10:4):roundDuration(stage,lap,sound,shortRounds)
 const faster=gender==='boy'&&(green||stage==='tawaf'&&lap<3)
 const natural=speed*(faster?1.18:1)/duration
 const remaining=remainingLapVoice()
 const rate=remaining>0?Math.min(natural,(1-f)/(remaining+.04)):natural
 const pace=withGrandpa?elderPace(dt,rate):rate
 if(!pace)return strafe
 const lastPosition=f+behind
 const u=Math.max(backLimit(),lastPosition+dt*pace)
 behind=Math.min(0,u);f=Math.max(0,u)
 if((stage==='approach'||stage==='align')&&Math.abs(lane)>1.25)f=Math.min(f,.998)
 if(f+behind===lastPosition){if(strafe&&(sinceSave+=dt)>1){sinceSave=0;save()}return strafe}
 // Only the real audio clock advances the final boundary. Multiple physics steps can
 // run in a single frame on a slow phone, while audio.currentTime remains unchanged.
 if(remaining>0)f=Math.min(f,.99999)
 if(f>=1){
   f=0;behind=0;arrowLane=0;heading=null
   if(inputMode!=='joystick'){lane=0;world.center()}
   else if(stage==='sai'){lane=-lane;world.center()}
   if(stage==='approach'){go('enter');return false}
   if(stage==='align'){go('direction');return false}
   lap++;elderGap=0;chime([550,825])
   if(lap>=7){journey.advance(stage==='tawaf'?'rounds':'finish');return false}
   if(stage==='sai')turn=1
   walkingGuide();updateBar();save()
 }
 if((sinceSave+=dt)>1){sinceSave=0;save()}
 $('track').firstElementChild.style.width=f*100+'%'

 return true
}
let last=0,frameId=0
function resumeDrawing(){
 if(frameId||document.hidden)return
 last=performance.now()
 frameId=requestAnimationFrame(frame)
}
function frame(now){
 if(document.hidden){frameId=0;return}
 frameId=requestAnimationFrame(frame)
 const elapsed=Math.max(0,(now-last)/1000),dt=Math.min(elapsed,.1);last=now
 tickRing(dt)
 if(globalThis.prayerWorld?.playing()||globalThis.storyPlayer?.playing()){if(!pop.open)world.draw(dt,0,0,0,false);return}
 if(!active||pop.open||window.placeCards?.active()||document.hidden||document.body.classList.contains('parentTour'))return
 if(free?.trip){madinahTrip.tick(dt);return}
 if(free){tickTour(dt);return}
 if(entryTime){
  entryTime=Math.max(0,entryTime-dt)
  if(entryTime>0){world.draw(dt,1-entryTime/1.38,0,0,true);return}
  go('arrival')
  if(!calmJourney())$('world').animate([{opacity:.15},{opacity:1}],{duration:400})
  return
 }
 // Slow GPUs can take over 100 ms to draw. Keep the clock for walking separate from pose smoothing.
 let moving=false
 if(walking()){
  const original=stage
  let remaining=Math.min(elapsed,1)
  while(remaining>0&&stage===original&&!pop.open){
   const part=Math.min(.1,remaining)
   moving=update(part);remaining-=part
  }
 }
 walkingSound(dt,moving)
 if(stage==='tawaf')placeCards.umrahStop(stage,f)
 showRoute()
 world.draw(dt,f+behind,lane,lap,moving,turn,null,elderGap,inputMode==='joystick'&&walking()?{heading}:null)
}
new ResizeObserver(()=>{$('game').style.setProperty('--guide-bottom',$('guide').getBoundingClientRect().bottom+'px')}).observe($('guide'))
// A local calendar day keeps the skip rule independent of the journey save.
function presentAcademy(){
 const splash=$('fitraSplash'),skip=$('skipFitra'),now=new Date()
 const day=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-')
 const id='umrah.fitra.opened'
 let returning=false,firstVisit=false
 try{ const lastDay=localStorage.getItem(id);firstVisit=!lastDay;returning=lastDay===day;localStorage.setItem(id,day) }catch{}
 localize(skip)
 splash.querySelector('img').alt=tr('أكاديمية فِطْرَة')
 skip.hidden=!returning
 let timer
 function finish(){
  if(!splash.isConnected)return
  clearTimeout(timer)
  splash.remove()
  const ready=()=>{mainPanel.inert=false;mobile.afterWelcome();window.childName?.welcome(firstVisit)}
  if(!firstVisit||!window.homeHub?.firstStar(ready))ready()
 }
 if(returning){
  splash.classList.add('canSkip')
  splash.onclick=finish
 }
 requestAnimationFrame(()=>{
  splash.classList.add('presenting')
  timer=setTimeout(finish,2000)
 })
}
home();applyLanguage();mobile.init();presentAcademy();resumeDrawing()

