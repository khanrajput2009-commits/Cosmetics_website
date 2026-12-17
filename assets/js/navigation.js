(function(){
  var d = document, page = (location.pathname.split('/').pop() || 'index.html');
  var links = d.querySelectorAll('.nav a[href], .chips a[href]');
  links.forEach(function(a){
    var h = a.getAttribute('href');
    if(h === page){ a.classList.add('active'); a.setAttribute('aria-current','page'); }
  });
  var chips = d.querySelector('.chips-scroll'), on = chips && chips.querySelector('.active');
  if(on) chips.scrollLeft = on.offsetLeft - chips.clientWidth/2 + on.offsetWidth/2;
  function edges(){
    if(!chips) return;
    var w = chips.parentNode;
    w.classList.toggle('more-l', chips.scrollLeft > 4);
    w.classList.toggle('more-r', chips.scrollLeft + chips.clientWidth < chips.scrollWidth - 4);
  }
  if(chips){ chips.addEventListener('scroll', edges, {passive:true}); window.addEventListener('resize', edges); edges(); }

  /* section indicator on the home page */
  if(page === 'index.html' && 'IntersectionObserver' in window){
    var map = {top:'index.html', about:'about.html', categories:'products.html', services:'services.html', why:'about.html#why', workflow:'services.html#workflow', experience:'experience.html', faq:'faq.html', contact:'contact.html'};
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var target = map[e.target.id];
        links.forEach(function(a){ var m = a.getAttribute('href') === target; a.classList.toggle('active', m); });
        var c = chips && chips.querySelector('.active');
        if(c && chips.offsetParent) chips.scrollTo({left:c.offsetLeft - chips.clientWidth/2 + c.offsetWidth/2, behavior:'smooth'});
      });
    }, {rootMargin:'-45% 0px -50% 0px'});
    Object.keys(map).forEach(function(id){ var s = d.getElementById(id); if(s) io.observe(s); });
  }
  d.addEventListener('keydown', function(e){ if(e.key==='Escape' && d.activeElement && d.activeElement.closest('.drop')) d.activeElement.blur(); });
})();
