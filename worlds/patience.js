makkahViews.patience=(n,h)=>{
 const {root,view,group,rock,orb,rod,field,palm,anim,sin,cos,colors,batch,halo,sun,star}=h
 makkahValley(h,n===2)
 const g=group()
 view(1.84,1.08,11.6,n===0?-2:1)
 if(n===1){colors(0x8151a6,0xff9853,.74);sun(root,1,3.1,-8,.87)}
 if(n===2){
  for(let i=0;i<7;i++){
   const glow=star(root,i-3,3.32+.58*sin(i*2),-3.8,.122)
   anim(({time})=>glow.rotation.z=.16*sin(time*1.5+i))
  }
 }
 for(let i=-7;i<8;i++)orb(g,n===2?0x564573:0xde9854,i*1.5,.028*cos(i),-4+sin(i)*.68,2,.57,1.68)
 palm(g,-2.65,-.7,1.35);palm(g,3,-2,.97)
 for(let i=0;i<3;i++)rock(g,0x89655f,-1.65+i,0,1.35,.45,.32,.31)
 const seed=group(root,0,0,.38)
 rod(seed,0x287651,0,.76,0,.063,1.5)
 for(let i=0;i<6;i++){
  const d=i%2?1:-1
  rock(seed,0x5ab962,d*.24,.41+i*.195,0,.39,.113,.19).rotation.z=d*.47
 }
 if(n===2){
  for(let j=0;j<8;j++)orb(seed,0xffc53f,.264*cos(j*.785),1.68+.264*sin(j*.785),.03,.16)
  orb(seed,0x99482d,0,1.68,.13,.21);halo(seed,0,1.6,0,2.4,0xffbe52)
 }
 anim(({time})=>{seed.scale.setScalar([.42,.78,1.19][n]);seed.rotation.z=.06*sin(time*1.86)})
 batch(g)
}
storyScenes.patience=T=>makeStoryScene(T,makkahViews.patience)
