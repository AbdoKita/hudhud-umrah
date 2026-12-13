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
 let time=0
 return (renderer,aspect,page,dt)=>{
  time+=dt
  const [x,y,z,cx,cy,cz]=cameras[page]
  camera.aspect=aspect;camera.fov=aspect<1?68:49;camera.updateProjectionMatrix()
  camera.position.set(x+Math.sin(time*.2)*.32,y,z+(page>=3&&aspect<1?2:0))
  camera.lookAt(cx,cy,cz);sky.position.copy(camera.position)
  water.visible=page>=3
  rings.forEach((m,i)=>{
   const r=(time*.35+i/4)%1
   m.scale.set(1.6*r,1.1*r,1);m.position.y=.146*Math.sqrt(1-.76*r*r);m.material.opacity=1-r
  })
  renderer.render(scene,camera)
 }
}
