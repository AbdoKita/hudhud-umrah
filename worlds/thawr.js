// Shared Hijrah scenery. Illustrative landscapes, no human figures or silhouettes.
const hijraViews={}
function hijraOasis(h,evening=false){
 const {root,colors,field,hills,group,box,orb,palm,batch,rnd,sun}=h
 colors(evening?0x73558e:0x41bfdb,evening?0xffb678:0xffe7ad,.91)
 sun(root,-6,5.8,-14,1.42)
 field(0xe7b675);hills(0xba7658,0x98627a)
 const g=group()
 for(let j=-5;j<=5;j++){
  const x=j*3.3,z=-8-rnd()*3,y=1.8+rnd()*1.8
  box(g,0xe5a061,x,y/2,z,3.1,y,3)
  box(g,0x9a573c,x,y-.23,z+1.52,3.1,.13,.17)
  box(g,0x6c3c31,x,.66,z+1.51,.82,1.32,.12)
  for(const d of [-1,1]){
   box(g,evening?'!#ffce6a':0x584439,x+d,y-.8,z+1.51,.36,.54,.15)
   box(g,0xffcb85,x+d*1.38,y,z+1.34,.26,.43,.33)
  }
  if(j%2)palm(g,x+.55,z+2,1.5+rnd()*.55)
 }
 for(const side of [-1,1])for(let i=0;i<4;i++){
  const x=side*(5.4+rnd()*3),z=i*3-5
  orb(g,0xc18b54,x,.018,z,1.57,.02,.79);palm(g,x,z,1.2+rnd()*.81)
 }
 batch(g)
}
function hijraMarker(h,x,y,z){
 const g=h.group(h.root,x,y,z)
 h.halo(g,0,0,0,2.5);h.orb(g,'!#fff0a1',0,0,0,.14)
 for(let i=0;i<10;i++)h.orb(g,'!#ffcf42',.34*h.cos(i*.628),.34*h.sin(i*.628),0,.037)
 h.anim(({time})=>{g.position.y=y+.07*h.sin(time*3);g.rotation.z=.32*time})
 return g
}
hijraViews.thawr=(n,h)=>{
 const {root,group,view,night,moon,rock,field,hills,batch,rnd,anim,colors,sun,halo}=h
 const g=group()
 if(n===2){colors(0x8063ae,0xffad73,.74);sun(root,4,6.2,-13,1.6)}
 else {night();moon(root,-4,7.35,-9,1.05)}
 hills(0x514874,0x534b77);field(0x615478)
 for(let i=0;i<24;i++){
  const x=(i%2?1:-1)*(2+rnd()*8),y=1.1+5.25*(1-Math.abs(x)*.1)*rnd()
  rock(g,i%3?0x584870:0x78618a,x,-.1,-3.8-rnd()*2,2.65,y,2.7)
 }
 rock(g,0x262439,0,1.52,-3.35,3,2.5,1.83)
 for(const d of [-1,1]){
  rock(g,0x665579,d*2.9,1.06,-1.35,1.64,2.49,2.18).rotation.z=d*.25
  rock(g,0x786485,d*1.96,2.96,-.92,1.35,1.51,1.46).rotation.z=d*.73
  for(let i=0;i<22;i++){
   const z=rnd()*9,x=d*(1.69+rnd()*4)
   rock(g,i%2?0x574860:0x927484,x,.06,z,.15+rnd()*.54,.11+rnd()*.47,.45)
  }
 }
 rock(g,0x8c759a,.1,4.1,-1,2.82,1,1.86).rotation.z=-.12
 rock(g,0x897190,0,-.1,3.3,1.83,.17,5.9)
 for(let i=0;i<12;i++)halo(root,(i%2?1:-1)*(2+rnd()*3),.25+rnd()*.81,rnd()*6,.27,0xffd985)
 batch(g)
 if(n===1){
  view(1.95,.54,7.5,.45,0,-.5)
  let steps=1.65
  anim(({dt})=>{if(steps>0&&globalThis.storyPlayer?.footsteps?.()&&!pop.open&&!document.hidden){walkingSound(dt,true,true);steps-=dt}})
 }else view(2.42,1.1,12.5,n===0?1.6:-2.1)
}
storyScenes.thawr=T=>makeStoryScene(T,hijraViews.thawr)
