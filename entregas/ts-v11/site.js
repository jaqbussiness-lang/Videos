(()=>{
const WA='50686168924';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* clear back button on every inner page */
(function(){const pg=location.pathname.split('/').pop()||'index.html';if(pg==='index.html')return;
 const a=document.createElement('a');a.className='goback';a.href='index.html';a.setAttribute('data-i18n-al','gobackl');a.setAttribute('aria-label','Go back to the previous page');
 a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg><span data-i18n="goback">Back</span>';
 a.addEventListener('click',e=>{let same=false;try{same=document.referrer&&new URL(document.referrer).origin===location.origin}catch(x){}if(same&&history.length>1){e.preventDefault();history.back()}});
 document.body.appendChild(a)})();
const ES=window.ES||{};
const EN={};
$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(!(k in EN))EN[k]=el.textContent});
$$('[data-i18n-html]').forEach(el=>{EN[el.dataset.i18nHtml]=el.innerHTML});
$$('[data-i18n-ph]').forEach(el=>{EN[el.dataset.i18nPh]=el.placeholder});
$$('[data-i18n-al]').forEach(el=>{EN[el.dataset.i18nAl]=el.getAttribute('aria-label')});
let lang='en';try{if(localStorage.getItem('elsol-lang')==='es')lang='es'}catch(e){}
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyLang(){
  const D=lang==='es'?ES:EN;document.documentElement.lang=lang;
  $$('[data-i18n]').forEach(el=>{const v=D[el.dataset.i18n];if(v!=null)el.textContent=v});
  $$('[data-i18n-html]').forEach(el=>{const v=D[el.dataset.i18nHtml];if(v!=null)el.innerHTML=v});
  $$('[data-i18n-ph]').forEach(el=>{const v=D[el.dataset.i18nPh];if(v!=null)el.placeholder=v});
  $$('[data-i18n-al]').forEach(el=>{const v=D[el.dataset.i18nAl];if(v!=null)el.setAttribute('aria-label',v)});
  $$('.lang').forEach(b=>{b.textContent=lang==='es'?'EN':'ES';b.setAttribute('aria-label',lang==='es'?'Switch to English':'Cambiar a español')});
  nights();
  document.dispatchEvent(new Event('langchange'));
}
$$('.lang').forEach(b=>b.addEventListener('click',()=>{lang=lang==='en'?'es':'en';try{localStorage.setItem('elsol-lang',lang)}catch(e){}applyLang()}));

/* nav + floating WhatsApp */
const nav=$('#nav'),waf=$('#waf'),hasHero=!!$('.hero,.phead,.chead');let navS=null,wafS=null;
if(!hasHero)nav.classList.add('light');
function onScroll(){const y=scrollY,solid=y>40;if(solid!==navS){navS=solid;nav.classList.toggle('solid',solid)}
  const show=y>innerHeight*.5;if(show!==wafS){wafS=show;waf&&waf.classList.toggle('show',show)}
  const c=$('.cta');if(c){const r=c.getBoundingClientRect();const p=Math.min(1,Math.max(0,1-(r.top/innerHeight)));c.style.setProperty('--p',p.toFixed(3))}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('paused',document.hidden));

/* full screen menu */
const menu=$('#menu'),mb=$('#menub');
function setMenu(o){menu.classList.toggle('open',o);menu.setAttribute('aria-hidden',String(!o));mb.setAttribute('aria-expanded',String(o));
  if(o)setTimeout(()=>{const a=menu.querySelector('nav a');a&&a.focus({preventScroll:true})},350);else mb.focus({preventScroll:true})}
mb.addEventListener('click',e=>{e.stopPropagation();setMenu(!menu.classList.contains('open'))});
document.addEventListener('click',e=>{if(menu.classList.contains('open')&&!menu.contains(e.target))setMenu(false)});

/* remember where you were: going back returns to the same spot */
const here=location.pathname.split('/').pop()||'index.html';
const ss={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}},del:k=>{try{sessionStorage.removeItem(k)}catch(e){}}};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target==='_blank')return;const h=a.getAttribute('href');if(/^(https?:|mailto:|tel:|#)/.test(h))return;
  ss.set('pos:'+here,String(scrollY));if(!a.classList.contains('back'))ss.set('from',here)});
$$('a.back').forEach(a=>{const f=ss.get('from');if(f&&f!==here)a.setAttribute('href',f);a.addEventListener('click',()=>ss.set('back',a.getAttribute('href').split('#')[0]))});
function restore(){const p=ss.get('pos:'+here);if(p!=null){scrollTo({top:+p,behavior:'instant'});setTimeout(()=>scrollTo({top:+p,behavior:'instant'}),350)}}
const nt=(performance.getEntriesByType('navigation')[0]||{}).type;
if(ss.get('back')===here||nt==='back_forward'){ss.del('back');if('scrollRestoration' in history)history.scrollRestoration='manual';addEventListener('load',restore);if(document.readyState==='complete')restore()}
addEventListener('pageshow',e=>{if(e.persisted)restore()});
$$('#menu [data-close]').forEach(el=>el.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'){if(menu.classList.contains('open'))setMenu(false);if(lb&&lb.classList.contains('open'))closeLb()}});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(el=>reduced?el.classList.add('in'):io.observe(el));

/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length;
  if(reduced){el.firstChild.nodeValue=to.toFixed(dec);return}const t0=performance.now(),D=1400;
  const step=t=>{const k=Math.min(1,(t-t0)/D),v=to*(1-Math.pow(1-k,3));el.firstChild.nodeValue=(lang==='es'?v.toFixed(dec).replace('.',','):v.toFixed(dec));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.5});
$$('[data-to]').forEach(el=>cio.observe(el));
document.addEventListener('langchange',()=>$$('[data-to]').forEach(el=>{const v=el.firstChild.nodeValue;el.firstChild.nodeValue=lang==='es'?v.replace('.',','):v.replace(',','.')}));

/* filters (cabins + gallery) */
$$('.filters').forEach(f=>{const grid=$(f.dataset.for);f.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;
  f.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const k=b.dataset.f;
  [...grid.children].forEach(c=>{const on=k==='all'||(c.dataset.tags||'').split(' ').includes(k);if(on&&c.hidden){c.hidden=false;if(!reduced)c.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:500,easing:'cubic-bezier(.22,1,.36,1)'})}else if(!on)c.hidden=true})})});

/* reviews carousel */
$$('.quotes').forEach(q=>{const t=q.querySelector('.qtrack');q.querySelectorAll('.qnav button').forEach(b=>b.addEventListener('click',()=>{const w=t.firstElementChild.getBoundingClientRect().width+20;t.scrollBy({left:(+b.dataset.d)*w,behavior:reduced?'auto':'smooth'})}))});

/* lightbox */
const lb=$('#lb');let group=[],gi=0;
function showLb(){const b=group[gi];const im=lb.querySelector('img');im.src=b.src;im.alt=b.alt;lb.querySelector('.cnt').textContent=(b.cap?b.cap+' · ':'')+(gi+1)+' / '+group.length;
  lb.querySelectorAll('.pv,.nx').forEach(x=>x.style.visibility=group.length>1?'visible':'hidden')}
function openLb(btn){
  if(btn.dataset.photos){const cap=(btn.querySelector('h3')||{}).textContent||'';group=btn.dataset.photos.split(',').map(s=>({src:s,alt:cap,cap}));gi=0}
  else{const bs=[...(btn.closest('.car-t')||btn.parentElement).querySelectorAll('button[data-lb]')].filter(x=>!x.hidden);group=bs.map(x=>({src:x.dataset.full||x.querySelector('img').src,alt:x.querySelector('img').alt}));gi=bs.indexOf(btn)}
  showLb();lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';lb.querySelector('.x').focus();lb._from=btn}
function closeLb(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';lb._from&&lb._from.focus({preventScroll:true})}
if(lb){document.addEventListener('click',e=>{const b=e.target.closest('button[data-lb],[data-photos]');if(b)openLb(b)});
  lb.querySelector('.x').addEventListener('click',closeLb);lb.querySelector('.pv').addEventListener('click',()=>{gi=(gi-1+group.length)%group.length;showLb()});
  lb.querySelector('.nx').addEventListener('click',()=>{gi=(gi+1)%group.length;showLb()});
  lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
  addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='ArrowRight')lb.querySelector('.nx').click();if(e.key==='ArrowLeft')lb.querySelector('.pv').click()})}

/* hero finder: goes to the booking page with the dates */
const fi=$('#fi'),fo=$('#fo'),fn=$('#fnights');
const iso=d=>d.toISOString().slice(0,10);
function nights(){if(!fi||!fo||!fn)return;if(!fi.value||!fo.value){fn.textContent='';return}const n=Math.round((new Date(fo.value)-new Date(fi.value))/864e5),es=lang==='es';
  fn.textContent=n>0?(es?n+(n===1?' noche':' noches')+' en Bahía Drake':n+(n===1?' night':' nights')+' in Drake Bay'):(es?'La salida tiene que ser después de la llegada.':'Check out has to be after check in.')}
if(fi&&fo){const td=new Date();fi.min=iso(td);fo.min=iso(new Date(td.getTime()+864e5));
  fi.addEventListener('change',()=>{if(fi.value){const d=new Date(fi.value);d.setDate(d.getDate()+1);fo.min=iso(d);if(!fo.value||fo.value<=fi.value)fo.value=iso(new Date(d.getTime()+864e5))}nights()});
  fo.addEventListener('change',nights)}

/* booking form (contact page) */
const form=$('#form');
if(form){const P=new URLSearchParams(location.search);
  if(P.get('in'))form.querySelector('[name=in]').value=P.get('in');if(P.get('out'))form.querySelector('[name=out]').value=P.get('out');
  if(P.get('g')){const g=form.querySelector('[name=guests]');[...g.options].forEach((o,i)=>{if(o.text===P.get('g'))g.selectedIndex=i})}
  if(P.has('cabin')){const ci=+P.get('cabin');const s=form.querySelector('[name=cabin]');if(s.options[ci])s.selectedIndex=ci;
    addEventListener('load',()=>{const cb=document.querySelector(`#cal [data-cab="${ci}"]`);cb&&cb.click()})}
  if([...P.keys()].length)addEventListener('load',()=>{form.classList.add('flash')});
  form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),es=lang==='es';
    const lines=[es?'Hola Freddy, quisiera reservar en El Tesoro del Sir Drake.':'Hi Freddy, I would like to book at El Tesoro del Sir Drake.',
      (es?'Llegada: ':'Check in: ')+(d.get('in')||'-'),(es?'Salida: ':'Check out: ')+(d.get('out')||'-'),
      (es?'Personas: ':'Guests: ')+d.get('guests'),(es?'Cabaña: ':'Cabin: ')+d.get('cabin')];
    const code='TS-'+String(Math.floor(1000+Math.random()*9000));lines.splice(1,0,(es?'Código de reserva: ':'Booking code: ')+code);const bc=$('#bcode');if(bc)bc.textContent=(es?'Su código: ':'Your code: ')+code;
    if(d.get('name'))lines.push((es?'Nombre: ':'Name: ')+d.get('name'));if(d.get('msg'))lines.push(d.get('msg'));
    const url='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));$('#wago').href=url;try{window.open(url,'_blank','noopener')}catch(err){}form.classList.add('sent')})}

applyLang();
})();

/* v7: over the 3D walk the bar hides; cursor near the top (or scrolling up on touch) shows it transparent */
(function(){const n=document.querySelector('.nav'),w=document.getElementById('walk');if(!n||!w)return;
let over=false,peek=false,ly=scrollY;
function upd(){const r=w.getBoundingClientRect();over=r.top<=60&&r.bottom>80;
 const m=document.getElementById('menu');if(m&&m.classList.contains('open')){n.classList.remove('hid','glass');return}
 n.classList.toggle('glass',over);n.classList.toggle('hid',over&&!peek)}
addEventListener('scroll',()=>{const y=scrollY;if(!matchMedia('(hover:hover)').matches){peek=y<ly-6?true:(y>ly+6?false:peek)}ly=y;upd()},{passive:true});
addEventListener('mousemove',e=>{const p=e.clientY<110;if(p!==peek){peek=p;upd()}},{passive:true});
document.addEventListener('mouseleave',()=>{peek=false;upd()});upd()})();
;(()=>{const p=(location.pathname.split('/').pop()||'index.html');document.querySelectorAll('.nlk a').forEach(a=>{const h=a.getAttribute('href');if(h===p||(p.startsWith('cabin')&&h==='cabins.html'))a.setAttribute('aria-current','page')})})();
