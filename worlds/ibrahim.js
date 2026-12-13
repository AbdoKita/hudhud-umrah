storyScenes.ibrahim=T=>makeStoryScene(T,(n,h)=>{
 const {root,group,box,rock,orb,beam,field,hills,village,palm,night,star,moon,sun,flame,colors,view,rnd,anim,target,halo,batch,smooth,cos,sin}=h
 if(n===0){
  view(1.5,2.2,10.5,2);field();hills();village(false,-3)
  const g=group()
  for(const s of [-1,1]){
   palm(g,s*3.42,.65,1.23)
   for(let i=0;i<16;i++)rock(g,0xc78c48,s*(1.7+rnd()*4),.04,rnd()*8-3,.24,.14,.21)
  }
  for(let i=0;i<9;i++)orb(g,0xf6d694,sin(i*.53),.012,i-3,1.44,.028,1.8)
  batch(g);sun(root,-4.7,5,-8,.95)
 }else if(n===1){
  night();field(0x211f4a,-3.8);view(3,0,12)
  const items=[star(root,-2.86,3,0,.86),moon(root,0,3,0,.81),sun(root,2.86,3,0,.82)]
  const horizon=group()
  for(let i=0;i<13;i++)rock(horizon,0x252454,(i-6)*2,-3,-6,3,2+rnd(),3)
  batch(horizon)
  items.forEach((g,i)=>{
   const r=g.scale.x,light=halo(g,0,0,0,5)
   target(g,'sky'+i,1.19,(v,{k,time})=>{
    g.position.y=3-4*v;g.scale.setScalar(r*(1-v)*(k===i?1+.07*cos(3*time):.87))
    g.visible=v<1;light.material.opacity=k===i?.75+.24*sin(time*3):0
   },true)
  })
 }else if(n===2){
  field(0xe4b878);hills();village(false,-10);view(.54,6.9,8.45,-.8)
  const g=group()
  for(let i=0;i<33;i++){
   const a=i*2.4,r=1.9+rnd()*2.7,s=.16+rnd()*.44
   rock(g,i%2?0xa99174:0xcdbca6,r*cos(a),s*.43,r*sin(a)*.68,s,s*.74,s*.96).rotation.z=a
  }
  beam(g,0x844520,[-1.56,.15,1.11],[1.38,.19,-.93],.155)
  box(g,0x475567,.98,.23,-.66,.76,.46,1.28).rotation.y=.94
  box(g,0xa4b0b7,1.55,.23,-.25,.9,.39,.31).rotation.y=.94
  batch(g)
 }else if(n===3){
  field(0xb67444);hills();view(1.52,1.65,11)
  const fire=flame(root,0,0,0,1.83),garden=group()
  orb(garden,0x7cbc50,0,-.19,0,14,.31,10)
  for(const s of [-1,1])palm(garden,s*3.1,-1.3,1.3)
  for(let i=0;i<66;i++){
   const x=rnd()*11-5.5,z=rnd()*6-3
   orb(garden,0x249657,x,.28,z,.088,.31,.08)
   rock(garden,[0xf67453,0xffda44,0xfff6dd][i%3],x,.56,z,.15)
  }
  batch(garden)
  anim(({age})=>{
   const v=smooth((age-1.1)/2.2)
   colors(new T.Color(0xa55356).lerp(new T.Color(0x56c8df),v),0xffdc8a,.56+v*.44)
   fire.scale.setScalar(1.83*(1-v));fire.visible=v<1;garden.scale.y=v;garden.visible=v>0
  })
 }else{
  field(0xf0cb90);hills(0xa5694d,0x785856);view(1.43,3.62,10.4,5.7)
  const stones=[]
  for(let row=0;row<7;row++)for(let j=0;j<4;j++)for(const side of [-1,1]){
   const a=(j-1.5)*.93
   stones.push(box(root,[0xb69a79,0x9c8069,0xc9ac8e,0x826856][Math.floor(rnd()*4)],a,.212+row*.423,side*1.65,.918,.41,.43))
   if(j<3)stones.push(box(root,row%2?0xaa8e72:0xb99c84,side*1.64,.212+row*.423,(j-1)*.934,.43,.41,.918))
  }
  const g=group()
  for(let i=0;i<52;i++)rock(g,0xc2915b,(i%2?-1:1)*(2.9+rnd()*5),0,rnd()*9-4,.12+rnd()*.34)
  batch(g)
  anim(({age})=>stones.forEach((p,i)=>{
   const v=smooth((age-i*.057)*3.6);p.visible=v>0;p.scale.y=.41*v;p.position.y=.212+Math.floor(i/14)*.423+(1-v)*.63
  }))
 }
})

