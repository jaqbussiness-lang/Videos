/* Asistente de imágenes con IA — My Real Estate (Ceiba) — v12 */
(function(){
  var API = window.MRE_IA_URL || 'api/imagen.php';
  var WA_AGENCIA = window.MRE_IA_WA || '50670038476';
  var LOGO = '<svg class="mreia-logo" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="mreiaF" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#2f6b4f"/><stop offset="1" stop-color="#0e2a1f"/></radialGradient><linearGradient id="mreiaG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#f2c94c"/><stop offset="1" stop-color="#b8862b"/></linearGradient></defs><circle class="mreia-aro" cx="32" cy="32" r="30" fill="none" stroke="#f2c94c" stroke-width="2"/><circle cx="32" cy="32" r="28" fill="url(#mreiaF)" stroke="url(#mreiaG)" stroke-width="3"/><path d="M14 31 32 16l18 15" fill="none" stroke="url(#mreiaG)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 29v17a2 2 0 0 0 2 2h22a2 2 0 0 0 2-2V29" fill="none" stroke="#ffffff" stroke-opacity=".9" stroke-width="2.6" stroke-linejoin="round"/><g class="mreia-llave"><circle cx="27" cy="38" r="5.2" fill="none" stroke="url(#mreiaG)" stroke-width="3.4"/><path d="M32 38h11m-4 0v4m-4-4v3" fill="none" stroke="url(#mreiaG)" stroke-width="3.4" stroke-linecap="round"/></g><path class="mreia-chispa" d="M52 5l1.6 3.9 3.9 1.6-3.9 1.6L52 16l-1.6-3.9-3.9-1.6 3.9-1.6z" fill="#fff3c4"/><path class="mreia-chispa c2" d="M10 46l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#fff3c4"/></svg>';
  var css = `
  #mreia-btn{position:fixed;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9998;display:flex;align-items:center;gap:10px;padding:7px 18px 7px 7px;border:0;border-radius:999px;background:linear-gradient(135deg,#e8cf8f,#c6a868 55%,#9c7c3c);color:#1b1712;font:700 15px/1.1 system-ui,sans-serif;text-align:left;box-shadow:0 10px 28px rgba(0,0,0,.35);cursor:pointer;transform:translateY(-120vh);animation:mreiaCae 1s cubic-bezier(.3,1.25,.5,1) .6s forwards,mreiaBrillo 2.8s ease-in-out 1.8s infinite}
  #mreia-btn .mreia-k{width:52px;height:52px;flex:none;border-radius:50%;background:radial-gradient(circle at 35% 30%,#3a3833,#161513);border:1.5px solid rgba(255,243,196,.55);display:grid;place-items:center;box-shadow:0 6px 14px rgba(22,21,19,.35)}#mreia-btn .mreia-k svg{width:34px;height:34px}@media (max-width:600px){#mreia-btn .mreia-k{width:40px;height:40px;border-radius:50%}#mreia-btn .mreia-k svg{width:27px;height:27px}}
  #mreia-btn:hover{filter:brightness(1.06)}
  #mreia-btn .mreia-logo{width:52px;height:52px;flex:none;filter:drop-shadow(0 0 8px rgba(242,201,76,.7));animation:mreiaSaludo 3s ease-in-out 2s infinite;transform-origin:50% 50%}#mreia-btn .t{max-width:240px}.mreia-aro{transform-origin:32px 32px;transform-box:view-box;animation:mreiaAro 2s ease-out infinite}.mreia-llave{transform-origin:27px 38px;transform-box:view-box;animation:mreiaGiro 4s ease-in-out 1s infinite}.mreia-chispa.c2{animation-delay:1.5s;transform-origin:10px 49.5px}@keyframes mreiaAro{0%{transform:scale(.92);opacity:.9}100%{transform:scale(1.12);opacity:0}}@keyframes mreiaGiro{0%,80%,100%{transform:rotate(0)}88%{transform:rotate(-25deg)}94%{transform:rotate(10deg)}}
  #mreia-btn .t small{display:block;font-weight:500;font-size:11.5px;opacity:.78;margin-top:2px}
  .mreia-chispa{animation:mreiaChispa 3s ease-in-out infinite;transform-origin:52px 10.5px;transform-box:view-box}.mreia-ojos{animation:mreiaParpadeo 4s ease-in-out infinite;transform-origin:32px 32.5px;transform-box:view-box}
  #mreia{position:fixed;right:calc(18px + env(safe-area-inset-right,0px));bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9999;width:min(460px,calc(100vw - 36px));height:min(760px,calc(100vh - 110px));display:none;flex-direction:column;background:#161513;color:#efe8d8;border:1px solid #c6a86866;border-radius:18px;box-shadow:0 22px 60px rgba(0,0,0,.55);font:14.5px/1.45 system-ui,sans-serif;overflow:hidden;transform-origin:100% 100%}
  #wa-flota.flota{right:auto!important;left:calc(16px + env(safe-area-inset-left,0px))!important}
  .globo{right:auto!important;left:calc(16px + env(safe-area-inset-left,0px))!important}
  body:has(#cmpbar:not([hidden])) #wa-flota.flota,body:has(#cmpbar:not([hidden])) #mreia-btn{bottom:calc(78px + env(safe-area-inset-bottom,0px))!important}
  @media(max-width:820px){body.en-ficha #mreia-btn{bottom:calc(78px + env(safe-area-inset-bottom,0px))!important}}
  #mreia.on{display:flex;animation:mreiaAbre .35s cubic-bezier(.2,1.2,.4,1)}
  #mreia.grande{top:0;bottom:0;right:0;width:max(520px,50vw);max-width:100vw;height:100vh;transform:none;animation:none;border-radius:18px 0 0 18px;border-right:0}
  #mreia .botones{display:flex;flex-direction:column;gap:6px;margin-top:8px}
  #mreia .zona{display:block;text-align:center;padding:10px;border-radius:10px;border:1px solid #c6a868;color:#e8cf8f;font-weight:700;text-decoration:none}
  #mreia .contacto{display:flex;flex-direction:column;gap:6px;margin-top:6px}
  #mreia .contacto .o{text-align:center;font-size:12px;opacity:.7}
  #mreia .props{display:flex;flex-direction:column;gap:8px;margin-top:10px}
  #mreia .prop{display:flex;gap:10px;align-items:center;padding:8px;border:1px solid #c6a86844;border-radius:12px;color:#efe8d8;text-decoration:none;background:#0f0e0c}
  #mreia .prop:hover{border-color:#c6a868}
  #mreia .res .prop img{width:84px;height:62px;object-fit:cover;border-radius:8px;flex:none;margin-top:0;cursor:pointer}#mreia .prop span{min-width:0}
  #mreia .prop b{display:block;font-size:13px;line-height:1.3}
  #mreia .prop small{display:block;opacity:.75;font-size:12px;margin-top:2px}
  #mreia .prop em{display:block;font-style:normal;color:#e8cf8f;font-weight:700;font-size:13px;margin-top:2px}
  #mreia .resp{margin-top:10px;padding:10px 12px;border-radius:12px;background:#c6a8681a;border:1px solid #c6a86844}
  #mreia .wa{display:block;text-align:center;margin-top:8px;padding:10px;border-radius:10px;background:#25d366;color:#08210f;font-weight:700;text-decoration:none}
  #mreia header{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid #c6a86833}
  #mreia header .mreia-logo{width:38px;height:38px;flex:none}
  #mreia header .tt{flex:1;min-width:0}
  #mreia header b{display:block;color:#e8cf8f;font-size:16.5px}
  #mreia header small{display:block;opacity:.7;font-size:12px}
  #mreia header button{background:none;border:0;color:#efe8d8;cursor:pointer;width:34px;height:34px;border-radius:8px;font-size:20px;line-height:1}
  #mreia header button:hover{background:#ffffff14}
  #mreia .x{font-size:24px}
  #mreia .tabs{display:flex;gap:6px;padding:10px 12px 0}
  #mreia .tabs button{flex:1;padding:9px;border-radius:10px;border:1px solid #c6a86855;background:transparent;color:#efe8d8;cursor:pointer;font-weight:600}
  #mreia .tabs button.on{background:#c6a868;color:#161513}
  #mreia .body{padding:12px;overflow:auto;flex:1}
  #mreia textarea,#mreia input{width:100%;box-sizing:border-box;border-radius:10px;border:1px solid #c6a86855;background:#0f0e0c;color:#efe8d8;padding:10px;font:inherit}
  #mreia textarea{min-height:70px;resize:vertical}
  #mreia .chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  #mreia .chips span{padding:6px 10px;border-radius:999px;border:1px solid #c6a86855;cursor:pointer;font-size:12.5px}
  #mreia .go{width:100%;margin-top:8px;padding:11px;border:0;border-radius:10px;background:linear-gradient(135deg,#e8cf8f,#c6a868 55%,#9c7c3c);color:#161513;font-weight:700;cursor:pointer}
  #mreia .go:disabled{opacity:.5}
  #mreia .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}
  #mreia.grande .grid{grid-template-columns:repeat(4,minmax(0,1fr))}
  #mreia .grid img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:8px;cursor:pointer;border:2px solid transparent}
  #mreia .grid img.sel{border-color:#c6a868}
  #mreia select{width:100%;padding:9px;border-radius:10px;background:#0f0e0c;color:#efe8d8;border:1px solid #c6a86855}
  #mreia .res img{width:100%;border-radius:10px;margin-top:10px;cursor:zoom-in}
  #mreia .tag{font-size:11.5px;opacity:.7;margin-top:4px}
  #mreia .acc{display:flex;gap:6px;margin-top:8px}
  #mreia .acc a{flex:1;text-align:center;padding:9px;border-radius:10px;border:1px solid #c6a86855;color:#efe8d8;text-decoration:none;font-size:13px}
  #mreia .msg{margin-top:8px;font-size:13px;color:#f3d08a}
  #mreia .spin{display:inline-block;width:14px;height:14px;border:2px solid #161513;border-top-color:transparent;border-radius:50%;animation:mreiaS .8s linear infinite;vertical-align:-2px;margin-right:6px}
  #mreia-zoom{position:fixed;inset:0;z-index:10000;display:none;align-items:center;justify-content:center;background:rgba(8,7,6,.92);cursor:zoom-out;padding:16px;box-sizing:border-box}
  #mreia-zoom.on{display:flex;animation:mreiaFade .2s ease}
  #mreia-zoom img{max-width:100%;max-height:100%;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.6)}
  #mreia-zoom span{position:absolute;top:14px;right:18px;color:#efe8d8;font:28px/1 system-ui,sans-serif}
  @media(max-width:640px){
    #mreia-btn{right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));padding:5px 13px 5px 5px;font-size:13px;gap:8px}
    #mreia-btn .mreia-logo{width:38px;height:38px}
    #mreia-btn .t small{display:none}
    #mreia{right:8px;left:8px;width:auto;bottom:calc(76px + env(safe-area-inset-bottom,0px));height:calc(100vh - 96px)}
    #mreia.grande{left:8px;right:8px;top:8px;bottom:8px;transform:none;width:auto;height:auto}
    #mreia .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  }
  @media(prefers-reduced-motion:reduce){#mreia-btn{animation:none;transform:none}#mreia-btn .mreia-logo,.mreia-chispa{animation:none}#mreia.on{animation:none}}
  @keyframes mreiaCae{0%{transform:translateY(-120vh)}70%{transform:translateY(10px)}85%{transform:translateY(-5px)}100%{transform:translateY(0)}}
  @keyframes mreiaBrillo{0%,100%{box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 0 0 rgba(232,207,143,.0)}50%{box-shadow:0 10px 28px rgba(0,0,0,.35),0 0 0 7px rgba(232,207,143,.28)}}
  @keyframes mreiaSaludo{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-12deg)}84%{transform:rotate(10deg)}92%{transform:rotate(-6deg)}}
  @keyframes mreiaChispa{0%,100%{transform:scale(.7);opacity:.6}50%{transform:scale(1.15);opacity:1}}
  @keyframes mreiaAbre{from{opacity:0;transform:translateY(16px) scale(.94)}to{opacity:1;transform:none}}
  @keyframes mreiaParpadeo{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}@keyframes mreiaFade{from{opacity:0}to{opacity:1}}
  @keyframes mreiaS{to{transform:rotate(360deg)}}`;
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var btn=document.createElement('button');btn.id='mreia-btn';btn.setAttribute('aria-label','¿Qué casa sueña? Escríbala y se la mostramos');
  btn.innerHTML='<span class="mreia-k"><svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="mreiaKg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset=".55" stop-color="#f2b632"/><stop offset="1" stop-color="#c98a12"/></linearGradient></defs><g transform="rotate(40 16 16)"><path d="M14.5 14.2h13.2a1 1 0 0 1 1 1v1.6a1 1 0 0 1-1 1h-1.2v3a.8.8 0 0 1-.8.8h-1.3a.8.8 0 0 1-.8-.8v-3h-1.3v2.2a.8.8 0 0 1-.8.8h-1.2a.8.8 0 0 1-.8-.8v-2.2h-5z" fill="url(#mreiaKg)"/><circle cx="9" cy="16" r="6.6" fill="url(#mreiaKg)"/><circle cx="7.4" cy="16" r="2.3" fill="#24221e"/></g></svg></span>'+'<span class="t">¿Qué casa sueña?<small>Escríbala y se la mostramos</small></span>';
  var box=document.createElement('div');box.id='mreia';box.setAttribute('role','dialog');box.setAttribute('aria-label','Vea su casa ideal');
  box.innerHTML='<header>'+LOGO+'<div class="tt"><b>🔑 Vea su casa ideal</b><small>Le mostramos cómo se vería</small></div>'+
   '<button class="g" aria-label="Agrandar" title="Agrandar">⤢</button><button class="x" aria-label="Cerrar">×</button></header>'+
   '<div class="tabs"><button data-m="crear" class="on">Crear desde cero</button><button data-m="editar">Cambiar una foto</button></div>'+
   '<div class="body"></div>';
  var zoom=document.createElement('div');zoom.id='mreia-zoom';zoom.innerHTML='<span aria-hidden="true">×</span><img alt="Imagen generada en grande">';
  document.body.appendChild(btn);document.body.appendChild(box);document.body.appendChild(zoom);
  var body=box.querySelector('.body'), modo='crear', fotoSel='', propSel=null;
  var wa='', correo=''; try{wa=localStorage.getItem('mreia_wa')||'';correo=localStorage.getItem('mreia_correo')||''}catch(e){}

  btn.onclick=function(){box.classList.toggle('on');};
  box.querySelector('.x').onclick=function(){box.classList.remove('on');box.classList.remove('grande');gBtn.textContent='⤢';};
  var gBtn=box.querySelector('.g');
  gBtn.onclick=function(){var g=box.classList.toggle('grande');gBtn.textContent=g?'⤡':'⤢';gBtn.setAttribute('aria-label',g?'Achicar':'Agrandar');gBtn.title=g?'Achicar':'Agrandar';};
  function abrirZoom(src){zoom.querySelector('img').src=src;zoom.classList.add('on');}
  function cerrarZoom(){zoom.classList.remove('on');}
  zoom.onclick=cerrarZoom;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(zoom.classList.contains('on'))cerrarZoom();else if(box.classList.contains('grande')){gBtn.click();}}});
  box.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){
    box.querySelectorAll('.tabs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');modo=b.dataset.m;pintar();};});

  function chips(lista){return '<div class="chips">'+lista.map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>';}
  function pintar(){
    if(modo==='crear'){
      body.innerHTML='<div>Describa la propiedad que sueña y le mostramos cómo se vería.</div>'+
        chips(['Casa de campo con vista al volcán','Apartamento moderno en Escazú','Casa de playa con piscina','Cabaña de madera en la montaña'])+
        '<textarea placeholder="Ej.: casa de 2 pisos con piscina, jardín y vista a las montañas"></textarea>'+
        '<button class="go">Crear imagen</button><div class="res"></div>';
    } else {
      var P=(window.MRE||[]).filter(function(p){return p.im&&p.im.length});
      body.innerHTML='<div>Elija una propiedad y una foto, y díganos qué le gustaría cambiar.</div>'+
        '<select style="margin-top:8px"><option value="">Elija una propiedad…</option>'+
        P.map(function(p,i){return '<option value="'+i+'">'+p.t.replace(/</g,'')+'</option>'}).join('')+'</select>'+
        '<div class="grid"></div>'+
        chips(['Amueblarla estilo moderno','Pintar las paredes de blanco','Verla al atardecer','Agregar jardín y piscina'])+
        '<textarea placeholder="Ej.: ponerle muebles modernos en tonos claros"></textarea>'+
        '<button class="go">Crear imagen</button><div class="res"></div>';
      var sel=body.querySelector('select'), grid=body.querySelector('.grid');
      sel.onchange=function(){propSel=P[sel.value]||null;fotoSel='';
        grid.innerHTML=propSel?propSel.im.slice(0,12).map(function(f){return '<img src="img/'+f+'" data-f="'+f+'" loading="lazy">'}).join(''):'';
        grid.querySelectorAll('img').forEach(function(im){im.onclick=function(){grid.querySelectorAll('img').forEach(function(x){x.classList.remove('sel')});im.classList.add('sel');fotoSel=im.dataset.f;};});};
    }
    var ta=body.querySelector('textarea');
    body.querySelectorAll('.chips span').forEach(function(c){c.onclick=function(){ta.value=c.textContent;};});
    body.querySelector('.go').onclick=enviar;
  }
  /* Preguntas: el servidor las detecta (no gastan imagen). Aquí se muestran opciones del catálogo y botones. */
  var ZONAS={'san-jose':'San José',heredia:'Heredia',alajuela:'Alajuela',cartago:'Cartago',puntarenas:'Puntarenas',guanacaste:'Guanacaste',limon:'Limón'};
  var PAG_ZONA={'san-jose':1,heredia:1,alajuela:1,cartago:1,puntarenas:1};
  function sinTilde(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');}
  function precio(p){if(p.ptxt)return p.ptxt;if(!p.amt)return 'Consultar precio';return (p.cur==='USD'?'$':'₡')+Math.round(p.amt).toLocaleString('es-CR');}
  function buscar(t,zona){
    var s=sinTilde(t), P=window.MRE||[];
    var stop={tienen:1,tiene:1,hay:1,una:1,uno:1,unos:1,unas:1,en:1,de:1,del:1,la:1,el:1,los:1,las:1,que:1,con:1,para:1,por:1,algo:1,alguna:1,algun:1,venta:1,alquiler:1,busco:1,quiero:1,me:1,interesa:1,cuanto:1,cuesta:1,precio:1,donde:1,y:1,o:1,a:1,al:1,disponible:1,disponibles:1};
    var pal=s.replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/).filter(function(w){return w.length>2&&!stop[w];});
    var tipos={casa:'casa',casas:'casa',apartamento:'apartamento',apartamentos:'apartamento',apto:'apartamento',lote:'lote',lotes:'lote',terreno:'lote',terrenos:'lote',finca:'finca',fincas:'finca',local:'comercial',locales:'comercial',bodega:'comercial',bodegas:'comercial',comercial:'comercial'};
    var tipo=null; pal.forEach(function(w){if(tipos[w])tipo=tipos[w];});
    var lugares=pal.filter(function(w){return !tipos[w];});
    if(zona&&ZONAS[zona]) lugares.push(sinTilde(ZONAS[zona]));
    if(!lugares.length) return [];
    return P.map(function(p){
      var donde=sinTilde((p.z||'')+' '+(p.prov||'')+' '+(p.t||'')), cats=sinTilde((p.cats||[]).join(' ')+' '+(p.t||''));
      var sc=0; lugares.forEach(function(w){if(donde.indexOf(w)>=0)sc+=2;});
      if(tipo){ if(cats.indexOf(tipo)>=0)sc+=1; else sc-=1; }
      return {p:p,sc:sc};
    }).filter(function(h){return h.sc>=2;}).sort(function(a,b){return b.sc-a.sc;}).slice(0,4);
  }
  function mostrarPregunta(j,t,res){
    var hits=buscar(t,j.zona), html='<div class="resp">'+j.msg+'</div>';
    if(hits.length){
      html+='<div class="tag" style="margin-top:10px">Estas propiedades le pueden interesar:</div><div class="props">'+hits.map(function(h){var p=h.p;
        return '<a class="prop" href="'+p.id+'.html">'+(p.im&&p.im[0]?'<img src="img/'+p.im[0]+'" alt="" loading="lazy">':'')+'<span><b>'+String(p.t).replace(/</g,'')+'</b><small>'+(p.z||'')+(p.op?' · '+p.op:'')+'</small><em>'+precio(p)+'</em></span></a>';}).join('')+'</div>';
    }
    var z=j.zona&&ZONAS[j.zona]?j.zona:'';
    html+='<div class="botones">'+
      '<a class="zona" href="'+(z&&PAG_ZONA[z]?'propiedades-en-'+z+'.html':'casas.html')+'">'+(z?'Ver propiedades en '+ZONAS[z]:'Ver propiedades')+'</a>'+
      '<a class="wa" style="margin-top:0" href="https://wa.me/'+WA_AGENCIA+'?text='+encodeURIComponent(t)+'" target="_blank" rel="noopener">Preguntar por WhatsApp</a></div>';
    res.innerHTML=html;
  }
  function enviar(){
    var ta=body.querySelector('textarea'), go=body.querySelector('.go'), res=body.querySelector('.res');
    var texto=(ta.value||'').trim();
    if(!texto){res.innerHTML='<div class="msg">Escriba qué le gustaría ver.</div>';return;}
    if(modo==='editar'&&!fotoSel){res.innerHTML='<div class="msg">Elija primero una foto.</div>';return;}
    go.disabled=true;go.innerHTML='<span class="spin"></span>Creando… (unos 15 segundos)';res.innerHTML='';
    fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({modo:modo,texto:texto,foto:fotoSel,whatsapp:wa,correo:correo,propiedad:(modo==='editar'&&propSel?propSel.t:'')})})
     .then(function(r){return r.json()}).then(function(j){
       go.disabled=false;go.textContent='Crear otra';
       if(j.ok){
         var msgWa=encodeURIComponent(modo==='editar'&&propSel?('Hola, vi la propiedad "'+propSel.t+'" en su web y me interesa.'):('Hola, vi su web y busco una propiedad así: '+texto));
         res.innerHTML='<img src="'+j.imagen+'" alt="Imagen generada"><div class="tag">Toque la imagen para verla en grande.</div><div class="tag">Imagen ilustrativa. No es una foto real.</div>'+
          '<div class="acc"><a href="'+j.imagen+'" download="my-real-estate-ia.png">Descargar</a><a href="https://wa.me/'+WA_AGENCIA+'?text='+msgWa+'" target="_blank" rel="noopener">Me interesa</a></div>';
         res.querySelector('img').onclick=function(){abrirZoom(j.imagen);};
       } else if(j.error==='pregunta'){
         go.textContent='Crear imagen';
         mostrarPregunta(j,texto,res);
       } else if(j.error==='necesita_whatsapp'){
         res.innerHTML='<div class="msg">'+j.msg+'</div><div class="contacto"><input type="tel" class="cwa" placeholder="Su WhatsApp (8 dígitos)" value="'+wa+'"><div class="o">o</div><input type="email" class="cmail" placeholder="Su correo" value="'+correo.replace(/"/g,'')+'"><button class="go">Seguir</button></div>';
         res.querySelector('.go').onclick=function(){
           var v=res.querySelector('.cwa').value.replace(/\D/g,''), m=res.querySelector('.cmail').value.trim();
           var okWa=v.length>=8, okMail=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
           if(!okWa&&!okMail){res.querySelector('.o').textContent='Escriba un WhatsApp de 8 dígitos o un correo válido';return;}
           if(okWa){wa=v;try{localStorage.setItem('mreia_wa',v)}catch(e){}}
           if(okMail){correo=m;try{localStorage.setItem('mreia_correo',m)}catch(e){}}
           enviar();};
       } else { res.innerHTML='<div class="msg">'+(j.msg||'Algo falló, intente de nuevo.')+'</div>'; }
     }).catch(function(){go.disabled=false;go.textContent='Crear imagen';res.innerHTML='<div class="msg">No hay conexión. Intente de nuevo.</div>';});
  }
  pintar();
})();
