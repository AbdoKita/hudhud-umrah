// «اسمي»: the child types their own first name, and Hudhud greets them by it.
// Kept on this device only, per child (profiles.js swaps fitra.childName), and the same
// name the achievement card and the photo use. Never sent to a network voice.
// Loads before hub.js (hub.js reads childName.get() while building the greeting).
window.childName=(()=>{
 const key='fitra.childName'
 const get=()=>{try{return (localStorage.getItem(key)||'').replace(/[<>]/g,'').trim().slice(0,24)}catch{return ''}}
 // On-device voice only; with none, the bubble still shows the name in writing.
 function say(text){
  try{
   if(!sound||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return
   const en=document.documentElement.lang==='en'
   const v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith(en?'en':'ar'))
   if(!v)return
   speechSynthesis.cancel();narrationAudio.pause()
   const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;speechSynthesis.speak(u)
  }catch{}
 }

 const copy=k=>L(identityCopy[k])
 const flag='fitra.identity.1'
 const chosen=()=>{try{return localStorage.getItem(flag)==='yes'&&!!playerChoice.current()}catch{return false}}
 function intro(){
  const line=hudhudIntro[english?'en':'ar']
  speak(line.title+'. '+line.text,false,guideClips.choose)
 }
 function open(first=false,initial=get(),picked=playerChoice.current()){
  const ids=Object.keys(players)
  modal(copy(first?'title':'edit'),
   '<div class="identityHead"><button id="meetBird"><img alt="" src="'+originalBird+'">'+copy('intro')+'</button>'+
   '<button id="nameLang">'+(english?'عربي':'EN')+'</button></div>'+
   '<strong id="pickLabel">'+copy('prompt')+'</strong><div id="avatarPick" role="group" aria-labelledby="pickLabel"></div>'+
   '<label class="nameCard"><span>'+copy('first')+'</span><input id="myName" maxlength="24" autocomplete="off" autocapitalize="words" dir="auto" enterkeyhint="done" placeholder="'+copy('hint')+'"></label>'+
   '<p role="status" id="nameHelp">'+copy('local')+'</p><div class="nameActions">'+
   (!first&&get()?'<button id="nameClear">'+copy('clear')+'</button>':'')+
   '<button class="sunrise" id="nameSave">'+copy(first?'begin':'save')+icon('play')+'</button></div>','identity')
  const input=$('myName'),help=$('nameHelp'),grid=$('avatarPick'),save=$('nameSave')
  input.value=initial
  function select(id){
   picked=id
   for(const b of grid.children)b.setAttribute('aria-pressed',String(b.dataset.person===id))
   save.setAttribute('aria-disabled',String(!picked))
   help.textContent=copy('local')
  }
  for(const id of ids)grid.append(portraitCard(id,players[id],select))
  select(picked)
  function done(){
   if(!picked){help.textContent=copy('choose');grid.firstChild.focus();return}
   const name=input.value.replace(/[<>\u0000-\u001f\u202a-\u202e]/g,'').trim().slice(0,24)
   try{
    if(!set(name)){help.textContent=copy('error');return}
    localStorage.setItem(flag,'yes')
   }catch{help.textContent=copy('error');return}
   playerChoice.select(picked)
   pop.close();homeHub.refresh();chime()
   if(name)say(copy('hi')+name+'!')
  }
  save.onclick=done
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)done()}
  if($('nameClear'))$('nameClear').onclick=()=>{input.value='';done()}
  $('meetBird').onclick=()=>{if(!sound)setSound(true);intro()}
  $('nameLang').onclick=()=>{const temp=input.value;toggleLanguage();open(first,temp,picked)}
  if(first)intro()
 }
 function set(value){
  const n=value.replace(/[<>\u0000-\u001f\u202a-\u202e]/g,'').trim().slice(0,24)
  try{
   if(n===get())return true
   if(n)localStorage.setItem(key,n)
   else localStorage.removeItem(key)
   homeHub.refresh()
   return true
  }catch{return false}
 }
 function welcome(first){
  if(chosen()||playerChoice.current()||saved()||homeHub.total()||pop.open)return
  if(first||childProfiles.current().active!=='c1')open(true)
 }
 return {get,set,say,open,chosen,welcome}
})()

