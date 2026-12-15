// Display local photos on demand. Opening a photo never advances the activity.
window.placeCards=(()=>{
 const jerusalem={}
 function localPhoto(id,index,title,question){
  const [,by,license]=photos[index]
  jerusalem[id]={title,question,by,label:'CC '+license.replace('/',' ').toUpperCase(),src:photoPath(index)}
 }
 localPhoto('plaza',13,['ساحات الأقصى','Al-Aqsa courtyards'],['كم قبّة ترى في الصورة؟','How many domes can you see?'])
 localPhoto('rock',0,['قبّة الصخرة','Dome of the Rock'],['ما لون البلاط تحت القبّة الذهبيّة؟','What colour are the tiles below the golden dome?'])
 localPhoto('arcade',12,['بائكة في الأقصى','Al-Aqsa arcade'],['تتبّع شكل أحد العقود بعينك.','Trace the curve of an arch with your eyes.'])
 localPhoto('chain',13,['قبّة السلسلة وقبّة الصخرة','Dome of the Chain and Dome of the Rock'],['أين القبّة الأصغر؟','Can you spot the smaller dome?'])
 localPhoto('hallQ',1,['داخل الجامع القِبلي','Inside the Qibli prayer hall'],['ابحث عن الزخارف فوقك.','Look for the patterns overhead.'])
 localPhoto('detailQ',6,['تفاصيل الجامع القِبلي','Qibli prayer hall details'],['أيّ الأشكال تتكرّر في الصورة؟','Which shapes repeat in the photo?'])
 const data={...window.placePhotos,...window.umrahPhotos,...jerusalem}
 const language=()=>+(document.documentElement.lang==='en')
 const say=(ar,en)=>language()?en:ar
 const src=id=>data[id]?.src||'photos/places/'+id+'.webp'
 // Reserve the photo area before the first bytes arrive, including when the phone rotates.
 const ratios={quba:4/3,courtyard:684/960,dome:1120/672,hall:4/3,shades:1120/586,dates:1080/848,uhud:4/3,
  haram:4/3,kaaba:3/4,maqam:1120/770,sai:1034/960}
 const make=(tag,cls,text)=>{
  const n=document.createElement(tag)
  if(cls)n.className=cls
  if(text)n.textContent=text
  return n
 }
 function button(label,click,style){
  const n=make('button',style,label)
  n.type='button';n.onclick=click
  return n
 }
 const viewer=make('dialog','placeViewer')
 viewer.id='placeViewer'
 viewer.setAttribute('aria-labelledby','placeName')
 document.body.append(viewer)
 let lastTrigger
 function credit(pic){
  const by=make('div','placeCredit')
  by.dir='ltr'
  // The original links are in CREDITS.md, outside the child's view.
  by.append(make('bdi','',pic.by),' · '+pic.label+' · Wikimedia\u00a0Commons')
  return by
 }
 function open(id,album=false){
  const ids=Object.keys(Object.hasOwn(jerusalem,id)?jerusalem:Object.hasOwn(window.umrahPhotos,id)?window.umrahPhotos:window.placePhotos)
  const pic=data[id],lang=language(),idx=ids.indexOf(id)
  const title=make('h2','',pic.title[lang]);title.id='placeName'
  const hint=make('p','placeQuestion',pic.question[lang])
  const img=make('img')
  img.alt=pic.title[lang]
  const zoom=button('',()=>{const big=viewer.classList.toggle('placeLarge')
   zoom.setAttribute('aria-pressed',String(big))
   zoom.setAttribute('aria-label',big?say('تصغير الصورة','Reduce picture'):say('تكبير الصورة','Enlarge picture'))
  },'placeZoom')
  zoom.setAttribute('aria-label',say('تكبير الصورة','Enlarge picture'));zoom.setAttribute('aria-pressed','false')
  if(id==='dates'){
   // Start both languages on the marked dish when zoomed, then allow panning.
   zoom.dir='rtl'
   const frame=make('span','dateDishes')
   const label=make('span','ajwaPin',say('العجوة','Ajwa'))
   label.dir='auto'
   img.alt+=say('، العجوة في الطبق فوق على اليمين',', Ajwa in the top right dish')
   zoom.setAttribute('aria-describedby','placeDateDescription')
   hint.id='placeDateDescription'
   frame.append(img,label)
   zoom.append(frame)
  }else zoom.append(img)
  const picture=make('figure','placePicture')
  const frameBox=make('div','placeFrame')
  const status=make('div','placeStatus')
  status.setAttribute('role','status')
  const retry=button(say('نجرّب تاني','Try again'),load,'placeRetry')
  const feedback=make('div','placeFeedback')
  feedback.append(status,retry)
  frameBox.append(zoom,feedback)
  picture.append(frameBox,credit(pic))
  function load(){
   frameBox.dataset.state='loading'
   status.textContent=say('بنحمّل الصورة…','Loading photo…')
   zoom.disabled=true
   retry.hidden=true
   img.src=src(id)
  }
  img.onload=()=>{
   frameBox.dataset.state='ready'
   zoom.disabled=false
   status.textContent=''
  }
  img.onerror=()=>{
   frameBox.dataset.state='error'
   status.textContent=say('الصورة ما فتحتش','Couldn’t load the photo')
   retry.hidden=false
  }
  const row=make('div','placeNav')
  const back=album
   ? Object.hasOwn(window.umrahPhotos,id) ? say('نرجع للمراحل','Back to stages') : say('نرجع للمحطّات','Back to stops')
   : say('نرجع للجولة','Back to the tour')
  const close=button(back,()=>viewer.close(),'placeBack')
  if(album){
   const prev=button(say('السابق','Previous'),()=>open(ids[(idx+ids.length-1)%ids.length],true))
   const next=button(say('التالي','Next'),()=>open(ids[(idx+1)%ids.length],true))
   const digits=n=>lang?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
   const count=make('bdi','placeCount',digits(idx+1)+' / '+digits(ids.length))
   count.dir='ltr'
   row.append(prev,count,next)
  }
  viewer.classList.remove('placeLarge')
  viewer.style.setProperty('--photo-ratio',ratios[id]||4/3)
  viewer.replaceChildren(title,picture,hint,row,close)
  load()
  if(!viewer.open){
   lastTrigger=document.activeElement
   if(typeof clearInputs==='function')clearInputs()
   if(free&&!free.trip)free.dx=free.dz=0
   viewer.showModal()
  }
  viewer.scrollTop=0
  close.focus({preventScroll:true})
 }
 viewer.addEventListener('close',()=>{if(lastTrigger?.isConnected)lastTrigger.focus({preventScroll:true})})
 viewer.addEventListener('keydown',e=>{e.stopPropagation()})
 function card(id){
  const pic=data[id]
  const b=button('',()=>open(id),'placeCard')
  const frame=make('span','placePhoto'),img=make('img')
  img.alt=''
  img.onload=()=>{frame.dataset.state='ready'}
  img.onerror=()=>{frame.dataset.state='error'}
  img.src=src(id)
  frame.append(img)
  const text=make('span','placeDetails')
  text.append(make('strong','',say('شوف المكان الحقيقي','See the real place')),make('span','',pic.title[language()]))
  if(id==='dates')text.firstChild.textContent=say('شوف التمر الحقيقي','See real dates')
  const photo=make('span','placeLens');photo.setAttribute('aria-hidden','true')
  b.append(frame,text,photo)
  b.dataset.photo=id
  return b
 }
 // Only replace a card when the destination or language changes. Never interrupt a lap.
 const stops={approach:'haram',enter:'haram',arrival:'kaaba',stone:'kaaba',align:'kaaba',
  direction:'kaaba',tawaf:'kaaba',pray:'maqam',safa:'sai',sai:'sai'}
 const mounted=new WeakMap()
 function display(host,id){
  const old=mounted.get(host),lang=language()
  if(!old&&!id||old?.id===id&&old?.lang===lang)return
  old?.node.remove()
  if(!id){mounted.delete(host);return}
  const node=card(id)
  host.append(node)
  mounted.set(host,{id,lang,node})
 }
 function umrahStop(stage,progress=0){
  // Maqam Ibrahim is just ahead after the Black Stone, on every lap.
  const byMaqam=stage==='tawaf'&&progress>=.035&&progress<=.16
  display(document.getElementById('guide'),byMaqam?'maqam':stops[stage])
 }
 const walkPhotos={market:['haram','haram','haram'],haram:['kaaba','kaaba','maqam','maqam','kaaba'],gallery:['sai','sai','sai']}
 function explore(c){
  const ids=walkPhotos[c.key]
  let closest=4.5,id
  if(ids&&!c.flight&&!c.orbit&&c.y<3.3){
   for(let i=0;i<ids.length;i++){
    const [,x,z]=places[c.key].stops[i],distance=Math.hypot(c.x-x,c.z-z)
    if(distance<closest){id=ids[i];closest=distance}
   }
  }
  if(c.photo===id&&c.photoLang===language())return
  c.photo=id;c.photoLang=language()
  display(document.querySelector('#freeUI .tourInfo'),id)
 }
 return {card,open,umrahStop,explore,active:()=>viewer.open,album:()=>open('quba',true),umrahAlbum:()=>open('haram',true),aqsaAlbum:()=>open('rock',true)}
})()

