// Parent report (Claude): a calm one-page summary for grown-ups, inside the parents panel.
// Reads only what is already saved on this device: stage progress (playableWorlds),
// review questions (fitra.practice.1), «علّم أهلك» (fitra.teach), play time (fitra.home.1)
// and the certificate name (fitra.childName). Nothing leaves the device unless a grown-up
// taps "share". Needs hub.js (playableWorlds, worldEnabled) and ui.css (.report styles).
window.parentReport=(()=>{
 const read=k=>{try{return JSON.parse(childProfiles.storage.getItem(k))}catch{return null}}
 const en=()=>document.documentElement.lang==='en'
 const pick=pair=>Array.isArray(pair)?pair[en()?1:0]:pair
 const digits=n=>en()?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
 const worlds={
  umrah:{name:['رحلة العمرة','Umrah journey'],levels:()=>journeyText.levels},
  prayer:{name:['عالم الصلاة','Prayer world'],levels:()=>[['الوضوء','Wudu'],['الأذان','The adhan'],['القبلة','The qibla']]},
  prophets:{name:['قصص الأنبياء','Stories of the prophets'],levels:()=>prophetsWorld.text.levels},
  seerah:{name:['السيرة','The Seerah'],levels:()=>seerahWorld.text.levels},
  hijra:{name:['الهجرة','The Hijra'],levels:()=>hijraWorld.text.levels}
 }
 const copy={
  ar:{open:'تقرير طفلك',title:'تقرير طفلك',minutes:'دقيقة لعب',stars:'نجمة',
   progress:'التقدّم',next:'الجاية',allDone:'خلّص العالم كله',notStarted:'لسه ما اتبدأش',
   review:'أسئلة تستاهل مراجعة',reviewNone:'مفيش أسئلة غلط فيها لسه، ما شاء الله.',reviewCount:n=>n===1?'سؤال واحد':n===2?'سؤالين':digits(n)+' أسئلة',
   taught:'من «علّم أهلك»',taughtNone:'لسه مفيش. في آخر كل مرحلة فيه زرار «علّم أهلك».',
   talk:'اتكلّموا سوا',talkLine:s=>'اسألوا طفلكم: «احكيلي عن '+s+'. إيه أكتر حاجة عجبتك؟»',
   talkStart:'العبوا أول مرحلة سوا، وبعدها خلّوا طفلكم يحكيلكم شاف إيه.',
   share:'مشاركة التقرير',copied:'اتنسخ التقرير',close:'تمام',closeX:'إغلاق',
   privacy:'التقرير ده من الجهاز ده بس، ومش بيتبعت لأي حد.',
   shareTitle:'تقرير مغامرات هُدهُد'},
  en:{open:'Your child’s report',title:'Your child’s report',minutes:'minutes played',stars:'stars',
   progress:'Progress',next:'Next',allDone:'Finished this world',notStarted:'Not started yet',
   review:'Worth revisiting',reviewNone:'No missed questions yet, masha’Allah.',reviewCount:n=>n===1?'1 question':n+' questions',
   taught:'Taught you',taughtNone:'Nothing yet. Every stage ends with a “Teach your family” button.',
   talk:'Talk together',talkLine:s=>'Ask: “Tell me about '+s+'. What did you like most?”',
   talkStart:'Sit with them for the first stage and ask what they saw.',
   share:'Share the report',copied:'Report copied',close:'Done',closeX:'Close',
   privacy:'This report comes from this device only and is not sent anywhere.',
   shareTitle:'Hudhud Adventures report'}
 }
 const C=()=>copy[en()?'en':'ar']
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
 function gather(){
  const list=[]
  for(const [id,w] of Object.entries(worlds)){
   if(typeof worldEnabled==='function'&&!worldEnabled(id))continue
   const g=playableWorlds?.[id];let levels=[]
   try{levels=w.levels()||[]}catch{}
   if(!g||!levels.length)continue
   const {stages,completed:count,stars}=g.summary()
   const done=stages.map(s=>s.done),next=done.indexOf(false)
   list.push({id,name:pick(w.name),levels,done,count,size:levels.length,next:next<0?'':pick(levels[next]),stars,
    last:done.lastIndexOf(true)>=0?pick(levels[done.lastIndexOf(true)]):''})
  }
  const practice=(read('fitra.practice.1')||[]).filter(c=>c&&c.world)
  const misses={};for(const c of practice)misses[c.world]=(misses[c.world]||0)+1
  const teach=Object.entries(read('fitra.teach')||{}).map(([k,d])=>({world:k.split(':')[0],title:k.slice(k.indexOf(':')+1),date:d})).sort((a,b)=>a.date<b.date?1:-1)
  const minutes=Math.floor(((read('fitra.home.1')||{}).ms||0)/60000)
  let name='';try{name=(childProfiles.storage.getItem('fitra.childName')||'').slice(0,24)}catch{}
  return {list,misses,teach,minutes,name,stars:homeHub.total(),days:dailyMission.days()}
 }
 function date(d){
  try{return new Date(d+'T12:00:00').toLocaleDateString(en()?'en-GB':'ar-EG',{day:'numeric',month:'long'})}catch{return d}
 }
 function asText(r){
  const c=C(),lines=[c.shareTitle+(r.name?' · '+r.name:''),digits(r.stars)+' '+c.stars+' · '+digits(r.minutes)+' '+c.minutes,'']
  for(const w of r.list)lines.push('• '+w.name+': '+digits(w.count)+'/'+digits(w.size)+(w.next?' — '+c.next+': '+w.next:''))
  if(r.teach.length){lines.push('',c.taught+':');for(const t of r.teach.slice(0,5))lines.push('• '+t.title)}
  return lines.join('\n')
 }
 let dialog=null
 function open(){
  dialog?.remove()
  const c=C(),r=gather(),worldName=id=>pick(worlds[id]?.name||id)
  const rows=r.list.map(w=>{
   const pct=Math.round(100*w.count/w.size)
   const state=w.count===w.size?c.allDone:w.count?c.next+': '+esc(w.next):c.notStarted
   return '<div class="reportWorld"><div class="reportRow"><b>'+esc(w.name)+'</b><span dir="auto">'+digits(w.count)+' / '+digits(w.size)+'</span></div>'+
    '<div class="reportBar" role="progressbar" aria-valuemin="0" aria-valuemax="'+w.size+'" aria-valuenow="'+w.count+'"><i style="width:'+pct+'%"></i></div><small>'+state+'</small></div>'
  }).join('')
  const missRows=Object.entries(r.misses).map(([id,n])=>'<li><b>'+esc(worldName(id))+'</b> · '+c.reviewCount(n)+'</li>').join('')
  const teachRows=r.teach.slice(0,6).map(t=>'<li><b>'+esc(t.title)+'</b> <small>'+esc(date(t.date))+'</small></li>').join('')
  const talked=r.list.filter(w=>w.last).slice(0,3).map(w=>'<li>'+esc(c.talkLine(w.last))+'</li>').join('')
  dialog=document.createElement('dialog');dialog.className='ui-gate reportCard';dialog.dir=en()?'ltr':'rtl';dialog.lang=en()?'en':'ar'
  dialog.setAttribute('aria-label',c.title)
  dialog.innerHTML='<div class="ui-card ui-pop">'+
   '<button type="button" class="reportX" aria-label="'+c.closeX+'">✕</button><div class="reportHead"><div class="ui-title">'+c.title+(r.name?' · '+esc(r.name):'')+'</div>'+
   '<div class="reportStats"><span>'+uiSymbol('star')+' '+digits(r.stars)+' '+c.stars+'</span><span>'+uiSymbol('time')+' '+digits(r.minutes)+' '+c.minutes+'</span><span>'+uiSymbol('sun')+' '+digits(r.days)+' '+(en()?'mission days':'أيام نشاط')+'</span></div></div>'+
   '<h3>'+c.progress+'</h3>'+rows+
   '<h3>'+c.review+'</h3>'+(missRows?'<ul>'+missRows+'</ul>':'<p>'+c.reviewNone+'</p>')+
   '<h3>'+c.taught+'</h3>'+(teachRows?'<ul>'+teachRows+'</ul>':'<p>'+c.taughtNone+'</p>')+
   '<h3>'+c.talk+'</h3>'+(talked?'<ul class="reportTalk">'+talked+'</ul>':'<p>'+c.talkStart+'</p>')+
   '<small class="reportPrivacy">'+c.privacy+'</small>'+
   '<button class="ui-btn ui-primary reportShare">'+c.share+'</button><button class="ui-btn ui-secondary reportClose">'+c.close+'</button></div>'
  const close=()=>{dialog?.close();dialog?.remove();dialog=null}
  dialog.querySelector('.reportClose').onclick=close
  dialog.querySelector('.reportX').onclick=close
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  const share=dialog.querySelector('.reportShare')
  share.onclick=async()=>{
   const text=asText(r)
   try{if(navigator.share){await navigator.share({title:c.shareTitle,text});return}}catch(e){if(e?.name==='AbortError')return}
   try{await navigator.clipboard.writeText(text);share.textContent=c.copied}catch{}
  }
  document.body.append(dialog);dialog.showModal()
 }
 // The parents panel is the hub dashboard that has the reset button; add the report at its top.
 function inject(){
  if(!pop.open||!document.getElementById('hubReset')||document.getElementById('hubReport'))return
  const b=document.createElement('button');b.id='hubReport';b.type='button';b.className='ui-btn ui-primary'
  b.innerHTML=uiSymbol('report')+' '+C().open;b.onclick=open
  const score=pop.querySelector('.hubScore');score?score.after(b):document.getElementById('hubHelp')?.before(b)
 }
 new MutationObserver(inject).observe(pop,{childList:true,subtree:true})
 return {open,data:gather}
})()
