storyScenes.musa=T=>makeStoryScene(T,(n,h)=>{
 const {root,group,box,rock,orb,beam,rod,shape,cone,ring,field,hills,palm,water,colors,night,moon,sun,flame,view,batch,anim,target,halo,sin,cos,rnd}=h
 if(n===0){
  colors(0x60c7e7,0xffd68d);water({amp:.1});hills(0x73904b);view(.77,4.12,9.65,1)
  const banks=group()
  for(const side of [-1,1]){
   orb(banks,0x89ba45,side*9,-.56,0,6.9,1.2,17)
   for(let i=0;i<36;i++){
    const x=side*(2.2+rnd()*1.74),z=rnd()*12-8,y=.76+rnd()*1.55
    const c=i%2?0x428b36:0x87ab2b
    rod(banks,c,x,y*.5,z,.031,y)
    shape(banks,cone,0x599946,x,y,z,.205,.32,.205).rotation.z=3.14
    for(const j of [-1,1])rock(banks,c,x+j*.16,y*.35,z,.081,y*.45,.062).rotation.z=-.37*j
   }
   palm(banks,side*4.36,-4,1.45,.37)
  }
  batch(banks)
  const chest=group()
  for(let j=0;j<5;j++)box(chest,j%2?0xc47635:0xe39948,0,j*.177,0,2.08,.17,1.37)
  for(const s of [-1,1])box(chest,0x764325,.75*s,.34,0,.135,1.02,1.411)
  box(chest,0xfdc056,0,.85,0,2.17,.11,1.48)
  box(chest,0x845029,0,.54,.72,.29,.32,.052)
  orb(chest,0xffd563,0,.54,.77,.074)
  for(let j=0;j<3;j++){
   const g=shape(root,ring,'!#b7f9f8',0,.096,0,1)
   g.rotation.x=1.57
   anim(({time})=>{const s=1.38+((time*.42+j/3)%1)*.96;g.scale.set(s,s*.64,.063)})
  }
  anim(({time})=>{chest.position.set(.41*sin(time*.55),.08*sin(time*1.9),.12*cos(time));chest.rotation.set(.04*sin(time),.27,.055*cos(time*1.67))})
 }else if(n===1){
  night();view(2.18,1.12,11.7);field(0x534150);hills(0x433453,0x393253)
  const g=group()
  for(let j=0;j<16;j++){
   const x=(j-7.5)*.97,y=7.5-Math.abs(x)*.59+rnd()*.94
   rock(g,j%2?0x635468:0x4f435e,x,-1.45,-6,2.4,y,2.43)
  }
  rock(g,0x92614a,0,.21,-3.55,3,1.71,2.16)
  for(let j=0;j<36;j++)rock(g,0x9c7762,(j%2?1:-1)*(1.31+rnd()*6),.07,rnd()*5-1,.13+rnd()*.41)
  batch(g)
  flame(root,0,1.68,-2.96,.59);halo(root,0,2.27,-2,3.97,0xff9c36)
 }else if(n===2||n===4){
  const day=n===4
  if(day){colors(0x55c9ec,0xffb859);sun(root,-2.1,2.42,-14,1.57)}
  else {night();moon(root,1.9,3.33,-12,1.04)}
  view(1.2,1.62,11)
  water({z:-21,d:43,amp:.21,dark:!day})
  box(root,day?0xf6c787:0x876d79,0,-.23,15.4,75,.36,30)
  for(let j=0;j<25;j++){
   const x=(j-12)*.68
   const foam=orb(root,'!#cdecea',x,.04,.14,.59,.055,.13)
   anim(({time})=>foam.position.z=.32+.23*sin(time*1.72+x*.75))
   rock(root,day?0xc78755:0x604f62,x,.024,rnd()*4+.4,.07+rnd()*.15,.06,.13)
  }
  for(const side of [-1,1])rock(root,day?0x99886b:0x282842,side*12,-1.6,-9,5.5,4.2,7)
 }else{
  colors(0x216298,0xf9da87,.8);field(0xf6c780)
  view(1.23,4.67,10.35)
  const ocean=group()
  for(const side of [-1,1]){
   box(ocean,0x095a86,side*9,2.95,-5,11.05,6,37)
   for(let i=0;i<43;i++){
    const z=12-i*.86,y=5.29+sin(i*.71)*.47
    orb(ocean,i%2?0x118baf:0x0a7fa0,side*4.83,1.3,z,1.6,y,.96)
    orb(ocean,0x37c4cc,side*4,y-.21,z,1.11,1.6,.76)
    rock(ocean,0xb2f3ee,side*3.58,y+.95,z,.75,.53,.76)
    for(let j=0;j<3;j++)orb(ocean,'!#92eae8',side*3.23,1+rnd()*3,z,.08,.21+rnd()*.46,.08)
    rock(ocean,0xbf824c,side*(2.59+rnd()*.45),.034,z,.122+rnd()*.21)
   }
  }
  batch(ocean)
  anim(({time})=>{ocean.scale.x=1+.018*sin(time*1.72)})
  for(let i=0;i<5;i++){
   const g=group(root,(i-2)*1.04,.21,.56+(i%2?-.88:1.03))
   const stone=rock(g,0xf5a529,0,0,0,.48,.26,.51)
   const shine=halo(g,0,.16,0,1.8)
   shape(g,ring,'!#fff2af',0,.086,0,.55).rotation.x=1.57
   target(g,'stone'+i,.65,(v,{time})=>{
    shine.visible=v<1;shine.material.opacity=.82+.17*sin(time*3.11+i)
    stone.position.y=v*.24;stone.rotation.y=v*1.57;stone.scale.y=.26+.15*v
    g.children[2].visible=v<1
   })
  }
 }
})

