// Six miniature dioramas for the final review. They carry no characters or written labels.
storyScenes.all=T=>makeStoryScene(T,(n,h)=>{
 const {root,group,box,orb,rock,rod,beam,ring,shape,cone,pole,colors,view,halo,star,batch,anim,sin,cos,PI}=h
 const palette=[0x188ca1,0x464991,0xc18428,0x0a5c80,0x158b95,0x4a8946]
 const c=palette[n%6]
 colors(c,0xffe7ac);view(1.16,1.55,9.78)
 const medal=group(root,0,1.2,0)
 orb(medal,c,0,0,-.53,2.58,2.58,.37)
 shape(medal,ring,0xe8a43a,0,0,-.48,2.55)
 shape(medal,ring,0xffdc70,0,0,-.33,2.38,2.38,.37)
 const g=group(medal)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  rock(medal,'!#fff3bc',cos(a)*2.56,sin(a)*2.56,-.242,.066)
 }
 if(n===0){
  for(let j=0;j<4;j++)rock(g,j===3?0xf8b544:0xa6532b,0,-.93+j*.24,.35,1.31+j*.19,.35,.55)
  box(g,0xf2a441,0,.21,.35,2,.85,.6)
  for(let i=-1;i<=1;i++)box(g,0x523122,i*.57,.26,.67,.32,.37,.06)
  box(g,0x075e58,0,.74,.35,2.42,.22,.89)
  for(let i=0;i<6;i++)orb(g,0x46cfdc,i*.54-1.35,-1.14,.67,.38,.21,.12)
 }else if(n===1){
  star(g,0,.15,0,1.09)
  for(let i=0;i<10;i++)star(g,1.69*cos(i*PI/5),1.69*sin(i*PI/5),0,.218)
 }else if(n===2){
  rod(g,0xffcc50,0,-.5,0,.079,2.44)
  for(let j=0;j<7;j++){
   const side=j%2?-1:1
   orb(g,0xffd356,side*.36,j*.27-.42,0,.267,.46,.25).rotation.z=-side*.69
  }
  for(const j of [-1,1])orb(g,0x9ac855,j*.5,-.88,0,.76,.19,.18).rotation.z=.56*j
 }else if(n===3){
  orb(g,0x339aca,-.35,0,.47,1.37,.78,.6)
  orb(g,0xb6ebec,-.44,-.3,.49,1.24,.51,.6)
  orb(g,0x092f52,-1.02,.095,1.01,.113)
  orb(g,0x267cb9,1,.3,.41,.76,.29,.29).rotation.z=.66
  for(const side of [-1,1])orb(g,0x3aaacd,1.37+side*.31,.88,.35,.49,.22,.21).rotation.z=side*.42
  orb(g,0x1c77a4,.34,-.43,1,.54,.2,.19).rotation.z=-.55
  for(let j=0;j<3;j++)orb(g,'!#dafeff',-1.01+j*.21,1+j*.22,.27,.071+j*.037)
 }else if(n===4){
  box(g,0xffca6d,0,-.88,.32,1.83,.25,1.88)
  for(const side of [-1,1])for(let j=0;j<4;j++){
   const x=side*(1.1+j*.107)
   orb(g,0x43bdde,x,.1,j*.31,.56,1.29-j*.12,.3)
   orb(g,0xe0fff6,x-side*.21,1.16-j*.12,j*.31,.51,.27,.23)
  }
  for(let i=0;i<4;i++)rock(g,0x94693e,0,-.71,i*.39-.33,.16,.12,.16)
 }else{
  for(let i=0;i<3;i++)orb(g,0xa84422,(i-1)*.87,0,.42,.49,i===1?.41:.63,.44)
  for(const side of [-1,1]){
   for(let j=0;j<3;j++)beam(g,0x582a1c,[(j-1)*.46,0,.28],[(j-1)*.87,.99*side,.37],.078)
   beam(g,0x562219,[1.08,0,.35],[1.61,side*.83,.38],.051)
   orb(g,0x442219,1.63,side*.86,.38,.116)
   orb(g,0xfffbe3,1.03,side*.26,.823,.147)
   orb(g,0x201734,1.08,side*.26,.941,.07)
  }
 }
 if(n!==1)batch(g)
 halo(medal,0,0,-.92,8,0xffdd95)
 anim(({time})=>{medal.rotation.y=.134*sin(time*.94);medal.position.y=1.23+.078*cos(time*1.56)})
})

