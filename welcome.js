'use strict'
// Opening the game never asks the browser for a permission. Only a parent tap does.
window.visitWelcome=(()=>{
 const t=(a,b)=>english?b:a
 const ns='fitra.news.'+location.pathname.replace(/index\.html$/,'')+'.notices.'
 const get=k=>{try{return localStorage.getItem(ns+k)}catch{return null}}
 const save=(k,v)=>{try{localStorage.setItem(ns+k,v)}catch{}}
 const ready=()=>window.isSecureContext&&'Notification'in window&&'serviceWorker'in navigator&&typeof Notification.requestPermission==='function'
 const permitted=()=>ready()&&Notification.permission==='granted'
 const bell='<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 23h22l-3-5v-6a8 8 0 0 0-16 0v6zM13 27q3 4 6 0M16 2v2"/></svg>'
 async function send(kind){
  if(!permitted()||get('on')!=='yes')return false
  const day=new Date().toDateString()
  if(kind==='hello'&&get('shown')===day)return true
  try{
   const reg=await navigator.serviceWorker.getRegistration('./')
   if(!reg?.active||!reg.showNotification||get('on')!=='yes'||reg.scope!==new URL('./',location.href).href)return false
   const body=kind==='update'?t('تحديث جديد جاهز. افتح اللعبة للتحديث.','An update is ready. Open the game to update.'):kind==='test'?t('الإشعارات اشتغلت على الجهاز ده.','Notifications are on for this device.'):t('هُدهُد مستنّيك على خريطة العوالم!','Hudhud is waiting on the world map!')
   await reg.showNotification(t('مغامرات هُدهُد','Hudhud Adventures'),{body,icon:'icons/hudhud-192.png',tag:reg.scope+'hudhud',dir:english?'ltr':'rtl',lang:english?'en':'ar',data:{kind}})
   save('shown',day);return true
  }catch{return false}
 }
 const remote=()=>ready()&&'PushManager'in window
 const key=Uint8Array.from(atob('BC1NsCgp7KySXTXwd2MgpLj8uZiOR-WH8jlEiXlVg1dFbVxEaBOle9D5_5D1nj3QQzmxylVj0qYCqxu9G0lXgI4'.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0))
 async function post(action,subscription,hour){
  const data={subscription}
  if(action==='save')Object.assign(data,{version:Number(document.querySelector('meta[name="game-version"]').content),language:english?'en':'ar',minute:hour<0?-1:(hour*60+new Date().getTimezoneOffset()+1440)%1440})
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000)
  try{
   const response=await fetch('https://hudhud-notices.omaritalica.workers.dev/'+action,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',body:JSON.stringify(data),signal:ctrl.signal})
   if(!response.ok)throw Error('Subscription unavailable')
  }finally{clearTimeout(timer)}
 }
 async function registration(){
  const r=await navigator.serviceWorker.getRegistration('./')
  if(!r?.active||r.scope!==new URL('./',location.href).href)throw Error('Still installing')
  return r
 }
 async function connect(hour,create){
  const r=await registration()
  let s=await r.pushManager.getSubscription()
  if(!s&&!create){save('push','no');return}
  const existing=!!s
  if(!s)s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})
  if(!create&&get('push')!=='yes')return
  try{await post('save',s,hour)}
  catch(e){if(!existing)await s.unsubscribe().catch(()=>{});throw e}
  if(!create&&get('push')!=='yes'){await post('remove',s);return}
  save('push','yes');save('hour',hour)
 }
 async function disconnect(){
  const r=await registration()
  const s=await r.pushManager?.getSubscription()
  if(s){
   const results=await Promise.allSettled([post('remove',s),s.unsubscribe()])
   if(results[0].status!=='fulfilled'&&results[1].value!==true)throw Error('Retry')
  }
  save('push','no');save('on','no');save('hour',-1)
  try{for(const n of await r.getNotifications({tag:r.scope+'hudhud'}))n.close()}catch{}
 }
 function controls(){
  const box=document.createElement('section')
  box.id='parentNotices'
  box.innerHTML='<h3>'+bell+t('إشعارات الجهاز','Device notifications')+'</h3><p role="status"></p><div><label><input type="checkbox" id="dailyNotice">'+t('تذكير يومي اختياري','Optional daily reminder')+'</label><label>'+t('بتوقيت جهازك','Device time')+'<select id="noticeHour" dir="ltr"></select></label></div><button class="ui-btn ui-secondary"></button><button id="stopNotices" class="ui-btn"></button>'
  const info=box.querySelector('p'),[apply,stop]=box.querySelectorAll('button'),daily=box.querySelector('input'),hour=box.querySelector('select')
  for(let i=0;i<24;i++)hour.add(new Option(String(i).padStart(2,'0')+':00',i))
  const selected=Number(get('hour')??-1)
  daily.checked=selected>=0;hour.value=daily.checked?selected:17
  daily.onchange=()=>hour.parentNode.hidden=!daily.checked
  function paint(){
   const on=get('on')==='yes',push=get('push')==='yes',blocked=ready()&&Notification.permission==='denied'
   info.textContent=!ready()?t('على آيفون، أضف اللعبة للشاشة الرئيسية وافتحها منها.','On iPhone, add the game to the Home Screen and open it there.'):blocked?t('الإشعارات مقفولة. اسمح بيها من إعدادات الموقع.','Notifications are blocked in site settings.'):!remote()?t('تنبيهات عند فتح اللعبة فقط.','Alerts only while the game is open.'):push&&permitted()?t('إشعارات التحديثات شغّالة حتى واللعبة مقفولة.','Update alerts are enabled even when the game is closed.'):t('فعّل أخبار التحديثات والرحلات حتى واللعبة مقفولة. هنحفظ اشتراك الجهاز ولغته وميعاد التذكير بس، من غير اسم الطفل أو تقدّمه.','Get updates and new tours even when the game is closed. We store the subscription, language and reminder time without child names or progress.')
   daily.parentNode.parentNode.hidden=!remote()||blocked;daily.onchange()
   apply.hidden=!ready()||blocked||(!remote()&&on);stop.hidden=!on&&!push
   apply.textContent=push&&permitted()?t('حفظ الميعاد','Save preferences'):t('تفعيل إشعارات الجهاز','Turn on notifications')
   stop.textContent=t('إيقاف إشعارات الجهاز','Turn off notifications')
   apply.disabled=stop.disabled=false
  }
  async function change(off){
   if(apply.disabled)return
   apply.disabled=stop.disabled=true
   try{
    if(off)await disconnect()
    else{
     if(!permitted())await Notification.requestPermission()
     if(!permitted()){paint();return}
     const test=get('push')!=='yes'
     if(remote())await connect(daily.checked?+hour.value:-1,true)
     else await registration()
     save('on','yes')
     if(test)await send('test')
    }
    paint()
    if(!off&&remote())info.textContent=t('تم تفعيل إشعارات التحديثات. ','Update alerts enabled. ')+(daily.checked?t('التذكير اليومي حوالي ','Daily reminder around ')+hour.selectedOptions[0].text:t('التذكير اليومي مقفول.','Daily reminder off.'))
   }catch{
    paint()
    info.textContent=off?t('تعذّر تأكيد الإيقاف. جرّب تاني أو اقفل الإشعارات من إعدادات الموقع.','Could not confirm. Retry or block notifications in site settings.'):t('تعذّر حفظ الإعدادات. اتأكد من الاتصال واكتمال تحميل اللعبة وجرّب تاني.','Could not save. Check your connection and retry after installation.')
   }
  }
  apply.onclick=()=>change(false);stop.onclick=()=>change(true)
  paint();$('content').prepend(box)
 }


 let launched=false,scheduled=false
 function start(){
  if(launched||scheduled)return
  scheduled=true
  function show(){
   if(launched)return
   if(pop.open||document.hidden||$('home').hidden||document.querySelector('dialog[open]')||$('updateProgress')){
    scheduled=false;return
   }
   scheduled=false;launched=true
   openIslands(true)
   if(get('push')==='yes'&&permitted())connect(+get('hour'),false).catch(()=>{})
   else if(!$('releasePrompt'))send('hello')
  }
  const attempt=()=>{
   if(pop.open){pop.addEventListener('close',attempt,{once:true});return}
   if(document.hidden){document.addEventListener('visibilitychange',attempt,{once:true});return}
   show()
  }
  attempt()
 }
 function map(sc,launch){
  const intro=$('islandIntro'),r=homeHub.destination(),active=sc.querySelector('[data-world="'+r.id+'"]')
  if(active){
   active.setAttribute('aria-current','step')
   active.querySelector('small').textContent=r.started?t('كمّل من هنا','Continue here'):t('ابدأ من هنا','Start here')
  }
  intro.innerHTML='<button id="resumeWorld"><img alt="" src="'+originalBird+'"><span><b></b><small></small></span>'+icon('play')+'</button><button id="mapBell" aria-label="'+t('إشعارات الأهل','Notifications for parents')+'">'+bell+'</button>'
  const jump=$('resumeWorld')
  jump.querySelector('b').textContent=launch?t('هُدهُد مستنّيك!','Hudhud is waiting!'):t('اختار عالمك','Choose your world')
  jump.querySelector('small').textContent=(r.started?t('كمّل','Continue'):t('ابدأ','Start'))+' · '+r.title
  jump.onclick=()=>{pop.close();homeHub.resumeDestination()}
  $('mapBell').onclick=()=>{pop.close();$('hub-adult').click()}
  const explore=document.createElement('button')
  explore.id='mapExplore'
  explore.innerHTML='<img alt="" src="guide.svg"><span><b>'+t('استكشف مع هُدهُد','Explore with Hudhud')+'</b><small>'+t('جولات ثلاثية الأبعاد · امشِ وطير','3D tours · Walk and fly')+'</small></span><strong dir="ltr">3D</strong>'
  explore.onclick=destinations
  intro.append(explore)
  if(launch){
   pop.classList.add('worldOverview')
   $('heading').textContent=t('خريطة العوالم','World map')
   const stories=$('hub-tales').cloneNode(true)
   stories.id='mapStories'
   stories.onclick=$('hub-tales').onclick
   $('heading').append(stories)
   for(const b of sc.querySelectorAll('.isle'))b.style.removeProperty('top')
   sc.scrollTop=0
   requestAnimationFrame(()=>{if(active?.isConnected&&active.offsetTop+active.offsetHeight>sc.clientHeight)active.scrollIntoView({block:'nearest'})})
  }else if(active)sc.scrollTop=active.offsetTop-sc.clientHeight*.55
  const slow=t('العالم ده لسه بيتجهّز','This world is coming soon')
  for(const b of sc.querySelectorAll('[data-soon]'))b.onclick=()=>{jump.querySelector('b').textContent=slow;hudhudLine(slow,821)}
  for(const b of sc.querySelectorAll('[data-world="aqsa"]'))b.onclick=()=>qudsTrip.map()
  if(launch&&active&&r.started)active.onclick=jump.onclick
  mobile.prompt()
 }
 return {start,controls,map,send}
})()

