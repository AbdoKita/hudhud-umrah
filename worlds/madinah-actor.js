// Prayer Journey 5–6. Character joints and prayer poses adapted from «أتوضأ وأصلي».
;(()=>{
 const K=prayerKit
 const HIP_Y=.675
 // Updated direction from Abdo: Mama and children have the same eyes and smile as in Wudu.
 const looks={
  mama:{robe:0x2f3f6e,trim:0x28375e,cover:0xf2b8c6,scale:1.15},
  boy:{robe:0xffffff,trim:0xfff9ef,cover:0xffffff,scale:1},
  girl:{robe:0xf08aa6,trim:0xdc7197,cover:0xffb6cb,scale:.96}
 }

 // A cached world.js can still batch curls into the head despite prayerCap.
 // On this private head only, discard rear curls and curls crossing the brim.
 // The face is centred at y=0, ears at z=0 and brows below the brim.
 function clearCap(T,head,brim){
  const matrix=new T.Matrix4(),color=new T.Color()
  head.traverse(part=>{
   if(!part.isInstancedMesh||part.geometry.type!=='SphereGeometry')return
   let kept=0
   for(let i=0;i<part.count;i++){
    part.getMatrixAt(i,matrix)
    const e=matrix.elements
    const top=e[13]+Math.hypot(e[1],e[5],e[9])
    if(e[14]<-.001||(e[13]>0&&top>brim))continue
    if(i!==kept){
     part.setMatrixAt(kept,matrix)
     if(part.instanceColor){part.getColorAt(i,color);part.setColorAt(kept,color)}
    }
    kept++
   }
   part.count=kept
  })
 }

 function makeCharacter(T,buildChild,id){
  const profile=id==='dad'?madinahDad:id==='mama'?familyCast.mama:players[id]
  const kind=id==='mama'?id:profile.gender==='girl'?'girl':'boy'
  const L=id==='dad'?{...looks.boy,scale:1.24,robe:0x278479,trim:0xe0b865}:looks[kind],root=new T.Group(),J={}
  root.name=id
  root.scale.setScalar(L.scale)
  const material=color=>new T.MeshStandardMaterial({color,roughness:.82})
  const skin=material(profile.skin),robe=material(L.robe),trim=material(L.trim),cover=material(L.cover),gold=material(0xf5bc55)
  function mesh(parent,geo,mat,x,y,z,sx=1,sy=1,sz=1){
   const m=new T.Mesh(geo,mat)
   m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m)
   return m
  }
  function joint(name,parent,x,y,z){
   const g=new T.Group()
   g.position.set(x,y,z);parent.add(g);J[name]=g
   return g
  }
  const ball=(parent,mat,r,x,y,z,sx=1,sy=1,sz=1)=>mesh(parent,new T.SphereGeometry(r,18,12),mat,x,y,z,sx,sy,sz)
  const limb=(parent,mat,len,r,y)=>mesh(parent,new T.CapsuleGeometry(r,len-2*r,4,10),mat,0,y,0)
  const pelvis=joint('pelvis',root,0,HIP_Y,0)
  ball(pelvis,robe,.16,0,0,0,1.12,.89,.94)
  // One continuous robe from the waist to the rug. Each row follows the bend
  // at the knees and the position of the heels, including intermediate frames.
  const sides=40,rows=[0,.15,.32,.5,.66,.8,.9,.94,.97,1]
  const fabric=new T.CylinderGeometry(1,1,1,sides,rows.length-1,true)
  // Order triangles by horizontal row so the gold trim runs around the hem.
  const triangles=[]
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<sides;j++){
   const a=i*(sides+1)+j,b=a+sides+1
   triangles.push(a,b,a+1,b,b+1,a+1)
  }
  fabric.setIndex(triangles)
  const strip=6*sides
  fabric.clearGroups()
  fabric.addGroup(0,7*strip,0)
  fabric.addGroup(7*strip,strip,1)
  fabric.addGroup(8*strip,strip,0)
  mesh(pelvis,fabric,[robe,kind==='boy'?trim:gold],0,0,0)
  const vertices=fabric.attributes.position
  vertices.setUsage(T.DynamicDrawUsage)
  let lastShape=''
  function drape(p){
   const y=p.P[1],hip=p.hipL[0],bend=p.knL[0]
   const shape=[y,hip,bend].join(',')
   if(shape===lastShape)return
   lastShape=shape
   const knee=-.31*Math.sin(hip),heel=knee-.285*Math.sin(hip+bend)
   const fold=Math.min(1,Math.max(0,bend/1.5))
   const sit=Math.max(0,Math.min(1,(.4-y)/.25))
   const clearance=kind==='boy'?.105*(1-fold):0
   const front=Math.max(.205,knee+.12*fold,heel+.18*(1-fold))
   const back=Math.max(.20,.14*fold-heel)
   for(const [i,t] of rows.entries()){
    const spread=t+fold*(Math.sin(t*Math.PI/2)-t)
    const reach=spread+sit*Math.sin(Math.PI*t)*.42
    const f=.155+(front-.155)*reach,b=.155+(back-.155)*spread
    const radius=.18+.063*spread+.012*fold
    for(let j=0;j<=sides;j++){
     const angle=j*Math.PI*2/sides,pleat=1+.016*Math.cos(angle*10)*t
     const x=radius*Math.sin(angle)*pleat
     const z=(f-b)/2+(f+b)*.5*Math.cos(angle)*pleat
     vertices.setXYZ(i*(sides+1)+j,x,.03*(1-t)-(y-clearance)*t,z)
    }
   }
   vertices.needsUpdate=true
   fabric.computeVertexNormals()
   fabric.computeBoundingSphere()
   if(kind==='boy')for(const foot of [J.ftL,J.ftR])foot.visible=fold<.3
  }
  const spine=joint('spine',pelvis,0,.02,0)
  mesh(spine,new T.CylinderGeometry(.17,.18,.34,28),robe,0,.105,0,1,1,.86)
  const chest=joint('chest',spine,0,.28,0)
  ball(chest,kind==='boy'?robe:cover,.155,0,-.028,0,1.15,.73,.87)
  const neck=joint('neck',chest,0,.05,0)
  mesh(neck,new T.CylinderGeometry(.077,.08,.12,16),kind==='boy'?skin:cover,0,.03,0)
  const head=joint('head',neck,0,.07,0)
  // Use the original Hudhud cast, including their eyes, smile, curls and veil.
  // Only the head of this fresh model joins the articulated prayer rig.
  const model=buildChild(id,{...profile,veil:'#'+L.cover.toString(16),prayerCap:kind==='boy'})
  model.root.removeFromParent()
  head.add(model.head)
  model.head.position.set(0,.165,0)
  model.head.scale.setScalar(kind==='mama'||id==='dad' ? .48 : .54)
  if(id==='dad')madinahBeard(model.head,(c,...args)=>ball(model.head,material(c),1,...args))
  if(kind==='boy'){
   const brim=.18
   clearCap(T,model.head,brim)
   mesh(model.head,new T.SphereGeometry(.44,36,18,0,Math.PI*2,0,1.49),cover,0,.158,.04,1,.86,1.015)
   mesh(model.head,new T.CylinderGeometry(.444,.438,.073,36),cover,0,.201,.04,1,1,1.015)
   mesh(model.head,new T.CylinderGeometry(.442,.442,.012,36),gold,0,brim,.04,1,1,1.015)
   for(let i=0;i<3;i++)ball(chest,gold,.014,0,-.015-i*.06,.149)
  }else{
   ball(chest,cover,.216,0,.006,-.027,1.08,.92,1)
   ball(chest,cover,.206,0,-.067,-.017,1.04,.72,1.04)
   ball(chest,gold,.023,0,-.116,.182)
  }
  for(const side of ['L','R']){
   const s=side==='L'?1:-1
   const sh=joint('sh'+side,chest,.184*s,-.01,0)
   limb(sh,robe,.30,.071,-.105)
   const el=joint('el'+side,sh,0,-.21,0)
   limb(el,robe,.255,.064,-.086)
   mesh(el,new T.CylinderGeometry(.064,.064,.022,18),kind==='boy'?trim:gold,0,-.145,0)
   const wa=joint('wa'+side,el,0,-.18,0)
   ball(wa,skin,.056,0,-.044,0,.86,1.14,.75)
   ball(wa,skin,.021,-s*.032,-.031,.029)
   const hip=joint('hip'+side,pelvis,.075*s,-.03,0)
   const knee=joint('kn'+side,hip,0,-.31,0)
   const foot=joint('ft'+side,knee,0,-.285,0)
   // Legs are fully inside the garment. Only the boy's standing feet are exposed.
   if(kind==='boy'){
    mesh(foot,new T.CylinderGeometry(.05,.048,.115,16),skin,0,.045,0)
    ball(foot,skin,.09,0,-.012,.04,.64,.46,1)
   }
  }
  return {root,J,drape}
 }


 const JOINTS = ['pelvis', 'spine', 'chest', 'neck', 'head',
   'shL', 'elL', 'waL', 'shR', 'elR', 'waR',
   'hipL', 'knL', 'ftL', 'hipR', 'knR', 'ftR'];

 // الوقفة العادية
 const STAND = {
   P: [0, HIP_Y, 0],
   shL: [0.02, 0, 0.1], shR: [0.02, 0, -0.1],
   elL: [-0.12, 0, 0], elR: [-0.12, 0, 0],
   hipL: [0, 0, 0.02], hipR: [0, 0, -0.02],
 };

 // بيكمّل الوضعية من الوقفة العادية
 function pose(over) {
   const p = { P: [...STAND.P] };
   for (const j of JOINTS) p[j] = [...(STAND[j] || [0, 0, 0])];
   for (const [k, v] of Object.entries(over || {})) p[k] = [...v];
   return p;
 }

 // ===== وضعيات الصلاة =====
 const SIT_LEGS = {
   // جلسة على الرجلين (الفخد لقدّام، والساق مطوية تحتها)
   P: [0, 0.15, -0.12],
   hipL: [-1.5, 0, 0.06], knL: [2.95, 0, 0], ftL: [-1.2, 0, 0],
   hipR: [-1.5, 0, -0.06], knR: [2.95, 0, 0], ftR: [-1.2, 0, 0],
 };

 const P = {
   stand: pose({}),
   takbir: pose({
     shL: [-1.28, 0, .74], elL: [-2.04, 0, 0], waL: [.18, 0, 0],
     shR: [-1.28, 0, -.74], elR: [-2.04, 0, 0], waR: [.18, 0, 0],
   }),
   qiyam: pose({
     head: [0.28, 0, 0], neck: [0.08, 0, 0],
     shL: [-.81, -1.24, .04], elL: [-1.49, 0, 0],
     shR: [-.94, 1.12, -.04], elR: [-1.70, 0, 0],
   }),
   ruku: pose({
     P: [0, HIP_Y, -0.07],
     spine: [1.42, 0, 0], neck: [-0.05, 0, 0], head: [0.15, 0, 0],
     shL: [-1.01, -0.12, -0.10], elL: [-0.09, 0, 0], waL: [0.08, 0, 0],
     shR: [-1.01, 0.12, 0.10], elR: [-0.09, 0, 0], waR: [0.08, 0, 0],
     hipL: [-0.08, 0, 0.02], hipR: [-0.08, 0, -0.02],
     ftL: [0.08, 0, 0], ftR: [0.08, 0, 0],
   }),
   itidal: pose({}),
   sujud: pose({
     P: [0, 0.38, -0.02],
     spine: [1.67, 0, 0], neck: [0.15, 0, 0], head: [0.24, 0, 0],
     shL: [-1.77, 0, .22], elL: [-.74, 0, 0], waL: [-.67, 0, 0],
     shR: [-1.77, 0, -.22], elR: [-.74, 0, 0], waR: [-.67, 0, 0],
     hipL: [-0.35, 0, 0.06], knL: [1.92, 0, 0], ftL: [-1.53, 0, 0],
     hipR: [-0.35, 0, -0.06], knR: [1.92, 0, 0], ftR: [-1.53, 0, 0],
   }),
   jalsa: pose({
     ...SIT_LEGS,
     spine: [0.05, 0, 0], head: [0.15, 0, 0],
     shL: [-0.35, 0, 0.1], elL: [-0.95, 0, 0], waL: [0.3, 0, 0],
     shR: [-0.35, 0, -0.1], elR: [-0.95, 0, 0], waR: [0.3, 0, 0],
   }),
 };
 P.sujud2 = P.sujud;
 // على الركب (وضعية في النص بين الوقوف والسجود)
 P.kneel = pose({
   P: [0, 0.4, -0.05],
   spine: [0.35, 0, 0], head: [0.25, 0, 0],
   shL: [-0.45, 0, 0.12], elL: [-0.3, 0, 0], shR: [-0.45, 0, -0.12], elR: [-0.3, 0, 0],
   hipL: [-0.15, 0, 0.06], knL: [1.62, 0, 0], ftL: [0.1, 0, 0],
   hipR: [-0.15, 0, -0.06], knR: [1.62, 0, 0], ftR: [0.1, 0, 0],
 });
 P.tashahhud = pose({ ...P.jalsa, head: [0.2, 0, 0] });
 P.taslimR = pose({ ...P.jalsa, neck: [0, -0.5, 0], head: [0.05, -0.55, 0] });
 P.taslimL = pose({ ...P.jalsa, neck: [0, 0.5, 0], head: [0.05, 0.55, 0] });
 // Pose interpolation from the source Rig. Holds keep each posture readable before moving on.
 class Rig{
  constructor(character){this.character=character;this.set(P.stand)}
  set(pose){
   this.frames=[];this.frame=null
   this.current=Object.fromEntries(Object.entries(pose).map(([joint,values])=>[joint,[...values]]))
   this.apply()
  }
  play(frames){
   this.frames=frames.slice()
   this.next()
  }
  next(){
   this.frame=this.frames.shift()
   this.elapsed=0
   this.from=Object.fromEntries(Object.entries(this.current).map(([joint,values])=>[joint,[...values]]))
  }
  update(dt){
   if(!this.frame)return true
   const [target,travel,hold]=this.frame
   this.elapsed+=dt
   const progress=travel?Math.min(1,this.elapsed/travel):1
   const ease=progress*progress*(3-2*progress)
   for(const [joint,values] of Object.entries(this.current)){
    for(let axis=0;axis<3;axis++)values[axis]=this.from[joint][axis]+(target[joint][axis]-this.from[joint][axis])*ease
   }
   this.apply()
   if(this.elapsed>=travel+hold)this.next()
   return !this.frame
  }
  apply(){
   const J=this.character.J,p=this.current
   J.pelvis.position.set(...p.P)
   for(const joint of JOINTS)J[joint].rotation.set(...p[joint])
   this.character.drape(p)
  }
 }

 // REVIEW: movement order and pauses from Sahih al-Bukhari 757 and Sahih Muslim 498.
 // Taslim to the right and left: Sahih Muslim 582.
 const poses={...P,rise:P.qiyam,taslim:P.taslimR}

 const calm=()=>K.reduce.matches||document.documentElement.classList.contains('a11yCalm')


 function doMove(rig,key,recitation){
  const speed=calm()?0:1
  const frames=[]
  if(key==='rise'||(key==='sujud'&&rig.current.P[1]>.5))frames.push([P.kneel,.52*speed,0])
  if(key==='taslim'){
   frames.push([P.taslimR,.54*speed,.65],[P.taslimL,.75*speed,.65],[P.jalsa,.46*speed,.12])
  }else{
   const travel=key==='sujud'||key==='sujud2'||key==='rise' ? .74 : .62
   frames.push([poses[key],travel*speed,recitation?0:key==='tashahhud'?1.65:1.08])
  }
  rig.play(frames)
 }

 // REVIEW: movement names and guidance (Sahih al-Bukhari 757, Sahih Muslim 498); taslim (Muslim 582).
 // Share the reviewed movement sequence without starting a scored prayer lesson.
 window.madinahActor=(T,buildChild,id)=>{
  const actor=makeCharacter(T,buildChild,id),rig=new Rig(actor)
  const read=pose({...SIT_LEGS,spine:[.14,0,0],head:[.31,0,0],
   shL:[-.62,-.25,.08],shR:[-.62,.25,-.08],elL:[-.83,0,0],elR:[-.83,0,0]})
  const drink=pose({...SIT_LEGS,head:[.12,0,0],shR:[-1.38,.26,0],elR:[-1.76,0,0],shL:[-.35,0,.1],elL:[-.95,0,0]})
  return {root:actor.root,update:dt=>rig.update(dt),hand:point=>actor.J.waR.getWorldPosition(point),
   set:key=>rig.set(key==='drink'?drink:key==='read'?read:poses[key]||P.stand),
   move:key=>doMove(rig,key,false)}
 }
})()

