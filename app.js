(()=>{
const C=window.CONTENT,$=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)],P={};
const t=o=>o==null?'':typeof o=='string'?o:o.en||'';
window.PRODUCT=d=>{P[document.currentScript.src.match(/products\/([^/]+\/[^/]+)\/info\.js/)[1]]=d};
const load=C.brands.flatMap(b=>b.items.map(s=>new Promise(done=>{const e=document.createElement('script');e.src=`products/${b.id}/${s}/info.js`;e.onload=e.onerror=done;document.head.append(e)})));
const line=`<svg class="line" viewBox="0 0 200 300" aria-hidden="true"><path d="M72 92L78 6h44l6 86M72 208l6 86h44l6-86"/><circle cx="100" cy="150" r="66"/><circle cx="100" cy="150" r="57"/><path d="M100 150L74 135M100 150l34-20M167 142h7v16h-7"/></svg>`;
const prod=(b,i)=>P[`${b.id}/${b.items[i]}`]||{name:b.items[i],image:'photo.jpg',specs:{}};
const pic=(b,i)=>`<span class="pic">${line}<img src="products/${b.id}/${b.items[i]}/${prod(b,i).image}" alt="${t(prod(b,i).name)}" onload="this.parentNode.classList.add('has')" onerror="this.remove()"></span>`;
const V=C.visit,So=C.social,F=C.philosophy,K=C.contact;let house='all',query='';
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const head=(e,t,s)=>`<div class="head"><span class="eyebrow-tag">${e}</span><h2>${t}</h2><p>${s}</p></div>`;
/* dark map; a tap opens the device's navigation apps */
function mapBox(m){
const q=encodeURIComponent(m),xy=/^\s*-?[\d.]+\s*,\s*-?[\d.]+\s*$/.test(m),android=/Android/i.test(navigator.userAgent);
const apps=[['Google Maps',`https://www.google.com/maps/dir/?api=1&destination=${q}`],['Apple Maps',`https://maps.apple.com/?daddr=${q}`],['Waze',`https://waze.com/ul?${xy?'ll':'q'}=${q}&navigate=yes`]];
return `<div class="map"><iframe title="Map" loading="lazy" tabindex="-1" src="https://maps.google.com/maps?q=${q}&z=15&output=embed"></iframe>${android?`<a class="go" href="geo:0,0?q=${q}"><span>Get directions</span></a>`:`<button class="go" aria-expanded="false"><span>Get directions</span></button><div class="apps">${apps.map(([n,u])=>`<a target="_blank" rel="noopener" href="${u}">${n}</a>`).join('')}</div>`}</div>`;
}
addEventListener('click',e=>{const b=e.target.closest('button.go'),m=document.querySelector('.map');if(!m)return;const open=!!b&&!m.classList.contains('choose');m.classList.toggle('choose',open);m.querySelector('.go').setAttribute('aria-expanded',open)});
/* light that follows the mouse over the cards */
addEventListener('pointermove',e=>{const b=e.target.closest('#house .box,#philosophy .box,.seal');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')});
function render(){
$('#app').innerHTML=`<aside class="rail"><a class="mark" href="#top" aria-label="${C.name}"><img class="em" src="images/emblem.svg" alt=""><img class="lg" src="images/logo-light.svg" alt="${C.name}"></a><nav><a href="#collection">Collection</a><a href="#house">About</a><a href="#philosophy">Philosophy</a><a href="#visit">Visit</a><a href="#contact">Contact</a></nav><i></i></aside>
<main id="top"><a class="wordmark" href="#top">${C.name}</a><section id="anatomy"><div class="pin"><div id="stage" aria-hidden="true"></div>
<div class="story" aria-live="polite"><article class="on"><h1>${C.hero.title}</h1><p>${C.hero.text}</p><a href="#collection">Go straight to the collection</a></article>${C.stages.map(([h,p])=>`<article><h2>${h}</h2><p>${p}</p></article>`).join('')}<div class="steps">${C.stages.map(()=>'<i></i>').join('')}</div></div></div></section>
<section class="sec" id="collection">${head('The archive','Collection','Search by model, house, reference or metal, then open a watch to read its particulars.')}

<div class="shop"><div class="side"><label class="find"><input id="q" type="search" placeholder="Search" aria-label="Search by model, house, reference or metal"><span id="count" aria-live="polite"></span></label><div class="index"><button data-b="all">All houses</button>${C.brands.map(x=>`<button data-b="${x.id}">${x.name}</button>`).join('')}</div></div><div><p id="about"></p><div id="grid"></div></div></div></section>
<section class="sec" id="house">${head('The maison',C.about.title,C.about.text)}<div class="two">${C.about.more.map(x=>`<p>${x}</p>`).join('')}</div><div class="boxes">${C.about.points.map(([h,p])=>`<div class="box"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div><div class="boxes facts">${C.about.facts.map(([n,l])=>`<p class="box"><strong>${n}</strong>${l}</p>`).join('')}</div></section>
<section class="sec" id="philosophy">${head(F.eyebrow,F.title,F.paragraphs[0])}<div class="split"><div><p>${F.paragraphs.slice(1).join(' ')}</p><div class="boxes pair">${F.pillars.map(p=>`<div class="box"><h3>${p.title}</h3><p>${p.desc}</p></div>`).join('')}</div></div><div class="seal"><span class="eyebrow-tag">${F.seal[0]}</span><div class="ring"><strong>${F.seal[1]}</strong><span>${F.seal[2]}</span></div><blockquote>${F.quote}</blockquote><small>${F.meta}</small></div></div></section>
<section class="sec" id="visit">${head('The salon',V.title,V.hours)}<div class="split visit"><div class="box"><h3>Address</h3><p>${V.address}</p><h3>Contact</h3><p><a href="tel:${V.phone.replace(/ /g,'')}">${V.phone}</a><br><a href="mailto:${V.email}">${V.email}</a></p></div>${V.map?mapBox(V.map):''}</div></section>
<section class="sec" id="contact">${head(K.eyebrow,K.title,K.subtitle)}<div class="boxes">${K.channels.map(c=>`<a href="${c.url}" target="_blank" rel="noopener" class="box contact-card"><span class="eyebrow-tag">${c.label}</span><h3>${c.name}</h3><p>${c.desc}</p><b>${c.handle} &rarr;</b></a>`).join('')}</div></section></main>
<footer><p class="logo">${C.name}</p><p>${C.footer.tagline}</p><p>${C.footer.note}<br>${C.footer.copyright}</p></footer>`;
}
function show(){
const list=C.brands.flatMap(b=>b.items.map((_,i)=>({b,i,p:prod(b,i)}))).filter(({b,p})=>(house=='all'||b.id==house)&&norm([b.name,t(p.name),p.specs.reference||'',t(p.specs.material)].join(' ')).includes(query));
const h=C.brands.find(x=>x.id==house);
$('#about').textContent=h?h.about:'';
$('#count').textContent=list.length;
$$('[data-b]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b==house));
$('#grid').innerHTML=list.map(({b,i,p})=>`<article class="watch-card" tabindex="0" role="button" data-h="${b.id}" data-i="${i}"><div class="watch-media"><span class="cert-badge">${t(p.specs.boxPapers)||'Documented'}</span><div class="watch-disc"><span class="d-brand">${b.name}</span><span class="d-ref">Ref. ${p.specs.reference||'on request'}</span></div>${img(b,i,p)}</div><div class="watch-info"><span class="w-brand">${b.name}</span><h3 class="w-name">${t(p.name)}</h3><div class="w-meta">${[p.specs.year,p.specs.material,p.specs.caseSize].map(t).filter(Boolean).join(' • ')}</div><div class="w-foot"><span class="w-price">${p.price||'Price on Request'}</span><span class="w-link">Inspect &rarr;</span></div></div></article>`).join('')||'<p class="none">Nothing matches. Try another model or reference.</p>';
}
const img=(b,i,p)=>`<img class="shot" src="products/${b.id}/${b.items[i]}/${p.image}" alt="${t(p.name)}" onerror="this.remove()">`;
function open(b,i){
const p=prod(b,i),ref=p.specs.reference||'on request';
$('#modalContent').innerHTML=`<div class="modal-grid"><div class="modal-media"><div class="watch-disc"><span class="d-brand">${b.name}</span><span class="d-ref">${t(p.name)}</span><span class="d-ref">Ref. ${ref}</span></div>${img(b,i,p)}</div><div><div class="modal-brand">${b.name} • ${b.origin}</div><h2 class="modal-title">${t(p.name)}</h2><div class="modal-price">${p.price||'Price on Request'}</div><p class="modal-desc">${t(p.story)}</p><table class="spec-table">${Object.entries(C.labels).filter(([k])=>t(p.specs[k])).map(([k,l])=>`<tr><td>${l}</td><td>${t(p.specs[k])}</td></tr>`).join('')}</table><div class="modal-actions"><a class="btn-forest" target="_blank" rel="noopener" href="${So.whatsapp}?text=${encodeURIComponent('I would like to inquire about the '+b.name+' '+t(p.name)+' (Ref. '+ref+').')}">Inquire on WhatsApp</a><a class="btn-ink-outline" target="_blank" rel="noopener" href="${So.telegram}">Message on Telegram</a></div></div></div>`;
modal(true);fit();
}
function fit(){const s=$('.modal-sheet');s.style.zoom=1;const k=Math.min(1,(innerHeight-24)/s.offsetHeight);s.style.zoom=k}
addEventListener('resize',()=>{if($('#watchModal').classList.contains('open'))fit()});
function modal(v){const m=$('#watchModal');m.classList.toggle('open',v);m.setAttribute('aria-hidden',!v);document.body.style.overflow=v?'hidden':''}
addEventListener('keydown',e=>{if(e.key=='Escape')modal(false);const x=e.target.closest&&e.target.closest('.watch-card');if(x&&(e.key=='Enter'||e.key==' ')){e.preventDefault();x.click()}});
addEventListener('click',e=>{const q=s=>e.target.closest(s);let x;
if(x=q('[data-b]')){house=x.dataset.b;show()}
else if(x=q('[data-i]'))open(C.brands.find(y=>y.id==x.dataset.h),+x.dataset.i);
else if(q('#modalClose')||e.target.id=='watchModal')modal(false)});
addEventListener('input',e=>{if(e.target.id=='q'){query=norm(e.target.value.trim());show()}});
addEventListener('pointermove',e=>{const c=e.target.closest('.item');$$('.item.tilt').forEach(o=>o!=c&&o.classList.remove('tilt'));if(!c||e.pointerType!='mouse')return;const r=c.getBoundingClientRect();c.classList.add('tilt');c.style.setProperty('--x',(e.clientX-r.left)/r.width);c.style.setProperty('--y',(e.clientY-r.top)/r.height)});
addEventListener('scroll',()=>document.documentElement.style.setProperty('--read',scrollY/(document.body.scrollHeight-innerHeight)),{passive:true});
Promise.all(load).then(()=>{render();show();watch3d($('#stage'),$('#anatomy'),n=>{
$$('.story article').forEach((x,i)=>x.classList.toggle('on',i==n+1));$$('.steps i').forEach((x,i)=>x.classList.toggle('on',i<=n))})});
})();
/* highlight the current section in the side navigation */
function spy(){
let id='';document.querySelectorAll('.sec').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.45)id=s.id});
const f=document.querySelector('footer');if(f&&innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';
document.querySelectorAll('.rail nav a').forEach(x=>{const on=x.getAttribute('href')=='#'+id;x.classList.toggle('on',on);on?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')});
/* a jewelled frame glides to the current section */
const r=document.querySelector('.rail');if(!r)return;
let m=r.querySelector('.ind');if(!m){m=document.createElement('b');m.className='ind';r.append(m)}
const on=r.querySelector('a.on');m.classList.toggle('show',!!on);
if(on){const p=r.getBoundingClientRect(),q=on.getBoundingClientRect(),d=innerWidth>850,w=d?40:q.width+24,h=d?q.height+34:34;
Object.assign(m.style,{width:w+'px',height:h+'px',transform:`translate(${q.left+q.width/2-p.left-w/2}px,${q.top+q.height/2-p.top-h/2}px)`})}
}
addEventListener('scroll',spy,{passive:true});
addEventListener('resize',spy);
