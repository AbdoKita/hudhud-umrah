storyScenes.yusuf=T=>makeStoryScene(T,(n,h)=>{
 const {root,group,box,rod,shape,cone,orb,rock,beam,palm,house,hills,field,view,night,sun,moon,star,halo,anim,target,sin,cos,rnd,batch,ring}=h
 if(n===0){
  night();view(3,0,12)
  const a=sun(root,-4,3,0,.55),b=moon(root,4,3,0,.6)
  anim(({portrait})=>{
   a.position.set(portrait?-1.55:-4,portrait?6.15:3,0)
   b.position.set(portrait?1.55:4,portrait?6.15:3,0)
  })
  for(let i=0;i<11;i++){
   const g=star(root,0,0,0,.42)
   target(g,'star'+i,.6,(v,{portrait,time})=>{
    const row=i<4?0:i<7?1:2
    const x=portrait?(i-[1.5,5,8.5][row])*1.81:(i<6?i-2.5:i-8)*1.13
    g.position.set(x,3+(portrait?(1-row)*1.62-.23:i<6?.69:-.69),0)
    g.scale.setScalar((portrait?.59:.425)*(1-.38*v))
    g.rotation.y=v*6.28;g.rotation.z=.09*sin(time*1.8+i)
    g.children[1].visible=v<1;g.children[2].visible=v<1
   })
  }
 }else if(n===1){
  field();hills();view(1.38,3,10.6,2)
  palm(root,-3.2,-.85,1.24);palm(root,3.6,-2,.93)
  const well=group(root,0,0,1)
  for(let j=0;j<3;j++)for(let i=0;i<15;i++){
   const a=(i+j*.5)*6.283/15
   box(well,(i+j)%2?0xb48357:0xd6ab7a,sin(a),.17+j*.33,cos(a),.439,.32,.32).rotation.y=a
  }
  rod(well,0x145664,0,.38,0,.9,.05)
  for(const s of [-1,1])box(well,0x77462d,s*1.04,1.68,0,.14,1.98,.16)
  box(well,0x76452c,0,2.64,0,2.61,.16,.16);rod(well,0xc39764,0,1.65,0,.027,2)
  shape(well,ring,0x9b622e,0,2.51,.12,.22);batch(well)
  const caravan=group(root,0,0,-3.4)
  for(let i=0;i<4;i++){
   const g=group(caravan,(i-1.5)*2.58,0,0,.82),c=i%2?0xbf7332:0x995526
   rock(g,c,0,1.04,0,.89,.42,.38);rock(g,c,-.12,1.4,0,.49,.41,.31)
   beam(g,c,[.62,1,0],[1.07,2.12,0],.146);orb(g,c,1.16,2.12,0,.31,.21,.18)
   orb(g,0x2f2018,1.18,2.16,.16,.038)
   box(g,0x177369,-.12,1.23,0,.62,.65,.79)
   for(const s of [-1,1])for(const j of [-1,1])rod(g,c,s*.52,.47,j*.17,.083,1)
  }
  batch(caravan);anim(({time})=>caravan.position.x=sin(time*.36)*1.6)
 }else if(n===2){
  field(0x82b840);hills(0x78a748,0x47816b);view(1.42,2.55,11.3)
  const fieldG=group()
  anim(({portrait})=>view(1.42,portrait?8.22:2.55,portrait?9.15:11.3))
  for(let i=0;i<350;i++){
   const x=rnd()*22-11,z=rnd()*14-11
   if(Math.abs(x)<4.4&&z>-2.8)continue
   rock(fieldG,i%2?0x499039:0x79a42e,x,.54,z,.12,.5+rnd()*.67,.14).rotation.z=.16
  }
  batch(fieldG)
  for(let i=0;i<7;i++){
   const g=group(),ear=group(g)
   rod(ear,0xc98b13,0,-.41,0,.044,1.78)
   for(let j=0;j<7;j++)orb(ear, j%2?0xffb513:0xffd74b,j%2?.133:-.133,j*.155-.25,0,.133,.221,.12).rotation.z=j%2?-.64:.64
   for(const s of [-1,1])rock(ear,0x247546,.2*s,-.59,0,.119,.48,.11).rotation.z=-s*.59
   batch(ear);halo(g,0,.21,0,1.59)
   target(g,'wheat'+i,.64,(v,{time,portrait})=>{
    g.position.set(portrait?(i<4?i-1.5:i-5)*1.69:(i-3)*1.12,1.32+v*1.42,portrait?(i<4?-2.24:1.86):0)
    g.scale.setScalar(1-v);g.visible=v<1;ear.rotation.z=.065*sin(time*2+i)
   })
  }
 }else if(n===3){
  field();hills();view(1.52,2.86,10.7,2.1)
  const g=group()
  for(let i=-2;i<=2;i++){
   const x=i*2.38,z=-1-Math.abs(i)*.74
   rod(g,0xd8914c,x,1.26,z,1.08,2.52)
   orb(g,0xf0b969,x,2.48,z,1.09,.78,1.09)
   rod(g,0x80502e,x,3.23,z,.31,.19)
   box(g,0x6e3924,x,.61,z+1.04,.68,1.17,.09)
   for(let j=0;j<2;j++)shape(g,ring,0xb16b39,x,1.92+j*.49,z,1.04).rotation.x=1.57
  }
  for(let i=0;i<6;i++){
   const x=(i%3-1)*1.11,z=1.3+Math.floor(i/3)*.91
   orb(g,0x9b602f,x,.31,z,.54,.42,.48);orb(g,0xffbb26,x,.62,z,.46,.19,.41)
   for(let j=0;j<12;j++)rock(g,0xffdc63,x+rnd()*.61-.31,.78,z+rnd()*.36-.18,.052)
  }
  batch(g)
 }else{
  field(0xa7c758);hills(0x72ab50);view(1.85,1.43,10.4,2.15)
  house(root,0,-.4,1.54,true);palm(root,-3.1,-1,1.59);palm(root,3.14,0,1.39)
  sun(root,-2,5,-7,1);halo(root,0,1,1.13,3)
  for(let i=0;i<24;i++){
   const g=rock(root,'!#fff797',rnd()*9-4.5,0,rnd()*4,.06)
   anim(({time})=>g.position.y=(i*.49+time*.38)%4.4)
  }
 }
})

