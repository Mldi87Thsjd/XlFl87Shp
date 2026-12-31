/* Original dress-watch design with date and moon phase; scroll pulls it apart */
window.watch3d=(host,sec,onStep)=>{
const T=THREE;let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;host.append(R.domElement);
const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,100),env=new T.Scene();env.background=new T.Color(0x0a0c10);
[[0,8,3,10,3,4],[-8,1,4,2,9,2.5],[8,-2,2,2,9,1.8],[0,-6,-6,12,2,1.5],[3,3,9,3,3,.8]].forEach(([x,y,z,w,h,i])=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i*.97),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)});
S.environment=new T.PMREMGenerator(R).fromScene(env,.03).texture;
const mat=(color,roughness=.2,metalness=1,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,side:2,...o});
const gold=mat(0xd9b77a,.18),steel=mat(0xb9bec6,.35),brass=mat(0xc9a45f,.3),blue=mat(0x1f3f8f,.25),red=mat(0xb5483c,.3,.6),ruby=mat(0x9c1230,.1,.3),leather=mat(0x14100d,.7,.1,{transparent:true});
const root=new T.Group();S.add(root);
const add=(p,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);return o};
const layers=[];const layer=(k,z)=>{const g=new T.Group();root.add(g);layers.push([g,k,z]);return g};
const ring=(p,r,t,m,z=0)=>add(p,new T.TorusGeometry(r,t,24,120),m,0,0,z);
const disc=(p,r,d,m,z=0)=>{const o=add(p,new T.CylinderGeometry(r,r,d,96),m,0,0,z);o.rotation.x=Math.PI/2;return o};
const tex=(draw)=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';draw(x);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
/* case and crown */
const body=layer(0,0);add(body,new T.CylinderGeometry(2,2,.55,120,1,true),gold).rotation.x=Math.PI/2;ring(body,1.99,.06,gold,.27);ring(body,1.99,.06,gold,-.27);
add(body,new T.CylinderGeometry(.24,.24,.36,20),gold,2.2,0,0).rotation.z=Math.PI/2;
[1,-1].forEach(v=>[1,-1].forEach(q=>add(body,new T.BoxGeometry(.3,.95,.3),gold,q*1.02,v*1.95,-.08).rotation.x=-v*.2));
const strap=layer(0,0);[1,-1].forEach(v=>{for(let i=0;i<6;i++)add(strap,new T.BoxGeometry(1.72-i*.04,.43,.18),leather,0,v*(2.15+i*.43),-.2-i*i*.07).rotation.x=-v*i*.13});
const bez=layer(3,.34);ring(bez,1.91,.1,gold);for(let i=0;i<120;i++){const a=i/120*Math.PI*2;add(bez,new T.SphereGeometry(.024,8,8),gold,Math.cos(a)*1.79,Math.sin(a)*1.79,.04)}
disc(layer(4,.62),1.82,.02,new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.08,roughness:0,metalness:1,depthWrite:false}));
/* dial with today's date and moon phase */
let day;const paint=x=>{day=new Date().getDate();const g=x.createConicGradient?x.createConicGradient(0,512,512):null;if(g)for(let i=0;i<=8;i++)g.addColorStop(i/8,i%2?'#1e3b32':'#0a1a15');x.fillStyle=g||'#122620';x.fillRect(0,0,1024,1024);
x.strokeStyle='#0004';for(let r=16;r<470;r+=8){x.beginPath();x.arc(512,512,r,0,7);x.stroke()}
x.fillStyle=x.strokeStyle='#e8d3a6';for(let i=0;i<60;i++){x.save();x.translate(512,512);x.rotate(i*Math.PI/30);x.fillRect(-2,-500,i%5?3:6,i%5?14:24);x.restore()}
x.font='44px Display';x.fillText('VALORE',512,290);x.font='26px Body';x.fillText('AUTOMATIC  CHRONOMETER',512,340);
const now=new Date();[[592,74,day],[674,100,now.toLocaleDateString('en-GB',{month:'short'}).slice(0,3).toUpperCase()],[782,116,now.getFullYear()]].forEach(([X,W,v])=>{x.beginPath();x.roundRect?x.roundRect(X,478,W,68,18):x.rect(X,478,W,68);x.fillStyle='#f4f1ea';x.fill();x.lineWidth=4;x.strokeStyle='#e8d3a6';x.stroke();x.fillStyle='#0a1a15';x.font='38px Display';x.fillText(v,X+W/2,514)});x.fillStyle=x.strokeStyle='#e8d3a6';
x.fillStyle=x.strokeStyle='#e8d3a6';
x.lineWidth=3;x.beginPath();x.arc(512,720,100,0,7);x.stroke();x.fillStyle='#030a10';x.beginPath();x.arc(512,720,80,Math.PI,0);x.fill();
x.fillStyle='#e8c98a';const ph=((Date.now()/864e5-10962.76)%29.53)/29.53;x.beginPath();x.arc(450+124*ph,690,24,0,7);x.fill()};
const face=tex(paint);const dial=layer(1,.2);add(dial,new T.CircleGeometry(1.82,120),mat(0xffffff,.42,.45,{map:face}));
for(let i=0;i<12;i++){if(i==3)continue;const a=i*Math.PI/6;(i?[0]:[-.07,.07]).forEach(d=>add(dial,new T.BoxGeometry(.075,i%3?.22:.34,.07),gold,Math.sin(a)*1.5+d,Math.cos(a)*1.5,.04).rotation.z=-a)}
const hands=layer(2,.36),hand=(w,l,z,m)=>{const p=new T.Group();hands.add(p);const s=new T.Shape();s.moveTo(-w/3,-.28);s.lineTo(-w,.1);s.lineTo(0,l);s.lineTo(w,.1);s.lineTo(w/3,-.28);add(p,new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),m,0,0,z);return p};
const hh=hand(.09,1.05,0,gold),mm=hand(.065,1.55,.04,gold),ss=hand(.02,1.7,.08,red);disc(hands,.09,.16,gold,.05);
/* date ring */
add(layer(0,.06),new T.RingGeometry(1.3,1.72,96),mat(0xffffff,.5,.2,{transparent:true,map:tex(x=>{x.fillStyle='#d9d6ce';x.fillRect(0,0,1024,1024);x.fillStyle='#141a28';x.font='46px Display';for(let i=1;i<32;i++){x.save();x.translate(512,512);x.rotate(i/31*Math.PI*2);x.fillText(i,0,-450);x.restore()}})}));
/* movement */
const gears=[],gear=(p,r,n,x,y,z,m,speed)=>{const s=new T.Shape();for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,q=i%4<2?r:r*.9;s[i?'lineTo':'moveTo'](q*Math.cos(a),q*Math.sin(a))}const hole=new T.Path();hole.absarc(0,0,r*.6,0,7);s.holes.push(hole);const g=new T.Group();g.position.set(x,y,z);p.add(g);add(g,new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false}),m);for(let i=0;i<3;i++)add(g,new T.BoxGeometry(r*1.3,r*.09,.05),m,0,0,.03).rotation.z=i*Math.PI/3;add(g,new T.SphereGeometry(.07,16,16),ruby,0,0,.08);gears.push([g,speed])};
const train=layer(-1,-.08);gear(train,.72,48,-.6,.55,0,brass,.3);gear(train,.5,32,.48,.75,.04,steel,-.45);gear(train,.6,40,.75,-.3,0,brass,.36);gear(train,.34,20,-.95,-.4,.04,steel,-.8);
const plate=layer(-2,-.18);disc(plate,1.8,.05,mat(0x8f949c,.55));for(let i=0;i<14;i++){const a=i*2.4;add(plate,new T.SphereGeometry(.06,12,12),ruby,Math.cos(a)*(.4+i*.09),Math.sin(a)*(.4+i*.09),.05)}
const bal=new T.Group();bal.position.set(-.1,-.85,.14);plate.add(bal);ring(bal,.55,.04,gold);for(let i=0;i<3;i++)add(bal,new T.BoxGeometry(1.08,.04,.03),gold).rotation.z=i*Math.PI/3;for(let r=.08;r<.36;r+=.05)ring(bal,r,.007,blue,.05);
const rot=layer(-3,-.28),half=new T.Shape();half.absarc(0,0,1.7,Math.PI,Math.PI*2);half.absarc(0,0,.55,Math.PI*2,Math.PI,true);add(rot,new T.ExtrudeGeometry(half,{depth:.07,bevelEnabled:true,bevelSize:.03,bevelThickness:.02,curveSegments:64}),gold);disc(rot,.2,.14,steel);
const back=layer(-4,-.38);ring(back,1.75,.17,gold);disc(back,1.6,.02,new T.MeshStandardMaterial({color:0x9fb4d0,transparent:true,opacity:.12,roughness:0,metalness:1,depthWrite:false}));
let mx=0,my=0,p=0,step=-1,on=true;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
const size=()=>{const w=host.clientWidth,h=host.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(size).observe(host);size();
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(sec);
document.fonts.load('40px Display').then(()=>{paint(face.image.getContext('2d'));face.needsUpdate=true});
(function loop(t=0){requestAnimationFrame(loop);if(!on)return;
const box=sec.getBoundingClientRect(),goal=Math.min(1,Math.max(0,-box.top/(box.height-innerHeight)));p+=(goal-p)*.07;
const q=Math.max(0,(p-.1)/.86),tall=cam.aspect<.9,sm=v=>{v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)},k=sm(p/.3);
layers.forEach(([g,n,z])=>{const s=n>=2?1:n>=-2?2:3;g.position.z=z+n*1.15*sm((q*3-s+1)*1.5)});leather.opacity=Math.max(0,1-p*6);strap.visible=leather.opacity>0;
root.rotation.y=(tall?0:-1.15*k)-.4*(1-k)+mx*.3;root.rotation.x=(tall?-1.1*k:0)-.2+my*.22;root.rotation.z=.16*(1-k);
cam.position.z=(tall?(host.clientWidth>600?21:17):13)+sm(q*1.2)*(tall?10:10)*(tall?1:Math.max(1,1.55/cam.aspect));
const d=new Date(),s=d.getSeconds()+d.getMilliseconds()/1000,m=d.getMinutes()+s/60;
ss.rotation.z=-s*Math.PI/30;mm.rotation.z=-m*Math.PI/30;hh.rotation.z=-(d.getHours()%12+m/60)*Math.PI/6;
gears.forEach(([g,v])=>g.rotation.z=t/1000*v);bal.rotation.z=Math.sin(t/70)*1.4;rot.rotation.z=Math.sin(t/1700)*1.6+p*5;
if(d.getDate()!=day){paint(face.image.getContext('2d'));face.needsUpdate=true}
const now=p<.1?-1:Math.min(2,Math.floor(q*3));if(now!=step)onStep(step=now);R.render(S,cam)})();
};
