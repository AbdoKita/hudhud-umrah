makkahViews.hira=(n,h)=>{
 const {root,group,rock,box,orb,view,target,anim,halo,batch,rnd,house,palm,sin,cos}=h
 makkahValley(h,true)
 const g=group()
 if(n===3){
  house(g,0,-1,1.54,true);palm(g,2.9,-.35,1.35);palm(g,-3,-1,1)
  for(const d of [-1,1])halo(root,d*1.17,1.72,.93,2.6,0xffb756)
  view(1.72,1.06,10.4,-1.4);batch(g);return
 }
 // The lower ridge slopes away from the opening. No figure represents the revelation.
 for(let j=0;j<15;j++){
  const z=6.6-j*.69,y=j*.24
  const x=Math.sin(j*.56)*.54
  box(g,j%2?0xb6896a:0xcd9f80,x,y-.29,z,2.64,.6,.8)
  for(const d of [-1,1]){
   rock(g,0x51426b,x+d*2.43,-.55,z,1.72,y+.81+rnd()*.93,1.85)
   if(j%4===1)rock(g,'!#ffd880',x+d*.93,y+.09,z,.109)
  }
 }
 for(const d of [-1,1]){
  rock(g,0x483e62,d*3,.86,-5,3.31,4.08,2.98)
  rock(g,0x776178,d*1.81,4.09,-4,1.04,1.85,1.27).rotation.z=d*.26
 }
 rock(g,0x806981,.12,5.77,-4.28,2.48,.83,1.71).rotation.z=-.15
 rock(g,0x332d50,0,3.79,-5.56,1.93,1.54,1.18)
 const glow=halo(root,0,4.11,-3.72,4,0xffdd94)
 batch(g)
 if(n===0)view(3.37,1.04,15,-1.7)
 if(n===1){
  const path=k=>view(3.83+.22*k,-1.41+.74*k,12-1.81*k,.37*sin(2*k),0,-3.55)
  path(0)
  for(let i=0;i<3;i++){
   const mark=halo(root,0,1.1+i*1.12,4-i*3.1,1.6)
   target(mark,'trail'+i,.8,(v,{k})=>{mark.visible=k===i})
  }
  anim(({k})=>path(k))
 }
 if(n===2)view(4.22,.43,5.46,0,0,-3.9)
 anim(({time})=>glow.material.opacity=.52+.11*cos(time*1.6))
}
storyScenes.hira=T=>makeStoryScene(T,makkahViews.hira)
