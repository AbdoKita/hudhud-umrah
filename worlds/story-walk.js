// The story guide uses a transparent portrait. Keep the original full figure for family cards.
if(prophetsWorld.narrator==='fitra/characters/series/grandpa-reda.webp'){
 prophetsWorld.narrator='fitra/characters/series/grandpa-reda-portrait.webp'
}
// Only active while a story is showing. Uses Umrah's own joystick without touching its save or controls.
window.storyWalk=(()=>{
 const game=$('game'),controls=$('controls'),choices=$('choices'),canvas=$('world')
 const reset=document.createElement('button')
 reset.id='storyCenter';reset.className='chip'
 reset.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5"/></svg>'
 controls.append(reset)
 const held=new Set(),codes=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight']
 let shown=false,lastCamera=null,lastPage=-1,gesture=null,x=0,z=0,yaw=0,tilt=0,stride=0,returning=false
 const limit=(a,b,c)=>Math.max(b,Math.min(a,c))
 const homePose=()=>{x=z=yaw=tilt=stride=0;returning=false;gesture=null;held.clear()}
 function layout(){
  const story=game.classList.contains('story')&&!game.hidden
  const show=story&&!game.classList.contains('valley')&&choices.querySelectorAll('button').length===1&&!choices.querySelector('.s-verse,.s-words,.noor')
  if(shown!==show){homePose();if(story||(!active&&!game.classList.contains("prayerActive")))controls.hidden=!show}
  shown=show
  game.classList.toggle('canExplore',show)
  if(show){
   controls.hidden=false
   const label=tr('إعادة الكاميرا إلى البداية')
   reset.title=label;reset.setAttribute('aria-label',label)
   $('stick').title=tr('اسحب لتلتفت • تحرّك بالعصا أو الأسهم')
  }else $('stick').removeAttribute('title')
 }
 const observer=new MutationObserver(layout)
 observer.observe(game,{attributes:true,attributeFilter:['class','hidden']})
 observer.observe(choices,{childList:true})
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 const available=()=>shown&&!pop.open&&!document.hidden&&game.classList.contains('story')
 reset.onclick=()=>{held.clear();returning=true}
 addEventListener('keydown',e=>{
  if(!available()||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.code==='Home'){e.preventDefault();reset.click();return}
  if(!codes.includes(e.code))return
  held.add(e.code);e.preventDefault()
 })
 addEventListener('keyup',e=>held.delete(e.code))
 const release=()=>{held.clear();gesture=null}
 addEventListener('blur',release);document.addEventListener('visibilitychange',release)
 new MutationObserver(()=>{if(pop.open)release()}).observe(pop,{attributes:true,attributeFilter:['open']})
 // Wait for pointer-up to distinguish looking around from collecting an object.
 canvas.addEventListener('pointerdown',e=>{
  if(!available())return
  e.stopImmediatePropagation()
  if(gesture||e.button!==0)return
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,angle:yaw,pitch:tilt,drag:false}
  canvas.setPointerCapture(e.pointerId)
 },true)
 canvas.addEventListener('pointermove',e=>{
  const g=gesture
  if(!g||g.id!==e.pointerId||!available())return
  const dx=e.clientX-g.x,dy=e.clientY-g.y
  if(Math.hypot(dx,dy)<8&&!g.drag)return
  g.drag=true;returning=false
  yaw=limit(g.angle+dx*.004,-.83,.83)
  tilt=limit(g.pitch+dy*.0036,-.36,.36)
 },true)
 canvas.addEventListener('pointerup',e=>{
  const g=gesture
  if(!g||g.id!==e.pointerId)return
  gesture=null
  if(available()&&!g.drag&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<9)storyPlayer.tapAt(e)
 },true)
 for(const event of ['pointercancel','lostpointercapture'])canvas.addEventListener(event,e=>{
  if(gesture?.id===e.pointerId)gesture=null
 })
 const base=new THREE.Vector3(),right=new THREE.Vector3(),front=new THREE.Vector3()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function move(camera,focus,dt,page){
  if(!available())return
  if(lastCamera!==camera||lastPage!==page){homePose();lastCamera=camera;lastPage=page}
  const key=(a,b)=>Number(held.has(a)||held.has(b))
  const dx=joyX+key('KeyD','ArrowRight')-key('KeyA','ArrowLeft')
  const dz=joyY+key('KeyW','ArrowUp')-key('KeyS','ArrowDown')
  if(storyPlayer.walkStep(Math.max(0,dz)*dt*.94))return
  const length=Math.hypot(dx,dz)
  if(length>.07){
   returning=false
   const step=dt*.39/Math.max(length,1)
   const oldX=x,oldZ=z
   x=limit(x+(dx*Math.cos(yaw)-dz*Math.sin(yaw))*step,-.35,.35)
   z=limit(z+(dz*Math.cos(yaw)+dx*Math.sin(yaw))*step,-.24,.53)
   stride+=Math.hypot(x-oldX,z-oldZ)*19
  }
  if(returning){
   const q=reduced.matches?0:Math.exp(-dt*10)
   x*=q;z*=q;yaw*=q;tilt*=q;stride*=q
   if(Math.abs(x)+Math.abs(z)+Math.abs(yaw)+Math.abs(tilt)<.0008)homePose()
  }
  if(!x&&!z&&!yaw&&!tilt)return
  base.copy(camera.position)
  const reach=base.distanceTo(focus)
  front.subVectors(focus,base).normalize()
  right.crossVectors(front,camera.up).normalize()
  camera.position.addScaledVector(front,reach*z).addScaledVector(right,reach*x*Math.min(1,camera.aspect))
  if(!reduced.matches)camera.position.y+=.031*Math.sin(stride*2)
  camera.lookAt(focus)
  camera.rotateY(yaw);camera.rotateX(tilt)
  return base
 }
 return {move}
})()

