(function(){
  var f = document.getElementById('finder'); if(!f) return;
  var S = JAStore, out = document.getElementById('finder-out'), cat = f.elements.category, prod = f.elements.product;
  function options(){
    prod.innerHTML = '<option value="">Not sure yet</option>' + JA_PRODUCTS.filter(function(p){ return !cat.value || p.cat===cat.value; })
      .map(function(p){ return '<option value="'+p.id+'">'+JA.esc(p.name)+'</option>'; }).join('');
  }
  function values(){ var o = {}; new FormData(f).forEach(function(v,k){ o[k] = String(v).trim(); }); return o; }
  var saved = S.get('finder',{});
  if(saved.category) cat.value = saved.category;
  options();
  Object.keys(saved).forEach(function(k){ if(f.elements[k]) f.elements[k].value = saved[k]; });
  cat.addEventListener('change', options);
  f.addEventListener('input', function(){ S.set('finder', values()); });
  f.addEventListener('reset', function(){ S.del('finder'); out.innerHTML = ''; setTimeout(options); });
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var v = values(); S.set('finder', v);
    var words = (v.requirements+' '+v.texture+' '+v.ingredients).toLowerCase();
    var picked = v.product ? [JA.byId(v.product)] : JA_PRODUCTS.map(function(p){
      var score = (v.category && p.cat===v.category) ? 5 : 0;
      words.split(/\W+/).forEach(function(w){ if(w.length>3 && (p.name+' '+p.text).toLowerCase().indexOf(w)>-1) score += 2; });
      return {p:p, s:score};
    }).filter(function(x){return x.s>0;}).sort(function(a,b){return b.s-a.s;}).slice(0,3).map(function(x){return x.p;});
    var sv = [0];
    [[/improve|fix|problem|stability|separat/,2],[/match|same as|reference|copy|benchmark/,3],[/shade|colou?r|texture|matte|gloss/,4],[/alternative|replace|unavailable/,5],[/cost|cheap|budget|price/,6],[/stab|compat|shelf/,7]]
      .forEach(function(r){ if(r[0].test((words+' '+v.quality+' '+v.budget).toLowerCase())) sv.push(r[1]); });
    if(v.texture && sv.indexOf(4)<0) sv.push(4);
    if(v.budget && sv.indexOf(6)<0) sv.push(6);
    if(sv.length<3) sv.push(8);
    out.innerHTML = '<h3>Suggested for you</h3>' + (picked.length ? '<div class="grid">'+picked.map(JA.card).join('')+'</div>' : '<p>Choose a category or describe your requirement to see product matches.</p>') +
      '<h4>Relevant services</h4><ul class="ticks">'+sv.slice(0,4).map(function(i){ return '<li><button type="button" class="link" data-service="'+i+'">'+JA.esc(JA_SERVICES[i][1])+'</button></li>'; }).join('')+'</ul>'+
      '<button type="button" class="btn" id="finder-go">Continue to inquiry</button>';
    JA.$$('.reveal',out).forEach(function(x){ x.classList.add('in'); });
    document.getElementById('finder-go').addEventListener('click', function(){
      var p = v.product ? JA.byId(v.product) : picked[0];
      JAInquiry.open({ category: v.category || (p && p.cat) || '', product: p ? p.name : '', description: v.requirements,
        ingredients: v.ingredients, packaging: v.packaging, budget: v.budget, quality: v.quality, instructions: v.texture ? 'Preferred texture: '+v.texture : '' });
    });
    out.scrollIntoView({behavior:'smooth', block:'nearest'});
  });
})();
