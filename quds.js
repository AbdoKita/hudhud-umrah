'use strict'
// A guided route through the existing, approximate Al-Aqsa and Qibli 3D scenes.
window.qudsTrip=(()=>{
 const rows=[
 ['aqsa',4,'ساحات الأقصى','Courtyards','يشمل المسجد الأقصى كلّ ما داخل السور من ساحات ومصلّيات وقباب.','Welcome to Jerusalem! Al-Aqsa Mosque includes everything inside the walls, from courtyards to prayer halls and domes.'],
 ['aqsa',0,'قبّة الصخرة','Dome of the Rock','هذه قبّة الصخرة. لون القبّة ذهبي، وللمبنى ثمانية أضلاع.','This is the Dome of the Rock. Its dome is golden, and the building has eight sides.'],
 ['aqsa',2,'البوائك','Arcades','انظر إلى الأعمدة والعقود. هذا الصفّ يُسمّى بائكة.','Look at the columns and arches. This row is called an arcade.'],
 ['aqsa',3,'قبّة السلسلة','Dome of the Chain','هذه قبّة السلسلة. قبّة صغيرة بجانب قبّة الصخرة.','This is the Dome of the Chain. It’s a small dome near the Dome of the Rock.'],
 ['aqsa',1,'الجامع القِبلي','Qibli prayer hall','هذا الجامع القِبلي، في جنوب المسجد الأقصى. لون قبّته رماديّ.','This is the Qibli prayer hall, in the south of Al-Aqsa Mosque. Its dome is grey.'],
 ['qibli',1,'المحراب','Mihrab','نحن داخل الجامع القِبلي. أترون المحراب؟ يدلّنا على اتّجاه القبلة.','We’re inside the Qibli prayer hall. See the mihrab? It shows us the direction of prayer.']
 ]
 const key='fitra.aqsa.1',t=(ar,en)=>english?en:ar,num=i=>english?i:digits(i)
 const title=i=>i===6?t('نقرأ الفاتحة','Read Al-Fatihah'):i===7?t('نتدرّب على الصلاة','Prayer practice'):(rows[i]||rows[0])[2+Number(english)]
 const heading=()=>t('القدس · جولة الأقصى','Jerusalem · Al-Aqsa')
 let current=null,state={}
 try{state=JSON.parse(childProfiles.storage.getItem(key))||{}}catch{}
 const save=()=>{try{childProfiles.storage.setItem(key,JSON.stringify(state))}catch{}}
 function checkpoint(i,point){
  state.i=i;state.point=point;state.done=false;save();homeHub.rememberTrip('aqsa',i)
 }
 function activities(){
  const box=document.createElement('div')
  box.id='qudsActivities'
  for(const i of [6,7]){
   const b=document.createElement('button')
   b.id=i===6?'qudsBook':'qudsPray'
   b.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 40">'+(i===6?
    '<path d="M2 8Q13 4 24 11Q35 4 46 8V35Q35 32 24 38Q13 32 2 35Z" fill="#ffcf64"/><path d="M5 4Q17 3 24 9Q31 3 43 4V30Q32 29 24 34Q16 29 5 30Z" fill="#fff9dc"/><path stroke="#bf8339" fill="none" d="M24 9V34M9 11L20 14M9 17L20 20M28 14L39 11M28 20L39 17"/>':
    '<path stroke="#ffdc7c" stroke-width="2" d="M10 1V39M16 1V39M22 1V39M28 1V39M34 1V39M40 1V39"/><rect x="8" y="4" width="34" height="32" rx="3" fill="#f7d277"/><path fill="#8e3548" d="M12 7H38V33H12Z"/><path fill="none" stroke="#ffdc7c" stroke-width="2" d="M16 30V19Q16 16 25 11Q34 16 34 19V30"/>')+'</svg><span>'+title(i)+'</span>'
   b.onclick=()=>go(i,false);box.append(b)
  }
  return box
 }
 function finish(){
  state.done=true;state.i=5;delete state.point;save();homeHub.rememberTrip('aqsa',5)
  modal(heading(),'<img class="qudsFinish" src="'+originalBird+'" alt=""><p>'+t('في الجامع القِبلي، ممكن نقرأ الفاتحة أو نتدرّب على الصلاة مع أهلنا.','In the Qibli prayer hall, we can read Al-Fatihah or practise prayer with family.')+'</p><button id="qudsAgain">'+t('المحطات','Stops')+'</button><button id="qudsWorlds" class="sunrise">'+t('كل العوالم','All worlds')+'</button>','qudsPanel')
  $('qudsAgain').before(activities())
  $('qudsAgain').onclick=map;$('qudsWorlds').onclick=()=>openIslands(true)
 }
 function map(){
  if(current){exitTour()}
  modal(heading(),'<div class="qudsHero"><img src="'+photoPath(13)+'" alt=""><b>'+t('من الساحات للمحراب','From the courtyard to the mihrab')+'</b></div><p>'+t('اختار محطة. المجسّمات تقريبية.','Choose a stop. The models are illustrative.')+'</p><div id="qudsStops">'+rows.map((r,i)=>'<button data-stop="'+i+'"><strong>'+num(i+1)+'</strong>'+title(i)+'</button>').join('')+'</div><button class="sunrise" id="qudsStart"></button><button id="qudsBack">'+t('كل العوالم','All worlds')+'</button>','qudsPanel')
  for(const b of $('qudsStops').children)b.onclick=()=>go(+b.dataset.stop)
  const more=state.i===6||state.i===7
  $('qudsStart').textContent=more?t('كمّل · ','Resume · ')+title(state.i):rows[state.i]&&!state.done?t('كمّل من ','Continue from ')+title(state.i):t('ابدأ الجولة','Start tour')
  const album=document.createElement('button')
  album.id='qudsAlbum';album.textContent=t('صور الأقصى الحقيقية','Al-Aqsa photo album')
  album.onclick=placeCards.aqsaAlbum
  const quick=document.createElement('button')
  quick.id='qudsQuick';quick.textContent=t('جولة سريعة مع هُدهُد','Quick guided tour')
  quick.onclick=()=>guide(0)
  $('qudsBack').before(album,quick)
  if(!more&&(!state.i||state.done))$('qudsStart').textContent=t('نمشي سوا في الأقصى','Walk through Al-Aqsa')
  document.querySelector('.qudsHero').after($('qudsStart'),activities())
  if(more)$('qudsStart').classList.add('qudsResume')
  $('content').scrollTop=0
  $('qudsStart').onclick=()=>go(state.done?0:state.i||0)
  $('qudsBack').onclick=()=>openIslands(true)
 }
 function stop(){
  if(!current)return
  current.remove();current=null;document.body.classList.remove('inQuds');speak('')
 }
 function go(i,resume=true){
  if(i>=0&&i<rows.length){
   if(current)exitTour()
   madinahTrip.aqsa(i,resume&&state.i===i?state.point:null)
   return
  }
  guide(i,resume)
 }
 function guide(i,resume=true){
  if(i===6||i===7){
   if(current)exitTour()
   madinahTrip.qibli(i,resume&&state.i===i?state.point:null)
   return
  }
  if(!rows[i])i=0
  if(typeof landmarkData==='undefined')return mobile.whenReady(()=>guide(i,resume))
  stop()
  const [area,index]=rows[i]
  visit(area,index,true)
  if(!free||free.key!==area||free.index!==index)return
  // Start in the open plaza, outside the trees and colonnades.
  const pose=[[-16,24,.45,.11,9],[-13,20,.36,.26,2],[-1,17,.07,.16,1.67],[16.7,1,.01,.18,1.67],[-7,12,2.91,.24,2]][i]
  if(pose){
   const [x,z,a,b,y]=pose
   Object.assign(free,{x,z,a,b,y,goal:y})
  }
  checkpoint(i,null)
  const p=document.createElement('section')
  p.id='qudsGuide';p.dir=english?'ltr':'rtl';current=p
  const copy=rows[i][4+Number(english)]
  const caption=describe(i,true)
  p.innerHTML='<header><button id="qudsMenu">'+icon('map')+t('المحطات','Stops')+'</button><b>'+num(i+1)+' / '+num(rows.length)+'</b><button id="qudsExit">'+icon('home')+t('الرئيسية','Home')+'</button></header>'+
   '<div class="qudsCaption"><button id="qudsRead" aria-label="'+t('اسمع هدهد','Listen')+'"><img src="'+originalBird+'" alt="">'+icon('sound')+'</button><div><strong>'+title(i)+'</strong><span>'+caption+'</span></div></div>'+
   '<footer><button id="qudsPrev" '+(!i?'disabled':'')+'>'+t('السابق','Back')+'</button><button id="qudsNext" class="sunrise">'+(i===5?t('المصحف والصلاة','Read and pray'):t('التالي','Next'))+'</button></footer>'
  document.body.classList.add('inQuds');$('freeUI').append(p)
  p.querySelector('header b').textContent=num(i+1)+' / '+num(rows.length)
  $('qudsRead').onclick=()=>{if(!sound)setSound(true);hudhudLine(copy,840+i)}
  $('qudsExit').onclick=exitTour
  $('qudsMenu').onclick=map
  $('qudsPrev').onclick=()=>guide(i-1)
  $('qudsNext').onclick=()=>{
   if(i<5)return guide(i+1)
   exitTour();finish()
  }
  hudhudLine(copy,840+i)
 }
 function describe(i,display=false){
  const copy=rows[i][4+Number(english)]
  return display&&littleReader()?L([
   ['كل ما داخل السور من المسجد الأقصى.','Everything inside the walls belongs to Al-Aqsa.'],
   ['قبّة الصخرة لونها ذهبي.','The Dome of the Rock has a golden dome.'],
   ['صفّ الأعمدة والعقود اسمه بائكة.','This row of arches is called an arcade.'],
   ['قبّة السلسلة بجانب قبّة الصخرة.','The Dome of the Chain is beside the golden dome.'],
   ['الجامع القِبلي في جنوب المسجد الأقصى.','The Qibli prayer hall is in the south.'],
   ['المحراب يدلّنا على اتجاه القبلة.','The mihrab shows the direction of prayer.']
  ][i]):copy
 }
 return {title,map,go,stop,checkpoint,finish,describe}
})()
