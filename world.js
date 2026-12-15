'use strict'
function createWorld() {
 const T=THREE, canvas=document.querySelector('#world'), renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 const camera=new T.PerspectiveCamera(52,1,.06,245),scene=new T.Scene(),V=T.Vector3
 const {sin,cos,PI,atan2}=Math,tau=2*PI
 let seed=238
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const groups={},mats=new Map()
 const group=(p,x=0,y=0,z=0)=>{let a=new T.Group();a.position.set(x,y,z);p.add(a);return a}
 const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,20,15),low=new T.SphereGeometry(1,10,8),plane=new T.PlaneGeometry()
 const cones={}
 function shape(p,g,c,x,y,z,w=1,h=1,d=1){
   if(typeof c==='string'&&!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.82}))
   let a=new T.Mesh(g,mats.get(c)||c);a.position.set(x,y,z);a.scale.set(w,h,d);p.add(a);return a
 }
 const box=(p,c,x,y,z,w,h,d)=>shape(p,cube,c,x,y,z,w,h,d)
 const ball=(p,c,x,y,z,w,h=w,d=w,g=sphere)=>shape(p,g,c,x,y,z,w,h,d)
 function cyl(p,c,x,y,z,r,h,b=r,n=20){
   let k=r/b+'-'+n
   return shape(p,cones[k]??=new T.CylinderGeometry(r/b,1,1,n),c,x,y,z,b,h,b)
 }
 // Batch repeated details into a handful of draw calls, preserving local transforms.
 function batch(p){
   p.updateWorldMatrix(true,true)
   const inv=p.matrixWorld.clone().invert(),list=new Map()
   p.traverse(a=>{if(a.isMesh&&!a.isInstancedMesh&&!a.material.transparent){
     const k=a.geometry.uuid+(a.material.map?a.material.uuid:a.material.type)
     if(!list.has(k))list.set(k,[])
     list.get(k).push(a)
   }})
   for(const arr of list.values()){
     if(arr.length<2)continue
     const mat=arr[0].material.clone();mat.color.set(0xffffff)
     const m=new T.InstancedMesh(arr[0].geometry,mat,arr.length)
     arr.forEach((a,i)=>{m.setMatrixAt(i,a.matrixWorld.clone().premultiply(inv));m.setColorAt(i,a.material.color);a.removeFromParent()})
     p.add(m)
   }
 }
 function paint(w,h,drawer){
   let b=document.createElement('canvas');b.width=w;b.height=h;drawer(b.getContext('2d'),w,h)
   const t=new T.CanvasTexture(b);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t
 }
 const basic=c=>new T.MeshBasicMaterial({color:c})
 function shade(color,opacity){
   return new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,map:paint(128,128,c=>{
     let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.55,'#ffffff99');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,128,128)
   })})
 }
 const shadow=shade('#273450',.5),soft=shade('#433455',.28)
 function flat(p,c,x,y,z,w,d){let a=shape(p,plane,c,x,y,z,w,d);a.rotation.x=-PI/2;return a}
 const white='#fffcf1',pearl='#f9e6c5',gold='#e5a23a',dark='#194362',edge='#bf8552',light=basic('#fff4ae'),green=basic('#12ffad')
 scene.fog=new T.FogExp2('#ffeada',.010)
 const ambient=new T.HemisphereLight(0xfffaff,0xffdece,1.82)
 scene.add(ambient)
 let sun=new T.DirectionalLight(0xffedc7,2.15);sun.position.set(49,74,34);scene.add(sun)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 sun.castShadow=true
 sun.shadow.mapSize.set(2048,2048)
 Object.assign(sun.shadow.camera,{left:-62,right:62,top:62,bottom:-62,near:.5,far:195})
 sun.shadow.camera.updateProjectionMatrix()
 sun.shadow.bias=-.00038;sun.shadow.normalBias=.047
 let rim=new T.DirectionalLight(0xade9ff,1.42);rim.position.set(-28,14,-32);scene.add(rim)
 const skytex=paint(2048,1024,(c,w,h)=>{
   let g=c.createLinearGradient(0,0,0,h*.54)
   ;['#034194','#016ac4','#39abf6','#abe2ff','#fff0dc'].forEach((col,i)=>g.addColorStop([0,.46,.72,.89,1][i],col))
   c.fillStyle=g;c.fillRect(0,0,w,h)
   for(let j=0;j<40;j++){
    let x=rand()*w,y=300+rand()*180,r=10+rand()*25
    c.fillStyle='rgba(255,255,255,.105)'
    for(let k=0;k<15;k++){
     c.beginPath();c.ellipse(x+(rand()-.5)*r*5,y-rand()*r*.65,r*(.56+rand()),r*(.16+rand()*.42),0,0,tau);c.fill()
    }
   }
 })
 const sky=shape(scene,new T.SphereGeometry(165,48,32),new T.MeshBasicMaterial({map:skytex,side:T.BackSide,fog:false}),0,0,0)
 const marble=paint(1024,1024,(c,w,h)=>{
   c.fillStyle='#acaebd';c.fillRect(0,0,w,h)
   for(let i=0;i<w;i+=256)for(let j=0;j<h;j+=256){
    const g=c.createLinearGradient(i,j,i+256,j+220)
    g.addColorStop(0,'#fffaf1');g.addColorStop(1,rand()>.6?'#dddfee':'#e9e9f4')
    c.fillStyle=g;c.fillRect(i,j,254,254)
   }
   for(let i=0;i<420;i++){
    let x=rand()*w,y=rand()*h;c.beginPath();c.moveTo(x,y)
    for(let j=0;j<14;j++){x+=rand()*17;y-=rand()*14;c.lineTo(x,y)}
    c.strokeStyle=rand()>.4?'#a6a2c31a':'#ffffff44';c.lineWidth=rand()*2;c.stroke()
   }
 })
 marble.wrapS=marble.wrapT=T.RepeatWrapping;marble.repeat.set(18,18)
 const floor=new T.MeshStandardMaterial({map:marble,color:'#f2eee7',roughness:.76})
 const baseFloor=flat(scene,floor,0,0,0,160,160);baseFloor.renderOrder=-5;baseFloor.receiveShadow=true
 const environs=group(scene)
 const rock=new T.DodecahedronGeometry(1,0)
 for(let i=0;i<66;i++){
   const a=i*tau/66
   let m=shape(environs,rock,['#ba8d79','#af7c67','#927477'][i%3],sin(a)*86,-2,cos(a)*86,12+rand()*15,14+rand()*16,15)
   m.rotation.y=rand()*3
 }
 batch(environs)
 const archGeo=(()=>{
   const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(-.5,1);s.lineTo(.5,1);s.lineTo(.5,0)
   s.bezierCurveTo(.49,.56,.16,.84,0,.94);s.bezierCurveTo(-.16,.84,-.49,.56,-.5,0)
   return new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:9})
 })()
 function arch(p,w,h,z=0){
   const y=h*.54
   shape(p,archGeo,edge,0,y,z-.48,w,h-y,.7)
   shape(p,archGeo,white,0,y+.18,z-.49,w,h-y,.76)
   box(p,pearl,0,h,z,w,.48,1.1)
   box(p,gold,0,h-.22,z+.59,w,.085,.07)
   for(let d of [-1,1]){
    const x=d*(w/2-.16)
    cyl(p,white,x,y/2,z,.18,y,.245,10)
    box(p,pearl,x,.38,z,.49,.76,.5)
    cyl(p,gold,x,y-.21,z,.29,.24,.21,10)
    box(p,white,x,y,z,.56,.29,.59)
   }
   cyl(p,gold,0,h-.38,z,.03,.96,.03,6)
   cyl(p,light,0,h-1,z,.18,.45,.15,6);cyl(p,gold,0,h-.72,z,.02,.2,.23,6)
   ball(p,light,0,h-1.25,z,.105,.18,.105,low)
 }
 function minaret(p,x,z,h=1){
   let t=group(p,x,0,z);t.scale.setScalar(h)
   box(t,white,0,5,0,4,10,4)
   for(let [y,r] of [[10,1.65],[18,1.27],[25,.94]]){
    cyl(t,white,0,y+3.3,0,r*.79,6.6,r,8)
    for(let a=0;a<8;a++){
     const s=group(t);s.rotation.y=a*PI/4
     box(s,edge,0,y+3.3,r*.83,r*.29,4,.08)
     box(s,dark,0,y+3.2,r*.85,r*.22,3.7,.08)
    }
    cyl(t,pearl,0,y,0,r*1.55,1.3,r*.96,12)
    cyl(t,gold,0,y+.6,0,r*1.62,.18,r*1.62,12)
    cyl(t,white,0,y+.93,0,r*1.52,.58,r*1.52,12)
    cyl(t,gold,0,y+5.85,0,r*.91,.22,r*.91,8)
   }
   cyl(t,white,0,31,0,1,.7,1,12);ball(t,pearl,0,31.75,0,.88,1.3,.88,low)
   cyl(t,gold,0,33.6,0,.04,2.35,.15)
   ball(t,gold,0,33.6,0,.28);ball(t,gold,0,34.25,0,.19)
   shape(t,new T.TorusGeometry(.45,.095,6,16,PI*1.58),gold,0,34.96,0).rotation.z=PI*.71
 }
 function palm(p,x,z,size){
   const a=group(p,x,0,z);a.scale.setScalar(size)
   for(let i=0;i<16;i++)cyl(a,i%2?'#995735':'#b06939',0,i*.32,0,.32,.38,.235,7)
   for(let i=0;i<11;i++){
    let l=group(a,0,5,0);l.rotation.y=i*2.4;l.rotation.x=i*.105-.61
    for(let n=0;n<6;n++){
     let leaf=ball(l,['#38884a','#75a741','#26765c'][i%3],0,n*.29-n*n*.072,.35+n*.51,.33*(1-n*.11),.105,.62,low)
     leaf.rotation.x=n*.23-.45
    }
   }
   flat(p,soft,x,.02,z,6,4)
 }
 const redrawSigns=[]
 function sign(p,label,x,y,z,w){
   const drawSign=(c,w,h)=>{
     c.fillStyle='#006459';c.fillRect(0,0,w,h);c.strokeStyle='#fce5a6';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16)
     c.fillStyle='white';c.font='bold 84px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(tr(label),w/2,76,w-35)
   }
   const map=paint(640,164,drawSign)
   redrawSigns.push(()=>{drawSign(map.image.getContext('2d'),640,164);map.needsUpdate=true})
   shape(p,plane,new T.MeshBasicMaterial({map}),x,y,z,w,w*.256)
 }
 function gate(miq){
   const p=group(scene)
   const facade=group(p,0,0,-8)
   for(let i=-5;i<=5;i++){
    const a=group(facade,i?Math.sign(i)*(Math.abs(i)*5+2):0,0,0)
    arch(a,i===0?9:5,i===0?10:6.5)
    if(i!==0){
     box(a,pearl,0,4,-1.4,5,8,1.4)
     box(a,'#785041',0,2.3,-.6,3.7,4.6,.2)
     for(let j=-2;j<=2;j++)box(a,gold,j*.68,2,-.45,.06,4,.1)
     ball(a,white,0,8,-1,2.5,2,2.5,low)
    }else{
     box(a,white,0,10.5,0,9,1.5,1.5)
     ball(a,miq?'#d9d1bc':white,0,11.42,-3,4.45,3.7,2.9)
     cyl(a,gold,0,15,-3,.08,2,.15)
     sign(a,miq?'الميقات':'المسجد الحرام',0,9.71,.83,7)
     box(a,pearl,0,10.3,-2.5,9,1.76,5.06);for(let u=-4;u<=4;u++)arch(group(a,u*5,0,-13),5,6)
    }
   }
   for(let d of [-1,1]){
    minaret(facade,d*6,-1,miq?.55:.78)
    for(let i=0;i<4;i++)palm(p,d*(7.5+rand()*2),-3+i*6,1+rand()*.5)
    box(p,edge,4*d,.01,7,.14,.01,36)
    box(p,gold,4.3*d,.01,7,.06,.01,36)
   }
   flat(p,soft,0,.012,-8,80,12)
   batch(p)
   return p
 }

 // Indexed models authored in Blender. One draw call per landmark.
 const sculptCache={},pendingLandmarks=[]
 function landmark(p,key,x,y,z,scale=1,rot=0){
    // The courtyard and Kaaba are local geometry. Only defer the optional detailed models.
    if(typeof landmarkData==='undefined'){
     pendingLandmarks.push([p,key,x,y,z,scale,rot])
     return
    }
    if(!sculptCache[key]){
      const [min,range,xyz,indices]=landmarkData[key]
      const bytes=s=>new DataView(Uint8Array.from(atob(s),v=>v.charCodeAt(0)).buffer)
      const points=bytes(xyz),triangles=bytes(indices)
      const colors=landmarkColors.map(c=>new T.Color('#'+c))
      const positions=new Float32Array(triangles.byteLength/7*9),rgb=new Float32Array(positions.length)
      let cursor=0
      for(let t=0;t<triangles.byteLength;t+=7){
        const col=colors[triangles.getUint8(t+6)]
        for(let j=0;j<3;j++){
          let v=triangles.getUint16(t+2*j,true)
          col.toArray(rgb,cursor)
          for(let i=0;i<3;i++)positions[cursor++]=min[i]+points.getUint16(6*v+i*2,true)*range[i]/65535
        }
      }
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('color',new T.BufferAttribute(rgb,3));g.computeVertexNormals()
      sculptCache[key]=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,metalness:key==='maqam'||key==='door'?.27:.08,roughness:.39}))
    }
    const a=sculptCache[key].clone();a.position.set(x,y,z);a.scale.setScalar(scale);a.rotation.y=rot;p.add(a);return a
 }
 function tower(p,x,z){
   landmark(p,'clock',x,0,z)
   for(let d of [-1,1])for(let j=0;j<2;j++){
     const a=group(p,x+d*(16+j*10),0,z+3*j),h=32-6*j
     box(a,pearl,0,h/2,0,10.2,h,12)
     box(a,'#507282',0,h/2,6.05,9,h-1,.1)
     for(let i=0;i<7;i++)box(a,edge,-4.5+i*1.5,h/2,6.16,.27,h,.31)
     for(let i=0;i<h;i+=1.4)box(a,pearl,0,i,6.19,10,.19,.24)
     box(a,gold,0,h,0,10.8,.8,12.4)
     cyl(a,'#297379',0,h+2.5,0,1,5,6.6,4).rotation.y=PI/4
     cyl(a,gold,0,h+6,0,.04,3,.32)
     batch(a)
   }
 }
 function market(){
   const p=gate(false),b=group(p)
   tower(p,-19,64)
   for(let d of [-1,1]){
     for(let j=0;j<6;j++){
       let h=10+rand()*16,s=group(b,d*17,0,16+j*7.9)
       s.rotation.y=-d*PI/2
       box(s,j%2?pearl:'#d8b89a',0,h/2,0,7.82,h,9)
       for(let k=5;k<h-1;k+=2.45){
         for(let i=-1;i<=1;i++){
           box(s,j%2?'#488197':'#345369',i*2.3,k,4.55,1.7,1.78,.13)
           box(s,white,i*2.3,k-.85,4.73,1.96,.14,.43)
           box(s,pearl,i*2.3,k,4.65,.07,1.7,.06)
         }
       }
       box(s,white,0,h,0,8,.5,9.55)
       box(s,'#224358',0,1.64,4.63,7.1,3.25,.12)
       for(let i=-3;i<=3;i++){
         box(s,edge,i,1.6,4.78,.11,3.21,.11)
         box(s,(j+i)%2?white:j%2?'#078478':'#9e5548',i,3.36,5.34,1,.13,1.7).rotation.x=.22
       }
       sign(s,['تمور','عطور','مكتبة','ضيافة','هدايا','تمور'][j],0,2.5,4.84,3)
     }
     for(let z=14;z<54;z+=9){
       let x=d*7.6
       cyl(b,dark,x,2,z,.078,4,.16,8);cyl(b,gold,x,4.07,z,.38,.21,.19,8)
       cyl(b,light,x,4.51,z,.33,.8,.24,8);cyl(b,gold,x,5,z,.045,.26,.42,8)
       box(b,pearl,x-.9*d,.33,z+1,1.16,.66,3.2)
       for(let i=-1;i<=1;i++)ball(b,'#448456',x-.9*d,.85,z+1+.9*i,.67,.56,.72,low)
     }
   }
   batch(b)
   return p
 }
 function grove(p,x,z){
   cyl(p,'#784833',x,1.36,z,.19,2.72,.41,8)
   for(let i=0;i<12;i++){
     let r=i*.23,a=i*2.4
     shape(p,rock,i%2?'#547749':'#768d46',x+r*cos(a),4.7-r*.59,z+r*sin(a),1.48,1.57,1.57)
   }
   flat(p,soft,x,.018,z,9,8)
 }
 function holyCity(jerusalem){
   const p=group(scene),b=group(p)
   const stone='#e9cda4'
   for(let j=0;j<4;j++){
     const s=group(b);s.rotation.y=j*PI/2
     box(s,stone,0,2.15,-55,111,4.3,1.8)
     for(let i=-10;i<=10;i++){
       box(s,pearl,5*i,4.4,-55,2.23,.68,1.7)
       if(j!==0||jerusalem){
         const h=rand()*7+5
         box(s,rand()>.4?stone:'#d9bda5',i*5.4,h/2,-62,5.27,h,9.5)
         for(let x of [-1.32,0,1.32])box(s,'#755950',i*5.4+x,h-1.6,-57.1,.78,1.62,.23)
         if(i%3===0)ball(s,pearl,i*5.4,h,-62,2.4,1.7,2.4,low)
       }
     }
   }
   if(jerusalem){
     // The two monuments face across the open plaza. South is +Z.
     landmark(p,'dome',0,0,-13,1,-PI/8)
     flat(p,soft,0,.01,-13,38,38)
     for(let d of [-1,1]){
       for(let i=-3;i<=3;i++)grove(b,d*(32+rand()*11),i*13)
       for(let i=-1;i<=1;i++){
         let archway=group(b,d*19.8,0,-13+i*4.45);archway.rotation.y=d*PI/2;arch(archway,4.45,6.4)
       }
     }
     for(let z of [7,-33]){
       for(let j=-1;j<=1;j++)arch(group(b,j*4.55,0,z),4.55,6.16)
       for(let d of [-1,1])box(b,stone,d*14.85,.11,z,15.9,.22,.94)
     }
     for(let x of [-48,48])minaret(b,x,-47,.61)
     const q=group(b,0,0,44);q.rotation.y=PI
     box(q,stone,0,4,0,37,8,17)
     box(q,'#a39388',0,8,0,37.8,.58,17.38)
     cyl(q,'#b6a38c',0,9.38,-1,5.37,2.8,5.45,24)
     ball(q,'#53565a',0,10.7,-1,5.48,5.65,5.48)
     cyl(q,edge,0,16.86,-1,.041,1.86,.18)
     ball(q,gold,0,17.2,-1,.18)
     for(let i=-3;i<=3;i++){
       let a=group(q,i*5,0,11.75);arch(a,5,7.55)
       box(a,'#554135',0,2.2,-3.14,3.28,4.4,.28)
       ball(a,'#645144',0,4.3,-3.16,1.65,1.42,.17)
       for(let j=-1;j<2;j++)box(a,edge,j,2.2,-2.96,.06,4.41,.05)
       box(a,stone,0,7.8,-1.5,5,.61,3.65)
     }
     for(let i=0;i<9;i++)box(q,pearl,0,8.4+i*.33,11.8,10-i*1.1,.38,.71)
     for(let j=-2;j<=2;j++){
       let x=j*1.01
       box(q,'#735644',x,8.39,12.21,.74,1.17,.2)
       ball(q,'#735644',x,8.97,12.21,.37,.45,.11)
       box(q,'#68b2b0',x,8.48,12.32,.44,.89,.08)
     }
     ball(q,'#525969',0,11.12,-1,5.26,6.03,5.26)
     for(let d of [-1,1]){
       for(let j=-6;j<=6;j++){
         const g=group(b,d*49,0,j*6.9)
         g.rotation.y=-d*PI/2
         arch(g,6.9,5.43);box(g,stone,0,5.64,-1.83,6.97,.4,4.42)
       }
       for(let i=-2;i<=2;i++)grove(b,d*26,22+i*7)
     }
     const chain=group(b,16.8,0,-13)
     for(let j=0;j<11;j++){
       let a=group(chain);a.rotation.y=tau*j/11
       cyl(a,white,0,1.85,3.11,.15,3.7,.18,12)
       box(a,pearl,0,3.56,3.11,.52,.46,.52)
     }
     cyl(chain,'#24769a',0,3.96,0,3.51,.54,3.53,11)
     cyl(chain,'#616670',0,4.56,0,1.81,.81,3.81,11)
     cyl(chain,'#0f809e',0,5.35,0,1.83,.86,1.83,8)
     ball(chain,'#6a6e79',0,5.77,0,1.91,1.87,1.91)
     cyl(chain,gold,0,7.76,0,.027,.85,.09)
     flat(p,shadow,16.8,.023,-13,11,11)
     for(let row=0;row<3;row++)for(let j=0;j<38;j++){
       const h=5+rand()*10,s=group(b)
       s.rotation.y=(j+.47*row)*tau/38
       box(s,row===2?'#b89981':stone,0,h/2,-70-row*9,9,h,7.5)
       if(j%4===0)ball(s,pearl,0,h,-70-row*9,2.5,1.65,2.5,low)
     }
     for(let i=-2;i<=2;i++){
       box(b,'#cba982',0,.015,7.69+i*.36,12.62,.018,.071)
       box(b,'#cba982',0,.015,-33.69+i*.36,12.62,.018,.071)
     }
     flat(p,shadow,0,.016,35,48,16)
   }else{
     const facade=group(b,0,0,-23)
     box(facade,pearl,0,4.4,-6,106,8.8,12)
     for(let i=-10;i<=10;i++){
       let a=group(facade,i*5.02,0,1.47)
       arch(a,5.02,7.5)
       box(a,edge,0,2.65,-1.4,3.2,5.3,.28)
       box(a,'#724332',0,2.52,-1.19,3,5,.22)
       for(let j=-1;j<=1;j++)box(a,gold,j,2.45,-1,.055,4.91,.07)
       box(a,white,0,8.19,-.67,5.04,.81,2.44)
       ball(a,white,0,8.5,-6,2.48,2.21,2.48,low)
       cyl(a,gold,0,10.78,-6,.022,1.03,.1)
     }
     for(let x of [-39,-19,17,39])minaret(facade,x,-4,x===17?.97:1.08)
     const greenDome=group(facade,5.6,0,-3.6)
     cyl(greenDome,white,0,10,0,5.64,3,5.7,20)
     for(let j=0;j<24;j++){
       let a=group(greenDome);a.rotation.y=j*tau/24
       box(a,dark,0,10,5.63,.59,1.65,.13)
     }
     cyl(greenDome,'#148459',0,11.59,0,6,.59,6.02,48)
     ball(greenDome,'#008059',0,11.68,0,5.97,6.84,5.97,new T.SphereGeometry(1,48,24))
     cyl(greenDome,gold,0,19.2,0,.036,2.75,.135)
     for(let y of [18.6,19.14,19.65])ball(greenDome,gold,0,y,0,.24,.27,.24)
     for(let x of [-40,-24,-8,8,24,40])for(let z of [-3,13,29,45]){
       if(Math.abs(x)===8&&z<20)continue
       let a=group(b,x,0,z)
       cyl(a,white,0,5.1,0,.49,10.2,.63,8)
       for(let y of [.55,1.96,7.23,8.43])cyl(a,gold,0,y,0,.7,.28,.7,8)
       cyl(a,pearl,0,9.62,0,2.31,2.42,.56,12)
       const canopy=group(p,x,0,z)
       canopies.push(canopy)
       for(let i=0;i<8;i++){
         let q=group(canopy);q.rotation.y=i*PI/4
         box(q,edge,0,10.08,3.22,.153,.12,7.16).rotation.x=-.305
       }
       const geo=new T.PlaneGeometry(15.5,15.5,16,16),pos=geo.attributes.position
       for(let j=0;j<pos.count;j++){
         let u=pos.getX(j)/7.75,v=pos.getY(j)/7.75
         pos.setZ(j,2.71*Math.sqrt(u*u+v*v)-1.53*(u*v)**2+.21*Math.cos(8*atan2(v,u)))
       }
       geo.computeVertexNormals()
       const cloth=new T.MeshStandardMaterial({color:'#fff1d4',side:T.DoubleSide})
       shape(canopy,geo,cloth,0,9.4,0).rotation.x=-PI/2
       batch(canopy)
       cyl(a,gold,0,11.3,0,.023,3.9,.24)
       flat(p,soft,x,.023,z,21,21)
     }
   }
   batch(b);return p
 }

 function pillars(qibli=false){
   const p=group(scene),b=group(p)
   const carpet=paint(256,256,(c,w,h)=>{
     c.fillStyle=qibli?'#933d44':'#167569';c.fillRect(0,0,w,h)
     c.lineWidth=2
     for(let i=0;i<4;i++){
       c.strokeStyle=i%2?'#c9ac68':'#94be9d'
       c.strokeRect(4+i*5,4+i*5,248-10*i,248-10*i)
     }
     c.translate(128,128)
     for(let i=0;i<12;i++){
       c.rotate(PI/6);c.strokeStyle=qibli?'#e59268':'#79b892'
       c.beginPath();c.ellipse(0,45,12,42,0,0,tau);c.stroke()
     }
   })
   carpet.wrapS=carpet.wrapT=T.RepeatWrapping;carpet.repeat.set(20,18)
   flat(p,new T.MeshStandardMaterial({map:carpet}),0,.027,0,36,34)
   box(b,qibli?'#714530':pearl,0,8.9,0,34,.54,34)
   if(qibli){
     for(let j=-7;j<=7;j++){
       box(b,edge,j*2,8.58,0,.17,.28,30)
       box(b,gold,0,8.51,j*2,30,.13,.14)
     }
     const mi=group(b,3,0,-14)
     box(mi,'#5e4126',0,3.04,0,5.4,6.08,.8)
     box(mi,gold,0,2.95,.49,4.79,5.9,.28)
     box(mi,'#356164',0,2.88,.69,4.5,5.76,.21)
     ball(mi,'#152f35',0,3,.84,1.4,1.77,.16)
     box(mi,'#162d38',0,1.49,.82,2.8,3,.34)
     for(let d of [-1,1])cyl(mi,pearl,d*1.6,2.13,1,.18,4.26,.21,14)
     for(let i=0;i<15;i++)box(mi,gold,1.56*cos(i*PI/14),3.13+1.92*sin(i*PI/14),1.09,.26,.12,.26).rotation.z=i*PI/14
   }
   for(let side=0;side<4;side++){
     const wall=group(b);wall.rotation.y=side*PI/2
     box(wall,white,0,4,-15.5,32,9,.84)
     for(let i=-3;i<=3;i++){
       const s=group(wall,i*4.25,0,-14.9)
       box(s,qibli?'#876446':'#084f48',0,2.06,0,4.17,4.08,.11)
       for(let k=-8;k<=8;k++)box(s,gold,k*.237,2.06,.124,.04,3.5,.06)
       for(let y of [.34,1.55,2.52,3.75,4.06])box(s,gold,0,y,.13,4.18,.064,.07)
       box(s,qibli?'#466798':'#0d675c',0,6.09,.14,3,3.3,.17)
       ball(s,pearl,0,6.11,.23,1.31,1.52,.05)
       ball(s,'#44afae',0,6.13,.26,1.08,1.22,.07)
       for(let k=-2;k<=2;k++)box(s,white,k*.36,6.13,.37,.067,1.7,.06)
     }
   }
   for(let z of [-11,-5,1,7,13]){
     for(let x of [-12,-6,0,6,12]){
       if(x!==12){arch(group(b,x+3,0,z),6,8.51);if(qibli)box(b,'#76432c',x+3,5.43,z,5.8,.22,.34)}
       cyl(b,white,x,2.54,z,.51,5.08,.58,24)
       for(let [y,r,h,c] of [[.34,.72,.64,pearl],[.74,.64,.14,gold],[3.68,.56,.08,gold],[4.5,.59,.08,gold],[4.83,.73,.24,edge],[5.08,.85,.27,gold]])cyl(b,c,x,y,z,r,h,r,16)
       box(b,pearl,x,5.38,z,1.6,.36,1.58)
       flat(p,shadow,x,.049,z,3.4,3.4)
     }
     for(let i of qibli?[-9,-3,9]:[-9,3])landmark(p,'lamp',i,4.35,z-2.7,1.41)
   }
   if(!qibli)for(let [i,title] of pillarLessons.entries()){
     const x=i%3*6-6,z=i<3?-5:1
     sign(p,title[0],x,3.05,z+.66,2.63)
     cyl(b,'#00564d',x,3.06,z,.577,.88,.577)
     for(let y of [2.59,3.52])cyl(b,gold,x,y,z,.598,.07,.598)
   }
   batch(b);return p
 }

 function kiswa(door){
   const map=paint(1024,1024,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,0,h)
    grad.addColorStop(0,'#292532');grad.addColorStop(.58,'#161726');grad.addColorStop(1,'#0b0e19')
    c.fillStyle=grad;c.fillRect(0,0,w,h);c.lineWidth=2
    for(let y=0;y<1024;y+=18){
     c.beginPath();c.moveTo(0,y)
     for(let x=0;x<=w;x+=22)c.lineTo(x,y+((x/22)%2)*9)
     c.strokeStyle='#b5a07e14';c.stroke()
    }
    for(let x=0;x<w;x+=4){
     c.fillStyle='rgba(225,208,193,'+rand()*.032+')';c.fillRect(x,0,rand()*7,h)
    }
    const g=c.createLinearGradient(0,0,w,0)
    ;['#d9892b','#fff4a8','#e58b21','#ffdc64','#fff3be','#d99535'].forEach((v,i)=>g.addColorStop(i/5,v))
    c.strokeStyle=c.fillStyle=g
    function star(x,y,r){
      c.beginPath()
      for(let i=0;i<=16;i++){let a=i*PI/8,b=i%2?r*.69:r;c.lineTo(x+b*cos(a),y+b*sin(a))}
      c.closePath();c.stroke();c.beginPath();c.arc(x,y,r*.36,0,tau);c.fill()
    }
    function panel(x,y,w,h,n){
      c.lineWidth=5;c.strokeRect(x,y,w,h);c.lineWidth=2;c.strokeRect(x+6,y+6,w-12,h-12)
      for(let i=0;i<n;i++)star(x+(i+.5)*w/n,y+h/2,Math.min(w/n*.48,h*.38))
      for(let i=0;i<w;i+=9){c.fillRect(x+i,y+9,4,4);c.fillRect(x+i,y+h-13,4,4)}
    }
    for(let y of [161,171,247,257])c.fillRect(0,y,w,5)
    for(let j=0;j<4;j++){
     panel(j*256+4,177,248,66,6)
     if(!door||j!==0){panel(j*256+39,298,175,48,5);star(j*256+4,317,24)}
    }
    if(door){
     c.fillStyle='#13111d';c.fillRect(48,269,267,582);c.fillStyle=g
     panel(54,272,254,524,0)
     for(let y of [287,359,430])panel(69,y,222,62,5)
     for(let x of [97,263])for(let j=0;j<4;j++)star(x,530+64*j,28)
     c.fillRect(119,500,124,335)
     c.strokeStyle='#995017';c.fillStyle='#c17c24'
     for(let x of [123,184])for(let y of [504,612,720])panel(x,y,54,104,1)
    }
   })
   return new T.MeshStandardMaterial({map})
 }
 function haram(){
   let p=group(scene)
   const walls=group(p),num=48,r=40,w=2*r*Math.tan(PI/num)
   for(let i=0;i<num;i++){
    let a=i*tau/num,s=group(walls,-r*sin(a),0,-r*cos(a));s.rotation.y=a
    box(s,'#70576a',0,5.5,-4,w+1,11.5,1)
    for(let j=0;j<2;j++){
      const inner=group(s,0,5.7*j,-2.5)
      shape(inner,archGeo,'#ab7963',0,2.18,-.2,w,2.9,.6)
      box(inner,'#c19881',w/2-.3,1.44,0,.53,3,.48)
      box(inner,'#ffd496',0,4.4,.38,w,.22,.16)
      for(let k=-1;k<=1;k++){
       box(inner,'#4b4558',k*1.18,1.39,-.56,.72,2.75,.12)
       ball(inner,light,k*1.18,2.84,-.42,.12,.15,.12,low)
      }
    }
    arch(s,w,5.55);arch(group(s,0,5.7,0),w,5.45)
    box(s,pearl,0,11.45,0,w,.51,1)
    for(let j=0;j<2;j++)for(let side of [-1,1]){
     let rose=group(s,side*w*.37,4.7+j*5.63,.36)
     box(rose,gold,0,0,0,.39,.39,.04).rotation.z=PI*.25
     box(rose,edge,0,0,.01,.38,.38,.04)
     box(rose,white,0,0,.04,.24,.24,.04).rotation.z=PI*.25
    }
    for(let j=-2;j<=2;j++)box(s,white,j*1.05,11.97,0,.48,.65,.66)
    if(i%2===0){ball(s,white,0,11.8,-2,2.42,1.53,2.42,low);cyl(s,gold,0,13.51,-2,.04,.88,.13)}
    if(i%6===2)minaret(s,0,-.9,.96)
    if(i%3===1){
      let h=12+rand()*9
      box(s,'#e5b894',0,h/2,-17,11,h,10)
      for(let j=12;j<h;j+=1.6)box(s,'#776672',0,j,-11.9,9,.9,.1)
    }
   }
   batch(walls)
   const k=group(p),black=kiswa(false),front=kiswa(true)
   const block=box(k,'#13121d',0,6.3,0,10.8,12.6,11.6)
   block.material=[front,black,black,black,black,black]
   box(k,'#625865',0,.36,0,11,.72,11.8)
   box(k,pearl,0,.11,0,11.28,.22,12)
   ball(k,'#e4decb',5.43,1.32,5.83,.32,.49,.32)
   ball(k,'#110e19',5.59,1.32,5.99,.195,.345,.195)
   box(k,gold,0,12.39,-6.42,.46,.43,1.42)
   // Low semicircular wall of Hijr Ismail, outside the Kaaba on its north side.
   for(let i=-15;i<=15;i++){
     let a=i*.086,m=group(k,5.35*sin(a),0,-5.84-5.35*cos(a));m.rotation.y=-a
     box(m,white,0,.57,0,.49,1.14,.67)
     box(m,pearl,0,1.16,0,.49,.09,.74)
   }
   for(let i=-1;i<=1;i++){
    let x=i*3.8
    cyl(k,edge,x,1.35,-9,.052,2.7)
    cyl(k,light,x,2.54,-9,.23,.51,.17,8)
    cyl(k,gold,x,2.88,-9,.035,.22,.28,8)
   }
   landmark(k,'maqam',11.2,0,.65)
   landmark(k,'door',5.415,2.21,3.75,1,PI/2)
   tower(p,-28,-62)
   flat(p,shadow,0,.011,0,25,25);flat(p,soft,-3,.012,-3,25,27)
   // A contact shadow follows the rectangular marble base, even before the detailed models arrive.
   const foot=new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:paint(256,256,c=>{
    c.fillStyle='#33273a';c.shadowColor='#33273a';c.shadowBlur=12;c.fillRect(21,21,214,214)
   }),opacity:.42})
   flat(p,foot,0,.017,0,13.5,14.36)
   const maqamShadow=flat(p,shadow,11.2,.015,.65,4,4)
   maqamShadow.visible=typeof landmarkData!=='undefined'
   p.userData.maqamShadow=maqamShadow
   // An opaque marble courtyard keeps the reflected walls from crossing the player.
   const station=group(p,30,0,13);station.rotation.y=-PI/2
   for(let i=-2;i<=2;i++){
     const e=group(station,i*1.2,0,0)
     cyl(e,'#b58b66',0,.15,0,.5,.3,.54)
     cyl(e,'#e1be91',0,.88,0,.44,1.32,.44)
     for(let j=0;j<24;j++)cyl(e,pearl,.44*sin(j*PI/12),.84,.44*cos(j*PI/12),.018,1,.018,6)
     cyl(e,edge,0,1.55,0,.49,.12,.49)
     ball(e,'#bb8867',0,1.61,0,.47,.082,.47)
     cyl(e,white,.51,1.03,.18,.105,.85,.103)
     for(let j=0;j<4;j++)cyl(e,'#eeeef3',.51,1.51+.04*j,.18,.11,.09,.085)
     box(e,edge,0,.58,.54,.12,.1,.22);box(e,dark,0,.685,.58,.118,.18,.071)
     sign(e,'زمزم',0,1.14,.47,.68)
     flat(p,soft,29.85,.015,13+i*1.2,2,2)
   }
   batch(station)
   return p
 }
 function gallery(){
   let p=group(scene)
   box(p,pearl,0,10.6,0,36,.5,86)
   for(let z=-40;z<=40;z+=5){
    for(let d of [-1,1]){
     const s=group(p,d*6.2,0,z);s.rotation.y=-d*PI/2;arch(s,5,8.6)
     box(s,white,0,9.55,0,5,1.55,1.4)
     box(s,pearl,0,5,-6,5.1,11,1)
     box(s,'#a8d7e0',0,4.4,-5.45,3.6,7,.1)
     for(let j=-1;j<=1;j++)box(s,white,j*1.2,4.4,-5.3,.13,7.2,.1)
     flat(p,soft,d*6.2,.012,z,5,5)
    }
    box(p,edge,0,10.28,z,12.5,.15,.16)
    cyl(p,gold,0,8.95,z,.048,3)
    cyl(p,light,0,7.37,z,.45,.87,.39,8)
    cyl(p,gold,0,7.96,z,.18,.31,.55,8)
    cyl(p,gold,0,6.86,z,.48,.28,.03,8)
    if(z===10||z===20)box(p,green,0,6.48,z,12.5,.24,.22)
   }
   for(let d of [-1,1]){
    box(p,gold,d*4,.01,0,.12,.012,80)
    box(p,green,d*5.4,5.1,15,.38,.22,10.2)
    let s=group(p,0,0,d*35);if(d===1)s.rotation.y=PI
    box(s,pearl,0,5,-5,30,11,2)
    for(let i=0;i<54;i++){
     let x=rand()*17-8.5
     shape(s,rock,['#9e715c','#be8863','#7f6760'][i%3],x,0,rand()*3.6,1.4,rand()*2.45+.86,1).rotation.y=rand()*3
    }
    box(s,white,0,.48,4,18,.92,.31)
    box(s,gold,0,.98,4,18,.1,.4)
    sign(s,d===1?'الصفا':'المروة',0,4.65,3,6.5)
   }
   // The chandelier model starts at its base and spans 2.8 units. Keep the chain below the ceiling (10.35).
   batch(p)
   for(let z=-30;z<30;z+=10)landmark(p,'lamp',0,6.95,z+2.5,1.2)
   return p
 }

 function starPin(head,x,y,z){
   const outline=new T.Shape()
   for(let i=0;i<10;i++){
    const a=i*PI/5,r=i%2?.054:.11
    outline[i?'lineTo':'moveTo'](sin(a)*r,cos(a)*r)
   }
   outline.closePath()
   const pin=shape(head,new T.ExtrudeGeometry(outline,{depth:.017,bevelSize:.008,bevelThickness:.006,bevelSegments:2}),basic('#ffcf38'),x,y,z)
   pin.rotation.set(-.34,-.69,.17)
   return pin
 }
 function child(id,profile=players[id],casual=false,indoor=false){
   const {skin,hair,veil,dress,shoes}=profile,girl=profile.gender==='girl'
   const looseHair=casual&&(id==='jana'||(indoor&&girl))
   // Keep curls identical between a child's everyday and pilgrim outfits.
   let hairSeed=91+id.length
   const tuftRand=()=>((hairSeed=hairSeed*16807%2147483647)/2147483647)
   const shirt=profile.thobe?(id==='dad'?'#278479':'#fff9eb'):girl?dress:id==='adam'?'#079270':id==='zain'?'#177fc2':'#945037'
   const root=group(scene),body=group(root),head=group(body,0,1.58,0),arms=[],legs=[]
   flat(root,shadow,0,.026,0,1.43,.74)
   flat(root,soft,-.21,.024,-.37,1.43,1.8)
   ball(head,skin,0,0,.054,.406,.424,.411)
   for(let d of [-1,1]){
    if(!girl||indoor&&casual)ball(head,skin,d*.4,-.035,0,.077,.098,.067)
    let eye=group(head,d*.151,-.02,.411);eye.rotation.y=d*.34
    ball(eye,white,0,0,0,.072,.101,.028)
    ball(eye,'#412427',0,0,.026,.061,.09,.027)
    ball(eye,'#180e20',0,.004,.04,.048,.067,.019)
    ball(eye,'#ffffff',-.021,.044,.059,.018)
    ball(eye,hair,0,.139,-.012,.08,.02,.019).rotation.z=-d*.13
    ball(head,'#da7852',d*.215,-.114,.371,.063,.026,.02).rotation.y=d*.51
    let leg=group(body,d*.119,.59,0);legs.push(leg)
    cyl(leg,indoor?skin:girl?shoes:skin,0,-.262,0,.092,.48,.079)
    if(!profile.thobe&&(indoor||casual&&!girl))cyl(leg,'#26466a',0,-.128,0,.108,.34,.104)
    ball(leg,indoor?skin:girl?shoes:skin,0,-.49,.04,.097,.093,.149)
    let arm=group(body,d*.275,1.09,0);arms.push(arm)
    arm.rotation.z=d*.15
    if(indoor||casual&&!girl)ball(arm,shirt,0,-.084,0,.108,.151,.113)
    ball(arm,profile.thobe?shirt:indoor?skin:girl?dress:skin,0,-.197,0,.088,.267,.1)
    ball(arm,skin,0,-.446,.014,.085,.11,.092)
    if(girl&&!indoor)cyl(arm,gold,0,-.35,0,.088,.035,.09)
   }
   ball(head,skin,0,-.088,.444,.038,.032,.036)
   const smile=new T.CatmullRomCurve3([new V(-.073,-.164,.403),new V(0,-.188,.412),new V(.073,-.164,.403)])
   shape(head,new T.TubeGeometry(smile,12,.011,6),hair,0,0,0)
   const outfit=cyl(body,indoor||casual&&!girl?shirt:girl?dress:white,0,girl?.663:.733,0,.248,girl?.98:.82,girl?.396:.334);outfit.scale.z*=.79
   const trim=[]
   if(girl){
    if(looseHair){
     ball(head,hair,0,.045,-.18,.505,.524,.443)
     for(const d of [-1,1]){
      ball(head,hair,d*.411,-.053,indoor?-.18:-.055,.123,.398,.314).rotation.z=d*.12
      ball(head,hair,d*.443,-.316,indoor?-.179:-.03,.133,.081,.211).rotation.z=d*.45
     }
     ball(head,hair,.12,.329,.258,.346,.127,.133).rotation.z=.33
    }else{
     ball(head,veil,0,.034,-.092,.49,.526,.496)
     ball(head,veil,0,.028,.03,.438,.474,.348)
     ball(body,veil,0,1.085,-.058,.405,.358,.368)
     ball(body,veil,0,1.01,-.092,.382,.23,.355)
    }
    if(casual&&!indoor&&id==='maryam'){
     const sash=cyl(body,veil,0,.61,0,.327,.1,.341);sash.scale.z*=.81
    }
    if(id==='jana')starPin(head,-.354,.239,.272)
    ball(body,gold,0,.968,.27,.037)
    const band=cyl(body,gold,0,.24,0,.39,.028,.39);band.scale.z*=.8;trim.push(band)
    for(let i=0;i<20;i++)trim.push(ball(body,id==='maryam'?white:gold,.39*sin(tau*i/20),.295,.305*cos(tau*i/20),.014,.022,.014,low))
   }else if(!profile.prayerCap){
    ball(head,hair,0,.156,-.071,.461,.385,.444)
    for(let i=0;i<24;i++){
      const a=tau*i/24
      ball(head,hair,.365*sin(a),.09+.17*cos(a)+tuftRand()*.046,.352*cos(a)-.051,.113,.129,.126,low)
    }
    if(id==='grandpa-reda'){
     for(const d of [-1,1]){
      shape(head,new T.TorusGeometry(.14,.015,6,30),'#613e28',d*.156,-.023,.489).rotation.y=d*.22
      ball(head,'#e3dfd9',d*.085,-.136,.437,.102,.036,.046).rotation.z=-d*.18
      ball(head,hair,d*.291,-.183,.26,.084,.173,.092)
     }
     ball(head,'#dedbd2',0,-.327,.224,.29,.177,.139)
     box(head,'#613e28',0,-.014,.515,.064,.023,.023)
    }else if(id==='ahmed'){
     for(let i=0;i<17;i++){
      const a=tau*i/17
      ball(head,i%2?hair:'#342328',.358*sin(a),.31+.054*cos(3*a),.335*cos(a),.124,.139,.128,low)
     }
     ball(head,hair,0,.436,0,.348,.141,.32)
    }else if(id==='zain'){
     for(let i=0;i<6;i++){
      const tuft=ball(head,i%2?hair:'#482c29',-.31+i*.115,.46+.046*sin(i),.12,.112,.22,.206)
      tuft.rotation.z=-.58;tuft.rotation.x=-.32
     }
    }else{
     for(let i=0;i<8;i++)ball(head,i%2?hair:'#5e3224',tuftRand()*.49-.245,.406+tuftRand()*.036,tuftRand()*.35-.16,.171,.125,.18,low)
    }
    ball(head,hair,0,.024,-.189,.407,.33,.297)
    if(indoor||casual){
      if(!indoor){outfit.scale.y=.62;outfit.position.y=.843}
      for(let i=0;i<3;i++)ball(body,gold,0,1.07-i*.078,.218,.018)
      cyl(body,'#ffe5a3',0,1.118,0,.257,.038,.257).scale.z*=.81
    }else for(let i=0;i<4;i++)ball(body,i%2?white:'#e8e5de',0,.887+i*.081,0,.365,.148,.273).rotation.z=.32
    if(!casual&&!indoor)cyl(body,'#efe9df',0,.404,0,.329,.046,.335).scale.z*=.79
   }
   // Everyday clothes only. The pilgrimage meshes and all companions stay untouched.
   if(profile.thobe){
    outfit.position.y=.65;outfit.scale.y=.984;outfit.scale.z=.299
    for(let i=0;i<3;i++)ball(body,gold,0,1.078-i*.08,.218,.02)
    const band=cyl(body,gold,0,.208,0,.389,.019,.389)
    band.scale.z*=.77
   }
   const wearable=(casual||indoor)&&Object.hasOwn(players,id)
   const cloth=[],extras=[]
   if(wearable){
    body.traverse(a=>{if(a.isMesh&&a.material===mats.get(shirt))cloth.push(a)})
    if(!girl||looseHair)cyl(body,skin,0,1.154,0,.099,.152)
    if(!girl&&!indoor)for(const leg of legs){
     leg.userData.street=leg.children.length
     ball(leg,'#245474',0,-.491,.048,.106,.094,.161)
     ball(leg,white,0,-.545,.055,.106,.042,.165)
     box(leg,pearl,0,-.44,.159,.111,.025,.066)
    }
    const belt=group(body),medal=group(body),pack=group(body)
    extras.push(belt,medal,pack)
    const waist=girl?.61:.716,r=girl?.351:indoor?.326:.319
    cyl(belt,'#204465',0,waist,0,r,.088,r+.009).scale.z=.825
    box(belt,gold,0,waist,r*.85,.124,.082,.035)
    box(belt,pearl,0,waist,r*.85+.02,.074,.042,.009)
    ball(medal,'#114b51',0,.84,.262,.121,.121,.03)
    starPin(medal,0,.838,.29).rotation.set(0,0,0)
    const leather='#9b4d2b'
    ball(pack,leather,0,.841,-.34,.302,.348,.191)
    ball(pack,'#e7933a',0,.89,-.392,.293,.287,.169)
    box(pack,leather,0,.81,-.547,.36,.18,.045)
    box(pack,gold,0,.86,-.577,.064,.067,.018)
    for(const d of [-1,1]){
     const curve=new T.CatmullRomCurve3([new V(d*.18,.98,-.34),new V(d*.219,1.19,-.045),new V(d*.178,1.074,.223),new V(d*.226,.82,.211),new V(d*.321,.69,0),new V(d*.18,.713,-.32)])
     shape(pack,new T.TubeGeometry(curve,22,.035,7),leather,0,0,0)
     box(pack,gold,d*.218,.877,.235,.089,.057,.035)
    }
   }
   function dressUp(look=window.wardrobe?.look(id)){
    if(!wearable||!look)return
    const color=look.color||shirt
    if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.82}))
    for(const part of cloth)part.material=mats.get(color)
    extras.forEach((part,i)=>part.visible=look.piece===i+1)
   }
   dressUp()
   batch(head)
   const wrap=girl||indoor||casual?null:ball(body,white,0,1.072,0,.396,.192,.282)
   root.visible=false
   root.scale.setScalar(profile.height||1)
   return {id,root,body,head,arms,legs,wrap,dressUp,cloth,ankles(visible){
    if(!girl||!indoor)return
    const lift=visible?.18:0
    outfit.position.y=.663+lift*.5;outfit.scale.y=.98-lift
    trim.forEach((a,i)=>{a.position.y=(i?.295:.24)+lift})
   }}
 }
 const kids=new Map()
 function hero(id,casual,visit=false){
   const key=visit?id+'-visit':casual?id+'-home':id
   if(!kids.has(key))kids.set(key,child(id,visit&&casual?{...players[id],thobe:true}:players[id],casual))
   const model=kids.get(key)
   if(casual)model.dressUp()
   return model
 }
 const relatives=new Map()
 let parent=null,visitKit=null
 const canopies=[]
 function visitSet(){
  return visitKit??=createMadinahSet({T,scene,group,box,ball,cyl,shape,paint,flat,shadow,soft,arch,palm,minaret,batch,child,canopies})
 }
 function setupVisit(id){
  parent=visitSet().enter(id,area)
 }
 function drawVisit(c,eye,target,dt,phase,portrait){
  const inside=c.key==='pillars'||c.key==='qibli',s=sin(c.a),co=cos(c.a)
  kid.root.visible=true;parent.root.visible=true
  if(visitKit.draw(c,eye,target,camera,dt,kid,parent))return
  kid.root.position.set(c.x,.046,c.z)
  kid.root.rotation.y=c.face
  const dest=parent.root.position
  const px=c.x-1.26*co-.31*s,pz=c.z-1.26*s+.31*co
  const place=(x,z)=>permitted(c.key,x,z,1.6)&&(!inside||madinahTrip.can(x,z))
  let tx=px,tz=pz
  if(!place(tx,tz)){
   for(let k=0;k<12;k++){
    tx=c.x+1.32*sin(c.a+k*PI/6);tz=c.z-1.32*cos(c.a+k*PI/6)
    if(place(tx,tz))break
   }
  }
  const walk=dt?1-Math.exp(-9*dt):1
  dest.x+=(tx-dest.x)*walk;dest.z+=(tz-dest.z)*walk;dest.y=.015
  parent.root.rotation.y=c.face
  const gait=c.walking?sin(phase):0
  for(let k=0;k<2;k++){parent.legs[k].rotation.x=(k?1:-1)*gait*.41;parent.arms[k].rotation.x=(k?-1:1)*gait*.34}
  parent.head.rotation.y=c.walking?0:-.38
  const distance=inside?(portrait?6.6:4.75):(portrait?6.5:5.1)
  const pitch=clamp(.24-c.b,-.04,.81)
  const center=portrait?.64:.45
  target.set(c.x-center*co,inside?1.42:1.74,c.z-center*s)
  let d=distance
  // Don't put the camera through a pillar or the courtyard façade.
  for(let k=.45;k<distance;k+=.16){
   const x=target.x-k*s,z=target.z+k*co
   if(!permitted(c.key,x,z,1.6)){d=Math.max(.62,k-.1);break}
  }
  eye.set(target.x-d*s,target.y+d*Math.tan(pitch),target.z+d*co)
  camera.fov=portrait?(inside?72:66):59
  if(d<1.38){
   kid.root.visible=false;parent.root.visible=Math.hypot(eye.x-dest.x,eye.z-dest.z)>1.04
   eye.set(c.x,1.65,c.z);target.set(c.x+s,1.65-Math.tan(pitch),c.z-co)
  }
 }

 let groupWalk=[]
 function relative(id){
   if(!relatives.has(id)){
    const a=child(id,familyCast[id])
    a.ring=shape(a.root,new T.RingGeometry(.62,.697,48),basic('#ffd046'),0,.04,0)
    a.ring.rotation.x=-PI/2
    a.phase=0
    relatives.set(id,a)
   }
   return relatives.get(id)
 }
 function previewFamily(ids){
   for(const a of relatives.values())a.ring.visible=ids.includes(a.id)
 }
 function animateFamily(dt,f,lane,lap,lag){
   for(let i=0;i<groupWalk.length;i++){
    const a=groupWalk[i],grandpa=a.id==='grandpa-reda'
    const circle=mode==='tawaf'
    const offset=circle?[-.98,.99,.02][i]:[1.12,-1.12,0][i]
    const gap=(circle?[1.34,2.45,3.78][i]:[1.46,1.46,2.45][i])+(grandpa?lag:0)
    let u=f-gap/(mode==='tawaf'?97.39:48)
    // Keep the same side of the gallery as the walkers turn around at each end.
    let segment=lap
    if(mode==='sai'&&u<0&&lap>0){segment--;u+=1}
    const slide=mode==='sai'?(segment%2?-1:1)*offset:offset
    const [x,z,rot]=path(u,lane*(lap===segment?.75:-.75)+slide,segment)
    const before=a.root.position,distance=Math.hypot(x-before.x,z-before.z)
    // Path progress already includes the child's speed, the turn and Grandpa's
    // intentional lag. Limit the stride animation only, never the distance travelled.
    before.set(x,0,z)
    a.phase+=Math.min(distance,dt*(grandpa?5.8:7.2))*(grandpa?1.26:1.65)
    const step=Math.min(1,distance*18)*sin(a.phase)
    a.root.rotation.y=rot
    a.body.position.y=.028*Math.abs(step)
    a.head.rotation.y=.06*sin(elapsed*1.3+i)
    a.legs.forEach((l,k)=>l.rotation.x=(k?1:-1)*step*.49)
    a.arms.forEach((l,k)=>l.rotation.x=(k?-1:1)*step*.4)
   }
 }
 const cup=group(scene)
 cyl(cup,white,0,0,0,.101,.227,.065)
 cyl(cup,'#5fd2ed',0,.115,0,.095,.008)
 cyl(cup,'#32b5cf',0,-.01,0,.09,.06,.08)
 const birds=Array.from({length:12},()=>{
   const b=group(scene),wings=[]
   ball(b,white,0,0,0,.14,.126,.38,low)
   ball(b,white,0,.08,.29,.106,.112,.14,low)
   for(let d of [-1,1]){
    const wing=group(b);wings.push(wing)
    ball(wing,white,.36*d,0,0,.44,.046,.21,low)
    ball(wing,pearl,.74*d,0,-.086,.19,.032,.146,low)
   }
   return {b,wings}
 })
 // Low-detail pilgrims use shared instance buffers.
 const crowd=group(scene),walkers=[],partGroups=new Map()
 const crowdSize=mobile.isPhone?35:70
 for(let i=0;i<crowdSize;i++){
   const a=group(crowd),woman=i%3===2,cloth=woman?['#273244','#375465','#966d74','#352d42'][i%4]:white
   a.scale.setScalar(.77+rand()*.33)
   ball(a,woman?cloth:['#875032','#c0794d','#9d614a'][i%3],0,1.55,0,.219,.252,.222,low)
   if(!woman)ball(a,i%4===0?white:'#3b2b30',0,1.69,-.018,.203,.134,.207,low)
   cyl(a,cloth,0,.787,0,.214,1.22,.32,9)
   ball(a,cloth,0,1.245,0,.37,.224,.246,low)
   let feet=[],sleeves=[]
   for(let s of [-1,1]){
    sleeves.push(ball(a,cloth,s*.3,1,0,.092,.311,.102,low))
    let f=ball(a,'#976449',s*.12,.116,0,.085,.14,.157,low);feet.push(f)
   }
   walkers.push({a,feet,sleeves,phase:tau*((i*.618034)%1),r:19.35+(i%5)*1.78+rand()*.52,v:1.04+(i%5)*.102})
   for(let mesh of a.children){
    if(!partGroups.has(mesh.geometry))partGroups.set(mesh.geometry,[])
    partGroups.get(mesh.geometry).push(mesh)
   }
 }
 const people=group(scene),pads=new T.InstancedMesh(plane,soft,walkers.length);people.add(pads);pads.frustumCulled=false;const pad=new T.Object3D();pad.rotation.x=-PI/2;pad.scale.set(1.9,1.3,1)
 for(const [geo,list] of partGroups){
   const m=new T.InstancedMesh(geo,new T.MeshStandardMaterial(),list.length)
   list.forEach((a,i)=>m.setColorAt(i,a.material.color));m.frustumCulled=false;people.add(m);list.mesh=m
 }
 crowd.visible=false
 const chev=new T.Shape()
 ;[[-.57,.25],[0,-.24],[.57,.25],[.57,.58],[0,.13],[-.57,.58]].forEach(([x,y],i)=>i?chev.lineTo(x,y):chev.moveTo(x,y))
 const arrowGeo=new T.ShapeGeometry(chev),arrows=[]
 for(let i=0;i<11;i++){
   let a=group(scene)
   for(let j=0;j<2;j++){
    let m=basic(j?'#00aea1':'#ffffff');m.side=T.DoubleSide
    let arrow=shape(a,arrowGeo,m,0,j*.009,0,j?.83:1,j?.72:1)
    arrow.rotation.x=-PI/2
   }
   arrows.push(a)
 }
 const marker=group(scene,5.88,1.33,6.29)
 const mark=shape(marker,new T.TorusGeometry(.68,.046,8,48),basic('#ffbd19'),0,0,0)
 mark.rotation.y=.75;mark.scale.y=1.15
 const pointer=shape(marker,new T.ConeGeometry(.22,.43,6),basic('#ffcc22'),0,1.34,0)
 pointer.rotation.z=PI
 const screenStone=new V()
 const halo=shape(scene,new T.RingGeometry(.74,.83,64),basic('#fdbb11'),0,.03,0)
 // Camera marker for the optional photo at the destination.
 const photoMarker=new T.Sprite(new T.SpriteMaterial({map:paint(128,144,c=>{
  c.fillStyle='#ffca39'
  c.beginPath();c.moveTo(42,98);c.lineTo(64,142);c.lineTo(86,98);c.fill()
  c.beginPath();c.arc(64,62,56,0,tau);c.fill()
  c.strokeStyle='#fffcef';c.lineWidth=6;c.stroke()
  c.fillStyle='#11574a';c.fillRect(29,43,70,47);c.fillRect(46,34,34,11)
  c.beginPath();c.arc(64,66,15,0,tau);c.stroke()
 }),transparent:true,depthWrite:false}))
 photoMarker.visible=false;scene.add(photoMarker)
 halo.rotation.x=-PI/2
 let area='',mode='choose',kid=hero('adam'),perspective=0,yaw=0,pitch=0,walkingTime=0,elapsed=0
 let shoulder=false
 let valley,holdView=false,blend=0,blendDuration=0
 const previousEye=new V(),previousAim=new V(),lastAim=new V()
 // Leave room for the camera near plane, the stone and the base on all sides.
 const sanctuary=new T.Box3(new V(-6.2,-1,-6.57),new V(6.2,13.5,6.57))
 const sight=new T.Ray(),wallHit=new V()
 // A small chase-camera hoopoe. The shoulders and feather tips have separate pivots.
 let scout
 function makeScout(){
  const root=group(scene),body=group(root),wings=[]
  const ink='#152d46',snow='#fff9df',amber='#ff9b2b'
  ball(body,amber,0,0,0,.245,.19,.39)
  ball(body,'#ffd586',0,-.07,-.055,.21,.165,.32)
  const head=group(body,0,.157,-.3)
  ball(head,'#ffb342',0,0,0,.226,.226,.242)
  for(let j=-2;j<=2;j++){
   const crest=group(head,j*.042,.138,.022)
   crest.rotation.x=1.18-.19*(2-Math.abs(j));crest.rotation.z=-j*.27
   const h=.35-.045*Math.abs(j)
   ball(crest,amber,0,h*.45,0,.053,h*.57,.037)
   ball(crest,ink,0,h*.91,0,.048,.072,.038)
  }
  for(const side of [-1,1]){
   ball(head,snow,side*.174,.035,-.103,.073,.089,.073)
   ball(head,ink,side*.2,.034,-.138,.054,.062,.049)
   ball(head,'#ffffff',side*.229,.06,-.154,.017)
   const joint=group(root,side*.158,.036,.027)
   const fore=group(joint,side*.365,0,.028)
   wings.push({side,joint,fore})
   ball(joint,ink,side*.189,0,.03,.276,.058,.206)
   ball(joint,amber,side*.116,.025,-.068,.19,.05,.124)
   for(let i=0;i<7;i++){
    const feather=group(fore,0,0,-.112+i*.055)
    feather.rotation.y=-side*(i*.154-.18)
    const len=.57-.038*i
    ball(feather,ink,side*len*.47,0,0,len*.58,.031,.064,low)
    for(const band of [.34,.76])ball(feather,snow,side*len*band,.001,0,.042,.034,.062,low)
   }
   batch(joint.children[0])
  }
  const bill=cyl(head,ink,0,-.055,-.326,.005,.35,.064,12)
  bill.rotation.x=-1.78
  const tail=group(root,0,0,.245)
  for(let i=-2;i<=2;i++){
   const fan=group(tail);fan.rotation.y=i*.17
   ball(fan,ink,0,0,.22,.064,.025,.297,low)
   ball(fan,snow,0,.001,.34,.065,.027,.04,low)
  }
  batch(tail);batch(head)
  return {root,body,head,wings,tail}
 }
 function flyScout(c,t,portrait){
  const show=c?.flight&&!c.trip&&c.y>2.1&&!places[c.key]?.indoor&&!document.body.classList.contains('cinema')
  if(!show){if(scout)scout.root.visible=false;return}
  scout??=makeScout()
  const {root,head,wings,tail}=scout
  const soft=calmJourney(),climb=Math.min(1,Math.max(0,c.vy/8))
  const beat=t*(soft?6:13)+.32*sin(t*2.1)
  const glide=soft?.25:Math.max(climb,.13+Math.min(.87,Math.max(0,sin(t*1.9)+.5)))
  const flap=sin(beat)*glide
  const unit=2*Math.tan(camera.fov*PI/360)*Math.min(1,camera.aspect)
  const size=unit*(portrait?.135:.09)*Math.min(1,(c.y-2.1)/1.6)
  root.position.set(0,-Math.tan(camera.fov*PI/360)*(portrait?.43:.37)+size*(.042*flap+.035*sin(t*3)), -1)
  root.position.applyQuaternion(camera.quaternion).add(camera.position)
  root.visible=c.key!=='haram'||Math.abs(root.position.x)>6.5||Math.abs(root.position.z)>6.87
  root.quaternion.copy(camera.quaternion);root.rotateY(.16+.055*sin(t*1.4));root.rotateX(.19+.17*climb)
  root.rotateZ(soft?0:-c.bank*.85);root.scale.setScalar(size)
  head.rotation.y=.23*sin(t*1.36)-c.bank
  tail.rotation.x=.1+.12*flap+.14*climb
  for(const {side,joint,fore} of wings){
   joint.rotation.z=side*(.12+.76*flap)
   fore.rotation.z=side*(.09+.42*glide*sin(beat-.96))
   fore.rotation.y=-side*(.13+.13*glide*cos(beat))
  }
 }

 function guardCamera(eye,target,orbit){
  // Clip the final orbit *after* blending, before a wall can hide the subject.
  // In overview shots the aim itself is inside the Kaaba, so only guard the eye.
  if(orbit&&!sanctuary.containsPoint(target)){
   sight.origin.copy(target)
   sight.direction.subVectors(eye,target)
   const length=sight.direction.length()
   if(length>.001){
    sight.direction.normalize()
    if(sight.intersectBox(sanctuary,wallHit)&&wallHit.distanceTo(target)<=length){
     eye.copy(wallHit).addScaledVector(sight.direction,-.08)
    }
   }
  }
  if(Math.abs(eye.x)>6.2||Math.abs(eye.z)>6.57)return
  const dx=6.2-Math.abs(eye.x),dz=6.57-Math.abs(eye.z)
  if(dx<dz)eye.x=eye.x<0?-6.28:6.28
  else eye.z=eye.z<0?-6.65:6.65
 }
 function easeCamera(seconds){
  if(!holdView||calmJourney())return
  previousEye.copy(camera.position);previousAim.copy(lastAim)
  blend=blendDuration=seconds
 }
 // Story scenes register in storyScenes (worlds/*.js) and are built on first use.
 const stories={}
 // Reuse the real courtyard, marble and lighting for the Qibla cutaway.
 // Render it only while the success card is visible. Leave the active world untouched.
 const qiblaCam=new T.PerspectiveCamera(48,1,.1,245)
 function drawQiblaView(aspect,center){
  if(!groups.haram){groups.haram=haram();groups.haram.visible=false}
  const hidden=[]
  for(const obj of scene.children){
   if(!obj.visible||obj.isLight||obj===sky||obj===baseFloor||obj===groups.haram)continue
   hidden.push(obj);obj.visible=false
  }
  const wasVisible=groups.haram.visible
  groups.haram.visible=true
  try{
   const distance=aspect<.85?33:36
   qiblaCam.fov=Math.max(48,360/PI*Math.atan(10.1/(aspect*(distance-7))))
   qiblaCam.aspect=aspect
   qiblaCam.position.set(distance*.8,aspect<.85?10:8,distance*.6)
   qiblaCam.lookAt(0,6.1,0)
   qiblaCam.setViewOffset(1000*aspect,1000,0,500-center*1000,1000*aspect,1000)
   renderer.render(scene,qiblaCam)
  }finally{
   for(const obj of hidden)obj.visible=true
   groups.haram.visible=wasVisible
  }
  return true
 }
 const story=()=>mode.startsWith('scene:')?stories[mode.slice(6)]:null
 const eveningSkies=new Map()
 function daylight(slot,inside){
  const colors=[
   ['#111637','#273460','#785b8a','#ef9b83',0x9aaeee,.36],
   null,
   ['#0562a1','#4bafe2','#ffddad','#ffe1ad',0xffefcb,1.84],
   ['#382964','#824e87','#ef816b','#fccc82',0xefabb0,.68],
   ['#050c28','#101945','#223765','#594977',0x7496cf,.2]
  ][slot]
  if(colors&&!eveningSkies.has(slot)){
   eveningSkies.set(slot,paint(1024,512,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h*.52)
    colors.slice(0,4).forEach((color,i)=>g.addColorStop([0,.59,.88,1][i],color))
    c.fillStyle=g;c.fillRect(0,0,w,h)
    if(slot!==2)for(let i=1;i<=290;i++){
     c.fillStyle='rgba(255,250,226,'+(.26+.18*(i%4))+')'
     c.beginPath();c.arc((i*517.6)%w,((i*123.7)%211),i%6===1?.96:.48,0,tau);c.fill()
    }
   }))
  }
  sky.material.map=colors?eveningSkies.get(slot):skytex
  scene.fog.color.set(colors?colors[2]:'#ffeada')
  ambient.color.set(colors&&!inside?colors[4]:0xfffaff)
  ambient.intensity=colors&&!inside?1.32:1.82
  sun.intensity=colors?(inside?1.35:colors[5]):2.15
  rim.intensity=colors&&!inside?.73:1.42
 }
 function set(next,gender,freeArea,id=gender==='girl'?'maryam':'adam',family=[]){
   daylight(next==='visit'?free?.prayerTime:null,freeArea==='pillars'||freeArea==='qibli')
   visitKit?.hide()
   const was=mode
   mode=next;shoulder=mode==='tawaf'
   blend=0
   if(mode==='hajar'){valley??=makeValley(T);return}
   if(mode.startsWith('scene:')){const key=mode.slice(6);stories[key]??=storyScenes[key](T,{child,batch,paint,shade,drawQiblaView});return}
   const which=freeArea||(mode==='choose'||mode==='family'||mode==='clothes'||mode==='miqat'?'miqat':mode==='approach'||mode==='enter'?'entrance':mode==='sai'||mode==='safa'||mode==='finish'?'gallery':'haram')
   if(!groups[which])groups[which]=({quba:()=>visitSet().quba(),souq:()=>visitSet().souq(),miqat:()=>gate(true),entrance:()=>gate(false),gallery,haram,market,aqsa:()=>holyCity(true),madina:()=>holyCity(false),pillars,qibli:()=>pillars(true)})[which]()
   if(area===which&&mode!==was&&was!=='hajar'&&!was.startsWith('scene:')&&mode!=='choose'&&mode!=='family'&&mode!=='roam'&&was!=='roam')easeCamera(.58)
   if(area!==which){
     yaw=pitch=0;area=which
     const outdoor=!['pillars','gallery','qibli'].includes(which)
     groups[which].traverse(a=>{
       if(!a.isMesh||a.material.transparent||a.material.isMeshBasicMaterial)return
       a.castShadow=outdoor;a.receiveShadow=outdoor
     })
     renderer.shadowMap.needsUpdate=true
     environs.scale.y=which==='aqsa'?.42:which==='madina'?.38:1
     floor.color.set(which==='aqsa'?'#f4dab7':'#f2eee7')
     scene.fog.density=which==='aqsa'?.007:.01
   }
   for(let [k,g] of Object.entries(groups))g.visible=k===area
   kid.root.visible=false
   kid=hero(id,(mode==='visit'&&gender==='boy')||mode==='family'||mode==='clothes'||mode==='choose',mode==='visit')
   kid.root.visible=mode!=='choose'&&mode!=='roam'
   if(mode==='visit')setupVisit(id)
   for(const leg of kid.legs)if(leg.userData.street!=null){
    for(const shoe of leg.children.slice(leg.userData.street))shoe.visible=mode!=='visit'||(area!=='pillars'&&area!=='qibli')
   }
   if(kid.wrap)kid.wrap.visible=!['stone','tawaf'].includes(mode)
   kid.root.position.set(0,0,0);kid.root.rotation.y=0
   for(const a of relatives.values())a.root.visible=false
   groupWalk=[]
   if(mode==='family'){
    Object.keys(familyCast).forEach(id=>relative(id).root.visible=true)
    previewFamily(family)
   }else if(mode!=='choose'&&mode!=='roam'){
    groupWalk=family.filter(id=>Object.hasOwn(familyCast,id)).map(relative)
    for(const a of groupWalk){a.root.visible=true;a.ring.visible=false}
   }
   people.visible=area==='haram'||area==='gallery'
   yaw=pitch=0
 }
 function resize(){
   const w=canvas.clientWidth||1,h=canvas.clientHeight||1
   const cap=mobile.lowPower?1.5:2
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,cap))
   renderer.setSize(w,h,false)
   camera.aspect=w/h;camera.updateProjectionMatrix()
 }
 window.addEventListener('resize',resize);resize()
 function path(f,lane,lap){
   if(mode==='align'){
    const a=Math.atan2(5.4,5.8)
    return [sin(a)*(26.41-10.91*f)-cos(a)*lane,cos(a)*(26.41-10.91*f)+sin(a)*lane,PI+a]
   }
   if(area==='haram'){
    const a=Math.atan2(5.4,5.8)+tau*f
    return [sin(a)*(15.5+lane),cos(a)*(15.5+lane),PI/2+a]
   }
   const dir=lap%2?-1:1
   return [-lane*dir,area==='gallery'?(24-48*f)*dir:mode==='enter'?-5.8-9*f:12-18*f,dir===1?PI:0]
 }
 function draw(dt,f,lane,lap,moving,turn=0,free=null,lag=0,motion=null){
   if(pendingLandmarks.length&&typeof landmarkData!=='undefined'){
    for(const args of pendingLandmarks.splice(0))landmark(...args)
    if(groups.haram?.userData.maqamShadow)groups.haram.userData.maqamShadow.visible=true
    renderer.shadowMap.needsUpdate=true
   }
   if(mode==='hajar'){valley(renderer,camera.aspect,lap,dt);return}
   if(story()){story().draw(renderer,camera.aspect,dt);return}
   elapsed+=dt
   const t=elapsed,portrait=camera.aspect<1,walking=['approach','tawaf','sai','align'].includes(mode)
   let [x,z,angle]=path(f,lane,lap);if(mode==='direction')angle=Math.atan2(5.4,5.8)+PI
   if(turn)angle+=PI*(turn*turn*(3-2*turn))
   birds.forEach(({b,wings},i)=>{
     b.visible=area!=='gallery'&&area!=='pillars'&&area!=='qibli'
     const a=i*.18+t*.13,r=22+sin(i*7)*6
     b.position.set(sin(a)*r,13+sin(a*4+i)*1.7+i%5,cos(a)*r)
     b.rotation.y=PI/2+a
     wings[0].rotation.z=sin(t*6+i*2)*.61;wings[1].rotation.z=-wings[0].rotation.z
   })
   walkingTime+=moving?dt*10:0
   const phase=walkingTime
   const sway=moving?sin(phase):0
   kids.forEach(a=>{
    if(!a.root.visible&&a!==kid)return
    a.body.position.y=moving?.047*Math.abs(sway):.015*sin(2*t)
    a.head.rotation.y=.08*sin(1.3*t);a.head.rotation.z=.028*cos(2*t)
    a.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*sway*.53)
    a.arms.forEach((l,i)=>l.rotation.x=mode==='direction'&&i===0?-PI*.57:(i?-1:1)*sway*.49)
   })
   const target=new V(),eye=new V(),pos=kid.root.position
   const inside=walking&&perspective===1
   kid.root.visible=!inside&&mode!=='choose'
   camera.fov=portrait?62:52
   cup.visible=mode==='water'
   const follow=mode==='tawaf'||mode==='sai'
   if(groupWalk.length&&follow)animateFamily(dt,f,lane,lap,lag)
   if(mode==='family'){
    const top=document.getElementById('guide').getBoundingClientRect().bottom+6
    const bottom=document.getElementById('choices').getBoundingClientRect().top-6
    const focal=canvas.clientHeight/(2*Math.tan(camera.fov*PI/360))
    const dist=Math.max(4.5,5.75*focal/canvas.clientWidth,2.99*focal/Math.max(75,bottom-top))
    const aim=1.28+((top+bottom-canvas.clientHeight)/2)*dist/focal
    const dir=english?-1:1
    eye.set(0,aim,dist);target.set(0,aim,0)
    pos.set(.52*dir,0,.2)
    Object.keys(familyCast).forEach((id,i)=>{
     const a=relative(id)
     a.root.position.set([1.78,-.76,-1.88][i]*dir,0,0)
     a.root.rotation.y=-.083*a.root.position.x
     a.head.rotation.y=.085*sin(t+i)
     a.body.position.y=.012*sin(t*2+i)
     for(const arm of [...a.arms,...a.legs])arm.rotation.x=0
    })
   }else if(mode==='water'){
    pos.set(28.5,0,13);kid.root.rotation.y=-2.67
    kid.arms[0].rotation.x=-1.36
    cup.position.set(28.61,1+.01*sin(2*t),12.44)
    eye.set(24.25,1.75,10.88);target.set(28.65,1.21,13)
   }else if(area==='miqat'){
    const dist=mode==='choose'?6:Math.max(4.68,groupWalk.length?(groupWalk.length>1?2.62:1.68)/camera.aspect/Math.tan(camera.fov*PI/360):0),aim=1.22
    if(groupWalk.length===1)pos.x=-.65
    eye.set(0,1.44,dist);target.set(0,aim,0)
   }else if(mode==='finish'){
    pos.set(0,0,-26);eye.set(0,1.6,-21.7);target.set(0,1.12,-26)
   }else if(mode==='stone'||mode==='arrival'||mode==='done'){
    pos.set(portrait?17.1:16,0,portrait?20.17:21.1)
    kid.root.rotation.y=PI+.75
    eye.set(26.25,portrait?3.95:2.14,28.16);target.set(0,portrait?5.7:6.33,0)
    if(mode==='done'){
     // Frame the family above the certificate controls, independent of writing direction.
     const back=portrait?2.35:1.8
     pos.x-=back*.68;pos.z-=back*.73
     target.y-=portrait?1.25:.65
    }
   }else if(mode==='pray'){
    pos.set(20,0,1.22);kid.root.rotation.y=-PI/2-.06
    eye.set(26,2.86,2.85);target.set(13,1.55,.1)
   }else{
    pos.set(x,0,z);kid.root.rotation.y=angle
    let look=angle+(mode==='align'||mode==='direction'?0:area==='haram'?(inside?.65:portrait?1.48:1.06):0)
    const far=perspective===2&&walking,high=far&&area!=='gallery'
    const dist=inside?0:high?10.6:portrait?(area==='haram'?7.45:6.1):6.25
    if(motion)look=angle
    const offset=!motion&&area==='haram'&&mode!=='align'&&mode!=='direction'&&!inside?(portrait?1.26:.68):0
    if(inside){
     eye.set(x,1.61+(moving?.04*sway:0),z)
     target.set(x+sin(look)*7,1.61,z+cos(look)*7)
    }else{
     eye.set(x-sin(angle+offset)*dist,high?11:far?galleryCameraHeight:area==='haram'?3.8:2.5,z-cos(angle+offset)*dist)
     target.set(x+sin(look)*3.85,far?.85:area==='haram'?(portrait?1.18:1.92):1.35,z+cos(look)*3.85)
     if(groupWalk.length&&far&&area==='gallery'){
      eye.x-=sin(angle)*2.15;eye.z-=cos(angle)*2.15
      target.x-=sin(look)*2.4;target.z-=cos(look)*2.4
      target.y=.58
     }else if(groupWalk.length&&!far){
      eye.y+=area==='haram'?1.55:1.46
      eye.x-=sin(angle+offset)*2.1;eye.z-=cos(angle+offset)*2.1
      target.x-=sin(look)*2.35;target.z-=cos(look)*2.35
      target.y-=.42
     }
    }
   }
   if(motion&&!turn){
    if(motion.heading!=null)kid.root.rotation.y=motion.heading
    // Keep the child at the orbit pivot, with a little extra space on the Kaaba side.
    if(!inside){
      const shift=mode==='tawaf'?(portrait?.52:1.92):0
      if(mode==='sai'&&groupWalk.length&&portrait){eye.z-=cos(angle)*1.75;eye.y+=.35}
      eye.x+=cos(angle)*shift;eye.z-=sin(angle)*shift
      target.x=x+cos(angle)*shift;target.z=z-sin(angle)*shift
      target.y=perspective===2?.44:portrait?1.68:1.35
    }
   }
   if(groupWalk.length&&!follow&&mode!=='family'){
    const a=motion?angle:kid.root.rotation.y,front=area==='miqat'||mode==='finish'
    for(const [i,m] of groupWalk.entries()){
     const side=front?(i===2?0:i===0?1.34:-1.34):(i===2?0:i===0?-1.38:1.38)
     const back=i===2?1.93:front?.48:.92
     const stride=sin(phase*(m.id==='grandpa-reda'?.79:1)+i)*Number(moving)
     m.root.position.set(pos.x+cos(a)*side-sin(a)*back,0,pos.z-sin(a)*side-cos(a)*back)
     m.root.rotation.y=a
     m.body.position.y=.03*Math.abs(stride)+.012*sin(t+i)
     m.head.rotation.y=.1*sin(t+i)
     for(let k=0;k<2;k++){m.arms[k].rotation.x=(k?1:-1)*stride*.35;m.legs[k].rotation.x=(k?-1:1)*stride*.44}
    }
   }
   if(mode==='enter'&&f>0){
    const u=f*f*(3-2*f)
    eye.set(0,2.9-.93*u,z+6.5-5.1*u);target.set(0,2.1,z-5)
   }
   // A three-quarter view keeps the Kaaba in sight on a narrow phone.
   const framing=motion?shoulderAngle():0
   if(framing||yaw!==0||pitch!==0||inside){
    let v=inside?target.clone().sub(eye):eye.clone().sub(target)
    const s=new T.Spherical().setFromVector3(v)
    s.theta+=yaw+framing;s.phi=T.MathUtils.clamp(s.phi+pitch,.25,inside?2.6:1.62)
    if(area==='gallery'&&!inside){
     // Constrain the orbit itself so an upward swipe cannot collapse the following distance.
     const maxRise=(galleryCameraHeight-target.y)/s.radius
     s.phi=Math.max(s.phi,Math.acos(T.MathUtils.clamp(maxRise,-1,1)))
    }
    if(inside)target.copy(eye).add(v.setFromSpherical(s))
    else eye.copy(target).add(v.setFromSpherical(s))
   }
   eye.y=Math.max(.56,eye.y)
   if(area==='gallery'){
     eye.z=T.MathUtils.clamp(eye.z,-30.5,30.5)
     eye.y=Math.min(galleryCameraHeight,eye.y)
    }
   if(free?.trip){drawVisit(free,eye,target,dt,phase,portrait)}else if(free){
     kid.root.visible=false
     eye.set(free.x,area==='gallery'?Math.min(free.y,galleryCameraHeight):free.y,free.z)
     camera.fov=free.fov
     const az=free.a,el=free.b
     target.set(eye.x+sin(az)*cos(el),eye.y+sin(el),eye.z-cos(az)*cos(el))
   }
   if(blend>0&&!free){
    blend=Math.max(0,blend-dt)
    const u=blend/blendDuration,w=u*u*(3-2*u)
    eye.lerp(previousEye,w);target.lerp(previousAim,w)
   }
   if(area==='haram')guardCamera(eye,target,!free&&!inside)
   holdView=true;lastAim.copy(target)
   camera.position.copy(eye);camera.lookAt(target);if(free?.flight&&!calmJourney())camera.rotateZ((free.bank||0)*.3);camera.updateProjectionMatrix()
   flyScout(free,t,portrait)
   marker.visible=!free&&['stone','direction','align'].includes(mode)
   if(marker.visible){
    mark.scale.setScalar(1+.072*sin(t*3));mark.scale.y*=1.15
    pointer.position.y=1.32+.1*sin(t*3)
    camera.updateMatrixWorld()
    screenStone.copy(marker.position).project(camera)
   }
   sky.position.copy(eye)
   const length=mode==='align'?10.91:area==='haram'?97.39:area==='gallery'?48:18
   arrows.forEach((a,i)=>{
    if(free?.trip){
     const point=!free.action&&free.chevrons?.[i]
     a.visible=!!point
     if(point){
      const [x,z,rot]=point
      a.scale.setScalar(.77)
      a.position.set(x,.102+(calmJourney()?0:.012*sin(t*3-i)),z);a.rotation.y=rot
     }
     return
    }
    let u=f+(1.55+2.42*i)/length
    a.scale.setScalar(1)
    a.visible=walking&&(u<1||mode==='tawaf')
    if(a.visible){
      const [ax,az,rot]=path(u,motion?0:lane*Math.max(0,1-i/4),lap)
      a.position.set(ax,.06+.015*sin(t*3-i),az);a.rotation.y=rot
    }
   })
   halo.visible=!!free?.trip&&!free.action||mode==='align'||mode==='approach'||mode==='sai'
   photoMarker.visible=!!(free?.trip&&free.photoPoint&&!free.action)
   if(photoMarker.visible){
    const [x,z]=free.goalPoint,d=Math.hypot(free.x-x,free.z-z)
    const size=clamp(d*.071,.62,1.7)
    photoMarker.scale.set(size,size*1.125,1)
    photoMarker.position.set(x,1.3+size*.76,z)
   }
   if(halo.visible){
    const [hx,hz]=free?.trip?free.goalPoint:path(1,0,lap)
    halo.position.set(hx,.073,hz);halo.scale.setScalar(calmJourney()?1.4:1.4+.18*sin(t*3))
   }
   if(people.visible){
    // Leave clear sight lines at the stone, the prayer area and Zamzam.
    // Walkers slow at a reserved crossing. Opening the path resumes the same arc.
    const crossing=free||mode==='tawaf'?null:mode==='pray'?1.495:mode==='water'?1.14:.747
    walkers.forEach((walker,i)=>{
     const {a,feet,sleeves,phase:r0,r,v}=walker
     let speed=v
     if(area==='haram'){
       const margin=.235
       if(walker.theta==null)walker.theta=r0
       if(crossing!=null){
        const delta=atan2(sin(walker.theta-crossing),cos(walker.theta-crossing))
        if(walker.crossing!==crossing&&Math.abs(delta)<margin){
         walker.theta=crossing+(delta<0?-1:1)*(margin+Math.abs(delta)*.75)
        }
        if(delta<0)speed*=T.MathUtils.smoothstep(-delta,margin,margin+.42)
       }
       walker.crossing=crossing
       const theta=walker.theta=(walker.theta+dt*speed/r)%tau
       a.position.set(sin(theta)*r,.019*Math.abs(sin(t*6+i)),cos(theta)*r)
       a.rotation.y=theta+PI/2
     }else{
       // Two side tracks. Each person turns around at the end without teleporting.
       const side=i%2?1:-1,radius=.82,straight=56,bend=PI*radius,half=straight+bend
       const distance=(r0/PI*half+t*1.18)%(2*half)
       const direction=distance<half?1:-1,u=distance%half
       const turn=Math.max(0,(u-straight)/radius)
       const x=3.99-direction*radius*cos(turn)
       const z=direction*(Math.min(straight,u)-straight/2+radius*sin(turn))
       a.position.set(side*x,0,z)
       a.rotation.y=(direction<0?PI:0)+side*turn
       speed=1.18
     }
     const stride=sin(t*4.5*v+i)*.19*Math.min(1,speed)
     feet[0].position.z=stride;feet[1].position.z=-stride
     sleeves[0].rotation.x=stride*1.6;sleeves[1].rotation.x=-stride*1.6
    })
    walkers.forEach(({a},i)=>{pad.position.set(a.position.x-.17,.025,a.position.z-.16);pad.updateMatrix();pads.setMatrixAt(i,pad.matrix)});pads.instanceMatrix.needsUpdate=true;crowd.updateMatrixWorld(true)
    for(const list of partGroups.values()){
      list.forEach((a,i)=>list.mesh.setMatrixAt(i,a.matrixWorld));list.mesh.instanceMatrix.needsUpdate=true
    }
   }
   renderer.render(scene,camera)
 }
 // Render into a separate transparent target. Do not touch the active camera or scene.
 let studio
 function outfitPortrait(id,look,angle=0){
   if(!studio){
    const stage=new T.Scene(),cam=new T.OrthographicCamera(-.892,.892,1.19,-1.19,.1,10)
    cam.position.set(0,1.08,4);cam.lookAt(0,1.08,0)
    stage.add(new T.HemisphereLight(0xfffaff,0xffe6d3,1.91))
    for(const [x,y,z,p] of [[-3,5,4,2.1],[2,2,-3,1.9]]){
     const lamp=new T.DirectionalLight(0xfff3dc,p);lamp.position.set(x,y,z);stage.add(lamp)
    }
    const target=new T.WebGLRenderTarget(384,512,{depthBuffer:true})
    target.texture.colorSpace=T.SRGBColorSpace
    target.samples=Math.min(4,renderer.capabilities.maxSamples||0)
    studio={stage,cam,target,models:new Map(),pixels:new Uint8Array(384*512*4)}
   }
   const {stage,cam,target,models,pixels}=studio
   if(!models.has(id)){
    const fig=child(id,players[id],true)
    stage.add(fig.root);fig.root.scale.setScalar(1)
    fig.root.children.forEach(a=>{if(a.isMesh&&a.material.transparent)a.visible=false})
    models.set(id,fig)
   }
   const fig=models.get(id)
   for(const entry of models.values())entry.root.visible=entry===fig
   fig.dressUp(look);fig.root.rotation.y=angle
   const previous=renderer.getRenderTarget(),bg=renderer.getClearColor(new T.Color()),alpha=renderer.getClearAlpha(),shadows=renderer.shadowMap.needsUpdate
   try{
    renderer.setRenderTarget(target);renderer.setClearColor(0,0);renderer.render(stage,cam)
    renderer.readRenderTargetPixels(target,0,0,384,512,pixels)
   }finally{
    renderer.setRenderTarget(previous);renderer.setClearColor(bg,alpha);renderer.shadowMap.needsUpdate=shadows
   }
   const card=document.createElement('canvas');card.width=384;card.height=512
   const ctx=card.getContext('2d'),img=ctx.createImageData(384,512)
   for(let y=0;y<512;y++)img.data.set(pixels.subarray((511-y)*1536,(512-y)*1536),y*1536)
   ctx.putImageData(img,0,0)
   return card
 }
 function shoulderAngle(){return shoulder&&perspective!==1?(camera.aspect<1?.96:.69):0}
 return {set,draw,story,pan:()=>yaw+shoulderAngle(),previewFamily,outfitPortrait,
   onStone(x,y){return mode==='stone'&&screenStone.z<1&&Math.hypot((screenStone.x+1)*canvas.clientWidth/2-x,(1-screenStone.y)*canvas.clientHeight/2-y)<Math.max(38,canvas.clientHeight*.05)},relabel(){redrawSigns.forEach(draw=>draw())},pickColumn(x,y){
    const ray=new T.Raycaster()
    ray.setFromCamera(new T.Vector2(2*x/canvas.clientWidth-1,1-2*y/canvas.clientHeight),camera)
    let first=Infinity,idx=-1
    for(let i=0;i<6;i++){
      const center=new V(i%3*6-6,2.6,i<3?-5:1)
      const hit=ray.ray.intersectBox(new T.Box3().setFromCenterAndSize(center,new V(1.44,5.1,1.44)),new V())
      if(hit&&hit.distanceTo(camera.position)<first){first=hit.distanceTo(camera.position);idx=i}
    }
    return idx
 },turn(dx,dy){yaw-=dx*.006;pitch=T.MathUtils.clamp(pitch+dy*.004,-.75,.85)},
   view(){easeCamera(.56);yaw=pitch=0;perspective=(perspective+1)%3;return perspective},center(){shoulder=false;yaw=pitch=0}}
}

