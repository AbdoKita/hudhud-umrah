// Qibla stage: the child turns around on a rooftop until facing the Kaaba. Owner: Claude.
// Verse: Al-Baqarah 2:144. Bearings are great-circle directions to Makkah (approx.): Cairo 136°, London 119°, Jakarta 295°.
// REVIEW: scholar to confirm the verse text (Uthmani spelling) before public release.
// Localized copy is in language.js.
storyScenes.qibla=(T,{drawQiblaView}={})=>{
 const K=prayerKit,{mesh}=K,rnd=K.rng(73),PI=Math.PI,rad=d=>d*PI/180
 const targets=[136,119,295].map(rad),starts=[rad(20),rad(250),rad(60)]
 const {scene,cam}=K.stage(T,{high:0x4fa6e8,low:0xffe1b0,ground:0xd9b98c,fog:.01})
 const box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,40),ball=new T.SphereGeometry(1,16,12)
 // Rooftop: tiled floor and a low wall
 const roof=new T.Group();scene.add(roof)
 mesh(T,roof,box,0xf2e2c4,0,.15,0,16,.3,16)
 for(let i=0;i<4;i++){const a=i*PI/2;const w=mesh(T,roof,box,0xe6cfa6,Math.sin(a)*8,.55,-Math.cos(a)*8,16.4,.8,.4);w.rotation.y=-a}
 for(const [x,z] of [[-6,-6],[6,6],[-6,6],[6,-6]])mesh(T,roof,box,0x3fae8c,x,.55,z,.8,.6,.8)
 K.houses(T,scene,rnd,46,14,55,a=>targets.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<rad(14)))
 for(let i=0;i<8;i++){const a=rnd()*PI*2,r=12+rnd()*16;K.palm(T,scene,Math.sin(a)*r,-Math.cos(a)*r,.9+rnd()*.5)}
 // Compass disc with letters (redrawn when the language changes)
 const can=document.createElement('canvas');can.width=can.height=512
 const tex=new T.CanvasTexture(can);tex.colorSpace=T.SRGBColorSpace
 const disc=new T.Mesh(new T.CircleGeometry(3.4,64),new T.MeshBasicMaterial({map:tex,transparent:true}))
 disc.rotation.x=-PI/2;disc.position.y=.32;scene.add(disc)
 function paint(dirs){
  const c=can.getContext('2d');c.clearRect(0,0,512,512)
  c.fillStyle='rgba(255,250,236,.95)';c.beginPath();c.arc(256,256,250,0,PI*2);c.fill()
  c.lineWidth=10;c.strokeStyle='#6b3fd1';c.stroke()
  for(let i=0;i<16;i++){const a=i*PI/8;c.save();c.translate(256,256);c.rotate(a);c.fillStyle=i%4?'#c9b6ef':'#6b3fd1';c.fillRect(-3,-240,6,i%4?22:40);c.restore()}
  c.font='bold 64px sans-serif';c.textAlign='center';c.textBaseline='middle'
  dirs.forEach((d,i)=>{const a=i*PI/2;c.fillStyle=i?'#4a3a6a':'#e2452f';c.fillText(d,256+Math.sin(a)*170,256-Math.cos(a)*170)})
  tex.needsUpdate=true
 }
 // Shining mark on the compass rim pointing at the qibla (rounds 2 and 3)
 const mark=new T.Mesh(new T.RingGeometry(2.9,3.4,32,1,-rad(11),rad(22)),new T.MeshBasicMaterial({color:0xffc23a,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false}))
 mark.rotation.x=-PI/2;mark.position.y=.34;scene.add(mark)
 // The arrow the child turns (sits on the disc)
 const arrow=new T.Group();arrow.position.y=.4;scene.add(arrow)
 mesh(T,arrow,box,0x6b3fd1,0,0,-1.1,.32,.12,2.4)
 const head=mesh(T,arrow,new T.ConeGeometry(.55,1,3),0x6b3fd1,0,0,-2.6);head.rotation.x=-PI/2
 mesh(T,arrow,cyl,0xffffff,0,.02,0,.35,.14,.35)
 // Keep north and all four labels upright, independently of the rooftop camera.
 const compass=new T.Group();scene.add(compass);compass.add(disc,mark,arrow)
 disc.material.transparent=false;disc.material.depthWrite=true
 mark.material.depthTest=false;mark.renderOrder=50
 const jewel=mesh(T,compass,ball,0xffd63f,0,.55,0,.22,.22,.22)
 jewel.material=new T.MeshBasicMaterial({color:0xffbd13,depthTest:false,transparent:true})
 jewel.renderOrder=51
 // Far-away Kaaba with a beam of light at the target bearing
 const kaaba=new T.Group();kaaba.scale.setScalar(1.5);scene.add(kaaba)
 mesh(T,kaaba,box,0x1b1b22,0,2.2,0,4,4.4,4)
 mesh(T,kaaba,box,0xd4a62a,0,3.3,0,4.05,.35,4.05)
 const beam=new T.Mesh(new T.CylinderGeometry(1.6,2.6,60,20,1,true),new T.MeshBasicMaterial({color:0xfff0a8,transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide}))
 beam.position.y=30;kaaba.add(beam)
 const glow=mesh(T,kaaba,ball,0xffe27a,0,5,0,3,3,3,true);glow.material=new T.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.35,depthWrite:false})

 let api,ui,round=0,heading=0,target=0,won=false,show=0,t=0,drag=null,hold=0,timer=0,finished=false
 const tx=()=>prayerText.qibla[api.en()?'en':'ar']
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
 let rep=0,tip,progress,elapsed=0,lastHint='',cardEl
 let turnPointer=null
 function stopTurn(){
  clearTimeout(rep);turnPointer=null
 }
 function place(){
  hold=0;drag=null;elapsed=0;api.save(round)
  target=targets[round];heading=starts[round];won=false;show=round===0?1:0
  kaaba.position.set(Math.sin(target)*46,0,-Math.cos(target)*46)
  mark.rotation.z=PI/2-target;mark.visible=true
  jewel.position.set(Math.sin(target)*3.12,.56,-Math.cos(target)*3.12)
 }
 function card(){
  stopTurn();api.say(won?(round===2?'end':'found'):'city'+round)
  const s=tx(),en=api.en();ui.clear();ui.dir(en);compass.visible=!won;lastHint='';tip=progress=null
  if(won){
   const last=round>=2
   const c=K.el('div','pa-card',`<div class="pa-big">${s.found}</div><div class="pa-small">${L(qiblaHelp.destination)}</div>${last?`<div>${littleReader()?'':s.end}</div><div class="pa-small" style="margin-top:6px">${s.verse}</div><span class="pa-ref">${s.verseRef}</span>`:''}`)
   const row=K.el('div','pa-row'),b=K.el('button','pa-btn go',last?s.done:s.next)
   b.onclick=()=>{
    if(last){if(finished)return;finished=true;api.finish();return}
    round++;place();card()
   }
   cardEl=c;row.append(b);ui.box.append(c,row);return
  }
  const city=s.cities[round]
  const c=K.el('div','pa-card',`${round===0&&!littleReader()?`<div class="pa-small">${s.intro}</div>`:''}<div class="pa-big">${city.name}</div><div>${littleReader()?'':city.hint}</div><div class="pa-small">${s.turn}</div>`)
  cardEl=c;tip=c.lastElementChild
  tip.setAttribute('aria-live','polite')
  progress=K.el('div','bearingProgress')
  progress.setAttribute('aria-hidden','true');c.append(progress)
  const row=K.el('div','pa-row turn')
  // Left/right are screen directions, so keep their visual order in RTL too.
  row.dir='ltr'
  for(const [label,aria,d] of [['↺',s.left,-1],['↻',s.right,1]]){
   const b=K.el('button','pa-btn round',label);b.setAttribute('aria-label',aria)
   // One step per tap. Holding repeats only after a deliberate pause.
   b.style.touchAction='none'
   const go=()=>{
    if(won||!b.isConnected||pop.open||document.hidden)return false
    drag=null;hold=0;elapsed=Math.max(3,elapsed);heading=wrap(heading+d*rad(8))
    // Do not let a burst of taps skip a successful bearing between render frames.
    if(Math.abs(wrap(target-heading))<rad(9)){win();return false}
    return true
   }
   const release=e=>{
    if(turnPointer===e.pointerId)stopTurn()
   }
   b.onpointerdown=e=>{
    if(e.button!==0||won||!b.isConnected)return
    // Each finger lands one step, including overlapping taps. Only the latest can repeat.
    e.preventDefault();stopTurn()
    const pointer=turnPointer=e.pointerId
    if(b.setPointerCapture&&b.isConnected&&b.hasPointerCapture?.(pointer)===false){
     try{b.setPointerCapture(pointer)}catch{}
    }
    const repeat=()=>{if(turnPointer===pointer&&go())rep=setTimeout(repeat,115)}
    if(go())rep=setTimeout(repeat,400)
   }
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=release
   b.onclick=e=>{if(!e.pointerType&&e.detail===0)go()}
   row.append(b)
  }
  ui.box.append(c,row)
 }
 function win(){
  if(won)return
  stopTurn();drag=null;won=true;heading=target;chime([523,659,784]);card()
 }
 const down=e=>{if(won)return;stopTurn();drag={x:e.clientX,h:heading,id:e.pointerId}}
 const move=e=>{if(!drag||e.pointerId!==drag.id)return;heading=drag.h+(e.clientX-drag.x)*.008}
 const up=e=>{if(drag&&e.pointerId===drag.id)drag=null}
 return {
  start(a){
   api=a;ui=K.ui(api);ui.box.classList.add('split');round=a.step;finished=false;place();paint(tx().dirs);card()
   addEventListener('blur',stopTurn);document.addEventListener('visibilitychange',stopTurn)
   const cv=api.canvas;cv?.addEventListener('pointerdown',down);addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)
  },
  refresh(){if(!api||!ui)return;paint(tx().dirs);card()},
  stop(){
   stopTurn();removeEventListener('blur',stopTurn);document.removeEventListener('visibilitychange',stopTurn)
   clearTimeout(timer);drag=null;ui?.remove();ui=null
   api?.canvas?.removeEventListener('pointerdown',down);removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up)
  },
  draw(renderer,aspect,dt){
   dt=Math.min(.1,Math.max(0,dt||0));const still=K.reduce.matches||calmJourney();t+=dt
   if(!won&&api?.input){const x=api.input().x||0;heading+=x*dt*1.7}
   const off=Math.abs(wrap(heading-target))
   if(!won){
    hold=off<rad(9)?hold+dt:0
    if(hold>(drag?0.35:0.05))win()
   }
   if(won&&drawQiblaView){
    const cardBottom=cardEl.getBoundingClientRect().bottom
    const actionsTop=cardEl.nextElementSibling.getBoundingClientRect().top
    const center=Math.min(.76,Math.max(.42,(cardBottom+actionsTop)/(2*api.canvas.clientHeight)))
    if(drawQiblaView(aspect,center))return
   }
   show+=((won||round===0?1:0)-show)*Math.min(1,dt*3)
   kaaba.visible=show>.02;beam.material.opacity=.35*show*(won?1+.3*Math.sin(t*5):1);glow.material.opacity=.4*show
   mark.material.opacity=won?0:still?.9:.8+.18*Math.sin(t*4)
   if(!won){
    elapsed+=dt
    const near=off<rad(9)?'steady':off<rad(17)?'almost':off<rad(46)?'near':''
    const direction=wrap(target-heading)<0?'left':'right'
    const label=near==='steady'?L(qiblaHelp.steady):elapsed<2&&!near?tx().turn:
     (near?L(qiblaHelp[near])+' ':'')+L(qiblaHelp[direction])
    if(lastHint!==label){lastHint=tip.textContent=label}
    progress.style.setProperty('--closeness',String(1-off/PI))
   }
   arrow.rotation.y=-heading
   const dx=Math.sin(heading),dz=-Math.cos(heading),portrait=aspect<.85,back=10.6
   cam.fov=Math.max(54,2*Math.atan(.399/aspect)/rad(1))
   cam.position.set(-dx*back,portrait?6.7:4.6,-dz*back);cam.lookAt(0,.38,0)
   cam.setViewOffset(1000*aspect,1000,0,portrait?-129:-182,1000*aspect,1000)
   if(!won){
    // Camera-relative screen plane. The marker cannot disappear behind the floor.
    const height=api.canvas.clientHeight||720,width=api.canvas.clientWidth||height*aspect
    const top=cardEl.offsetTop+cardEl.offsetHeight+8
    const bottom=height-(width<420?88:18)
    const size=Math.max(90,Math.min(304,bottom-top,width*.71,height*.46))
    const center=Math.min(bottom-size/2,Math.max(top+size/2,height*.685))
    const depth=5,unit=2*depth*Math.tan(rad(cam.fov)/2)/height
    compass.position.set(0,((portrait?.629:.682)*height-center)*unit,-depth)
     .applyQuaternion(cam.quaternion).add(cam.position)
    compass.quaternion.copy(cam.quaternion);compass.rotateX(PI/2)
    compass.scale.setScalar(size*unit/6.8)
   }
   renderer.render(scene,cam)
  }
 }
}
