function hijraHorse(h){
 const {root,group,orb,box,beam,batch}=h
 const horse=group(root,-1.16,0,.1,1.24)
 const coat=0xab522e,mane=0x45252c,cream=0xffdfa3
 orb(horse,coat,0,1.42,0,1.13,.52,.48)
 orb(horse,coat,-.72,1.37,0,.62,.59,.51)
 orb(horse,coat,.86,1.94,0,.38,.86,.37).rotation.z=.45
 orb(horse,mane,.63,2.17,0,.25,.69,.4).rotation.z=.41
 const head=group(horse,1.23,2.5,0);head.rotation.z=-.41
 orb(head,coat,0,0,0,.52,.39,.34)
 orb(head,cream,.46,-.05,0,.27,.26,.28)
 for(const d of [-1,1]){
  orb(head,mane,.62,.012,.21*d,.055)
  orb(head,mane,.04,.08,.326*d,.072);orb(head,'!#ffffff',.062,.1,.389*d,.022)
  orb(head,coat,-.23,.39,.155*d,.091,.23,.094).rotation.z=.3
  for(const e of [-1,1]){
   const x=e*.81+d*.112,z=d*.27
   beam(horse,coat,[x,1.42,z],[x-.1*e,.64,z],.131)
   beam(horse,coat,[x-.1*e,.68,z],[x,.12,z],.089)
   box(horse,mane,x+.02,.086,z,.24,.17,.195)
  }
 }
 orb(horse,mane,-1.44,1.06,0,.21,.74,.19).rotation.z=-.32
 batch(horse)
 return horse
}
hijraViews.coast=(n,h)=>{
 const {root,colors,group,rock,orb,box,rod,beam,field,view,palm,batch,rnd,water,sun,target,anim,sin,cos}=h
 if(n===3){hijraOasis(h);palm(root,-2.85,-1,1.35);palm(root,3,.8,1.7);view(1.8,.7,10,1);return}
 colors(0x24aee0,0xffedbd);sun(root,-6,5,-19,1.51)
 field(0xe5ac61,-.5);water({x:-22,y:-.15,w:38,d:87,amp:.09})
 const g=group()
 box(g,0xffcd7e,16,-.31,0,39,.62,85)
 for(let i=-8;i<=5;i++){
  const z=i*4
  rock(g,0xdc9050,10+rnd()*4,-1,z,6,2+rnd()*4,5)
  rock(g,0xffdd93,-3,-.26,z,.86,.35,2.9)
  rock(g,0xc08359,4+rnd()*2,.1,z,.57,.44,.84)
  if(i%3===0&&z<5)palm(g,4+rnd(),z,1.13)
  for(let j=0;j<6;j++)orb(g,'!#b8f4f6',-4-rnd()*13,-.057,z+rnd()*2,.11+rnd()*.62,.013,.057)
 }
 if(n===0){
  const bag=group(g,0,0,0,1.32)
  box(bag,0x0b8377,0,.04,0,3.94,.08,2.18)
  for(const d of [-1,1])for(const a of [1.58,1.72,1.82])box(bag,0xffdb85,d*a,.093,0,.048,.018,2.16)
  orb(bag,0xbc7640,0,.74,0,.93,.81,.76)
  for(let i=0;i<9;i++)orb(bag,0xd48646,.31*cos(i*.7),1.53,.28*sin(i*.7),.216,.39,.19)
  rod(bag,0x167062,0,1.31,0,.53,.24)
  for(const d of [-1,1])beam(bag,0x158575,[0,1.34,.53],[d*.52,.76,.78],.089)
  orb(bag,0xffc24c,0,1.33,.55,.13)
  for(let j=0;j<5;j++)orb(bag,0x77352a,1+rnd()*.4,.16,.27+rnd()*.55,.094,.074,.13)
  view(1.27,1.73,7.4,2)
 }else if(n===1){
  for(let i=0;i<38;i++){
   const z=10-i
   for(const d of [-1,1])rock(g,0xefaf63,1.5*d,.017,z,.14,.093,.22)
  }
  for(let i=0;i<3;i++){
   const z=2-(i+1)*5
   const lamp=hijraMarker(h,0,1.07,z)
   rod(g,0xb56b3e,0,.39,z,.056,.78)
   target(lamp,'trail'+i,1,(v,{k})=>{lamp.visible=i===k})
  }
  const path=s=>view(1.33,.61,6,.25*sin(s*3),0,2-s*5)
  path(0);anim(()=>path(h.distance()))
 }else{
  const horse=hijraHorse(h),light=hijraMarker(h,1.25,.36,.69)
  horse.position.x+=.44
  orb(g,0xe7a659,-.58,.018,.12,2.5,.022,.62)
  const sand=group()
  for(let i=0;i<14;i++)rock(sand,0xdc9554,1+rnd(),0,rnd()-.35,.24,.22+rnd()*.23,.24)
  batch(sand)
  target(light,'sand0',1.64,(v,{k})=>{
   light.visible=!k;const dip=v<.72?v/.72:1-(v-.72)*.94
   horse.rotation.z=-.245*dip;horse.position.y=-.26*dip
   sand.scale.y=.01+v
  })
  const frame=wide=>view(wide?1.19:1.64,1.14,wide?14.28:9.87,1.1)
  frame(false);anim(({aspect})=>frame(aspect>1.4))
 }
 batch(g)
}
storyScenes.coast=T=>{
 let distance=0
 const scene=makeStoryScene(T,(n,h)=>{distance=0;hijraViews.coast(n,{...h,distance:()=>distance})})
 return {...scene,progress(d){distance=d;scene.progress(d)}}
}
