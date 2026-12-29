import * as THREE from 'three';
import {Sky} from 'three/addons/objects/Sky.js';
import {T,R,L} from './data.js';
const $=s=>document.querySelector(s),V=THREE.Vector3,rnd=(a,b)=>a+Math.random()*(b-a);
// 1 world unit = 10 m
const pos=(lat,lon)=>new V((lon-74.75)*9230,0,-(lat-34.08)*11100);
const towns=T.map(t=>pos(t[2],t[3]));
const ren=new THREE.WebGLRenderer({antialias:true});
ren.setSize(innerWidth,innerHeight);ren.setPixelRatio(Math.min(devicePixelRatio,1.5));
ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=.6;
document.body.prepend(ren.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.3,20000);
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren.setSize(innerWidth,innerHeight)};
scene.fog=new THREE.Fog(0xb9c6cc,300,2500);
const sunDir=new V(.5,.55,.4).normalize(),sky=new Sky();sky.scale.setScalar(15000);
sky.material.uniforms.sunPosition.value.copy(sunDir);sky.material.uniforms.turbidity.value=4;scene.add(sky);
scene.add(new THREE.HemisphereLight(0xcfe6ff,0x6b5a35,1.4));
const sun=new THREE.DirectionalLight(0xffe2b0,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-80,right:80,top:80,bottom:-80,far:400});sun.shadow.bias=-.0005;scene.add(sun,sun.target);

function tex(base,dots,rep,extra){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<5000;i++){g.fillStyle=dots[i%dots.length];g.fillRect(rnd(0,256),rnd(0,256),2,2)}extra?.(g);
const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep);t.anisotropy=8;return t}
const mat=o=>new THREE.MeshStandardMaterial({roughness:.85,...(typeof o=='object'?o:{color:o})});
function mesh(geo,m,x=0,y=0,z=0,p=scene){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);

const ground=mesh(new THREE.PlaneGeometry(30000,30000),mat({map:tex('#667a35',['#7d8f3c','#53682b','#a08a3e'],[1500,1500])}));
ground.rotation.x=-Math.PI/2;ground.position.y=-.05;ground.castShadow=false;
const asphalt=mat({map:tex('#3b3b3d',['#4a4a4c','#2e2e30'],[1,1])});
function road(a,b,w=8){const d=b.clone().sub(a),len=d.length();if(len<.1)return;
const o=box(w,.1,len+w/2,asphalt,(a.x+b.x)/2,0,(a.z+b.z)/2);o.rotation.y=Math.atan2(d.x,d.z);o.castShadow=false}
R.forEach(([i,j])=>road(towns[i],towns[j]));

const walls=['#b5764a','#d8c49a','#8d4f38'].map(c=>mat({map:tex(c,['#0002','#fff1'],[1,1],g=>{for(let x=20;x<240;x+=60)for(let y=30;y<230;y+=80){g.fillStyle='#3b2416';g.fillRect(x,y,34,48);g.fillStyle='#d9b56a';g.fillRect(x+4,y+4,26,40);g.fillStyle='#3b2416';g.fillRect(x+15,y,4,48);g.fillRect(x,y+22,34,4)}})}));
const tin=[0x8c2f25,0x4d6b57,0x8b939a].map(c=>mat({color:c,metalness:.6,roughness:.4}));
const trunk=mat(0x5b4330),leaves=[0xc4561b,0xd98a1c,0x8f3318].map(c=>mat(c));
const solids=[];
towns.forEach((c,i)=>{
 for(let n=0;n<45;n++){const x=c.x+rnd(-90,90),z=c.z+rnd(-90,90),p=new V(x,0,z);
  // keep buildings off the fallback roads
  if(p.distanceTo(c)<18||R.some(([a,b])=>new THREE.Line3(towns[a],towns[b]).closestPointToPoint(p,true,new V).distanceTo(p)<11))continue;
  const w=rnd(5,8),h=rnd(4,8),g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  box(w,h,w,walls[n%3],0,h/2,0,g);const roof=mesh(new THREE.ConeGeometry(w*.82,3,4),tin[n%3],0,h+1.5,0,g);roof.rotation.y=Math.PI/4;
  solids.push({g,x,z,r:w*.6})}
 for(let n=0;n<35;n++){const x=c.x+rnd(-120,120),z=c.z+rnd(-120,120);if(Math.hypot(x-c.x,z-c.z)<20)continue;
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);mesh(new THREE.CylinderGeometry(.4,.7,4),trunk,0,2,0,g);
  mesh(new THREE.IcosahedronGeometry(rnd(2.5,4),1),leaves[n%3],0,6,0,g);solids.push({g,x,z,r:1})}
});
// Lal Chowk clock tower
const lc=towns[0].clone().add(new V(14,0,8)),brick=mat(0xa9563b);
box(4,18,4,brick,lc.x,9,lc.z);box(5,4,5,mat(0xe9dcc0),lc.x,19,lc.z);mesh(new THREE.ConeGeometry(4,5,4),tin[1],lc.x,23.5,lc.z).rotation.y=Math.PI/4;
for(const s of[-1,1])mesh(new THREE.CircleGeometry(1.5,24),mat(0xffffff),lc.x,19,lc.z+s*2.51).rotation.y=s<0?Math.PI:0;
solids.push({x:lc.x,z:lc.z,r:3});
// snow mountains ringing the valley
const rock=mat({color:0x56636b,flatShading:true}),snow=mat({color:0xf2f6fa,flatShading:true});
for(let i=0;i<70;i++){const a=i/70*Math.PI*2,x=Math.cos(a)*7800,z=Math.sin(a)*7800,h=rnd(700,1400);
 mesh(new THREE.ConeGeometry(h,h,7),rock,x,h/2,z).castShadow=false;mesh(new THREE.ConeGeometry(h*.35,h*.35,7),snow,x,h*.83,z).castShadow=false}

function car(color,p){const g=new THREE.Group();g.position.copy(p);scene.add(g);const paint=mat({color,metalness:.7,roughness:.25}),black=mat(0x151515);
box(2.4,.8,4.4,paint,0,1,0,g);box(2.2,.8,2.2,mat({color:0x223a44,metalness:.9,roughness:.1}),0,1.8,-.3,g);box(2.3,.15,2,paint,0,2.25,-.3,g);
for(const x of[-1.2,1.2])for(const z of[-1.5,1.5])mesh(new THREE.CylinderGeometry(.6,.6,.4,16),black,x,.6,z,g).rotation.z=Math.PI/2;
return g}
const cars=towns.map((c,i)=>car([0xc92f24,0xe8a018,0x1f6f8b][i%3],c.clone().add(new V(5,0,5))));
const hero=new THREE.Group();scene.add(hero);hero.position.copy(towns[0]);
mesh(new THREE.CylinderGeometry(.4,.8,2,12),mat(0x7a2340),0,1,0,hero);mesh(new THREE.SphereGeometry(.45),mat(0xe0ac84),0,2.4,0,hero);
mesh(new THREE.SphereGeometry(.5,16,8,0,7,0,1.6),mat(0xfff6df),0,2.45,0,hero);
const beacon=mesh(new THREE.CylinderGeometry(3,3,80,20,1,true),new THREE.MeshBasicMaterial({color:0xffd25a,transparent:true,opacity:.35,side:2}),0,40,0);beacon.castShadow=false;
const jeep=car(0x222222,towns[0]);jeep.visible=false;

let lang='ks',m=1,playing=false,drive=null,left=0,chasing=false,msg='';
const key={},t=()=>L[lang],name=i=>T[i][lang=='en'?0:1];
function setLang(l){lang=l;document.documentElement.lang=l;document.documentElement.dir=l=='en'?'ltr':'rtl';$('#story').textContent=t().story;$('#go').textContent=t().go;
document.querySelectorAll('[data-l]').forEach(b=>b.ariaPressed=b.dataset.l==l)}
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>setLang(b.dataset.l));setLang('ks');
$('#go').onclick=()=>{$('#menu').hidden=true;playing=true;mission()};
// missions 5 and 10 are chases, even ones are timed
function mission(){const i=m%10;chasing=m==5||m==10;jeep.visible=chasing;left=0;
 if(chasing)jeep.position.copy(towns[m-1]).lerp(towns[i],.05);
 else if(m%2==0)left=towns[i].distanceTo(hero.position)/25+40;
 osm(towns[i])}
// Real OpenStreetMap roads around each town, fetched when needed
const seen=new Set();
async function osm(c){const k=c.x+','+c.z;if(seen.has(k))return;seen.add(k);
 const lat=34.08-c.z/11100,lon=74.75+c.x/9230;
 try{const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:new URLSearchParams({data:`[out:json];way(around:1200,${lat},${lon})[highway~"^(trunk|primary|secondary|tertiary|residential)$"];out geom;`})});
  if(!r.ok)throw 0;const j=await r.json();
  for(const w of j.elements){const p=w.geometry.map(q=>pos(q.lat,q.lon));for(let i=1;i<p.length;i++){road(p[i-1],p[i],1.6);
   const line=new THREE.Line3(p[i-1],p[i]);
   for(const s of solids)if(s.g&&line.closestPointToPoint(new V(s.x,0,s.z),true,new V).distanceTo(new V(s.x,0,s.z))<s.r+1){scene.remove(s.g);s.r=0}}}
 }catch{seen.delete(k)}}
osm(towns[0]);
function toggle(){if(drive){hero.position.copy(drive.position).x+=3;hero.visible=true;drive=null}
 else{drive=cars.find(c=>c.position.distanceTo(hero.position)<6)||null;if(drive)hero.visible=false}}
onkeydown=e=>{const k=e.key.toLowerCase().replace('arrowup','w').replace('arrowdown','s').replace('arrowleft','a').replace('arrowright','d');key[k]=1;if(k=='e'&&!e.repeat)toggle()};
onkeyup=e=>{key[e.key.toLowerCase().replace('arrowup','w').replace('arrowdown','s').replace('arrowleft','a').replace('arrowright','d')]=0};
document.querySelectorAll('[data-k]').forEach(b=>{const k=b.dataset.k;b.onpointerdown=()=>{key[k]=1;if(k=='e')toggle()};b.onpointerup=b.onpointerleave=b.onpointercancel=()=>key[k]=0});

let speed=0,heading=0;const clock=new THREE.Clock();
ren.setAnimationLoop(()=>{const dt=Math.min(clock.getDelta(),.05),o=drive||hero,f=(key.w?1:0)-(key.s?1:0),turn=(key.a?1:0)-(key.d?1:0);
 if(playing){
  heading=o.rotation.y+turn*dt*(drive?Math.sign(speed)*Math.min(Math.abs(speed)/15,1)*1.8:3);o.rotation.y=heading;
  speed=drive?THREE.MathUtils.damp(speed,f*(f>0?70:20),f?.8:2,dt):f*9;
  const old=o.position.clone();o.position.x+=Math.sin(heading)*speed*dt;o.position.z+=Math.cos(heading)*speed*dt;
  if(solids.some(s=>s.r&&Math.hypot(s.x-o.position.x,s.z-o.position.z)<s.r+(drive?1.2:.4))){o.position.copy(old);speed=0}
  if(drive)hero.position.copy(o.position);
  if(m<=10){const goal=towns[m%10];
   if(chasing){const d=goal.clone().sub(jeep.position);if(d.length()>5){d.normalize();jeep.position.addScaledVector(d,dt*42);jeep.rotation.y=Math.atan2(d.x,d.z)}}
   const target=chasing?jeep.position:goal;beacon.position.set(target.x,40,target.z);
   if(Math.hypot(target.x-o.position.x,target.z-o.position.z)<8){m++;if(m<=10)mission();else{msg='win';beacon.visible=jeep.visible=false}}
   else if(left){left-=dt;if(left<=0){msg='late';mission();setTimeout(()=>msg='',3000)}}
   const dx=target.x-o.position.x,dz=target.z-o.position.z,rel=Math.atan2(dx,dz)-heading;
   const arrow=['↑','↖','←','↙','↓','↘','→','↗'][((Math.round(rel/(Math.PI/4))%8)+8)%8];
   $('#hud').textContent=[`${t().page}: ${m-1}/10`,m>10?t().win:chasing?t().chase:`${t().goal}: ${name(m%10)}`,m>10?'':`${arrow} ${(Math.hypot(dx,dz)/100).toFixed(1)} km`,left>0?`${t().time}: ${left|0}`:'',msg=='late'?t().late:''].filter(Boolean).join(' | ')}
 }
 const h=o.rotation.y;cam.position.lerp(new V(o.position.x-Math.sin(h)*16,8,o.position.z-Math.cos(h)*16),playing?1-Math.exp(-6*dt):1);
 cam.lookAt(o.position.x,3,o.position.z);sun.target.position.copy(o.position);sun.position.copy(o.position).addScaledVector(sunDir,150);
 $('#info').textContent=`WASD / arrows, E = car · © OpenStreetMap contributors`;
 ren.render(scene,cam)});
