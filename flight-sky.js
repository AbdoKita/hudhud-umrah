// Loaded on demand. All coordinates in the save are fractions of the play field.
// Scenery is painted once into small tiles. The playable strip stays above the skyline.
window.flightSky=function(view,s,calm,notify){
 const PI=Math.PI,TAU=2*PI,{sin,cos,min,max,abs}=Math,clamp=(v,l,h)=>max(l,min(h,v))
 const pen=view.getContext('2d',{alpha:false})
 let c=pen,w,h,dpr,top,depth,radius,unit,tx=s.x,ty=s.y,vx=0,vy=0,flash=0,show=0,pose=0,clock=s.t
 let wingPhase=clock*12,effort=.55
 let cheap=mobile.lowPower===true||navigator.hardwareConcurrency<=3,slowFrames=0,sky,layer
 const paths=new Map(),dust=[],level=s.level
 const path=d=>{if(!paths.has(d))paths.set(d,new Path2D(d));return paths.get(d)}
 function fill(d,color,stroke,width=1){
  const p=typeof d==='string'?path(d):d
  c.fillStyle=color;c.fill(p)
  if(stroke){c.lineJoin='round';c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
 }
 function line(d,color,width=2){c.lineCap='round';c.lineJoin='round';c.lineWidth=width;c.strokeStyle=color;c.stroke(path(d))}
 function oval(x,y,a,b,color){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=color;c.fill()}
 function rect(x,y,a,b,color){c.fillStyle=color;c.fillRect(x,y,a,b)}
 function grad(y,end,...colors){
  const g=c.createLinearGradient(0,y,0,end)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
 }
 function place(x,y,scale=1,angle=0){c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale)}
 const done=()=>c.restore()
 function cloud(x,y,k,mist=false){
  place(x,y,k)
  fill('M-62 10 Q-75 0 -61 -10 Q-52 -16 -39 -15 C-32 -49 9 -52 17 -24 Q42 -35 46 -11 C82 -13 79 13 57 15 Q8 21 -62 10',mist?grad(-40,18,'#b3d0e6','#6682af') :grad(-40,18,'#fff','#fffef6','#cce9f9'))
  if(mist){
   line('M-39 2Q-26 -8 -13 2T12 2T39 2','#dae7f5',4)
   line('M-11 12H22','#bcd6ea',3)
  }
  done()
 }
 function palm(x,y,k){
  place(x,y,k)
  fill('M-6 0Q-8 -44 2 -73L7 -71Q1 -40 7 0','#9e5d39')
  line('M-1 -5Q-4 -38 4 -68','#e29750',3)
  for(const side of [-1,1]){
   place(3,-65,1);c.scale(side,1)
   for(let i=0;i<3;i++){
    place(0,0,1-i*.1,-.52+i*.57)
    fill('M0 0 Q19 -31 50 0Q31 -6 26 -1L26 -7 19 1 18 -5 12 1 9 -3Z',['#52b86d','#19875f','#076957'][i])
    done()
   }
   oval(6,4,4,7,'#e47b36');done()
  }
  done()
 }
 function tower(x,y,k){
  place(x,y,k)
  rect(-7,-102,14,102,'#ffeac1');rect(1,-102,6,102,'#dcac81')
  for(const cy of [-84,-55,-27]){
   rect(-11,cy,22,5,'#be7754');rect(-12,cy-3,24,4,'#fff4c5')
   rect(-2,cy+9,4,8,'#5f938e')
  }
  fill('M-9 -100 0 -127 9 -100','#128278');oval(0,-128,2.6,3,'#ffb12b')
  done()
 }
 function arcade(x,y,n){
  place(x,y);rect(0,-37,24*n,38,'#fff2cb')
  for(let i=0;i<n;i++){
   place(i*24,0)
   fill('M3 0V-15Q3 -24 12 -28Q21 -24 21 -15V0','#aa6a51')
   fill('M7 0V-15Q7 -21 14 -25Q21 -21 21 -15V0','#648897')
   rect(0,-34,24,3,'#da9a5c');rect(0,-39,22,4,'#fff8de');done()
  }
  done()
 }
 function dome(x,y,k,gold){
  place(x,y,k)
  line('M0 -80V-59','#916330',3);oval(0,-77,4,4,'#ffd35c')
  fill('M-57 0 Q-62 -48 0 -70 Q61 -49 57 0Z',gold?grad(-70,0,'#fff080','#ffbc26','#c67612'):grad(-70,0,'#51d282','#05955e','#046355'))
  for(let i=-2;i<=2;i++){
   c.strokeStyle='#ffffff48';c.lineWidth=2;c.beginPath();c.moveTo(0,-69);c.quadraticCurveTo(i*24,-47,i*22,-2);c.stroke()
  }
  rect(-59,-4,118,8,'#ffe69b');done()
 }
 function tile(id){
  const cvs=document.createElement('canvas');cvs.width=960;cvs.height=480
  c=cvs.getContext('2d');c.scale(2,2);c.translate(240,202)
  const grass=id===1,sea=id===3
  if(id===5){
   for(const x of [-100,30,95]){
    place(x,0,x===30?1:.68)
    fill('M-145 0 -9 -156 Q-3 -165 6 -155 L135 0','#6c8cb4')
    fill('M0 -159 135 0 8 0 28 -55','#52679b')
    fill('M-55 -103 -6 -159 Q0 -165 6 -155L50 -100 21 -114 10 -95 -9 -120 -28 -107 -28 -118','#fff6e4');done()
   }
  }else if(sea){
   for(let j=0;j<2;j++){
    place(j?82:-64,j?-10:0,j?.6:1)
    fill('M-65 -31H62L38 -5H-46Z','#9c533e');rect(-54,-26,108,5,'#ffbf4d')
    line('M0 -29V-143','#9c533e',4)
    fill('M-5 -136Q-46 -87 -57 -37L-5 -44Z','#fc7852')
    fill('M6 -126 48 -43 6 -38Z','#fff9d5');done()
   }
  }else if(grass){
   for(let j=-3;j<=3;j++){
    place(50*j,0,1-.12*abs(j))
    rect(-7,-85,14,83,'#935f43');oval(0,-87,45,54,'#22895e');oval(-11,-105,35,37,'#65bc56')
    for(let i=0;i<7;i++)oval(sin(i*5)*28,-107+cos(i*4)*25,6,7,'#ffad22')
    done()
   }
  }else{
   if(id!==4){tower(-123,-31,.9);tower(123,-31,1.08)}
   arcade(-156,-8,13)
   if(id===0){
    // The Makkah tile shows the skyline beside the sanctuary, never the Kaaba below the bird.
    for(const side of [-1,1])for(let j=0;j<3;j++){
     const x=side*(42+22*j),height=94-j*15
     rect(x-13,-height,27,height-22,'#d19a70')
     rect(x-12,-height+2,6,height-24,'#ffcd8a')
     for(let y=-height+7;y<-28;y+=11)rect(x-4,y,12,5,'#714e54')
    }
    rect(-28,-134,56,120,'#b97650');rect(-22,-133,44,113,'#efbe83')
    for(let j=0;j<5;j++)rect(-16+j*7,-93,4,68,'#6a6869')
    fill('M-34 -130L0 -171 34 -130Z','#1a7364','#ffc552',4)
    line('M0 -163V-185','#ffbe35',5)
    fill('M5 -199A12 12 0 1 0 13 -183Q-5 -177 5 -199','#ffd447')
    oval(0,-120,27,27,'#ffcc59');oval(0,-120,22,22,'#fdfbe5')
    for(let j=0;j<12;j++)oval(17*sin(j*PI/6),-120+17*cos(j*PI/6),1.65,1.65,'#23595b')
    line('M-9 -126L0 -120 8 -132','#203c49',3)
    arcade(-107,-5,9)
   }else if(id===2){
    tower(63,-22,1.18);dome(-23,-57,1.09,false);arcade(-95,-6,6)
    rect(-94,-56,144,12,'#ffecbd')
   }else{
    dome(0,-78,1.12,true)
    fill('M-110 -58 -63 -78H63L110 -58V-8H-110Z','#08799c')
    rect(-61,-76,122,70,'#19a5bf')
    for(let i=-5;i<=5;i++){
     const j=abs(i)>3?12:0
     rect(i*18-5,-54+j,10,37-j,'#fdd369')
     rect(i*18-3,-50+j,6,33-j,'#194b76')
    }
    rect(-62,-70,124,5,'#fed576')
   }
  }
  if(!sea){palm(-157,4,1.17);palm(157,4,.86);palm(186,11,1.2)}
  oval(0,14,222,27,sea?'#34bacc':grass?'#68bc54':'#fab769')
  if(!sea)for(let i=-6;i<=6;i++)oval(i*29,15+sin(i*4)*7,26,13+abs(i),i%2?'#14886d':'#39ab70')
  else for(let i=0;i<6;i++)rect(-150+47*i,4+sin(i*3)*6,35,3,'#c2fbf6')
  c=pen;return cvs
 }
 const tiles=[]
 function resize(){
  w=view.clientWidth;h=view.clientHeight
  dpr=min(devicePixelRatio,cheap?1:1.75,Math.sqrt(2300000/(w*h)))
  view.width=Math.round(w*dpr);view.height=Math.round(h*dpr)
  c=pen;c.setTransform(dpr,0,0,dpr,0,0)
  const short=h<500
  unit=clamp(min(w,h)/385,.79,1.42);radius=unit*(short?29:36)
  top=(short?77:92)+radius;depth=max(66,h-top-(w>=600?98:158)-radius)
  sky=grad(0,h,'#2296dc','#60d0f5','#a3ecfc','#ffe5a2','#ffb575')
  layer=document.createElement('canvas');layer.width=view.width;layer.height=view.height
  c=layer.getContext('2d');c.scale(dpr,dpr);rect(0,0,w,h,sky)
  const sx=w*.78,sy=h*.244
  const glow=c.createRadialGradient(sx,sy,1,sx,sy,147*unit)
  glow.addColorStop(0,'#fffcc3');glow.addColorStop(1,'#fffecc00')
  rect(0,0,w,h,glow);oval(sx,sy,33*unit,33*unit,'#fffbd1')
  for(let j=0;j<3;j++){
   const base=h*(.72+j*.08)
   c.beginPath();c.moveTo(0,h)
   for(let i=0;i<=w+5;i+=4)c.lineTo(i,base+unit*(26*sin(i/73+j*4)+12*cos(i/31+2*j)+4*sin(i/15)))
   c.lineTo(w,h);c.fillStyle=['#86c9ce','#5facb5','#348d99'][j];c.fill()
  }
  c=pen
 }
 function scene(){
  c.drawImage(layer,0,0,w,h)
  const span=w+284*unit
  for(let i=0;i<7;i++){
   const x=(span*((i*.382+1)%1+20)-(calm?5:13)*clock*(1+i%3))%span-130*unit
   c.globalAlpha=i%2?.57:.87
   cloud(x,h*[.23,.53,.34,.65,.14,.57,.69][i],unit*(.64+(i%3)*.38))
  }
  c.globalAlpha=1
  const u=min(w/405,h/625,1.65),period=max(435*u,w*.7)
  const start=s.dist/(speed*9)
  for(let i=Math.floor(start)-1;i<=Math.ceil(start)+1;i++){
   const x=w*.54+(i-start)*period
   if(x< -235*u||x>w+235*u)continue
   const id=(i+6)%6
   tiles[id]??=tile(id)
   c.drawImage(tiles[id],x-240*u,h-247*u-(h>=600?39:0),480*u,240*u)
  }
  for(let i=0;i<9;i++)cloud((i*(w+200)/8+10000*(w+200)-clock*(calm?8:42))%(w+200)-100,h+16*unit,1.65*unit)
 }
 // Layered paths from the game's guide.svg. Wing and tail turn about their roots.
 function bird(x,y,r){
  const joy=flash>0||show>0,hit=s.guard>1.45,t=show?1-show:0
  const spin=pose===0&&!calm?TAU*t:0
  const tilt=clamp(vy*.2+vx*.09,-.39,.39)+(pose===1?sin(t*TAU)*.53:0)
  const flap=sin(wingPhase)*(calm?.25:.26+.65*effort)
  const trail=clamp(.55+vx*.5+(s.boost?.42:0),0,1)
  if(!calm){
   for(let j=0;j<4;j++){
    const travel=(clock*1.85+j*.29)%1
    const behind=x-r*(1.15+travel*2.1),height=y+r*(j*.37-.55)-vy*travel*13
    c.globalAlpha=(1-travel)*.8*trail;c.strokeStyle='#f1ffff';c.lineWidth=1.9*unit
    c.beginPath();c.moveTo(behind,height);c.lineTo(behind-r*(.4+travel),height+vy*4);c.stroke()
   }
   c.globalAlpha=1
  }
  place(x,y,r/61,(calm?tilt*.35:tilt)+spin)
  c.translate(-64,-65)
  place(70,80,1,-.42+flap*.81)
  fill('M0 0 Q-15 -21 -62 -35 Q-58 -1 -22 9 L0 14Z','#193652')
  line('M-48 -28Q-41 -5 -32 1M-29 -18Q-25 -5 -15 5','#fff5d4',4);done()
  const gold=grad(3,120,'#fff07c','#ffb335','#ec641a')
  place(41,86,1,flap*.17-tilt*.44)
  fill('M20 -6Q-25 -1 -47 27L16 20','#124057')
  line('M-26 12L-20 22','#fff',5);done()
  fill('M44 43C36 33 7 32 11 21S45 21 54 35C47 23 20 16 30 6S60 20 64 34C67 20 51 4 64 3S80 25 74 41',gold,'#e67a16',2)
  fill('M22 17Q16 22 18 31Q2 23 15 17M43 8Q36 9 35 19Q20 8 34 4M73 9L59 12Q55 -4 69 4','#16364d')
  fill('M30 68C22 13 112 7 106 71C115 102 90 125 58 120C19 115 21 90 30 68',gold)
  oval(75,93,28,24,grad(68,118,'#fffdf2','#ffd792'))
  for(const [ex,ey,rx,ry] of [[54,61,16,19],[90,58,13,17]]){
   if((clock%3.8>3.66||joy)&&!hit){
    place(ex,ey);line('M-10 2 Q0 -13 10 2','#16364d',5);done()
   }else{
    oval(ex,ey,rx,ry+(hit?3:0),'white')
    oval(ex+4,ey+1+clamp(vy*3,-4,4),hit?6:rx*.65,hit?8:ry*.68,'#122b45')
    oval(ex+1,ey-4,3.5,3.5,'white')
   }
  }
  if(abs(vy)>.5&&!joy&&!hit)line('M43 37L57 41M85 39L96 34','#833c1c',3)
  if(joy||hit)fill('M76 77Q82 111 110 83Z','#ab493b')
  fill('M71 73Q94 61 122 86Q94 76 81 88Z','#172d43')
  fill('M76 74Q92 66 117 83Q90 73 76 74','#487089')
  oval(47,81,8,4,'#f27438')
  place(43,83,1,.12+flap)
  c.scale(1+.14*cos(wingPhase),1-.22*abs(flap))
  fill('M0 -7 Q-28 -7 -58 -24 Q-54 8 -27 20 Q16 26 9 3Z','#16405a')
  line('M-36 -10 Q-32 5 -13 16M-22 -5Q-17 6 -3 11','#fff',5);done();done()
 }
 function star(x,y,k){
  place(x,y,k,sin(clock*3+x*.002)*.13)
  oval(0,0,23,23,'#fffdbd40')
  fill('M-3 -17Q0 -23 3 -17L8 -8 18 -6Q23 -5 19 0L12 7 13 17Q13 21 8 19L0 15 -10 19Q-14 21 -14 16L-12 7 -19 0Q-23 -5 -17 -6L-7 -8Z',grad(-20,18,'#fff99d','#ffdb29','#ff9c12'),'#fff9cc',3)
  line('M-11 -3L-4 -5 0 -13','#fff',3);done()
 }
 function item(a,x,y){
  if(a.kind==='star'){star(x,y,unit*(a.id===0?1.25:.85));return}
  place(x,y,unit)
  switch(a.kind){
   case 'feather':
    c.rotate(.48+sin(clock*3)*.18)
    fill('M0 25 Q-24 2 0 -26Q18 -14 16 0L8 6 15 5Q13 16 0 25',grad(-22,20,'#ffdd8e',a.id%2?'#fd6f7e':'#a07af2'),'#fff',3)
    line('M0 29V-13','#fff5d6',3);break
   case 'card':
    c.rotate(-.16+sin(clock*3)*.15)
    c.fillStyle='#047369';c.beginPath();c.roundRect(-23,-29,46,58,8);c.fill();c.lineWidth=4;c.strokeStyle='#fff3a3';c.stroke()
    star(0,0,.73);if(x>w*.61)cloud(-5,3,.45)
    break
   case 'gate':
    for(const [width,color] of [[17,'#fffbb54d'],[9,'#ffa828'],[5,'#ffffd2']]){
     c.lineWidth=width;c.strokeStyle=color;c.beginPath();c.ellipse(0,0,24,42,0,0,TAU);c.stroke()
    }
    star(22*sin(clock*3),42*cos(clock*3),.44);break
   case 'mist':cloud(0,5,.65,true);break
   case 'bird':
    place(0,0,1,sin(clock*5)*.1)
    fill('M-24 0 Q-5 -27 22 -6 L36 -13 29 6 Q-4 24 -24 0','#685494','#fff',2)
    oval(-14,-4,3,4,'#fff');fill('M-22 -4 -34 1 -20 4Z','#ff9135')
    place(1,-2,1,sin(clock*10)*.65);fill('M0 5Q-9 -13 27 -25 Q24 -4 0 5','#8e78bf');done();done();break
   case 'balloon':
    rect(-7,22,14,14,'#935a3e')
    fill('M-6 25C-67 -50 67 -50 6 25Z','#ff7469','#fff',2)
    fill('M0 23C-25 -43 25 -43 0 23Z','#fff3bf');rect(-8,20,16,6,'#b44d48');break
   case 'tower':
    rect(-19,0,38,h/unit,'#ab6681');rect(-13,0,11,h/unit,'#e99983')
    for(let i=11;i*unit<h-y;i+=26)rect(-19,i,38,6,'#ffd591')
    fill('M-26 0Q-27 -16 -12 -19H12Q27 -16 26 0Z','#b95066','#fff4ce',3)
    oval(0,-21,7,7,'#ffce50');break
  }
  done()
 }
 const objects=[],speed=([.205,.274,.334][level])*(calm?.83:1)
 // A fixed route makes a restored round identical. Distances include a short run-in.
 const add=(at,kind,y)=>objects.push({id:objects.length,x:.24+speed*at,kind,y})
 const lane=t=>.47+sin(t*.64)*[.13,.245,.32][level]
 for(let i=0;i<49;i++){
  const at=1.45+i*1.02
  if(abs(at-26)<1.1||[11,32,44].some(n=>abs(at-n)<.8))continue
  add(at,'star',i<3?.48:lane(at))
 }
 for(const t of [6,14,21,29,37,47])add(t,'feather',clamp(lane(t)+.15,.13,.91))
 for(const t of [11,32,44])add(t,'gate',lane(t))
 add(26,'card',[.48,.34,.15][level])
 const risks=level===0?[9,20,34,46]:level===1?[8,13,18,23,30,36,41,48]:[7,10,13,16,19,22,29,33,37,40,43,46,49]
 risks.forEach((t,i)=>{
  const y=lane(t)>.48?.14:.82
  const type=i%4===2&&y<.5?'bird':['mist','bird','tower','balloon'][i%4]
  add(t,type,level===0?y:(i%3===1?.49:y))
 })
 const taken=new Set(s.taken)
 function burst(x,y,count){
  if(calm)return
  for(let i=0;i<(cheap?3:count);i++){
   const a=i*2.4
   dust.push({x,y,vx:cos(a)*90,vy:sin(a)*90,life:.49})
  }
 }
 function collect(a,x,y){
  taken.add(a.id);s.taken.push(a.id)
  switch(a.kind){
   case 'star':s.stars++;if(s.stars%10===0)s.tricks++;break
   case 'feather':s.feathers++;break
   case 'gate':s.boost=2;break
   case 'card':s.card=true;break
   default:
    s.hits++;s.guard=2.4;s.slow=.8
    if(s.hits===2)s.feathers=max(0,s.feathers-1)
    notify('hit');return
  }
  flash=.28;burst(x,y,9);notify(a.kind)
 }
 function paint(dt,playing){
  scene()
  const px=s.x*w,py=top+s.y*depth
  for(const a of objects){
   if(taken.has(a.id))continue
   // The first star gently homes in if the child is exploring the controls.
   const pull=a.id===0?clamp((s.t-.7)/1.35,0,1):0
   const x=(a.x-s.dist)*w*(1-pull)+px*pull
   if(x< -85||x>w+85)continue
   const y=(top+a.y*depth)*(1-pull)+py*pull+(a.kind==='bird'?unit*12*sin(clock*2):0)
   const dx=abs(x-px),dy=abs(y-py),isPrize=['star','card','feather','gate'].includes(a.kind)
   const tol=radius*.48
   const hit=isPrize?Math.hypot(dx,dy)<(a.kind==='gate'?58:([59,46,39][level]))*unit:
    a.kind==='tower'?dx<tol+17*unit&&py>y-14*unit-tol:
    a.kind==='mist'?dx<tol+34*unit&&dy<tol+12*unit:Math.hypot(dx,dy)<tol+17*unit
   if(playing&&s.hits<3&&hit&&(isPrize||(!s.guard&&s.t>5))){
    collect(a,x,y);continue
   }
   item(a,x,y)
  }
  if(!cheap)oval(px,py+radius*1.26,radius*.84,5*unit,'#15597633')
  if(s.boost||show){
   const n=cheap||calm?3:10
   for(let i=0;i<n;i++)star(px-radius-11*i,py+sin(i+clock*9)*7,.37*(1-i/n))
  }
  if(s.guard)oval(px,py,radius*1.2,radius*1.21,'#fffbe787')
  bird(px,py+(calm?0:sin(clock*4)*2.5),radius)
  for(let j=dust.length-1;j>=0;j--){
   const p=dust[j];p.life-=dt
   if(p.life<=0){dust.splice(j,1);continue}
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt
   star(p.x,p.y,p.life*.53)
  }
  if(s.t<5){
   const bob=calm?0:4*sin(clock*5)
   for(const k of [-1,1]){
    place(px,py+k*(radius+17+bob),.9,k===1?PI:0)
    line('M-10 4 0 -5 10 4','#056782',9);line('M-10 4 0 -5 10 4','white',4);done()
   }
  }
 }
 function target(x,y){
  tx=clamp(x,max(.095,(radius+8)/w),min(.86,1-(radius+8)/w));ty=clamp(y,0,1)
 }
 function step(elapsed,held){
  const dt=min(elapsed,.12)
  if(!cheap&&elapsed>.028){if(++slowFrames>=22){cheap=true;resize()}}
  else slowFrames=max(0,slowFrames-1)
  s.t+=dt;clock+=dt
  s.dist+=speed*dt*(s.slow?.34:s.boost&&!calm?1.32:1)
  for(const k of ['guard','boost','slow'])s[k]=max(0,s[k]-dt)
  flash=max(0,flash-dt);show=max(0,show-dt)
  target(tx+(Number(held.has(3))-Number(held.has(0)))*dt*.67,ty+(Number(held.has(2))-Number(held.has(1)))*dt*1.25)
  // Critically damped spring, integrated analytically to avoid overshooting on slow frames.
  const omega=17,fall=Math.exp(-omega*dt)
  function spring(x,v,goal,limit){
   const offset=x-goal,k=v+omega*offset
   const next=goal+(offset+k*dt)*fall
   return [x+clamp(next-x,-limit*dt,limit*dt),(v-omega*k*dt)*fall]
  }
  ;[s.x,vx]=spring(s.x,vx,tx,1.4)
  ;[s.y,vy]=spring(s.y,vy,ty,2.5)
  const work=clamp(.33+.38*sin(clock*2.2)-vy*.48+(s.boost?.52:0)+abs(vx)*.28,.04,1)
  effort+=(work-effort)*(1-Math.exp(-6*dt))
  wingPhase+=dt*(calm?5:8+effort*10)
  paint(dt,true)
 }
 resize()
 return {resize(){resize();paint(0,false)},step,stop(){vx=vy=0;target(s.x,s.y)},
  drag(dx,dy){target(tx+dx/w,ty+dy/depth)},
  nudge(i){target(tx+[-.13,0,0,.13][i],ty+[0,-.22,.22,0][i])},
  trick(){if(!s.tricks||show)return false;pose=s.usedTricks++%3;s.tricks--;show=1;flash=1;return true},
  celebrate(p){flash=1;clock=s.t+p;paint(.015,false);if(!calm)for(let i=0;i<20;i++)star(w/2+cos(i*2.4)*w*.48*p,h/2+sin(i*2.4)*h*.53*p,.48)}
 }
}
