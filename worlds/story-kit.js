// Shared offline scenery. Each story owns its camera, input targets and one active page.
var storyScenes=window.storyScenes||(window.storyScenes={})
function makeStoryScene(T,build){
 const {PI,sin,cos,max,min,abs}=Math,tau=PI*2,clamp=x=>max(0,min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x))
 const V=T.Vector3,scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.1,145)
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const material=new Map(),shapes={},scripts=[],targets=[],used=new Set()
 const cube=shapes.cube=new T.BoxGeometry(),stone=shapes.stone=new T.DodecahedronGeometry(1),ball=shapes.ball=new T.SphereGeometry(1,14,10)
 const cone=shapes.cone=new T.ConeGeometry(1,1,9),pole=shapes.pole=new T.CylinderGeometry(1,1,1,12)
 const ring=shapes.ring=new T.TorusGeometry(1,.078,6,28)
 let seed=31,rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 const light=new T.DirectionalLight(0xffe8ae,2.1),ambient=new T.HemisphereLight(0xfff6e2,0xd4af95,1.74)
 light.position.set(-6,10,5);scene.add(light,ambient)
 const sky=new T.Mesh(new T.SphereGeometry(117,24,16),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{high:{value:new T.Color()},low:{value:new T.Color()}},
  vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir;uniform vec3 high,low;
   void main(){float a=smoothstep(-.20,.41,normalize(dir).y);
   gl_FragColor=vec4(mix(low,high,a),1.);
   #include <colorspace_fragment>
   }`
 }))
 scene.add(sky)
 const root=new T.Group();scene.add(root)
 let n=-1,k=0,t=0,age=0,last=null,aspect=1,height=720,aim=new V(),eye=new V(),look=new V(),pose=[],first=true
 function mat(c){
  if(c?.isMaterial)return c
  if(!material.has(c))material.set(c,typeof c==='string'&&c[0]==='!'?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.91}))
  return material.get(c)
 }
 function put(p,m,x=0,y=0,z=0,w=1,h=w,d=w){p.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m}
 const group=(p=root,...a)=>put(p,new T.Group(),...a)
 const shape=(p,g,c,...a)=>put(p,new T.Mesh(g,mat(c)),...a)
 const box=(p,c,...a)=>shape(p,cube,c,...a),orb=(p,c,...a)=>shape(p,ball,c,...a),rock=(p,c,...a)=>shape(p,stone,c,...a)
 const rod=(p,c,x,y,z,r,h)=>shape(p,pole,c,x,y,z,r,h,r)
 function beam(p,c,a,b,r){
  const v=new V(...b).sub(new V(...a)),mid=new V(...a).addScaledVector(v,.5)
  const m=rod(p,c,mid.x,mid.y,mid.z,r,v.length())
  m.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return m
 }
 const anim=fn=>scripts.push(fn)
 function halo(p,x,y,z,s,c=0xffdb60){
  const m=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,transparent:true,opacity:.76,depthWrite:false,blending:T.AdditiveBlending}))
  return put(p,m,x,y,z,s,s,1)
 }
 const pixels=new Uint8Array(64*64*4)
 for(let i=0;i<4096;i++){const a=clamp(1-Math.hypot(i%64-31.5,(i>>6)-31.5)/32);pixels.set([255,255,255,255*a*a],4*i)}
 const glow=new T.DataTexture(pixels,64,64);glow.needsUpdate=true;glow.magFilter=T.LinearFilter
 function view(y=2.15,dy=2.3,z=12,x=0,tx=0,tz=0){pose=[y,dy,z,x,tx,tz]}
 function colors(high=0x42bde4,low=0xffdf9b,power=1){
  sky.material.uniforms.high.value.set(high);sky.material.uniforms.low.value.set(low)
  scene.fog=new T.FogExp2(low,.019);light.intensity=power*2.1;ambient.intensity=.82+.92*power
 }
 function field(c=0xe8b874,y=0){return box(root,c,0,y-.16,0,100,.32,105)}
 function hills(c=0xb76c47,far=0x96614b){
  for(let i=0;i<20;i++){
   const x=(i%10-4.5)*6,z=i<10?-16:-27
   rock(root,i<10?c:far,x,-1,z,4+rnd()*6,3+rnd()*(i<10?5:12),5+rnd()*4)
  }
 }
 function palm(p,x,z,s=1,y=0){
  const g=group(p,x,y,z,s)
  rod(g,0x965532,0,1.27,0,.135,2.55)
  for(let i=0;i<8;i++){
   const a=group(g,0,2.5,0);a.rotation.y=i*2.4
   const leaf=rock(a,[0x12815d,0x56a84c,0x87bd44][i%3],.61,i%2?.29:.02,0,.93,.12,.32)
   leaf.rotation.z=i%2?.4:-.18
  }
  for(let j=0;j<3;j++)orb(g,0xbe6632,.22*cos(j*2),2.27,.22*sin(j*2),.15,.22,.16)
  return g
 }
 function house(p,x,z,s=1,lit=false,y=0){
  const g=group(p,x,y,z,s),sand=[0xf6c685,0xffdda3,0xf4aa72][Math.floor(rnd()*3)]
  box(g,sand,0,.92,0,2.4,1.84,1.94)
  box(g,0xb86b41,0,1.85,0,2.61,.18,2.08)
  box(g,0x75402e,0,.55,.99,.54,1.1,.09)
  for(const side of [-1,1])box(g,lit?'!#ffdd72':0x21555c,side*.76,1.1,.99,.39,.49,.1)
  if(rnd()>.55)orb(g,0x219e8a,0,1.91,0,.8,.74,.8)
  return g
 }
 // A single instanced draw per material and geometry for unanimated scenery.
 function batch(g){
  const sets=new Map();g.updateWorldMatrix(true,true)
  const back=g.matrixWorld.clone().invert()
  g.traverse(o=>{if(o.isMesh){const id=o.geometry.uuid+o.material.uuid;if(!sets.has(id))sets.set(id,[]);sets.get(id).push(o)}})
  for(const a of sets.values())if(a.length>1){
   const m=new T.InstancedMesh(a[0].geometry,a[0].material,a.length)
   a.forEach((o,i)=>{m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(back,o.matrixWorld));o.removeFromParent()});g.add(m)
  }
 }
 function village(lit=false,z=-7){
  const g=group()
  for(let i=-5;i<=5;i++)house(g,i*2.64,z-rnd()*2,.84+rnd()*.46,lit)
  for(let i=0;i<8;i++)palm(g,(i%2?-1:1)*(4+rnd()*9),z+1+rnd()*4,.7+rnd()*.7)
  batch(g);return g
 }
 function night(){
  colors(0x0c1545,0x484b8d,.34)
  const dust=group()
  for(let i=0;i<168;i++)rock(dust,'!#ffffdb',rnd()*68-34,rnd()*23-4,-16-rnd()*9,.019+rnd()*.039)
  batch(dust)
 }
 function star(p,x,y,z,s){
  const g=group(p,x,y,z,s),outline=new T.Shape()
  for(let i=0;i<10;i++){
   const a=i*PI/5,r=i%2?.49:1
   outline[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
  }
  outline.closePath()
  shapes.star??=new T.ExtrudeGeometry(outline,{depth:.15,bevelSegments:2,bevelSize:.06,bevelThickness:.08})
  shape(g,shapes.star,0xffbb16);shape(g,shapes.star,'!#fff295',0,.02,.17,.8)
  halo(g,0,0,-.15,4);return g
 }
 function moon(p,x,y,z,s){
  const g=group(p,x,y,z,s)
  orb(g,'!#fffadb',0,0,0,1)
  for(const [a,b,r] of [[-.4,.4,.17],[.38,-.28,.25],[-.45,-.22,.11]])orb(g,'!#e1e7d9',a,b,.87,r,r,.046)
  halo(g,0,0,0,4.7,0xb3dafa);return g
 }
 function sun(p,x,y,z,s){
  const g=group(p,x,y,z,s)
  orb(g,'!#ffdd57',0,0,0,.78)
  for(let i=0;i<12;i++){const a=i*PI/6;rock(g,'!#ffb025',sin(a)*1.06,cos(a)*1.06,0,.09,.22,.08).rotation.z=-a}
  halo(g,0,0,.4,5.1);return g
 }
 function flame(p,x,y,z,s){
  const g=group(p,x,y,z,s),parts=[]
  for(let i=0;i<12;i++){
   const a=group(g,cos(i*2.4)*.69,0,sin(i*2.4)*.49)
   shape(a,cone,'!#f25916',0,.94,0,.53,1.95,.52)
   shape(a,cone,'!#ffb720',0,.61,.12,.49,1.38,.48)
   orb(a,'!#ffef75',0,.3,.18,.37,.44,.37);parts.push(a)
  }
  halo(g,0,.7,1,4.8,0xff7b0c)
  anim(({time})=>parts.forEach((a,i)=>{a.scale.y=.92+.28*sin(time*4+i*3);a.rotation.z=.16*cos(time*3+i)}))
  return g
 }
 function water({x=0,z=0,y=0,w=70,d=76,amp=.16,dark=false}={}){
  const geo=new T.PlaneGeometry(w,d,44,46);geo.rotateX(-PI/2)
  const m=shape(root,geo,new T.MeshLambertMaterial({color:dark?0x09618a:0x22bcc7,flatShading:true,side:T.DoubleSide}),x,y,z)
  const a=geo.attributes.position
  let last=-1
  anim(({time})=>{
   if(time-last<.034)return
   last=time
   for(let i=0;i<a.count;i++)a.setY(i,amp*(.74*sin(a.getX(i)*1.14+time*1.75+a.getZ(i)*.34)+.45*cos(a.getZ(i)*1.37-time*1.72)))
   a.needsUpdate=true;geo.computeVertexNormals()
  })
  return m
 }
 function target(object,id,r,fn,ordered=false){
  const entry={object,id,r,fn,ordered,value:0}
  targets.push(entry);return entry
 }
 function progress(v,ids=[]){
  v=max(0,min(targets.length,Math.floor(v)||0))
  if(v<k||!v){used.clear();last=null;for(const a of targets)a.value=0}
  while(used.size<v){
   const saved=targets.find(x=>x.id===ids[used.size]&&!used.has(x))
   const a=saved||(last&&!used.has(last)?last:targets.find(x=>!used.has(x)))
   used.add(a);last=null
  }
  k=v
 }
 const screen=new V()
 function pick(x,y){
  last=null
  if(!Number.isFinite(x+y)||abs(x)>1||abs(y)>1)return null
  let best=Infinity
  for(const [i,a] of targets.entries()){
   if(used.has(a)||a.ordered&&i!==k)continue
   a.object.getWorldPosition(screen).project(cam)
   const d=Math.hypot((x-screen.x)*aspect,y-screen.y)
   if(d<best&&d<=max(49/height,a.r*2*cam.projectionMatrix.elements[5]/(2*cam.position.distanceTo(a.object.getWorldPosition(screen))))) {best=d;last=a}
  }
  return last?.id||null
 }
 function page(v){
  if(!Number.isInteger(v)||v<0||v===n)return
  n=v;age=0;seed=77+v;last=null;k=0;used.clear()
  const shared=new Set(Object.values(shapes)),base=new Set(material.values())
  root.traverse(o=>{
   if(o.isInstancedMesh)o.dispose()
   if(o.isMesh&&!shared.has(o.geometry))o.geometry.dispose()
   if(o.material&&!base.has(o.material))o.material.dispose()
  })
  root.clear();scripts.length=targets.length=0
  colors();view()
  build(n,{T,scene,root,group,shape,box,orb,rock,rod,beam,cone,pole,ring,ball,halo,light,ambient,view,colors,field,hills,palm,house,village,night,star,moon,sun,water,flame,batch,anim,target,rnd,smooth,clamp,sin,cos,PI,tau})
 }
 function draw(renderer,a,dt){
  if(n<0)page(0)
  aspect=a;height=renderer.domElement.clientHeight||720;dt=min(.1,max(0,dt||0))
  const still=reduce.matches
  age=still?60:age+dt;if(!still)t+=dt
  const [y,dy,z,x,tx,tz]=pose,portrait=a<.85,wide=a>1.8
  const scale=max(1,1.02/a),q=still||first?1:1-Math.exp(-dt*4.3)
  eye.set(tx+x*scale,y+dy*scale,tz+z*scale);aim.set(tx,y,tz)
  cam.position.lerp(eye,q);look.lerp(aim,q)
  first=false;cam.aspect=a;cam.fov=42
  if(wide)cam.setViewOffset(a,1,0,-.047,a,1)
  else if(cam.view?.enabled)cam.clearViewOffset()
  else cam.updateProjectionMatrix()
  cam.lookAt(look)
  const savedEye=window.storyWalk?.move(cam,look,dt,n)
  sky.position.copy(cam.position)
  const frame={time:t,age,dt,still,k,aspect,portrait,wide}
  for(const f of scripts)f(frame)
  for(const [i,a] of targets.entries()){
   a.value=used.has(a)?min(1,a.value+(still?1:dt*2)):0
   a.fn(smooth(a.value),frame,i)
  }
  renderer.render(scene,cam)
  if(savedEye)cam.position.copy(savedEye)
 }
 return {draw,page,progress,pick}
}

