// Shared bits for Claude's prayer-world stages (adhan, qibla). Owner: Claude.
// Stage contract (agreed with Codex): storyScenes[id]=(T,helpers)=>({start(api),draw(renderer,aspect,dt),stop(),refresh()})
// api: root (UI parent), canvas (touch), en() (English?), finish() (call once on success).
var storyScenes=window.storyScenes||(window.storyScenes={})
var prayerText=window.prayerText||(window.prayerText={})
var prayerKit=window.prayerKit||(window.prayerKit=(()=>{
 const css=`
 .pa{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;flex-direction:column;align-items:center;gap:10px;
  padding:12px 12px max(14px,env(safe-area-inset-bottom));pointer-events:none;font-family:inherit}
 .pa>*{pointer-events:auto}
 .pa.split{top:0;justify-content:space-between;padding-top:max(70px,env(safe-area-inset-top))}
 .pa.split .pa-row.turn{width:100%;max-width:none;justify-content:space-between;padding:0 6px;box-sizing:border-box}
 .pa.split .pa-card{font-size:clamp(15px,3.9vw,20px);padding:10px 16px}
 .pa-card{background:var(--ui-cream,#fffdf6);color:var(--ui-ink,#2d2346);border-radius:var(--ui-r,24px);box-shadow:0 10px 30px rgba(40,20,80,.25);
  padding:14px 18px;max-width:min(560px,94vw);text-align:center;line-height:1.7;font-size:clamp(17px,4.4vw,22px);
  animation:pa-in .45s cubic-bezier(.2,1.4,.4,1)}
 .pa-small{font-size:.78em;color:#6a5a86}
 .pa-big{font-size:1.25em;font-weight:800;color:var(--world,#6b3fd1)}
 .pa-ref{display:inline-block;margin-top:4px;font-size:.7em;color:#8a7aa6;background:#f1ebff;border-radius:99px;padding:1px 10px}
 .pa-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:min(620px,96vw)}
 .pa-btn{border:0;border-radius:20px;padding:12px 18px;min-height:var(--ui-tap,58px);min-width:120px;font:inherit;font-weight:800;
  font-size:clamp(16px,4.2vw,21px);color:#fff;background:linear-gradient(#8f63ff,#6b3fd1);box-shadow:0 6px 0 #4a2a9a,0 10px 18px rgba(60,30,120,.3);
  cursor:pointer;transition:transform .12s;animation:pa-in .4s cubic-bezier(.2,1.4,.4,1) both}
 .pa-btn:nth-child(2){background:linear-gradient(#22c3a0,#11977b);box-shadow:0 6px 0 #0b6c58,0 10px 18px rgba(10,80,60,.3);animation-delay:.08s}
 .pa-btn:active{transform:translateY(4px) scale(.97)}
 .pa-btn.round{min-width:72px;border-radius:50%;width:72px;height:72px;padding:0;font-size:30px}
 .pa-btn.go{color:var(--ui-gold-ink,#5b3404);background:linear-gradient(var(--ui-gold-light,#ffed80),var(--ui-gold,#ffba17) 89%);box-shadow:0 5px 0 var(--ui-gold-edge,#d6790c),0 9px 21px #73390e42}
 .pa-btn.no{animation:pa-shake .4s}
 .pa-btn.yes{background:linear-gradient(#45d36b,#22a447);box-shadow:0 6px 0 #16762f}
 .pa-cheer{position:fixed;left:50%;top:30%;transform:translate(-50%,-50%);z-index:31;pointer-events:none;
  font-size:clamp(30px,9vw,54px);font-weight:900;color:#fff;text-shadow:0 4px 0 #6b3fd1,0 8px 20px rgba(0,0,0,.3);animation:pa-pop 1.1s ease-out forwards}
 @keyframes pa-in{from{opacity:0;transform:translateY(24px) scale(.9)}}
 @keyframes pa-shake{25%{transform:translateX(-9px)}50%{transform:translateX(9px)}75%{transform:translateX(-5px)}}
 @keyframes pa-pop{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}70%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%) scale(1)}}
 @media (prefers-reduced-motion:reduce){.pa-card,.pa-btn,.pa-cheer{animation:none}}`
 function style(){
  if(document.getElementById('pa-style'))return
  const s=document.createElement('style');s.id='pa-style';s.textContent=css;document.head.append(s)
 }
 function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
 function ui(api){
  style()
  const box=el('div','pa');box.dataset.world='prayer';(api.root||document.body).append(box)
  return {
   box,
   clear(){box.replaceChildren()},
   dir(en){box.dir=en?'ltr':'rtl';box.lang=en?'en':'ar'},
   remove(){box.remove();document.querySelectorAll('.pa-cheer').forEach(e=>e.remove())},
   cheer(text){
    const c=el('div','pa-cheer',text);document.body.append(c);setTimeout(()=>c.remove(),1200)
    if(typeof window.burst==='function')try{window.burst()}catch{}
   }
  }
 }
 // Soft gradient sky dome + ground; returns {scene,cam}.
 function stage(T,{high,low,ground,fog=.012}){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.1,300)
  const sky=new T.Mesh(new T.SphereGeometry(200,24,14),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
   uniforms:{high:{value:new T.Color(high)},low:{value:new T.Color(low)}},
   vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec3 d;uniform vec3 high,low;void main(){float a=smoothstep(-.05,.5,normalize(d).y);gl_FragColor=vec4(mix(low,high,a),1.);\n#include <colorspace_fragment>\n}'}))
  scene.add(sky)
  scene.add(new T.HemisphereLight(0xfff4e0,0x8a6a5a,1.6))
  const sun=new T.DirectionalLight(0xffe2b0,1.9);sun.position.set(-8,14,6);scene.add(sun)
  const g=new T.Mesh(new T.CircleGeometry(160,40),new T.MeshStandardMaterial({color:ground,roughness:.95}))
  g.rotation.x=-Math.PI/2;scene.add(g)
  scene.fog=new T.FogExp2(low,fog)
  return {scene,cam,sky}
 }
 const mats=new Map()
 function mat(T,c,basic){const k=c+(basic?'b':'');if(!mats.has(k))mats.set(k,basic?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.85}));return mats.get(k)}
 function mesh(T,p,geo,c,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,basic){const m=new T.Mesh(geo,mat(T,c,basic));m.position.set(x,y,z);m.scale.set(sx,sy,sz);p.add(m);return m}
 function houses(T,p,rnd,count=26,r0=14,r1=40,skip){
  const box=new T.BoxGeometry(),cols=[0xf1d6a8,0xe9c08d,0xf6e5c6,0xdcae84,0xf3cfa0]
  for(let i=0;i<count;i++){
   const a=rnd()*Math.PI*2;if(skip&&skip(a))continue
   const r=r0+rnd()*(r1-r0),w=2+rnd()*2.5,h=1.6+rnd()*3,x=Math.sin(a)*r,z=-Math.cos(a)*r
   const m=mesh(T,p,box,cols[i%5],x,h/2,z,w,h,w);m.rotation.y=-a
   mesh(T,p,box,0x9a6a48,x,h+.08,z,w+.2,.16,w+.2).rotation.y=-a
  }
 }
 function palm(T,p,x,z,s=1){
  const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);p.add(g)
  const trunk=new T.CylinderGeometry(.12,.18,3.2,7),leaf=new T.ConeGeometry(.35,2.2,5)
  mesh(T,g,trunk,0x8a5a32,0,1.6,0)
  for(let i=0;i<7;i++){const l=mesh(T,g,leaf,0x2f9a56,Math.sin(i*.9)*.7,3.1,Math.cos(i*.9)*.7);l.rotation.set(Math.cos(i*.9)*1.2,0,-Math.sin(i*.9)*1.2)}
  return g
 }
 function rng(seed){return()=>((seed=seed*16807%2147483647)/2147483647)}
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 return {ui,stage,mat,mesh,houses,palm,rng,el,reduce}
})())
