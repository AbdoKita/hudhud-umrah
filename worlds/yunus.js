storyScenes.yunus=T=>makeStoryScene(T,(n,h)=>{
 const {root,group,box,rod,shape,rock,orb,beam,palm,hills,field,village,colors,night,water,view,sun,halo,anim,target,sin,cos,rnd,batch,ring,cone,smooth}=h
 if(n===0||n===4){
  const lit=n===4
  colors(lit?0x67b7da:0x47addb,lit?0xffb955:0xffe5ab)
  view(1.46,2.04,11.5,lit?3:-2)
  hills(0x708756);water({amp:.099})
  box(root,0xd6ad63,0,.07,-8,44,.46,14)
  const town=village(lit,-4);town.position.y=.3
  for(let i=0;i<9;i++)rock(root,0xb98452,i*2-8,.08,-1,1.22,.42,.83)
  for(const side of [-1,1])palm(root,side*3.6,-1.62,1.21,.26)
  if(lit){sun(root,-1.6,4.6,-8,1.23);for(let i=-2;i<=2;i++)halo(root,i*2.55,1.36,-2.55,2.15)}
  for(let j=0;j<22;j++){
   const g=orb(root,'!#c6fffe',rnd()*17-8.5,.13,rnd()*5,.18+rnd()*.47,.018,.046)
   anim(({time})=>g.position.y=.098+.065*cos(time*2+j))
  }
 }else if(n===1){
  colors(0x122348,0x55889c,.55);view(1.69,1.76,12.8,-3.3)
  water({amp:.86,dark:true})
  const g=group()
  for(let i=0;i<6;i++)rock(g,i===5?0xf5ae48:i%2?0x974923:0xb96839,0,-.32+i*.29,0,2.65+.21*i,.52,.93+.08*i)
  rod(g,0x63321e,0,2.42,0,.077,4.6)
  // A curved cloth panel fills under the wind.
  const fabric=new T.PlaneGeometry(3.96,2.59,8,6)
  const a=fabric.attributes.position
  for(let j=0;j<a.count;j++){
   const x=a.getX(j),y=a.getY(j)
   a.setXYZ(j,x*(1-y*.14)+.26*y,y,.64*cos(y*1.14)*cos(x*.48))
  }
  fabric.computeVertexNormals()
  shape(g,fabric,new T.MeshStandardMaterial({color:0xffefc7,side:T.DoubleSide}),0,3.06,.18)
  beam(g,0x69391f,[-1.53,4.38,.2],[2.16,4.38,.2],.08)
  for(const s of [-1,1])beam(g,0x926241,[0,4.56,-.1],[s*3.03,1.09,0],.024)
  for(let i=-2;i<=2;i++)orb(g,0xf2be61,i*.83,.78,1.07,.12)
  const clouds=group()
  for(let i=0;i<29;i++)rock(clouds,0x435571,rnd()*35-17,5.6+rnd()*2,-8-rnd()*8,3.7,1.73,2.47)
  batch(clouds)
  anim(({time})=>{g.position.y=.15+.43*cos(time*1.7);g.rotation.z=.175*sin(time*1.6);clouds.position.x=sin(time*.36)*2})
 }else if(n===2){
  colors(0x16869b,0x031633,.38);view(2,0,11.4,-1.1)
  const whale=group(root,0,2,0),blue=0x225b86
  orb(whale,blue,-.59,0,0,2.36,1.24,1.29)
  orb(whale,0x83cbd6,-.88,-.49,.033,2,.81,1.19)
  orb(whale,blue,1.25,.09,0,1.38,.75,.82)
  orb(whale,blue,2.25,.51,0,.96,.43,.48).rotation.z=.66
  const tail=group(whale,2.78,1.08,0)
  for(const j of [-1,1])orb(tail,blue,j*.48,.21,0,.81,.29,.31).rotation.z=j*.46
  orb(whale,0x164572,.38,-.65,1.01,1.14,.33,.34).rotation.z=-.52
  orb(whale,0x081f36,-1.92,.11,1.08,.166)
  orb(whale,'!#e3fffa',-1.96,.16,1.206,.048)
  halo(root,-1.62,4.65,-3.6,8.22,0x65f9ff)
  const shaftMat=new T.MeshBasicMaterial({color:0x6deaf2,transparent:true,opacity:.083,depthWrite:false})
  for(let i=0;i<4;i++)shape(root,cone,shaftMat,-3+i*1.42,3,-4,.54,15,.24).rotation.z=.29
  const bubbles=group()
  for(let i=0;i<42;i++)shape(bubbles,ring,'!#76cadb',rnd()*12-6,rnd()*11-5,-2,.025+rnd()*.094)
  batch(bubbles)
  anim(({time})=>{whale.position.y=2+sin(time)*.23;whale.rotation.z=cos(time)*.08;tail.rotation.z=.22*sin(time*2);bubbles.position.y=(time*.55)%4})
 }else{
  box(root,0xf6d999,0,-.34,17,100,.53,39.4);water({z:-29,d:53.2,amp:.13});view(1.63,2.76,11.33)
  sun(root,4.5,5,-10,.84)
  const stem=group()
  for(let i=0;i<39;i++)rock(stem,0xd59b54,(i%2?-1:1)*(3.6+rnd()*4),0,rnd()*6-2,.09+rnd()*.21)
  beam(stem,0x246c35,[0,0,0],[0,2.5,0],.108)
  for(const side of [-1,1]){
   beam(stem,0x337f3c,[0,.64,0],[side*2.86,1.14,0],.083)
   beam(stem,0x337f3c,[0,1.2,0],[side*1.45,2.23,0],.082)
  }
  batch(stem)
  for(let i=0;i<5;i++){
   const x=(i-2)*1.47,y=[1.17,2.36,1.15,2.36,1.17][i]
   const g=group(root,x,y,.14),sheet=group(g)
   for(const s of [-1,1])orb(sheet,i%2?0x56af39:0x29934b,s*.25,.04,0,.396,.52,.14).rotation.z=-s*.42
   rock(sheet,0x279345,0,-.29,0,.41,.35,.099)
   beam(sheet,0xc4df5d,[0,-.51,.152],[0,.37,.152],.026)
   for(const s of [-1,1])beam(sheet,0xa3d950,[0,-.19,.15],[.37*s,.18,.15],.021)
   const gl=halo(g,0,0,-.22,2.18,0xbaff5b)
   target(g,'leaf'+i,.72,(v,{time})=>{
    sheet.scale.setScalar(.8+v*.53);sheet.rotation.z=.09*sin(time*2+i);gl.visible=v<1
   })
  }
  for(const s of [-1,1]){
   const fruit=group(root,s*.88,.31,.03)
   for(let j=0;j<7;j++)orb(fruit,j%2?0xe79b17:0xffb72c,cos(j*.9)*.27,0,sin(j*.9)*.22,.285,.39,.27)
   rod(fruit,0x46743c,0,.44,0,.054,.3)
   anim(({k,age})=>{fruit.scale.setScalar(smooth(age*2)*(.22+.156*k))})
  }
 }
})

