// An interactive, locally rendered house. One persistent scene, rig and renderer.
storyScenes.wudu=(T,{child,batch,paint,shade})=>{
 const V=T.Vector3,scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.025,65)
 const {PI,sin,cos}=Math,TAU=2*PI,clamp=T.MathUtils.clamp
 const simple=matchMedia('(prefers-reduced-motion: reduce)')
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,16,12),plane=new T.PlaneGeometry(),mats=new Map(),cyls=new Map()
 const group=(p,x=0,y=0,z=0)=>{const o=new T.Group();o.position.set(x,y,z);p.add(o);return o}
 const plants=group(scene),vases=group(scene),room=group(scene),sink=group(scene),path=group(scene)
 function mesh(p,g,c,x,y,z,w=1,h=1,d=1){
  if(typeof c==='string'&&!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.76}))
  const a=new T.Mesh(g,mats.get(c)||c)
  a.position.set(x,y,z);a.scale.set(w,h,d);p.add(a);return a
 }
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,cube,c,x,y,z,w,h,d)
 const ball=(p,c,x,y,z,w,h=w,d=w)=>mesh(p,sphere,c,x,y,z,w,h,d)
 function cyl(p,c,x,y,z,r,h,b=r,n=28){
  const key=r/b+'-'+n
  if(!cyls.has(key))cyls.set(key,new T.CylinderGeometry(r/b,1,1,n))
  return mesh(p,cyls.get(key),c,x,y,z,b,h,b)
 }
 function tube(p,c,pts,r){
  const curve=new T.CatmullRomCurve3(pts.map(pt=>new V(...pt)))
  return mesh(p,new T.TubeGeometry(curve,24,r,10),c,0,0,0)
 }
 const ring=(p,c,x,y,z,r,s)=>mesh(p,new T.TorusGeometry(r,s,8,44),c,x,y,z)
 const flat=(p,c,x,y,z,w,d)=>{const m=mesh(p,plane,c,x,y,z,w,d);m.rotation.x=-PI/2;return m}
 const basic=(color,props)=>new T.MeshBasicMaterial({color,...props})
 const shadow=shade('#482035',.53),glow=shade('#fff0a5',.57)
 const wood='#a1502a',dark='#642d25',gold='#eca534',sand='#ffdda1',ivory='#fff6d8',mint='#0b897c',navy='#154266'
 scene.background=new T.Color('#ffeecb')
 scene.add(new T.HemisphereLight(0xfff7e5,0xffe0d9,1.72))
 const sun=new T.DirectionalLight(0xffedcc,2.12);sun.position.set(-5,8,4);scene.add(sun)
 const rim=new T.DirectionalLight(0xb6faff,1.28);rim.position.set(2,3,-6);scene.add(rim)
 function textile(draw,w=512,h=512,repeat=1){
  const map=paint(w,h,draw);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(repeat,repeat)
  return new T.MeshStandardMaterial({map,roughness:.86})
 }
 function star(c,x,y,r,color,n=8){
  c.fillStyle=color;c.beginPath()
  for(let i=0;i<n*2;i++){const a=PI*i/n,s=r*(i%2?.57:1);c.lineTo(x+s*sin(a),y-s*cos(a))}
  c.closePath();c.fill()
 }
 const tile=textile(c=>{
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const x=128*i,y=128*j
   c.fillStyle=(i+j)%2?'#0b827f':'#147478';c.fillRect(x,y,128,128)
   c.strokeStyle='#a9dfc9';c.lineWidth=3;c.strokeRect(x+2,y+2,124,124)
   star(c,x+64,y+64,60,'#a5ebe0');star(c,x+64,y+64,52,'#125366')
   star(c,x+64,y+64,31,'#eeba61');star(c,x+64,y+64,19,'#fff2bd')
   for(let d of [-1,1])for(let e of [-1,1])star(c,x+64+d*47,y+64+e*47,14,'#46b59e',4)
  }
 },512,512,3)
 const rug=textile((c,w,h)=>{
  c.fillStyle='#9d3340';c.fillRect(0,0,w,h)
  for(const [pad,color,r] of [[8,'#ee9152',9],[24,'#ffe2a6',4],[76,'#ffcf83',6],[88,'#5a2a42',8]]){
   c.strokeStyle=color;c.lineWidth=r;c.strokeRect(pad,pad,w-pad*2,h-pad*2)
  }
  for(let x=50;x<w;x+=52)for(let y=50;y<h;y+=52){
   if(x<80||x>w-80||y<80||y>h-80)star(c,x,y,21,'#ffc376',4)
   else star(c,x,y,7,'#cc4b45',4)
  }
  for(let y of [278,645,1012]){
   for(const [r,k] of [[162,'#501f41'],[153,'#ec995e'],[139,'#175263'],[106,'#258b81'],[83,'#ffc77b'],[59,'#9d3340'],[33,'#fff2ad']])star(c,w/2,y,r,k)
  }
 },512,1280)
 const floor=textile((c,w,h)=>{
  for(let i=0;i<12;i++)for(let j=0;j<4;j++){
   const x=i*w/12,y=j*h/4
   c.fillStyle=['#df9656','#df995a','#efaf69','#ed9f5e'][(i*13+j)%4]
   c.fillRect(x,y,w/12,h/4);c.strokeStyle='#97503080';c.strokeRect(x,y,w/12,h/4)
   for(let k=0;k<7;k++){c.strokeStyle='#8b411324';c.beginPath();c.ellipse(x+22,y+57,2+k*2,10+9*k,.02,0,TAU);c.stroke()}
  }
 },512,512,2)
 flat(room,floor,0,0,6,13,17)
 flat(room,rug,0,.012,6.6,3.32,8.3)
 box(room,'#ffcc8c',0,3,-.88,13,6,.25)
 box(room,ivory,0,3,2.37,10,1.6,.4).position.y=5.38
 function plant(p,x,y,z,s){
  const a=group(p,x,y,z);a.scale.setScalar(s)
  flat(a,shadow,0,.005,0,1.93,1.6)
  cyl(a,'#d86332',0,.31,0,.39,.59,.27);cyl(a,'#ff985a',0,.61,0,.426,.12)
  cyl(a,dark,0,.677,0,.35,.015)
  for(let h of [.17,.42])cyl(a,'#ffbe70',0,h,0,.309+(h-.17)*.22,.034)
  for(let i=0;i<18;i++){
   const leaf=group(a,0,.57,0);leaf.rotation.y=i*2.4
   const f=.58+.34*cos(i*3.1)
   ball(leaf,['#2b9962','#62bf63','#00765d'][i%3],0,.4+f*.4,f*.42,.133,.45+f*.2,.086).rotation.x=f
  }
 }
 function arch(p,x,y,z,r,c){
  const a=group(p,x,y,z)
  for(const [size,col] of [[r,c],[r+.18,gold],[r+.28,dark]]){
   mesh(a,new T.TorusGeometry(size,.079,8,56,PI),col,0,0,0)
   for(const d of [-1,1])cyl(a,col,d*size,-y/2,0,.082,y)
  }
  for(const d of [-1,1])for(const h of [0,.16,y-.16,y])box(a,gold,d*(r+.14),h-y,0,.52,.084,.48)
 }
 function lamp(p,x,y,z,s){
  const a=group(p,x,y,z);a.scale.setScalar(s)
  cyl(a,dark,0,1.32,0,.023,2.05)
  cyl(a,basic('#fff8ac'),0,0,0,.19,.56,.19,8)
  for(const d of [-1,1]){
   cyl(a,gold,0,d*.358,0,d>0?.053:.268,.17,d>0?.268:.053,8)
   ball(a,gold,0,d*.48,0,.053,.09,.053)
  }
  for(let j=0;j<8;j++)cyl(a,wood,.19*sin(j*PI/4),0,.19*cos(j*PI/4),.014,.6)
  mesh(a,plane,glow,0,0,.25,1.43,1.43)
 }
 // Recessed tiled wash alcove with a sunlit garden window.
 mesh(room,plane,tile,0,1.87,-.743,6.9,3.74)
 for(const h of [.14,2.68,3.7])box(room,gold,0,h,-.694,9,.08,.07)
 const sky=basic('#a5eafa')
 const windowG=group(room,0,1.95,-.64)
 box(windowG,sky,0,.55,0,1.68,1.16,.02)
 mesh(windowG,new T.CircleGeometry(.84,48),sky,0,1.12,0)
 for(let i=0;i<9;i++){
  const x=.18*(i-4),h=.3+.21*cos(i)
  box(windowG,i%2?'#ffdda8':'#ffba86',x,h/2,.022,.19,h,.055)
  ball(windowG,i%2?'#80c76b':'#52a579',x,.06,.08,.2,.2+.08*sin(i),.09)
 }
 for(let x of [-.84,-.43,0,.43,.84])box(windowG,wood,x,.56,.1,.045,1.16,.05)
 for(let j=0;j<9;j++){
  const a=group(windowG,0,1.12,.12);a.rotation.z=j*PI/8
  box(a,wood,.42,0,0,.84,.035,.04)
 }
 mesh(windowG,new T.TorusGeometry(.85,.055,8,32,PI),wood,0,1.12,.1)
 for(const h of [0,1.12])box(windowG,wood,0,h,.1,1.85,.09,.14)
 for(const d of [-1,1]){
  box(room,'#fcd396',d*3.4,2.29,2.33,3.48,4.58,.38)
  box(room,'#e8be8e',d*4.92,2.85,6.6,.25,5.7,16)
  box(room,wood,d*4.73,.44,6.6,.15,.88,15)
  box(room,dark,d*4.63,.89,6.6,.13,.09,15)
  box(room,wood,d*3.2,.14,2.57,3.1,.28,.14)
  plant(plants,d*1.68,.01,.18,.74);lamp(room,d*1.45,2.65,.33,.85)
  plant(vases,d*2.33,.01,3,.91);lamp(room,d*2.16,3.6,2.89,1.25)
  const a=group(room,d*4.7,0,6.88);a.rotation.y=-d*PI/2
  for(const x of [-1.88,1.88]){
   const b=group(a,x,1.3,0)
   box(b,sky,0,1.16,0,2.04,2.4,.04)
   mesh(b,new T.CircleGeometry(1,32),sky,0,2.36,0)
   arch(b,0,2.36,.12,1.03,wood)
   box(b,wood,0,0,.09,2.63,.14,.29)
   for(let i=-3;i<=3;i++)ball(b,i%2?'#4baf75':'#90ce6a',i*.28,.19,.08,.23,.23+.13*cos(i),.08)
   for(let i=-1;i<=1;i++)box(b,wood,i*.54,1.18,.115,.04,2.36,.05)
   for(let h of [1.14,2.35])box(b,wood,0,h,.12,2.25,.055,.06)
  }
 }
 // Curved plaster around the arch, leaving a real opening.
 const archFace=new T.Shape();archFace.moveTo(-1.69,4.7);archFace.lineTo(-1.69,2.76)
 archFace.absarc(0,2.76,1.69,PI,0,true);archFace.lineTo(1.69,4.7)
 mesh(room,new T.ShapeGeometry(archFace),'#fcd396',0,0,2.52)
 arch(room,0,2.76,2.62,1.52,wood)
 for(let i=0;i<20;i++)ball(room,gold,1.665*cos(i*PI/19),2.76+1.665*sin(i*PI/19),2.717,.042)
 // Bookcase, cushions, floor lamp and a low table with dates and a teapot.
 const shelf=group(room,3.46,0,3.01)
 box(shelf,dark,0,1.35,0,1.67,2.7,.49)
 for(let j=0;j<5;j++){
  box(shelf,wood,0,.28+j*.53,.19,1.84,.09,.48)
  for(let i=0;i<10;i++)box(shelf,[mint,'#ce4743',sand,'#7c4a8b',navy][(i+j)%5],i*.15-.68,.52+j*.53,.27,.136,.38+.06*sin(i*j),.21)
 }
 plant(shelf,0,2.75,0,.43)
 const couch=group(room,-3.64,0,6.9);couch.rotation.y=PI/2
 flat(couch,shadow,0,.02,0,6.6,3)
 box(couch,dark,0,.31,0,4.92,.38,1.5)
 box(couch,'#006861',0,.95,-.55,4.92,1.25,.49)
 for(let i=-2;i<=2;i++){
  ball(couch,mint,i*.91,.63,.12,.775,.21,.77)
  const pillow=ball(couch,i%2?'#ea7350':'#ffbb44',i*.91,1.16,-.077,.47,.48,.225)
  pillow.rotation.z=i*.15;ball(couch,ivory,i*.91,1.16,.143,.062,.062,.016)
 }
 for(const d of [-1,1])box(couch,mint,d*2.43,.73,0,.28,.86,1.6)
 const table=group(room,3.03,0,6.18)
 flat(table,shadow,0,.02,0,2.53,2.45)
 cyl(table,wood,0,.4,0,.34,.75,.53,8);cyl(table,gold,0,.75,0,.94,.11,.94,12)
 cyl(table,wood,0,.83,0,.96,.09,.96,12)
 cyl(table,ivory,-.21,.92,.28,.36,.1,.29)
 for(let i=0;i<11;i++)ball(table,dark,-.21+.19*sin(i),.99,.28+.19*cos(i),.06,.05,.084)
 ball(table,mint,.23,1.12,-.29,.3,.24,.28);ball(table,gold,.23,1.36,-.29,.19,.056,.19)
 ring(table,mint,.48,1.18,-.29,.159,.031)
 tube(table,mint,[[.16,1.06,-.29],[-.08,1.1,-.29],[-.24,1.35,-.29]],.047)
 for(let j=0;j<3;j++){
  const a=group(room,0,.022,4.5+j*2.52);a.rotation.y=-.38
  for(let i=0;i<4;i++)flat(a,shade('#ffef98',.33),i*.64-1.84,0,0,.86,5.9)
 }
 batch(room);batch(plants);batch(vases)

 // Wheel-thrown ceramic basin and a brass mixer with a working lever.
 const brass=new T.MeshStandardMaterial({color:'#ffbd52',metalness:.22,roughness:.25})
 const enamel=new T.MeshStandardMaterial({color:'#fffdf3',roughness:.18})
 const vessel=group(sink,0,0,.16)
 flat(vessel,shadow,0,.024,0,2.88,1.89)
 box(vessel,dark,0,.382,-.15,1.61,.733,1.03)
 for(let i=-7;i<=7;i++)box(vessel,wood,i*.103,.37,.37,.094,.69,.04)
 for(let y of [.1,.642])box(vessel,gold,0,y,.4,1.61,.027,.024)
 box(vessel,'#ffe6b9',0,.745,-.073,1.88,.14,1.35)
 const profile=[[.002,.8],[.33,.806],[.49,.88],[.58,1.035],[.578,1.066],[.553,1.08],[.53,1.066],[.46,.952],[.32,.884],[.08,.854],[.001,.853]]
 mesh(vessel,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64),enamel,0,0,.024)
 ring(vessel,brass,0,1.066,.024,.568,.009).rotation.x=PI/2
 cyl(vessel,'#5c4849',0,.855,.024,.066,.01)
 cyl(vessel,brass,0,1.143,-.5,.069,.66)
 tube(vessel,brass,[[0,1.405,-.5],[0,1.63,-.456],[0,1.705,-.25],[0,1.62,-.024],[0,1.51,0]],.055)
 for(const h of [.862,1.38])cyl(vessel,brass,0,h,-.5,.096,.065)
 cyl(vessel,brass,0,1.51,0,.07,.086)
 cyl(vessel,dark,0,1.47,0,.052,.013)
 const handle=group(vessel,0,1.32,-.5)
 ball(handle,brass,0,0,0,.097)
 cyl(handle,brass,.145,0,0,.031,.285).rotation.z=-PI/2
 ball(handle,mint,.306,0,0,.104,.078,.078)
 ring(handle,brass,.306,0,0,.088,.015)
 plant(vessel,-.688,.814,-.376,.33)
 for(const d of [0,1,2])box(vessel,d===1?ivory:'#65d4ce',.71,.865+d*.084,-.29,.36,.082,.51)
 const stream=group(vessel,0,1.46,0)
 const aqua=basic('#66e5ff',{transparent:true,opacity:.67,depthWrite:false})
 const foam=basic('#efffff')
 cyl(stream,aqua,0,-.3,0,.034,.605,.023,12)
 cyl(stream,foam,-.012,-.3,.022,.005,.6,.003,6)
 const spray=Array.from({length:18},()=>ball(stream,aqua,0,0,0,.012))
 const ripples=[0,1,2].map(()=>{const r=ring(stream,aqua,0,-.586,0,.12,.006);r.rotation.x=-PI/2;return r})
 const marker=basic('#ffe052'),markerGlow=basic('#fff9c4')
 for(let i=0;i<7;i++){
  const a=group(path,0,.042,2.02+i*.84)
  for(const d of [-1,1])box(a,marker,d*.096,0,0,.267,.024,.069).rotation.y=-d*.61
 }
 const destination=ring(path,markerGlow,0,.04,1.65,.56,.03);destination.rotation.x=-PI/2
 const grandpa=child('grandpa-reda',familyCast['grandpa-reda'],false,true)
 scene.add(grandpa.root);grandpa.root.position.set(-1.42,0,4.72);grandpa.root.rotation.y=.54
 const heroes={}
 function makeKid(id,practice){
  const info=players[id],a=child(id,info,practice,true)
  scene.add(a.root)
  if(!practice)return a
  a.root.scale.setScalar(1)
  a.arms.forEach(arm=>arm.visible=false)
  a.hands=[-1,1].map(d=>{
   const h=group(a.root),arm=group(a.root),palm=group(h)
   const bone=ball(arm,info.skin,0,0,0,.074,.16,.075)
   const upper=ball(arm,info.skin,0,0,0,.083,.15,.082)
   const shirt=info.dress||(id==='adam'?'#079270':'#177fc2')
   const sleeve=ball(arm,shirt,0,0,0,.101,.13,.105)
   ball(palm,info.skin,0,0,0,.084,.089,.041)
   for(let i=0;i<4;i++)ball(palm,info.skin,(i-1.5)*.039,.087+.01*sin(i),0,.021,.061+.014*sin(i),.024)
   ball(palm,info.skin,-d*.077,.027,0,.028,.064,.029).rotation.z=d*.61
   batch(palm)
   const shoulder=new V(d*.281,1.102,0)
   function link(m,u,v){
    m.position.lerpVectors(u,v,.5);m.scale.y=u.distanceTo(v)*.5+.039
    m.quaternion.setFromUnitVectors(up,new V().subVectors(v,u).normalize())
   }
   return (hand,elbow,twist,angle=0)=>{
    link(upper,shoulder,elbow);link(bone,elbow,hand)
    link(sleeve,shoulder,shoulder.clone().lerp(elbow,.48))
    h.position.copy(hand);h.rotation.set(angle,0,twist)
   }
  })
  for(const [j,leg] of a.legs.entries()){
   for(let i=0;i<5;i++)ball(leg,info.skin,(i-2)*.034*(j?1:-1),-.512,.159,.023,.034,.058-i*.005)
  }
  return a
 }
 const up=new V(0,1,0),ray=new T.Raycaster(),focus=new V(),eye=new V()
 const tray=group(scene,.06,.006,1)
 flat(tray,shadow,0,0,0,1.72,1.25)
 cyl(tray,ivory,0,.015,0,.61,.04,.55,48).scale.z*=.75
 cyl(tray,aqua,0,.042,0,.572,.016,.552,48).scale.z*=.74
 const border=ring(tray,mint,0,.06,0,.59,.023)
 border.rotation.x=-PI/2;border.scale.y=.75
 const bubble=group(scene)
 for(let i=0;i<24;i++)ball(bubble,i%3?aqua:foam,0,0,0,.008)
 let api,hero,model,stage=0,near=false,time=0,stride=0,elapsed=0,lean=0,goal,guide,points=[],fraction=0,holding=null,flash=0
 let enabled=false,action,caption,gauge,ghost,tracer,dot,arrow,lever,footnote,mainButton,bar,fountain,noise,voiceLine
 let otherEar=false,promptDelay=0,committed=false,returning=false,freeLook=0,cool=0,viewKey='',lastShape=''
 const pouring=()=>stage>3&&stage<=14
 function waterAudio(){
  const on=enabled&&(pouring()!==fountain)&&sound&&!document.hidden&&!pop.open
  if(!on){if(noise){noise.stop();noise.disconnect();noise=null}return}
  if(noise||!ctx)return
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
  const buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=buf.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*(.88+.12*sin(i*.0008))
  src.buffer=buf;src.loop=true;filter.type='bandpass';filter.frequency.value=1450;filter.Q.value=.55
  gain.gain.value=.038;src.connect(filter).connect(gain).connect(ctx.destination);src.start();noise=src
 }
 // The same coordinates drive the physical pose, finger guide and droplets.
 const line=(a,b,f)=>new V(...a).lerp(new V(...b),f)
 function pose(t){
  const side=stage===8||stage===12?-1:1
  switch(stage){
   case 4:return new V((t-.5)*.61,1.055+.04*sin(t*PI),.457)
   case 5:case 6:return line([-.25,.995,.495],[0,stage===5?1.418:1.51,.495],t)
   case 7:return new V(-.135*sin(TAU*t),1.829-.52*t,.507)
   case 8:case 9:return line([side*.69,1.32,.452],[side*.394,.822,.259],t)
   case 10:return new V(0,1.66+.493*sin(t*PI),.52*cos(PI*t))
   case 11:return new V((otherEar?1:-1)*(.42+.052*sin(t*PI)),1.414+.248*t,.178)
   case 12:case 13:return line([side*.155,.124,.342],[side*.155,.248,.092],t)
  }
 }
 function gesture(t){
  const k=stage,side=k===8?-1:1
  for(const [i,set] of model.hands.entries()){
   const d=i?1:-1
   let hand=new V(d*.36,.645,.084),elbow=new V(d*.358,.874,.03),roll=d*3.05,tilt=0
   if(k===4){
    hand.set(d*.13,1.055,.408);elbow.set(d*.373,.899,.18);roll=-d*.31;tilt=.32
   }else if((k===5||k===6)&&(!i||k===6&&t>.87)){
    const r=i?(t-.87)/.13:t
    hand.copy(pose(r));hand.x+=i?.107:-.035;hand.y-=.064
    elbow.set(d*(.39-.11*r),.84+.23*r,.283);roll=d*.49;tilt=.09
   }else if(k===7||k===10||k===11){
    if(k===7)hand.set(d*.207,1.735-.37*t,.438)
    if(k===10){hand.copy(pose(t));hand.x=d*.173}
    if(k===11)hand.set(d*.434,1.33+.174*(otherEar===!!i?t:0),.203)
    elbow.set(d*(k===10?.537:.447),hand.y-.323,hand.z*.63)
    roll=d*.23;tilt=k===10?PI*t:0
   }else if(k===8||k===9){
    if(d===side){hand.set(d*.59,1.176,.386);elbow.set(d*.394,.822,.259);roll=-d*.55}
    else{hand.copy(pose(t));hand.x-=side*.102;hand.z+=.083;elbow.set(d*.135,.91,.315);roll=d*1.38}
   }
   set(hand,elbow,roll,tilt)
  }
  for(const [i,leg] of model.legs.entries()){
   const raised=k===12+i
   leg.position.set((i?1:-1)*(raised?.155:.13),.59,0)
   leg.rotation.x=raised?-.244:0
  }
  model.head.rotation.x=(k===5||k===6)?.16*t:k===10?.11:0
 }

 let washes=0
 const passes=()=>stage===10||stage===11?1:3
 function counter(){
  if(!wash())return
  footnote.replaceChildren()
  const total=passes(),i=Math.min(washes+1,total),count=document.createElement('b')
  // "1 of 3" in words: a slash fraction reads backwards in Arabic (Claude).
  const value=english?i+' of '+total:digits(i)+' من '+digits(total)
  count.id='wCount';count.dir=english?'ltr':'rtl';count.textContent=value
  count.dataset.current=i;count.dataset.total=total
  count.setAttribute('aria-label',api.t(total===3?'washCount':'wipeCount')+' '+count.textContent)
  footnote.append(count,api.t('slide'))
 }
 const wash=()=>stage>=4&&stage<=13
 const tapStage=()=>stage===3||stage===14
 function ui(){
  const {L,t,root}=api
  root.dataset.step=stage
  $('controls').hidden=stage!==0
  caption.textContent=L(prayerCopy.titles[stage])
  voiceLine=stage===0&&near?16:stage
  guide.textContent=api.line(voiceLine)
  $('wListen').title=t('listen');$('wListen').setAttribute('aria-label',t('listen'))
  gauge.textContent=stage>0?(english?stage+' of 15':digits(stage)+' من '+digits(15)):'';gauge.style.direction=english?'ltr':'rtl'
  gauge.hidden=!stage
  bar.hidden=!stage
  Array.from(bar.children).forEach((el,i)=>{el.className=i<stage-1||stage===15?'past':i===stage-1?'current':''})
  const label=stage===0?(near?'go':'walk'):stage===1?'ready':stage===2?'name':stage===15?'home':''
  mainButton.hidden=!label
  mainButton.innerHTML=label?icon(stage===0&&!near?'feet':stage===15?'home':'play')+t(label):''
  if(stage===15)mainButton.innerHTML=icon('book')+jt('finish')
  $('wAgain').hidden=stage!==15;$('wAgain').textContent=t('repeat')
  lever.hidden=!tapStage()||!!fountain;lever.setAttribute('aria-label',t('tap'))
  action.hidden=!wash()
  footnote.hidden=!!label
  footnote.textContent=t(tapStage()?'tap':'slide');counter()
  $('wMedal').hidden=stage!==15
  $('wMedal').lastChild.textContent=t('win')
  api.read(voiceLine)
  lastShape=''
 }
 function change(n,previous=0){
  washes=Number.isInteger(previous)&&n>=4&&n<=13&&n!==10&&n!==11&&previous>=0&&previous<3?previous:0
  stage=n;model.ankles(n===12||n===13);committed=false;elapsed=fraction=flash=0;holding=null;returning=false;goal=null
  otherEar=false;promptDelay=0;freeLook=0;fountain=false;api.root.classList.remove("hint","success")
  if(n===0){hero.root.position.set(0,0,8.52);hero.root.rotation.y=PI;near=false}
  if(n===15){api.mark();chime([523,659,784,1047])}
  api.save(stage,washes);ui();waterAudio()
 }
 function next(){
  if(stage===15){api.finish();return}
  if(stage===0&&!near){goal={x:0,z:1.72};return}
  chime([659,879]);change(stage+1)
 }
 function wrong(){
  if(committed||elapsed<.3||cool>0)return
  cool=2.3;promptDelay=3.7
  guide.textContent=api.line(17)
  if(!wash())guide.textContent=api.line(voiceLine)
  api.read(wash()?17:voiceLine)
  api.root.classList.add('hint')
 }
 function point(v){
  const p=v.clone().project(cam)
  return {x:(p.x+1)*width/2,y:(1-p.y)*height/2}
 }
 const on=(el,p)=>{el.style.transform='translate3d('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px,0) translate(-50%,-50%)'}
 function project(){
  if(tapStage()){
   const tip=handle.localToWorld(new V(.306,0,0))
   on(lever,point(tip))
   return
  }
  if(!wash())return
  if(!lastShape){
   points=Array.from({length:41},(_,i)=>point(pose(i/40).add(model.root.position)))
   const d=points.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join(' ')
   for(const node of tracer.querySelectorAll('path'))node.setAttribute('d',d)
   lastShape=d
  }
  const f=returning?1-fraction:fraction,a=points[Math.round(f*40)]
  on(dot,a);on(arrow,points[returning?0:40])
  const i=returning?0:40,j=returning?3:37
  arrow.firstChild.style.transform='rotate('+Math.atan2(points[i].y-points[j].y,points[i].x-points[j].x)+'rad)'
  $('wWet').style.strokeDashoffset=1-f
  ghost.hidden=committed||!!holding||simple.matches
  if(!ghost.hidden){
   const t=(time%2.3)/2.3
   ghost.style.opacity=String(Math.min(1,sin(t*PI)*1.9))
   on(ghost,points[Math.round(40*(returning?1-t:t))])
  }
 }
 function travel(x,y,start=false){
  if(committed||!points.length)return
  let nearest=-1,dist=Infinity
  const r=clamp(Math.min(width,height)*.119,37,63)
  for(let i=0;i<=40;i++){
   const p=points[returning?40-i:i],d=Math.hypot(x-p.x,y-p.y)
   if(d<dist){dist=d;nearest=i/40}
  }
  const here=points[Math.round((returning?1-fraction:fraction)*40)]
  if(dist>r||start&&Math.hypot(here.x-x,here.y-y)>r+8){if(start)wrong();return false}
  if(nearest>fraction){
   fraction=nearest;flash=.38
   if(fraction>=.92){
    if(stage===11&&!otherEar){otherEar=true;lastShape='';fraction=0;holding=null;chime([739]);return true}
    if(stage===10&&!returning){returning=true;fraction=0;chime([739]);return true}
    fraction=1;committed=true;holding=null;flash=washes+1<passes() ? .42 : .68
    if(washes+1<passes())api.save(stage,washes+1)
    else api.save(stage+1,0)
    chime([659+washes*62,831+washes*62])
    api.root.classList.add('success')
   }
  }
  return true
 }
 function down(e){
  if(!enabled||pop.open||e.button!==0||holding||committed)return
  const x=e.clientX,y=e.clientY
  if(wash()){
   if(!travel(x,y,true))return
  }else if(stage!==0){wrong();return}
  holding={id:e.pointerId,x,y,look:freeLook};api.canvas.setPointerCapture(e.pointerId)
 }
 function move(e){
  if(!holding||holding.id!==e.pointerId)return
  if(wash())travel(e.clientX,e.clientY)
  else if(!stage)freeLook=clamp(holding.look+(e.clientX-holding.x)*.003,-.62,.62)
 }
 function release(e){
  if(!holding||holding.id!==e.pointerId)return
  const g=holding;holding=null
  if(e.type!=='pointerup')return
  if(wash()){travel(e.clientX,e.clientY);return}
  if(!stage&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<9){
   ray.setFromCamera({x:2*e.clientX/width-1,y:1-2*e.clientY/height},cam)
   const v=ray.ray.intersectPlane(new T.Plane(up,0),new V())
   if(v&&v.z<10)goal={x:clamp(v.x,-1.12,1.12),z:clamp(v.z,1.65,9)}
   else goal={x:0,z:1.72}
  }
 }
 function walk(dt){
  const pos=hero.root.position,control=api.input()
  let x=control.x,z=-control.y
  if(Math.hypot(x,z)>.08)goal=null
  if(goal){
   x=goal.x-pos.x;z=goal.z-pos.z
   const m=Math.hypot(x,z)
   if(m<.075){goal=null;x=z=0}
   else{x/=m;z/=m}
  }
  const len=Math.hypot(x,z),moving=len>.08
  if(moving){
   const s=dt*2.42/Math.max(1,len)
   const nz=clamp(pos.z+s*z,1.62,9.4),edge=nz<3.56?1.04:1.96
   let nx=clamp(pos.x+s*x,-edge,edge)
   if(nz>4.09&&nz<5.32)nx=Math.max(nx,-1.18)
   stride+=Math.hypot(nx-pos.x,nz-pos.z)*4.71
   pos.set(nx,0,nz)
   const d=Math.atan2(x,z)-hero.root.rotation.y
   hero.root.rotation.y+=Math.atan2(sin(d),cos(d))*(1-Math.exp(-15*dt))
   freeLook*=Math.exp(-4*dt)
  }
  lean+=((moving?1:0)-lean)*(1-Math.exp(-12*dt))
  const a=sin(stride)*lean
  hero.legs[0].rotation.x=hero.arms[1].rotation.x=a*.58
  hero.legs[1].rotation.x=hero.arms[0].rotation.x=-a*.58
  hero.body.position.y=Math.abs(a)*.054
  const arrived=pos.z<2.31&&Math.abs(pos.x)<.96
  if(near!==arrived){near=arrived;ui();if(near)chime([660,884])}
 }
 let width=1,height=1
 function draw(renderer,aspect,dt){
  if(!enabled)return
  time+=dt;elapsed+=dt;cool-=dt;flash=Math.max(0,flash-dt)
  if(promptDelay>0&&(promptDelay-=dt)<=0){guide.textContent=api.line(voiceLine);api.root.classList.remove('hint')}
  if(committed&&!flash){
   api.root.classList.remove('success')
   if(wash()&&washes+1<passes()){
    washes++;committed=false;fraction=elapsed=0;holding=null
    promptDelay=0;guide.textContent=api.line(stage);api.root.classList.remove('hint')
    counter()
   }else change(stage+1)
  }
  const canvas=api.canvas
  width=canvas.clientWidth;height=canvas.clientHeight
  const tall=aspect<1.15,f=returning?1-fraction:fraction
  vases.visible=!stage;plants.visible=!wash()
  sink.visible=true
  hero.root.visible=stage===0||stage===15
  model.root.visible=wash();tray.visible=stage===12||stage===13
  path.visible=grandpa.root.visible=!stage
  if(!stage){
   walk(dt)
   grandpa.arms[1].rotation.z=2.12+.22*sin(time*3)
   grandpa.head.rotation.y=.17*sin(time)
   path.children.forEach((p,i)=>{p.visible=i===7||2.02+i*.84<hero.root.position.z-.3})
   destination.scale.setScalar(1+.068*sin(time*3))
  }
  if(stage===15){
   hero.root.position.set(0,0,1.44);hero.root.rotation.y=.07
   hero.body.position.y=.01*sin(time*2)
   hero.arms.forEach(a=>a.rotation.x=0);hero.legs.forEach(a=>a.rotation.x=0)
  }
  sink.position.x=wash()?-1.22:0
  if(wash()){
   model.root.position.set(.06,0,.84);gesture(f)
  }
  bubble.visible=wash()&&(flash>0||!!holding)
  if(bubble.visible){
   bubble.position.copy(pose(f)).add(model.root.position)
   bubble.children.forEach((p,i)=>{
    const t=(i*.279+time*1.71)%1
    p.position.set(.153*cos(i*23)*t,.093*sin(i*14)-.18*t*t,.1+.036*sin(i))
    p.scale.setScalar(.019*(1-t))
   })
  }
  handle.rotation.z+=((pouring()!==fountain?.72:0)-handle.rotation.z)*Math.min(1,dt*13)
  stream.visible=pouring()!==fountain;waterAudio()
  if(stream.visible){
   spray.forEach((p,i)=>{
    const t=(time*1.97+i*.1456)%1
    p.position.set(.14*t*cos(i*2),-.563+.39*t*(1-t),.14*t*sin(i*2))
    p.scale.y=.01+.01*t
   })
   ripples.forEach((p,i)=>{p.scale.setScalar(.01+2*((time*.83+i/3)%1))})
  }
  const pos=hero.root.position
  let fov=45
  if(!stage){
   const dist=tall?5.08:3.39
   eye.set(pos.x*.72+(tall?1.06:.6)+dist*sin(freeLook),tall?3.08:2.68,pos.z+dist*cos(freeLook))
   focus.set(pos.x*.72-(tall?.25:.07),1.02,pos.z-1.76);fov=tall?59:52
  }else if(stage===15){
   eye.set(.16,1.49,1.44+(tall?4.18:3.25));focus.set(0,1.08,1.44);fov=47
  }else if(!wash()){
   eye.set(1.33,1.95,tall?3.24:2.64);focus.set(0,1.235,0)
   fov=tall?52:42
  }else if(stage>=12){
   const s=stage===12?-1:1
   eye.set(.06+s*.92,.75,2.22);focus.set(.06+s*.121,.185,1.065);fov=tall?45:34
  }else if(stage===10){
   eye.set(2.22,1.96,1.22);focus.set(.06,1.647,.84);fov=tall?52:39
  }else{
   const side=stage===8?-1:stage===9?1:0
   const y=stage===4?1.188:side?1.177:stage===11?1.56:stage===7?1.548:1.39
   eye.set(.06+side*.65,y+.23,side?3.48:3.21);focus.set(.06+side*.255,y,1.07)
   fov=tall?(side?52:49):40
  }
  const shape=[stage,width,height].join()
  if(viewKey!==shape){
   viewKey=shape;lastShape=''
   cam.aspect=aspect
   // Keep the full stroke inside a child's reach on narrow screens.
   const fullWidth=stage===10?1.48:stage>=12?1.1:1.68
   cam.fov=wash()&&tall?Math.max(fov,2*Math.atan(fullWidth/(2*aspect*eye.distanceTo(focus)))*180/PI):fov
   const offset=tall?Math.max(0,($('wCoach').getBoundingClientRect().bottom-(stage?95:70))/2):0
   cam.setViewOffset(width,height,0,-offset,width,height)
  }
  cam.position.copy(eye);cam.lookAt(focus);cam.updateMatrixWorld()
  project()
  renderer.render(scene,cam)
 }

 function start(a){
  api=a;enabled=true;viewKey='';lean=stride=cool=0
  for(const previous of Object.values(heroes))previous.root.visible=false
  a.root.dataset.child=a.child
  hero=heroes[a.child]??=makeKid(a.child,false)
  model=heroes[a.child+'-wash']??=makeKid(a.child,true)
  a.root.innerHTML='<div id="wCoach"><button id="wListen"><img src="'+originalBird+'" alt="">'+icon('sound')+'</button><div><div id="wLine"><strong id="wTitle"></strong><b id="wGauge" dir="ltr"></b></div><p id="wGuide" aria-live="polite"></p><div id="wBar">'+('<i></i>'.repeat(15))+'</div></div></div>'+
   '<div id="wAction"><svg id="wPath" aria-hidden="true"><path/><path/><path pathLength="1" id="wWet"/></svg><span id="wArrow"><svg viewBox="0 0 24 24"><path d="M8 4L16 12L8 20" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></span><span id="wDot">'+a.drop+'</span><span id="wGhost"><svg viewBox="0 0 40 48"><path d="M13 25V6Q17 1 21 6V18Q24 15 28 19Q33 17 35 22Q40 20 39 28L34 42H17L4 29Q3 22 9 25L13 29Z" stroke="#7d461a" stroke-width="2" fill="#fff0c6"/></svg></span></div>'+
   '<button id="wLever"></button><div id="wFooter"><div id="wMedal"><b>★</b><span></span></div><span id="wTip"></span><div><button id="wAgain"></button><button id="wGo" class="sunrise"></button></div></div>'
  guide=$('wGuide');caption=$('wTitle');gauge=$('wGauge');bar=$('wBar')
  ghost=$('wGhost');dot=$('wDot');arrow=$('wArrow');tracer=$('wPath');action=$('wAction')
  lever=$('wLever');footnote=$('wTip');mainButton=$('wGo')
  mainButton.onclick=next;lever.onclick=()=>{
   if(!tapStage()||fountain)return
   fountain=committed=true;flash=1.12;chime([591]);lever.hidden=true;footnote.hidden=true
  }
  $('wAgain').onclick=()=>change(0)
  $('wListen').onclick=()=>{if(!sound)setSound(true);else api.read(voiceLine)}
  a.canvas.addEventListener('pointerdown',down)
  a.canvas.addEventListener('pointermove',move)
  for(const event of ['pointerup','pointercancel','lostpointercapture'])a.canvas.addEventListener(event,release)
  document.addEventListener('visibilitychange',waterAudio)
  change(a.step,a.washes)
 }
 function stop(){
  enabled=false;waterAudio();hero.root.visible=model.root.visible=false
  api.canvas.removeEventListener('pointerdown',down)
  api.canvas.removeEventListener('pointermove',move)
  for(const event of ['pointerup','pointercancel','lostpointercapture'])api.canvas.removeEventListener(event,release)
  document.removeEventListener('visibilitychange',waterAudio)
  api.root.className='';api=null
 }
 return {start,stop,refresh(){viewKey='';ui()},draw}
}
