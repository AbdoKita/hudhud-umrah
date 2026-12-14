// Evocative scenery, not an architectural reconstruction.
const makkahViews={}
function makkahValley(h,evening=false){
 const {root,group,rock,orb,field,hills,palm,batch,sun,night,moon,rnd,cos,sin}=h
 field(evening?0x866475:0xf3c98d)
 hills(evening?0x473865:0xb9684c,evening?0x282b53:0x91605e)
 if(evening){night();moon(root,-4.8,6.1,-10,1)}
 else sun(root,-5.5,6.7,-11,1)
 const g=group()
 for(let i=0;i<100;i++){
  const r=4.2+rnd()*7,a=i*2.36,s=.09+rnd()*.38
  rock(g,evening?0x60466a:i%2?0xc78254:0xdd9d68,r*cos(a),0,r*sin(a),s,s*.72,s*.83)
 }
 for(const side of [-1,1]){
  orb(g,evening?0x645070:0xe9ab6d,side*8,-.33,-6,5,.8,6)
  for(let i=0;i<7;i++)rock(g,evening?0x443661:0xbc7758,side*(7+rnd()*4),-.3,-5+i*1.6,2,1+rnd()*2,1.8)
 }
 batch(g)
}
makkahViews.foundations=(n,h)=>{
 const {root,group,box,orb,view,batch,target,halo,anim,sin,cos}=h
 makkahValley(h)
 view(n===0?.75:1.56,n===0?6:3.2,n===0?13:10,5.1)
 const colors=[0x785550,0x946d5e,0xa37a67,0x715454]
 const base=group()
 orb(base,0xda9965,.4,.018,.1,3.8,.05,3.3)
 for(let i=0;i<7;i++){
  const g=group(root,0,.23+.47*i,0)
  for(const d of [-1,1]){
   for(let j=-2;j<=2;j++)box(g,colors[(i+j+6+d)%4],j*.86,0,d*1.92,.842,.45,.52)
   for(let j=-1;j<=1;j++)box(g,colors[(i+j+6-d)%4],d*1.89,0,j*1.1,.52,.45,1.074)
  }
  batch(g)
  if(i<2||n===2)continue
  g.visible=false
  if(n===0)continue
  const marker=group(root,0,g.position.y,1.98)
  box(marker,'!#ffcb42',0,0,0,1.06,.5,.62)
  const glow=halo(marker,0,.08,.46,3.1)
  const y=g.position.y
  target(marker,'row'+(i-2),2.5,(v,{k,time})=>{
   marker.visible=k===i-2;glow.material.opacity=.74+.22*sin(time*5)
   g.visible=v>0;g.position.y=y+1.55*(1-v);g.scale.y=.25+.75*v
  },true)
 }
 if(n===2)for(let j=0;j<14;j++){
  const mote=orb(root,'!#fff2b4',3*cos(j*2.4),0,3*sin(j*2.4),.044)
  anim(({time})=>{mote.position.y=(.67*time+j*.44)%5})
 }
}
storyScenes.foundations=T=>makeStoryScene(T,makkahViews.foundations)
