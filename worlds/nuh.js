// An original, illustrative landscape. No people, external assets or changes to the shared renderer.
var storyScenes=window.storyScenes||(window.storyScenes={})
storyScenes.nuh=T=>{
 const scene=new T.Scene(), camera=new T.PerspectiveCamera(46,1,.12,190)
 const {PI,sin,cos,max,min,abs,pow}=Math, V=T.Vector3
 const mix=(a,b,s)=>a+(b-a)*s, clamp=x=>max(0,min(1,x)), smooth=t=>t*t*(3-2*t)
 let seed=741,random=()=>((seed=seed*16807%2147483647)/2147483647)
 const low=typeof mobile!=='undefined'&&mobile.lowPower
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
 const group=(parent,x=0,y=0,z=0)=>{
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
 }
 const paint=new T.MeshStandardMaterial({flatShading:true,roughness:.94,vertexColors:true,side:T.DoubleSide})
 const box=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0),round=new T.DodecahedronGeometry(1,0)
 const dome=new T.SphereGeometry(1,10,7)
 const cone=new T.ConeGeometry(1,1,8), cyl=new T.CylinderGeometry(1,1,1,9)
 const tint=new T.Color()
 // Bake static parts into one mesh per animated unit, with per-vertex colours.
 function bake(parent,fn,material=paint){
  const verts=[],colors=[],v=new V(),mat=new T.Matrix4(),rot=new T.Euler(),quat=new T.Quaternion()
  const pos=new V(),size=new V()
  function part(geo,color,x,y,z,w,h,d,rz=0,rx=0,ry=0){
   tint.set(color)
   mat.compose(pos.set(x,y,z),quat.setFromEuler(rot.set(rx,ry,rz)),size.set(w,h,d))
   const a=geo.attributes.position,idx=geo.index
   for(let i=0,n=idx?idx.count:a.count;i<n;i++){
    v.fromBufferAttribute(a,idx?idx.getX(i):i).applyMatrix4(mat)
    verts.push(v.x,v.y,v.z);colors.push(tint.r,tint.g,tint.b)
   }
  }
  function beam(c,a,b,w,h=w){
   const dir=new V(...b).sub(new V(...a)),len=dir.length()
   const e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(1,0,0),dir.normalize()))
   part(box,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,len,w,h,e.z,e.x,e.y)
  }
  fn(part,beam)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  const obj=new T.Mesh(geo,material);parent.add(obj);return obj
 }
 const sun=new T.DirectionalLight(0xffedc0,2.05),ambient=new T.HemisphereLight(0xfff5dc,0xd6bea1,1.68)
 sun.position.set(-7,11,5);scene.add(sun,ambient)
 const fogDay=new T.Color(0xffe5b3),fogDark=new T.Color(0x527084)
 scene.fog=new T.FogExp2(fogDay,.019)
 const sky=new T.Mesh(new T.SphereGeometry(140,24,12),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  uniforms:{storm:{value:0},dawn:{value:0}},
  vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 dir; uniform float storm,dawn;
  void main(){
   vec3 d=normalize(dir);
   float h=smoothstep(-.075,.37,d.y);
   vec3 day=mix(mix(vec3(1.,.74,.39),vec3(1.,.42,.18),dawn),vec3(.05,.52,.86),h);
   vec3 night=mix(vec3(.29,.48,.56),vec3(.018,.044,.12),h);
   float r=length(d-normalize(vec3(-.47,.19-.075*dawn,-1.)));
   vec3 glow=vec3(1.,.72,.22)*(.095/(r+.032)+1.8*(1.-smoothstep(.062,.066,r)));
   gl_FragColor=vec4(mix(day+glow,night,storm),1.);
   #include <colorspace_fragment>
  }`
 }))
 scene.add(sky)
 const cloudMat=new T.MeshLambertMaterial({flatShading:true}), clouds=group(scene)
 bake(clouds,p=>{
  for(let i=0;i<23;i++){
   const x=random()*94-47,z=-12-random()*35,y=7+random()*9
   for(let k=-2;k<=2;k++)p(dome,0xffffff,x+k*2.4,y+.2*(2-abs(k)),z,3.7,1+(2-abs(k))*.82,3)
  }
 },cloudMat)
 const lawn=group(scene),field=group(scene)
 function tree(p,x,y,z,s){
  p(dome,0x779831,x+.18*s,y+.023,z-.07*s,1.01*s,.016,.76*s)
  p(cyl,0x875034,x,y+.69*s,z,.14*s,1.38*s,.14*s)
  for(let i=0;i<3;i++)p(round,[0x167959,0x54a94d,0x94bd42][i],x+(i-1)*s*.34,y+(1.35+(i===1?.62:.2))*s,z+.2*i*s,.77*s,.87*s,.78*s)
 }
 bake(scene,p=>{
  for(let row=0;row<3;row++)for(let j=0;j<17;j++){
   const x=(j-8)*5+random()*3,z=-20-row*12+random()*5,h=(2.65+random()*3.8)*(1+.55*row)
   p(row?cone:dome,[0x63a85a,0x467c74,0x627e86][row],x,row?h*.27:-1.4,z,7+random()*5,h,7)
  }
  for(let i=0;i<28;i++){
   const x=(i%2?1:-1)*(14+random()*14)
   p(dome,i%3?0x84b443:0x569944,x,-.9,random()*27-12,7,2+random()*5,6)
  }
  p(box,0xa7c954,0,-.32,0,120,.55,100)
  for(let i=0;i<48;i++)tree(p,(i%2?1:-1)*(7+random()*11),0,random()*15-11,.48+random()*.74)
  for(let i=0;i<8;i++){
   const x=(i%2?1:-1)*(4+i*1.16),z=-9+random()*3,s=.82+random()*.52
   p(box,0xffd68f,x,.8*s,z,2.3*s,1.6*s,1.95*s)
   p(cone,i%3?0xbb5f38:0xd67739,x,2.09*s,z,2.05*s,1.14*s,1.89*s)
   p(dome,0x7da73b,x+.4,.018,z-.25,2.2*s,.026,1.66*s)
   p(box,0x804b34,x,.55*s,z+s,.56*s,1.1*s,.1)
   for(const sign of [-1,1])p(box,0x276161,x+sign*.77*s,.94*s,z+s,.37*s,.46*s,.08)
  }
 })
 bake(lawn,p=>{
  for(let i=0;i<15;i++)p(round,0xefd28b,sin(i*.48)*1.55,-.08,10-i*1.45,1.6,.15,1.9)
  for(let i=0;i<210;i++){
   const x=random()*20-10,z=random()*15-7
   if(abs(x)<2)continue
   p(ball,0x68ab39,x,.1,z,.09,.22,.06,.3)
   p(ball,[0xfff2b9,0xffac32,0xf27546][i%3],x,.31,z,.115,.1,.115)
  }
  tree(p,-5.2,0,1.8,1.7);tree(p,5.1,0,2.9,1.42)
 })
 bake(field,p=>{
  p(dome,0xeebf77,0,-.45,1,9.2,.56,8.5)
  p(dome,0xce9055,0,.045,0,5,.128,2.3)
  for(let i=0;i<65;i++){
   const x=(i%2?1:-1)*(5+random()*3)
   p(ball,0xbe8750,x,.1,random()*9-3,.1+random()*.3,.16,.22)
  }
 })
 const ship=group(scene), sections=[],planks=[],claimed=new Set(),ray=new T.Raycaster()
 // Curved clinker boards share the same cross-section as the frame and deck.
 const profile=(t,y)=>[t*(3.4+y*.56),y+pow(abs(t),3)*.76,(.47+y*.59)*(1-.88*pow(abs(t),3))]
 const timber=0x673520,gold=0xffc057
 bake(ship,(p,b)=>{
  for(let j=0;j<=12;j++){
   const t=j/6-1,[x,y,z]=profile(t,0),[X,Y,Z]=profile(t,1.68)
   for(const s of [-1,1]){
    b(timber,[x,y,z*s],[X,Y+.11,Z*s],.14,.18)
    b(0x984e29,[x,y,0],[x,y,z*s],.16)
   }
   if(j)b(0x713619,[x,y,0],[...profile(t-1/6,0).slice(0,2),0],.2)
  }
 })
 for(let n=0;n<5;n++){
  const unit=group(ship);sections.push(unit)
  bake(unit,(p,b)=>{
   for(let j=0;j<16;j++){
    const t=j/8-1,u=t+.125,[x,y,z]=profile(t,n*.34+.17),[X,Y,Z]=profile(u,n*.34+.17)
    for(const s of [-1,1]){
     b([0x833f26,0xb45829,0xcb7436,0xa84a22,0xe28a3b][n],[x,y,s*z],[X,Y,s*Z],.38,.19)
     if(n===4||n===1)b(n===4?gold:0x633121,[x,y+.15,s*(z+.154)],[X,Y+.15,s*(Z+.154)],.089,.13)
     if(n%2===0)p(ball,0xffca71,x,y,s*(z+.112),.041,.041,.042)
    }
    if(n===4)p(box,0xb46730,(X+x)/2,(Y+y)/2+.09,0,X-x+.04,.17,Z+z)
   }
   if(n<4)return
   for(const s of [-1,1]){
    p(box,timber,s*4.17,1.72,0,.27,2.16,.56,-s*.39)
    p(box,0xf5b349,s*4.59,2.76,0,.38,.24,.65,-s*.39)
   }
   p(box,0xc1793a,0,2.25,0,4.8,1.13,2.13)
   for(let i=-3;i<=3;i++){
    p(box,0x542e24,i*.655,2.34,1.08,.4,.5,.06)
    p(box,0xfbba57,i*.655,2.07,1.13,.48,.08,.15)
    p(box,0x7f3d24,i*.655+.316,2.31,1.1,.084,.945,.1)
   }
   for(const s of [-1,1]){
    p(box,0x127671,0,3.13,s*.64,5.44,.2,1.52,0,s*.35)
    p(box,0xffc560,0,2.87,s*1.37,5.51,.14,.13)
    for(let i=-2;i<=2;i++)p(box,timber,2.43*s,2.36,i*.35,.07,.5,.19)
   }
   p(cyl,0xf0ac47,0,3.35,0,.113,5.48,.113,PI/2)
  })
 }
 const plankG=new T.Group();scene.add(plankG)
 for(let i=0;i<5;i++){
  const mat=paint.clone()
  const board=bake(plankG,p=>{
   p(box,0xffb237,0,0,0,1.34,.16,.8)
   for(const s of [-1,1]){
    p(box,0xffed89,0,.079,s*.37,1.34,.055,.062)
    p(cyl,0x884017,s*.5,.09,0,.05,.03,.05)
   }
   for(let j=0;j<3;j++)p(box,0xcc7132,0,.084,(j-1)*.17,.65+j*.06,.018,.026)
  },mat)
  board.name='plank'+i;planks.push(board)
 }
 const ramp=bake(scene,(p,b)=>{
  for(let j=0;j<13;j++)p(box,0xcd8544,0,1.79-j*.135,1.26+j*.31,1.6,.135,.343,0,.407)
  for(const s of [-1,1])b(timber,[s*.72,1.78,1.2],[s*.72,.1,5.16],.13)
 })
 // Animal pairs have independent feet and opposite walking phases.
 const herd=group(scene), animals=[]
 function animal(type,i){
  const root=group(herd),body=group(root),feet=[]
  const camel=type===0,sheep=type===1
  const c=camel?(i?0xc67c39:0xe1a355):sheep?0xfff1d4:0xffdf88
  const h=camel?.75:sheep?.46:.27
  bake(body,p=>{
   p(round,c,0,h,0,.34,.32,.56)
   if(camel){
    p(round,c,0,h+.24,.05,.31,.32,.29)
    p(cyl,c,0,h+.32,-.56,.132,.91,.132,0,-.37)
   }
   if(sheep)for(let k=0;k<7;k++)p(ball,c,.18*cos(k*1.9),h+.11,.32*sin(k*1.9),.26,.3,.27)
   const y=h+(camel?.77:sheep?.19:.25),z=camel?-.75:-.45
   p(round,sheep?0x684230:c,0,y,z,.24,.23,.25)
   p(round,camel?0xffd58b:sheep?0x865a44:0xf28c24,0,y-.065,z-.21,.17,.104,.17)
   for(const s of [-1,1]){
    p(ball,0x251d21,s*.145,y+.04,z-.172,.051,.054,.053)
    if(type!==2)p(ball,sheep?0x73462d:c,s*.18,y+.17,z+.059,.069,.146,.063,-s*.58)
    else p(round,0xe99831,s*.28,.34,.09,.12,.23,.36)
   }
  })
  for(let k=0;k<(type===2?2:4);k++){
   const foot=bake(root,p=>{
    p(box,sheep?0x684230:c,0,-h*.47,0,.096,h*.9,.106)
    p(box,type===2?0xf58f20:0x532a21,0,-h*.89,-.035,.12,.11,.18)
   })
   foot.position.set(k%2?.15:-.15,h,type===2?0:k<2?.29:-.29);feet.push(foot)
  }
  root.scale.setScalar(type===2?.56:.85)
  animals.push({root,body,feet,i,type})
 }
 for(let type=0;type<3;type++)for(let j=0;j<2;j++)animal(type,j)
 const mountain=group(scene)
 bake(mountain,p=>{
  p(cone,0x8e664a,0,-4.7,0,11,9.46,9.5)
  p(dome,0xb18154,0,-1.35,0,5.9,1.62,4.2)
  p(dome,0x95b74b,0,-.63,0,5.64,.83,3.96)
  for(let i=0;i<32;i++){
   const a=i*2.39,r=4+random()*1.8
   p(ball,i%2?0xac764b:0xc18e61,r*cos(a),-1.32-random(),r*.76*sin(a),1.18,1.6,1.22)
   if(i%4===0)tree(p,4.2*cos(a),-.59,3.1*sin(a),.55)
  }
 })
 const seaGeo=new T.PlaneGeometry(110,104,low?68:112,low?72:114)
 seaGeo.rotateX(-PI/2)
 const points=seaGeo.attributes.position, seaColor=new T.BufferAttribute(new Float32Array(points.count*3),3)
 seaGeo.setAttribute('color',seaColor)
 const ocean=new T.Mesh(seaGeo,new T.MeshLambertMaterial({flatShading:true,vertexColors:true,side:T.DoubleSide}))
 scene.add(ocean)
 const seaDeep=new T.Color(0x075179),seaLight=new T.Color(0x13b6bd),foam=new T.Color(0xd5ffff)
 function wave(x,z,t){
  return sin(x*.86+z*.38+t*1.45)*.62+sin(z*1.06-t*1.29+x*.23)*.32+cos(z*.41+x*1.32+t*1.87)*.18
 }
 const drops=new T.BufferGeometry(),rainData=new T.BufferAttribute(new Float32Array((low?420:640)*6),3)
 for(let i=0;i<rainData.count;i+=2)rainData.setXYZ(i,random()*34-17,random()*22,random()*26-12)
 drops.setAttribute('position',rainData)
 const rain=new T.LineSegments(drops,new T.LineBasicMaterial({color:0xcbf4ff,transparent:true,depthWrite:false}))
 rain.frustumCulled=false;scene.add(rain)
 let rendererHeight=600,index=0,t=0,age=0,built=0,lastPick=null,dark=0,sea=-1,amp=.14,peak=-7,light=0
 const target=new V(),eye=new V(),focus=new V(),goal=new V(),dawn=new T.Color(0xfff7db),night=new T.Color(0x425974)
 const ready=[0,0,0,0,0]
 let lastWaveTime=-1
 function page(n){
  if(!Number.isInteger(n)||n<0||n>5||n===index)return
  index=n;age=0;lastPick=null
  lastWaveTime=-1
  if(n<3){sea=-1;amp=.14;dark=light=0;peak=-7}
  if(n===1){built=0;ready.fill(0);claimed.clear()}
 }
 function progress(k,ids=[]){
  k=min(5,max(0,Math.floor(Number(k)||0)))
  if(k<built){claimed.clear();ready.fill(0);built=0}
  while(claimed.size<k){
   const saved=ids[claimed.size]
   const pick=saved&&!claimed.has(saved)&&planks.some(p=>p.name===saved)?saved:lastPick&&!claimed.has(lastPick)?lastPick:planks.find(p=>!claimed.has(p.name)).name
   claimed.add(pick);lastPick=null
  }
  built=k
 }
 function pick(x,y){
  if(index!==1||built===5||!Number.isFinite(x)||!Number.isFinite(y)||abs(x)>1||abs(y)>1)return null
  ray.setFromCamera({x,y},camera)
  const hit=ray.intersectObjects(planks,false).find(h=>!claimed.has(h.object.name))
  if(hit)return lastPick=hit.object.name
  // Extend a small touch target to the nearest board, without overlapping a neighbour.
  let nearest=null,best=min(.15,46/(rendererHeight||600))
  for(const p of planks)if(!claimed.has(p.name)){
   const v=p.getWorldPosition(new V()).project(camera),d=max(abs(x-v.x)*camera.aspect,abs(y-v.y))
   if(d<best){best=d;nearest=p.name}
  }
  return lastPick=nearest
 }
 function draw(renderer,aspect,dt){
  dt=min(.1,max(0,dt||0));rendererHeight=renderer.domElement.clientHeight
  const still=reduced.matches,storm=index===3||index===4
  age+=dt
  if(!still)t+=dt
  const ease=still?1:1-Math.exp(-dt*3.6), slow=still?1:1-Math.exp(-dt*1.35)
  dark=mix(dark,storm?1:0,slow);light=mix(light,index===5?1:0,slow)
  sea=mix(sea,index===3?3.15:index===4?7.8:index===5?1.65:-1,still?1:1-Math.exp(-dt*(index===3?.72:index===5?.64:1.65)))
  amp=mix(amp,index===4?1.62:storm?.48:.16,slow)
  peak=mix(peak,index===5?6.3:-7,ease);mountain.position.y=peak
  mountain.visible=peak>-.5
  sky.material.uniforms.storm.value=dark;sky.material.uniforms.dawn.value=light
  scene.fog.color.copy(fogDay).lerp(fogDark,dark)
  cloudMat.color.copy(dawn).lerp(night,dark)
  clouds.position.set(sin(t*.07)*3,-dark*4.8,0)
  clouds.scale.set(1+dark*.25,1,1)
  sun.intensity=2.05-dark*1.23;ambient.intensity=1.66-dark*.19
  lawn.visible=index===0;field.visible=index===1||index===2
  ship.visible=index>0;herd.visible=ramp.visible=index===2
  plankG.visible=index===1; ocean.visible=sea>-.48
  ocean.position.y=sea
  if(ocean.visible&&(!low||t-lastWaveTime>=1/30||still&&lastWaveTime!==t)){
   lastWaveTime=t
   for(let i=0;i<points.count;i++){
    const x=points.getX(i),z=points.getZ(i),w=wave(x,z,t)
    points.setY(i,w*amp)
    tint.copy(seaDeep).lerp(seaLight,clamp(.44+.53*w+.13*sin(x*3+z))).lerp(foam,smooth(clamp((w-.68)*4)))
    seaColor.setXYZ(i,tint.r,tint.g,tint.b)
   }
   points.needsUpdate=seaColor.needsUpdate=true
   seaGeo.computeVertexNormals()
  }
  rain.visible=dark>.03
  if(rain.visible){
   rain.material.opacity=dark*.62
   for(let i=0;i<rainData.count;i+=2){
    let x=rainData.getX(i),y=rainData.getY(i)-(still?0:dt*14),z=rainData.getZ(i)
    if(y<0)y+=22
    rainData.setY(i,y);rainData.setXYZ(i+1,x+.092,y+.41,z)
   }
   rainData.needsUpdate=true
  }
  const float=max(.18,sea-.57+amp*wave(0,0,t)*.43),base=max(peak+.14,float)
  ship.position.set(0,base,0)
  ship.rotation.z=float===base&&sea>0?amp*.084*sin(t*1.38):0
  ship.rotation.x=float===base&&sea>0?amp*.075*cos(t*1.17):0
  for(let j=0;j<5;j++){
   const board=planks[j],unit=sections[j],narrow=aspect<.84
   if(index===1){
    if(j<built)ready[j]=min(1,ready[j]+(still?1:dt*1.95))
    const r=ready[j]
    unit.visible=r>0;unit.position.y=(1-smooth(r))*.83
    unit.scale.setScalar(max(.001,smooth(r)+.12*sin(PI*r)))
    board.visible=!claimed.has(board.name)
    board.position.set(narrow?(j<3?j-1:j-3.5)*1.66:(j-2)*1.68,.34,narrow?(j<3?3.1:4.72):3.29)
    board.material.emissive.setRGB(.4+.25*sin(t*3+j),.18,.015)
   }else{unit.visible=true;unit.position.y=0;unit.scale.setScalar(1)}
  }
  if(index===2)for(const a of animals){
   const u=still?.79-a.type*.31:((age*.085+.75-a.type*.29+1)%1),x=a.i?.386:-.386
   const z=8.6-u*7.52,step=sin(t*7.5+a.i*PI+a.type)
   a.root.position.set(x*(1+max(0,z-4.7)*.61),.14+clamp((5.2-z)/4)*1.75,z)
   a.root.scale.setScalar((a.type===2?.54:.84)*min(1,u*12,(1-u)*13))
   a.body.position.y=abs(step)*.06
   a.feet.forEach((leg,j)=>leg.rotation.x=step*(j===0||j===3?.38:-.38))
  }
  const portrait=aspect<.84
  const poses=[
   [2.8,3.5,11,0,2.15,-4],
   [0,7.2,11,0,portrait?.95:.64,portrait?1.15:1.64],
   [7.6,5.15,12,portrait?1.29:0,1.08,2.86],
   [5.8,base+4.6,11.6,0,base+1.45,0],
   [-6,base+2.93,12.2,0,base+1.3,0],
   [4.7,9.55,16,0,6.25,0]
  ]
  const [x,y,z,tx,ty,tz]=poses[index]
  const scale=portrait?min(2.2,.76/aspect):1
  goal.set(tx,ty,tz)
  eye.set(tx+(x-tx)*scale,ty+(y-ty)*scale,tz+(z-tz)*scale)
  const blend=camera.userData.seen?ease:1
  camera.userData.seen=true
  focus.lerp(goal,blend);camera.position.lerp(eye,blend)
  // Short landscape screens reserve the upper band for the narrator.
  const wide=aspect>1.8
  camera.aspect=aspect;camera.fov=mix(camera.fov,portrait?58:wide&&index===1?51:46,blend)
  if(wide)camera.setViewOffset(aspect,1,0,index===1?-.092:-.062,aspect,1)
  else if(camera.view?.enabled)camera.clearViewOffset()
  else camera.updateProjectionMatrix()
  camera.lookAt(focus)
  const savedEye=window.storyWalk?.move(camera,focus,dt,index)
  sky.position.copy(camera.position)
  renderer.render(scene,camera)
  if(savedEye)camera.position.copy(savedEye)
 }
 return {draw,page,progress,pick}
}

