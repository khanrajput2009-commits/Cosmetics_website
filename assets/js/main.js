/* Shared helpers, product cards, detail modals, showcase, FAQ, cookies. */
(function(){
  var d = document, S = window.JAStore, ROOT = 'assets/images/products/';
  var $ = function(s,c){ return (c||d).querySelector(s); }, $$ = function(s,c){ return Array.prototype.slice.call((c||d).querySelectorAll(s)); };
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function catName(id){ var c = JA_CATEGORIES.filter(function(x){return x.id===id;})[0]; return c ? c.name : ''; }
  function byId(id){ return JA_PRODUCTS.filter(function(p){return p.id===id;})[0]; }
  function media(p, lazy){
    return p.img ? '<img src="'+ROOT+p.img+'.webp" alt="'+esc(p.name)+' – '+esc(catName(p.cat))+' formulation example" '+(lazy===false?'':'loading="lazy" ')+'width="600" height="600">'
      : '<span class="nophoto"><svg aria-hidden="true"><use href="#i-flask"/></svg><em>Photo coming soon</em></span>';
  }
  /* ---------- modal ---------- */
  var stack = [];
  function openModal(html, label, cls){
    var m = d.createElement('div'); m.className = 'modal '+(cls||'');
    m.innerHTML = '<div class="modal-box" role="dialog" aria-modal="true" aria-label="'+esc(label)+'"><button type="button" class="modal-x" aria-label="Close">×</button>'+html+'</div>';
    d.body.appendChild(m); d.body.classList.add('locked');
    var last = d.activeElement;
    stack.push({el:m, last:last});
    requestAnimationFrame(function(){ m.classList.add('open'); $('.modal-x',m).focus(); });
    m.addEventListener('click', function(e){ if(e.target===m || e.target.closest('.modal-x')) closeModal(); });
    return m;
  }
  function closeModal(){
    var t = stack.pop(); if(!t) return;
    t.el.classList.remove('open'); setTimeout(function(){ t.el.remove(); }, 250);
    if(!stack.length) d.body.classList.remove('locked');
    if(t.last && t.last.focus) t.last.focus();
  }
  d.addEventListener('keydown', function(e){
    var t = stack[stack.length-1]; if(!t) return;
    if(e.key==='Escape') return closeModal();
    if(e.key==='Tab'){
      var f = $$('button,a[href],input,select,textarea', t.el).filter(function(x){return !x.disabled && x.offsetParent;});
      if(!f.length) return;
      if(e.shiftKey && d.activeElement===f[0]){ e.preventDefault(); f[f.length-1].focus(); }
      else if(!e.shiftKey && d.activeElement===f[f.length-1]){ e.preventDefault(); f[0].focus(); }
    }
  });
  window.JA = {$:$, $$:$$, esc:esc, catName:catName, byId:byId, media:media, openModal:openModal, closeModal:closeModal};

  /* ---------- cards ---------- */
  function card(p){
    return '<article class="card reveal tilt" data-cat="'+p.cat+'"><button type="button" class="card-img" data-view="'+p.id+'" aria-label="View '+esc(p.name)+'">'+media(p)+'</button>'+
      '<div class="card-body"><h3>'+esc(p.name)+'</h3><p>'+esc(p.text)+'</p><div class="card-actions">'+
      '<button type="button" class="link" data-view="'+p.id+'">View Details</button><button type="button" class="btn small" data-inquire="'+p.id+'">Order Now</button></div></div></article>';
  }
  window.JA.card = card;
  $$('[data-products]').forEach(function(g){
    var ids = g.getAttribute('data-products');
    var list = ids==='all' ? JA_PRODUCTS : ids.split(',').map(byId).filter(Boolean);
    g.innerHTML = list.map(card).join('');
  });
  var filters = $('#filters');
  if(filters){
    var apply = function(cat){
      $$('button',filters).forEach(function(b){ b.setAttribute('aria-pressed', b.dataset.filter===cat); });
      $$('[data-products="all"] .card').forEach(function(c){ c.hidden = cat!=='all' && c.dataset.cat!==cat; c.classList.add('in'); });
      S.set('filter', cat);
    };
    filters.addEventListener('click', function(e){ var b = e.target.closest('button'); if(b) apply(b.dataset.filter); });
    var fromHash = function(){ var h = location.hash.slice(1); return JA_CATEGORIES.some(function(c){return c.id===h;}) ? h : null; };
    apply(fromHash() || S.get('filter','all'));
    window.addEventListener('hashchange', function(){ if(fromHash()) apply(fromHash()); });
  }
  var sv = $('[data-services]');
  if(sv) sv.innerHTML = JA_SERVICES.map(function(s,i){
    return '<article class="svc reveal"><svg aria-hidden="true"><use href="#i-'+s[0]+'"/></svg><h3>'+esc(s[1])+'</h3><p>'+esc(s[2])+'</p>'+
      '<div class="card-actions"><button type="button" class="link" data-service="'+i+'">Learn More</button><button type="button" class="link gold" data-inquire-service="'+i+'">Start Your Project</button></div></article>';
  }).join('');

  function recent(){
    var box = $('#recent'); if(!box) return;
    var list = S.get('recent',[]).map(byId).filter(Boolean);
    box.hidden = !list.length;
    $('.recent-row',box).innerHTML = list.map(function(p){ return '<button type="button" data-view="'+p.id+'">'+media(p)+'<span>'+esc(p.name)+'</span></button>'; }).join('');
  }
  recent();

  d.addEventListener('click', function(e){
    var v = e.target.closest('[data-view]');
    if(v){
      var p = byId(v.dataset.view); if(!p) return;
      var r = S.get('recent',[]).filter(function(x){return x!==p.id;}); r.unshift(p.id); S.set('recent', r.slice(0,6)); recent();
      openModal('<div class="pm"><div class="pm-img">'+media(p,false)+'</div><div class="pm-body"><p class="eyebrow">'+esc(catName(p.cat))+'</p><h2>'+esc(p.name)+'</h2><p>'+esc(p.text)+'</p>'+
        '<p class="note">Consultancy covers formulation development. Manufacturing and bulk supply are not included.</p>'+
        '<button type="button" class="btn" data-inquire="'+p.id+'">Send Inquiry</button></div></div>', p.name, 'wide');
      return;
    }
    var s = e.target.closest('[data-service]');
    if(s){
      var x = JA_SERVICES[+s.dataset.service];
      openModal('<div class="sm"><p class="eyebrow">Formulation service</p><h2>'+esc(x[1])+'</h2><p>'+esc(x[2])+'</p><ul class="ticks">'+x[3].map(function(t){return '<li>'+esc(t)+'</li>';}).join('')+
        '</ul><button type="button" class="btn" data-inquire-service="'+s.dataset.service+'">Start Your Project</button></div>', x[1]);
    }
  });

  /* ---------- 3D ring showcase ---------- */
  var ring = $('#ring');
  if(ring){
    var items = (ring.dataset.items||'').split(',').map(byId).filter(Boolean), n = items.length, angle = 0, drag = null, idle = 0, seen = false;
    ring.innerHTML = items.map(function(p,i){ return '<button type="button" class="face" data-view="'+p.id+'" style="--i:'+i+';--n:'+n+'">'+media(p)+'<span>'+esc(p.name)+'</span></button>'; }).join('');
    var draw = function(){ ring.style.transform = 'translateZ(calc(var(--r) * -1)) rotateY('+angle+'deg)'; };
    var stage = ring.parentNode, moved = 0, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    stage.addEventListener('pointerdown', function(e){ drag = e.clientX; moved = 0; });
    window.addEventListener('pointermove', function(e){ if(drag===null) return; var dx = e.clientX-drag; drag = e.clientX; moved += Math.abs(dx); angle += dx*0.35; idle = Date.now(); draw(); });
    window.addEventListener('pointerup', function(){ drag = null; });
    window.addEventListener('pointercancel', function(){ drag = null; });
    stage.addEventListener('click', function(e){ if(moved>8){ e.stopPropagation(); e.preventDefault(); } }, true);
    $$('[data-rot]').forEach(function(b){ b.addEventListener('click', function(){ angle = Math.round(angle/(360/n))*(360/n) + (+b.dataset.rot)*(360/n); idle = Date.now(); draw(); }); });
    ring.addEventListener('focusin', function(e){ if(!e.target.matches(':focus-visible')) return; var i = $$('.face',ring).indexOf(e.target); angle = -i*360/n; idle = Date.now()+1e7; draw(); });
    ring.addEventListener('focusout', function(){ idle = Date.now(); });
    new IntersectionObserver(function(es){ seen = es[0].isIntersecting; }).observe(stage);
    if(!reduce) setInterval(function(){ if(seen && drag===null && !stack.length && Date.now()-idle>2500){ angle -= 0.25; draw(); } }, 33);
    draw();
  }

  /* ---------- shade book (page flip) ---------- */
  var book = $('#book');
  if(book){
    var pages = $$('.leaf',book), at = 0;
    var show = function(){
      pages.forEach(function(p,i){ p.classList.toggle('turned', i<at); p.style.zIndex = i<at ? i : pages.length-i; p.setAttribute('aria-hidden', i!==at); });
    };
    $$('[data-page]').forEach(function(b){ b.addEventListener('click', function(){ at = (at+(+b.dataset.page)+pages.length)%pages.length; show(); }); });
    show();
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(function(){ at = (at+1)%pages.length; show(); }, 3800);
  }
  /* ---------- testimonial placeholder carousel ---------- */
  var car = $('#testimonials');
  if(car){
    var track = $('.track',car);
    $$('[data-slide]',car).forEach(function(b){ b.addEventListener('click', function(){ track.scrollBy({left:(+b.dataset.slide)*track.firstElementChild.offsetWidth, behavior:'smooth'}); }); });
  }
  /* ---------- storage notice ---------- */
  if(!S.get('cookie',null)){
    var c = d.createElement('div'); c.className = 'cookie'; c.setAttribute('role','region'); c.setAttribute('aria-label','Storage preferences');
    c.innerHTML = '<p>This site saves drafts and preferences in your browser only. No tracking cookies. <a href="privacy-policy.html">Privacy</a></p><div><button type="button" class="btn small" data-c="all">Allow</button><button type="button" class="link" data-c="none">Don’t save</button></div>';
    d.body.appendChild(c);
    c.addEventListener('click', function(e){
      var b = e.target.closest('[data-c]'); if(!b) return;
      if(b.dataset.c==='none'){ ['draft','recent','finder','filter','chat'].forEach(S.del); }
      S.set('cookie', b.dataset.c); c.remove();
    });
  }
  var set = S.set; S.set = function(k,v){ if(k!=='cookie' && S.get('cookie',null)==='none') return; set.call(S,k,v); };
  var y = $('#year'); if(y) y.textContent = new Date().getFullYear();
})();
