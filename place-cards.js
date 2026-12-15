// Display local photos on demand. Opening a photo never advances the activity.
window.placeCards=(()=>{
 const data={...window.placePhotos,...window.umrahPhotos}
 const language=()=>+(document.documentElement.lang==='en')
 const say=(ar,en)=>language()?en:ar
 const src=id=>'photos/places/'+id+'.webp'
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
  const ids=Object.keys(Object.hasOwn(window.umrahPhotos,id)?window.umrahPhotos:window.placePhotos)
  const pic=data[id],lang=language(),idx=ids.indexOf(id)
  const title=make('h2','',pic.title[lang]);title.id='placeName'
  const hint=make('p','placeQuestion',pic.question[lang])
  const img=make('img')
  img.src=src(id);img.alt=pic.title[lang]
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
  img.onerror=()=>{zoom.disabled=true;zoom.textContent=say('تعذّر فتح الصورة. نقدر نكمّل الجولة.','The photo could not load. You can keep exploring.')}
  const row=make('div','placeNav')
  const back=document.documentElement.hasAttribute('data-photo-review')?
   say('نرجع للصور','Back to photos'):say('نرجع للجولة','Back to the tour')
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
  viewer.replaceChildren(title,zoom,credit(pic),hint,row,close)
  if(!viewer.open){
   lastTrigger=document.activeElement
   if(typeof clearInputs==='function')clearInputs()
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
  img.src=src(id);img.alt=''
  frame.append(img)
  const text=make('span','placeDetails')
  text.append(make('strong','',say('شوف المكان الحقيقي','See the real place')),make('span','',pic.title[language()]))
  if(id==='dates')text.firstChild.textContent=say('شوف التمر الحقيقي','See real dates')
  const photo=make('span','placeLens');photo.setAttribute('aria-hidden','true')
  b.append(frame,text,photo)
  b.dataset.photo=id
  return b
 }
 function umrahStop(stage){
  const guide=document.getElementById('guide')
  guide.querySelector('.placeCard')?.remove()
  const id=({enter:'haram',arrival:'kaaba',pray:'maqam',safa:'sai'})[stage]
  if(id)guide.append(card(id))
 }
 return {card,open,umrahStop,active:()=>viewer.open,album:()=>open('quba',true),umrahAlbum:()=>open('haram',true)}
})()

