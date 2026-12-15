// «مهمة اليوم» (Claude): one small real-life task a day, about three minutes, never a punishment.
// A quiet chip on the home screen opens it; "عملتها!" gives the day's sun and Hudhud cheers.
// Missing a day loses nothing: we count good days, not streaks. Saved on this device in fitra.daily.
// Needs game.js (speak, chime) and ui.css (.daily styles). Load after hub.js.
window.dailyMission=(()=>{
 const key='fitra.daily'
 // REVIEW: the du'a and manners lines below are short, well-known adhkar and adab for children.
 // بسم الله عند الأكل: «يا غلام، سمِّ الله، وكُلْ بيمينك» (البخاري 5376، مسلم 2022).
 // الحمد لله بعد الأكل: «إن الله ليرضى عن العبد أن يأكل الأكلة فيحمده عليها» (مسلم 2734).
 // إفشاء السلام: «أفشوا السلام بينكم» (مسلم 54). الكلمة الطيبة صدقة (البخاري 2989، مسلم 1009).
 // دعاء النوم: «باسمك اللهم أموت وأحيا» (البخاري 6324).
 const tasks=[
  {icon:uiSymbol('plate'),ar:['قل «بسم الله» قبل الأكل','وكُل بيدك اليمين. هدهد هيفرح!'],en:['Say “Bismillah” before eating','And eat with your right hand. Hudhud will be happy!']},
  {icon:uiSymbol('wave'),ar:['سلّم على ٣ من أهلك','قل «السلام عليكم» بابتسامة.'],en:['Greet 3 people in your family','Say “Assalamu alaikum” with a smile.']},
  {icon:uiSymbol('chat'),ar:['قل كلمة طيبة لحد','«شكرًا»، «بحبك»، أو «ربنا يخليك». الكلمة الطيبة صدقة.'],en:['Say a kind word to someone','“Thank you”, “I love you”. A kind word is charity.']},
  {icon:uiSymbol('hands'),ar:['قل «الحمد لله» بعد الأكل','واشكر اللي عمل الأكل.'],en:['Say “Alhamdulillah” after eating','And thank whoever made the food.']},
  {icon:uiSymbol('bear'),ar:['رتّب لعبك بنفسك','من غير ما حد يقولك. ٣ دقايق بس!'],en:['Tidy your toys by yourself','Without being asked. Just 3 minutes!']},
  {icon:uiSymbol('moon'),ar:['قبل النوم قل «باسمك اللهم أموت وأحيا»','واطلب من ماما أو بابا يقولوها معاك.'],en:['Before sleep say “Bismika Allahumma amutu wa ahya”','Ask Mum or Dad to say it with you.']},
  {icon:uiSymbol('cup'),ar:['ساعد حد في البيت','شيل طبق، أو هات كوباية مية لحد.'],en:['Help someone at home','Carry a plate, or bring someone a glass of water.']}
 ]
 const en=()=>document.documentElement.lang==='en'
 const digits=n=>en()?String(n):String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])
 const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 function load(){try{return JSON.parse(childProfiles.storage.getItem(key))||{days:[]}}catch{return {days:[]}}}
 function save(s){try{childProfiles.storage.setItem(key,JSON.stringify(s))}catch{}}
 // The same task all day, a new one tomorrow.
 const task=()=>{const d=today().split('-').map(Number);return tasks[(d[0]*372+d[1]*31+d[2])%tasks.length]}
 const doneToday=()=>load().days.includes(today())
 const copy=()=>en()?{chip:'Today’s mission',done:'I did it!',later:'Later',sun:'Today’s sun!',count:n=>'Good days: '+n,cheer:'Well done! You did today’s mission.',again:'See you tomorrow with a new mission!'}
  :{chip:'مهمة اليوم',done:'عملتها!',later:'بعدين',sun:'شمس اليوم!',count:n=>'أيام حلوة: '+digits(n),cheer:'أحسنت! عملت مهمة النهارده.',again:'بكرة فيه مهمة جديدة!'}
 let dialog=null
 function open(){
  dialog?.remove()
  const c=copy(),t=task(),[title,line]=t[en()?'en':'ar'],done=doneToday(),n=load().days.length
  dialog=document.createElement('dialog');dialog.className='ui-gate dailyCard';dialog.dir=en()?'ltr':'rtl';dialog.lang=en()?'en':'ar'
  dialog.setAttribute('aria-label',c.chip)
  dialog.innerHTML='<div class="ui-card ui-pop"><div class="dailyIcon" aria-hidden="true">'+t.icon+'</div><div class="ui-small dailyLabel"></div>'+
   '<div class="ui-title"></div><p class="dailyLine"></p>'+
   (done?'<div class="dailySun">'+uiSymbol('sun')+' '+c.sun+'</div><small class="dailyCount"></small><button class="ui-btn ui-primary dailyClose">'+c.again+'</button>'
   :'<button class="ui-btn ui-primary dailyDone">'+c.done+'</button><button class="ui-btn ui-secondary dailyClose">'+c.later+'</button>')+'</div>'
  dialog.querySelector('.dailyLabel').textContent=c.chip
  dialog.querySelector('.ui-title').textContent=title
  dialog.querySelector('.dailyLine').textContent=ageBand()==='4-6'?'':line
  if(done)dialog.querySelector('.dailyCount').textContent=c.count(n)
  const close=()=>{dialog?.close();dialog?.remove();dialog=null;refresh()}
  dialog.querySelector('.dailyClose').onclick=close
  dialog.addEventListener('cancel',e=>{e.preventDefault();close()})
  const yes=dialog.querySelector('.dailyDone')
  if(yes)yes.onclick=()=>{
   const s=load();if(!s.days.includes(today()))s.days.push(today());save(s)
   try{chime([523,659,784,1046])}catch{}
   try{hudhudLine(c.cheer,819)}catch{}
   open()
  }
  document.body.append(dialog);dialog.showModal()
 }
 function refresh(){
  const home=document.getElementById('hub');if(!home)return
  let chip=document.getElementById('dailyChip')
  if(!chip){
   chip=document.createElement('button');chip.id='dailyChip';chip.type='button';chip.onclick=open
   const anchor=document.getElementById('hubLast');if(!anchor)return
   anchor.after(chip)
  }
  const c=copy(),done=doneToday()
  chip.classList.toggle('done',done)
  chip.innerHTML=(done?uiSymbol('sun')+' ':task().icon+' ')+c.chip+(done?' ✓':'')
 }
 refresh()
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const homePage=document.getElementById('home')
 if(homePage)new MutationObserver(()=>{if(!homePage.hidden)refresh()}).observe(homePage,{attributes:true,attributeFilter:['hidden']})
 return {open,refresh,days:()=>load().days.length}
})()
