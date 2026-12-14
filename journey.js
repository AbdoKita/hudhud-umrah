'use strict'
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
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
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
// transition, so wake the narrator's audio and speech voice during the tap.
function unlockVoice(){
 if(!sound)return
 try{
  const a=narrationAudio
  if(a.paused){
   const src=new URL('voice/ar100.mp3',location.href).href
   a.src=src;a.muted=true
   a.play().then(()=>{if(a.src===src)a.pause()}).catch(()=>{}).finally(()=>{a.muted=false})
  }
  if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)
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
 try{const raw=JSON.parse(localStorage.getItem(storageKey));if(raw?.worlds?.constructor===Object)data=raw}catch{}
 const progress=data.worlds[id]??={stars:{}}
 if(progress.stars?.constructor!==Object)progress.stars={}
 const flags=i=>(Number(progress.stars[levels[i].id])||0)&7
 const count=i=>[1,2,4].filter(bit=>flags(i)&bit).length
 const total=()=>levels.reduce((a,_,i)=>a+count(i),0)
 const done=i=>!!(flags(i)&1)
 const unlocked=i=>Number.isInteger(i)&&i>=0&&i<=final&&!levels[i].soon&&(i<=(progress.legacyReached||0)||levels.slice(0,i).every((_,j)=>done(j)||j<(progress.legacyReached||0)))
 const current=()=>{const i=levels.findIndex((_,j)=>j>=(progress.legacyReached||0)&&!done(j));return i<0?final:i}
 function persist(){
  // Each world has its own player. Keep the other player's latest saved stars.
  try{
   let saved
   try{saved=JSON.parse(localStorage.getItem(storageKey))}catch{}
   if(saved?.worlds?.constructor===Object){
    data.worlds={...saved.worlds,[id]:progress}
    if(saved.day>=(data.day??-1)){data.day=saved.day;data.streak=saved.streak}
   }
   localStorage.setItem(storageKey,JSON.stringify(data))
  }catch{}
 }
 function day(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
 function streak(){return day()-data.day<=1?data.streak||0:0}
 function award(i,perfect=false,noor=false){
  if(!unlocked(i))return false
  progress.stars[levels[i].id]=flags(i)|1|(perfect?2:0)|(noor?4:0)
  if(data.day!==day()){data.streak=streak()+1;data.day=day()}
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
 function showMap(from){
  if(!worldEnabled(id))return
  if(praiseNext){finishPraise();if(run.pending)return}
  const here=current(),xs=levels.map((_,i)=>[50,65,50,35][i%4])
  const height=308+final*99,y=i=>i===final?191:height-100-i*99
  const path=xs.map((x,i)=>i?'C'+xs[i-1]+' '+(y(i)+49)+' '+x+' '+(y(i)+49)+' '+x+' '+y(i):'M'+x+' '+y(i)).join(' ')
  const nodes=levels.map((l,i)=>{
   const status=!unlocked(i)?'locked':done(i)?'again':'ready'
   return '<button data-level="'+i+'" class="j-node '+status+(i===final?' j-full':'')+'" style="left:'+xs[i]+'%;top:'+y(i)+'px" '+(status==='locked'?'disabled':'')+' aria-label="'+T('levels',i)+' · '+T(status)+' · '+num(count(i))+'/3">'+
    '<span class="j-coin">'+glyph(status==='locked'?'lock':l.icon)+'<small>'+num(i+1)+'</small></span>'+
    '<span class="j-name">'+T('levels',i)+(l.soon?' · '+T('soon'):'')+'</span>'+(done(i)?stars(i):'')+'</button>'
  }).join('')
  const nav=btn('help',icon('book'))+btn('resume',active?T('resume'):T('back'),'aqua')
  view('j-map',T('world'),`<div class="j-stats"><span title="${T('stars')}">⭐ <b dir="ltr">${num(total())} / ${num(3*levels.length)}</b></span><span title="${T('days')}">${glyph('calendar')} ${num(streak())}</span>${btn('passport',icon('book')+T('passport'))}</div>
   <div class="j-scroll"><div class="j-atlas" style="height:${height}px">${landscape}
   <svg class="j-road" viewBox="0 0 100 ${height}" preserveAspectRatio="none"><path d="${path}"/><path d="${path}"/></svg>
   <div class="j-gate">${glyph('gate')}<strong>${T('nextWorld')}</strong><span>${done(final)?'✓':'🔒'} ${T('soon')}</span></div>
   ${nodes}<button id="j-bird" aria-label="${T('fly')}" style="left:${xs[here]}%;top:${y(here)}px"><img src="${bird()}" alt=""></button></div></div>
   <div class="j-nav">${nav}</div>`)
  const sc=pop.querySelector('.j-scroll'),guide=$('j-bird')
  guide.classList.toggle('j-left-side',xs[here]>50||xs[here]===50&&xs[here+1]>50)
  sc.scrollTop=y(here)-sc.clientHeight*.58
  const fresh=Number.isInteger(from)&&from!==here&&done(from)&&!done(here)&&unlocked(here)
  if(fresh){
   const node=pop.querySelector('[data-level="'+here+'"]')
   node.classList.add('j-new')
   setTimeout(()=>{chime([659,784,1047]);burstFrom(node,16)},820)
  }
  if(Number.isInteger(from)&&from!==here&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   guide.animate([{transform:'translate('+((xs[from]-xs[here])*sc.clientWidth/100)+'px,'+(y(from)-y(here))+'px) rotate(-14deg)'},{transform:'translateY(-12px) rotate(7deg)'},{transform:'none'}],{duration:850,easing:'ease-out'})
  }
  $('j-help').setAttribute('aria-label',T('help'))
  on('resume',()=>active&&run.pending&&stage!=='done'?results():pop.close());on('help',about)
  on('bird',()=>{say('fly');guide.animate([{transform:'translateY(-12px)'},{transform:'none'}],400)})
  on('passport',passport)
  for(const node of pop.querySelectorAll('[data-level]'))node.onclick=()=>launch(Number(node.dataset.level))
  say('mapCue')
 }
 let run={i:0}
 const indexOf=s=>Math.max(0,levels.findIndex(l=>l.steps.includes(s)))
 // The old checkpoint remains usable by earlier builds. Map progress is additive.
 function migrate(d){
  if(!d||d.run||progress.migrated)return
  const reached=d.stage==='done'?final:indexOf(d.stage)
  try{
   const old=localStorage.getItem(key)
   if(old&&!localStorage.getItem(key+'.before-worlds'))localStorage.setItem(key+'.before-worlds',old)
  }catch{}
  for(let i=0;i<reached;i++){
   if(levels[i].id!=='hajar')progress.stars[levels[i].id]=flags(i)|1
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
  if(out.pending&&Number.isInteger(q?.at)&&q.at>=0&&q.at<=5&&Array.isArray(q.wrong)&&q.wrong.every(n=>config.quizzes[r.i].includes(n)))out.quiz=q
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
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){done();return}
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
 // Next stage straight from the summary screen (one tap, same clouds as the map).
 function playNext(i){
  const n=i+1,panel=$('content').firstElementChild
  if(!unlocked(n)||!pop.open||!panel||panel.dataset.launching)return
  panel.dataset.launching='1'
  for(const b of $('content').querySelectorAll('button'))b.disabled=true
  unlockVoice();speak('')
  transition(()=>{
   if(!pop.open||!panel.isConnected||pop.dataset.world!==id)return
   if(config.play){run={i:n,pending:false};pop.close();config.play(n);return}
   if(active)save()
   pop.close();start(false,n)
  })
 }
 const hasNext=i=>i<final&&unlocked(i+1)
 function launch(i){
  if(!worldEnabled(id)||!unlocked(i))return
  const mapPanel=$('content').firstElementChild
  if(!pop.open||!mapPanel||mapPanel.dataset.launching)return
  mapPanel.dataset.launching='1'
  unlockVoice()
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
 function advance(next){
  if(next==='choose'||next==='family'){go(next);return}
  const here=indexOf(stage)
  if(next!=='done'&&indexOf(next)===here){go(next);return}
  if(run.i===final&&next!=='done'){go(next);return}
  if(run.i!==final)run.i=here
  award(run.i,!run.missed)
  // Keep the two parts of starting Tawaf continuous. The album retains each optional quiz.
  if(id==='umrah'&&((stage==='arrival'&&next==='stone')||(stage==='direction'&&next==='tawaf'))){
   run={i:indexOf(next)};go(next);return
  }
  run.pending=true
  if(next==='done'){go('done');return}
  if(stage==='sai'){lap=6;f=.999;clearInputs()}
  save();results()
 }
 function fact(i){
  const source=config.refs?.[i]
  return '<div class="j-fact"><div class="j-seal">'+glyph(levels[i].icon)+'</div><h3>'+T('levels',i)+'</h3><p>'+T('facts',i)+'</p>'+(source?'<small class="s-ref">'+source[english?1:0]+'</small>':'')+btn('read',icon('sound')+T('readCard'))+'</div>'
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
  on('quiz',()=>{run.quiz={at:0,wrong:[]};challenge()})
  if(hasNext(i))on('stage',()=>playNext(i))
  on('next',()=>storyMap(i))
  on('read',()=>say('facts'+i))
  say('storyInvite')
  const target=$('j-quiz')
  setTimeout(()=>burstFrom(target,14),340)
 }
 function results(){
  const i=run.i
  const portrait=i===final?friendImages.present:bird()
  const missing=!(flags(i)&4)
  const scores=journeyText.starLabels.map((_,j)=>'<div class="'+(flags(i)&(1<<j)?'won':'')+'"><b>★</b>'+T('starLabels',j)+'</div>').join('')
  if(storyChallenge)return storyResults(i,scores)
  view('j-detail j-summary',T('levels',i),`<div class="j-congrats"><img src="${portrait}" alt="">${T(i===final?'victory':'reward')}</div>
   <div class="j-score">${scores}</div>${fact(i)}<div class="j-nextrow">
    ${missing?btn('quiz',T('challenge')):''}${hasNext(i)?btn('stage',T('nextStage')+icon('play'),'sunrise j-stage'):''}${btn('next',icon('map')+T('map'),hasNext(i)?'':'aqua')}</div>`)
  if(missing)on('quiz',()=>{run.quiz={at:0,wrong:[]};save();challenge()})
  if(hasNext(i))on('stage',()=>playNext(i))
  // The child chooses the next circle on the map; nothing starts by itself.
  on('next',()=>transition(()=>showMap(i)))
  on('read',()=>say('facts'+i))
  say(i===final?'victory':'reward')
  setTimeout(()=>burstFrom(pop.querySelector('.j-score .won:last-of-type')||pop.querySelector('.j-score'),24),420)
 }
 function challenge(){
  const i=run.i,q=run.quiz,items=config.quizzes[i]
  if(q.at===items.length){
   award(i,false,true)
   delete run.quiz;save();chime([523,659,784])
   if(storyChallenge){storyMap(i);return}
   if(!q.wrong.length){if(!finishAlbumQuiz())results();return}
   const corrections=q.wrong.map(n=>{
    const key=config.corrections[n]||'quiz'+n
    const [,group,num]=key.match(/^([a-z]+)(\d+)$/)
    return '<div class="j-correction"><small>'+T('quiz',n)+' · '+T(config.corrections[n]?'no':'yes')+'</small><p>'+T(group,+num)+'</p><button data-explain="'+key+'" aria-label="'+T('listen')+'">'+icon('sound')+'</button></div>'
   }).join('')
   view('j-detail j-review',T('check'),corrections+btn('done',T('end'),'aqua'))
   for(const b of pop.querySelectorAll('[data-explain]'))b.onclick=()=>say(b.dataset.explain)
   on('done',()=>{if(!finishAlbumQuiz())results()})
   return
  }
  const n=items[q.at]
  view('j-detail j-quiz',T('challenge'),`<div class="j-prompt"><img src="${friendImages.noor}" alt=""><span>${T('noorIntro')}</span></div>
   <button id="j-swipe" aria-label="${T('listen')}"><small dir="ltr">${num(q.at+1)} / ${num(items.length)}</small>${T('quiz',n)}${icon('sound')}</button>
   <div class="j-options" dir="ltr">${btn('no','← '+T('no'))}${btn('yes',T('yes')+' →','aqua')}</div>${btn('skip',T('skip'))}`)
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
   if(factKey){
    const why=document.createElement('strong')
    why.textContent=T('facts',Number(factKey.slice(5)))
    card.append(why)
    card.setAttribute('aria-label',[T('quiz',n),T(key),why.textContent,T('listen')].join(' · '))
   }
   function replay(){
    say(key)
    const token=voiceId
    if(sound&&factKey)narrationAudio.addEventListener('ended',()=>{
     if(card.isConnected&&pop.open&&voiceId===token)say(factKey)
    },{once:true})
   }
   on('swipe',replay)
   replay()
  }
  function submit(value){
   if(!card.isConnected||run.quiz!==q)return
   if(value!==correct){
    if(storyChallenge){
     if(!q.wrong.includes(n)){q.wrong.push(n);explain()}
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
  on('skip',()=>{delete run.quiz;save();if(storyChallenge)storyMap(i);else if(!finishAlbumQuiz())results()})
  on('swipe',()=>say('quiz'+n))
  if(storyChallenge){
   card.setAttribute('aria-label',T('quiz',n)+' · '+T('listen'))
   $('j-skip').textContent=T('storyMap')
  }
  // Only wait for an ended event if the intro uses the audio element.
  if(!q.at&&clip('noorIntro')){
   say('noorIntro')
   const token=voiceId
   narrationAudio.addEventListener('ended',()=>{if(voiceId===token&&card.isConnected)say('quiz'+n)},{once:true})
  }else say('quiz'+n)
 }
 function restorePanel(){if(run.quiz)challenge();else if(run.pending)results()}
 function miss(){run.missed=true;save()}
 let albumRun=null
 function snapshot(){return {...(albumRun||run)}}
 function finishAlbumQuiz(){if(!albumRun)return false;run=albumRun;albumRun=null;passport();return true}
 function passport(){
  if(!worldEnabled(id))return
  const tiles=levels.map((l,i)=>'<button data-card="'+i+'" '+(done(i)?'':'disabled')+'>'+glyph(done(i)?l.icon:'lock')+T('levels',i)+stars(i)+'</button>').join('')
  view('j-detail j-album',T('passport'),'<h3>'+T('album')+'</h3><div class="j-tiles">'+tiles+'</div><p>'+T('rules')+'</p>'+btn('back',T('back'),'aqua'))
  for(const tile of pop.querySelectorAll('[data-card]'))tile.onclick=()=>{
   const i=Number(tile.dataset.card)
   if(!done(i))return
   const test=id==='umrah'&&!(flags(i)&4)
   view('j-detail j-card',T('album'),fact(i)+(test?btn('quiz',T('challenge'),'sunrise'):'')+btn('back',T('back'),'aqua'))
   if(test)on('quiz',()=>{albumRun=run;run={i,quiz:{at:0,wrong:[]}};challenge()})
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
 function complete(i,perfect){
  award(i,perfect)
  run={i,pending:true,missed:!perfect}
  results()
 }
 return {showMap,complete,award,flags,current,unlocked,total,streak,advance,begin,snapshot,results,miss,restorePanel,migrate}
}
