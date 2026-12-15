'use strict'
function calmJourney(){return document.documentElement.classList.contains('a11yCalm')||matchMedia('(prefers-reduced-motion: reduce)').matches}
const journeyLines={
 ...Object.fromEntries(journeyText.story.map(([line],i)=>[journeyText.storyTitles[i][0]+'. '+line,'story'+i])),
 [journeyText.storyHint[0]]:'storyHint',
 [journeyText.roundsTitle[0]+'. '+journeyText.roundsQ[0]]:'roundsQ',
 [journeyText.roundsHint[0]]:'roundsHint'
}
function journeyClip(text){
 const id=journeyLines[text]
 return id?journeyAudio[english?'en':'ar'][id]:''
}
// A short burst of stars and confetti from a point on screen. Purely decorative.
function burst(x,y,count=18){
 if(calmJourney())return
 const layer=document.createElement('div')
 layer.className='j-burst';layer.setAttribute('aria-hidden','true')
 if(layer.showPopover){layer.popover='manual';document.body.append(layer);layer.showPopover()}
 else (pop.open?pop:document.body).append(layer)
 const colors=['#ffca37','#2fa36b','#f08aa6','#9b7fd1','#56c8c6','#ff8a3d']
 for(let k=0;k<count;k++){
  const bit=document.createElement('i'),a=Math.PI*2*k/count+Math.random()*.5,d=70+Math.random()*90
  bit.textContent=k%3?'':'★'
  bit.style.cssText='left:'+x+'px;top:'+y+'px;background:'+(k%3?colors[k%6]:'none')+';color:'+colors[k%6]
  layer.append(bit)
  bit.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+(Math.sin(a)*d-30)+'px)) rotate('+(Math.random()*540-270)+'deg) scale(1)',opacity:1,offset:.6},{transform:'translate(calc(-50% + '+Math.cos(a)*d*1.15+'px),calc(-50% + '+(Math.sin(a)*d+60)+'px)) scale(.8)',opacity:0}],{duration:900+Math.random()*300,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'})
 }
 setTimeout(()=>layer.remove(),1300)
}
function burstFrom(el,count){
 if(!el?.isConnected)return
 const r=el.getBoundingClientRect()
 burst(r.left+r.width/2,r.top+r.height/2,count)
}
// iPhone Safari only lets audio start inside the tap itself. Stages begin after the cloud
// transition, so wake the narrator's audio during the tap.
function unlockVoice(){
 if(!sound)return
 try{
  const a=narrationAudio
  if(a.paused){
   const src=new URL('voice/ar100.mp3',location.href).href
   a.src=src;a.muted=true
   a.play().then(()=>{if(a.src===src)a.pause()}).catch(()=>{}).finally(()=>{a.muted=false})
  }
 }catch{}
}
function createJourney(config){
 const {levels,id}=config,final=levels.length-1,storageKey='fitra.worlds.1'
 // A world may bring its own texts and recordings; shared labels fall back to journeyText.
 const T=(key,i)=>{
  const src=config.text?.[key]
  if(!src)return jt(key,i)
  return (i===undefined?src:src[i])[english?1:0]
 }
 const storyChallenge=id==='prophets'||id==='seerah'||id==='hijra'
 const clip=key=>{
  const lang=english?'en':'ar',group=key.replace(/\d+$/,'')
  if(config.audio?.[lang]?.[key])return config.audio[lang][key]
  if(storyChallenge&&globalThis.storyChallengeAudio?.[lang]?.[key])return storyChallengeAudio[lang][key]
  if(config.audio)return config.audio[lang]?.[key]||''
  return config.text?.[group]?'':journeyAudio[lang][key]
 }
 const num=n=>english?String(n):digits(n)
 let data={worlds:{}}
 try{const raw=JSON.parse(childProfiles.storage.getItem(storageKey));if(raw?.worlds?.constructor===Object)data=raw}catch{}
 const progress=data.worlds[id]??={stars:{}}
 if(progress.stars?.constructor!==Object)progress.stars={}
 const flags=i=>(Number(progress.stars[levels[i].id])||0)&7
 const count=i=>[1,2,4].filter(bit=>flags(i)&bit).length
 const done=i=>!!(flags(i)&1)
 function summary(){
  const stages=levels.map((_,i)=>({done:done(i),stars:count(i),flags:flags(i)}))
  return {stages,completed:stages.filter(s=>s.done).length,stars:stages.reduce((a,s)=>a+s.stars,0),max:3*levels.length}
 }
 const total=()=>summary().stars
 const unlocked=i=>Number.isInteger(i)&&i>=0&&i<=final&&!levels[i].soon&&(i<=(progress.legacyReached||0)||levels.slice(0,i).every((_,j)=>done(j)||j<(progress.legacyReached||0)))
 const current=()=>{const i=levels.findIndex((_,j)=>j>=(progress.legacyReached||0)&&!done(j));return i<0?final:i}
 function persist(){
  // Each world has its own player. Keep the other player's latest saved stars.
  try{
   let saved
   try{saved=JSON.parse(childProfiles.storage.getItem(storageKey))}catch{}
   if(saved?.worlds?.constructor===Object){
    data.worlds={...saved.worlds,[id]:progress}
   }
   childProfiles.storage.setItem(storageKey,JSON.stringify(data))
  }catch{}
 }
 function award(i,perfect=false,noor=false){
  if(!unlocked(i))return false
  progress.stars[levels[i].id]=flags(i)|1|(perfect?2:0)|(noor?4:0)
  persist();return true
 }
 const glyphs={
  robe:'M7 4l5 4 5-4 5 4-3 4-2-2v11H7V10l-2 2-3-4zM7 15l10-9M7 19l10-9',
  gate:'M3 21V7h18v14M2 21h20M4 7V3m16 4V3M8 21v-6q0-3 4-5 4 2 4 5v6',
  stone:'M12 2C3 6 2 15 8 20q4 4 8 0C22 15 21 6 12 2ZM12 7q-6 6-2 10 2 2 4 0 4-4-2-10Z',
  kaaba:'M2 6l10-4 10 4v13l-10 3-10-3zM2 6l10 4 10-4M2 10l10 4 10-4M12 10v12m3-1v-5l4-1v5',
  hills:'M1 20 8 6l7 14ZM12 14l4-9 7 15h-8M6 10l2 2 2-2',
  drop:'M12 2C10 6 4 11 5 16a7.2 7.2 0 0 0 14 0c1-5-5-10-7-14ZM8 15q0 3 3 3',
  feet:paths.feet,trim:'M8 10l12 11M8 16 20 3M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
  calendar:'M3 5h18v16H3zM7 3v5M17 3v5M3 11h18M8 16l3 2 5-5',tick:'M4 12l5 6L20 6'
 }
 Object.assign(glyphs,config.glyphs)
 const glyph=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[k]+'"/></svg>'
 const stars=i=>'<span class="medals" dir="ltr">'+[1,2,4].map(bit=>'<b class="'+(flags(i)&bit?'won':'')+'">★</b>').join('')+'</span>'
 const btn=(key,content,cls='')=>'<button id="j-'+key+'" class="'+cls+'">'+content+'</button>'
 const on=(id,fn)=>$('j-'+id).onclick=fn
 const bird=()=>originalBird
 const view=(mode,title,html)=>{
  modal(title,html,'journey '+mode)
  pop.dataset.world=id
  // Every journey panel offers the same one-tap way back to the main menu.
  let top=$('j-top')
  if(!top){
   top=document.createElement('button');top.id='j-top';top.innerHTML=icon('home')
   top.onclick=()=>{chime();home()}
   $('close').before(top)
  }
  top.setAttribute('aria-label',T('home'));top.title=T('home')
  pop.scrollTop=0
 }
 let panelVoice=-1
 function say(key){
  const [,group,n]=key.match(/^(.*?)(\d*)$/)
  // Story worlds keep Hudhud's Umrah lines (map cue, flight) silent; their narrator speaks instead.
  if(config.quiet?.includes(group))return
  const line=T(group,n===''?undefined:Number(n))
  speak(line,false,clip(key));panelVoice=voiceId
 }
 const landscape=`<svg class="j-land" viewBox="0 0 660 1100" preserveAspectRatio="none" aria-hidden="true">
 <defs>
  <linearGradient id="j-sky" x2="0" y2="1"><stop stop-color="#7ad6e4"/><stop offset=".22" stop-color="#fff2ce"/><stop offset="1" stop-color="#ffdf99"/></linearGradient>
  <g id="j-palm"><path d="M-4 0Q-4-32 6-64Q4-30 5 0" fill="#986638"/><path d="M5-58Q-27-73-38-41Q-16-54 1-54Q-28-51-23-25Q-5-44 6-54Q30-51 36-28Q40-52 10-58Q31-65 46-48Q36-79 6-62Q-1-88-21-79Q-7-74 5-58" fill="#168363"/><path d="M5-58Q4-89 28-86Q16-78 5-58M4-56Q-4-51 6-30Q13-52 4-56" fill="#54ad63"/></g>
  <g id="j-rock"><path fill="#d69e65" d="M0 0l15-22 17-4L48-6 42 1Z"/><path fill="#ffdead" d="M0 0l15-22 17-4L21-8Z"/></g>
  <pattern id="j-sand" width="78" height="75" patternUnits="userSpaceOnUse"><path d="M10 8q6-4 12 0m33 40 6-1" stroke="#cc904e" fill="none" stroke-width="2" opacity=".22" stroke-linecap="round"/></pattern>
 </defs>
 <rect width="660" height="1100" fill="url(#j-sky)"/><circle cx="535" cy="106" r="52" fill="#fff7ce"/>
 <path fill="#fff" opacity=".75" d="M11 70q15-15 35-15a28 29 0 0 1 51-8q40-10 51 23M450 55q23-15 43-10 28-47 55-4 26-5 41 14"/>
 <path fill="#d39b6e" d="M0 215V103l54 57 52-42 58 61 80-30 201 42 122-72 56 39 37-35v137"/>
 <path fill="#ffe5b0" d="M0 167q230 94 660 0v933H0Z"/><rect y="211" width="660" height="889" fill="url(#j-sand)"/>
 <path fill="#efb974" opacity=".68" d="M0 230Q170 260 0 455M660 345Q435 416 660 600M0 630Q200 690 0 810M660 740Q470 860 660 999M0 914Q150 1120 660 1010v90H0Z"/>
 <path fill="#8ecf8b" d="M0 477Q160 534 0 589M660 641Q468 698 660 761M0 858Q175 920 0 971M660 1014Q530 1060 365 1100h295Z"/>
 <g fill="#56c8c6" stroke="#b9efda" stroke-width="6"><path d="M0 509q94 24 0 54M660 665q-115 39 0 66M0 889q96 27 0 58"/></g>
 <use href="#j-palm" x="69" y="256"/><use href="#j-palm" x="605" y="390"/><use href="#j-palm" x="62" y="518"/><use href="#j-palm" x="605" y="686"/><use href="#j-palm" x="56" y="892"/><use href="#j-palm" x="586" y="1074"/>
 <use href="#j-rock" x="56" y="390"/><use href="#j-rock" x="550" y="279"/><use href="#j-rock" x="58" y="564"/><use href="#j-rock" x="570" y="755"/><use href="#j-rock" x="60" y="780"/><use href="#j-rock" x="55" y="1043"/>
 </svg>`
 function showMap(from,destination){
  if(!worldEnabled(id))return
  if(praiseNext){finishPraise();if(run.pending)return}
  const travelling=Number.isInteger(destination)&&destination===from+1&&done(from)&&unlocked(destination)
  const here=travelling?destination:current(),xs=levels.map((_,i)=>[50,65,50,35][i%4])
  const height=308+final*99,y=i=>i===final?191:height-100-i*99
  const path=xs.map((x,i)=>i?'C'+xs[i-1]+' '+(y(i)+49)+' '+x+' '+(y(i)+49)+' '+x+' '+y(i):'M'+x+' '+y(i)).join(' ')
  const nodes=levels.map((l,i)=>{
   const status=!unlocked(i)?'locked':done(i)?'again':'ready'
   return '<button data-level="'+i+'" class="j-node '+status+(i===final?' j-full':'')+'" style="left:'+xs[i]+'%;top:'+y(i)+'px" '+(status==='locked'?'disabled':'')+' aria-label="'+T('levels',i)+' · '+T(status)+' · '+progressText(count(i),3)+'">'+
    '<span class="j-coin">'+glyph(status==='locked'?'lock':l.icon)+'<small>'+num(i+1)+'</small></span>'+
    '<span class="j-name">'+T('levels',i)+(l.soon?' · '+T('soon'):'')+'</span>'+(done(i)?stars(i):'')+'</button>'
  }).join('')
  const nav=travelling?'<strong role="status">'+T('nextStage')+' · '+T('levels',here)+'</strong>'+btn('browse',icon('map')+T('map')):
   btn('help',icon('book'))+btn('resume',active?T('resume'):T('back'),'aqua')
  const tally=summary()
  view('j-map',T('world'),`<div class="j-stats"><span class="worldTally"><small>${L(progressLabels[id])}</small><b dir="ltr">${num(tally.stars)}/${num(tally.max)} ★</b></span>${btn('passport',icon('book')+T('passport'))}</div>
   <div class="j-scroll"><div class="j-atlas" style="height:${height}px">${landscape}
   <svg class="j-road" viewBox="0 0 100 ${height}" preserveAspectRatio="none"><path d="${path}"/><path d="${path}"/></svg>
   <div class="j-gate">${glyph('gate')}<strong>${T('nextWorld')}</strong><span>${done(final)?'✓':uiSymbol('lock')} ${T('soon')}</span></div>
   ${nodes}<button id="j-bird" aria-label="${T('fly')}" style="left:${xs[here]}%;top:${y(here)}px"><img src="${bird()}" alt=""></button></div></div>
   <div class="j-nav">${nav}</div>`)
  if(id==='umrah'&&!travelling){
   const album=document.createElement('button')
   album.id='j-photos';album.type='button'
   album.textContent=english?'Real photos':'صور حقيقية'
   album.onclick=placeCards.umrahAlbum
   $('j-resume').before(album)
  }
  const sc=pop.querySelector('.j-scroll'),guide=$('j-bird')
  guide.classList.toggle('j-left-side',xs[here]>50||xs[here]===50&&xs[here+1]>50)
  sc.scrollTop=y(here)-sc.clientHeight*.58
  if(travelling){
   const stop=$('j-browse')
   stop.onclick=()=>showMap()
   // Fly around the labels in the wider margin, including stars on replayed stages.
   const side=xs[from]+xs[here]>100?-1:1
   guide.style.translate='-50% -50%'
   sc.inert=true
   $('j-passport').disabled=true
   const node=sc.querySelector('[data-level="'+here+'"]')
   node.classList.add('j-arrival')
   const still=calmJourney()
   const duration=still?0:1200
   const start=performance.now()
   // Follow just this leg of the path. Replays may be far behind the first unfinished stage.
   function fly(now){
    if(!pop.open||!guide.isConnected||pop.dataset.world!==id)return
    const elapsed=Math.max(0,now-start)
    const t=still?1:Math.min(1,elapsed/duration),u=t*t*(3-2*t)
    const lift=Math.sin(t*Math.PI)
    const y0=y(from),y1=y(here)
    const cy=y0+(y1-y0)*(t*.55+u*.45)
    sc.scrollTop=cy-sc.clientHeight*.52
    guide.style.top=(cy-lift*13)+'px'
    const width=guide.parentElement.clientWidth,pad=guide.offsetWidth*.6
    const center=(xs[from]+(xs[here]-xs[from])*u)*width/100
    const margin=(side<0?132:98)+lift*20-(done(here)?0:26*u)
    guide.style.left=clamp(center+side*margin,pad,width-pad)+'px'
    guide.style.transform='rotate('+(xs[here]>xs[from]?1:-1)*lift*13+'deg) scale('+(1+lift*.13)+')'
    if(t===1&&!node.classList.contains('j-landed')){
     node.classList.add('j-landed')
     if(!still){chime([659,784]);burstFrom(node,12)}
    }
    if(elapsed<duration+(still?550:370)||document.hidden){requestAnimationFrame(fly);return}
    stop.disabled=true
    launch(here,true)
   }
   requestAnimationFrame(fly)
   return
  }
  const fresh=Number.isInteger(from)&&from!==here&&done(from)&&!done(here)&&unlocked(here)
  if(fresh){
   const node=pop.querySelector('[data-level="'+here+'"]')
   node.classList.add('j-new')
   setTimeout(()=>{if(pop.open&&node.isConnected){chime([659,784,1047]);burstFrom(node,16)}},820)
  }
  if(Number.isInteger(from)&&from!==here&&!calmJourney()){
   guide.animate([{transform:'translate('+((xs[from]-xs[here])*guide.parentElement.clientWidth/100)+'px,'+(y(from)-y(here))+'px) rotate(-14deg)'},{transform:'translateY(-12px) rotate(7deg)'},{transform:'none'}],{duration:850,easing:'ease-out'})
  }
  $('j-help').setAttribute('aria-label',T('help'))
  on('resume',()=>active&&run.pending&&stage!=='done'?results():pop.close());on('help',about)
  on('bird',()=>{say('fly');if(!calmJourney())guide.animate([{transform:'translateY(-12px)'},{transform:'none'}],400)})
  on('passport',passport)
  for(const node of pop.querySelectorAll('[data-level]'))node.onclick=()=>launch(Number(node.dataset.level))
  say('mapCue')
 }
 let run={i:0}
 const indexOf=s=>Math.max(0,levels.findIndex(l=>l.steps.includes(s)))
 // The old checkpoint remains usable by earlier builds. Map progress is additive.
 function migrate(d){
  // The pre-world checkpoint records the furthest step, not answers. Apply the same
  // completion-only credit to Hajar as the other prior stops, including old imports.
  const hajarIndex=levels.findIndex(l=>l.id==='hajar')
  if(progress.migrated&&hajarIndex>=0&&Number.isInteger(progress.legacyReached)&&
     progress.legacyReached>hajarIndex&&progress.legacyReached<=final&&!done(hajarIndex)){
   progress.stars.hajar=flags(hajarIndex)|1
   persist()
  }
  if(!d||d.run||progress.migrated)return
  const reached=d.stage==='done'?final:indexOf(d.stage)
  try{
   const old=childProfiles.storage.getItem(key)
   if(old&&!childProfiles.storage.getItem(key+'.before-worlds'))childProfiles.storage.setItem(key+'.before-worlds',old)
  }catch{}
  for(let i=0;i<reached;i++){
   progress.stars[levels[i].id]=flags(i)|1
  }
  progress.legacyReached=reached
  progress.migrated=true;persist()
 }
 function checkpoint(d){
  const i=d.stage==='done'?final-1:indexOf(d.stage)
  const r=d.run
  if(!r||(r.i!==i&&r.i!==final))return {i}
  const out={i:r.i,missed:!!r.missed,pending:!!r.pending&&done(r.i)}
  const q=r.quiz
  const band=ageBands.includes(q?.band)?q.band:'7-9'
  const items=quizItems(r.i,band)
  // Keep the original short set after switching language mid-quiz.
  if(band==='4-6'&&Array.isArray(q?.items)&&q.items.length===3&&new Set(q.items).size===3&&q.items.every(n=>config.quizzes[r.i].includes(n)))items.splice(0,3,...q.items)
  if(out.pending&&Number.isInteger(q?.at)&&q.at>=0&&q.at<=items.length&&Array.isArray(q.wrong)&&q.wrong.every(n=>items.includes(n)||band==='10+'&&config.quizzes.slice(0,r.i+1).some(row=>row.includes(n))))out.quiz={at:q.at,wrong:q.wrong,band,items}
  return out
 }
 function begin(d,selection,fresh){
  if(fresh){delete progress.parked;persist()}
  if(d)d.run=checkpoint(d)
  if(selection===null){
   if(d&&d.stage==='done'&&!d.run.pending)d=null
   if(progress.parked&&(!d||d.run.pending&&d.run.i<progress.parked.run.i)){
    d=progress.parked;delete progress.parked;persist()
   }
   run=d?d.run:{i:0}
   return d
  }
  if(!unlocked(selection))return d
  if(d&&d.run.i===selection&&!d.run.pending&&d.stage!=='done'){
   run=d.run;return d
  }
  if(d&&!d.run.pending&&d.stage!=='done'&&d.run.i>selection&&d.run.i>(progress.parked?.run?.i??-1)){
   progress.parked=d;persist()
  }
  if(progress.parked?.run?.i===selection){
   const restored=progress.parked
   delete progress.parked;persist()
   run=restored.run;return restored
  }
  run={i:selection}
  if(!d||d.stage==='choose'||d.stage==='family')return null
  return {...d,stage:levels[selection===final?0:selection].steps[0],lap:0,f:0}
 }
 // Clouds sweep across with Hudhud; the screen changes while it is covered.
 function transition(done){
  if(calmJourney()){done();return}
  const veil=document.createElement('div')
  veil.className='j-veil';veil.setAttribute('aria-hidden','true')
  veil.innerHTML='<i></i><i></i><i></i><i></i><i></i><img src="'+bird()+'" alt="">'
  // A popover sits above the open dialog in the top layer.
  if(veil.showPopover){veil.popover='manual';document.body.append(veil);veil.showPopover()}
  else (pop.open?pop:document.body).append(veil)
  chime([392,523,659])
  setTimeout(done,560)
  setTimeout(()=>veil.remove(),1250)
 }
 // The same launch path handles a manual map tap and the one-tap guided trip.
 function playNext(i){
  if(!pop.open||pop.dataset.world!==id||!pop.classList.contains('j-summary')||!done(i)||!hasNext(i))return
  showMap(i,i+1)
  unlockVoice()
 }
 const hasNext=i=>i<final&&unlocked(i+1)
 function launch(i,primed=false){
  if(!worldEnabled(id)||!unlocked(i))return
  const mapPanel=$('content').firstElementChild
  if(!pop.open||!mapPanel||mapPanel.dataset.launching)return
  mapPanel.dataset.launching='1'
  speak('');if(!primed)unlockVoice()
  if(active&&!run.pending&&run.i===i&&stage!=='done'){pop.close();return}
  transition(()=>{
   if(!pop.open||!mapPanel.isConnected||pop.dataset.world!==id)return
   if(config.play){
    // close is dispatched later. It must not exit a newly selected story.
    run={i,pending:false}
    pop.close();config.play(i);return
   }
   if(active)save()
   pop.close();start(false,i)
  })
 }
 function completedStage(i,perfect){
  if(!award(i,perfect))return
  window.dispatchEvent(new CustomEvent('fitra:stage-complete',{detail:{world:id,level:levels[i].id,index:i}}))
 }
 function advance(next){
  if(next==='choose'||next==='family'){go(next);return}
  const here=indexOf(stage)
  if(next!=='done'&&indexOf(next)===here){go(next);return}
  if(run.i===final&&next!=='done'){go(next);return}
  if(run.i!==final)run.i=here
  completedStage(run.i,!run.missed)
  // Keep the two parts of starting Tawaf continuous. The album retains each optional quiz.
  if(id==='umrah'&&((stage==='arrival'&&next==='stone')||(stage==='direction'&&next==='tawaf'))){
   run={i:indexOf(next)};go(next);return
  }
  run.pending=true
  if(next==='done'){go('done');return}
  if(stage==='sai'){lap=6;f=.999;clearInputs()}
  save();results()
 }
 function illustrated(i,back){
  if(!done(i))return
  view('j-detail j-card j-print',T('album'),stagePrint(levels[i].id)+fact(i)+btn('back',T('back'),'aqua'))
  on('back',back)
  on('read',()=>say('facts'+i))
  say('facts'+i)
 }
 function fact(i){
  const source=config.refs?.[i]
  return '<div class="j-fact"><div class="j-seal">'+glyph(levels[i].icon)+'</div><h3>'+T('levels',i)+'</h3><p>'+juniorCopy.fact(id,levels[i].id,i,T('facts',i))+'</p>'+(source?'<small class="s-ref">'+source[english?1:0]+'</small>':'')+btn('read',icon('sound')+T('readCard'))+'</div>'
 }
 // Only story challenges return straight to the map. Umrah keeps the review screen.
 function storyMap(i){
  const card=$('content').firstElementChild
  if(!pop.open||!card||card.dataset.leaving)return
  card.dataset.leaving='1'
  for(const b of $('content').querySelectorAll('button'))b.disabled=true
  speak('')
  transition(()=>{if(pop.open&&card.isConnected&&pop.dataset.world===id)showMap(i)})
 }
 function storyResults(i,scores){
  view('j-detail j-summary j-invite',T('levels',i),
   '<div class="j-score">'+scores+'</div>'+
   btn('quiz','<img src="'+friendImages.noor+'" alt=""><span>'+T('storyPlay')+'</span>'+icon('play'),'j-play')+
   (hasNext(i)?btn('stage',T('nextStage')+icon('play'),'aqua j-stage'):'')+
   btn('next',icon('map')+T('storyMap'))+fact(i))
  on('quiz',()=>{run.quiz=newQuiz();challenge()})
  if(hasNext(i))on('stage',()=>playNext(i))
  on('next',()=>storyMap(i))
  on('read',()=>say('facts'+i))
  say('storyInvite')
  window.hudhudFlight?.offer()
  const target=$('j-quiz')
  setTimeout(()=>burstFrom(target,14),340)
 }
 function results(){
  const i=run.i
  const portrait=i===final?friendImages.present:bird()
  const missing=!(flags(i)&4)
  const teaser=hasNext(i)?L(hubCopy.upNext)+' · '+T('levels',i+1):L(hubCopy.finishedMap)
  const scores='<small class="j-teaser">'+teaser+'</small><small class="j-best">'+T('bestStars')+'</small>'+journeyText.starLabels.map((_,j)=>'<div class="'+(flags(i)&(1<<j)?'won':'')+'"><b>★</b>'+T('starLabels',j)+'</div>').join('')
  if(storyChallenge)return storyResults(i,scores)
  view('j-detail j-summary',T('levels',i),`<div class="j-congrats"><img src="${portrait}" alt="">${littleReader()?L(['أحسنت!','Well done!']):T(i===final?'victory':'reward')}</div>
   <div class="j-score">${scores}</div>${fact(i)}<div class="j-nextrow">
    ${missing?btn('quiz',T('challenge')):''}${hasNext(i)?btn('stage',T('nextStage')+icon('play'),'sunrise j-stage'):''}${btn('next',icon('map')+T('map'),hasNext(i)?'':'aqua')}</div>`)
  if(missing)on('quiz',()=>{run.quiz=newQuiz();save();challenge()})
  if(hasNext(i))on('stage',()=>playNext(i))
  // The child chooses the next circle on the map; nothing starts by itself.
  on('next',()=>{const next=$('j-next');speak('');transition(()=>{if(pop.open&&next.isConnected)showMap(i)})})
  on('read',()=>say('facts'+i))
  say(i===final?'victory':'reward')
  window.hudhudFlight?.offer()
  setTimeout(()=>burstFrom(pop.querySelector('.j-score .won:last-of-type')||pop.querySelector('.j-score'),24),420)
 }
 function newQuiz(){return {at:0,wrong:[],band:ageBand()}}
 function quizItems(i,band){
  const base=config.quizzes[i]
  if(band==='4-6'){
   // Keep a mix of true and false. Never introduce a later stage to a younger child.
   const short=[...base].sort((a,b)=>T('quiz',a).length-T('quiz',b).length)
   const mix=short.find(n=>!!config.corrections[n]!==!!config.corrections[short[0]])
   const selected=new Set([short[0],mix??short[1]])
   selected.add(short.find(n=>!selected.has(n)))
   return base.filter(n=>selected.has(n))
  }
  if(band!=='10+')return base
  const pool=[...new Set(config.quizzes.slice(0,i+1).reverse().flat())]
  return base.concat(pool.find(n=>!config.corrections[n]),pool.find(n=>config.corrections[n]))
 }
 function compareStatements(i,q,items){
  const n=items[q.at],truth=!config.corrections[n]
  const pool=[...new Set(config.quizzes.slice(0,i+1).reverse().flat())]
  const options=pool.filter(k=>!!config.corrections[k]===truth)
  const other=options[(i+q.at)%options.length]
  const prompt=L(truth?ageCopy.chooseTrue:ageCopy.chooseFalse)
  view('j-detail j-quiz j-compare',T('challenge'),'<div class="j-prompt"><img src="'+friendImages.noor+'" alt=""><span>'+prompt+'</span></div><small>'+progressText(q.at+1,items.length)+'</small><div id="pairs"></div><p id="pairHint" role="status"></p>'+btn('skip',T('skip')))
  const pair=$('pairs'),order=[n,other]
  if(Math.random()<.5)order.reverse()
  for(const k of order){
   const b=document.createElement('button');b.textContent=T('quiz',k)
   pair.append(b)
   b.onclick=()=>{
    if(!pair.isConnected||b.disabled)return
    if(k!==n){
     b.disabled=true;const mistaken=truth?k:n
     if(!q.wrong.includes(mistaken))q.wrong.push(mistaken)
     practiceCards.add(id,'quiz',mistaken)
     const correction=reviewQuiz(mistaken)
     $('pairHint').textContent=correction.hint
     speak(correction.hint,false,correction.explain);save();return
    }
    q.at++;save();challenge()
   }
  }
  on('skip',()=>{delete run.quiz;save();if(finishAlbumQuiz())return;if(storyChallenge)storyMap(i);else results()})
  hudhudLine(prompt,truth?815:816);panelVoice=voiceId
 }
 function challenge(){
  const i=run.i,q=run.quiz,items=q.items??=quizItems(i,q.band)
  if(q.at===items.length){
   // Corrections let the child finish, but only a clean challenge adds Noor’s star.
   if(!q.wrong.length)award(i,false,true)
   delete run.quiz;save();chime([523,659,784])
   if(storyChallenge){if(albumRun)finishAlbumQuiz();else storyMap(i);return}
   if(!q.wrong.length){if(!finishAlbumQuiz())results();return}
   if(q.band==='4-6'){
    let at=0
    const review=()=>{
     const n=q.wrong[at],yes=!config.corrections[n]
     view('j-detail j-review',T('check'),'<div class="j-correction"><p>'+T('quiz',n)+'</p><strong>'+T(yes?'yes':'no')+'</strong></div>'+
      btn('read',icon('sound')+T('listen'))+btn('done',at+1===q.wrong.length?T('end'):L(['التالي','Next']),'aqua'))
     const listen=()=>say(config.corrections[n]||'quiz'+n)
     on('read',listen);listen()
     on('done',()=>{if(++at<q.wrong.length)review();else if(!finishAlbumQuiz())results()})
    }
    review();return
   }
   const corrections=[...new Set(q.wrong)].map(n=>{
    const key=config.corrections[n]||'quiz'+n
    const [,group,num]=key.match(/^([a-z]+)(\d+)$/)
    return '<div class="j-correction"><small>'+T('quiz',n)+' · '+T(config.corrections[n]?'no':'yes')+'</small><p>'+T(group,+num)+'</p><button data-explain="'+key+'" aria-label="'+T('listen')+'">'+icon('sound')+'</button></div>'
   }).join('')
   view('j-detail j-review',T('check'),corrections+btn('done',T('end'),'aqua'))
   for(const b of pop.querySelectorAll('[data-explain]'))b.onclick=()=>say(b.dataset.explain)
   on('done',()=>{if(!finishAlbumQuiz())results()})
   return
  }
  if(q.at>=5)return compareStatements(i,q,items)
  const n=items[q.at]
  const statement=T('quiz',n)
  const question=q.band==='4-6'&&statement.startsWith('Sulayman began his letter')?'Sulayman began his letter with Bismillah.':statement
  view('j-detail j-quiz',T('challenge'),`<div class="j-prompt"><img src="${friendImages.noor}" alt=""><span>${q.band==='4-6'?L(ageCopy.short):T('noorIntro')}</span></div>
   <button id="j-swipe" aria-label="${T('listen')}"><small dir="auto">${progressText(q.at+1,items.length)}</small>${question}${icon('sound')}</button>
   <div class="j-options" dir="ltr">${btn('no','← '+T('no'))}${btn('yes',T('yes')+' →')}</div>${btn('skip',T('skip'))}`)
  const card=$('j-swipe')
  const correct=!Object.hasOwn(config.corrections,n)
  function explain(){
   const key=correct?'storyTrue':'storyFalse',factKey=config.corrections[n]
   const prompt=pop.querySelector('.j-prompt')
   prompt.classList.add('j-hint')
   prompt.setAttribute('role','status')
   prompt.querySelector('img').src=prophetsWorld.narrator
   prompt.querySelector('span').textContent=T(key)
   const right=$(correct?'j-yes':'j-no'),other=$(correct?'j-no':'j-yes')
   other.disabled=true
   right.classList.add('j-answer')
   right.insertAdjacentHTML('afterbegin',glyph('tick'))
   if(factKey&&q.band!=='4-6'){
    const why=document.createElement('strong')
    why.textContent=T('facts',Number(factKey.slice(5)))
    card.append(why)
    card.setAttribute('aria-label',[T('quiz',n),T(key),why.textContent,T('listen')].join(' · '))
   }
   function replay(){
    say(key)
    if(factKey)afterNarration(()=>{if(card.isConnected&&pop.open)say(factKey)})
   }
   on('swipe',replay)
   replay()
  }
  function submit(value){
   if(!card.isConnected||run.quiz!==q)return
   if(value!==correct){
    practiceCards.add(id,'quiz',n)
    if(storyChallenge){
     if(!q.wrong.includes(n)){q.wrong.push(n);save();explain()}
     return
    }
    q.wrong.push(n)
   }
   if(storyChallenge)chime([523,659])
   q.at++;save();challenge()
  }
  let startX
  card.onpointerdown=e=>{startX=e.clientX;card.setPointerCapture(e.pointerId)}
  card.onpointermove=e=>{if(startX!=null)card.style.transform='translateX('+clamp(e.clientX-startX,-56,56)+'px)'}
  card.onpointercancel=()=>{startX=null;card.style.transform=''}
  card.onpointerup=e=>{
   if(startX==null)return
   const dx=e.clientX-startX
   card.onpointercancel()
   if(Math.abs(dx)>36)submit(dx>0)
  }
  on('yes',()=>submit(true));on('no',()=>submit(false))
  on('skip',()=>{delete run.quiz;save();if(finishAlbumQuiz())return;if(storyChallenge)storyMap(i);else results()})
  on('swipe',()=>say('quiz'+n))
  if(storyChallenge){
   card.setAttribute('aria-label',T('quiz',n)+' · '+T('listen'))
   $('j-skip').textContent=T('storyMap')
  }
  // Only wait for an ended event if the intro uses the audio element.
  if(q.band!=='4-6'&&!q.at&&clip('noorIntro')){
   say('noorIntro')
   afterNarration(()=>{if(card.isConnected&&pop.open)say('quiz'+n)})
  }else say('quiz'+n)
 }
 function restorePanel(){if(run.quiz)challenge();else if(run.pending)results()}
 function miss(){if(!run.missed&&!run.pending){run.missed=true;save()}}
 let albumRun=null
 function snapshot(){return {...(albumRun||run)}}
 function finishAlbumQuiz(){if(!albumRun)return false;run=albumRun;albumRun=null;passport();return true}
 function passport(){
  if(!worldEnabled(id))return
  const tiles=levels.map((l,i)=>'<button data-card="'+i+'" '+(done(i)?'':'disabled')+'>'+glyph(done(i)?l.icon:'lock')+T('levels',i)+stars(i)+'</button>').join('')
  view('j-detail j-album',T('passport'),'<h3>'+T('album')+'</h3><div class="j-tiles">'+tiles+'</div><p>'+(littleReader()?L(['اختار مرحلة عشان تراجعها.','Pick a stage to review.']):T('rules'))+'</p>'+btn('back',T('back'),'aqua'))
  window.madinahTrip?.passport(pop.querySelector('.j-tiles'))
  for(const tile of pop.querySelectorAll('[data-card]'))tile.onclick=()=>{
   const i=Number(tile.dataset.card)
   if(!done(i))return
   const test=!(flags(i)&4)
   view('j-detail j-card',T('album'),fact(i)+(test?btn('quiz',T('challenge'),'sunrise'):'')+btn('back',T('back'),'aqua'))
   if(test)on('quiz',()=>{albumRun=run;run={i,quiz:newQuiz()};challenge()})
   on('back',passport);on('read',()=>say('facts'+i));say('facts'+i)
  }
  on('back',()=>showMap())
 }
 pop.addEventListener('close',()=>{
  if(pop.open||!pop.classList.contains('journey')||pop.dataset.world!==id)return
  if(albumRun){run=albumRun;albumRun=null}
  if(config.play){if(panelVoice===voiceId)speak('');config.closed?.(run.pending);run.pending=false;return}
  if(panelVoice===voiceId)speak('')
  if(active&&run.pending&&stage!=='done')home()
  else if(active&&run.pending&&stage==='done'){run.pending=false;delete run.quiz;save()}
 })
 function reviewQuiz(n){
  if(!Number.isInteger(n)||!config.quizzes.some(items=>items.includes(n)))return
  const correction=config.corrections[n],line=T('quiz',n)
  const parts=correction?.match(/^([a-z]+)(\d+)$/)
  return {prompt:line,answer:T(correction?'no':'yes'),other:T(correction?'yes':'no'),
   hint:parts?T(parts[1],+parts[2]):line,voice:clip('quiz'+n),explain:clip(correction||'quiz'+n)}
 }
 function complete(i,perfect){
  completedStage(i,perfect)
  run={i,pending:true,missed:!perfect}
  results()
 }
 return {showMap,summary,reviewQuiz,illustrated,complete,award,flags,current,unlocked,total,advance,begin,snapshot,results,miss,restorePanel,migrate}
}

// Local practice is independent of stage checkpoints and best scores.
// Store only question references (and fixed Umrah script labels), never player data or audio.
const practiceCards=(()=>{
 const key='fitra.practice.1'
 let cards=[]
 try{
  const list=JSON.parse(childProfiles.storage.getItem(key))
  if(Array.isArray(list))cards=list.filter(c=>c&&typeof c.key==='string').slice(-60)
 }catch{}
 function saveList(){try{childProfiles.storage.setItem(key,JSON.stringify(cards))}catch{}}
 function add(world,kind,id,labels){
  const k=[world,kind,id].join('/')
  cards=cards.filter(c=>c.key!==k).slice(-59)
  cards.push({key:k,world,kind,id,labels});saveList()
 }
 function resolve(c){
  if(!worldEnabled(c.world))return
  const lang=english?'en':'ar'
  if(c.kind==='quiz')return playableWorlds[c.world].reviewQuiz(c.id)
  if(c.kind==='choice'){
   const v=c.labels
   if(!v||!['prompt','answer','other','hint'].every(k=>typeof v[k]==='string'&&v[k].length<600))return
   const translate=s=>english?tr(s):s
   return {prompt:translate(v.prompt),answer:translate(v.answer),other:translate(v.other),hint:translate(v.hint),
    voice:typeof v.cue==='string'&&(journeyClip(v.cue)||hajar.clip(v.cue)||guideClips[v.cue]),
    explain:hajar.clip(v.hint)||journeyClip(v.hint)||guideClips[v.hint]}
  }
  if(c.kind==='adhan'){
   const a=prayerText.adhan[lang],said=a.phrases[c.id],swap=c.id===3||c.id===4
   if(!said||!Number.isInteger(c.id))return
   return {prompt:a.says+' '+said+' · '+a.you,answer:swap?a.hawla:said,other:swap?said:a.hawla,hint:swap?a.hawlaHint:a.same,
    voice:prayerAudio[lang]['call'+(c.id===5?0:c.id)],explain:prayerAudio[lang][swap?'hawla':'same']}
  }
  const cfg={prophets:prophetsWorld,seerah:seerahWorld,hijra:hijraWorld}[c.world]
  const [level,at,n]=String(c.id).split(':'),s=cfg?.stories?.[level]?.[at]
  if(c.kind==='story'&&s?.type==='choice'){
   const line=L(s.q),hint=L(s.hint)
   const recording=x=>cfg.lines?.[lang]?.[x]||window.storyRecordings?.[lang]?.[x]
   return {prompt:line,answer:L(s.options[0]),other:L(s.options[1]),hint,voice:recording(line),explain:recording(hint)}
  }
  if(c.kind==='word'&&s?.type==='order'&&s.words[n]){
   const answer=s.words[n],other=s.words.slice(+n+1).find(w=>w!==answer)
   if(!other)return
   return {prompt:L(+n?hubCopy.nextWord:hubCopy.firstWord),voice:'voice/'+lang+(+n?836:835)+'.mp3',prefix:s.words.slice(0,+n).join(level==='elephant'?' ۝ ':' '),answer,other,hint:s.ref?L(s.ref):'',verse:true}
  }
 }
 const valid=()=>cards.filter(c=>resolve(c))
 function open(back){
  const batch=valid().slice(0,3)
  let at=0,again=false
  function page(){
   const item=batch[at],q=item&&resolve(item)
   if(!q){
    modal(L(hubCopy.reviewDone),'<img class="practiceBird" alt="" src="'+originalBird+'"><p></p><button id="practiceBack" class="ui-btn ui-primary"></button>','hubPanel')
    $('content').querySelector('p').textContent=L(again?hubCopy.reviewAgain:hubCopy.goodPick)
    $('practiceBack').textContent=jt('back');$('practiceBack').onclick=back
    chime([523,659,784]);return
   }
   modal(L(hubCopy.practice),'<div class="reviewHead"><img src="'+originalBird+'" alt=""><b></b><button id="practiceReplay" class="ui-btn ui-icon">'+icon('sound')+'</button></div>'+
    '<p id="practiceQuestion"></p><div id="wordStart" dir="rtl" lang="ar" hidden></div><div id="practiceChoices"></div><p id="practiceHint" role="status"></p><button id="practiceNext" class="ui-btn ui-primary" hidden></button>','hubPanel')
   const box=$('practiceChoices'),msg=$('practiceHint'),next=$('practiceNext'),replay=$('practiceReplay')
   $('content').querySelector('.reviewHead b').textContent=progressText(at+1,batch.length)
   $('practiceQuestion').textContent=q.prompt
   if(q.prefix){$('wordStart').hidden=false;$('wordStart').textContent=q.prefix}
   const read=()=>speak(q.prompt,false,q.voice)
   replay.title=replay.ariaLabel=jt('listen')
   replay.onclick=()=>{if(!sound)setSound(true);read()}
   let missed=false,answered=false
   const options=[q.answer,q.other]
   if(Math.random()<.5)options.reverse()
   for(const label of options){
    const b=document.createElement('button')
    b.textContent=label;b.className='ui-btn ui-secondary'
    if(q.verse){b.lang='ar';b.dir='rtl'}
    box.append(b)
    b.onclick=()=>{
     if(answered||!box.isConnected)return
     speak('')
     if(label!==q.answer){
      again=missed=true
      b.disabled=true;b.classList.add('retryChoice')
      msg.textContent=L(hubCopy.correctPick)+' · '
      const result=document.createElement('span');result.textContent=q.answer
      if(q.verse){result.className='quranText';result.lang='ar';result.dir='rtl'}
      msg.append(result,' — '+q.hint)
      if(!q.verse)speak(q.hint,false,q.explain)
      return
     }
     answered=true;b.classList.add('gotIt');chime([523,784]);burstFrom(b,10)
     for(const btn of box.children)btn.disabled=true
     cards=cards.filter(c=>c.key!==item.key)
     if(missed)cards.push(item)
     saveList()
     msg.textContent=L(missed?hubCopy.reviewAgain:hubCopy.goodPick)
     next.textContent=L(storyCopy.next);next.hidden=false
     next.onclick=()=>{if(next.isConnected){at++;page()}}
    }
   }
   read()
  }
  page()
 }
 return {add,open,count:()=>valid().length}
})()

