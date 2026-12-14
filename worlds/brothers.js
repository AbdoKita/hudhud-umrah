hijraViews.brothers=(n,h)=>{
 const {root,group,view,box,orb,beam,rod,halo,batch,rnd,cos,sin}=h
 hijraOasis(h,true)
 const g=group()
 for(let i=0;i<46;i++){
  const d=i%2?1:-1,z=rnd()*12-4
  orb(g,0xd89e5f,d*(1.35+rnd()*.86),.015,z,.06+rnd()*.1,.018,.043)
 }
 for(const d of [-1,1])orb(g,0xc58a4e,d*3.58,.018,.51,2.1,.022,1.15)
 function basket(p,x,y,z,c){
  for(let j=0;j<5;j++)rod(p,j%2?0xc66830:0xf7b453,x,y+j*.071,z,.37+.026*j,.077)
  for(let j=0;j<44;j++){
   const r=.4*Math.sqrt(rnd())
   orb(p,c,x+r*cos(j*2.4),y+.56-.5*r,z+r*sin(j*2.4),.085,.082,.117)
  }
 }
 for(const d of [-1,1])for(let i=0;i<2;i++){
  const stall=group(g,d*(i?3.1:3.7),0,i?-4.4:.05)
  stall.rotation.y=-d*.38
  for(const x of [-1.57,1.57]){
   for(const z of [-.94,.94])rod(stall,0x76412a,x,1.32,z,.071,2.64)
   beam(stall,0x583629,[x,2.48,1],[x,2.91,-1],.068)
  }
  for(let j=0;j<9;j++){
   const x=(j-4)*.406,c=j%2?0xffdfa4:d===1?0x128575:0xbc473d
   box(stall,c,x,2.72,0,.414,.09,2.5).rotation.x=.19
   box(stall,c,x,2.34,1.22,.41,.32,.07)
   orb(stall,c,x,2.2,1.22,.202,.146,.046)
  }
  box(stall,0x955535,0,.48,.43,3.2,.96,1.11)
  box(stall,0xdd9351,0,.97,.43,3.41,.092,1.26)
  for(let j=-1;j<=1;j++)basket(stall,j,1.06,.41,[0x83391b,0xd17f29,0x803229][j+1])
  const lamp=group(stall,-d*1.38,1.83,1.12)
  rod(lamp,0x734b27,0,.32,0,.026,.69)
  rod(lamp,'!#ffdf71',0,0,0,.103,.32)
  for(const s of [-1,1])rod(lamp,0x9f5e22,0,s*.17,0,.14,.071)
  halo(lamp,0,0,0,1.54,0xffb74b)
 }
 if(n===1){
  box(g,0x19786b,0,.064,2.1,2.84,.107,1.67)
  for(const d of [-1,1]){basket(g,d*.61,.153,2.14,0x772f1f);box(g,0xfac55b,d*1.26,.13,2.1,.105,.019,1.67)}
  view(.4,1.84,4.92,.46,0,2.06)
 }else view(1.56,n===0?2.7:1.04,n===0?12.34:8.94,n===0?1.52:-.41)
 batch(g)
}
storyScenes.brothers=T=>makeStoryScene(T,hijraViews.brothers)
