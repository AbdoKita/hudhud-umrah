storyScenes.sulayman=T=>makeStoryScene(T,(n,h)=>{
 const {root,group,shape,rod,box,rock,orb,beam,ring,cone,pole,field,hills,village,palm,sun,view,halo,batch,anim,target,cos,sin,PI,rnd}=h
 function palace(z,s){
  const g=group(root,0,0,z,s)
  box(g,0xf6c778,0,1.4,0,6.4,2.8,2)
  box(g,0x09796a,0,2.83,0,6.82,.26,2.46)
  orb(g,0x148f80,0,2.93,0,1.38,1.23,1.21)
  rod(g,0xf7bd4d,0,4.23,0,.08,.52)
  for(const side of [-1,1]){
   const x=side*3.21
   rod(g,0xf9dc9a,x,1.86,0,.75,3.72)
   rod(g,0xc78134,x,3.58,0,.86,.25)
   shape(g,cone,0x0e7e75,x,4.31,0,.91,1.47,.91)
   for(const j of [1.27,2.37]){
    rod(g,0xffe6b1,j*side,1.29,1.18,.21,2.58)
    rod(g,0xe8a142,j*side,2.46,1.18,.29,.24)
    box(g,0x29575f,side*(j+.47),1.7,1.02,.42,1,.1)
   }
  }
  box(g,0x834622,0,.81,1.08,1.58,1.62,.18)
  orb(g,0x834622,0,1.6,1.08,.79,.79,.09)
  for(let i=0;i<4;i++)box(g,0xf9cd85,0,i*.124,2.81-i*.38,3.85,.22,.61)
  batch(g)
 }
 if(n===0||n===3){
  field(n===0?0x90bb56:0xe5b061);hills(n===0?0x529456:0xbb6c4a)
  const msg=n===3
  view(msg?1.71:2.6,msg?1.24:1.1,12.4,msg?-2.6:1)
  palace(msg?-7:-2.1,msg?.93:1.1)
  for(const side of [-1,1])palm(root,side*4.9,-.8,1.41)
  if(msg){
   sun(root,3.29,5.57,-8,1.11)
   const letter=group(root,0,1.52,1.64)
   box(letter,0xffedb8,0,0,0,3.04,1.83,.17)
   for(const s of [-1,1]){
    beam(letter,0xcb8641,[s*1.47,.86,.11],[0,-.12,.11],.029)
    beam(letter,0xe2a55d,[s*1.47,-.86,.11],[s*.46,.14,.11],.019)
   }
   orb(letter,0xb12434,0,-.12,.16,.35,.35,.08)
   shape(letter,ring,0xe77652,0,-.12,.244,.235)
   rock(letter,0xffc065,0,-.12,.271,.101,.11,.041)
   anim(({time})=>{letter.rotation.y=.14*sin(time)-.17;letter.position.y=1.43+.09*cos(time*1.22)})
  }else{
   for(let j=0;j<7;j++){
    const bird=group(),wings=[-1,1].map(side=>{const g=group(bird);rock(g,0x27455e,.17*side,0,0,.21,.05,.075);return g})
    orb(bird,0xfff5cf,0,0,0,.065,.078,.14)
    anim(({time})=>{
     bird.position.set(((j*1.54+time*.81)%11)-5.5,4.09+.36*sin(j*2+time),j%3)
     wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.3+.65*sin(time*5+j)))
    })
   }
   for(let j=0;j<4;j++){
    const gust=group()
    for(let i=0;i<8;i++)orb(gust,'!#fff6ce',i*.19,sin(i*.51)*.13,0,.106,.016,.014)
    batch(gust);anim(({time})=>gust.position.set((time*1.96+j*3.7)%13-7,1+j*.4,2.2))
   }
  }
 }else if(n===1){
  field(0xf2c981);hills();view(.38,8.95,6.3)
  const shrubs=group()
  for(let i=0;i<66;i++){
   const x=(i%2?1:-1)*(4.01+rnd()*5)
   rock(shrubs,i%3?0x9dba37:0x429357,x,.21,rnd()*10-5,.22,.45,.18).rotation.z=rnd()-.5
  }
  batch(shrubs)
  for(let i=0;i<6;i++){
   const x=(i%3-1)*2.47,z=i<3?-1.06:1.38,dir=i<3?-1:1
   const g=group(root,x,.38,z),hole=group(root,x,0,z+dir*1.52)
   rock(hole,0xd99746,0,.037,0,.754,.36,.64)
   orb(hole,0x603719,0,.33,0,.39,.082,.31)
   const ant=group(g);ant.rotation.y=dir<0?PI:0
   for(let j=0;j<3;j++)orb(ant,[0x6e301d,0xa73d20,0xce5728][j],0,.016,(j-1)*.372,j===1?.18:.28,.22,j===0?.36:.255)
   for(const side of [-1,1]){
    for(let j=0;j<3;j++){
     const dz=(j-1)*.23
     beam(ant,0x643020,[side*.09,0,dz],[side*.41,-.034,dz*1.32],.042)
     beam(ant,0x643020,[side*.41,-.034,dz*1.32],[side*.55,-.29,dz*1.55],.038)
    }
    orb(ant,0xffffff,side*.123,.175,.481,.089);orb(ant,0x21232e,side*.123,.242,.518,.042)
    beam(ant,0x543126,[side*.171,.09,.56],[side*.304,.26,.814],.026)
    orb(ant,0x4f3625,side*.304,.26,.814,.06)
   }
   batch(ant)
   const glow=halo(g,0,-.29,0,1.85,0xffdd5d)
   target(g,'ant'+i,.89,(v,{time})=>{
    g.position.z=z+dir*v*1.52;ant.rotation.z=.073*cos(time*6+i)
    g.scale.setScalar(Math.min(1,(1-v)*3));g.visible=v<1;glow.material.opacity=.63+.21*sin(time*3+i)
   })
  }
 }else{
  field(0xa6bd4d);hills(0x5e9c65);village(false,-11);view(3.85,.48,9.6)
  const bird=group(root,0,3.88,1.32),dark=0x14394b,orange=0xf9a21f
  orb(bird,orange,0,-.12,0,1.12,1.12,.95)
  orb(bird,0xffe7ab,.06,-.4,.55,.85,.76,.51)
  orb(bird,orange,0,.54,.2,1.13,.99,.91)
  for(let j=0;j<3;j++){
   const crest=group(bird,-.32,1.18,.19);crest.rotation.z=.21+j*.48
   orb(crest,orange,0,.48,0,.199,.63,.153)
   orb(crest,dark,0,.972,0,.174,.212,.167)
  }
  for(const side of [-1,1]){
   orb(bird,0xfffefe,side*.43,.576,1,.412,.481,.242)
   orb(bird,dark,side*.43+.079,.53,1.206,.204,.272,.084)
   orb(bird,'!#ffffff',side*.43+.045,.629,1.288,.064)
   const wing=group(bird,side*.91,-.079,0)
   for(let j=0;j<5;j++)orb(wing,j%2?0xfff9df:dark,(.91-j*.11)*side,-j*.153,0,.975-j*.12,.145,.193)
   anim(({time})=>wing.rotation.z=side*(.18+.64*sin(time*4.7)))
  }
  shape(bird,cone,dark,.46,.134,1.208,.19,1.19,.18).rotation.z=-1.72
  anim(({time})=>{bird.position.y=3.72+.19*sin(time*2.34);bird.rotation.z=.052*cos(time*2);bird.rotation.y=.17*sin(time)})
 }
})

