// Adhan stage: the muezzin calls, the child replies the way the Prophet ﷺ taught. Owner: Claude.
// Sources: replying to the adhan and «لا حول ولا قوة إلا بالله» at the two «حيّ على» — Sahih Muslim 385 (hadith of Umar).
// Dua after the adhan — Sahih al-Bukhari 614 (hadith of Jabir).
// REVIEW: scholar to confirm wording and diacritics before public release.
// Localized copy is in language.js.
storyScenes.adhan=(T)=>{
 const K=prayerKit,{mesh}=K,rnd=K.rng(41)
 const {scene,cam}=K.stage(T,{high:0x5b8fd6,low:0xffc98c,ground:0xe7c491})
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,16),ball=new T.SphereGeometry(1,16,12),cone=new T.ConeGeometry(1,1,16)
 // Mosque with a minaret
 const mosque=new T.Group();mosque.position.set(0,0,-6);scene.add(mosque)
 mesh(T,mosque,box,0xf7ead2,0,1.6,0,7,3.2,5)
 mesh(T,mosque,ball,0x3fae8c,0,3.2,0,1.9,1.7,1.9)
 mesh(T,mosque,cyl,0xf7ead2,0,3.1,0,.3,.6,.3)
 for(const x of [-2.3,0,2.3])mesh(T,mosque,box,0x7a4a2f,x,1.1,2.51,1,2.2,.06)
 const minaret=new T.Group();minaret.position.set(4.6,0,-5.2);scene.add(minaret)
 mesh(T,minaret,cyl,0xf7ead2,0,4,0,.7,8,.7)
 mesh(T,minaret,cyl,0xe2cfae,0,8.2,0,1.05,.35,1.05)
 mesh(T,minaret,cyl,0xf7ead2,0,9.2,0,.55,1.8,.55)
 mesh(T,minaret,cone,0x3fae8c,0,10.7,0,.7,1.4,.7)
 // Seven lamps climb the minaret; one lights per correct reply.
 const lamps=[]
 for(let i=0;i<7;i++){
  const m=new T.Mesh(ball,new T.MeshStandardMaterial({color:0x8a7a6a,emissive:0xffc23a,emissiveIntensity:0}))
  m.position.set(0,1+i*1.02,.72);m.scale.setScalar(.2);minaret.add(m);lamps.push({m,v:0,on:false})
 }
 // Call rings expanding from the balcony
 const ringGeo=new T.TorusGeometry(1,.05,6,40),rings=[]
 for(let i=0;i<3;i++){
  const r=new T.Mesh(ringGeo,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}))
  r.position.set(0,8.4,0);r.rotation.x=Math.PI/2;minaret.add(r);rings.push(r)
 }
 K.houses(T,scene,rnd,30,13,42,a=>Math.abs(((a+Math.PI)%(Math.PI*2))-Math.PI)<.5)
 for(const [x,z,s] of [[-6,-3,1.1],[-8.5,-7,1.3],[8.5,-2,1],[-4,2,.8],[7,2.5,.9]])K.palm(T,scene,x,z,s)
 // Sun low on the horizon and a few birds
 mesh(T,scene,ball,0xfff0b8,-30,9,-70,5,5,5,true)
 const birds=[],wing=new T.BoxGeometry(.5,.04,.12)
 for(let i=0;i<5;i++){
  const b=new T.Group();scene.add(b)
  const l=mesh(T,b,wing,0x4a3a5a,-.22,0,0),r=mesh(T,b,wing,0x4a3a5a,.22,0,0)
  birds.push({b,l,r,o:i*1.3,h:7+rnd()*3,rad:9+rnd()*6})
 }

 let api,ui,step=0,t=0,done=false,timer=0,chosen=false
 const T_=()=>prayerText.adhan[api.en()?'en':'ar']
 const hawlaStep=i=>i===3||i===4
 function call(){rings.forEach((r,i)=>r.userData.t=-i*.45)}
 function show(){
  api.save(step);api.say(step===7?'dua':'call'+(step===5?0:step))
  const tx=T_(),en=api.en();ui.clear();ui.dir(en);chosen=false
  if(step>=7){
   const c=K.el('div','pa-card',`<div class="pa-small">${tx.duaTitle}</div><div class="pa-big" style="font-size:1em;line-height:1.9">${tx.dua}</div><span class="pa-ref">${tx.duaRef}</span>`)
   const row=K.el('div','pa-row'),b=K.el('button','pa-btn go',tx.done)
   b.onclick=()=>{if(done)return;done=true;speak('');ui.cheer(tx.good[1]);timer=setTimeout(()=>api.finish(),700)}
   row.append(b);ui.box.append(c,row);return
  }
  const said=tx.phrases[step],right=hawlaStep(step)?tx.hawla:said,wrong=hawlaStep(step)?said:tx.hawla
  const c=K.el('div','pa-card',`${step===0&&!littleReader()?`<div class="pa-small">${tx.intro}</div>`:''}<div class="pa-small">${tx.says}</div><div class="pa-big">${said}</div><div class="pa-small">${tx.you}</div>`)
  const row=K.el('div','pa-row'),opts=[[right,true],[wrong,false]]
  if((step*7+3)%2)opts.reverse()
  for(const [label,ok] of opts){
   const b=K.el('button','pa-btn',label)
   b.onclick=()=>pick(b,ok)
   row.append(b)
  }
  ui.box.append(c,row);call()
 }
 function pick(b,ok){
  if(chosen)return
  const tx=T_()
  if(!ok){
   practiceCards.add('prayer','adhan',step)
   api.miss();api.say(hawlaStep(step)?'hawla':'same')
   b.classList.remove('no');void b.offsetWidth;b.classList.add('no')
   let h=ui.box.querySelector('.pa-hint')
   if(!h){h=K.el('div','pa-card pa-hint');ui.box.prepend(h)}
   h.innerHTML=`${hawlaStep(step)?tx.hawlaHint:tx.same}${hawlaStep(step)?` <span class="pa-ref">${tx.ruleRef}</span>`:''}`
   return
  }
  speak('');chosen=true;b.classList.add('yes');lamps[step].on=true
  ui.cheer(tx.good[step%tx.good.length])
  clearTimeout(timer);timer=setTimeout(()=>{step++;show()},950)
 }
 return {
  start(a){api=a;ui=K.ui(api);step=a.step;done=false;t=0;lamps.forEach((l,i)=>{l.on=i<step;l.v=0});show()},
  refresh(){if(api&&ui&&!chosen&&!done)show()},
  stop(){clearTimeout(timer);ui?.remove();ui=null},
  draw(renderer,aspect,dt){
   dt=Math.min(.1,Math.max(0,dt||0));const still=K.reduce.matches;t+=still?0:dt
   const portrait=aspect<.85
   cam.aspect=aspect;cam.fov=portrait?64:48
   cam.position.set(Math.sin(t*.05)*2.5+(portrait?2:-1),portrait?5:5.2,portrait?15:11);cam.lookAt(portrait?3.4:1.8,portrait?6.4:4.6,-5)
   cam.updateProjectionMatrix()
   for(const l of lamps){
    l.v+=((l.on?1:0)-l.v)*Math.min(1,dt*5)
    l.m.material.emissiveIntensity=l.v*(2.2+.4*Math.sin(t*4))
    l.m.scale.setScalar(.2+.08*l.v)
   }
   for(const r of rings){
    if(r.userData.t==null)continue
    r.userData.t+=dt
    const k=r.userData.t/2.2
    r.visible=k>0&&k<1;if(!r.visible)continue
    r.scale.setScalar(1+k*9);r.material.opacity=(1-k)*.55
   }
   for(const b of birds){
    const a=t*.25+b.o;b.b.position.set(Math.sin(a)*b.rad+2,b.h+Math.sin(t+b.o)*.4,-12+Math.cos(a)*b.rad*.5)
    b.b.rotation.y=-a;const f=Math.sin(t*9+b.o)*.5;b.l.rotation.z=f;b.r.rotation.z=-f
   }
   renderer.render(scene,cam)
  }
 }
}
