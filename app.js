(()=>{
const C=window.CONTENT,$=(s,r=document)=>r.querySelector(s),$$=s=>[...document.querySelectorAll(s)],P={};
const t=o=>o==null?'':typeof o=='string'?o:o.en||'';
window.PRODUCT=d=>{P[document.currentScript.src.match(/products\/([^/]+\/[^/]+)\/info\.js/)[1]]=d};
const load=C.brands.flatMap(b=>b.items.map(s=>new Promise(done=>{const e=document.createElement('script');e.src=`products/${b.id}/${s}/info.js`;e.onload=e.onerror=done;document.head.append(e)})));
const line=`<svg class="line" viewBox="0 0 200 300" aria-hidden="true"><path d="M72 92L78 6h44l6 86M72 208l6 86h44l6-86"/><circle cx="100" cy="150" r="66"/><circle cx="100" cy="150" r="57"/><path d="M100 150L74 135M100 150l34-20M167 142h7v16h-7"/></svg>`;
const prod=(b,i)=>P[`${b.id}/${b.items[i]}`]||{name:b.items[i],image:'photo.jpg',specs:{}};
const pic=(b,i)=>`<span class="pic">${line}<img src="products/${b.id}/${b.items[i]}/${prod(b,i).image}" alt="${t(prod(b,i).name)}" onload="this.parentNode.classList.add('has')" onerror="this.remove()"></span>`;
const V=C.visit,So=C.social,G=C.gallery,W=C.viewing;let house='all',sex='all',query='';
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
addEventListener('pointermove',e=>{const b=e.target.closest('#house .box,#visit .box,.seal');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')});
function render(){
$('#app').innerHTML=`<aside class="rail"><a class="mark" href="#top" aria-label="${C.name}"><img class="em" src="images/emblem.svg" alt=""><img class="lg" src="images/logo-light.svg" alt="${C.name}"></a><nav><a href="#collection">Collection</a><a href="#house">The Gallery</a><a href="#visit">Private Viewing</a></nav><i></i></aside>
<main id="top"><a class="wordmark" href="#top">${C.name}</a><section id="anatomy"><div class="pin"><div id="stage" aria-hidden="true"></div>
<div class="story" aria-live="polite"><article class="on"><h1>${C.hero.title}</h1><p>${C.hero.text}</p><a href="#collection">Go straight to the collection</a></article>${C.stages.map(([h,p])=>`<article><h2>${h}</h2><p>${p}</p></article>`).join('')}<div class="steps">${C.stages.map(()=>'<i></i>').join('')}</div></div></div></section>
<section class="sec" id="collection">${head('The archive','Collection','Search by model, house, reference or metal, then open a watch to read its particulars.')}

<div class="shop"><div class="side"><label class="find"><input id="q" type="search" placeholder="Search" aria-label="Search by any detail"><span id="count" aria-live="polite"></span></label><div class="index houses" role="group" aria-label="Houses"><button data-b="all">All houses</button>${C.brands.map(x=>`<button data-b="${x.id}">${x.name}</button>`).join('')}</div></div><div><div class="bar"><div class="who" role="group" aria-label="For">${[['all','All'],['Women','Women'],['Men','Men']].map(([v,l])=>`<button data-g="${v}">${v=='all'?allIcon:sexIcon(v).replace('role="img"','aria-hidden="true"').replace(/<title>.*?<\/title>/,'')}<span>${l}</span><sup></sup></button>`).join('')}<i class="glide" aria-hidden="true"></i></div></div><p id="about"></p><div id="grid"></div></div></div></section>
<section class="sec" id="house">${head(G.eyebrow,G.title,G.lead)}<p class="intro">${G.text}</p><div class="split"><div class="boxes pair">${G.points.map(([h,p])=>`<div class="box"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div><div class="seal"><span class="eyebrow-tag">${G.seal[0]}</span><div class="ring"><strong>${G.seal[1]}</strong><span>${G.seal[2]}</span></div><blockquote>${G.quote}</blockquote><small>${G.meta}</small></div></div></section>
<section class="sec" id="visit">${head(W.eyebrow,W.title,W.text)}<div class="boxes">${W.channels.map(c=>`<a href="${c.url}" target="_blank" rel="noopener" class="box contact-card"><span class="eyebrow-tag">${c.label}</span><h3>${icon((/whatsapp|instagram|telegram/.exec((c.name+c.url).toLowerCase().replace(/wa\.me/,'whatsapp').replace(/t\.me\//,'telegram'))||[])[0])}${c.name}</h3><p>${c.desc}</p><b>${c.handle} &rarr;</b></a>`).join('')}</div><div class="split visit"><div class="box"><h3>${icon('address')}Address</h3><p>${V.address}</p><h3>${icon('hours')}Hours</h3><p>${V.hours}</p><h3>${icon('direct')}Direct</h3><p><a href="tel:${V.phone.replace(/ /g,'')}">${V.phone}</a><br><a href="mailto:${V.email}">${V.email}</a></p></div>${V.map?mapBox(V.map):''}</div></section></main>
<footer><p class="logo">${C.name}</p><p>${C.footer.tagline}</p><p>${C.footer.note}<br>${C.footer.copyright}</p></footer>`;
}
/* narrow screens: swiping the houses selects whichever passes the middle */
let swiping=false;
function centre(){
const c=$('.houses'),b=c&&$('[aria-pressed=true]',c);
if(b&&c.scrollWidth>c.clientWidth)c.scrollTo({left:b.offsetLeft-(c.clientWidth-b.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
}
const own=e=>{if(e.target.closest&&e.target.closest('.houses'))swiping=true};
addEventListener('touchstart',own,{passive:true});
addEventListener('wheel',own,{passive:true});
addEventListener('click',e=>{if(e.target.closest('.houses'))swiping=false},true);
addEventListener('scroll',e=>{
const c=e.target;if(!swiping||!c.classList||!c.classList.contains('houses'))return;
const mid=c.getBoundingClientRect().left+c.clientWidth*Math.max(0,Math.min(1,c.scrollLeft/(c.scrollWidth-c.clientWidth))),gap=x=>{const r=x.getBoundingClientRect();return Math.abs(r.left+r.width/2-mid)};
const near=[...c.querySelectorAll('[data-b]')].reduce((a,x)=>gap(x)<gap(a)?x:a);
if(near.dataset.b!=house){house=near.dataset.b;show();toFirst()}
},true);
addEventListener('resize',()=>{swiping=false;centre()});
document.fonts&&document.fonts.ready.then(centre);
/* after choosing a house or gender, go back up to the first watch */
function toFirst(){
const narrow=matchMedia('(max-width:850px) and (min-height:501px),(max-width:600px)').matches,side=$('.side');
const d=$('.bar').parentElement.getBoundingClientRect().top-(parseFloat(getComputedStyle(side).top)||0)-(narrow?side.offsetHeight+8:0);
if(d<0){const y=scrollY+d;requestAnimationFrame(()=>scrollTo({top:y,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}))}
}
/* narrow screens: the gender selector freezes right under search and houses */
function stick(){
const side=$('.side');if(side)$('.shop').style.setProperty('--stick',(parseFloat(getComputedStyle(side).top)||0)+side.offsetHeight+'px');
}
addEventListener('resize',stick);
document.fonts&&document.fonts.ready.then(stick);
/* search reads everything in a watch's info box; every typed word must be found */
const ALIAS={rolesor:'steel gold',rolesium:'steel platinum',oystersteel:'steel'};
const FA={'استیل':'steel','طلا':'gold','پلاتین':'platinum','تیتانیوم':'titanium','سرامیک':'ceramic','الماس':'diamond','زنانه':'women','مردانه':'men','مشکی':'black','سفید':'white','آبی':'blue','سبز':'green','رولکس':'rolex','کارتیه':'cartier'};
const FAn=Object.fromEntries(Object.entries(FA).map(([k,v])=>[norm(k),v]));
const SEX={men:'men',man:'men',mens:'men',male:'men',gents:'men',women:'women',woman:'women',womens:'women',female:'women',ladies:'women',lady:'women'};
const words=s=>norm(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/['’]/g,'').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
function matches(b,p){
const vals=Object.entries(p.specs).filter(([k,v])=>k!='gender'&&t(v));
const text=[b.name,b.origin,t(p.name),t(p.story),p.price||'',...vals.flatMap(([k,v])=>[C.labels[k]||'',t(v)])].join(' ');
const have=words(text);have.push(...have.flatMap(w=>ALIAS[w]?ALIAS[w].split(' '):[]));
const all=have.join(' ');
return words(query).every(w=>{w=FAn[w]||w;
if(SEX[w])return norm(t(p.specs.gender))==SEX[w];
return have.some(h=>h.startsWith(w))||(w.length>3&&all.includes(w))});
}
function show(){
const found=C.brands.flatMap(b=>b.items.map((_,i)=>({b,i,p:prod(b,i)}))).filter(({b,p})=>(house=='all'||b.id==house)&&matches(b,p));
const list=found.filter(({p})=>sex=='all'||t(p.specs.gender)==sex);
$$('[data-g]').forEach(x=>x.querySelector('sup').textContent=found.filter(({p})=>x.dataset.g=='all'||t(p.specs.gender)==x.dataset.g).length);
const h=C.brands.find(x=>x.id==house);
$('#about').textContent=h?h.about:'';
$('#q').placeholder=h?`Search ${h.name}`:'Search all houses';
$('#q').setAttribute('aria-label',$('#q').placeholder+', by any detail: model, year, material, dial');
$('#count').textContent=list.length;
$$('[data-b]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.b==house));
$$('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g==sex));
if(!swiping)centre();
stick();
$('#grid').innerHTML=list.map(({b,i,p})=>`<article class="watch-card" tabindex="0" role="button" data-h="${b.id}" data-i="${i}"><div class="watch-media"><div class="watch-disc"><span class="d-brand">${b.name}</span><span class="d-ref">Ref. ${p.specs.reference||'on request'}</span></div>${img(b,i,p)}</div><div class="watch-info"><span class="w-brand">${b.name}</span><h3 class="w-name">${t(p.name)}</h3><div class="w-meta">${[p.specs.year,p.specs.material,p.specs.caseSize].map(t).filter(Boolean).join(' • ')}</div><div class="w-tags">${t(p.specs.boxPapers)?'<span class="set-tag">Full Box &amp; Papers</span>':''}${sexIcon(t(p.specs.gender))}</div><div class="w-foot"><span class="w-price">${p.price||'Price on Request'}</span><span class="w-link">Inspect &rarr;</span></div></div></article>`).join('')||'<p class="none">Nothing matches. Try another model or reference.</p>';
}
const sexIcon=g=>g=='Men'||g=='Women'?`<svg class="sex" viewBox="0 0 24 24" role="img" aria-label="${g}"><title>${g}</title><path d="${g=='Men'?'M10 9a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11zM14 10.5L20 4.500M14.500 4H20v5.500':'M12 3a5.500 5.500 0 1 0 0 11a5.500 5.500 0 1 0 0-11zM12 14v7.500M8.500 18h7'}"/></svg>`:'';
const allIcon='<svg class="sex" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM15 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z"/></svg>';
/* photo.webp, .jpg, .jpeg or .png: the first one found is shown */
const img=(b,i,p)=>{const list=[...new Set([p.image=='photo.jpg'?'photo.webp':p.image,p.image,'photo.webp','photo.jpg','photo.jpeg','photo.png'])].map(f=>`products/${b.id}/${b.items[i]}/${f}`);
return `<img class="shot" src="${list[0]}" data-next="${list.slice(1).join(',')}" alt="${t(p.name)}" onload="this.parentNode.classList.add('has');this.parentNode.style.setProperty('--ph','url(&quot;'+this.src+'&quot;)')" onerror="const l=this.dataset.next.split(',');if(l[0]){this.dataset.next=l.slice(1).join(',');this.src=l[0]}else this.remove()">`};
function open(b,i){
const p=prod(b,i),ref=p.specs.reference||'on request';
$('#modalContent').innerHTML=`<div class="modal-grid"><div class="modal-media"><div class="watch-disc"><span class="d-brand">${b.name}</span><span class="d-ref">${t(p.name)}</span><span class="d-ref">Ref. ${ref}</span></div>${img(b,i,p)}</div><div><div class="modal-brand">${b.name} • ${b.origin}</div><h2 class="modal-title">${t(p.name)}</h2><div class="modal-price">${p.price||'Price on Request'}</div><p class="modal-desc">${t(p.story)}</p><table class="spec-table">${Object.entries(C.labels).filter(([k])=>t(p.specs[k])).map(([k,l])=>`<tr><td>${l}</td><td>${t(p.specs[k])}</td></tr>`).join('')}</table><div class="modal-actions"><a class="btn-forest" target="_blank" rel="noopener" href="${So.whatsapp}?text=${encodeURIComponent('I would like to inquire about the '+b.name+' '+t(p.name)+' (Ref. '+ref+').')}">Inquire on WhatsApp</a><a class="btn-ink-outline" target="_blank" rel="noopener" href="${So.telegram}">Message on Telegram</a></div></div></div>`;
modal(true);fit();requestAnimationFrame(fit);document.fonts.ready.then(fit);
}
function fit(){
const s=$('.modal-sheet'),side=innerWidth>600&&innerWidth>innerHeight;s.style.zoom=1;s.classList.toggle('wide',side);s.classList.toggle('stack',!side);
if(side){const info=$('.modal-grid>div:last-child'),w=Math.min(innerHeight<=500?560:500,Math.round(innerWidth*.6));s.style.setProperty('--w',w+'px');
s.style.setProperty('--m','0px');s.style.setProperty('--m',Math.max(info.offsetHeight,360*(innerHeight>500))+'px')}
s.style.zoom=Math.min(1,(innerHeight-24)/s.offsetHeight,(innerWidth-16)/s.offsetWidth)}
addEventListener('resize',()=>{if($('#watchModal').classList.contains('open'))fit()});
function modal(v){const m=$('#watchModal');m.classList.toggle('open',v);m.setAttribute('aria-hidden',!v);document.body.style.overflow=v?'hidden':''}
addEventListener('keydown',e=>{if(e.key=='Escape')modal(false);const x=e.target.closest&&e.target.closest('.watch-card');if(x&&(e.key=='Enter'||e.key==' ')){e.preventDefault();x.click()}});
addEventListener('click',e=>{const q=s=>e.target.closest(s);let x;
if(x=q('[data-g]')){sex=x.dataset.g;show();toFirst()}
else if(x=q('[data-b]')){house=x.dataset.b;show();toFirst()}
else if(x=q('[data-i]'))open(C.brands.find(y=>y.id==x.dataset.h),+x.dataset.i);
else if(q('#modalClose')||e.target.id=='watchModal')modal(false)});
addEventListener('input',e=>{if(e.target.id=='q'){query=norm(e.target.value.trim());show()}});
addEventListener('pointermove',e=>{const c=e.target.closest('.item');$$('.item.tilt').forEach(o=>o!=c&&o.classList.remove('tilt'));if(!c||e.pointerType!='mouse')return;const r=c.getBoundingClientRect();c.classList.add('tilt');c.style.setProperty('--x',(e.clientX-r.left)/r.width);c.style.setProperty('--y',(e.clientY-r.top)/r.height)});
addEventListener('scroll',()=>document.documentElement.style.setProperty('--read',scrollY/(document.body.scrollHeight-innerHeight)),{passive:true});
/* phones: gender, search and houses share one compact sticky block */
function compact(){
const mq=matchMedia('(max-width:850px) and (min-height:501px),(max-width:600px)'),side=$('.side'),bar=$('.bar'),who=$('.who'),find=$('.find'),q=$('#q');
const x=document.createElement('button');x.type='button';x.className='find-x';x.setAttribute('aria-label','Close search');find.after(x);
x.addEventListener('pointerdown',e=>e.preventDefault());
x.addEventListener('click',()=>{q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));q.blur();x.blur()});
q.addEventListener('keydown',e=>{if(e.key=='Enter')q.blur();if(e.key=='Escape')x.click()});
/* the gender filter folds into a single icon tab */
const g=document.createElement('button');g.type='button';g.className='who-t';who.id='who';g.setAttribute('aria-controls','who');
const mark=b=>{g.innerHTML=b.querySelector('svg').outerHTML;g.classList.toggle('set',b.dataset.g!='all');g.setAttribute('aria-label','Filter by: '+b.querySelector('span').textContent)};
const fold=open=>{side.classList.toggle('gopen',open);g.setAttribute('aria-expanded',open)};
mark(who.querySelector('[data-g=all]'));fold(false);
g.addEventListener('click',e=>{fold(true);if(!e.detail)who.querySelector('[aria-pressed=true]').focus({preventScroll:true})});
who.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;mark(b);if(mq.matches){fold(false);if(!e.detail)g.focus({preventScroll:true})}});
addEventListener('pointerdown',e=>{if(!who.contains(e.target))fold(false)});
addEventListener('keydown',e=>{if(e.key=='Escape'&&side.classList.contains('gopen')){fold(false);g.focus({preventScroll:true})}});
/* while searching, name the house and gender if a gender is chosen */
const sc=document.createElement('span');sc.className='scope';sc.id='scope';sc.hidden=true;find.after(sc);q.setAttribute('aria-describedby','scope');
const scope=()=>{const b=who.querySelector('[aria-pressed=true]');sc.hidden=!b||b.dataset.g=='all';if(sc.hidden)return;
sc.innerHTML=b.querySelector('svg').outerHTML+'<span></span>';sc.lastChild.textContent=side.querySelector('.houses [aria-pressed=true]').textContent.trim()+' · '+b.querySelector('span').textContent};
q.addEventListener('focus',scope);q.addEventListener('input',scope);
const place=()=>{fold(false);mq.matches?side.prepend(g,who):(bar.append(who),g.remove());stick()};
mq.addEventListener('change',place);place();
/* keep the results in view while typing */
q.addEventListener('input',()=>{if(mq.matches&&document.activeElement==q)requestAnimationFrame(toFirst)});
}
/* line icons beside contact headings, one file each in assets/ */
function icon(n){return n?`<img class="ico" src="assets/${n}.svg?v=45" alt="" width="24" height="24">`:''}
/* staged reveal for everything after the collection, once, as it scrolls into view */
function reveal(){
if(!window.IntersectionObserver||!Element.prototype.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const ease='cubic-bezier(.2,.7,.15,1)',panels=[...document.querySelectorAll('#house,#visit,footer')];
const leaves=e=>[...e.children].flatMap(c=>c.matches('.split,.boxes,header,.head')?leaves(c):[c]);
/* three different entrances: curtain (gallery), unfolding invitation (viewing), opening from the centre (footer) */
const frames={
house(e,panel,card){const r=getComputedStyle(e).borderRadius;
if(panel)return[[{opacity:0,clipPath:`inset(14% 7% round ${r})`},{opacity:1,clipPath:`inset(0% 0% round ${r})`}],1100];
if(e.matches('.seal'))return[[{opacity:0,rotate:'-14deg',scale:'.8'},{opacity:1,rotate:'0deg',scale:'1'}],1300];
if(card)return[[{opacity:0,clipPath:`inset(100% 0 0 0 round ${r})`},{opacity:1,clipPath:`inset(0% 0 0 0 round ${r})`}],1000];
return[[{opacity:0,translate:'-36px 0'},{opacity:1,translate:'0 0'}],900]},
visit(e,panel,card){
if(panel)return[[{opacity:0,translate:'0 70px'},{opacity:1,translate:'0 0'}],900];
if(card)return[[{opacity:0,transform:'perspective(900px) rotateX(-55deg)',transformOrigin:'50% 0'},{opacity:1,transform:'perspective(900px) rotateX(0deg)',transformOrigin:'50% 0'}],1100];
return[[{opacity:0,filter:'blur(8px)',scale:'1.04'},{opacity:1,filter:'blur(0px)',scale:'1'}],1000]},
footer(e,panel){const r=getComputedStyle(e).borderRadius;
if(panel)return[[{opacity:0,clipPath:`inset(0 50% round ${r})`},{opacity:1,clipPath:`inset(0 0% round ${r})`}],1200];
return[[{opacity:0,letterSpacing:'.22em'},{opacity:1,letterSpacing:getComputedStyle(e).letterSpacing}],1100]}
};
const io=new IntersectionObserver(list=>{let n=0;list.filter(x=>x.isIntersecting).forEach(({target:e})=>{
io.unobserve(e);e.classList.remove('rv');
const panel=panels.includes(e),kind=(e.closest('#house,#visit,footer').id||'footer'),[k,duration]=frames[kind](e,panel,e.matches('.box,.seal,.map'));
e.animate(k,{duration,delay:panel?0:(kind=='footer'?500:150)+n++*(kind=='house'?180:130),easing:ease,fill:'backwards'});
})},{rootMargin:'0px 0px -40px 0px'});
panels.flatMap(p=>[p,...leaves(p)]).forEach(e=>{e.classList.add('rv');io.observe(e)});
}
Promise.all(load).then(()=>{render();compact();show();reveal();watch3d($('#stage'),$('#anatomy'),n=>{
$$('.story article').forEach((x,i)=>x.classList.toggle('on',i==n+1));$$('.steps i').forEach((x,i)=>x.classList.toggle('on',i<=n))})});
})();
/* highlight the current section in the side navigation */
function spy(){
let id='';document.querySelectorAll('.sec').forEach(s=>{if(s.getBoundingClientRect().top<=innerHeight*.45)id=s.id});
const f=document.querySelector('footer');if(f&&innerHeight+scrollY>=document.body.scrollHeight-4)id='visit';
document.querySelectorAll('.rail nav a').forEach(x=>{const on=x.getAttribute('href')=='#'+id;x.classList.toggle('on',on);on?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current')});
/* a jewelled frame glides to the current section */
const r=document.querySelector('.rail');if(!r)return;
let m=r.querySelector('.ind');if(!m){m=document.createElement('b');m.className='ind';r.append(m)}
const on=r.querySelector('a.on');m.classList.toggle('show',!!on);
if(on){const p=r.getBoundingClientRect(),q=on.getBoundingClientRect(),d=getComputedStyle(r.querySelector('nav')).writingMode!='horizontal-tb',w=d?40:q.width+24,h=d?q.height+(innerHeight>500?34:14):getComputedStyle(r.querySelector('nav')).flexDirection=='column'?q.height:34;
Object.assign(m.style,{width:w+'px',height:h+'px',transform:`translate(${q.left+q.width/2-p.left-w/2}px,${q.top+q.height/2-p.top-h/2}px)`})}
}
addEventListener('scroll',spy,{passive:true});
addEventListener('resize',spy);
