// No person or silhouette. Light traces the route from Safa to Marwah.
// REVIEW: Sahih al-Bukhari 3364. Existing narration remains intact.
const hajar=(()=>{
 const c=hajarCopy,L=p=>p[+english]
 const audio={ar:['voice/ar370.mp3','voice/ar371.mp3','voice/ar372.mp3','voice/ar373.mp3','voice/ar374.mp3','voice/ar375.mp3','voice/ar376.mp3'],en:['voice/en370.mp3','voice/en371.mp3','voice/en372.mp3','voice/en373.mp3','voice/en374.mp3','voice/en375.mp3','voice/en376.mp3']}
 const lines=c.lines.map(x=>x[0])
 for(const x of [c.ref,c.safa,c.marwa,c.spring,c.right,c.wrong,...c.lines])enText[x[0]]=x[1]
 const q=journeyText.storyTitles[4][0]+'. '+lines[2]
 function clip(text){
  const i=text===q?2:lines.indexOf(text)
  return i<0?'':audio[english?'en':'ar'][i]
 }
 let data={},box,moving=0,wet=0,then=null
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function unqueue(){if(then)narrationAudio.removeEventListener('ended',then);then=null}
 function hide(){
  unqueue();box?.remove();box=null;moving=0
  $('game').classList.remove('valley')
 }
 function prepare(next,n,s){
  const continuing=!!box&&stage==='hajar'&&next==='hajar'
  hide()
  if(next!=='hajar')return
  if(!continuing){
   const count=Number.isInteger(s?.count)?Math.max(0,Math.min(7,s.count)):0
   data={count:n>2?7:count,spring:n>=4||!!s?.spring,recall:!!s?.recall}
  }
  wet=data.spring?1:0
 }
 const snapshot=()=>({...data})
 function tell(i){unqueue();currentCue=lines[i];speak(currentCue)}
 function next(){
  answer((lap===3?journeyText.storyAsk:journeyText.storyNext)[0],()=>go('hajar',lap+1),'sunrise')
 }
 function redraw(){
  const target=data.count%2?'safa':'marwa'
  for(const k of ['safa','marwa']){
   const b=$('hj-'+k);b.classList.toggle('hGoal',k===target&&data.count<7)
   b.classList.toggle('hHere',k!==target);b.disabled=data.count===7||!!moving
  }
  $('hjNumber').textContent=english?data.count+' / 7':digits(data.count+' / 7')
  $('hjDots').innerHTML=Array.from({length:7},(_,i)=>'<i class="'+(i<data.count?'lit':'')+'"></i>').join('')
  $('hjPrompt').textContent=lines[data.count===7?6:target==='safa'?5:4]
 }
 function cross(k){
  if(moving||data.count>=7||!box||lap!==2)return
  if(k!==(data.count%2?'safa':'marwa')){
   tell(data.count%2?5:4)
   return
  }
  moving=.001;redraw();chime([524])
 }
 function show(){
  $('game').classList.add('valley')
  box=document.createElement('div');box.id='hj';box.dataset.page=lap
  $('game').append(box)
  const askRecall=lap===4&&!data.recall,dry=lap===3&&!data.spring
  ask(journeyText.storyTitles[lap][0],askRecall?lines[2]:dry?lines[1]:journeyText.story[lap][0])
  box.innerHTML='<small class="hjRef">'+c.ref[0]+'</small>'
  if(lap===4){
   if(askRecall){
    answer(c.wrong[0],()=>guide(lines[3],true))
    answer(c.right[0],()=>{data.recall=true;go('hajar',4)},'sunrise')
   }else{
    retry(journeyText.storyWrong[0],journeyText.storyHint[0])
    answer(journeyText.storyRight[0],'safa')
   }
   return
  }
  if(lap===2){
   box.insertAdjacentHTML('beforeend','<button id="hj-safa">'+c.safa[0]+'</button><button id="hj-marwa">'+c.marwa[0]+'</button><div id="hjCount" role="status"><span id="hjPrompt"></span><b id="hjNumber" dir="ltr"></b><div id="hjDots"></div></div>')
   for(const k of ['safa','marwa'])$('hj-'+k).onclick=()=>cross(k)
   redraw()
   if(!data.count){
    then=()=>{unqueue();if(active&&!pop.open&&stage==='hajar'&&lap===2&&!moving&&!data.count)tell(0)}
    narrationAudio.addEventListener('ended',then,{once:true})
   }
  }
  if(dry){
   const b=document.createElement('button')
   b.id='hjSource';b.className='hGoal';b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1C10 6 4 10 4 15a8 8 0 0 0 16 0C20 10 14 6 12 1Z"/></svg>'+c.spring[0]
   b.onclick=()=>{
    if(data.spring)return
    data.spring=true;b.remove();chime([523,659,880])
    ask(journeyText.storyTitles[3][0],journeyText.story[3][0]);next();save()
   }
   box.append(b)
  }
  if((lap!==2||data.count===7)&&!dry)next()
  if(lap)answer(journeyText.back[0],()=>go('hajar',lap-1))
 }
 function frame(dt){
  if(moving&&box){
   moving=Math.min(1,moving+(reduced.matches?1:dt*1.39))
   if(moving>=1){
    data.count++;moving=0;redraw();save()
    chime([587+data.count*39])
    if(data.count===7){
     next();burstFrom($('hj-marwa'),12)
     if(narrationAudio.paused)tell(6)
    }
   }
  }
  if(data.spring)wet=Math.min(1,wet+(reduced.matches?1:dt*1.18))
  // Smooth start and end, fastest along the valley floor.
  const t=moving*moving*(3-2*moving)
  return {t:data.count%2?1-t:t,wet,reduce:reduced.matches}
 }
 function anchor(id,x,y){
  const b=$(id)
  if(b){b.style.left=(50+50*x)+'%';b.style.top=(50-50*y)+'%'}
 }
 return {prepare,snapshot,show,frame,clip,hide,anchor}
})()
