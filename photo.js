// «صورة مع هدهد» (Claude): a keepsake photo of the child's character standing with Hudhud,
// framed, with the child's name and their best world. Opened from «جوازي»; a grown-up saves
// or shares it through parentGate. Drawn on this device only; nothing is uploaded.
// Uses the child's current outfit from the wardrobe (wardrobe.card(id)), else the character card. Needs game.js, parentGate.js, report.js.
window.hudhudPhoto=(()=>{
 const W=1080,H=1350
 const en=()=>document.documentElement.lang==='en'
 const digits=n=>en()?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
 const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src})
 const copy=()=>en()?{open:'Photo with Hudhud',title:'Photo with Hudhud',save:'Save the photo',share:'Share',close:'Done',with:n=>n+' with Hudhud',
   best:(w,n,t)=>n+' of '+t+' stages in '+w,start:'Our adventure begins!',file:'hudhud-photo.png'}
  :{open:'صورة مع هدهد',title:'صورة مع هدهد',save:'احفظ الصورة',share:'مشاركة',close:'تمام',with:n=>n+' مع هدهد',
   best:(w,n,t,girl)=>(girl?'خلّصت ':'خلّص ')+digits(n)+' من '+digits(t)+' في '+w,start:'مغامرتنا بدأت!',file:'hudhud-photo.png'}
 function who(){
  let name='';try{name=(childProfiles.storage.getItem('fitra.childName')||'').slice(0,24)}catch{}
  let p=null,id='';try{id=playerChoice?.current?.()||playerId;p=players[id]||players[playerId]}catch{}
  let dressed='';try{dressed=window.wardrobe?.card?.(id)||''}catch{}
  return {name:name||p?.label||'',picture:dressed||p?.picture||'fitra/characters/cards/adam.webp',dressed:!!dressed,
   girl:p?.gender==='girl',accent:p?.dress||p?.veil||'#2fa36b'}
 }
 function best(girl){
  try{
   const list=parentReport.data().list.filter(w=>w.count)
   if(!list.length)return ''
   const w=list.sort((a,b)=>b.count/b.size-a.count/a.size)[0]
   return copy().best(w.name,w.count,w.size,girl)
  }catch{return ''}
 }
 function round(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
 async function draw(){
  const c0=document.createElement('canvas');c0.width=W;c0.height=H;const c=c0.getContext('2d')
  const k=copy(),me=who(),line=best(me.girl)||k.start
  try{await document.fonts?.load('800 60px body')}catch{}
  // Warm paper and a gold frame.
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fff8e6');g.addColorStop(1,'#ffe9b8');c.fillStyle=g;c.fillRect(0,0,W,H)
  c.lineWidth=18;c.strokeStyle='#efb237';round(c,24,24,W-48,H-48,48);c.stroke()
  // The photo itself: the character card, cropped to the child and the scene behind.
  const px=90,py=90,pw=W-180,ph=900
  c.save();round(c,px,py,pw,ph,36);c.clip()
  try{
   const card=await load(me.picture),s=card.naturalWidth/390
   // Card art is 390x564 with the child near the middle; zoom in so the child fills the photo.
   if(me.dressed){
    // The wardrobe render is a full-body portrait: show all of it, on a soft blurred copy of its own sky.
    c.filter='blur(28px)';c.drawImage(card,-40+px,-40+py,pw+80,ph+80);c.filter='none'
    const dh=ph,dw=card.naturalWidth*dh/card.naturalHeight
    c.drawImage(card,px+(pw-dw)/2,py,dw,dh)
   }else{
    const sh=360*s,sw=sh*pw/ph,sx=(card.naturalWidth-sw)/2
    c.drawImage(card,sx,120*s,sw,sh,px,py,pw,ph)
   }
  }catch{c.fillStyle='#bfe6ff';c.fillRect(px,py,pw,ph)}
  // Soft light, as if the photo was just taken.
  const glow=c.createRadialGradient(W/2,py+ph*.55,40,W/2,py+ph*.55,ph*.7);glow.addColorStop(0,'#fff0');glow.addColorStop(1,'#0002');c.fillStyle=glow;c.fillRect(px,py,pw,ph)
  c.restore()
  c.lineWidth=8;c.strokeStyle='#fff';round(c,px,py,pw,ph,36);c.stroke()
  // Hudhud beside the child, waving in from the reading side.
  try{
   const bird=await load('guide.svg'),bw=300,bh=300,bx=en()?px+pw-bw-10:px+10,by=py+ph-bh-150
   c.save();c.shadowColor='#0004';c.shadowBlur=24;c.shadowOffsetY=10
   if(!en()){c.translate(bx+bw,by);c.scale(-1,1);c.drawImage(bird,0,0,bw,bh)}else c.drawImage(bird,bx,by,bw,bh)
   c.restore()
  }catch{}
  // Little sparkles for the camera flash.
  c.fillStyle='#fff';for(const [x,y,r] of [[px+80,py+90,10],[px+pw-110,py+70,14],[px+pw-60,py+170,7],[px+140,py+200,6]]){c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  // Caption.
  c.direction=en()?'ltr':'rtl';c.textAlign='center';c.fillStyle='#113c59'
  c.font='800 74px body, "Segoe UI", sans-serif';c.fillText(me.name?k.with(me.name):k.title,W/2,py+ph+120)
  c.fillStyle='#056A4A';c.font='700 44px body, "Segoe UI", sans-serif';c.fillText(line,W/2,py+ph+190)
  c.fillStyle='#7a5200';c.font='600 34px body, "Segoe UI", sans-serif'
  try{c.fillText(new Date().toLocaleDateString(en()?'en-GB':'ar-EG',{day:'numeric',month:'long',year:'numeric'})+' · '+(en()?'Hudhud Adventures':'مغامرات هُدهُد'),W/2,py+ph+250)}catch{}
  return c0
 }
 let dialog=null
 async function open(){
  dialog?.remove()
  const k=copy()
  dialog=document.createElement('dialog');dialog.className='ui-gate photoCard';dialog.dir=en()?'ltr':'rtl';dialog.lang=en()?'en':'ar'
  dialog.setAttribute('aria-label',k.title)
  dialog.innerHTML='<div class="ui-card ui-pop"><div class="ui-title"></div><div class="photoFrame"><span class="photoFlash"></span></div>'+
   '<button class="ui-btn ui-primary photoSave">'+k.save+'</button><button class="ui-btn ui-secondary photoClose">'+k.close+'</button></div>'
  dialog.querySelector('.ui-title').innerHTML=uiSymbol('camera')+' '+k.title
  const close=()=>{dialog?.close();dialog?.remove();dialog=null}
  dialog.querySelector('.photoClose').onclick=close
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  document.body.append(dialog);dialog.showModal()
  const canvas=await draw();if(!dialog)return
  const img=new Image();img.alt=k.title;img.src=canvas.toDataURL('image/png')
  dialog.querySelector('.photoFrame').prepend(img)
  try{chime([784,1046])}catch{}
  // Saving or sharing leaves the game, so a grown-up does it.
  dialog.querySelector('.photoSave').onclick=()=>parentGate(()=>canvas.toBlob(async blob=>{
   if(!blob)return
   const file=new File([blob],k.file,{type:'image/png'})
   try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:k.title});return}}catch(e){if(e?.name==='AbortError')return}
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=k.file;document.body.append(a);a.click()
   setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)
  },'image/png'))
 }
 // «جوازي» is the hub dashboard with world rows and no parents' reset button.
 function inject(){
  if(!pop.open||document.getElementById('hubReset')||!pop.querySelector('.hubTrack')||document.getElementById('hubPhoto'))return
  const b=document.createElement('button');b.id='hubPhoto';b.type='button';b.className='ui-btn ui-primary'
  b.innerHTML=uiSymbol('camera')+' '+copy().open;b.onclick=open
  const score=pop.querySelector('.hubScore');score?score.after(b):pop.querySelector('.hubTrack').before(b)
 }
 new MutationObserver(inject).observe(pop,{childList:true,subtree:true})
 return {open,draw}
})()
