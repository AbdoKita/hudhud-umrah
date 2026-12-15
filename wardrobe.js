// A child's four outfits follow the profile. Stars unlock items and are never spent.
window.wardrobe=(()=>{
 const key='fitra.wardrobe.1',C=closetCopy,ids=Object.keys(players)
 const colors=[null,'#13967f','#cd4068','#1974cf','#7840b9','#ed8924'],price=[0,3,6,12]
 const safe=id=>Object.hasOwn(players,id)?id:playerChoice.current()||'adam'
 const score=()=>window.homeHub?.total()||0
 const number=n=>english?String(n):digits(n)
 const text=k=>L(C[k])
 const read=()=>{try{return JSON.parse(childProfiles.storage.getItem(key))||{}}catch{return {}}}
 const look=id=>{
  const item=read()[safe(id)]||{}
  const shade=Number.isInteger(item.shade)&&colors[item.shade]?item.shade:0
  const piece=Number.isInteger(item.piece)&&price[item.piece]<=score()?item.piece:0
  return {shade,piece,color:colors[shade]}
 }
 const icon='<svg aria-hidden="true" width="26" height="26" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M11 4 2 9l4 8 4-2v13h12V15l4 2 4-8-9-5a5 5 0 0 1-10 0Z"/></svg>'
 const symbols=['<path d="M7 7l18 18M25 7 7 25"/>','<rect x="2" y="11" width="28" height="10" rx="3" fill="#245474"/><rect x="10" y="9" width="12" height="14" rx="2" fill="#ffcd53"/>','<path d="M16 2l4.5 9 10 1-7.6 7 1.9 10-8.8-5-9 5 2-10-7-7 10-1Z" fill="#ffd33f"/>','<path d="M12 8V3h8v5"/><rect x="5" y="6" width="22" height="24" rx="8" fill="#f5a64b"/><rect x="8" y="17" width="16" height="10" rx="3" fill="#b96435"/><path d="M16 17v5" stroke="#ffe980"/>']
 const selected=()=>playerChoice.current()||playerId
 function render(id,outfit,angle=0){
  world??=createWorld()
  return world.outfitPortrait(id,outfit,angle)
 }
 // Same 390 x 564 frame as the cast cards. The photo and certificate have fixed crops.
 const cache=new Map()
 function card(id){
  if(!ids.includes(id))return ''
  const outfit=look(id),stamp=outfit.shade+'-'+outfit.piece
  if(!outfit.shade&&!outfit.piece)return players[id].picture
  if(cache.get(id)?.stamp===stamp)return cache.get(id).url
  try{
   const portrait=render(id,outfit,-.16)
   const c=document.createElement('canvas');c.width=390;c.height=564
   const g=c.getContext('2d'),sky=g.createLinearGradient(0,110,0,490)
   sky.addColorStop(0,'#88d2f3');sky.addColorStop(.66,'#fff0c4');sky.addColorStop(1,'#9ddbbe')
   g.fillStyle=sky;g.fillRect(0,0,390,564)
   for(const [x,y,r,color] of [[317,187,36,'#fff7c3'],[10,530,156,'#5cbf97'],[360,514,132,'#368f80'],[205,620,200,'#b8dd9b']]){
    g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()
   }
   g.drawImage(portrait,20,126,350,466)
   const url=c.toDataURL('image/png');cache.set(id,{stamp,url});return url
  }catch{return players[id].picture}
 }
 async function portrait(id=selected()){
  id=safe(id)
  const image=new Image()
  try{image.src=render(id,look(id),-.16).toDataURL('image/png')}catch{image.src=players[id].picture}
  await image.decode()
  return image
 }
 function open(back){
  let id=safe(selected()),draft=look(id),angle=-.16,drag=null,frame=0
  const stars=score()
  const people=ids.map((k,i)=>'<button data-who="'+i+'">'+tr(players[k].label)+'</button>').join('')
  const swatches=colors.map((color,i)=>'<button data-shade="'+i+'" aria-label="'+L(C.shades[i])+'"><i style="--fabric:'+ (color||'conic-gradient(#10b892,#4cb5f5,#945ce3,#f18492,#fdd358,#10b892)')+'"></i></button>').join('')
  const pieces=price.map((cost,i)=>'<button data-piece="'+i+'" aria-disabled="'+(stars<cost)+'"><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">'+symbols[i]+'</svg><span>'+L(C.pieces[i])+'</span>'+(stars<cost?'<small>'+uiSymbol('lock')+' '+number(cost)+' ★</small>':'')+'</button>').join('')
  modal(text('title'),'<div class="closetPeople">'+people+'</div><div class="closetBody">'+
   '<section class="closetStage"><b dir="ltr">★ '+number(stars)+'</b><canvas role="img" width="384" height="512" id="tryOn"></canvas>'+
   '<button id="rotateL" aria-label="'+text('left')+'">‹</button><button id="rotateR" aria-label="'+text('right')+'">›</button></section>'+
   '<section class="closetOptions"><strong>'+text('colors')+' · <span id="shadeName"></span></strong><div class="closetShades">'+swatches+'</div><strong>'+text('items')+'</strong><div class="closetPieces">'+pieces+'</div><p id="closetNote" role="status"></p></section></div>'+
   '<div class="closetFooter"><button id="closetBack">'+text('back')+'</button><button class="sunrise" id="wearOutfit">'+text('save')+'</button></div>','closet')
  const canvas=$('tryOn'),ctx=canvas.getContext('2d'),note=$('closetNote')
  const buttons=attr=>[...$('content').querySelectorAll('[data-'+attr+']')]
  function show(){
   frame=0
   if(!canvas.isConnected||!pop.open)return
   try{
    const img=render(id,draft,angle)
    ctx.clearRect(0,0,384,512);ctx.drawImage(img,0,0)
   }catch{
    note.textContent=text('unavailable')
    canvas.style.background='url("'+players[id].picture+'") center/contain no-repeat'
   }
  }
  function rotate(delta){
   angle+=delta
   if(!frame)frame=requestAnimationFrame(show)
  }
  function update(){
   note.textContent=text('note')
   $('shadeName').textContent=L(C.shades[draft.shade])
   canvas.setAttribute('aria-label',[text('preview'),tr(players[id].label),L(C.shades[draft.shade]),L(C.pieces[draft.piece])].join(' · '))
   for(const [attr,value] of [['who',ids.indexOf(id)],['shade',draft.shade],['piece',draft.piece]]){
    buttons(attr).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===value)))
   }
   rotate(0)
  }
  buttons('who').forEach((b,i)=>b.onclick=()=>{if(ids[i]===id)return;id=ids[i];draft=look(id);angle=-.16;update()})
  buttons('shade').forEach((b,i)=>b.onclick=()=>{draft.shade=i;draft.color=colors[i];update()})
  buttons('piece').forEach((b,i)=>b.onclick=()=>{
   if(price[i]>score()){
    note.textContent=text('unlock')+' '+number(price[i])+' ★ · '+text('keep')
    hudhudLine(note.textContent,822+i);return
   }
   draft.piece=i;angle=i===3?-2.48:-.16;update()
  })
  $('rotateL').onclick=()=>rotate(-Math.PI/4)
  $('rotateR').onclick=()=>rotate(Math.PI/4)
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={pointer:e.pointerId,x:e.clientX}}
  canvas.onpointermove=e=>{if(drag?.pointer===e.pointerId){rotate((e.clientX-drag.x)*.025);drag.x=e.clientX}}
  canvas.onlostpointercapture=()=>{drag=null}
  $('wearOutfit').onclick=()=>{
   if(!canvas.isConnected||price[draft.piece]>score())return
   try{
    childProfiles.storage.setItem(key,JSON.stringify({...read(),[id]:{shade:draft.shade,piece:draft.piece}}))
   }catch{note.textContent=text('saveFailed');return}
   chime([523,659,784]);note.textContent=text('saved')+(english?' ':'')+tr(players[id].label)+'!'
   hudhudLine(note.textContent,822)
   angle=-.16;rotate(0)
  }
  $('closetBack').onclick=back
  update()
 }
 return Object.freeze({open,portrait,card,look,icon})
})()
window.playerPortrait=(id=playerChoice.current()||playerId)=>window.wardrobe.card(id)

