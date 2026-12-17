/* Multi-step inquiry: validate, review, then send by online form, WhatsApp or email. */
(function(){
  var S = JAStore, V = JAValidate, C = JA_CONFIG, esc = JA.esc;
  var LABELS = [['name','Name'],['whatsapp','WhatsApp'],['email','Email'],['country','Country'],['category','Product category'],['product','Product name'],['description','Project description'],
    ['quantity','Required quantity'],['budget','Target budget'],['ingredients','Preferred ingredients'],['packaging','Packaging requirements'],['quality','Target quality'],['instructions','Additional instructions']];
  function field(n,label,o){
    o = o||{};
    var req = o.req ? ' <b aria-hidden="true">*</b>' : ' <small>optional</small>', attrs = 'id="q-'+n+'" name="'+n+'"'+(o.req?' required':'')+' aria-describedby="e-'+n+'" maxlength="'+(o.max||160)+'"';
    var el = o.area ? '<textarea '+attrs+' rows="'+(o.rows||3)+'"></textarea>' : o.options ? '<select '+attrs+'><option value="">Choose…</option>'+o.options.map(function(x){return '<option value="'+x[0]+'">'+esc(x[1])+'</option>';}).join('')+'</select>'
      : '<input '+attrs+' type="'+(o.type||'text')+'" autocomplete="'+(o.auto||'off')+'">';
    return '<div class="field'+(o.wide?' wide':'')+'"><label for="q-'+n+'">'+label+req+'</label>'+el+'<span class="err" id="e-'+n+'" aria-live="polite"></span></div>';
  }
  function reference(){
    var t = new Date(), r = Math.random().toString(36).slice(2,6).toUpperCase();
    return 'JA-'+t.getFullYear()+('0'+(t.getMonth()+1)).slice(-2)+('0'+t.getDate()).slice(-2)+'-'+r;
  }
  function open(pre){
    if(document.querySelector(".modal.open.inq")) return;
    var draft = S.get('draft',{}), data = {}, k;
    for(k in draft) data[k] = draft[k];
    for(k in (pre||{})) if(pre[k]) data[k] = pre[k];
    var cats = JA_CATEGORIES.map(function(c){return [c.id,c.name];}).concat([['other','Other / Service inquiry']]);
    var m = JA.openModal(
      '<div class="iq"><p class="eyebrow">Start your project</p><h2>Project inquiry</h2><ol class="steps"><li>You</li><li>Project</li><li>Review</li></ol>'+
      '<form novalidate>'+
      '<fieldset data-step="0"><legend class="sr">Your details</legend>'+field('name','Your name',{req:1,auto:'name'})+field('whatsapp','WhatsApp number',{req:1,type:'tel',auto:'tel'})+field('email','Email address',{req:1,type:'email',auto:'email'})+field('country','Country',{req:1,auto:'country-name'})+'</fieldset>'+
      '<fieldset data-step="1" hidden><legend class="sr">Your project</legend>'+field('category','Product category',{req:1,options:cats})+field('product','Product name',{req:1})+field('description','Project description',{req:1,area:1,wide:1,max:1200,rows:4})+
        '<details class="wide"><summary>Add optional details</summary><div class="fields">'+field('quantity','Required quantity')+field('budget','Target budget')+field('ingredients','Preferred ingredients',{max:300})+field('packaging','Packaging requirements',{max:300})+field('quality','Target quality')+field('instructions','Additional instructions',{area:1,wide:1,max:600})+'</div></details></fieldset>'+
      '<fieldset data-step="2" hidden><legend class="sr">Review</legend><dl class="review wide"></dl><p class="note wide">Development consultancy only. Manufacturing and bulk delivery are not included.</p></fieldset>'+
      '<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">'+
      '<p class="status" role="status"></p>'+
      '<div class="iq-nav"><button type="button" class="link" data-back hidden>← Back</button><button type="button" class="link" data-clear>Clear draft</button><button type="submit" class="btn">Continue</button></div>'+
      '<div class="send" hidden>'+(C.inquiryEndpoint?'<button type="button" class="btn" data-send="online">Submit inquiry</button>':'')+'<button type="button" class="btn wa" data-send="whatsapp">Send on WhatsApp</button><button type="button" class="btn ghost" data-send="email">Send by email</button><button type="button" class="btn ghost" data-send="gmail">Send with Gmail</button></div>'+
      '</form></div>', 'Project inquiry', 'inq');
    var f = m.querySelector('form'), step = 0, ref = reference(), busy = false, status = f.querySelector('.status');
    Object.keys(data).forEach(function(n){ if(f.elements[n] && n!=='website') f.elements[n].value = data[n]; });
    function values(){ var o = {}; LABELS.forEach(function(l){ o[l[0]] = f.elements[l[0]].value.trim(); }); return o; }
    function go(s){
      step = s;
      f.querySelectorAll('fieldset').forEach(function(x,i){ x.hidden = i!==s; });
      m.querySelectorAll('.steps li').forEach(function(x,i){ x.className = i===s?'on':i<s?'done':''; });
      f.querySelector('[data-back]').hidden = s===0;
      f.querySelector('[type=submit]').hidden = s===2;
      f.querySelector('.send').hidden = s!==2;
      status.textContent = '';
      if(s===2){
        var v = values();
        f.querySelector('.review').innerHTML = LABELS.filter(function(l){return v[l[0]];}).map(function(l){
          return '<div><dt>'+l[1]+'</dt><dd>'+esc(l[0]==='category' ? (JA.catName(v.category)||'Other / Service inquiry') : v[l[0]])+'</dd></div>';
        }).join('');
      }
      m.querySelector('.modal-box').scrollTop = 0;
    }
    function valid(){
      var bad = null;
      f.querySelectorAll('fieldset')[step].querySelectorAll('[required]').forEach(function(el){ if(!V.field(el) && !bad) bad = el; });
      if(bad) bad.focus();
      return !bad;
    }
    f.addEventListener('input', function(e){ if(e.target.closest('.field.bad')) V.field(e.target); S.set('draft', values()); });
    f.addEventListener('focusout', function(e){ if(e.target.required && e.target.value) V.field(e.target); });
    f.addEventListener('submit', function(e){ e.preventDefault(); if(step<2 && valid()) go(step+1); });
    f.querySelector('[data-back]').addEventListener('click', function(){ go(step-1); });
    f.querySelector('[data-clear]').addEventListener('click', function(){ S.del('draft'); f.reset(); go(0); status.textContent = 'Draft cleared.'; });
    function message(){
      var v = values();
      return '*New Project Inquiry*\nRef: '+ref+'\n\n'+LABELS.filter(function(l){return v[l[0]];}).map(function(l){
        return l[1]+': '+(l[0]==='category' ? (JA.catName(v.category)||'Other / Service inquiry') : v[l[0]]);
      }).join('\n')+'\n\nSent from the Jawwad Ahmed website.';
    }
    function done(title, text, extra){
      m.querySelector('.iq').innerHTML = '<div class="done"><svg aria-hidden="true"><use href="#i-check"/></svg><h2>'+title+'</h2><p>'+text+'</p><p class="ref">Reference <strong>'+ref+'</strong></p>'+(extra||'')+'</div>';
    }
    f.querySelector('.send').addEventListener('click', function(e){
      var b = e.target.closest('[data-send]'); if(!b || busy) return;
      var how = b.dataset.send, text = message();
      if(how==='whatsapp'){
        var url = 'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(text);
        window.open(url,'_blank','noopener');
        return done('One more tap', 'WhatsApp should have opened with your inquiry. <strong>Press send in WhatsApp</strong> to deliver it. Your draft stays saved on this device.', '<a class="btn wa" target="_blank" rel="noopener" href="'+url+'">Open WhatsApp again</a>');
      }
      if(how==='gmail'){
        var g = 'https://mail.google.com/mail/?view=cm&fs=1&to='+C.email+'&su='+encodeURIComponent('Project inquiry '+ref)+'&body='+encodeURIComponent(text.replace(/\*/g,''));
        window.open(g,'_blank','noopener');
        return done('One more step', 'Gmail should have opened with your inquiry filled in. <strong>Press send</strong> to deliver it.', '<a class="btn" target="_blank" rel="noopener" href="'+g+'">Open Gmail again</a>');
      }
      if(how==='email'){
        var mail = 'mailto:'+C.email+'?subject='+encodeURIComponent('Project inquiry '+ref)+'&body='+encodeURIComponent(text.replace(/\*/g,''));
        location.href = mail;
        return done('One more step', 'Your email app should have opened with the details filled in. <strong>Press send</strong> to deliver it. No email app? Write to '+esc(C.email)+'.', '<a class="btn" href="'+mail+'">Open email again</a>');
      }
      var v = values(), sig = JSON.stringify(v), last = S.get('sent',null);
      if(last && last.sig===sig.length+':'+v.email+':'+v.product && Date.now()-last.at < 600000){ status.textContent = 'This inquiry was already submitted (reference '+last.ref+').'; return; }
      if(f.elements.website.value) return;
      busy = true; b.disabled = true; b.textContent = 'Sending…'; status.textContent = '';
      v.reference = ref;
      var ctl = 'AbortController' in window ? new AbortController() : null, timer = setTimeout(function(){ ctl && ctl.abort(); }, 20000);
      fetch(C.inquiryEndpoint, {method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(v), signal: ctl && ctl.signal})
        .then(function(r){ return r.json(); })
        .then(function(j){
          if(!j || j.ok!==true) throw new Error('rejected');
          S.set('sent',{sig:sig.length+':'+v.email+':'+v.product, at:Date.now(), ref:ref}); S.del('draft');
          done('Inquiry received', 'Thank you. Your inquiry has been delivered and you can expect a reply on WhatsApp or email.');
        })
        .catch(function(){ busy = false; b.disabled = false; b.textContent = 'Try again'; status.textContent = 'We could not confirm delivery. Please try again, or use WhatsApp or email below.'; })
        .then(function(){ clearTimeout(timer); });
    });
    go(0);
  }
  window.JAInquiry = {open:open};
  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-inquire], [data-inquire-service], [data-start]'); if(!b) return;
    e.preventDefault();
    var pre = {};
    if(b.hasAttribute('data-inquire')){
      var p = JA.byId(b.getAttribute('data-inquire'));
      if(p){ pre = {category:p.cat, product:p.name}; S.set('selected', p.id); }
    } else if(b.hasAttribute('data-inquire-service')){
      var s = JA_SERVICES[+b.getAttribute('data-inquire-service')];
      pre = {category:'other', product:s[1]};
    }
    if(b.closest('.modal')) JA.closeModal();
    setTimeout(function(){ open(pre); }, b.closest('.modal') ? 260 : 0);
  });
})();
