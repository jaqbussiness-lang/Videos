/* Availability calendar (demo: availability is illustrative). Fills the form's check in / check out. */
(()=>{
const box=document.getElementById('cal');if(!box)return;
const form=document.getElementById('form'),fin=form.querySelector('[name=in]'),fout=form.querySelector('[name=out]');
const T={en:{days:['Mo','Tu','We','Th','Fr','Sa','Su'],cab:["Garden or Hammock Porch cabin", "Family cabin", "House for rent"],pick:'Pick your arrival date',pick2:'Now pick your departure',nights:n=>n+(n===1?' night':' nights'),free:'Available',few:'Last cabins',full:'Full',note:'Demo calendar · availability is illustrative'},
 es:{days:['Lu','Ma','Mi','Ju','Vi','Sá','Do'],cab:["Cabina Jardín o Corredor", "Cabina familiar", "Casa en alquiler"],pick:'Elija su fecha de llegada',pick2:'Ahora elija la salida',nights:n=>n+(n===1?' noche':' noches'),free:'Disponible',few:'Últimas cabañas',full:'Lleno',note:'Calendario de muestra · la disponibilidad es ilustrativa'}};
const L=()=>document.documentElement.lang==='es'?'es':'en';
const today=new Date();today.setHours(0,0,0,0);
let view=new Date(today.getFullYear(),today.getMonth(),1),cab=0,a=null,b=null;
const key=d=>d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate();
function status(d){const k=key(d)*(cab+3)%97;if(k<11)return 'full';if(k<26)return 'few';return 'free'}
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function render(){
  const t=T[L()],loc=L()==='es'?'es-CR':'en-US';
  const m=view.toLocaleDateString(loc,{month:'long',year:'numeric'});
  const first=(view.getDay()+6)%7,days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  let g=t.days.map(d=>`<span class="dn">${d}</span>`).join('')+'<span></span>'.repeat(first);
  for(let i=1;i<=days;i++){const d=new Date(view.getFullYear(),view.getMonth(),i);const st=status(d);const past=d<today;
    let c=st==='few'?'few':'';if(a&&+d===+a)c+=' s';if(b&&+d===+b)c+=' e';if(a&&b&&d>a&&d<b)c+=' in';
    g+=`<button type="button" data-d="${iso(d)}" class="${c}" ${past||st==='full'?'disabled':''} aria-label="${d.toLocaleDateString(loc,{day:'numeric',month:'long'})}: ${t[st]}">${i}</button>`}
  const n=a&&b?Math.round((b-a)/864e5):0;
  const sum=a&&b?`${a.toLocaleDateString(loc,{day:'numeric',month:'short'})} → ${b.toLocaleDateString(loc,{day:'numeric',month:'short'})} · ${t.nights(n)}`:(a?t.pick2:t.pick);
  const atStart=view.getFullYear()===today.getFullYear()&&view.getMonth()===today.getMonth();
  box.innerHTML=`<div class="cal-cab">${t.cab.map((c,i)=>`<button type="button" data-cab="${i}" aria-pressed="${i===cab}">${c}</button>`).join('')}</div>
  <div class="cal-h"><button type="button" data-m="-1" aria-label="Previous month" ${atStart?'disabled':''}>‹</button><b>${m}</b><button type="button" data-m="1" aria-label="Next month">›</button></div>
  <div class="cal-g">${g}</div>
  <div class="cal-f"><span class="sum">${sum}</span><span class="cal-leg"><span><i style="background:var(--accent)"></i>${t.few}</span><span><i style="background:rgba(243,239,230,.25)"></i>${t.full}</span></span></div>
  <div class="cal-f" style="margin-top:6px"><span>${t.note}</span></div>`;
}
box.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;
  if(x.dataset.m){view=new Date(view.getFullYear(),view.getMonth()+ +x.dataset.m,1);render();return}
  if(x.dataset.cab){cab=+x.dataset.cab;a=b=null;const sel=form.querySelector('select[name=cabin]');if(sel)sel.selectedIndex=cab;render();return}
  if(x.dataset.d){const d=new Date(x.dataset.d+'T00:00');
    if(!a||b||d<=a){a=d;b=null}else{ /* block ranges crossing full days */
      let ok=true;for(let t=new Date(a);t<d;t.setDate(t.getDate()+1))if(status(t)==='full'){ok=false;break}
      if(ok)b=d;else{a=d;b=null}}
    fin.value=a?iso(a):'';fout.value=b?iso(b):'';fin.dispatchEvent(new Event('change',{bubbles:true}));fout.dispatchEvent(new Event('change',{bubbles:true}));render()}
});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
})();
