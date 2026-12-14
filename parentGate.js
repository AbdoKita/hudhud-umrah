// Parent gate: a small multiplication only a grown-up reads and solves. Owner: Claude.
// Usage: parentGate(()=>openParents())  — onPass runs once after a right answer.
// Needs ui.css. Language follows <html lang>.
window.parentGate=(()=>{
 const copy=parentGateCopy
 const toArabic=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
 let dialog=null
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
 return function parentGate(onPass,onCancel){
  dialog?.remove()
  const en=document.documentElement.lang==='en',c=copy[en?'en':'ar'],num=en?String:toArabic
  const a=6+Math.floor(Math.random()*7),b=3+Math.floor(Math.random()*7),answer=a*b
  const opts=new Set([answer])
  while(opts.size<4){const d=[-b,b,-a,a,10,-10,1,-1][Math.floor(Math.random()*8)];if(answer+d>0)opts.add(answer+d)}
  dialog=document.createElement('dialog');dialog.className='ui-gate';dialog.dir=en?'ltr':'rtl';dialog.lang=en?'en':'ar'
  dialog.setAttribute('aria-label',c.title)
  dialog.innerHTML=`<div class="ui-card ui-pop"><div class="ui-title">🔒 ${c.title}</div>
   <div class="ui-small">${c.ask}</div><div class="ui-q">${num(a)} × ${num(b)}</div>
   <div class="ui-opts"></div><div class="ui-small ui-msg" aria-live="polite"></div>
   <button class="ui-btn ui-secondary ui-back">${c.cancel}</button></div>`
  const box=dialog.querySelector('.ui-opts'),msg=dialog.querySelector('.ui-msg')
  let done=false
  const close=pass=>{if(done)return;done=true;dialog.close();dialog.remove();dialog=null;(pass?onPass:onCancel)?.()}
  for(const v of shuffle([...opts])){
   const btn=document.createElement('button');btn.className='ui-btn ui-secondary';btn.textContent=num(v)
   btn.onclick=()=>{
    if(v===answer){close(true);return}
    msg.textContent=c.wrong;btn.disabled=true
    box.classList.remove('ui-no');void box.offsetWidth;box.classList.add('ui-no')
   }
   box.append(btn)
  }
  dialog.querySelector('.ui-back').onclick=()=>close(false)
  dialog.addEventListener('cancel',e=>{e.preventDefault();close(false)})
  document.body.append(dialog);dialog.showModal()
 }
})()
