makkahViews.truth=(n,h)=>{
 const {root,group,view,batch,rock,palm,box,rod,orb,house,rnd,halo,anim,sin}=h
 makkahValley(h)
 const g=group()
 for(let i=0;i<28;i++){
  const x=rnd()*8-4
  rock(g,i%3?0xb87550:0xcd8b64,x,.18,-3+rnd()*1.6,1.45,4.1-.68*Math.abs(x)+rnd()*.48,1.55)
 }
 for(const d of [-1,1]){
  palm(g,d*4.8,-1,1.3)
  for(let j=0;j<4;j++)house(g,d*(5+j*.75),3-j*2.7,.79)
 }
 if(n===2){
  box(g,0x844324,0,.88,1.2,4,.26,1.9)
  for(const x of [-1.63,1.63])for(const z of [.57,1.85])box(g,0xa5633c,x,.42,z,.17,.84,.17)
  rod(g,0x267d8b,0,1.45,1,.46,.89)
  rod(g,0xffc662,0,1.87,1,.48,.105)
  rod(g,0x0b4e5c,0,1.931,1,.387,.015)
  for(let i=0;i<13;i++)orb(g,i%2?0xde6b39:0xffbd29,(i%2?1:-1)*(.76+rnd()*.85),1.17,1+rnd()*.72,.16)
 }
 batch(g)
 if(n===0)view(2.05,2.3,13,1)
 if(n===1)view(1.75,5,8,-6)
 if(n===2)view(1.34,1.54,6,.92)
}
storyScenes.truth=T=>makeStoryScene(T,makkahViews.truth)
