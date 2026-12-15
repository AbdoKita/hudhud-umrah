// Madinah visit. The itinerary is a teaching model, not a live timetable or floor plan.
// REVIEW all devotional wording and poses with the designated specialist before release.
window.madinahTrip=(()=>{
 const C=cityCopy,L=(ar,en)=>english?en:ar,t=k=>C[k][+english],num=n=>english?String(n):digits(n)
 const child=()=>playerChoice.current()||playerId||'adam'
 const girl=()=>players[child()].gender==='girl',parent=()=>girl()?L('ماما','Mom'):L('بابا','Dad')
 const root=document.createElement('section')
 const photoAt={bricks:'quba',road:'courtyard',door:'dome',garden:'hall',dates:'dates',shade:'shades'}
 function showPhoto(id){
  root.querySelector('.placeCard')?.remove()
  if(id)($('mdArrival')||root).append(placeCards.card(id))
 }
 root.id='cityTrip';root.hidden=true;$('game').append(root)
 const clip=new Audio()
 clip.preload='none'
 let onVisit=false,slot=1,route=[],near=false,lastNear,goal,station,verseNo,cover,orders=[],orderIndex,elapsed=0,autoPrayer=false
 const saveKey='fitra.madinah.1'
 function load(){try{return JSON.parse(childProfiles.storage.getItem(saveKey))||{}}catch{return {}}}
 function save(values){try{childProfiles.storage.setItem(saveKey,JSON.stringify({...load(),...values}));return true}catch{return false}}
 const stops=()=>[L('مسجد قباء','Quba Mosque'),L('المسجد النبوي','The Prophet’s Mosque'),L('سوق المدينة','Madinah market')]
 const el=(tag,cls,text)=>{
  const node=document.createElement(tag);node.className=cls
  if(text!=null)node.textContent=text
  return node
 }
 function btn(id,label,action,main=false){
  const b=el('button','ui-btn '+(main?'ui-primary':'ui-secondary'),label)
  b.id='city'+id;b.type='button';b.onclick=action;return b
 }
 // Keep the local voice map available offline, including on file pages.
 const recordings={
  "شايفين القبّة الخضرا؟ ده المسجد النَّبَوي. يلّا نروح للباب.": "ar800",
  "See the green dome? Let’s go to the door.": "en800",
  "إحنا في مُصَلَّى الرِّجال. ندوّر على السجّادة الخضرا قُرْب المِنْبَر.": "ar801",
  "Men’s area · Look for the green carpet near the pulpit.": "en801",
  "إحنا في مُصَلَّى السَّيِّدات. ندوّر على السجّادة الخضرا قُرْب المِنْبَر.": "ar802",
  "Women’s area · Look for the green carpet near the pulpit.": "en802",
  "نروح لِرَفّ المَصَاحِف، ونختار مُصْحَف.": "ar803",
  "Find the shelf and choose a Mushaf.": "en803",
  "نمشي بالأسهم، أو نضغط على زرّ امشي معايا.": "ar804",
  "Use the arrows or tap “Walk with me”.": "en804",
  "بنبدأ الصلاة وإحنا واقفين. أوّل حاجة، تَكْبِيرَةُ الإِحْرَام.": "ar805",
  "Stand and begin with the opening takbir.": "en805",
  "وإحنا واقفين، بنقرأ سُورَة الفَاتِحَة.": "ar806",
  "Recite Al-Fatihah while standing.": "en806",
  "نركع، ونطْمَئِنّ في الرُّكوع.": "ar807",
  "Bow and pause calmly.": "en807",
  "نرفع من الرُّكوع ونقف مستقيمين، ونطْمَئِنّ.": "ar808",
  "Rise from bowing and stand upright.": "en808",
  "نسجد السَّجْدة الأولى، ونطْمَئِنّ في السُّجود.": "ar809",
  "Make the first prostration calmly.": "en809",
  "نَجْلِسُ بَيْنَ السَّجْدَتَيْنِ بِطُمَأْنِينَة.": "ar810",
  "Sit calmly between the two prostrations.": "en810",
  "نسجد السَّجْدة التانية، ونطْمَئِنّ في السُّجود.": "ar811",
  "Make the second prostration.": "en811",
  "نجلس عشان نقرأ التَّشَهُّد الأوّل.": "ar812",
  "Sit for the first tashahhud.": "en812",
  "نجلس للتَّشَهُّد الأخير، ونصلّي على النبيّ صلّى الله عليه وسلّم.": "ar813",
  "Sit for the final tashahhud and send blessings upon the Prophet.": "en813",
  "نختم الصلاة بالتَّسْليم.": "ar814",
  "Finish the prayer with the taslim.": "en814",
  "جارنا بيسلّم علينا. نقرّب من الغصن اللي على الطريق.": "ar817",
  "A neighbor says hello. Find the little branch.": "en817",
  "نمشي بهدوء لحدّ الصَّفّ.": "ar818",
  "Walk quietly to the prayer row.": "en818"
 }
 function say(text){
  const file=recordings[text]
  if(file)speak(text,false,'voice/'+file+'.mp3')
  else speak(text)
 }
 function silence(){clip.onended=clip.onerror=null;clip.pause();if(clip.hasAttribute('src')){clip.removeAttribute('src');clip.load()}speak('')}
 function audio(src,after){
  silence()
  const retry=()=>{if(onVisit)note(L('الصوت مش متاح دلوقتي. ممكن نجرّب تاني.','Recording unavailable. Try again.'))}
  clip.src='voice/'+src+'.mp3';clip.onended=after||null;clip.onerror=retry
  clip.play().catch(e=>{if(e.name!=='AbortError')retry()})
 }
 function dialog(title,copy,...buttons){
  modal(title,'','cityPopup')
  if(copy)$('content').append(el('p','',copy))
  $('content').append(...buttons)
 }
 const prayerName=()=>C.names[slot][+english]
 // Share the walk, reading and family poses. Only Madinah has the
 // Rawdah, Zamzam stop, courtyard route and passport stamp.
 const inQibli=()=>free?.trip&&free.key==='qibli'
 const indoors=key=>key==='pillars'||key==='qibli'
 // The same family, joystick, route arrows and photo viewer as Madinah.
 const routeQ=[
  ['plaza',-11,20,-16,26,.31],['rock',-5,14,-11,20,.19],
  ['arcade',0,10.5,-5,14,0],['chain',15.5,0,8,4,.09],
  ['hallQ',0,26,8,15,Math.PI],['detailQ',3,-6,3,10,-.28]
 ]
 const trailHistory=[]
 function aqsa(i,point,fromTrail=false){
  if(!fromTrail)trailHistory.length=0
  if(typeof landmarkData==='undefined')return mobile.whenReady(()=>aqsa(i,point))
  onVisit=true;station=null;slot=1;autoPrayer=false
  const area=i===5?'qibli':'aqsa'
  const [,x,z]=routeQ[i]
  const dest='aq'+i
  points[dest]=[x,z];photoAt[dest]=routeQ[i][0]
  if(!point&&free?.trip&&free.key===area&&free.trail!=null){
   free.trail=i;walk(dest)
  }else enter(area,dest,0,point)
  saveWalk()
 }
 function saveWalk(){
  if(free?.trail==null)return
  const {x,z,a,b,trail}=free
  qudsTrip.checkpoint(trail,{phase:'walk',x,z,a,b})
 }
 window.addEventListener('pagehide',saveWalk)
 function advanceQ(){
  const i=free.trail
  if(i<5){
   trailHistory.push({i,phase:'walk',x:free.x,z:free.z})
   aqsa(i+1,null,true);return
  }
  const box=panel('pause',qudsTrip.title(5),qudsTrip.describe(5,true),
   btn('ReadHere',qudsTrip.title(6),()=>qibli(6),true),
   btn('PrayHere',qudsTrip.title(7),()=>qibli(7),true),
   btn('Courtyard',L('نرجع للساحات','Back to courtyard'),()=>aqsa(0)))
  box.classList.add('aqChoices')
 }
 function qibli(activity,point){
  if(typeof landmarkData==='undefined')return mobile.whenReady(()=>qibli(activity,point))
  const reading=activity===6
  function start(wash){
   onVisit=true;station=null;autoPrayer=false
   verseNo=0;cover='green'
   const resume=()=>{
    if(!onVisit)return
    qudsTrip.checkpoint(activity,reading?{phase:'book'}:{phase:'row',slot})
    enter('qibli',reading?'book':'row')
   }
   if(wash){
    pop.close();$('home').hidden=true
    prayerWorld.practice(child(),resume)
   }else resume()
  }
  function ready(){
   dialog(t('wudu'),t('pure'),btn('Wash',t('wudu'),()=>start(true)),btn('Already',t('ready'),()=>start(false),true),
    btn('Back',L('رجوع','Back'),()=>qibli(activity)))
   $('cityBack').dataset.parent='prayers'
  }
  if(reading&&point?.phase==='read'&&Number.isInteger(point.verse)&&point.verse>=0&&point.verse<7){
   onVisit=true;station=null;slot=1;autoPrayer=false
   cover=point.cover==='blue'?'blue':'green';verseNo=point.verse
   enter('qibli','resumeRead');return
  }
  if(!reading&&point?.phase==='pray'&&Number.isInteger(point.slot)&&C.names[point.slot]&&Number.isInteger(point.step)&&point.step>=0){
   onVisit=true;station=null;slot=point.slot
   enter('qibli','resumePrayer',point.step);return
  }
  if(reading){
   slot=1
   dialog(t('wudu'),t('pure'),btn('Wash',t('wudu'),()=>start(true)),btn('Already',t('ready'),()=>start(false),true),
    btn('Back',L('محطّات الأقصى','Al-Aqsa stops'),qudsTrip.map))
  }else{
   dialog(qudsTrip.title(7),t('sim'),...C.names.map((n,i)=>btn('Prayer'+i,n[+english],()=>{slot=i;ready()})),
    btn('Back',L('محطّات الأقصى','Al-Aqsa stops'),qudsTrip.map))
  }
 }
 function practicePicker(){
  dialog(salahSteps.map[+english],salahSteps.pick[+english],...C.names.map((n,i)=>btn('Prayer'+i,n[+english],()=>{
   slot=i
   const start=wash=>{
    onVisit=true;station=1;autoPrayer=false
    if(wash){
     pop.close();$('home').hidden=true
     prayerWorld.practice(child(),()=>{if(onVisit)enter('pillars','practice')})
    }else enter('pillars','practice')
   }
   dialog(t('wudu'),t('pure'),btn('Wash',t('wudu'),()=>start(true)),btn('Already',t('ready'),()=>start(false),true))
  })))
 }
 function practiceLesson(){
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
  const close=()=>{home();prayerWorld.journey.showMap()}
  const back=btn('PrevStep',txt('back'),()=>paint(index-1))
  const next=btn('NextStep',txt('next'),()=>paint(index+1),true)
  const replay=btn('StepVoice',txt('again'),()=>{if(!sound)setSound(true);say(copy.textContent)})
  const quit=btn('StopStep',txt('close'),close)
  root.replaceChildren(panel,quit)
  actions.append(back,replay,next)
  function paint(i){
   if(i<0)return
   if(i===sequence.length){
    home()
    dialog(prayerName(),txt('end'),btn('Other',txt('choose'),practicePicker,true),btn('Done',txt('close'),()=>prayerWorld.journey.showMap()))
    return
   }
   index=i
   const {unit,step}=sequence[i]
   c.practice=step;c.walking=false;c.action='pray'
   const keys={open:'takbir',stand:unit>1?'rise':'qiyam',bow:'ruku',rise:'itidal',down:'sujud',sit:'jalsa',second:'sujud2',first:'tashahhud',last:'tashahhud',peace:'taslim'}
   c.order={key:keys[step],unit}
   back.disabled=!i
   progress.textContent=prayerName()+' · '+txt('unit')+' '+num(unit)+' '+txt('of')+' '+num(n)
   copy.textContent=salahSteps.steps[step][+english]
   say(copy.textContent)
  }
  paint(0)
 }

 // Add optional practice to the prayer map only. Leave lesson progression and locks alone.
 new MutationObserver(()=>{
  if(!pop.open||!pop.classList.contains('j-map')||pop.dataset.world!=='prayer'||active||prayerWorld.playing()||$('cityFive'))return
  const resume=$('j-resume')
  if(!resume)return
  resume.before(btn('Five',salahSteps.map[+english],practicePicker,true))
 }).observe($('content'),{childList:true})
 function choose(){
  if(onVisit)home()
  const data=load()
  dialog(L('رحلة المدينة المنوّرة','Madinah adventure'),'')
  pop.classList.add('mdMap')
  const banner=el('div','mdBanner')
  banner.innerHTML='<img alt="" src="guide.svg"><div><strong></strong><small></small></div>'
  banner.querySelector('strong').textContent=L('يوم في المدينة مع '+parent(),'A day with '+parent())
  banner.querySelector('small').textContent=L('نمشي ونكتشف سوا','Let’s explore together')
  $('content').append(banner)
  const descriptions=[L('نبني نموذج بالطوب سوا','Build a model together'),L('من الساحات للمصحف وصفّ الصلاة','Explore, read and join the row'),L('نوزن التمر بأمانة','Weigh dates fairly')]
  stops().forEach((label,i)=>{
   const b=btn('Stop'+i,'', ()=>{homeHub.rememberTrip('madinah',i);station=i;if(i===1)prepare();else begin(i)})
   b.className='mdStop';b.innerHTML='<i></i><span><strong></strong><small></small></span><b></b>'
   b.querySelector('i').textContent=num(i+1)
   b.querySelector('strong').textContent=label;b.querySelector('small').textContent=descriptions[i]
   b.querySelector('b').textContent=data[i]?'✓':L('‹','›')
   $('content').append(b)
  })
  $('content').append(btn('Album',L('ألبوم الصور الحقيقية','Real photo album'),placeCards.album))
  if(data[1])$('content').append(btn('Passport',L('ختم المدينة في جوازي','Madinah stamp'),()=>stamp(choose)))
 }
 function prepare(){
  const id=child();playerChoice.select(id)
  dialog(L('نستعدّ للزيارة','Get ready'),L('نختار لبس نضيف ونستعدّ مع '+parent()+' للوضوء.','Let’s choose clean clothes and get ready with '+parent()+'.'))
  const pic=el('img','mdChild');pic.src=players[id].picture;pic.alt=tr(players[id].label)
  $('content').append(pic,btn('Clothes',L('أختار لبسي','Choose clothes'),()=>wardrobe.open(prepare)),
   btn('Continue',L('جاهزين','Ready'),times,true),btn('Back',L('المحطّات','Stops'),choose))
 }
 function times(){
  dialog(t('title'),t('sim'),...C.names.map((n,i)=>btn('Prayer'+i,n[+english],()=>{
   slot=i
   dialog(t('wudu'),t('pure'),btn('Wash',t('wudu'),()=>begin(1,true)),btn('Already',t('ready'),()=>begin(1),true))
  })))
 }
 function begin(i,wash=false){
  station=i;onVisit=true;verseNo=0;cover='green'
  if(wash){
   pop.close();$('home').hidden=true
   prayerWorld.practice(child(),()=>{if(onVisit)enter('madina','road')})
  }else if(i===1)enter('madina','road')
  else enter(i?'souq':'quba',i?'dates':'bricks')
 }
 function enter(key,dest,resumeAt=0,point=null){
  if(!onVisit)return
  if(typeof landmarkData==='undefined')return mobile.whenReady(()=>{if(onVisit)enter(key,dest)})
  world??=createWorld()
  if(pop.open)pop.close()
  clearInputs();silence();clearTimeout(restore);clearTimeout(cameraHint)
  document.body.classList.add('roaming','cityMode')
  for(const id of ['home','guide','progress','view','choices','walkers','map','freeUI','tour','note'])$(id).hidden=true
  hint.hidden=true;$('game').hidden=root.hidden=false
  active=true
  const inside=indoors(key),yard=key==='madina',young=ageBand()==='4-6'
  free={key,trip:true,x:inside?-3:0,z:inside?10:yard?17:9,a:0,b:inside?.06:yard?.42:.24,face:Math.PI,y:1.67,fov:65,
   prayerTime:station===1||key==='qibli'?slot:1,walking:false,bricks:0,amount:0,weight:young?2:3,straight:false,drink:0,pageTime:0}
  if(key==='qibli'&&dest==='book')free.x=3
  const trail=/^aq[0-5]$/.test(dest)
  if(trail){
   free.trail=Number(dest.slice(2))
   const [,,,x,z]=routeQ[free.trail]
   free.x=x;free.z=z
   if(point?.phase==='walk'&&Number.isFinite(point.x)&&Number.isFinite(point.z)&&can(point.x,point.z)){
    free.x=point.x;free.z=point.z
   }
  }
  world.set('visit',players[child()].gender,key,child())
  root.classList.toggle('qibliTrip',key==='qibli')
  root.classList.toggle('aqWalk',trail)
  const inQuds=key==='qibli'||key==='aqsa'
  root.replaceChildren(btn('Home',t('home'),home),btn('Map',inQuds?L('الأقصى','Al-Aqsa'):L('المحطّات','Stops'),inQuds?()=>{home();qudsTrip.map()}:choose))
  const activity=el('section','mdPanel');activity.id='mdPanel';activity.setAttribute('aria-live','polite')
  root.append(activity)
  if(dest==='resumeRead'){goal='book';read()}
  else if(dest==='resumePrayer'){goal='row';free.straight=true;lesson(resumeAt)}
  else if(dest==='practice'){
   const n=[2,4,4,3,4][slot]
   free.straight=true
   panel('row',prayerName(),L('صلاة '+C.names[slot][0]+' '+({2:'ركعتين',3:'تلات ركعات',4:'أربع ركعات'})[n]+'.',prayerName()+' is '+n+' rakʿahs.'),btn('Try',salahSteps.try[+english],practiceLesson,true))
  }else if(dest==='shade')shade()
  else walk(dest)
  tick(0)
 }
 function stop(){
  if(!onVisit)return
  saveWalk()
  onVisit=false;route=[];autoPrayer=false
  silence();root.hidden=true;root.replaceChildren()
  if(free?.trip)free=null
  document.body.classList.remove('roaming','cityMode')
  $('walkers').hidden=$('guide').hidden=$('map').hidden=false
  active=false
 }
 function panel(action,title,copy,...buttons){
  showPhoto(null)
  silence();clearInputs();route=[];free.walking=false;free.action=action
  $('controls').hidden=true
  $('cityFocus')?.remove();$('mdArrival')?.remove()
  const box=$('mdPanel');box.hidden=false;box.className='mdPanel md-'+action
  const row=el('div','mdActions');row.append(...buttons)
  box.replaceChildren(el('h2','',title))
  if(copy){
   if(littleReader()&&action==='sale'&&!free.revealed)copy=L('إزاي نبيّن التمر المبلول للمشتري؟','How can the buyer see the wet dates?')
   if(littleReader()&&action==='build'&&free.bricks<4)copy=L('نبني نموذج مسجد قباء معًا.','Let’s build a model of Quba Mosque.')
   if(littleReader()&&action==='shade')copy=L('نتفرّج على الحمام من بعيد.','Watch the pigeons from a distance.')
   box.append(el('p','',copy))
  }
  box.append(row)
  return box
 }
 const points={bricks:[0,2.57],dates:[0,2.63],road:[0,5.44],door:[0,-16.8],garden:[-3,-8.15],book:[3,2.89],water:[3,-1.9],row:[-3,4]}
 function targetName(){
  if(free.trail!=null){
   const i=free.trail
   if(!near)return qudsTrip.title(i)
   return i===5?L('المصحف والصلاة','Read or pray'):i===4?L('ندخل الجامع القِبلي','Enter Qibli'):L('نروح إلى ','Next · ')+qudsTrip.title(i+1)
  }
  return {bricks:L('طوب البناء','Bricks'),dates:L('الميزان','Scales'),road:L('نخلّي الطريق آمن','Clear the path'),door:t('doorTarget'),
   garden:L('نكتشف الروضة','Explore the Rawdah'),book:t('book'),water:L('ماء زمزم','Zamzam water'),row:t('row')}[goal]
 }
 function walk(dest){
  silence();clearInputs();route=[];near=false;lastNear=null
  goal=free.goal=dest;free.action=null;free.goalPoint=points[goal];free.walking=false
  showPhoto(null);free.photoPoint=!!photoAt[goal]
  free.arrowOrigin=null
  $('controls').hidden=false;$('mdPanel').hidden=true
  $('cityFocus')?.remove();$('mdArrival')?.remove()
  const arrival=el('div','mdArrival');arrival.id='mdArrival'
  const guide=el('div','mdHint');guide.id='mdHint'
  const bird=el('img','');bird.src='guide.svg';bird.alt='هُدهُد'
  const line=free.trail!=null?L('اتبع السهام لحدّ علامة الكاميرا','Follow the arrows to the camera') :
   goal==='road'?L('جارنا بيسلّم علينا. نقرّب من الغصن اللي على الطريق.','A neighbor says hello. Find the little branch.'):
   goal==='door'?L('شايفين القبّة الخضرا؟ ده المسجد النَّبَوي. يلّا نروح للباب.','See the green dome? Let’s go to the door.'):
   goal==='garden'?L(girl()?'إحنا في مُصَلَّى السَّيِّدات. ندوّر على السجّادة الخضرا قُرْب المِنْبَر.':'إحنا في مُصَلَّى الرِّجال. ندوّر على السجّادة الخضرا قُرْب المِنْبَر.',(girl()?'Women’s area':'Men’s area')+' · Look for the green carpet near the pulpit.'):
   goal==='book'?L('نروح لِرَفّ المَصَاحِف، ونختار مُصْحَف.','Find the shelf and choose a Mushaf.'):
   goal==='row'?L('نمشي بهدوء لحدّ الصَّفّ.','Walk quietly to the prayer row.'):
   L('نمشي بالأسهم، أو نضغط على زرّ امشي معايا.','Use the arrows or tap “Walk with me”.')
  const brief={road:L('نقرّب من الغصن.','Find the branch.'),door:L('نروح لباب المسجد.','Walk to the mosque door.'),garden:L('ندوّر على السجّادة الخضرا قرب المنبر.','Find the green carpet near the pulpit.')}
  guide.append(bird,el('span','',(littleReader()&&brief[goal])||line))
  arrival.append(guide)
  root.append(arrival,btn('Focus','',focus,true))
  faceGoal()
  if(free.trail==null)say(line)
  else{
   guide.lastChild.textContent=num(free.trail+1)+' / '+num(6)+' · '+qudsTrip.title(free.trail)
   guide.lastChild.dataset.name=guide.lastChild.textContent
   guide.lastChild.append(el('small','aqTip',line))
  }
 }
 function faceGoal(){
  const [x,z]=points[goal];free.a=Math.atan2(x-free.x,free.z-z)
  free.b=free.key==='madina'?.42:indoors(free.key)?.095:.23
  if(free.key==='aqsa')free.b=.27
 }
 function can(x,z){
  if(free.key==='aqsa'){
   if(x< -18||x>18.2||z< -6||z>29||!permitted('aqsa',x,z,1.67))return false
   if(Math.abs(z-7)<.94&&(Math.abs(x)>6.05||Math.abs(Math.abs(x)-2.28)<.83))return false
   return true
  }
  return permitted(free.key,x,z,1.67)&&(!indoors(free.key)||(Math.hypot(x-3,z-1.6)>.94&&Math.hypot(x-5,z-3.55)>1.01&&(free.key==='qibli'||(Math.hypot(x-3,z+3.45)>1.46&&Math.hypot(x+4.5,z+10)>1.89))))
 }
 // Short grid search only on a request to walk together. Avoid the hall columns and book stand.
 function findRoute(){
  const [gx,gz]=points[goal],queue=[[free.x,free.z,null]],seen=new Set()
  const count=Math.max(1,Math.ceil(Math.hypot(gx-free.x,gz-free.z)*3))
  const straight=Array.from({length:count},(_,i)=>[free.x+(gx-free.x)*(i+1)/count,free.z+(gz-free.z)*(i+1)/count])
  if(straight.every(([x,z])=>can(x,z)))return straight
  for(let i=0;i<queue.length&&i<25000;i++){
   const n=queue[i],[x,z]=n
   if(Math.hypot(gx-x,gz-z)<.66){
    const path=[];for(let b=n;b[2];b=b[2])path.push(b)
    return path.reverse()
   }
   for(const [dx,dz] of [[0,-.5],[.5,0],[0,.5],[-.5,0],[.5,.5],[-.5,-.5],[-.5,.5],[.5,-.5]]){
    const key=Math.round((x+dx)*2)+','+Math.round((z+dz)*2)
    if(!seen.has(key)&&can(x+dx,z+dz)&&can(x+dx/2,z+dz/2)){seen.add(key);queue.push([x+dx,z+dz,n])}
   }
  }
  return []
 }
 function arrows(c){
  if(near){c.chevrons=[];c.arrowOrigin=null;return}
  if(c.arrowOrigin&&Math.hypot(c.x-c.arrowOrigin[0],c.z-c.arrowOrigin[1])<.64)return
  c.arrowOrigin=[c.x,c.z]
  const path=route.length?route:findRoute()
  c.chevrons=[]
  let x=c.x,z=c.z,dist=0
  for(const [nx,nz] of path){
   dist+=Math.hypot(nx-x,nz-z)
   if(dist>=1.6&&Math.hypot(nx-c.goalPoint[0],nz-c.goalPoint[1])>1.06){
    const rot=Math.atan2(nx-x,nz-z)
    const ax=nx+.58*Math.cos(rot),az=nz-.58*Math.sin(rot)
    c.chevrons.push(can(ax,az)?[ax,az,rot]:[nx,nz,rot])
    if(c.chevrons.length===11)break
    dist=0
   }
   x=nx;z=nz
  }
 }
 function focus(){
  if(!free?.trip||free.action)return
  if(near&&free.trail!=null){advanceQ();return}
  if(near){({bricks:build,dates:weigh,road:road,door:door,garden:garden,book:pickBook,water:drink,row:lineUp})[goal]();return}
  if(route.length)route=[]
  else{faceGoal();route=findRoute();if(!route.length)note(L('نقرّب شوية بالعصاية','Move a little closer with the stick'))}
  lastNear=null
 }
 function move(dt){
  const c=free
  const key=(a,b)=>Number(keys.has(a)||keys.has(b))
  let f=joyY+key('ArrowUp','KeyW')-key('ArrowDown','KeyS'),s=joyX+key('ArrowRight','KeyD')-key('ArrowLeft','KeyA')
  const len=Math.hypot(f,s),inside=indoors(c.key)
  if(len>.09&&route.length){route=[];lastNear=null}
  const speed=inside?2.65:4.7
  let dx=(Math.sin(c.a)*f+Math.cos(c.a)*s)*speed*dt/Math.max(1,len)
  let dz=(-Math.cos(c.a)*f+Math.sin(c.a)*s)*speed*dt/Math.max(1,len)
  if(route.length){
   const [x,z]=route[0],d=Math.hypot(x-c.x,z-c.z)
   const step=Math.min(1,speed*dt/(d||1))
   dx=(x-c.x)*step;dz=(z-c.z)*step
   if(step===1)route.shift()
  }
  const x=c.x,z=c.z
  if(can(x+dx,z+dz)){c.x+=dx;c.z+=dz}
  else if(can(x+dx,z))c.x+=dx
  else if(can(x,z+dz))c.z+=dz
  c.walking=Math.hypot(c.x-x,c.z-z)>.0001
  if(c.walking){
   const angle=Math.atan2(c.x-x,c.z-z)-c.face
   c.face+=Math.atan2(Math.sin(angle),Math.cos(angle))*(calmJourney()?1:1-Math.exp(-dt*15))
  }
  const [gx,gz]=points[goal]
  near=Math.hypot(gx-c.x,gz-c.z)<(inside?1.08:1.22)
  arrows(c)
  if(near&&route.length){route=[];c.face=c.a+Math.PI}
  if(lastNear!==near){
   if(c.trail!=null){
    const i=c.trail,line=$('mdHint').lastChild
    line.textContent=line.dataset.name
    if(near){
     c.a=routeQ[i][5];c.b=i===5?.095:.375;c.face=Math.PI-c.a
     line.append(el('small','aqTip',qudsTrip.describe(i,true)))
     hudhudLine(qudsTrip.describe(i),840+i)
     saveWalk()
    }else line.append(el('small','aqTip',L('اتبع السهام لحدّ علامة الكاميرا','Follow the arrows to the camera')))
   }
   showPhoto(near?photoAt[goal]:null)
   c.photoPoint=!near&&!!photoAt[goal]
   const b=$('cityFocus')
   b.textContent=near?targetName():route.length?L('نقف شوية','Pause'):L('امشِ معايا','Walk with me')
   // Inside the ring the task button moves to the middle, where a child's thumb finds it.
   b.classList.toggle('mdHere',near)
   if(!near)b.append(el('small','',targetName()),el('i','mdDial'))
   lastNear=near
  }
  if(!near){
   if(c.key==='aqsa'&&c.trail!=null){
    const spot=routeQ.find(([id,x,z],i)=>i<5&&i!==c.trail&&Math.hypot(x-c.x,z-c.z)<1.7)
    const id=spot?.[0]
    if(id!==root.querySelector('.placeCard')?.dataset.photo)showPhoto(id)
   }
   const [ax,az]=c.chevrons[0]||points[goal]
   $('cityFocus').lastChild.style.transform='rotate('+(Math.atan2(ax-c.x,c.z-az)-c.a)+'rad)'
  }
 }
 function build(){
  // REVIEW Quba during the Hijrah, Bukhari 3906 and Saudipedia /en/quba-mosque.
  if(!free.introduced){
   free.introduced=true
   panel('build',stops()[0],L('قباء أول مسجد بناه النبي ﷺ لما وصل منطقة المدينة في الهجرة. يلا نعمل نموذج صغير بالطوب.','Quba was the first mosque the Prophet ﷺ built on arriving in the Madinah area. Let’s build a little model.'),
    btn('Model',L('نبني سوا','Build together'),build,true))
   return
  }
  const end=free.bricks>=4
  panel('build',stops()[0],end?L('كل واحد حطّ طوبة، وكملنا الحيطة سوا!','Together we finished the wall!'):L('ده نموذج صغير. نحطّ طوبة و'+parent()+' يشاركنا.','Let’s lay bricks with '+parent()+' on our little model.'),
   btn('Build',end?L('كارت قباء','Quba card'):L('نحطّ طوبة','Lay a brick'),()=>{
    if(end)return quiz(0)
    free.bricks=Math.min(4,free.bricks+(ageBand()==='4-6'?2:1));chime([392,523]);build()
   },true))
 }
 function weigh(){
  const {amount,weight}=free
  const minus=btn('Minus',L('نشيل تمرة','Remove one'),()=>{free.amount--;weigh()})
  const plus=btn('Plus',L('نضيف تمرة','Add one'),()=>{free.amount++;weigh()},true)
  minus.disabled=amount===0;plus.disabled=amount===5
  const text=amount===weight?L('الكفّتين اتساووا!','The pans are level!'):amount>weight?L('كفّة التمر أتقل. نشيل تمرة؟','Too heavy. Take one off?'):L('نحطّ التمر لحد ما الكفّتين يتساووا.','Add dates until the pans are level.')
  panel('weigh',L('الميزان الأمين','Fair scales'),text,minus,plus,...(amount===weight?[btn('Sell',L('نشوف التمر','Check the dates'),sale,true)]:[]))
 }
 // REVIEW Muslim 102, fictional market example.
 function sale(){
  panel('sale',L('بصّوا على صينيّة التمر','Look at the tray'),L('البياع غطّى التمر المبلول بالناشف. إزاي نخلّي المشتري يشوفه؟','The seller covered the wet dates with dry ones. How can the buyer see them?'),
   btn('Again',L('نسيبه تحت','Leave it hidden'),()=>{$('mdPanel').querySelector('p').textContent=L('المشتري مش شايف اللي تحت. نعمل إيه؟','The buyer can’t see underneath. Try again.')}),
   btn('Reveal',L('نطلّعه فوق','Bring it to the top'),()=>{
    free.revealed=true
    panel('sale',L('كده التمر باين','Now it’s visible'),L('الأمانة إننا نبيّن للمشتري حالة التمر.','Honesty means showing the buyer the condition of the dates.'),
     btn('Good',L('كارت السوق','Market card'),()=>{save({2:true});choose()},true))
   },true))
 }
 // REVIEW Bukhari 2989. A harmless branch on a pedestrian path.
 function road(){
  panel('pause',L('سلام عليكم!','Peace be upon you!'),L('جارنا سلّم علينا، وفيه غصن صغير في الطريق.','A neighbor greeted us. There’s a little branch on the path.'),
   btn('Hello',L('وَعَلَيْكُمُ السَّلَامُ','And peace be upon you'),()=>{
    panel('pause',L('نساعد اللي ماشي','Help others pass'),L('نشيل الغصن الصغير مع '+parent()+' ونسيب الطريق فاضي.','Clear the small branch with '+parent()+'.'),
     btn('Clear',L('نبعد الغصن','Move the branch'),()=>{
      free.goal='door'
      panel('pause',L('قال النبي ﷺ','The Prophet ﷺ said'),L('«وَيُمِيطُ الأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ»','Removing harm from the road is charity.'),btn('ToDoor',t('doorTarget'),()=>walk('door'),true))
     },true))
   },true))
 }
 // REVIEW Muslim 713a (entrance), Bukhari 168 (right side).
 function door(){
  panel('pause',t('doorTarget'),L('نخلّي المدخل فاضي ونحطّ الجزمة على الرف.','Leave the entrance clear and put the shoes on the rack.'),
   btn('Shoes',L('على الرفّ','Use the rack'),()=>{
    const open=()=>enter('pillars','garden')
    const box=panel('pause',L('ندخل برجلنا اليمين','Right foot first'),L('نهدّي صوتنا ونمشي براحة.','Keep our voices low and walk gently.'),btn('Enter',t('door'),open,true))
    const prayer=el('p','mdArabic','اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ')
    prayer.lang='ar';prayer.dir='rtl';box.lastChild.before(prayer)
   },true))
 }
 // REVIEW Bukhari 1196. This is a model and does not promise access to any particular area.
 function garden(){
  panel('pause',L('الروضة الشريفة','The Rawdah'),L('قال النبي ﷺ «ما بين بيتي ومنبري روضة من رياض الجنة».','The Prophet ﷺ said, “Between my house and my pulpit is a garden of the gardens of Paradise.”'),
   btn('Respect',L('نكمّل بهدوء','Continue quietly'),()=>{
    panel('pause',parent(),L('نمشي بهدوء، ونسيب مساحة للناس.','We walk quietly and give others space.'),
     btn('ToBook',L('نروح لركن المصاحف','Find the Quran shelf'),()=>walk('book'),true))
   },true))
 }
 function pickBook(){
  const box=panel('pause',L('ركن المصاحف','Quran shelf'),L('نختار مصحف ونقعد نقرا سوا.','Choose a Mushaf and sit together.'),
    ...['green','blue'].map((color,i)=>btn('Book'+i,L(i?'الأزرق':'الأخضر',i?'Blue':'Green'),()=>{cover=color;verseNo=0;read()})))
  box.classList.add('mdShelf')
 }
 // Family reading only. No recorded or synthesized recitation.
 function read(){
  free.pageTime=0
  if(inQibli())qudsTrip.checkpoint(6,{phase:'read',verse:verseNo,cover})
  const prev=btn('Previous',t('previous'),()=>{verseNo--;read()});prev.disabled=verseNo===0
  const next=btn('Next',verseNo===6?L('نرجّع المصحف','Return the Mushaf'):t('next'),()=>{
   
   if(verseNo===6){
    if(inQibli()){home();qudsTrip.finish()}else walk('water')
    return
   }
   verseNo++;read()
  },true)
  const box=panel('read',t('verse'),'',prev,next)
  box.dataset.cover=cover
  const page=el('div','mdPage',C.verses[verseNo]+' ﴿'+digits(verseNo+1)+'﴾')
  page.lang='ar';page.dir='rtl';page.id='cityPage'
  box.lastChild.before(page)
 }
 // REVIEW Muslim 2020a (right hand), Bukhari 1637 (Zamzam). No prescribed posture.
 function drink(){
  free.drink=0
  panel('water',L('ماء زمزم','Zamzam water'),L('نقول «بِسْمِ اللَّهِ» ونشرب بإيدنا اليمين.','We say Bismillah and drink with our right hand.'),
   btn('Drink',L('نشرب','Drink'),()=>{
    free.drink=1
    panel('water',L('كوب تاني عشان '+parent(),'Another cup for '+parent()),'',btn('Give',L('نسمع الأذان','Listen to the adhan'),()=>call(true),true))
   },true))
 }
 // ar702 is the human call by Aaqib Azeez, uploaded by Atcovi on Wikimedia Commons.
 function call(requested=false){
  const play=()=>audio(slot?'ar702':'ar421')
  panel('pause',C.names[slot][+english],t(slot?'listen':'fajrNote'),btn('Listen',t('again'),play),
   btn('Prepare',t('pray'),()=>walk('row'),true))
  if(sound||requested)play()
 }
 function lineUp(){
  free.straight=false
  panel('row',L('نسوّي الصف','Straighten the row'),L('نقرّب خطوة ونقف جنب '+parent()+'.','Take a step and stand beside '+parent()+'.'),
   btn('Align',L('نقف جنب بعض','Stand side by side'),()=>{
    free.straight=true
    const units=[2,4,4,3,4][slot]
    panel('row',L('جاهزين للصلاة','Ready to pray'),L('صلاة '+C.names[slot][0]+' '+({2:'ركعتين',3:'تلات ركعات',4:'أربع ركعات'})[units]+'.',C.names[slot][1]+' is '+units+' rakʿahs.'),btn('Pray',L('نصلّي سوا','Pray together'),lesson,true))
   },true))
 }
 // REVIEW Bukhari 757, Muslim 498 and 582. A guided rehearsal, never a score.
 function lesson(resumeAt=0){
  const count=[2,4,4,3,4][slot]
  orders=[]
  for(let unit=1;unit<=count;unit++){
   const moves=['qiyam','ruku','itidal','sujud','jalsa','sujud2']
   if(unit===1)moves.unshift('takbir')
   if(unit===count)moves.push('tashahhud','taslim')
   else if(unit===2)moves.push('tashahhud')
   for(const key of moves)orders.push({key:key==='qiyam'&&unit>1?'rise':key,unit})
  }
  orderIndex=Number.isInteger(resumeAt)&&orders[resumeAt]?resumeAt:0;autoPrayer=true;pose()
 }
 function pose(){
  if(orderIndex>=orders.length){
   autoPrayer=false
   if(inQibli()){home();qudsTrip.finish()}else enter('madina','shade')
   return
  }
  if(inQibli())qudsTrip.checkpoint(7,{phase:'pray',slot,step:orderIndex})
  const step=orders[orderIndex]
  const words={takbir:['التكبير','Opening takbir'],qiyam:['القيام','Standing'],rise:['القيام','Standing'],ruku:['الركوع','Bowing'],itidal:['الرفع من الركوع','Standing upright'],sujud:['السجود','Prostrating'],jalsa:['الجلوس بين السجدتين','Sitting'],sujud2:['السجدة الثانية','Second prostration'],tashahhud:['التشهّد','Tashahhud'],taslim:['التسليم','Taslim']}
  free.order=step;elapsed=0
  const back=btn('PrevStep',L('السابق','Back'),()=>{orderIndex--;pose()})
  back.disabled=orderIndex===0
  const cue={takbir:'open',qiyam:'stand',rise:'stand',ruku:'bow',itidal:'rise',sujud:'down',jalsa:'sit',sujud2:'second',tashahhud:step.unit===orders.at(-1).unit?'last':'first',taslim:'peace'}[step.key]
  const line=salahSteps.steps[cue][+english]
  const replay=()=>{elapsed=0;say(line)}
  const play=btn('Play',autoPrayer?L('وقفة','Pause'):L('كمّل','Continue'),()=>{
   autoPrayer=!autoPrayer
   play.textContent=autoPrayer?L('وقفة','Pause'):L('كمّل','Continue')
   if(autoPrayer)replay();else speak('')
  })
  const listen=btn('StepVoice',salahSteps.again[+english],()=>{if(!sound)setSound(true);replay()})
  panel('pray',words[step.key][+english]+' · '+C.names[slot][+english]+' · '+num(step.unit)+' / '+num(orders.at(-1).unit),line,back,play,listen,
   btn('NextStep',orderIndex===orders.length-1?(inQibli()?L('الأقصى','Al-Aqsa'):L('الساحات','Courtyard')):L('التالي','Next'),()=>{orderIndex++;pose()},true))
  replay()
 }
 function shade(){
  panel('shade',L('مظلّات الساحة','Courtyard canopies'),L('المظلّات بتفتح فوقنا! نتفرّج على الحمام من بعيد.','The canopies are opening! Watch the pigeons from a distance.'),
    btn('Remember',L('كارت المدينة','Madinah card'),()=>quiz(1),true))
  showPhoto(photoAt.shade)
 }
 function quiz(i){
  const questions=[
   [L('إيه اللي ساعدنا نكمّل الحيطة؟','How did we finish the wall?'),L('التعاون','Helping each other'),L('كل واحد يشتغل لوحده','Working alone')],
   [L('لما المكان يبقى زحمة نعمل إيه؟','What do we do in a crowd?'),L('نسيب مساحة للناس','Give others space'),L('نزاحم عشان نسبق','Push ahead')],
  ]
  const [question,yes,no]=questions[i]
  const choices=[btn('Good',yes,()=>{
   const saved=save({[i]:true})
   if(i===1)return stamp(()=>choose(),saved)
   panel('pause',stops()[i],L('في قباء تعلّمنا إن إيد مع إيد تقدر تبني.','In Quba we learned to build together.'),
    btn('Stations',L('محطّات الرحلة','Journey stops'),choose,true))
  }),btn('Again',no,()=>{
   $('mdPanel').querySelector('p').textContent=[L('مين كان بيساعدنا؟','Who was helping us?'),L('نفكّر في راحة اللي جنبنا.','Think of the person beside us.')][i]
  })]
  if(i!==1)choices.reverse()
  panel('pause',stops()[i],question,...choices)
 }
 function stamp(back,saved=true){
  const title=L('ختم المدينة المنوّرة','Madinah stamp')
  const task=L('مهمّة للبيت مع الأهل · نصلّي سوا النهارده ونتكلّم عن أجمل حاجة شفناها.','Family activity · Pray together today and share a favorite memory.')
  const paper=el('div','mdPost')
  const field=el('textarea','');field.maxLength=140;field.placeholder=L('دعاء لأهلي بخطّي…','My prayer for my family…')
  field.setAttribute('aria-label',field.placeholder);field.value=load().message||''
  const status=el('small','',saved?L('الكارت بيتحفظ على الجهاز ده بس.','This card stays on this device.'):L('تعذّر الحفظ على الجهاز.','Could not save.'))
  const keep=btn('Save',L('احفظ الكارت','Save card'),()=>{
   status.textContent=save({message:field.value})?L('الكارت اتحفظ في جوازي.','Card saved in my passport.'):L('تعذّر الحفظ.','Could not save.')
  })
  paper.append(field,keep,status)
  const done=btn('Done',L('رجوع','Back'),back,true)
  if(onVisit){const box=panel('stamp',title,task,done);box.lastChild.before(paper)}
  else dialog(title,task,paper,done)
 }
 function passport(grid){
  if(grid&&load()[1])grid.append(btn('Stamp',L('ختم المدينة','Madinah stamp'),()=>stamp(choose)))
 }
 function tick(dt){
  if(!onVisit||!free?.trip||placeCards.active())return
  if(!free.action)move(dt)
  if(free.action==='read')free.pageTime+=dt
  if(free.action==='pray'&&autoPrayer){
   elapsed+=dt
   const key=free.order.key
   const speaking=sound&&!narrationAudio.paused&&!narrationAudio.ended&&!narrationAudio.error
   if((!speaking||elapsed>15)&&elapsed>({taslim:3.4,rise:2.8,sujud:2.7,tashahhud:2.7}[key]||2.18)){orderIndex++;pose()}
  }
  world.draw(dt,0,0,0,free.walking,0,free)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clip.pause()})
 function back(){
  if(!free?.trip)return
  autoPrayer=false
  if(free.action==='read'){
   if(verseNo>0){verseNo--;read()}else{
    if(inQibli())qudsTrip.checkpoint(6,{phase:'book'})
    pickBook()
   }
  }else if(free.action==='pray'){
   if(orderIndex>0){orderIndex--;pose()}else{
    if(inQibli())qudsTrip.checkpoint(7,{phase:'row',slot})
    lineUp()
   }
  }else if(free.trail!=null){
   if(free.action){walk('aq'+free.trail);return}
   const last=trailHistory.pop()
   if(last)aqsa(last.i,last,true)
   else $('cityMap').click()
  }else if(free.action==='row'&&$('cityPray'))lineUp()
  else if(free.action&&($('cityBook0')||$('cityAlign')))walk($('cityBook0')?'book':'row')
  else if(inQibli()){
   const activity=goal==='book'?6:7
   home();qibli(activity)
  }else choose()
 }
 return {choose,stop,tick,passport,can,qibli,aqsa,back}
})()
