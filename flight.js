// Flight uses its own per-child save. Educational progress is read-only here.
window.hudhudFlight=(()=>{
 const key='fitra.flight.1',pick=(ar,en)=>english?en:ar,num=n=>english?String(n):digits(n)
 const today=()=>{const d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
 const title=()=>pick('طيران هُدهُد','Hudhud Flight')
 let state={limit:3,day:'',used:0,voice:true,fx:true,flights:0,best:0,stars:0,feathers:0,album:[],run:null}
 try{Object.assign(state,JSON.parse(childProfiles.storage.getItem(key)))}catch{}
 const save=()=>{try{childProfiles.storage.setItem(key,JSON.stringify(state));return true}catch{return false}}
 const unlocked=()=>Object.values(playableWorlds).some(g=>g.summary().completed>0)
 const remaining=()=>Math.max(0,state.limit-(today()===state.day?state.used:0))
 const allowed=()=>state.limit>0&&unlocked()&&(state.run||remaining()>0)
 const places=()=>pick(['مكة','البساتين','المدينة','البحر','القدس','الجبال'],['Makkah','Orchards','Madinah','Sea','Jerusalem','Mountains'])
 const icon=(kind,color='#ffbe28')=>'<svg aria-hidden="true" viewBox="0 0 40 40" fill="'+color+'" stroke="#73471b" stroke-width="1.6" stroke-linejoin="round">'+({
  star:'<path d="M20 2 26 13 38 16 29 25 30 37 20 31 9 37 11 25 2 16 14 13Z"/><path d="M11 18 17 16 20 10" stroke="white" stroke-width="3" fill="none"/>',
  feather:'<path stroke="#075769" d="M7 31Q5 0 34 3Q37 12 31 17L25 18 30 20Q23 32 7 31" /><path d="M4 37 26 10" stroke="#075769" stroke-width="3"/>',
  card:'<rect x="6" y="3" width="28" height="34" rx="5" stroke="#126454"/><path d="M10 27Q20 8 30 27V32H10Z" fill="#158574"/><circle cx="20" cy="11" r="4" fill="#fff"/>',
  pause:'<path stroke="#fff" stroke-width="6" stroke-linecap="round" d="M14 11V29M26 11V29"/>',
  arrow:'<path fill="none" stroke="#fff" stroke-linecap="round" stroke-width="4" d="M20 33V7M8 19 20 7 32 19"/>'
 })[kind]+'</svg>'
 const colors=['#ffbb38','#63dcc3','#fa8c86','#63cdfd','#c49dfb','#ffe574']
 let loading,opening=false
 function load(){
  if(window.flightSky)return Promise.resolve()
  return loading??=new Promise((ok,fail)=>{
   const script=document.createElement('script');script.src='flight-sky.js'
   script.onload=ok;script.onerror=()=>{loading=null;script.remove();fail()}
   document.head.append(script)
  })
 }
 function offer(){
  if(!allowed()||$('flyNow'))return
  const el=document.createElement('button')
  el.id='flyNow';el.type='button';el.className='ui-btn'
  el.innerHTML='<img src="guide.svg" alt=""><span>'+title()+'</span><b>'+ (state.run?pick('كمّل','Resume'):pick('العب','Play'))+'</b>'
  el.onclick=async()=>{
   if(!allowed()||opening)return
   opening=true;el.disabled=true;speak('')
   try{
    if(sound&&state.fx&&window.AudioContext){chime([])}
    await load()
    if(!pop.open||!el.isConnected||!allowed())return
    if(!state.run){
     if(state.day!==today()){state.used=0;state.day=today()}
     state.used++
     state.run={level:ageBands.indexOf(ageBand()),t:0,dist:0,x:.24,y:.48,stars:0,feathers:0,hits:0,tricks:0,usedTricks:0,card:false,taken:[],boost:0,guard:0,slow:0}
     if(!save()){state.run=null;state.used--;throw Error('storage')}
    }
    play()
   }catch(e){
    el.querySelector('b').textContent=pick('جرّب تاني','Retry')
    console.warn('Flight unavailable',e)
   }finally{el.disabled=false;opening=false}
  }
  const score=pop.querySelector('.j-score,.hubScore')
  score.after(el)
  load().catch(()=>{})
 }
 function passport(adult){
  const box=document.createElement('div');box.id='flightShelf'
  pop.querySelector('.hubScore').after(box)
  if(adult){
   box.innerHTML='<strong>'+title()+'</strong><label>'+pick('عدد الجولات في اليوم','Flights per day')+
    '<select id="flightLimit">'+[0,1,2,3,4,5,6].map(n=>'<option value="'+n+'">'+(n?num(n):pick('متوقف','Off'))+'</option>').join('')+'</select></label>'
   const limit=$('flightLimit');limit.value=state.limit
   limit.onchange=()=>{state.limit=Number(limit.value);save()}
   for(const [k,label] of [['voice',pick('صوت هُدهُد','Hudhud voice')],['fx',pick('المؤثرات','Effects')]]){
    const b=document.createElement('button');b.id='flight-'+k;b.type='button'
    const show=()=>{b.textContent=label+' · '+(state[k]?pick('شغّال','On'):pick('مغلق','Off'));b.setAttribute('aria-pressed',String(state[k]))}
    b.onclick=()=>{state[k]=!state[k];save();show()};show();box.append(b)
   }
  }else{
   offer()
   const msg=!unlocked()?pick('أكمل مرحلة عشان تطير مع هُدهُد','Finish a stage to fly with Hudhud'):
    !state.limit?pick('الطيران متوقف من إعدادات الأهل','Flights paused by a grown-up'):
    allowed()?'':pick('نطير تاني بكرة','Let’s fly again tomorrow')
   const best=ageBand()==='10+'?'<small>'+pick('أفضل جولة لي','My best flight')+' · '+num(state.best)+'</small>':''
   box.innerHTML=(msg?'<strong>'+title()+'</strong><small>'+msg+'</small>':'')+
    '<div class="flightCount">'+icon('star')+pick('نجوم الطيران','Flight stars')+' '+num(state.stars)+icon('feather','#5de6c3')+num(state.feathers)+'</div>'+best+
    '<div class="flightAlbum">'+state.album.map(id=>'<span>'+icon(id<6?'feather':'card',colors[id%6])+(id<6?pick('ريشة ','Feather · '):pick('بطاقة ','Card · '))+places()[id%6]+'</span>').join('')+'</div>'
  }
 }
 function play(){
  const d=document.createElement('dialog')
  d.id='flyDialog';d.dir=english?'ltr':'rtl';d.setAttribute('aria-label',title())
  const run=state.run,level=run.level,calm=calmJourney()
  const dirs=['Left','Up','Down','Right'],names=pick(['يسار','فوق','تحت','يمين'],dirs)
  const moveKeys={ArrowUp:1,ArrowLeft:0,ArrowRight:3,ArrowDown:2,KeyW:1,KeyA:0,KeyD:3,KeyS:2}
  const labels=pick(['لفّة','غوص','رفرفة'],['Spin','Dive','Wave'])
  d.innerHTML='<canvas id="flightView" aria-label="'+title()+'"></canvas><div class="flightHUD"><div>'+icon('star')+'<span>'+pick('نجوم الطيران','Flight stars')+'<b id="flyScore"></b></span></div><div>'+icon('feather','#61eed1')+'<b id="flyPlumes"></b></div><div id="flyCard">'+icon('card')+'</div><button id="flyPause" aria-label="'+pick('توقّف أو اخرج','Pause or leave')+'">'+icon('pause')+'</button></div>'+
   '<div id="flyHint">'+pick('حرّكني','Move me')+'</div><div id="flyPad" dir="ltr">'+dirs.map((v,i)=>'<button data-fly-dir="'+i+'" aria-label="'+names[i]+'">'+icon('arrow')+'</button>').join('')+'</div>'+
   '<button id="flyTrick" hidden></button><div id="flyPanel" hidden></div>'
  document.body.append(d);d.showModal()
  const view=$('flightView'),panel=$('flyPanel'),hint=$('flyHint'),trick=$('flyTrick')
  const ac=new AbortController(),on=(o,ev,fn)=>o.addEventListener(ev,fn,{signal:ac.signal})
  const engine=flightSky(view,run,calm,effect)
  let mode='play',frame=0,previous=0,lastSave=0,drag=null,hintUntil=5,goalShown=false,initialHint=run.t<5
  const held=new Set()
  const sounds={
   voice(n){
    if(!state.voice||!sound)return
    if(n===831&&!narrationAudio.paused)return
    hudhudLine(title(),n)
   },
   fx(k){
    if(!state.fx||!sound||!ctx)return
    const notes={wing:[360,190,.06,.018],star:[760,1170,.12,.045],gate:[480,1460,.28,.05],finish:[530,1060,.4,.05]}
    const [a,b,t,v]=notes[k],start=ctx.currentTime
    const o=ctx.createOscillator(),g=ctx.createGain()
    o.frequency.setValueAtTime(a,start);o.frequency.exponentialRampToValueAtTime(b,start+t)
    g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(v,start+.018);g.gain.exponentialRampToValueAtTime(.0001,start+t)
    o.connect(g).connect(ctx.destination);playEffects.add(o);o.onended=()=>playEffects.delete(o);o.start();o.stop(start+t)
   }
  }
  function hud(){
   $('flyScore').textContent=num(run.stars)
   $('flyPlumes').textContent=num(run.feathers)
   $('flyCard').classList.toggle('found',run.card)
   trick.hidden=!run.tricks
   trick.textContent=labels[run.usedTricks%3]+(run.tricks>1?' × '+num(run.tricks):'')
  }
  function tell(text,seconds=2){initialHint=false;hint.hidden=false;hint.textContent=text;hintUntil=run.t+seconds}
  function effect(k){
   if(k==='hit'){
    if(!calm&&navigator.userActivation?.hasBeenActive)navigator.vibrate?.(24)
    if(run.hits<3){sounds.voice(834);tell(pick('نكمّل سوا!','Keep flying!'),1.3)}
   }else if(k==='card'){sounds.voice(832);tell(pick('لقينا البطاقة!','Card found!'))}
   else if(k==='star'){
    if(run.stars===1||run.stars===15)sounds.voice(831)
    if(run.stars===15&&level===1)tell(pick('جمعت ١٥ نجمة طيران!','15 flight stars!'))
    sounds.fx(k)
   }else if(k==='gate'||k==='wing')sounds.fx(k)
   if(k!=='wing')hud()
  }
  function clear(){held.clear();drag=null;engine.stop()}
  function end(){
   mode='done';clear();state.run=null
   state.best=Math.max(state.best,run.stars);state.stars+=run.stars;state.feathers+=run.feathers
   const theme=state.flights++%6
   for(const i of [theme,...(run.card?[theme+6]:[])])if(!state.album.includes(i))state.album.push(i)
   const saved=save()
   sounds.voice(833);sounds.fx('finish')
   showPanel('<strong>'+pick('رحلة جميلة!','Lovely flight!')+'</strong><div class="flightCount">'+icon('star')+pick('نجوم الطيران','Flight stars')+' <b id="flyTotal">0</b>'+icon('feather','#66ebbc')+num(run.feathers)+'</div>'+
    '<div class="flightGift">'+icon('feather',colors[theme])+(run.card?icon('card',colors[theme]):'')+'</div><span>'+
    (saved?places()[theme]+' · '+pick('في جوازي','In my passport'):pick('تعذّر الحفظ على الجهاز','Could not save on this device'))+'</span>'+
    (level===2?'<small>'+pick('أفضل جولة لي','Personal best')+' · '+num(state.best)+'</small>':'')+
    '<button id="flyDone">'+pick('رجوع','Back')+'</button>')
   $('flyDone').onclick=close
   const start=performance.now()
   function count(now){
    const p=calm?1:Math.min(1,(now-start)/750)
    $('flyTotal').textContent=num(Math.round(p*run.stars))
    engine.celebrate(p)
    if(p<1)frame=requestAnimationFrame(count)
   }
   count(start)
  }
  function showPanel(html){
   d.classList.add('rest')
   panel.hidden=false;panel.innerHTML='<section>'+html+'</section>'
   panel.querySelector('button').focus()
  }
  function close(){
   cancelAnimationFrame(frame);ac.abort();speak('');d.close();d.remove()
   if($('flyNow'))$('flyNow').remove()
   if(pop.querySelector('.hubScore')){$('flightShelf')?.remove();passport(false)}
   else offer()
  }
  function pause(){
   if(mode!=='play')return
   mode='pause';cancelAnimationFrame(frame);clear();save();speak('')
   showPanel('<strong>'+title()+'</strong><button id="flyResume">'+pick('كمّل الطيران','Resume flight')+'</button><button id="flyLeave">'+pick('احفظ واخرج','Save and leave')+'</button>')
   $('flyResume').onclick=()=>{panel.hidden=true;d.classList.remove('rest');mode='play';previous=0;frame=requestAnimationFrame(tick)}
   $('flyLeave').onclick=close
  }
  function tick(now){
   if(mode!=='play')return
   const dt=previous?Math.max(0,(now-previous)/1000):0;previous=now
   engine.step(dt,held)
   if(run.t>=52||run.hits===3){end();return}
   if(run.t>=hintUntil)hint.hidden=true
   else if(initialHint&&run.t>.65)hint.hidden=false
   if(!goalShown&&level>0&&run.t>=5&&run.t<5.5){
    goalShown=true;tell(level===1?pick('اجمع ١٥ نجمة طيران','Collect 15 flight stars'):pick('دَوّر على البطاقة المخفية','Find the hidden card'),2.5)
   }
   if(run.t-lastSave>.8){save();lastSave=run.t}
   frame=requestAnimationFrame(tick)
  }
  function press(i){if(mode==='play'&&!held.has(i)){held.add(i);engine.nudge(i);sounds.fx('wing')}}
  for(const b of d.querySelectorAll('[data-fly-dir]')){
   const i=+b.dataset.flyDir
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(i)}
   b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>held.delete(i)
   b.onclick=e=>{if(!e.detail){press(i);held.delete(i)}}
  }
  view.onpointerdown=e=>{
   if(mode!=='play'||drag)return
   view.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,id:e.pointerId}
  }
  view.onpointermove=e=>{
   if(!drag||e.pointerId!==drag.id)return
   engine.drag(e.clientX-drag.x,e.clientY-drag.y)
   drag.x=e.clientX;drag.y=e.clientY
  }
  view.onlostpointercapture=view.onpointercancel=view.onpointerup=()=>{drag=null}
  trick.onclick=()=>{if(mode==='play'&&engine.trick()){sounds.fx('gate');hud()}}
  $('flyPause').onclick=pause
  d.oncancel=e=>{e.preventDefault();if(mode==='done')close();else pause()}
  on(d,'keydown',e=>{
   if(mode!=='play')return
   const i=moveKeys[e.code]
   if(i!==undefined){e.preventDefault();press(i)}
   else if(e.code==='Space'&&e.target===d){e.preventDefault();trick.click()}
  })
  on(window,'keyup',e=>held.delete(moveKeys[e.code]))
  on(window,'resize',()=>engine.resize())
  on(window,'blur',pause);on(document,'visibilitychange',()=>{if(document.hidden)pause()})
  on(window,'pagehide',pause)
  d.tabIndex=-1;d.focus()
  hud();hint.hidden=!initialHint||(level===0&&state.voice&&sound)
  sounds.voice(initialHint?830:831);frame=requestAnimationFrame(tick)
 }
 return {offer,passport}
})()
