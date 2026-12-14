hijraViews.masjid=(n,h)=>{
 const {root,group,box,rod,beam,view,batch,target,orb,rnd}=h
 hijraOasis(h)
 const base=group(),posts=group(),walls=group(),roof=group()
 box(base,0xeec07f,0,.034,0,8,.07,5.64)
 for(let i=0;i<32;i++){
  const x=(i%8)*.55-1.92,y=.167+Math.floor(i/8)*.283
  box(base,i%2?0xbf6d42:0xd08b55,4.53+x*.32,y,1.75+x,.43,.26,.52)
 }
 for(const z of [-2.1,0,2.1])for(const x of [-3,-1,1,3]){
  rod(posts,0x895132,x,1.33,z,.143,2.66)
  for(let i=0;i<7;i++)rod(posts,0xad6a3d,x,.28+i*.346,z,.151,.062)
  orb(posts,0x845a35,x,.063,z,.37,.045,.29)
 }
 const brick=(x,y,z,side)=>box(walls,[0xdf9959,0xdc9454,0xedab6a][Math.floor(rnd()*3)],x,y,z,side?.32:.685,.288,side?.685:.32)
 for(let row=0;row<8;row++){
  for(let i=-5;i<=5;i++)brick(i*.7,row*.295+.184,-2.44,false)
  for(const d of [-1,1])for(let i=-3;i<=3;i++)brick(d*3.71,row*.295+.184,i*.7,true)
 }
 for(const z of [-2.1,0,2.1])beam(roof,0x7e492b,[-4,2.64,z],[4,2.64,z],.118)
 for(let i=0;i<42;i++){
  const x=-3.93+i*.192
  box(roof,[0xb19543,0xcab556,0xd6c264][i%3],x,2.79,0,.207,.123,5.52+rnd()*.28)
 }
 for(const p of [base,posts,walls,roof])batch(p)
 const parts=[posts,walls,roof]
 parts.forEach((part,i)=>{
  part.visible=n===2
  if(n!==1)return
  const [x,y,z]=[[-1,1.28,1.97],[.07,1.28,-1.94],[0,2.98,.95]][i]
  const light=hijraMarker(h,x,y,z)
  target(light,'build'+i,1.63,(v,{k})=>{
   light.visible=i===k
   part.visible=v>0
   if(i!==2)part.scale.y=v
   else part.position.y=(1-v)*1.54
  },true)
 })
 const frame=wide=>view(wide?1.05:1.39,n===0?5.36:3.28,wide?15.12:12.62,n===2?-3.88:2.85)
 frame(false);h.anim(({aspect})=>frame(aspect>1.4))
}
storyScenes.masjid=T=>makeStoryScene(T,hijraViews.masjid)
