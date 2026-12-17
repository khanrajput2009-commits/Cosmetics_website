/* Motion layer. Everything here is decorative: content is complete without it. */
(function(){
  var d = document, root = d.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $$ = function(s){ return Array.prototype.slice.call(d.querySelectorAll(s)); };

  /* scroll reveals + counters */
  var io = 'IntersectionObserver' in window && new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      var c = e.target.querySelector('[data-count]') || (e.target.hasAttribute('data-count') ? e.target : null);
      if(c && !reduce){
        var end = +c.dataset.count, t0 = performance.now();
        (function step(t){ var k = Math.min(1,(t-t0)/1200); c.textContent = Math.round(end*(1-Math.pow(1-k,3))); if(k<1) requestAnimationFrame(step); })(t0);
      }
    });
  }, {threshold:.12});
  $$('.reveal').forEach(function(el){ io ? io.observe(el) : el.classList.add('in'); });

  /* progress bar, parallax, follow text, pour fill */
  var bar = d.querySelector('.progress'), para = $$('[data-speed]'), follow = $$('[data-follow]'), pour = $$('.pour'), queued = false;
  function onScroll(){
    queued = false;
    var y = scrollY, max = root.scrollHeight - innerHeight;
    if(bar) bar.style.transform = 'scaleX('+(max>0 ? y/max : 0)+')';
    if(reduce) return;
    if(innerWidth > 800) para.forEach(function(el){ var r = el.parentNode.getBoundingClientRect(); el.style.translate = '0 '+((r.top + r.height/2 - innerHeight/2) * -el.dataset.speed).toFixed(1)+'px'; });
    follow.forEach(function(el){ el.style.translate = ((+el.dataset.follow) * (y % 2400) - ((+el.dataset.follow)>0 ? 600 : 0))+'px 0'; });
    pour.forEach(function(el){ var r = el.getBoundingClientRect(); el.style.setProperty('--fill', Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.75))).toFixed(3)); });
  }
  addEventListener('scroll', function(){ if(!queued){ queued = true; requestAnimationFrame(onScroll); } }, {passive:true});
  onScroll();

  if(reduce) return;

  /* pond ripple */
  d.addEventListener('pointerdown', function(e){
    var host = e.target.closest('[data-ripple], .btn'); if(!host) return;
    var r = host.getBoundingClientRect(), s = d.createElement('i');
    s.className = 'ripple'; s.style.left = (e.clientX-r.left)+'px'; s.style.top = (e.clientY-r.top)+'px';
    host.appendChild(s); setTimeout(function(){ s.remove(); }, 900);
  });

  /* particles in the laboratory section */
  $$('.particles').forEach(function(p){
    for(var i=0, n = innerWidth<700 ? 10 : 24; i<n; i++){
      var s = d.createElement('i');
      s.style.cssText = 'left:'+(Math.random()*100)+'%;--s:'+(3+Math.random()*7)+'px;--t:'+(9+Math.random()*12)+'s;--w:'+(-Math.random()*20)+'s';
      p.appendChild(s);
    }
  });
  if(!fine) return;

  /* 3D tilt + magnetic buttons */
  d.addEventListener('pointermove', function(e){
    var t = e.target.closest('.tilt');
    if(t){ var r = t.getBoundingClientRect(), x = (e.clientX-r.left)/r.width-.5, y = (e.clientY-r.top)/r.height-.5;
      t.style.transform = 'perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*8)+'deg) translateY(-4px)';
      t.style.setProperty('--mx',(x+.5)*100+'%'); t.style.setProperty('--my',(y+.5)*100+'%'); }
    var m = e.target.closest('.magnetic');
    if(m){ var q = m.getBoundingClientRect(); m.style.translate = ((e.clientX-q.left-q.width/2)*.18)+'px '+((e.clientY-q.top-q.height/2)*.3)+'px'; }
  });
  d.addEventListener('pointerout', function(e){
    var t = e.target.closest('.tilt, .magnetic');
    if(t && !t.contains(e.relatedTarget)){ t.style.transform = ''; t.style.translate = ''; }
  });

  /* gold cursor ring */
  var cur = d.createElement('div'); cur.className = 'cursor'; cur.setAttribute('aria-hidden','true'); d.body.appendChild(cur);
  addEventListener('pointermove', function(e){ cur.style.translate = e.clientX+'px '+e.clientY+'px'; cur.classList.add('on'); cur.classList.toggle('big', !!e.target.closest('a,button')); });
  d.addEventListener('mouseleave', function(){ cur.classList.remove('on'); });

  /* photo trail */
  $$('[data-trail]').forEach(function(box){
    var imgs = box.dataset.trail.split(','), n = 0, lx = 0, ly = 0;
    box.addEventListener('pointermove', function(e){
      if(Math.hypot(e.clientX-lx, e.clientY-ly) < 90) return;
      lx = e.clientX; ly = e.clientY;
      var r = box.getBoundingClientRect(), im = new Image();
      im.src = 'assets/images/products/'+imgs[n++ % imgs.length]+'.webp'; im.alt=''; im.className = 'trail';
      im.style.left = (e.clientX-r.left)+'px'; im.style.top = (e.clientY-r.top)+'px';
      box.appendChild(im); setTimeout(function(){ im.remove(); }, 1000);
    });
  });
})();
