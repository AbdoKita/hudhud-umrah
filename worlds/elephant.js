makkahViews.elephant=(n,h)=>{
 const {root,group,orb,box,beam,rod,rock,view,colors,target,halo,anim,batch,sin,cos}=h
 makkahValley(h)
 colors(0x2b8fd5,0xffd694)
 view(n===1?4.5:1.86,n===1?.42:1.74,n===1?12:11,n===1?0:2)
 function elephant(x,z,s){
  const g=group(root,x,0,z,s),grey=0x7f81a1
  g.rotation.y=-.44
  orb(g,0xe3a46b,0,.03,0,1.52,.04,1.93)
  orb(g,grey,0,1.37,-.2,1.03,1.08,1.4)
  for(const d of [-1,1]){
   for(const dz of [-1,1]){
    rod(g,grey,d*.57,.49,dz*.77-.2,.28,1)
    rod(g,0xccc3bb,d*.57,.115,dz*.77-.2,.29,.2)
   }
   orb(g,grey,d*.88,1.73,.94,.61,.81,.18)
   orb(g,0xc897a7,d*.9,1.71,1.01,.45,.61,.16)
   orb(g,0x242335,d*.35,1.81,1.72,.078)
   orb(g,'!#ffffff',d*.35+.018,1.84,1.78,.023)
   beam(g,0xffedbb,[d*.44,1.38,1.55],[d*.57,1.02,2.15],.08)
  }
  orb(g,0x9491b1,0,1.74,1.1,.77,.79,.72)
  const trunk=group(g,0,1.6,1.7)
  for(let i=0;i<10;i++)orb(trunk,grey,0,-.12*i,Math.pow(i/10,3)*.65,.24-i*.01)
  anim(({time})=>trunk.rotation.z=.16*sin(time*1.9))
 }
 if(n!==1)elephant(0,0,1.17)
 if(n===0)for(const side of [-1,1])elephant(side*3,-3,.74)
 if(n===1||n===2){
  for(let j=0;j<3;j++){
   const flock=group(root,(j-1)*3,4.74+(j===1?.8:-.5),0)
   const glow=halo(flock,0,0,-.2,3.7,0xffeb90)
   for(let i=-1;i<=1;i++){
    const bird=group(flock,i*.8,i===0?.34:-.29,0,i===0?.89:.65)
    orb(bird,0x184663,0,0,0,.16,.16,.48)
    orb(bird,0xf6b341,0,.04,.48,.065,.055,.13)
    rock(bird,0x604051,0,-.2,.27,.083)
    for(const side of [-1,1]){
     const pivot=group(bird);rock(pivot,0x163556,side*.44,.03,0,.54,.073,.28)
     anim(({time})=>pivot.rotation.z=side*(.24+.51*sin(time*5+i+j)))
    }
   }
   const y=flock.position.y
   if(n===1)target(flock,'flock'+j,1.46,(v,{time})=>{
    glow.visible=!v;flock.position.y=y+.14*sin(time+j)+4*v;flock.position.z=-8*v
   })
   else{glow.visible=false;anim(({time})=>{flock.position.set((j-1)*3+sin(time*.7),3.83+.2*cos(time+j),-4)})}
  }
 }
}
storyScenes.elephant=T=>makeStoryScene(T,makkahViews.elephant)
