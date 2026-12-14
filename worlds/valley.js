// A self-contained Three.js landscape. Created only when Hakim's story is opened.
function makeValley(T){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(53,1,.08,180)
 scene.background=new T.Color('#ffdcac')
 scene.fog=new T.FogExp2('#ffd9ac',.019)
 scene.add(new T.HemisphereLight(0xfff5d9,0xf3baa1,1.8))
 const sun=new T.DirectionalLight(0xffe0b4,2.25);sun.position.set(25,30,-10);scene.add(sun)
 let seed=222
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const sky=new T.Mesh(new T.SphereGeometry(128,32,18),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;
   void main(){
    vec3 d=normalize(v);float h=max(d.y,0.);
    vec3 c=mix(vec3(1.,.68,.37),vec3(.08,.50,.80),smoothstep(.02,.58,h));
    float r=length(d-normalize(vec3(.13,.21,-1.)));
    c+=vec3(1.,.73,.27)*(.13/(r+.05)+1.8*(1.-smoothstep(.064,.068,r)));
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 }))
 scene.add(sky)
 const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.96,flatShading:true})
 const sand=new T.Mesh(new T.PlaneGeometry(210,200),mat('#f4c587'))
 sand.rotation.x=-Math.PI/2;scene.add(sand)
 // Faceted banks recede in overlapping strata, leaving a path down the centre.
 for(let layer=0;layer<3;layer++)for(const side of [-1,1]){
  const geo=new T.PlaneGeometry(1,1,12,40),v=geo.attributes.position
  for(let i=0;i<v.count;i++){
   const u=v.getX(i)+.5,z=(v.getY(i)+.5)*97-78
   const ridge=1-Math.abs(2*u-1)
   const x=side*(3+Math.sin(z*.25+side)*1.6+u*22+layer*10+rand())
   const y=ridge*(7+layer*4+3*Math.sin(z*.32+side*3+layer)+rand()*3)-.6
   v.setXYZ(i,x,y,z)
  }
  geo.computeVertexNormals()
  const material=mat(['#c68a61','#a06962','#805768'][layer]);material.side=T.DoubleSide
  scene.add(new T.Mesh(geo,material))
 }
 const stone=new T.DodecahedronGeometry(1,0)
 const rockMats=['#c28255','#885244','#dca66c','#f7d09d'].map(mat)
 function rock(x,z,size){
  const a=new T.Mesh(stone,rockMats[Math.floor(rand()*4)])
  a.position.set(x,0,z);a.rotation.set(rand(),rand()*4,rand());a.scale.set(size,.65*size,.9*size)
  scene.add(a)
 }
 for(let i=0;i<104;i++)rock((rand()>.5?1:-1)*(2.3+rand()*7),rand()*37-26,.12+rand()**3*2)
 for(let i=0;i<55;i++)rock((rand()-.5)*7,rand()*28-20,.025+rand()*.12)
 const water=new T.Group();scene.add(water)
 const source=new T.Mesh(new T.SphereGeometry(1,48,20),new T.MeshStandardMaterial({color:'#37ccce',emissive:'#055d68',roughness:.22}))
 source.scale.set(1.8,.14,1.24);water.add(source)
 const rings=[]
 for(let i=0;i<4;i++){
  const m=new T.Mesh(new T.RingGeometry(.967,1,54),new T.MeshBasicMaterial({color:'#e4fffe',transparent:true}))
  m.rotation.x=-Math.PI/2;water.add(m);rings.push(m)
 }
 for(let i=0;i<18;i++){const a=i*.37;rock(Math.sin(a)*1.95,Math.cos(a)*1.4,.18+rand()*.18)}
 const cameras=[[0,3.5,11,0,2,-12],[-3,7,5,1,1,-16],[3,4,3,-1,1,-12],[0,2.4,4.2,0,.15,0],[0,3,5,0,.25,0]]
 // Two ridges, a dotted trail and a moving bead of light. No historical figures.
 const path=new T.Group();scene.add(path)
 const bead=new T.SphereGeometry(1,12,10)
 function glow(p,c,r){
  const a=new T.Mesh(bead,new T.MeshBasicMaterial({color:c}));a.scale.setScalar(r);p.add(a);return a
 }
 const cursor=glow(path,'#fff9d1',.218)
 cursor.material.depthTest=false;cursor.renderOrder=3;cursor.material.transparent=true
 const halo=new T.Mesh(new T.RingGeometry(.27,.333,32),new T.MeshBasicMaterial({color:'#ffe25b',side:T.DoubleSide}))
 path.add(halo);halo.material.depthTest=false;halo.material.transparent=true;halo.renderOrder=2
 const trail=Array.from({length:25},()=>glow(path,'#ffe3a9',.048))
 const hills=[]
 for(const d of [-1,1]){
  const g=new T.Group();path.add(g);hills.push(g)
  for(let i=0;i<13;i++){
   const a=new T.Mesh(stone,rockMats[i%4])
   const s=i===0?1:.33+.47*rand()
   a.scale.set(1.32*s,.92*s,s);a.rotation.y=i
   a.position.set(i===0?0:1.17*Math.cos(i),0,i===0?0:.99*Math.sin(i))
   g.add(a)
  }
 }
 const drops=Array.from({length:32},(_,i)=>glow(water,i%2?'#acfcff':'#66dfea',.045))
 const v=new T.Vector3()
 let time=0
 return (renderer,aspect,page,dt)=>{
  const {t,wet,reduce}=hajar.frame(dt)
  if(!reduce)time+=dt
  const [x,y,z,cx,cy,cz]=cameras[page]
  camera.aspect=aspect;camera.fov=aspect<1?68:49;camera.updateProjectionMatrix()
  camera.position.set(x+Math.sin(time*.2)*.32,y,z+(page>=3&&aspect<1?2:0))
  camera.lookAt(cx,cy,cz)
  path.visible=page===2
  if(page===2){
   const span=aspect<1?2.38:Math.min(5.2,aspect*2.82)
   const dist=aspect<1?5.45/aspect:8.75
   camera.position.set(0,dist*.37,dist);camera.lookAt(0,1.21,0)
   camera.updateMatrixWorld()
   const y=u=>.45+.72*Math.pow(Math.abs(2*u-1),3)
   const x=u=>span*(2*u-1)
   for(let i=0;i<2;i++){
    hills[i].position.x=x(i)
    v.set(x(i),aspect<1?1.41:1.73,0).project(camera)
    hajar.anchor(i?'hj-marwa':'hj-safa',v.x,v.y)
   }
   for(const [i,b] of trail.entries()){
    const u=i/24
    b.position.set(x(u),y(u),0);b.material.depthTest=false;b.material.transparent=true;b.renderOrder=1
    b.material.color.set(u<=t?'#70ffdb':'#fff0b9')
   }
   cursor.position.set(x(t),y(t)+.18,0)
   halo.position.copy(cursor.position);halo.quaternion.copy(camera.quaternion);halo.scale.setScalar(1+.14*Math.sin(time*5))
  }
  sky.position.copy(camera.position)
  water.visible=page>=3&&wet>0
  water.scale.setScalar(wet*(2-wet))
  if(page===3&&!wet){
   camera.updateMatrixWorld();v.set(0,0,0).project(camera);hajar.anchor('hjSource',v.x,v.y)
  }
  if(water.visible)for(const [i,b] of drops.entries()){
   const h=(i*.169+time*1.21)%1,r=h*(.35+(i%6)*.107)
   b.position.set(r*Math.sin(i*17),.1+h*(1-h)*(1.52+i%5*.29),r*Math.cos(i*17))
   b.scale.setScalar(.055*(1-h))
  }
  rings.forEach((m,i)=>{
   const r=(time*.35+i/4)%1
   m.scale.set(1.6*r,1.1*r,1);m.position.y=.146*Math.sqrt(1-.76*r*r);m.material.opacity=1-r
  })
  renderer.render(scene,camera)
 }
}
