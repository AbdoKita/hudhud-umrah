// Reuse the same faces, movement rig, lighting and touch camera as the rest of the game.
const madinahDad={skin:'#cc8c5a',hair:'#352921',height:1.25,gender:'boy',thobe:true}
function madinahBeard(head,add){
 for(const d of [-1,1]){
  add('#3f2d26',d*.275,-.182,.232,.093,.141,.123)
  add('#3f2d26',d*.105,-.122,.433,.117,.025,.029).rotation.z=-d*.16
 }
 add('#463128',0,-.31,.216,.296,.156,.17)
}
function createMadinahSet({T,scene,group,box,ball,cyl,shape,paint,flat,shadow,soft,arch,palm,minaret,batch,child,canopies}){
 const {PI,sin,cos}=Math
 const sidePanel=matchMedia('(orientation:landscape) and (max-height:550px)')
 const ivory='#fff5dc',gold='#e5a643',wood='#844025',teal='#12665b',dark='#153a46'
 const family={},actors={},steps=[],cups=[],dates=[],flock=[]
 const inside=group(scene),outside=group(scene),stand=group(inside,3,.04,1.6)
 const water=group(inside,3,0,-3.45),banners=[],leaf=group(stand,0,.704,0)
 let beam,pole,road,who,adult,lastMode,seconds,oldBricks,vendor,tray,wet,dry
 const rows={}
 function worshippers(id){
  if(!rows[id]){
   const row=rows[id]=group(inside)
   const lady=id==='mama'
   for(const [i,x] of [-10,-8.8,-7.6,7.6,8.8,10].entries()){
    const profile=lady?{...familyCast.mama,dress:['#42608c','#ab6677','#375658'][i%3],veil:['#e2ad94','#d6cfbc','#bdd8dc'][i%3]}:{...madinahDad,prayerCap:true}
    const p=child(lady?'mama':'visitor',profile,!lady)
    if(!lady)ball(p.head,ivory,0,.279,.04,.445,.215,.447)
    p.root.visible=true;p.root.rotation.y=PI;p.root.scale.setScalar(1.02)
    p.root.position.set(x,.04,i%2?-.9:-7.1)
    row.add(p.root)
   }
   batch(row)
  }
  for(const k of Object.keys(rows))rows[k].visible=k===id
 }
 function parentFor(id){
  if(family[id])return family[id]
  const dad=id==='dad',p=child(id,dad?{...madinahDad,prayerCap:true}:familyCast.mama,dad)
  if(dad){
   madinahBeard(p.head,(color,...args)=>ball(p.head,color,...args))
   cyl(p.head,ivory,0,.217,.04,.438,.116,.447,32)
   cyl(p.head,gold,0,.19,.04,.449,.021,.449,32)
   ball(p.head,ivory,0,.287,.04,.44,.225,.447)
  }
  return family[id]=p
 }
 function figure(id){
  if(!actors[id]){
   const actor=madinahActor(T,child,id)
   actors[id]=actor;actor.root.visible=false;scene.add(actor.root)
  }
  return actors[id]
 }
 function hide(){
  inside.visible=outside.visible=false
  for(const p of [...Object.values(family),...Object.values(actors)])p.root.visible=false
  for(const m of canopies)m.scale.set(1,1,1)
 }
 function enter(id,key){
  hide();lastMode=null;oldBricks=-1;seconds=0
  who=id;adult=players[id].gender==='girl'?'mama':'dad'
  inside.visible=key==='pillars'||key==='qibli';outside.visible=key==='madina'
  if(inside.visible)worshippers(adult)
  water.visible=pulpit.visible=green.visible=key==='pillars'
  const p=parentFor(adult)
  p.root.visible=true
  for(const l of p.legs)if(l.userData.street!=null)for(const shoe of l.children.slice(l.userData.street))shoe.visible=!inside.visible
  return p
 }
 // A low wooden stand with a hinged page. Arabic text is rendered by the accessible reading panel.
 for(const d of [-1,1]){
  box(stand,wood,0,.31,0,.12,.98,.62).rotation.z=d*.84
  const book=group(stand,d*.254,.594,0)
  book.rotation.z=d*.37
  box(book,teal,0,0,0,.57,.062,.75)
  box(book,ivory,0,.058,0,.532,.08,.728)
  for(const z of [-.29,.29])box(book,gold,0,.104,z,.422,.01,.022)
  for(let k=-3;k<4;k++)box(book,'#947448',0,.103,k*.072,.33,.005,.009)
 }
 box(leaf,ivory,.246,0,0,.49,.012,.71)
 const bookCase=group(inside,5,0,3.55)
 for(const d of [-1,1])box(bookCase,wood,d*.59,.67,0,.09,1.32,.46)
 for(const y of [.12,.67,1.28])box(bookCase,wood,0,y,0,1.28,.08,.48)
 for(let i=0;i<9;i++)for(const y of [.39,.96]){
  box(bookCase,[teal,dark,'#215246'][i%3],i*.121-.48,y,0,.11,.46,.4)
  for(const k of [-1,1])box(bookCase,gold,i*.121-.48,y+k*.144,.204,.096,.023,.014)
 }
 batch(bookCase)
 for(const x of [-.58,.58]){
  cyl(water,'#a89072',x,.23,0,.422,.44,.49)
  cyl(water,ivory,x,.92,0,.448,1.02,.412)
  for(const y of [.45,1.38,1.48])cyl(water,'#c59b58',x,y,0,.472,.072,.472)
  cyl(water,'#e1c18f',x,1.54,0,.17,.1)
  box(water,teal,x,.72,.454,.085,.082,.22)
  ball(water,'#2587a7',x,.8,.5,.065)
  for(let i=0;i<7;i++)cyl(water,ivory,x+.37,.91+i*.038,.34,.105,.171,.078)
 }
 batch(water)
 for(let i=0;i<2;i++){
  const cup=group(inside)
  cyl(cup,ivory,0,0,0,.12,.2,.082);cyl(cup,'#5dbed3',0,.102,0,.107,.007)
  cups.push(cup)
 }
 // Illustrative teaching landmark. The walking layout is not a real-world navigation map.
 const pulpit=group(inside,-4.5,.04,-10)
 for(let i=0;i<6;i++){
  box(pulpit,wood,0,.11*(i+1),1.25-i*.32,1.24,.22*(i+1),.34)
  box(pulpit,gold,0,.22*(i+1),1.41-i*.32,1.25,.032,.03)
 }
 for(let d of [-1,1]){
  cyl(pulpit,ivory,d*.64,1.86,-.45,.062,3.72)
  box(pulpit,gold,d*.64,1.38,.5,.08,.09,2.21).rotation.x=.55
 }
 cyl(pulpit,teal,0,4,-.43,.064,1,.97,8);ball(pulpit,gold,0,4.6,-.45,.095)
 box(pulpit,ivory,0,3.53,-.45,1.6,.19,1.36)
 batch(pulpit)
 const green=group(inside,0,0,-8.3)
 box(green,'#48a879',0,.039,0,7.3,.018,2.8)
 for(const z of [-1.31,1.31])box(green,gold,0,.052,z,7.3,.006,.032)
 for(let x=-3;x<=3;x++)for(let i=0;i<2;i++)box(green,'#8fcea3',x,.05,0,.51,.004,.51).rotation.y=i*.785
 batch(green)
 road=group(outside,0,.09,4)
 for(let i=-1;i<=1;i++)cyl(road,'#995426',i*.3,.05,.02,.075,.94,.048,7).rotation.z=1.1+i*.63
 for(let i=0;i<7;i++)ball(road,'#738635',sin(i*2)*.64,.063,cos(i*2)*.37,.18,.04,.08)
 const rack=group(outside,1.6,0,-18)
 for(let j=0;j<=3;j++)box(rack,wood,0,.1+j*.38,0,1.9,.06,.62)
 for(const x of [-.93,0,.93])box(rack,wood,x,.66,0,.068,1.2,.61)
 for(let j=0;j<3;j++)for(const x of [.32,.6,-.6,-.32])ball(rack,j===0?dark:'#a16839',x,.21+j*.38,0,.115,.1,.24)
 batch(rack)
 for(let i=0;i<7;i++){
  const bird=group(outside,0,0,0)
  ball(bird,'#8da6bc',0,.2,0,.16,.14,.26)
  ball(bird,'#3d777e',0,.31,.144,.115,.13,.106)
  ball(bird,'#687991',0,.432,.16,.12)
  ball(bird,gold,0,.423,.287,.042,.036,.066)
  for(const d of [-1,1]){
   ball(bird,dark,d*.088,.46,.216,.02)
   ball(bird,'#54667f',d*.125,.22,-.08,.068,.116,.237)
  }
  bird.rotation.y=i*1.9
  flock.push(bird)
 }
 function yard(b){
  box(b,'#efd29b',0,-.065,0,58,.14,43)
  for(let x=-9;x<=9;x++)for(const z of [-4,11]){
   if(Math.abs(x)===1||Math.abs(x)===2)continue
   if(Math.abs(x)===3||Math.abs(x)===5)palm(b,x*2.36,z,1.1)
  }
  for(let i=-6;i<=6;i++){
   const h=3+sin(i*8)*1.2
   box(b,i%2?'#cb8960':'#e6b787',i*4,h/2,-13,4.1,h,3)
  }
 }
 function quba(){
  const p=group(scene),b=group(p)
  yard(b)
  for(const d of [-1,1]){
   minaret(b,d*6.5,-6,.465);minaret(b,d*8.7,-10,.4)
   palm(b,d*4.8,-1,.83)
  }
  for(let i=-4;i<=4;i++){
   const a=group(b,i*2.9,0,-5)
   box(a,ivory,0,2.44,-1.65,2.91,4.88,3.5)
   box(a,teal,0,1.32,.2,1.6,2.69,.11)
   ball(a,teal,0,2.58,.19,.8,.83,.07)
   arch(a,2.9,4.18,.73)
   for(const x of [-1.32,1.32])cyl(a,ivory,x,1.5,.68,.154,3,.19)
   for(const y of [.29,4.34,4.79])box(a,gold,0,y,.16,2.93,.066,.12)
   const r=i===0?2.25:1.31
   ball(a,'#fffaf0',0,4.68,-1.48,r,r*1.05,r)
   cyl(a,gold,0,4.95+r,-1.48,.021,.75,.057)
   ball(a,gold,0,5.23+r,-1.48,.086)
  }
  for(const d of [-1,1])for(let k=0;k<4;k++)box(b,wood,d*1.84,.58+k*.1,-.7,.21,1.15+k*.22,.26)
  for(let i=0;i<4;i++){
   box(b,'#d29a5c',i*.91-1.37,.21,-.66,.9,.42,.58)
   const m=group(p,i*.91-1.37,.635,-.66)
   box(m,i%2?'#cc7943':'#b96438',0,0,0,.88,.407,.58)
   for(let j=0;j<8;j++)ball(m,'#de9157',.34*sin(j*4),.124*cos(j*13),.293,.032,.018,.007)
   steps.push(m)
  }
  batch(b);return p
 }
 function souq(){
  const p=group(scene),b=group(p)
  yard(b)
  for(let j=-2;j<=2;j++){
   const stall=group(b,j*5,0,-3-Math.abs(j)*1.8)
   for(const d of [-1,1])box(stall,wood,d*2.35,1.72,0,.18,3.44,.17)
   box(stall,wood,0,1.65,-1.33,4.82,3.3,.18)
   for(let i=-5;i<=5;i++){
    const color=i%2?ivory:j%2?'#178274':'#c34b32'
    box(stall,color,i*.444,3.55,0,.445,.11,3.1).rotation.x=.24
    ball(stall,color,i*.444,3.15,1.46,.223,.24,.083)
   }
   for(let i=-1;i<=1;i++){
    const x=i*1.28
    cyl(stall,'#b7773f',x,.47,.1,.64,.91,.43,14)
    for(const y of [.24,.66,.89])cyl(stall,gold,x,y,.1,.46+y*.23,.054,.46+y*.23,14)
    for(let k=0;k<34;k++){
     const r=Math.sqrt(k)*.091
     ball(stall,['#75372a','#ba5224','#ed9728'][i+1],x+r*sin(k*2.4),1.22-r*.51,.1+r*cos(k*2.4),.115,.095,.134)
    }
   }
  }
  for(let k=0;k<5;k++)box(b,k%2?'#a05e39':'#99512c',0,.87+k*.035,.33,4.47,.13,1.05)
  for(const x of [-1.8,1.8])box(b,wood,x,.49,.33,.2,.98,.5)
  pole=cyl(p,gold,0,1.45,.35,.07,1.71,.11)
  cyl(b,wood,0,1.12,.35,.34,.12,.38)
  beam=group(p,0,2.29,.35)
  box(beam,wood,0,0,0,2.68,.116,.11);ball(beam,gold,0,0,.07,.145)
  for(const d of [-1,1]){
   const pan=group(beam,d*1.26,0,0)
   banners.push(pan)
   for(const s of [-1,1])box(pan,gold,s*.223,-.34,0,.029,.831,.03).rotation.z=s*.57
   cyl(pan,gold,0,-.69,0,.54,.139,.37)
   if(d===1)cyl(pan,dark,0,-.47,0,.178,.35,.27)
   else for(let j=0;j<5;j++)dates.push(ball(pan,j%2?'#8c361c':'#b35622',.2*cos(j*2),-.54+Math.floor(j/3)*.169,.16*sin(j*2),.128,.104,.133))
  }
  vendor=child('seller',{...madinahDad,prayerCap:true,height:1.29},true)
  vendor.root.position.set(0,.03,-.56);vendor.root.visible=true
  ball(vendor.head,ivory,0,.293,.04,.45,.216,.455)
  madinahBeard(vendor.head,(color,...args)=>ball(vendor.head,color,...args))
  p.add(vendor.root)
  tray=group(p,0,1.13,.52)
  cyl(tray,'#c08a44',0,.07,0,.85,.21,.73,26)
  dry=group(tray);wet=group(tray)
  for(let i=0;i<12;i++){
   const x=i%4*.32-.48,z=.25*(Math.floor(i/4)-1)
   ball(dry,'#be662c',x,.3,z,.153,.114,.119)
   ball(wet,'#642219',x,.28,z,.153,.115,.12)
   ball(wet,'#90dffd',x+.018,.36,z+.076,.041,.052,.034)
  }
  batch(wet);batch(dry);batch(b);return p
 }
 function draw(c,eye,target,camera,dt,kid,parent){
  const action=c.action
  const change=lastMode!==action
  if(change){seconds=0;lastMode=action}
  seconds+=dt
  const portrait=camera.aspect<1
  const moving=action==='pray'||action==='read'||action==='water'||action==='row'
  if(change||moving){
   for(const a of Object.values(actors))a.root.visible=false
   if(moving){
    const people=[figure(who),figure(adult)]
    for(const [i,a] of people.entries()){
     const x=action==='water'?3:action==='read'?3:-3
     const z=action==='water'?-1.6:action==='read'?2.68:4
     a.root.visible=true
     const aligned=action==='row'&&!c.straight&&i===0
     // Keep both people on the same prayer line, with room for both sets of hands.
     const dx=(action==='row'||action==='pray') ? -.32+(i ? -.71 : .71) : (i ? -.78 : .07)
     a.root.position.set(x+dx,.065,z+(aligned?.57:0))
     a.root.rotation.y=PI
     if(action==='water'){
      const taking=i===c.drink
      a.set(taking?'drink':'jalsa')
      cups[i].visible=taking
      if(taking){
       a.hand(cups[i].position)
       cups[i].position.y-=.022
       cups[i].position.x-=.032
       cups[i].position.z-=.102
       cups[i].rotation.x=.28
      }
     }else if(change)a.set(action==='read'?'read':'stand')
     if(action==='pray'&&a.order!==c.order){a.order=c.order;a.move(c.order.key)}
     a.update(dt)
    }
    kid.root.visible=parent.root.visible=false
    camera.fov=portrait?46:41
    const offset=portrait?5.28:3.85
    if(action==='read'){
     eye.set(3.35+offset*.66,2.06,2.05-offset*.65)
     target.set(2.93,portrait?.18:.5,2.28)
     // Frame the book and both readers in the open half on short screens.
     if(sidePanel.matches){
      const shift=Math.min(1.85,.73*camera.aspect)
      eye.x-=shift*.68;target.x-=shift*.68
      eye.z-=shift*.73;target.z-=shift*.73
     }
    }else if(action==='water'){
     eye.set(3+offset*.83,1.88,-1.62-offset*.38)
     target.set(2.85,portrait?.33:.63,-1.94)
    }else{
     // Keep the camera inside the bay between pillars through the entire movement.
     const low=action==='pray'&&['sujud','jalsa','sujud2','tashahhud'].includes(c.order.key)
     const blend=calmJourney()?1:1-Math.exp(-dt*7.4)
     c.sideView=(c.sideView||0)+((low?1:0)-(c.sideView||0))*blend
     const angle=.37+c.sideView*.37, distance=3.85
     const split=sidePanel.matches
     const halfHeight=Math.max(portrait?1.85:1.44,(split?2.8:1.27)/camera.aspect)
     camera.fov=2*Math.atan(halfHeight/distance)*180/PI
     // Move the framing clear of the right-hand controls on a landscape phone.
     const shift=split ? .45*halfHeight*camera.aspect : .05
     const cx=-3.32-shift*cos(angle),cz=3.78-shift*sin(angle)
     eye.set(cx+distance*sin(angle),1.87-c.sideView*.73,cz-distance*cos(angle))
     target.set(cx,(portrait?.53:.78)-c.sideView*(portrait?.27:.43),cz)
    }
   }
  }
  if(inside.visible){
   stand.visible=action!=='water'
   leaf.visible=!calmJourney()&&c.pageTime<.46
   leaf.rotation.z=.37+(PI-.74)*Math.min(1,(c.pageTime||0)*2.3)
   if(action!=='water')for(const cup of cups)cup.visible=false
  }
  if(outside.visible){
   road.visible=c.goal==='road'
   for(const [i,b] of flock.entries()){
    b.visible=action==='shade'
    b.position.set((i-3)*.92,.04+.065*Math.abs(sin(seconds*4+i)),32.3+.61*sin(i+seconds*.64))
   }
   if(action==='shade'){
    const open=calmJourney()?1:Math.min(1,seconds/2.6)
    for(const m of canopies)m.scale.x=m.scale.z=.07+.93*open*open*(3-2*open)
    eye.set(0,2.25,43);target.set(0,3.3,19);camera.fov=78
    kid.root.position.set(.65,.032,35.1);parent.root.position.set(-.66,.032,35.1)
    kid.root.rotation.y=parent.root.rotation.y=PI
    return true
   }
  }
  if(c.key==='quba'){
   if(oldBricks!==c.bricks){seconds=0;oldBricks=c.bricks}
   steps.forEach((m,i)=>{
    m.visible=i<c.bricks
    m.position.y=.635+(i===c.bricks-1&&!calmJourney()?Math.max(0,1-seconds*2.6)**2:0)
   })
  }
  if(c.key==='souq'){
   const selling=action==='sale'
   tray.visible=selling;beam.visible=pole.visible=!selling
   vendor.root.position.x=selling?0:.74
   const cover=calmJourney()?1:Math.min(1,Math.max(0,seconds-.45)/1.2)
   vendor.arms[0].rotation.x=selling?-1.08-.35*Math.sin(cover*PI):-.36
   vendor.arms[1].rotation.x=selling?-.95:-.1
   // The damp layer is concealed inside the tray until the child uncovers it.
   dry.position.y=c.revealed?-.08:.31*(1-cover)
   dry.position.x=c.revealed?-.28:-.49*(1-cover)
   dry.scale.x=c.revealed?.67:1
   wet.visible=!!c.revealed
   wet.scale.x=.8
   wet.position.x=.16
   wet.position.y=.18
   if(selling){
    kid.root.visible=parent.root.visible=false
    camera.fov=portrait?48:46
    eye.set(0,3,portrait?4.7:5.6);target.set(0,1.41,.1)
    return true
   }
   const tilt=(c.amount-c.weight)*.096
   beam.rotation.z+=(tilt-beam.rotation.z)*(calmJourney()?1:1-Math.exp(-dt*9))
   banners.forEach(a=>a.rotation.z=-beam.rotation.z)
   dates.forEach((a,i)=>a.visible=i<c.amount)
  }
  if(action==='build'||action==='weigh'){
   const build=action==='build'
   camera.fov=portrait?54:46
   eye.set(0,build?2.4:2.64,portrait?12.9:6.35);target.set(0,build?.89:1.46,0)
   for(const [i,person] of [kid,parent].entries()){
    person.root.position.set(i?-2.1:2.1,.014,build?.73:1.16)
    person.root.rotation.y=i?1.32:-1.32
    for(const arm of person.arms)arm.rotation.x=build&&seconds<.47?-1.16:-.37
   }
   return true
  }
  return moving
 }
 return {enter,hide,quba,souq,draw}
}
