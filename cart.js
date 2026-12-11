(function(){
var WA='56952307594';
var KEY='efora_cart_v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return []}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart))}catch(e){}}
var cart=load();
function num(t){return parseInt(String(t).replace(/[^\d]/g,''),10)||0}
function fmt(n){return '$'+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')}
function el(tag,attrs,html){var e=document.createElement(tag);for(var k in (attrs||{}))e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}
var css=`
.cbtn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:999px;background:#2A211C;color:#FAF6F1;font:600 14px Inter,system-ui,sans-serif;border:0;cursor:pointer}
.cbtn:active{transform:scale(.97)}
.wa-small{min-height:36px!important;padding:0 12px!important;font-size:12px!important;background:transparent!important;color:#1A7F47!important;border:1px solid #1A7F47!important}
#cfab{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;align-items:center;gap:10px;background:#1A7F47;color:#fff;border:0;border-radius:999px;padding:14px 20px;font:600 15px Inter,system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);cursor:pointer}
#cfab b{background:#fff;color:#1A7F47;border-radius:999px;min-width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;padding:0 6px}
#cfab.bump{animation:bump .35s}
@keyframes bump{50%{transform:scale(1.12)}}
.cov{position:fixed;inset:0;background:rgba(42,33,28,.45);z-index:60;display:none}
.cov.on{display:block}
.csheet{position:fixed;left:0;right:0;bottom:0;max-height:88vh;overflow:auto;background:#FAF6F1;border-radius:22px 22px 0 0;z-index:61;padding:22px 20px 28px;font-family:Inter,system-ui,sans-serif;color:#2A211C;transform:translateY(105%);transition:transform .25s}
.csheet.on{transform:none}
@media(min-width:700px){.csheet{left:auto;right:20px;bottom:20px;width:420px;border-radius:22px;max-height:84vh}}
.csheet h3{margin:0 0 4px;font:600 28px 'Cormorant Garamond',Georgia,serif}
.cx{position:absolute;top:14px;right:16px;border:0;background:#EDE3D8;border-radius:50%;width:34px;height:34px;font-size:18px;cursor:pointer}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}
.chip{border:1px solid #CDBFB3;background:#fff;border-radius:999px;padding:8px 14px;font-size:14px;cursor:pointer}
.chip.sel{background:#2A211C;color:#FAF6F1;border-color:#2A211C}
.lbl{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#A4553A;font-weight:600}
.qty{display:inline-flex;align-items:center;border:1px solid #CDBFB3;border-radius:999px;overflow:hidden;background:#fff}
.qty button{border:0;background:none;width:34px;height:34px;font-size:18px;cursor:pointer}
.qty span{min-width:24px;text-align:center;font-weight:600}
.cline{display:flex;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #E6D9CB}
.cline img{width:56px;height:70px;object-fit:cover;border-radius:10px;background:#EFE6DC}
.cline .n{font-weight:600;font-size:14px}
.cline .v{font-size:12px;color:#65574E}
.cline .p{font-size:14px;font-weight:600;margin-top:4px}
.crm{border:0;background:none;color:#A4553A;font-size:12px;cursor:pointer;text-decoration:underline}
.ctot{display:flex;justify-content:space-between;align-items:baseline;margin:16px 0 6px;font-size:16px}
.ctot b{font:600 30px 'Cormorant Garamond',Georgia,serif}
.cin{width:100%;box-sizing:border-box;border:1px solid #CDBFB3;border-radius:12px;padding:12px;font:15px Inter,system-ui,sans-serif;margin:6px 0;background:#fff}
.cgo{width:100%;min-height:52px;border:0;border-radius:999px;background:#1A7F47;color:#fff;font:600 16px Inter,system-ui,sans-serif;cursor:pointer;margin-top:10px}
.cnote{font-size:12px;color:#65574E;margin-top:8px;line-height:1.4}
.cempty{padding:30px 0;text-align:center;color:#65574E}
.ctoast{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);background:#2A211C;color:#FAF6F1;padding:10px 18px;border-radius:999px;font:600 14px Inter,system-ui,sans-serif;z-index:70;opacity:0;transition:opacity .2s;pointer-events:none}
.ctoast.on{opacity:1}
`;
document.head.appendChild(el('style',{},css));
var ov=el('div',{class:'cov'});document.body.appendChild(ov);
var sheet=el('div',{class:'csheet',role:'dialog','aria-modal':'true'});document.body.appendChild(sheet);
var fab=el('button',{id:'cfab','aria-label':'Ver carrito'},'🛍️ Mi pedido <b>0</b>');document.body.appendChild(fab);
var toast=el('div',{class:'ctoast'});document.body.appendChild(toast);
function showToast(t){toast.textContent=t;toast.classList.add('on');setTimeout(function(){toast.classList.remove('on')},1600)}
function close(){sheet.classList.remove('on');ov.classList.remove('on')}
ov.onclick=close;
function open(html){sheet.innerHTML='<button class="cx" aria-label="Cerrar">×</button>'+html;sheet.querySelector('.cx').onclick=close;sheet.classList.add('on');ov.classList.add('on');sheet.scrollTop=0}
function count(){return cart.reduce(function(a,i){return a+i.q},0)}
function total(){return cart.reduce(function(a,i){return a+i.q*i.p},0)}
function refresh(){fab.querySelector('b').textContent=count();fab.style.display=count()?'flex':'flex';save()}
function addItem(it){var k=it.n+'|'+(it.c||'')+'|'+(it.t||'');var f=cart.find(function(x){return x.k===k});if(f)f.q+=it.q;else{it.k=k;cart.push(it)}refresh();fab.classList.remove('bump');void fab.offsetWidth;fab.classList.add('bump');showToast('Agregado al pedido ✓')}
function picker(prod){
  var html='<div class="lbl">'+(prod.tag||'Agregar')+'</div><h3>'+prod.n+'</h3><div style="font:600 24px \'Cormorant Garamond\',Georgia,serif;margin-bottom:10px">'+fmt(prod.p)+'</div>';
  if(prod.colors.length>1){html+='<div class="lbl">Color</div><div class="chips" data-g="c">'+prod.colors.map(function(c){return '<button class="chip">'+c+'</button>'}).join('')+'</div>'}
  if(prod.tallas.length){html+='<div class="lbl">Talla</div><div class="chips" data-g="t">'+prod.tallas.map(function(c){return '<button class="chip">'+c+'</button>'}).join('')+'</div>'}
  html+='<div class="lbl">Cantidad</div><div style="margin:8px 0 16px"><span class="qty"><button data-d="-1">−</button><span id="pq">1</span><button data-d="1">+</button></span></div>';
  html+='<button class="cgo" id="padd" style="background:#2A211C">Agregar al pedido</button><div class="cnote" id="pmsg"></div>';
  open(html);
  var sel={c:prod.colors.length===1?prod.colors[0]:'',t:''},q=1;
  sheet.querySelectorAll('.chips').forEach(function(g){g.querySelectorAll('.chip').forEach(function(b){b.onclick=function(){g.querySelectorAll('.chip').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');sel[g.dataset.g]=b.textContent}})});
  sheet.querySelectorAll('.qty button').forEach(function(b){b.onclick=function(){q=Math.max(1,q+(+b.dataset.d));sheet.querySelector('#pq').textContent=q}});
  sheet.querySelector('#padd').onclick=function(){
    if(prod.colors.length>1&&!sel.c){sheet.querySelector('#pmsg').textContent='Elige un color 🙂';return}
    if(prod.tallas.length&&!sel.t){sheet.querySelector('#pmsg').textContent='Elige una talla 🙂';return}
    addItem({n:prod.n,p:prod.p,c:sel.c,t:sel.t,q:q,img:prod.img});close()}
}
function showCart(){
  if(!cart.length){open('<h3>Mi pedido</h3><div class="cempty">Tu pedido está vacío.<br>Toca <b>Agregar al pedido</b> en las piezas que te gusten.</div>');return}
  var html='<h3>Mi pedido</h3>'+cart.map(function(i,ix){return '<div class="cline">'+(i.img?'<img src="'+i.img+'" alt="">':'')+'<div style="flex:1"><div class="n">'+i.n+'</div><div class="v">'+[i.c,i.t?('Talla '+i.t):''].filter(Boolean).join(' · ')+'</div><div class="p">'+fmt(i.p*i.q)+'</div></div><div style="text-align:right"><span class="qty"><button data-i="'+ix+'" data-d="-1">−</button><span>'+i.q+'</span><button data-i="'+ix+'" data-d="1">+</button></span><br><button class="crm" data-r="'+ix+'">Quitar</button></div></div>'}).join('');
  html+='<div class="ctot"><span>Total productos</span><b>'+fmt(total())+'</b></div>';
  html+='<div class="cnote" style="margin-bottom:10px">El envío y las promociones se confirman por WhatsApp.</div>';
  html+='<input class="cin" id="cname" placeholder="Tu nombre"><input class="cin" id="ccom" placeholder="Comuna de despacho (o retiro)">';
  html+='<a class="cgo" id="cgo" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Finalizar pedido por WhatsApp</a><div class="cnote">Se abrirá WhatsApp con tu pedido listo para enviar.</div>';
  open(html);
  try{sheet.querySelector('#cname').value=localStorage.getItem('efora_nm')||'';sheet.querySelector('#ccom').value=localStorage.getItem('efora_cm')||''}catch(e){}
  sheet.querySelectorAll('.qty button').forEach(function(b){b.onclick=function(){var it=cart[+b.dataset.i];it.q+=(+b.dataset.d);if(it.q<1)cart.splice(+b.dataset.i,1);refresh();showCart()}});
  sheet.querySelectorAll('.crm').forEach(function(b){b.onclick=function(){cart.splice(+b.dataset.r,1);refresh();showCart()}});
  function build(){
    var nm=sheet.querySelector('#cname').value.trim(),cm=sheet.querySelector('#ccom').value.trim();
    try{localStorage.setItem('efora_nm',nm);localStorage.setItem('efora_cm',cm)}catch(e){}
    var L=['Hola Efora & Co 👋 Quiero hacer este pedido:',''];
    cart.forEach(function(i){var v=[i.c,i.t?('Talla '+i.t):''].filter(Boolean);L.push('• '+i.q+' x '+i.n+(v.length?' ('+v.join(', ')+')':'')+' — '+fmt(i.p*i.q))});
    L.push('','Total productos: '+fmt(total()));
    if(nm)L.push('Nombre: '+nm); if(cm)L.push('Comuna: '+cm);
    L.push('','¿Me confirmas disponibilidad, envío y forma de pago? 😊');
    sheet.querySelector('#cgo').href='https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));
  }
  build();
  sheet.querySelector('#cname').oninput=build; sheet.querySelector('#ccom').oninput=build;
}
fab.onclick=showCart;
// wire products
var PR=/^\$\d{1,3}(\.\d{3})+$/;
document.querySelectorAll('a[href*="wa.me/'+WA+'?text="]').forEach(function(a){
  var box=a.closest('article.pc');var n,p=0,colors=[],tallas=[],img='',tag='';
  if(box){
    var h=box.querySelector('h4');if(!h)return;n=h.textContent.trim();
    var ps=box.querySelector('.bot span');p=num(ps&&ps.textContent);
    var t=box.querySelector('.pi > span');tag=t?t.textContent.trim():'';
    var im=box.querySelector('img.s');img=im?im.getAttribute('src'):'';
    box.querySelectorAll('.pi > p').forEach(function(pp){var tx=pp.textContent;if(/·/.test(tx)&&!colors.length&&pp.previousElementSibling&&pp.previousElementSibling.tagName==='DIV'){var parts=tx.split(' · ');colors=parts[0].split(/,\s*/).map(function(s){return s.trim()}).filter(Boolean);var m=tx.match(/Tallas?\s+([A-Z0-9 ·/]+)/);if(m)tallas=m[1].split('·').map(function(s){return s.trim()}).filter(Boolean)}});
    if(colors.length===1&&/plata|oro|acero|fant|hecho|laminado|925/i.test(colors[0])&&colors[0]===tag)colors=[];
  }else{
    box=a.parentElement;var st=box.querySelector('strong');if(!st)return;n=st.textContent.trim();
    box.querySelectorAll('span').forEach(function(s){if(PR.test(s.textContent.trim()))p=num(s.textContent)});tag='Set';
  }
  if(!p)return;
  var b=el('button',{class:'cbtn',type:'button'},'Agregar al pedido');
  b.onclick=function(){picker({n:n,p:p,colors:colors,tallas:tallas,img:img,tag:tag})};
  if(!box.matches('article.pc')){b.style.background='#FAF6F1';b.style.color='#2A211C';}
  a.parentNode.insertBefore(b,a);
  a.classList.add('wa-small');a.textContent='Consultar';
});
refresh();
})();
