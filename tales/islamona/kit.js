/* حكايات هُدهُد — محرّك القصص الكرتونية المشترك
   كل قصة: <script src="kit.js"></script> ثم Tales.run({...}) */

/* ---------- page shell ---------- */
document.head.insertAdjacentHTML('beforeend',`<link rel="stylesheet" href="../../vendor/tales.css"><link rel="stylesheet" href="kit.css">`)
document.body.insertAdjacentHTML('afterbegin',`<div id="app">
 <div id="stage">
  <svg id="svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><g id="cam"></g></svg>
  <div id="cap"></div>
  <div id="bubs"></div>
  <div id="cover" class="panel"></div>
  <div id="panel" class="panel hidden"></div>
 </div>
 <div id="bar"><button id="close" aria-label="غلاف الحكاية">✕</button><button id="pp" aria-label="إيقاف">❚❚</button><div id="prog"><i></i></div><a id="allTales" href="index.html">كل الحكايات</a></div>
</div>`)

const O='#3a2a1a',SW=6
const $=s=>document.querySelector(s)
const cam=$('#cam'),cap=$('#cap'),bubs=$('#bubs'),panel=$('#panel')
const SK='#f3c9a0',SK2='#dba880'
const sn=(t,a=1,o=0)=>Math.sin(t*a+o)

/* ================= scenery ================= */
const cloudShape=(id,x,y,s=1,c='#fff')=>`<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><g class="cb">
 <path d="M-230 40 Q-260 -20 -190 -40 Q-190 -120 -100 -110 Q-60 -180 30 -150 Q90 -200 150 -130 Q240 -140 240 -60 Q300 -30 250 40 Z" fill="${c}" stroke="${O}" stroke-width="${SW}" stroke-linejoin="round"/>
 <path d="M-200 30 Q-120 50 -40 30 Q60 55 200 30" fill="none" stroke="#c9dbe6" stroke-width="10" stroke-linecap="round" opacity=".7"/></g></g>`
const smallCloud=(x,y,s,c='#fff')=>`<g class="drift" data-x="${x}" data-y="${y}" data-s="${s}" transform="translate(${x} ${y}) scale(${s})"><path d="M-110 20 Q-130 -20 -80 -26 Q-70 -70 -20 -60 Q10 -96 60 -64 Q110 -70 112 -24 Q140 -8 110 20Z" fill="${c}" stroke="${O}" stroke-width="5"/></g>`
const sky=(a='#8fd3ee',b='#d9f3fb')=>{const id='sk'+(sky.n=(sky.n||0)+1);return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="-600" y="-700" width="2800" height="2600" fill="url(#${id})"/>`}
const sun=(x,y)=>`<g class="sun"><circle cx="${x}" cy="${y}" r="90" fill="#ffe27a" opacity=".45"/><circle cx="${x}" cy="${y}" r="62" fill="#ffd23f" stroke="${O}" stroke-width="5"/></g>`
const moon=(x,y)=>`<g><circle cx="${x}" cy="${y}" r="80" fill="#fff6c8" opacity=".25"/><path d="M${x-30} ${y-50} A58 58 0 1 0 ${x+40} ${y+44} A46 46 0 1 1 ${x-30} ${y-50}Z" fill="#fff2a8" stroke="${O}" stroke-width="5"/></g>`
const stars=(n=40,y1=420)=>{let s='';for(let i=0;i<n;i++){const x=-300+((i*277)%2200),y=-200+((i*131)%(y1+200)),r=3+(i%3)*2;s+=`<circle class="star" data-i="${i}" cx="${x}" cy="${y}" r="${r}" fill="#fff8d6"/>`}return s}
const dunes=()=>`
 <path d="M-600 560 Q100 440 520 520 T1300 470 T2200 520 V1800 H-600Z" fill="#f2c46b" stroke="${O}" stroke-width="${SW}"/>
 <path d="M-600 660 Q300 560 800 640 T2200 600 V1800 H-600Z" fill="#e9a93e" stroke="${O}" stroke-width="${SW}"/>
 <path d="M200 650 Q500 610 760 642" fill="none" stroke="#f5cf7d" stroke-width="10" stroke-linecap="round"/>
 <path d="M-600 800 Q400 720 1000 790 T2200 770 V1800 H-600Z" fill="#dc962c" stroke="${O}" stroke-width="${SW}"/>`
const grass=(y=560,c='#7cc04b')=>`<path d="M-600 ${y} Q400 ${y-40} 1000 ${y} T2200 ${y-20} V1800 H-600Z" fill="${c}" stroke="${O}" stroke-width="${SW}"/>`
const rock=(x,y,s,c='#4b4a52')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-60 0 L-48 -42 L-10 -60 L36 -48 L62 -10 L54 0Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M-30 -40 L4 -50" stroke="#ffffff33" stroke-width="7" stroke-linecap="round"/></g>`
const palm=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 0 Q-30 -170 14 -330 L34 -326 Q-4 -170 16 0Z" fill="#a8743f" stroke="${O}" stroke-width="5"/>
 ${[0,1,2,3,4].map(i=>`<path d="M-16 ${-40-i*58} L22 ${-52-i*58}" stroke="#7d532b" stroke-width="5"/>`).join('')}
 <g class="frond" transform="translate(24 -330)">
 ${[[-150,-10],[150,0],[-90,-90],[100,-95],[-160,60],[160,70]].map(([dx,dy])=>`<path d="M0 0 Q${dx*.5} ${dy-70} ${dx} ${dy}" fill="none" stroke="${O}" stroke-width="30" stroke-linecap="round"/><path d="M0 0 Q${dx*.5} ${dy-70} ${dx} ${dy}" fill="none" stroke="#4f9a2e" stroke-width="20" stroke-linecap="round"/>`).join('')}
 <circle cx="-8" cy="16" r="14" fill="#b4472a" stroke="${O}" stroke-width="4"/><circle cx="14" cy="20" r="14" fill="#c9562f" stroke="${O}" stroke-width="4"/></g></g>`
const bush=(x,y,s=1,c='#5fae38')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-80 0 Q-100 -50 -50 -60 Q-40 -100 10 -90 Q60 -110 70 -60 Q110 -40 84 0Z" fill="${c}" stroke="${O}" stroke-width="5"/><path d="M-40 -40 Q-10 -56 20 -44" fill="none" stroke="#ffffff44" stroke-width="8" stroke-linecap="round"/></g>`
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20 0 Q-14 -120 -6 -190 L18 -190 Q24 -120 28 0Z" fill="#8a5a2f" stroke="${O}" stroke-width="5"/><g class="crown"><circle cx="0" cy="-250" r="110" fill="#4f9a2e" stroke="${O}" stroke-width="5"/><circle cx="-90" cy="-200" r="70" fill="#5aa834" stroke="${O}" stroke-width="5"/><circle cx="90" cy="-196" r="74" fill="#4a922a" stroke="${O}" stroke-width="5"/><path d="M-50 -300 Q0 -330 40 -300" fill="none" stroke="#7cc44e" stroke-width="12" stroke-linecap="round"/></g></g>`
const house=(x,y,s=1,c='#e8c48e')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110 0 V-150 H110 V0Z" fill="${c}" stroke="${O}" stroke-width="5"/><path d="M-126 -150 H126 V-176 H-126Z" fill="#c99a5c" stroke="${O}" stroke-width="5"/><path d="M-26 0 V-80 Q0 -104 26 -80 V0Z" fill="#7a4a24" stroke="${O}" stroke-width="5"/><rect x="50" y="-120" width="36" height="36" fill="#7a4a24" stroke="${O}" stroke-width="5"/></g>`
const fence=(x0,x1,y)=>{let s=`<path d="M${x0} ${y-40} H${x1} M${x0} ${y-80} H${x1}" stroke="${O}" stroke-width="14"/><path d="M${x0} ${y-40} H${x1} M${x0} ${y-80} H${x1}" stroke="#b98448" stroke-width="7"/>`;for(let x=x0;x<=x1;x+=70)s+=`<path d="M${x-10} ${y} V${y-104} L${x} ${y-118} L${x+10} ${y-104} V${y}Z" fill="#c9965a" stroke="${O}" stroke-width="5"/>`;return s}
const rain=(id,x0,x1,y0,y1,n=40,c='#4aa8e8')=>{let s=`<g id="${id}" opacity="0">`;for(let i=0;i<n;i++){const x=x0+((i*137)%(x1-x0)),y=y0+((i*89)%(y1-y0));s+=`<path class="drop" data-x="${x}" data-y="${y}" data-y0="${y0}" data-y1="${y1}" d="M0 0 l-8 34" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`}return s+'</g>'}
const dates=(x,y,n,c='#b4472a')=>{let s='';for(let i=0;i<n;i++){const r=i<4?0:i<7?1:2,k=i<4?i:i<7?i-4:i-7;s+=`<ellipse cx="${x-36+k*24+r*12}" cy="${y-r*20}" rx="13" ry="17" fill="${c}" stroke="${O}" stroke-width="4"/>`}return s}
const sea=(y=600)=>`<path d="M-600 ${y} H2200 V1800 H-600Z" fill="#3fa6d6" stroke="${O}" stroke-width="${SW}"/><g class="waves">${[0,1,2,3].map(i=>`<path class="wave" data-i="${i}" d="M-700 ${y+50+i*70} q50 -22 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0" fill="none" stroke="#bfe8fa" stroke-width="7" stroke-linecap="round" opacity="${.8-i*.15}"/>`).join('')}</g>`
const boat=(id,x,y,s=1)=>`<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><path d="M-170 -50 L170 -50 Q140 30 100 40 L-100 40 Q-150 30 -170 -50Z" fill="#a0612f" stroke="${O}" stroke-width="6" stroke-linejoin="round"/><path d="M-150 -20 H150" stroke="#7d4a22" stroke-width="7"/><path d="M0 -50 V-300" stroke="${O}" stroke-width="12"/><path d="M0 -50 V-300" stroke="#8a5a2f" stroke-width="6"/><path d="M8 -290 Q120 -200 10 -80Z" fill="#fff6e4" stroke="${O}" stroke-width="5"/></g>`
const town=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-260,180,'#e6c08a'],[-90,240,'#dcb27a'],[80,200,'#e9c995'],[240,150,'#d9ab70']].map(([dx,h,c])=>`<path d="M${dx-80} 0 V${-h} H${dx+80} V0Z" fill="${c}" stroke="${O}" stroke-width="5"/><rect x="${dx-20}" y="${-h+40}" width="40" height="44" rx="20" fill="#7a4a24" stroke="${O}" stroke-width="4"/>`).join('')}</g>`
const mosque=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-260 0 V-220 H260 V0Z" fill="#f2d7a2" stroke="${O}" stroke-width="6"/>
 <path d="M-150 -220 Q-150 -400 0 -420 Q150 -400 150 -220Z" fill="#e7b35a" stroke="${O}" stroke-width="6"/>
 <path d="M0 -420 V-470" stroke="${O}" stroke-width="6"/><path d="M-8 -500 A24 24 0 1 0 14 -464 A18 18 0 1 1 -8 -500Z" fill="#ffd23f" stroke="${O}" stroke-width="4"/>
 <path d="M-40 0 V-120 Q0 -170 40 -120 V0Z" fill="#7a4a24" stroke="${O}" stroke-width="6"/>
 ${[-170,170].map(dx=>`<path d="M${dx-26} -100 V-160 Q${dx} -196 ${dx+26} -160 V-100Z" fill="#5b9bc8" stroke="${O}" stroke-width="5"/>`).join('')}
 <g transform="translate(330 0)"><path d="M-36 0 V-520 H36 V0Z" fill="#f2d7a2" stroke="${O}" stroke-width="6"/><path d="M-54 -420 H54 V-396 H-54Z" fill="#e7b35a" stroke="${O}" stroke-width="5"/><path d="M-40 -520 Q0 -600 40 -520Z" fill="#e7b35a" stroke="${O}" stroke-width="6"/><path d="M0 -580 V-610" stroke="${O}" stroke-width="5"/><g id="minGlow" opacity="0"><circle cx="0" cy="-470" r="60" fill="none" stroke="#fff3b0" stroke-width="8"/><circle cx="0" cy="-470" r="100" fill="none" stroke="#fff3b0" stroke-width="6"/></g></g>
</g>`
const mosqueIn=()=>`<rect x="-600" y="-700" width="2800" height="2600" fill="#f6e2b0"/>
 ${[-300,100,500,900,1300,1700].map(x=>`<path d="M${x-120} 560 V160 Q${x} 30 ${x+120} 160 V560" fill="#fbefcf" stroke="${O}" stroke-width="6"/><path d="M${x-50} 380 V260 Q${x} 200 ${x+50} 260 V380Z" fill="#6fb3dc" stroke="${O}" stroke-width="5"/>`).join('')}
 ${[-100,300,700,1100,1500].map(x=>`<path d="M${x-26} 560 V60" stroke="${O}" stroke-width="54"/><path d="M${x-26} 560 V60" stroke="#d99a3d" stroke-width="40"/>`).join('')}
 <path d="M-600 560 H2200 V1800 H-600Z" fill="#3f8a5a" stroke="${O}" stroke-width="6"/>
 ${[640,760,880].map(y=>`<path d="M-600 ${y} H2200" stroke="#2f6e46" stroke-width="10"/>`).join('')}`
const room=(wall='#f4d9a6')=>`<rect x="-600" y="-700" width="2800" height="2600" fill="${wall}"/><path d="M-600 640 H2200 V1800 H-600Z" fill="#c98f55" stroke="${O}" stroke-width="6"/><path d="M-600 690 H2200" stroke="#b07b45" stroke-width="8"/><path d="M-600 600 H2200 V640 H-600Z" fill="#e8c48e" stroke="${O}" stroke-width="5"/>`
const windowBox=(x,y,w,h,inner)=>`<g><clipPath id="wcl${x}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#wcl${x})">${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#8a5a2f" stroke-width="26"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${O}" stroke-width="6"/><path d="M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}" stroke="#8a5a2f" stroke-width="14"/><path d="M${x-30} ${y+h+10} H${x+w+30} V${y+h+34} H${x-30}Z" fill="#a8743f" stroke="${O}" stroke-width="5"/></g>`
const shelf=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-110 0 V-260 H110 V0Z" fill="#a8743f" stroke="${O}" stroke-width="5"/>${[-200,-120,-40].map(yy=>`<path d="M-100 ${yy+30} H100" stroke="${O}" stroke-width="6"/>`+[0,1,2,3,4,5].map(i=>`<rect x="${-92+i*30}" y="${yy-30}" width="24" height="58" fill="${['#c0392b','#2e86c1','#27ae60','#f1c40f','#8e44ad','#e67e22'][(i+yy/40|0)%6]}" stroke="${O}" stroke-width="3"/>`).join('')).join('')}</g>`
const lamp=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 -300 V-150" stroke="${O}" stroke-width="5"/><path d="M-50 -150 H50 L30 -100 H-30Z" fill="#ffd23f" stroke="${O}" stroke-width="5"/><circle cy="-60" r="80" fill="#fff6b0" opacity=".25" class="lampGlow"/></g>`
const rug=(x,y,w=300)=>`<g transform="translate(${x} ${y})"><path d="M${-w/2} 0 H${w/2} L${w/2-30} 60 H${-w/2+30}Z" fill="#b73a3a" stroke="${O}" stroke-width="5"/><path d="M${-w/2+40} 14 H${w/2-40} L${w/2-56} 46 H${-w/2+56}Z" fill="none" stroke="#f2c46b" stroke-width="5"/></g>`
const bolt=(id,x,y,s=1)=>`<g id="${id}" opacity="0" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 L-40 120 L0 110 L-30 240 L60 80 L16 90 L50 0Z" fill="#fff36b" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></g>`
const toyCar=(id,x,y,s=1)=>`<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><path d="M-70 -20 L-60 -60 L-10 -64 L20 -96 L60 -96 L74 -60 L90 -56 L90 -20Z" fill="#e74c3c" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M26 -90 L56 -90 L64 -64 L12 -64Z" fill="#aee3f7" stroke="${O}" stroke-width="4"/>${[-40,60].map(dx=>`<g class="wh" data-x="${dx}"><circle cx="${dx}" cy="-14" r="22" fill="#2b2b2b" stroke="${O}" stroke-width="5"/><path d="M${dx-12} -14 H${dx+12}" stroke="#aaa" stroke-width="5"/></g>`).join('')}</g>`
const ball=(x,y,r=40)=>`<g class="ball"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${O}" stroke-width="5"/><path d="M${x-r} ${y} Q${x} ${y-r*.6} ${x+r} ${y} M${x} ${y-r} Q${x+r*.5} ${y} ${x} ${y+r}" fill="none" stroke="#e74c3c" stroke-width="6"/></g>`
const tent=()=>`<rect x="-600" y="-700" width="2800" height="2600" fill="#5a3a8a"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${-500+i*300} -400 Q${-350+i*300} 300 ${-500+i*300} 700" fill="none" stroke="#6d4aa3" stroke-width="40"/>`).join('')}<path d="M-600 640 H2200 V1800 H-600Z" fill="#8a2f3a" stroke="${O}" stroke-width="6"/>${stars(18,300)}`
const crystal=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-110 0 H110 L80 -40 H-80Z" fill="#8a5a2f" stroke="${O}" stroke-width="5"/><path d="M-20 0 V160 M20 0 V160" stroke="${O}" stroke-width="10"/><circle id="orb" cx="0" cy="-110" r="74" fill="#9fd8ef" stroke="${O}" stroke-width="6" opacity=".9"/><path d="M-36 -150 Q-20 -170 6 -168" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><g id="smoke">${[0,1,2].map(i=>`<circle class="puff" data-i="${i}" cx="0" cy="-200" r="26" fill="#ffffff" opacity=".5"/>`).join('')}</g></g>`
const ring=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="22" fill="none" stroke="${O}" stroke-width="16"/><circle r="22" fill="none" stroke="#ffd23f" stroke-width="9"/><path d="M-12 -30 L0 -52 L12 -30Z" fill="#e74c3c" stroke="${O}" stroke-width="4"/></g>`
const thought=(id,x,y,inner)=>`<g id="${id}" opacity="0" transform="translate(${x} ${y})"><circle cx="-60" cy="120" r="12" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="-30" cy="80" r="20" fill="#fff" stroke="${O}" stroke-width="4"/><ellipse cx="60" cy="-30" rx="150" ry="105" fill="#fff" stroke="${O}" stroke-width="5"/><g transform="translate(60 -30)">${inner}</g></g>`

/* ================= characters (rigged) ================= */
const PRESET={
 traveller:{robe:'#8b5a33',robe2:'#7a4c2a',belt:'#d9b25a',head:'turban',turban:'#f4efe2',turban2:'#d8cfbb',beard:'#3b2a1e',pants:'#e8dcc4',prop:'staff'},
 farmer:{robe:'#ffe395',robe2:'#dca255',belt:'#426e35',head:'turban',turban:'#5c8f3a',turban2:'#467329',beard:'#9a9590',pants:'#cfc2a2',prop:'shovel'},
 scholar:{robe:'#3f6e5a',robe2:'#345d4b',belt:'#e9dfc6',head:'turban',turban:'#ffffff',turban2:'#e6e0d0',beard:'#e8e4dc',pants:'#e8dcc4'},
 doubter1:{robe:'#7d3c8f',robe2:'#6a3179',belt:'#e2b84a',head:'turban',turban:'#3d4a8a',turban2:'#2f3a70',beard:'#2b2420',pants:'#d9cbe6'},
 doubter2:{robe:'#2f5fa8',robe2:'#264f8c',belt:'#e2b84a',head:'turban',turban:'#c0392b',turban2:'#9c2d22',beard:'#4a3424',pants:'#cfdcef'},
 father:{robe:'#3e6fa3',robe2:'#2f5c8a',belt:'#e9dfc6',head:'hair',hair:'#2b2420',beard:'#2b2420',pants:'#d9cbb0'},
 grandpa:{robe:'#efe6d2',robe2:'#ddd2b9',belt:'#a8743f',head:'kufi',turban:'#ffffff',beard:'#ece8e0',pants:'#e8dcc4'},
 boy:{robe:'#7a4aa8',robe2:'#663c92',belt:'#7a4aa8',head:'hair',hair:'#5a3a22',beard:null,pants:'#3f5f8a',kid:1},
 boy2:{robe:'#3ea6d6',robe2:'#2f8fbd',belt:'#3ea6d6',head:'hair',hair:'#2b2420',beard:null,pants:'#c9772f',kid:1},
 girl:{robe:'#f08fb0',robe2:'#de789c',belt:'#f08fb0',head:'hijab',hijab:'#f7c6d6',beard:null,pants:'#f08fb0',kid:1},
 teller:{robe:'#3b4cc0',robe2:'#2f3ea3',belt:'#ffd23f',head:'wizard',turban:'#3b4cc0',beard:'#f2efe8',pants:'#2f3ea3'},
 man:{robe:'#169989',robe2:'#117066',belt:'#ffcb56',head:'turban',turban:'#ffffff',turban2:'#e6e0d0',beard:'#3b2a1e',pants:'#e8dcc4'},
}
const PROP={
 staff:`<g class="prop"><path d="M4 -40 L-6 250" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M4 -40 L-6 250" stroke="#9a6a3a" stroke-width="7" stroke-linecap="round"/></g>`,
 shovel:`<g transform="rotate(-20 0 106)"><path d="M0 -60 L0 200" stroke="${O}" stroke-width="14" stroke-linecap="round"/><path d="M0 -60 L0 200" stroke="#a9773f" stroke-width="7"/><path d="M-34 196 L34 196 L28 256 Q0 272 -28 256Z" fill="#9aa4ad" stroke="${O}" stroke-width="5"/></g>`,
 remote:`<g transform="translate(0 120)"><rect x="-30" y="-20" width="60" height="44" rx="8" fill="#2b2b2b" stroke="${O}" stroke-width="4"/><circle cx="-10" cy="2" r="7" fill="#e74c3c"/><circle cx="12" cy="2" r="7" fill="#ffd23f"/><path d="M20 -20 L44 -80" stroke="${O}" stroke-width="5"/><circle cx="44" cy="-82" r="6" fill="#e74c3c"/></g>`,
}
function headwear(p){
 if(p.head==='hair')return `<path d="M-60 -262 Q-70 -340 4 -344 Q74 -342 68 -268 Q60 -300 30 -306 Q-10 -296 -44 -300 Q-56 -290 -60 -262Z" fill="${p.hair}" stroke="${O}" stroke-width="5"/>`
 if(p.head==='kufi')return `<path d="M-54 -300 Q-50 -352 6 -354 Q62 -352 64 -300 Q6 -312 -54 -300Z" fill="${p.turban}" stroke="${O}" stroke-width="5"/><path d="M-40 -318 H50" stroke="#d8cfbb" stroke-width="5" stroke-dasharray="8 10"/>`
 if(p.head==='wizard')return `<path d="M-66 -292 Q4 -312 72 -292 L30 -470 Q20 -490 6 -470Z" fill="${p.turban}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M-70 -300 Q4 -320 76 -300 L76 -286 Q4 -304 -70 -286Z" fill="#ffd23f" stroke="${O}" stroke-width="5"/><path d="M14 -400 l8 16 l18 2 l-13 12 l4 18 l-17 -9 l-16 9 l4 -18 l-13 -12 l18 -2Z" fill="#ffd23f" stroke="${O}" stroke-width="3"/>`
 if(p.head==='hijab')return ''
 return `<path d="M-62 -296 Q-64 -352 2 -356 Q70 -354 70 -298 Q70 -284 58 -286 Q2 -306 -52 -284 Q-64 -284 -62 -296Z" fill="${p.turban}" stroke="${O}" stroke-width="5"/><path d="M-50 -320 Q6 -342 62 -316 M-56 -302 Q4 -322 66 -298" fill="none" stroke="${p.turban2}" stroke-width="8" stroke-linecap="round"/>`
}
function person(id,preset,over={}){
 const p=Object.assign({},PRESET[preset]||PRESET.man,over)
 const prop=p.prop?PROP[p.prop]||'':''
 const leg=(cls,dx,shoe)=>`<g class="${cls}"><path d="M${dx-12} -80 L${dx-14} -8 L${dx+12} -8 L${dx+12} -80Z" fill="${p.pants}" stroke="${O}" stroke-width="5"/><path d="M${dx-16} -14 Q${dx-18} 6 ${dx+4} 4 L${dx+30} 4 Q${dx+34} -8 ${dx+16} -16Z" fill="${shoe}" stroke="${O}" stroke-width="5"/></g>`
 const arm=(col,pr='')=>`<g class="a"><path d="M-16 -4 Q-22 50 -14 96 L14 96 Q20 50 16 -4Z" fill="${col}" stroke="${O}" stroke-width="5"/>${pr}<circle cx="0" cy="106" r="16" fill="${SK}" stroke="${O}" stroke-width="5"/></g>`
 const hij=p.head==='hijab'
 const hijBack=hij?`<path d="M-74 -270 Q-80 -364 4 -366 Q86 -364 80 -268 Q86 -200 60 -180 Q4 -170 -54 -182 Q-80 -200 -74 -270Z" fill="${p.hijab}" stroke="${O}" stroke-width="5"/>`:''
 const hijFront=hij?`<path d="M-74 -270 Q-80 -364 4 -366 Q86 -364 80 -268 Q72 -320 6 -326 Q-50 -324 -60 -270 Q-62 -224 -40 -200 Q-70 -206 -74 -270Z" fill="${p.hijab}" stroke="${O}" stroke-width="5"/><path d="M-60 -200 Q4 -178 64 -196 L70 -170 Q4 -150 -64 -172Z" fill="${p.hijab}" stroke="${O}" stroke-width="5"/>`:''
 return `<g id="${id}" class="person${p.kid?' kid':''}" data-preset="${preset}">
 <ellipse cx="0" cy="4" rx="73" ry="11" fill="#39231c" opacity=".2"/>
 <g class="rig">
 ${leg('legB',-16,'#6b4423')}
 ${leg('legF',16,'#7b4f2a')}
 <path class="fold" fill="${p.robe}" stroke="${O}" stroke-width="5" visibility="hidden" d="M-49 -67 Q-72 -29 -46 -20 L41 -14 Q72 -30 47 -65Z"/>
 <g class="upper">
 <g class="armB"><g transform="translate(-34 -190)">${arm(p.robe2)}</g></g>
 ${''}
 <g class="torso">
  <path d="M-46 -206 Q-70 -120 -64 -58 Q0 -44 64 -58 Q70 -120 46 -206 Q0 -222 -46 -206Z" fill="${p.robe}" stroke="${O}" stroke-width="5"/>
  <path d="M-44 -201 Q-42 -117 -20 -55 L-61 -60 Q-66 -131 -44 -201Z" fill="${p.robe2}"/>
  <path d="M-62 -110 Q0 -96 62 -110 L60 -92 Q0 -80 -60 -92Z" fill="${p.belt}" stroke="${O}" stroke-width="5"/>
  <path d="M-8 -204 L-4 -120" stroke="${p.robe2}" stroke-width="8" stroke-linecap="round"/>
 </g>
 <g class="head">
  ${hijBack}
  <path d="M-14 -214 L-12 -196 L14 -196 L16 -214Z" fill="${SK2}" stroke="${O}" stroke-width="5"/>
  <path d="M-58 -268 Q-62 -200 0 -192 Q66 -196 66 -262 Q60 -330 2 -328 Q-56 -326 -58 -268Z" fill="${SK}" stroke="${O}" stroke-width="5"/>
  ${hij?'':`<ellipse cx="-46" cy="-262" rx="12" ry="18" fill="${SK2}" stroke="${O}" stroke-width="5"/>`}
  ${p.beard?`<path d="M-52 -250 Q-56 -196 2 -186 Q64 -190 64 -248 Q56 -222 40 -222 Q20 -214 2 -222 Q-20 -214 -36 -226 Q-48 -232 -52 -250Z" fill="${p.beard}" stroke="${O}" stroke-width="5"/>`:`<circle cx="-14" cy="-236" r="10" fill="#f6a7a0" opacity=".6"/>`}
  ${p.head==='wizard'?`<path d="M-40 -230 Q4 -150 50 -230 Q40 -120 4 -110 Q-36 -130 -40 -230Z" fill="${p.beard}" stroke="${O}" stroke-width="5"/>`:''}
  <g class="mC"><path d="M14 -232 Q30 -224 44 -234" fill="none" stroke="${O}" stroke-width="5" stroke-linecap="round"/></g>
  <g class="mO" opacity="0"><path d="M14 -236 Q30 -240 46 -236 Q42 -212 28 -212 Q16 -214 14 -236Z" fill="#8b2b22" stroke="${O}" stroke-width="5"/><path d="M20 -220 Q30 -228 40 -220" fill="#e86a5a"/></g>
  <path d="M40 -268 Q58 -258 52 -244 Q44 -240 38 -246" fill="${SK2}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
  <g class="eyes"><ellipse cx="18" cy="-276" rx="${p.kid?13:11}" ry="${p.kid?17:15}" fill="#fff" stroke="${O}" stroke-width="4"/><ellipse cx="50" cy="-276" rx="${p.kid?12:10}" ry="${p.kid?16:14}" fill="#fff" stroke="${O}" stroke-width="4"/>
   <g class="pup"><circle cx="22" cy="-274" r="6.5" fill="#1d1a18"/><circle cx="53" cy="-274" r="6" fill="#1d1a18"/><circle cx="24" cy="-277" r="2" fill="#fff"/><circle cx="55" cy="-277" r="2" fill="#fff"/></g></g>
  <g class="lids" opacity="0"><path d="M7 -276 Q18 -270 29 -276" stroke="${O}" stroke-width="5" fill="none"/><path d="M40 -276 Q50 -270 60 -276" stroke="${O}" stroke-width="5" fill="none"/></g>
  <g class="brows"><path d="M6 -298 Q18 -306 30 -298" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M40 -298 Q50 -305 60 -297" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  ${headwear(p)}${hijFront}
 </g>
 <g class="armF"><g transform="translate(30 -190)">${arm(p.robe2,prop)}</g></g>
 </g>
 </g></g>`
}

/* ---------- rig driver ---------- */
function rot(el,a,px,py){if(el)el.setAttribute('transform',`rotate(${a} ${px} ${py})`)}
const st={}
// o: x,y,sc,flip,walk,ph,talk,look(-2 up,-1..1),tilt,armF,armB,bend(0..95 forward),kneel(0..1),sad,happy,shake,T
function pose(id,o){
 const g=document.getElementById(id);if(!g)return
 const s=st[id]||(st[id]={})
 Object.assign(s,o)
 const {x=0,y=0,sc=1,flip=false,walk=0,ph=0,talk=false,look=0,tilt=0,armF=null,armB=null,bend=0,kneel=0,brow=0,shake=0,T=0}=s
 const sw=Math.sin(ph),bob=walk?-Math.abs(Math.cos(ph))*8*walk:Math.sin(T*1.6)*2
 g.setAttribute('transform',`translate(${x+(shake?Math.sin(T*40)*shake:0)} ${y+bob}) scale(${flip?-sc:sc} ${sc})`)
 const q=n=>g.querySelector('.'+n)
 const fold=q('fold')
 const prostrate=kneel*bend/114
 fold.setAttribute('visibility',kneel>.35?'visible':'hidden')
 if(kneel)fold.setAttribute('d',`M-49 ${-67-prostrate*85} Q-72 -29 -46 -20 L41 -14 Q72 -30 47 ${-65-prostrate*78}Z`)
 if(kneel){
  for(const [part,dx] of [['legF',16],['legB',-16]]){
   q(part).setAttribute('transform',`translate(0 ${kneel*55}) rotate(${kneel*87} ${dx} -80)`)
  }
 }
 else{rot(q('legF'),sw*24*walk,16,-80);rot(q('legB'),-sw*24*walk,-16,-80)}
 const upper=q('upper')
 const lift=31*kneel-114*prostrate
 upper.setAttribute('transform',`translate(0 ${lift}) rotate(${bend} 0 -70)`)
 // Keep raised hands to the side of the face.
 const aF=armF!=null?(kneel?armF:Math.max(-128,armF)):-sw*20*walk+Math.sin(T*1.3)*2
 rot(q('armF'),aF,30,-190)
 const pr=q('armF').querySelector('.prop');if(pr)pr.setAttribute('transform',`rotate(${-aF*.85} 0 106)`)
 rot(q('armB'),armB!=null?armB:sw*20*walk,-34,-190)
 rot(q('head'),tilt+Math.sin(T*1.1)*1.5,0,-205)
 q('pup').setAttribute('transform',`translate(${Math.max(-6,Math.min(1,look*2))} ${look<-1?-5:look>1.5?4:0})`)
 q('brows').setAttribute('transform',`translate(0 ${brow*-8})`)
 const blink=(T%3.4)<.13||s.closed
 q('eyes').setAttribute('opacity',blink?0:1);q('lids').setAttribute('opacity',blink?1:0)
 const open=talk&&Math.sin(T*22)+Math.sin(T*13)>0
 q('mO').setAttribute('opacity',open?1:0);q('mC').setAttribute('opacity',open?0:1)
}
const talking=id=>cur===id
// صلاة: p يمشي 0..6 (قيام، ركوع، قيام، سجود، جلوس، سجود، قيام)
const SAL=[[0,0,-50,-40],[85,0,-30,-35],[0,0,-50,-40],[114,1,-161,-125],[0,1,-30,-35],[114,1,-161,-125],[0,0,-50,-40]]
function salah(p){
 p=Math.max(0,Math.min(5.999,p))
 const i=Math.floor(p),f=Math.min(1,Math.max(0,(p-i-.55)/.45)),e=f*f*(3-2*f)
 const [bend,kneel,armF,armB]=SAL[i].map((v,k)=>v+(SAL[i+1][k]-v)*e)
 return{bend,kneel,armF,armB,walk:0}
}

/* ================= engine ================= */
let STORY=null,sc=0,li=0,cur=null,lineStart=0,t0=0,paused=false,pauseAt=0,mode='silent',raf=0,timer=0,shownAt=[],audio=null,MANI=null
function rainOn(id,t,a){const g=$('#'+id);if(!g)return;g.setAttribute('opacity',a);g.querySelectorAll('.drop').forEach(d=>{const y0=+d.dataset.y0,y1=+d.dataset.y1,h=y1-y0;const y=y0+((+d.dataset.y-y0+t*900)%h);d.setAttribute('transform',`translate(${+d.dataset.x-(y-y0)*.2} ${y})`)})}
function flash(on){
 const light=$('#flash')
 if(light)light.setAttribute('opacity',on?.26:0)
}
function now(){return (paused?pauseAt:performance.now())/1000-t0}
const ease=k=>k<0?0:k>1?1:1-(1-k)**3
function since(){return now()-lineStart}
const stage=$('#stage'),svg=$('#svg')
// Some mobile dark modes recolor each inline SVG fill independently.
// Keep the live SVG for animation and bubble geometry, and present the
// whole illustration as one opaque image, separate from accessible text.
const artwork=(()=>{
 const screen=matchMedia('(prefers-color-scheme:dark), (forced-colors:active), (any-pointer:coarse), (display-mode:standalone)')
 const canvas=document.createElement('canvas')
 canvas.id='artwork'
 canvas.setAttribute('aria-hidden','true')
 canvas.hidden=true
 svg.after(canvas)
 let context,pending=false,failed=false,last=-Infinity,previous='',generation=0
 function reset(){
  generation++
  previous=''
  last=-Infinity
  canvas.hidden=true
  svg.classList.remove('buffered')
 }
 function paint(){
  if(!screen.matches||failed){
   if(!canvas.hidden)reset()
   return
  }
  const stamp=performance.now()
  if(pending||(!paused&&stamp-last<31))return
  const w=stage.clientWidth,h=stage.clientHeight
  if(!w||!h)return
  const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(2200000/(w*h)))
  const width=Math.round(w*ratio),height=Math.round(h*ratio)
  const key=[width,height,sc,li,now()].join('/')
  if(key===previous)return
  const version=generation
  last=stamp
  previous=key
  pending=true
  let src
  function release(){pending=false;if(src)URL.revokeObjectURL(src)}
  function fallback(){release();if(version===generation){failed=true;reset()}}
  try{
   context??=canvas.getContext('2d',{alpha:false})
   if(!context)return fallback()
   const data='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="'+svg.getAttribute('viewBox')+'" preserveAspectRatio="xMidYMid slice" style="color-scheme:only light;background:#9fd8ef"><style>.person{stroke-linejoin:round}.person,.person .rig,.person .head,.person .torso,.person .upper{opacity:1!important;fill-opacity:1;stroke-opacity:1;mix-blend-mode:normal}*{forced-color-adjust:none;color-scheme:only light}</style>'+cam.innerHTML+'</svg>'
   src=URL.createObjectURL(new Blob([data],{type:'image/svg+xml'}))
   const frameImage=new Image()
   frameImage.onerror=()=>{
    frameImage.onerror=fallback
    frameImage.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(data)
   }
   frameImage.onload=()=>{
    if(version!==generation)return release()
    try{
     if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
     context.fillStyle='#9fd8ef'
     context.fillRect(0,0,width,height)
     context.drawImage(frameImage,0,0,width,height)
     canvas.hidden=false
     svg.classList.add('buffered')
     release()
    }catch{fallback()}
   }
   frameImage.src=src
  }catch{fallback()}
 }
 return {paint,reset}
})()
let actors=[]
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
function frameScene(s,t){
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 let [x,y,zoom]=s.cam?s.cam(t,li):[800,450,1]
 let scale=Math.min(w/1600,h/900)*zoom
 if(actors.length){
  // Stable framing from the characters' ground positions, independent of blinking and gestures.
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(const actor of actors){
   const {x:ax,y:ay,sc:size=1}=st[actor.id]
   const reach=actor.classList.contains('kid')?135:165
   left=Math.min(left,ax-reach*size)
   right=Math.max(right,ax+reach*size)
   top=Math.min(top,ay-(actor.dataset.preset==='teller'?490:370)*size)
   bottom=Math.max(bottom,ay+35*size)
  }
  if(STORY.id==='prayer'||STORY.id==='calm'){
   const prayingChild=st.ali||st.kh
   if(s.wide&&prayingChild)right=Math.max(right,prayingChild.x+225)
   if($('#car'))bottom=Math.max(bottom,967)
  }
  if($('#bigC'))right=Math.max(right,1210)
  if($('#rg'))left=Math.min(left,210)
  if($('#tentSign'))right=Math.max(right,1350)
  if(s.bounds){
   left=Math.min(left,s.bounds[0])
   right=Math.max(right,s.bounds[1])
  }
  const portrait=w<h
  const gutter=Math.min(20,w*.035)
  const safeTop=Math.min(h*.43,Math.max(110,h*.28)),floor=h-(portrait?h*.15:8)
  scale=Math.min((w-2*gutter)/(right-left),(floor-safeTop)/(bottom-top),
    portrait?Math.min(w/490,h/760):h*zoom/820)
  const half=w/(2*scale)
  const focus=portrait?(left+right)/2:x
  x=clamp(focus,right+gutter/scale-half,left-gutter/scale+half)
  y=clamp(portrait?(top+bottom)/2-h*.1/scale:y,
          bottom-(floor-h/2)/scale,top+(h/2-safeTop)/scale)
 }else if(w<h&&!s.wide){
  scale=Math.min(w/960,h/900)*zoom
 }
 // Respect the edges of the drawn backdrop when panning.
 const vw=w/scale,vh=h/scale
 if(vw<2790)x=clamp(x,-595+vw/2,2195-vw/2)
 if(vh<2490)y=clamp(y,-695+vh/2,1795-vh/2)
 svg.setAttribute('viewBox',`${x-vw/2} ${y-vh/2} ${vw} ${vh}`)
}
function frame(){
 const s=STORY.scenes[sc],t=now()
 document.querySelectorAll('.drift').forEach((d,i)=>d.setAttribute('transform',`translate(${(+d.dataset.x+t*(12+i*4)+600)%2800-600} ${d.dataset.y}) scale(${d.dataset.s})`))
 document.querySelectorAll('.frond').forEach((f,i)=>f.setAttribute('transform',`translate(24 -330) rotate(${Math.sin(t*1.4+i)*3})`))
 document.querySelectorAll('.wave').forEach(w=>w.setAttribute('transform',`translate(${((t*40*(1+ +w.dataset.i*.3))%200)} 0)`))
 document.querySelectorAll('.star').forEach(c=>c.setAttribute('opacity',.5+.5*Math.sin(t*2+ +c.dataset.i)))
 s.up&&s.up(t,li)
 frameScene(s,t)
 artwork.paint()
 placeBubble()
 raf=requestAnimationFrame(frame)
}
function loadScene(i){
 artwork.reset()
 sc=i;li=0;shownAt=[];sky.n=0;cam.innerHTML=STORY.scenes[i].bg();for(const k in st)delete st[k];t0=performance.now()/1000
 actors=Array.from(cam.querySelectorAll('.person'))
 if(STORY.id==='rain'){
  const light=document.createElementNS(svg.namespaceURI,'rect')
  for(const [k,v] of Object.entries({id:'flash',x:-600,y:-700,width:2800,height:2600,fill:'#fffbe0',opacity:0}))light.setAttribute(k,v)
  cam.insertBefore(light,actors[0]||null)
 }
 $('#prog i').style.transform=`scaleX(${(sc+1)/STORY.scenes.length})`
 STORY.scenes[i].up&&STORY.scenes[i].up(0,0)
 timer=setTimeout(()=>playLine(),STORY.scenes[i].lead??700)
}
// Keep the original voice and word timings. Only show the current short phrase.
function captionPages(words){
 let profile
 try{profile=JSON.parse(localStorage.getItem('fitra.profiles'))}catch{}
 if(profile?.data?.[profile.active]?.['fitra.ageBand']!=='4-6')return ()=>{}
 const pages=[]
 let page=0,count=0,shown=-1
 for(const word of words){
  pages.push(page);count++
  if(count===12||/[.!?؟…][»”"]?$/.test(word.textContent)||(count>=6&&/[,،؛:]$/.test(word.textContent))){page++;count=0}
 }
 const show=index=>{
  if(shown===pages[index])return
  shown=pages[index]
  words.forEach((word,i)=>{word.hidden=pages[i]!==shown})
 }
 show(0)
 return show
}
function words(t){return t.split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ')}
function lineId(){return `${sc+1}-${li+1}`}
let ws=[],hlTok=0,runId=0,muted=false
let museLines={}
function playLine(){
 if(paused){timer=setTimeout(playLine,120);return}
 const token=runId,s=STORY.scenes[sc],raw=s.lines[li],L=raw&&mode==='en'?{...raw,t:raw.en}:raw
 if(!L){return sceneEnd()}
 cur=L.w;lineStart=now();if(L.show!=null)shownAt[L.show]=now()
 cap.innerHTML='';bubs.innerHTML=''
 const C=STORY.chars[L.w]||{}
 let box
 if(L.w==='n'||L.cap){cap.innerHTML=(L.w!=='n'?`<span class="who">${C.name||''}</span>`:'')+words(L.t);box=cap}
 else{const b=document.createElement('div');b.className='bub'+(C.cloud?' cloud':'');b.innerHTML=(C.name?`<span class="who">${C.name}</span>`:'')+words(L.t);bubs.appendChild(b);box=b}
 box.dir=mode==='en'?'ltr':'rtl';box.lang=mode==='en'?'en':'ar';ws=[...box.querySelectorAll('.w')]
 const showPage=captionPages(ws)
 const lens=ws.map(w=>.28+w.textContent.replace(/[ً-ْٰـ]/g,'').length*.075)
 let est=lens.reduce((a,b)=>a+b,0)+.4
 let done=false
 const fin=()=>{if(done||token!==runId)return;done=true;hlTok++;ws.forEach(w=>w.classList.remove('on'));cur=null;timer=setTimeout(()=>{li++;playLine()},L.after!=null?L.after*1000:650)}
 const startHL=dur=>{const tok=++hlTok,tot=lens.reduce((a,b)=>a+b,0),cum=[];let a=0;lens.forEach(l=>{cum.push(a/tot);a+=l});let el=0,last=performance.now()
  const hl=()=>{if(tok!==hlTok)return;const n=performance.now();if(!paused)el+=(n-last)/1000;last=n;const e=el/dur;let k=0;for(let i=0;i<cum.length;i++)if(e>=cum[i])k=i;showPage(k);ws.forEach((w,i)=>w.classList.toggle('on',i===k&&e<1));requestAnimationFrame(hl)};hl()}
 const id=lineId(),M=MANI&&MANI[id]
 if(mode==='en'){
  const clip=museLines[id]
  let failed=false
  const captions=()=>{
   if(failed||done||token!==runId)return
   failed=true
   startHL(est)
   timer=setTimeout(fin,est*1000)
  }
  if(!clip||clip.text!==L.t||/[﴿﴾]/.test(L.t))return captions()
  const a=audio=new Audio('voice/'+STORY.id+'/en/'+clip.file)
  a.muted=muted
  a.onloadedmetadata=()=>{if(!failed&&token===runId)startHL(a.duration)}
  a.onended=fin
  a.onerror=captions
  a.play().catch(()=>{if(!paused&&token===runId)captions()})
  return
 }
 if(mode==='file'&&M){audio=new Audio(`voice/${STORY.id}/${M.file}`);audio.muted=muted;audio.onloadedmetadata=()=>startHL(audio.duration);audio.onended=fin;audio.onerror=()=>{startHL(est);timer=setTimeout(fin,est*1000)};audio.play().catch(()=>{startHL(est);timer=setTimeout(fin,est*1000)})}
 else{startHL(est);timer=setTimeout(fin,est*1000)}
}
function placeBubble(){
 const b=bubs.firstChild;if(!b)return
 const L=STORY.scenes[sc].lines[li];if(!L)return
 const tgt=document.getElementById(L.at||L.w);if(!tgt)return
 const host=$('#stage').getBoundingClientRect()
 const r=(tgt.querySelector('.head')||tgt).getBoundingClientRect()
 const x=r.left+r.width/2-host.left
 const y=Math.min(r.top,...actors.map(a=>a.querySelector('.head').getBoundingClientRect().top))-host.top-20
 const bw=b.offsetWidth,minX=bw/2+8,maxX=host.width-bw/2-8
 const cx=Math.min(maxX,Math.max(minX,x));b.style.setProperty('--tail',Math.max(-bw/2+24,Math.min(bw/2-24,x-cx))+'px')
 b.style.left=cx+'px';b.style.top=Math.max(b.offsetHeight+7,y)+'px'
}
function sceneEnd(){
 if(sc===STORY.scenes.length-1)return finale()
 loadScene(sc+1)
}
function finale(){
 cap.innerHTML='';bubs.innerHTML='';const Q=STORY.quiz
 panel.classList.remove('hidden')
 const opts=Q.a.map((a,i)=>[a,i]).sort((p,q)=>((p[1]*7+3)%5)-((q[1]*7+3)%5))
 panel.innerHTML=`<h2>سؤال صغير</h2><p style="font-size:19px">${Q.q}</p><div class="row">${opts.map(([a,i])=>`<button class="big ${i?'alt':''}" data-a="${a[1]?1:0}">${a[0]}</button>`).join('')}</div><p id="fb" style="min-height:28px;font-size:17px"></p>`
 panel.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{
  if(b.dataset.a==='0'){$('#fb').textContent=Q.wrong;return}
  panel.innerHTML=`<h2>برافو!</h2>${STORY.quote?`<div class="quote${STORY.quote.includes('﴿')?' quranText':''}">${STORY.quote}</div><p class="src">${STORY.src}</p>`:''}<p>${STORY.task||''}</p><div class="row"><button class="big" id="again">من الأول</button><a class="big alt" href="index.html">حكايات تانية</a></div>`
  $('#again').onclick=()=>start(mode)
 })
}
function start(m){
 if(touchBack&&!history.state?.hudPlaying)try{history.pushState({hudPlaying:true},'')}catch{}
 stopAll();mode=m;$('#cover').classList.add('hidden');panel.classList.add('hidden');paused=false;$('#pp').textContent='❚❚'
 clearTimeout(timer);hlTok++;if(audio){audio.pause();audio=null}
 cancelAnimationFrame(raf);loadScene(0);frame()
}
function stopAll(){
 artwork.reset()
 runId++;clearTimeout(timer);hlTok++
 if(audio){audio.onended=audio.onerror=audio.onloadedmetadata=null;audio.pause();audio=null}
 window.speechSynthesis?.cancel();cancelAnimationFrame(raf)
}
// MainActivity may open this page without the app wrapper.
window.hudhudGameBack=()=>{
 if($('#cover').classList.contains('hidden'))$('#close').click()
 else location.replace('index.html')
 return true
}
window.hudhudBack??=window.hudhudGameBack
const touchBack=!!(navigator.maxTouchPoints||navigator.userAgentData?.mobile||/Android|iPhone|iPad/.test(navigator.userAgent))
if(touchBack){
 const fromMenu=document.referrer.split(/[?#]/)[0]===new URL('index.html',location.href).href
 if(!fromMenu&&!history.state?.hudCover&&!history.state?.hudPlaying)try{history.pushState({hudCover:true},'')}catch{}
 window.addEventListener('popstate',()=>{
  if(!$('#cover').classList.contains('hidden'))location.replace('index.html')
  else $('#close').click()
 })
}
const Tales={async run(S){
 STORY=S
 let n=0
 for(const sc of S.scenes)for(const line of sc.lines)line.en=(S.en||(typeof taleEnglish!=='undefined'&&taleEnglish[S.id])||[])[n++]||line.t
 try{muted=sessionStorage.getItem('tales.muted')==='1'}catch{}
 const mute=document.createElement('button')
 $('#bar').insertBefore(mute,$('#prog'))
 function paint(){mute.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3z"/><path d="'+(muted?'M16 9l6 6m0-6-6 6':'M16 8q4 4 0 8M19 5q6 7 0 14')+'"/></svg>';mute.setAttribute('aria-label',muted?'تشغيل الصوت':'كتم الصوت')}
 paint()
 mute.onclick=()=>{
  muted=!muted;paint();try{sessionStorage.setItem('tales.muted',muted?'1':'0')}catch{}
  if(audio)audio.muted=muted
 }
 window.addEventListener('pagehide',()=>$('#close').click())
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!paused&&$('#cover').classList.contains('hidden')&&panel.classList.contains('hidden'))$('#pp').click()})
document.title=S.title+' — حكايات هُدهُد'
 try{const r=await fetch(`voice/${S.id}/manifest.json`,{cache:'no-store'});if(r.ok)MANI=await r.json()}catch(e){}
 const has=MANI&&Object.keys(MANI).length
 try{const r=await fetch('voice/'+S.id+'/en/manifest.json',{cache:'no-store'});museLines=r.ok?await r.json():{}}catch{museLines={}}
 $('#cover').innerHTML=`<h1>${S.title}</h1><h2>${S.sub}</h2><p>${S.len||'حوالي ٣ دقايق'} · من ٤ لـ١٢ سنة</p>
  <div class="row"><button class="big" id="playF">شاهد بالعربية</button><button class="big alt" id="playEN" lang="en">English</button></div>
  <p class="src">${has?'الصوت العربي من Google AI Studio':'العربية بالنص'} · ${Object.keys(museLines).length?'الراوي الإنجليزي بصوت موسى':'الإنجليزية بالنص'}${S.chars.adhan?.recording&&has?' · الأذان بصوت عاقب عزيز':''}</p><a class="back" href="index.html">← كل الحكايات</a>`
 $('#playF').onclick=()=>start(has?'file':'silent')
 $('#playEN').onclick=()=>start('en')
 $('#pp').onclick=()=>{if(!$('#cover').classList.contains('hidden')||!panel.classList.contains('hidden'))return;paused=!paused;if(paused){pauseAt=performance.now();audio?.pause()}else{t0+=(performance.now()-pauseAt)/1000;if(audio&&!audio.ended)audio.play().catch(()=>{})}$('#pp').textContent=paused?'▶':'❚❚'}
 $('#close').onclick=()=>{stopAll();cap.innerHTML='';bubs.innerHTML='';panel.classList.add('hidden');$('#cover').classList.remove('hidden')}
 cam.innerHTML=S.scenes[0].bg();S.scenes[0].up&&S.scenes[0].up(0,0)
 window.__tales={S,jump(i){stopAll();$('#cover').classList.add('hidden');panel.classList.add('hidden');mode='silent';loadScene(i);frame()},get s(){return{sc,li,cur}}}
}}
;(()=>{
 if(!window.CloseWatcher||!(navigator.maxTouchPoints||navigator.userAgentData?.mobile||navigator.standalone||matchMedia('(display-mode: standalone)').matches))return
 let watcher
 const reset=()=>{watcher?.destroy();watcher=null}
 function watch(){
  if(document.hidden||watcher)return
  try{
   watcher=new CloseWatcher()
   watcher.onclose=()=>{
    watcher=null
    const cover=document.getElementById('cover')
    if(cover?.classList.contains('hidden')){
     document.getElementById('close').click()
     setTimeout(watch,0)
    }else location.replace(cover?'index.html':'../../index.html')
   }
  }catch{}
 }
 window.addEventListener('pageshow',watch)
 window.addEventListener('pagehide',reset)
 document.addEventListener('visibilitychange',()=>document.hidden?reset():watch())
 watch()
})()
