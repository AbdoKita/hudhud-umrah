'use strict'
const scenes=[
 [
  "المسجد الحرام بجوار الكعبة المشرفة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/",
  "https://360riyadh.com/explore/player-v2/masjid-al-haram/"
 ],
 [
  "الكعبة المشرفة",
  "https://360riyadh.com/explore/makkah/kaaba-360/",
  "https://360riyadh.com/explore/player-v2/kaaba-360/"
 ],
 [
  "إطلالة على الكعبة المشرفة من المسجد الحرام",
  "https://360riyadh.com/explore/makkah/kaaba-view/",
  "https://360riyadh.com/explore/player-v2/kaaba-view/"
 ],
 [
  "الكعبة من صحن المطاف",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/kaaba-from-mataf/",
  "https://360riyadh.com/explore/player-v2/haram-scene-111/"
 ],
 [
  "ساحات المسجد الحرام وإطلالة أبراج مكة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-courtyards-makkah-towers/",
  "https://360riyadh.com/explore/player-v2/haram-scene-1/"
 ],
 [
  "أروقة المسجد الحرام من الداخل",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-interior-arcades/",
  "https://360riyadh.com/explore/player-v2/haram-scene-102/"
 ],
 [
  "الطواف حول الكعبة في صحن المطاف",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/tawaf-around-kaaba/",
  "https://360riyadh.com/explore/player-v2/haram-scene-109/"
 ],
 [
  "مداخل المسجد الحرام والساحات الخارجية",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-entrances-courtyards/",
  "https://360riyadh.com/explore/player-v2/haram-scene-113/"
 ],
 [
  "مصليات المسجد الحرام من الداخل",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-prayer-halls/",
  "https://360riyadh.com/explore/player-v2/haram-scene-117/"
 ],
 [
  "داخل المسجد الحرام في مكة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/inside-grand-mosque-makkah/",
  "https://360riyadh.com/explore/player-v2/haram-scene-135/"
 ],
 [
  "صفوف الصلاة داخل المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/prayer-inside-grand-mosque/",
  "https://360riyadh.com/explore/player-v2/haram-scene-138/"
 ],
 [
  "المصليات الداخلية في الحرم المكي",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/haram-makki-interior-prayer-areas/",
  "https://360riyadh.com/explore/player-v2/haram-scene-143/"
 ],
 [
  "ساحات المسجد الحرام ليلاً",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-courtyards-at-night/",
  "https://360riyadh.com/explore/player-v2/haram-scene-153/"
 ],
 [
  "فنادق مكة المطلة على المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/hotels-overlooking-grand-mosque/",
  "https://360riyadh.com/explore/player-v2/haram-scene-154/"
 ],
 [
  "المنطقة المركزية حول المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/central-makkah-around-grand-mosque/",
  "https://360riyadh.com/explore/player-v2/haram-scene-155/"
 ],
 [
  "منظر الكعبة من الأدوار العلوية",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/kaaba-view-from-upper-levels/",
  "https://360riyadh.com/explore/player-v2/haram-scene-156/"
 ],
 [
  "الكعبة وصحن المطاف من الأعلى",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/mataf-courtyard-from-above/",
  "https://360riyadh.com/explore/player-v2/haram-scene-157/"
 ],
 [
  "إطلالة الكعبة وتوسعة المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/kaaba-and-grand-mosque-expansion/",
  "https://360riyadh.com/explore/player-v2/haram-scene-158/"
 ],
 [
  "منطقة المروة داخل المسعى",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/marwah-inside-masaa/",
  "https://360riyadh.com/explore/player-v2/haram-scene-160/"
 ],
 [
  "المسعى بين الصفا والمروة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/masaa-between-safa-marwah/",
  "https://360riyadh.com/explore/player-v2/haram-scene-167/"
 ],
 [
  "العمارة الداخلية للمسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-interior-architecture/",
  "https://360riyadh.com/explore/player-v2/haram-scene-18/"
 ],
 [
  "ساحات الحرم المكي وأبراج مكة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/haram-courtyards-makkah-skyline/",
  "https://360riyadh.com/explore/player-v2/haram-scene-2/"
 ],
 [
  "مصليات الحرم المكي من الداخل",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/haram-interior-prayer-halls/",
  "https://360riyadh.com/explore/player-v2/haram-scene-203/"
 ],
 [
  "ممرات المسجد الحرام الداخلية",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/grand-mosque-interior-passages/",
  "https://360riyadh.com/explore/player-v2/haram-scene-21/"
 ],
 [
  "أروقة الحرم المكي الداخلية",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/haram-interior-arcades/",
  "https://360riyadh.com/explore/player-v2/haram-scene-28/"
 ],
 [
  "ساحات المسجد الحرام قرب أبراج الساعة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/haram-courtyards-clock-tower/",
  "https://360riyadh.com/explore/player-v2/haram-scene-3/"
 ],
 [
  "الممرات الرخامية داخل المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/marble-passages-inside-haram/",
  "https://360riyadh.com/explore/player-v2/haram-scene-36/"
 ],
 [
  "أعمدة وأروقة المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/columns-arcades-grand-mosque/",
  "https://360riyadh.com/explore/player-v2/haram-scene-61/"
 ],
 [
  "مصليات المسجد الحرام والأروقة الداخلية",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/prayer-halls-and-arcades-haram/",
  "https://360riyadh.com/explore/player-v2/haram-scene-63/"
 ],
 [
  "داخل الحرم المكي أثناء العمرة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/inside-haram-during-umrah/",
  "https://360riyadh.com/explore/player-v2/haram-scene-82/"
 ],
 [
  "المسعى بين الصفا والمروة داخل المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/masaa-safa-marwah-grand-mosque/",
  "https://360riyadh.com/explore/player-v2/haram-scene-87/"
 ],
 [
  "الصفا والمروة داخل المسجد الحرام",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/safa-marwah-grand-mosque/",
  "https://360riyadh.com/explore/player-v2/haram-scene-91/"
 ],
 [
  "الصلاة داخل المسجد الحرام بمكة",
  "https://360riyadh.com/explore/makkah/masjid-al-haram/prayer-inside-grand-mosque-makkah/",
  "https://360riyadh.com/explore/player-v2/haram-scene-98/"
 ],
 [
  "المسجد النبوي",
  "https://360riyadh.com/explore/madinah/prophets-mosque/",
  "https://360riyadh.com/explore/player-v2/prophets-mosque/"
 ]
]
const sections=[
 ['شوارع مكة والساحات',[14,13,25,4,21,12,7]],
 ['الأبواب والممرات',[9,23,26,5,24,27,20]],
 ['الكعبة والمطاف',[3,0,1,2,6,15,16,17,29]],
 ['المصليات',[8,10,11,22,28,32]],
 ['المسعى والمروة',[31,19,30,18]],['المدينة المنورة',[33]]]
const pillarLessons=[
 ['المخلّقة','موضعها بجانب المحراب النبوي، وتُسمّى أيضًا أسطوانة المصحف.'],
 ['عائشة','تُعرف كذلك بأسطوانة القرعة وأسطوانة المهاجرين.'],
 ['التوبة','اسمها الآخر أسطوانة أبي لُبابة.'],
 ['السرير','يقع جزء منها داخل الشبّاك المطلّ على الروضة.'],
 ['المحرس','تُعرف بأسطوانة عليّ بن أبي طالب، وتقع شمال أسطوانة السرير.'],
 ['الوفود','كان النبي ﷺ يستقبل عندها وفود العرب.']
]
const base='https://360riyadh.com/explore/'
const aqsa360='https://interactive.aljazeera.com/aje/2016/al-aqsa-mosque-jerusalem-360-degrees-tour-4k-video/index.html'
const {tours,tourImages}=(()=>{
function tours(which=3){return gatedPanorama(()=>openPanorama(which))}
function openPanorama(which){
 if(mobile.offline())return
 modal('جولات ٣٦٠°',`<div class="row">
 <button id="previous" aria-label="السابق">→</button>
 <select id="scene" aria-label="اختر المشهد">${sections.map(([g,ids])=>'<optgroup label="'+g+'">'+ids.map(i=>'<option value="'+i+'">'+scenes[i][0]+'</option>').join('')+'</optgroup>').join('')}</select>
 <button id="next" aria-label="التالي">←</button></div>
 <iframe id="pano" referrerpolicy="no-referrer" title="جولة بانورامية" allowfullscreen></iframe>
 <div class="row"><b id="counter"></b><a id="out" target="_blank" rel="noopener">افتح على 360Riyadh ↗</a><button id="showTours" class="aqua">الجولات ثلاثية الأبعاد</button></div>
 <small>اسحب للنظر حولك. الصور البانورامية من <a href="${base}" target="_blank" rel="noopener">360Riyadh</a> وتحتاج إنترنت. عند تعذّر العرض افتح المصدر مباشرة. <a href="${aqsa360}" target="_blank" rel="noopener">جولة الأقصى ٣٦٠° من الجزيرة ↗</a></small>`,'tours')
 function load(dir=0){
   if(mobile.offline())return
   const box=$('scene')
   box.selectedIndex=(box.selectedIndex+dir+box.length)%box.length
   const [name,link,player]=scenes[box.value]
   $('pano').title=name;$('out').href=link;$('pano').src=player
   $('counter').textContent=progressText(box.selectedIndex+1,box.length)
 }
 $('scene').value=which;$('scene').onchange=()=>load();load()
 $('next').onclick=()=>load(1);$('previous').onclick=()=>load(-1)
 $('showTours').onclick=destinations
}
function tourImages(){return gatedPanorama(openTourImages)}
function openTourImages(){
 if(mobile.offline())return
 if(!free){openPanorama(stagePhoto[stage]);return}
 const place=places[free.key]
 if(place.city===2){
   modal('المسجد الأقصى في صور حقيقية','<button id="aqAlbum" class="sunrise">صور الأقصى</button><a class="btn" href="'+aqsa360+'" target="_blank" rel="noopener">جولة ٣٦٠° مع الجزيرة ↗</a><small>تفتح جولة الفيديو في موقع خارجي وتحتاج الإنترنت.</small>')
   $('aqAlbum').onclick=()=>photoBook(2)
 }else openPanorama(place.stops[free.index][5])
}

return {tours,tourImages}
})()
const stagePhoto={choose:14,family:14,clothes:14,intent:14,talbiya:14,approach:7,enter:9,arrival:3,stone:0,direction:2,align:1,tawaf:6,pray:10,water:23,safa:31,sai:19,finish:18,done:16}
const places={
 haram:{city:0,title:'صحن المطاف',radius:37,orbit:[0,0,27,21,5],stops:[
 ['الكعبة',18,21,-.71,.19,3,'انظر إلى الباب الذهبي، ثم ابحث عن الحجر الأسود في الركن.'],
 ['الحجر الأسود',8.4,9.1,-.72,-.055,0,'من محاذاة هذا الركن يبدأ كل شوط وينتهي.'],
 ['باب الكعبة',10.5,4,-1.56,.35,2,'هل ترى زخارف الباب؟ جرّب التقريب.'],
 ['مقام إبراهيم',15.7,2.3,-1.22,.04,15,'انظر إلى السياج الذهبي حول المقام.'],
 ['الحِجر',1,-16,3.08,.14,16,'هذا الجدار المقوّس يحيط بالحِجر. عند الطواف نمرّ من خارجه.'],
 ['ماء زمزم',24,13,1.57,-.08,23,'هذه مجسّمات لحافظات ماء زمزم.']]},
 market:{city:0,title:'شوارع مكة',orbit:[0,20,10,18,3],stops:[
 ['الطريق إلى الحرم',0,38,0,.12,14,'امشِ نحو المسجد، أو التفت لرؤية المحالّ وبرج الساعة.'],
 ['الساحات',0,9,0,.28,7,'شاهد المداخل والمآذن، ثم اختر المطاف من قائمة الأماكن.'],
 ['برج الساعة',0,4,-2.87,.49,25,'انظر إلى الساعة والهلال في أعلى البرج.']]},
 gallery:{city:0,title:'المسعى',indoor:true,stops:[
 ['الصفا',0,17,3.14,.14,31,'هنا يبدأ السعي، ونتجه إلى المروة.'],
 ['بين العَلَمين',0,22,0,.17,19,'ابحث عن الإضاءة الخضراء في الممر.'],
 ['المروة',0,-16,0,.15,18,'هنا ينتهي الشوط السابع من السعي.']]},
 miqat:{city:0,title:'الميقات',stops:[['الاستعداد للعمرة',0,14,0,.28,14,'مجسّم تعليمي للميقات. الصور البانورامية تعرض وجهتنا التالية، مكة.']]},
 madina:{city:1,title:'ساحات المسجد النبوي',orbit:[0,0,38,26,8],stops:[
 ['القبة الخضراء',-1,4,.205,.26,33,'لاحظ لون القبّة وشكل المآذن. افتح قاعة الأساطين لتتعلّم أسماءها.'],
 ['مظلّات الساحات',-16,22,0,.27,33,'انظر إلى أعلى. كيف توفّر المظلّات الظلّ للزوّار؟'],
 ['الأروقة',25,-6,-.41,.21,33,'تأمّل تكرار الأقواس والأعمدة على طول الواجهة.']]},
 pillars:{city:1,title:'قاعة الأساطين',indoor:true,stops:pillarLessons.map(([title,body],i)=>[title,i%3*6-6,i<3?-.6:5.4,0,.26,33,body])},
 qibli:{city:2,title:'داخل الجامع القِبلي',indoor:true,stops:[['رواق الصلاة',3,10,0,.13,null,'قاعة تقريبية للتعرّف إلى العقود والثريّات. شاهد الصور الحقيقية لتقارن التفاصيل.'],['المحراب',3,-6,0,.17,null,'المحراب يبيّن اتّجاه القبلة للمصلّين.']]},
 aqsa:{city:2,title:'المسجد الأقصى',orbit:[0,-4,43,31,5],stops:[
 ['قبة الصخرة',-10,19,.32,.27,null,'البناء المثمّن ذو القبّة الذهبية من معالم المسجد الأقصى.'],
 ['الجامع القِبلي',-10,11,2.82,.25,null,'ابحث عن القبّة الرصاصية في الجهة الجنوبية من المسجد الأقصى.'],
 ['البوائك',-1,15,.04,.19,null,'البائكة صفّ من العقود تحملها أعمدة. انظر عبرها نحو قبّة الصخرة.'],
 ['قبّة السلسلة',22,-3,-.48,.22,null,'قبة أصغر، بالقرب من قبة الصخرة. تأمّل الأعمدة التي تحمل السقف.'],
 ['ساحات الأقصى',27,19,-.58,.17,null,'المسجد الأقصى يشمل الساحات والمصلّيات والقباب داخل سوره.']]}}
const cities=[['مكة المكرّمة','haram','المطاف والمسعى وشوارع مكة'],['المسجد النبوي','madina','الساحات وقاعة الأساطين'],['المسجد الأقصى','aqsa','قبة الصخرة والجامع القبلي']]

const photos=[["قبة الصخرة","Matthew Delaney","by-sa/3.0","Dome of the Rock, Jerusalem.jpg"],["زخارف القبّة من الداخل","Virtutepetens","by-sa/4.0","Al-Aqsa Mosque (2018) front and cupola.jpg"],["القبة الخضراء","Haseeb Malik 07","by-sa/4.0","Green Dome at the Prophet's Mosque, Medina.jpg"],["مظلّات الساحات","Ahmed Sadoon","by/2.0","Umbrellas at Prophet's Mosque in Medina.jpg"],["شارع إبراهيم الخليل","khadim-un-nabi Rao","by-sa/3.0","Ibrahim al Khalil road Makkah - panoramio.jpg"],["شارع في مكة","—","PD","Road in mecca.jpg"],["تفاصيل من الداخل","Virtutepetens","by-sa/4.0","Al-Aqsa Mosque (2018) front and dome.jpg"],["قبّة المسجد النبوي","Abdul Hafeez Bakhsh","by-sa/3.0","Dome of Prophet's Mosque - Medina.jpg"],["مكة من أعلى","Wurzelgnohm","zero/1.0","Makkah Panorama.jpg"],["الكعبة وبرج الساعة","FAREHA HASAN","by/4.0","The historic and most phenomenonal view of The Holy kabah and the clock tower.jpg"],["مدخل الحرم","yousefmadari","PD","Main door haram.jpg"],["المسعى","M sh شراونة محمد","by-sa/4.0","السعي بين الصفا والمروة في المسجد الحرام.jpg"],["إحدى بوائك الأقصى","Randa107","by-sa/4.0","بائكة في المسجد الأقصى.jpg"],["قبة الصخرة وقبة السلسلة","Ebdas 1976","by-sa/4.0","قبة الصخرة وقبة السلسلة في المسجد الاقصى المبارك.jpg"],["ساحة المسجد النبوي","Aymanzaid2","by-sa/4.0","Al Masjid an Nabawi.jpg"],["أبراج البيت","jakman1","zero/1.0","Makkah clock tower with Abraj Al Bait Towers.jpg"]]
const albums=[[9,8,4,5,10,11,15],[14,2,3,7],[13,0,12,1,6]]
const photoPath=i=>'photos/photo'+i+'.jpg'
function photoBook(city=0,i=0){
 const indexes=albums[city],idx=indexes[i],[label,author,license,name]=photos[idx]
 const lic=license==='PD'?'ملك عام':'<a target="_blank" rel="noopener" href="https://creativecommons.org/'+(license.startsWith('zero')?'publicdomain':'licenses')+'/'+license+'/">CC '+license.toUpperCase()+'</a>'
 modal('ألبوم الصور',`<div class="row">${cities.map(([n],j)=>'<button data-album="'+j+'" class="'+(city===j?'aqua':'')+'">'+n+'</button>').join('')}</div>
 <img id="photo" src="${photoPath(idx)}" alt="${label}">
 <div class="row"><button id="older" aria-label="السابق">→</button><strong>${label} · <bdi>${progressText(i+1,indexes.length)}</bdi></strong><button id="newer" aria-label="التالي">←</button></div>
 <small dir="ltr">${author} · <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name.replaceAll(' ','_'))}">Wikimedia Commons</a> · ${lic}</small>
 <div class="row"><button id="bookHome">كل الجولات</button><button id="book3d" class="sunrise">تجوّل هنا</button></div>`,'book')
 $('older').onclick=()=>photoBook(city,(i+indexes.length-1)%indexes.length)
 $('newer').onclick=()=>photoBook(city,(i+1)%indexes.length)
 for(let b of document.querySelectorAll('[data-album]'))b.onclick=()=>photoBook(+b.dataset.album)
 $('bookHome').onclick=destinations
 $('book3d').onclick=()=>visit(...(photoStops[idx]||[cities[city][1]]))
}
const photoStops={4:['market'],5:['market'],10:['market',1],11:['gallery'],15:['market',2],3:['madina',1],12:['aqsa',2],1:['qibli'],6:['qibli']}
function destinations(){
 modal('اختر جولتك',`<div class="cityCards">${cities.map(([title,id,sub],j)=>'<button data-destination="'+id+'"><img alt="" src="'+photoPath([9,14,13][j])+'"><strong>'+title+'</strong><small>'+sub+'</small></button>').join('')}</div>
 <div class="row"><button class="aqua" id="albumBtn">ألبوم الصور</button><button id="realBtn">بانوراما ٣٦٠°</button></div>
 <small>اختر مكانًا للمشي والطيران. المجسّمات تقريبية، والمدينة والقدس زيارتان مستقلّتان عن العمرة. صور الألبوم من ويكيميديا كومنز، وتجد اسم المصوّر والرخصة تحت كل صورة.</small>`,'destinations')
 for(let b of document.querySelectorAll('[data-destination]'))b.onclick=()=>visit(b.dataset.destination)
 $('albumBtn').onclick=()=>photoBook();$('realBtn').onclick=()=>tours()
}
function locations(){
 modal('إلى أين نذهب؟',`<div class="routeOptions">${Object.entries(places).map(([key,place])=>'<section><h3>'+place.title+'</h3>'+place.stops.map(([label],idx)=>'<button data-area="'+key+'" data-index="'+idx+'" class="'+(free.key===key&&free.index===idx?'aqua':'')+'">'+label+'</button>').join('')+'</section>').join('')}</div>
 <div class="row"><button id="endVisit">الرئيسية</button><button id="chooseVisit">الوجهات</button></div>`,'stops')
 for(let b of document.querySelectorAll('[data-area]'))b.onclick=()=>visit(b.dataset.area,+b.dataset.index)
 $('endVisit').onclick=exitTour;$('chooseVisit').onclick=destinations
}
let free=null,raise=0
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
function exitTour(){
 window.qudsTrip?.stop()
 free=null;document.body.classList.remove('roaming','cinema')
 $('freeUI').hidden=true;$('guide').hidden=false;$('map').hidden=false
 $('walkers').hidden=false
 home()
}
function visit(key,index=0,guided=false){
 if(!guided)window.qudsTrip?.stop()
 if(typeof landmarkData==='undefined')return mobile.whenReady(()=>visit(key,index))
 if(!free)save()
 try{world??=createWorld()}catch{modal('تعذّر العرض','يلزم متصفح يدعم WebGL. يمكنك مشاهدة ألبوم الصور.');return}
 if(pop.open)pop.close()
 clearInputs();speak('');clearTimeout(restore);raise=0;document.body.classList.remove('cinema');$('portal').hidden=true
 const place=places[key],[name,x,z,a,b]=place.stops[index]
 free={key,index,x,z,a,b,y:1.67,fov:65,goal:1.67,flight:false,orbit:false,dx:0,dz:0,zoom:65,seed:0}
 active=true;document.body.classList.add('roaming')
 $('home').hidden=$('guide').hidden=$('progress').hidden=$('view').hidden=$('choices').hidden=$('walkers').hidden=$('map').hidden=true
 $('game').hidden=$('freeUI').hidden=$('controls').hidden=$('tour').hidden=false
 $('place').innerHTML=icon('map')+place.title
 $('flight').textContent=place.indoor?'ارتفع':'طيران'
 $('showOrbit').hidden=!place.orbit
 $('showOrbit').classList.remove('on')
 $('height').hidden=true;$('flight').classList.remove('on')
 $('curiosity').textContent=key==='pillars'?'أسطوانة '+name:name
 $('extra').textContent=key==='madina'?'الأساطين':key==='pillars'?'اختبر نفسك':key==='aqsa'?(index===1?'ادخل الجامع':'المعلم التالي'):key==='qibli'?'الساحات':'المحطّة التالية'
 $('real').textContent=place.city===2?'الأقصى ٣٦٠°':'بانوراما ٣٦٠°'
 $('real').href=place.city===2?aqsa360:scenes[place.stops[index][5]][1]
 world.set('roam',gender,key)
 placeCards.explore(free)
 world.draw(0,0,0,0,false,0,free)
 if(guided)return
 if(key==='pillars')showInfo()
 else note('اسحب لتلتفت • تحرّك بالعصا أو الأسهم')
}
function showInfo(){
 const {key,index}=free,p=places[key],[n,,,,,,text]=p.stops[index]
 modal(key==='pillars'?'أسطوانة '+n:n,`<p>${text}</p>
 ${key==='pillars'?'<small>الأسطوانة هي العمود. هذه قاعة تعليمية لترتيب الدروس، وأماكن الأعمدة فيها تقريبية. <a href="https://www.spa.gov.sa/2197275" target="_blank" rel="noopener">المصدر · واس</a></small>':''}
 <div class="row"><button class="aqua" id="backVisit">تجوّل</button><button id="nextVisit">التالي</button></div>`)
 $('backVisit').onclick=()=>pop.close()
 $('nextVisit').onclick=()=>visit(key,(index+1)%p.stops.length)
}
function quiz(){
 const i=Math.floor(Math.random()*6)
 modal('من أنا؟','<p>'+pillarLessons[i][1]+'</p><div class="row">'+pillarLessons.map(([n],j)=>'<button data-quiz="'+j+'">'+n+'</button>').join('')+'</div><p id="feedback" role="status"></p>')
 const badge=friendBadge()
 $('content').prepend(badge)
 for(let b of document.querySelectorAll('[data-quiz]'))b.onclick=()=>{
   if(+b.dataset.quiz===i){
    chime();$('feedback').textContent='صحيح! هذه أسطوانة '+pillarLessons[i][0]+'.'
    b.classList.add('aqua')
    congratulate(badge)
    for(const option of document.querySelectorAll('[data-quiz]'))option.disabled=true
   }else{$('feedback').textContent='حاول مرّة أخرى، تأمّل اسم الأسطوانة.';b.disabled=true}
 }
}
function gatedPanorama(show){
 if(praiseNext||mobile.offline())return
 clearInputs();speak('')
 const wasActive=active
 document.body.classList.add('parentTour')
 const done=()=>document.body.classList.remove('parentTour')
 parentGate(()=>{done();if(active===wasActive)show()},done)
}
function endOrbit(){
 if(!free?.orbit)return
 free.orbit=false;$('showOrbit').classList.remove('on')
}
// Both the guided camera and free flight stay below the gallery's hanging lights.
const galleryCameraHeight=5.35
function flightCeiling(key){
 return key==='gallery'?galleryCameraHeight:places[key].indoor?6.8:51
}
function fly(on){
 endOrbit()
 const c=free,place=places[c.key]
 c.flight=on;c.airTime=0;c.dx=c.dz=0;c.vy=0;$('flight').classList.toggle('on',on)
 $('flight').textContent=on?'اهبط':place.indoor?'ارتفع':'طيران'
 $('height').hidden=!on
 c.goal=on?Math.min(flightCeiling(c.key),place.indoor?5.6:24):1.67
 if(!on&&!permitted(c.key,c.x,c.z,1.67)){
   const [,x,z,a,b]=place.stops[c.index];c.x=x;c.z=z;c.a=a;c.b=b
   note('نهبط عند محطّة الجولة')
 }else c.b=on?(place.indoor?-.27:c.b):.1
 if(on&&!place.indoor&&place.orbit&&!calmJourney())startGlide(c,place.orbit)
}
function startGlide(c,route){
 c.orbit=true;c.seed=Math.atan2(c.x-route[0],c.z-route[1]);c.airTime=0
 c.airRadius=Math.hypot(c.x-route[0],c.z-route[1])
 c.goal=route[3];c.zoom=66
 $('showOrbit').classList.add('on')
}
function orbit(){
 const c=free,route=places[c.key].orbit
 if(!route)return
 if(c.orbit){endOrbit();return}
 if(!c.flight)fly(true)
 startGlide(c,route)
}
function permitted(key,x,z,h){
 const dist=(a,b)=>Math.hypot(x-a,z-b)
 switch(key){
  case 'quba':case 'souq':return Math.abs(x)<6.4&&z>1.6&&z<17
  case 'aqsa':
   return Math.abs(x)<51&&Math.abs(z)<51&&(h>21||dist(0,-13)>13.7)&&(h>18||Math.abs(x)>19.4||z<30)
  case 'madina':return Math.abs(x)<50&&z<49&&z>(h>23?-45:-20)&&!(h<12&&[...Array(6)].some((_,i)=>[-3,13,29,45].some(b=>(b>=20||Math.abs(-40+16*i)>8)&&dist(-40+i*16,b)<1.12)))
  case 'market':return z>-7&&z<52&&Math.abs(x)<(h>28?31:11.2)
  case 'miqat':return Math.abs(x)<19&&z>-7&&z<28
  case 'haram':return Math.hypot(x,z)<37.2&&(Math.abs(x)>6.2||Math.abs(z)>6.57)&&
     (h>3.9||dist(11.2,.65)>1.39)&&(h>2.3||z>-6.3||dist(0,-5.84)>6.05)&&(h>2.1||Math.abs(x-30)>1.1||Math.abs(z-13)>3.5)
  case 'gallery':return Math.abs(x)<5.6&&Math.abs(z)<29.7
  case 'qibli':case 'pillars':return Math.abs(x)<14&&Math.abs(z)<14&&Math.hypot(x-Math.round(x/6)*6,z-1-Math.round((z-1)/6)*6)>1.12
 }
}
function tickTour(dt){
 const c=free,place=places[c.key]
 const has=(...k)=>Number(k.some(a=>keys.has(a)))
 const up=has('KeyE','PageUp')-has('KeyQ','PageDown')+raise
 const forward=joyY+has('KeyW','ArrowUp')-has('KeyS','ArrowDown')
 const side=joyX+has('KeyD')-has('KeyA')
 const turn=has('ArrowRight')-has('ArrowLeft')
 if(forward||side||turn||up)endOrbit()
 const k=1-Math.exp(-5*dt)
 c.fov+=(c.zoom-c.fov)*k
 if(c.orbit){
   const [x,z,r,,y]=place.orbit
   c.airTime+=dt
   const t=clamp(c.airTime/3.6,0,1),ease=t*t*(3-2*t)
   const radius=c.airRadius+(r-c.airRadius)*ease
   // Pull away from the wall before banking around the sanctuary.
   if(c.key!=='haram'||radius>11)c.seed+=dt*.195*Math.min(1,c.airTime)
   const nx=x+radius*Math.sin(c.seed),nz=z+radius*Math.cos(c.seed)
   if(c.key!=='haram'||permitted(c.key,nx,nz,c.y)){c.x=nx;c.z=nz}
   const yaw=Math.atan2(x-c.x,c.z-z)-c.a
   c.a+=Math.atan2(Math.sin(yaw),Math.cos(yaw))*k
   c.b+=(Math.atan2(y-c.y,Math.hypot(c.x-x,c.z-z))-c.b)*k
 }else{
   if(up&&!c.flight&&up>0)fly(true)
   if(c.flight&&up)c.goal=clamp(c.goal+up*dt*(place.indoor?3:14),1.67,flightCeiling(c.key))
   c.a+=turn*dt*1.48
   const speed=(c.flight&&!place.indoor?11:4.9)/Math.max(1,Math.hypot(forward,side))
   const s=Math.sin(c.a),co=Math.cos(c.a)
   c.dx+=((s*forward+co*side)*speed-c.dx)*k
   c.dz+=((-co*forward+s*side)*speed-c.dz)*k
   if(permitted(c.key,c.x+c.dx*dt,c.z,c.y))c.x+=c.dx*dt
   if(permitted(c.key,c.x,c.z+c.dz*dt,c.y))c.z+=c.dz*dt
 }
 const want=clamp((c.goal-c.y)*1.65,-7.5,8.8)
 c.vy=(c.vy||0)+(want-(c.vy||0))*(1-Math.exp(-6*dt))
 let next=c.y+c.vy*dt
 if((c.goal-next)*(c.goal-c.y)<=0||Math.abs(c.goal-c.y)<.012){next=c.goal;c.vy=0}
 next=clamp(next,1.67,flightCeiling(c.key))
 c.bank=(c.bank||0)+((c.orbit?.075:clamp(-side*.17-turn*.21,-.25,.25))-(c.bank||0))*k
 if(next>c.y||permitted(c.key,c.x,c.z,next))c.y=next
 if(c.key==='pillars'){
   let near=pillarLessons.findIndex((_,i)=>{
     const x=i%3*6-6-c.x,z=(i<3?-5:1)-c.z,d=Math.hypot(x,z)
     return d<4.85&&x*Math.sin(c.a)-z*Math.cos(c.a)>d*.90
   })
   if(near>=0&&near!==c.index){c.index=near;$('curiosity').textContent='أسطوانة '+pillarLessons[near][0];note('اضغط اسم العمود لتعرف قصته')}
 }
 const doorway=c.y<3.3&&(
 (c.key==='market'&&c.z<-1&&Math.abs(c.x)<4&&['haram',0])||
 (c.key==='haram'&&Math.hypot(c.x-30,c.z-13)<5&&['gallery',0])||
 (c.key==='aqsa'&&c.z>24&&Math.abs(c.x)<17&&['qibli',0])||
 (c.key==='madina'&&c.z<-14&&['pillars',0])||
 (c.key==='miqat'&&c.z<-1&&['market',0]))
 $('portal').hidden=!doorway
 if(doorway&&$('portal').dataset.to!==doorway[0]){
   $('portal').dataset.to=doorway[0];$('portal').textContent='إلى '+places[doorway[0]].title
   $('portal').onclick=()=>visit(...doorway)
 }
 placeCards.explore(c)
 world.draw(dt,0,0,0,false,0,c)
}
function bindExplorer(){
 $('clean').onclick=()=>{document.body.classList.toggle('cinema');clearInputs()}
 $('showToursHome').onclick=destinations
 $('explore').onclick=()=>tours()
 $('tour').onclick=()=>tourImages()
 $('real').onclick=e=>{e.preventDefault();tourImages()}
 $('place').onclick=locations
 $('flight').onclick=()=>{fly(!free.flight);if(free.orbit)note(english?'Steer with the arrows or drag to look around':'حرّك الأسهم عشان تقود، واسحب عشان تلفّ')}
 $('showOrbit').onclick=orbit
 $('extra').onclick=()=>{
   const {key,index}=free
   if(key==='aqsa'&&index===1)visit('qibli')
   else if(key==='qibli')visit('aqsa',1)
   else if(key==='madina')visit('pillars')
   else if(key==='pillars')quiz()
   else visit(key,(index+1)%places[key].stops.length)
 }
 $('curiosity').onclick=showInfo
 $('leave').onclick=exitTour
 $('album').onclick=()=>photoBook(places[free.key].city)
 $('zoomMore').onclick=()=>free.zoom=clamp(free.zoom-12,26,86)
 $('zoomLess').onclick=()=>free.zoom=clamp(free.zoom+12,26,86)
 for(let [id,dir] of [['ascend',1],['descend',-1]]){
  const b=$(id)
  b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);endOrbit();raise=dir}
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>raise=0
  b.onclick=e=>{if(e.detail===0)free.goal=clamp(free.goal+dir*3,1.67,flightCeiling(free.key))}
 }
 const touches=new Map()
 let pinch=0
 const span=()=>{const [a,b]=[...touches.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 $('world').addEventListener('pointerdown',e=>{
   if(!free)return
   touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(touches.size===2)pinch=span()
 })
 $('world').addEventListener('pointermove',e=>{
   if(!free||!touches.has(e.pointerId))return
   touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(touches.size!==2)return
   const d=span();free.zoom=clamp(free.zoom+(pinch-d)*.16,26,86);pinch=d;drag=null
 },true)
 for(const event of ['pointerup','pointercancel','lostpointercapture'])$('world').addEventListener(event,e=>touches.delete(e.pointerId))
 let tap
 $('world').addEventListener('pointerdown',e=>{tap=[e.clientX,e.clientY]})
 $('world').addEventListener('pointerup',e=>{
   if(free?.key!=='pillars'||!tap||Math.hypot(tap[0]-e.clientX,tap[1]-e.clientY)>9)return
   const i=world.pickColumn(e.clientX,e.clientY)
   if(i>=0){free.index=i;$('curiosity').textContent='أسطوانة '+pillarLessons[i][0];showInfo()}
 })
 $('world').addEventListener('wheel',e=>{
   if(!free)return
   e.preventDefault();free.zoom=clamp(free.zoom+e.deltaY*.04,26,86)
 },{passive:false})
}

