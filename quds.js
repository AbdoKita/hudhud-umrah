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
 const title=i=>(rows[i]||rows[0])[2+Number(english)]
 const heading=()=>t('القدس · جولة الأقصى','Jerusalem · Al-Aqsa')
 let current=null,state={}
 try{state=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
 function map(){
  if(current){exitTour()}
  modal(heading(),'<div class="qudsHero"><img src="'+photoPath(13)+'" alt=""><b>'+t('من الساحات للمحراب','From the courtyard to the mihrab')+'</b></div><p>'+t('اختار محطة. المجسّمات تقريبية.','Choose a stop. The models are illustrative.')+'</p><div id="qudsStops">'+rows.map((r,i)=>'<button data-stop="'+i+'"><strong>'+num(i+1)+'</strong>'+title(i)+'</button>').join('')+'</div><button class="sunrise" id="qudsStart"></button><button id="qudsBack">'+t('كل العوالم','All worlds')+'</button>','qudsPanel')
  for(const b of $('qudsStops').children)b.onclick=()=>go(+b.dataset.stop)
  $('qudsStart').textContent=rows[state.i]&&!state.done?t('كمّل من ','Continue from ')+title(state.i):t('ابدأ الجولة','Start tour')
  $('qudsStart').onclick=()=>go(state.done?0:state.i||0)
  $('qudsBack').onclick=()=>openIslands(true)
 }
 function stop(){
  if(!current)return
  current.remove();current=null;document.body.classList.remove('inQuds');speak('')
 }
 function go(i){
  if(!rows[i])i=0
  if(typeof landmarkData==='undefined')return mobile.whenReady(()=>go(i))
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
  state.i=i;state.done=false;save();homeHub.rememberTrip('aqsa',i)
  const p=document.createElement('section')
  p.id='qudsGuide';p.dir=english?'ltr':'rtl';current=p
  const copy=rows[i][4+Number(english)]
  p.innerHTML='<header><button id="qudsMenu">'+icon('map')+t('المحطات','Stops')+'</button><b>'+num(i+1)+' / '+num(rows.length)+'</b><button id="qudsExit">'+icon('home')+t('الرئيسية','Home')+'</button></header>'+
   '<div class="qudsCaption"><button id="qudsRead" aria-label="'+t('اسمع هدهد','Listen')+'"><img src="'+originalBird+'" alt="">'+icon('sound')+'</button><div><strong>'+title(i)+'</strong><span>'+copy+'</span></div></div>'+
   '<footer><button id="qudsPrev" '+(!i?'disabled':'')+'>'+t('السابق','Back')+'</button><button id="qudsNext" class="sunrise">'+(i===5?t('نهاية الجولة','Finish'):t('التالي','Next'))+'</button></footer>'
  document.body.classList.add('inQuds');$('freeUI').append(p)
  p.querySelector('header b').textContent=num(i+1)+' / '+num(rows.length)
  $('qudsRead').onclick=()=>{if(!sound)setSound(true);hudhudLine(copy,840+i)}
  $('qudsExit').onclick=exitTour
  $('qudsMenu').onclick=map
  $('qudsPrev').onclick=()=>go(i-1)
  $('qudsNext').onclick=()=>{
   if(i<5)return go(i+1)
   state.done=true;save();exitTour()
   modal(heading(),'<img class="qudsFinish" src="'+originalBird+'" alt=""><p>'+t('خلصنا جولتنا! شُفنا قبّة الصخرة والجامع القِبلي، والاتنين من معالم المسجد الأقصى.','We saw the Dome of the Rock and the Qibli prayer hall. Both are part of Al-Aqsa Mosque.')+'</p><button id="qudsAgain">'+t('المحطات','Stops')+'</button><button id="qudsWorlds" class="sunrise">'+t('كل العوالم','All worlds')+'</button>','qudsPanel')
   $('qudsAgain').onclick=map;$('qudsWorlds').onclick=()=>openIslands(true)
  }
  hudhudLine(copy,840+i)
 }
 return {title,map,go,stop}
})()
