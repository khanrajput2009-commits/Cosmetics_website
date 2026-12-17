/* Automated guide with predefined answers. It is not an AI unless JA_CONFIG.aiEndpoint is set. */
(function(){
  var d = document, S = JAStore, C = JA_CONFIG;
  var QA = [
    [/product|formulat.*what|what.*formulat|cosmetic|shampoo|lipstick|cleaner|perfume/i, 'Color cosmetics (lipstick, tint, gloss, foundation, nail polish and more), personal care (shampoo, face wash, creams, lotions), home care (dishwashing, detergents, cleaners) and perfumes & aerosols. See the <a href="products.html">Products page</a>.'],
    [/service|improve|reverse|shade|stability/i, 'New and custom formulation, formula improvement, reverse engineering where feasible, texture and shade work, raw material alternatives, cost optimisation, stability testing support, lab trials and technical documentation. <a href="services.html">View services</a>.'],
    [/start|begin|process|step|workflow/i, 'Five steps: share your idea, discuss requirements, receive a quotation, laboratory development, then testing and finalisation. <button type="button" class="link" data-start>Start your project</button>'],
    [/quot|cost|price|fee|charge|budget/i, 'Fees depend on scope, so there is no fixed price list. Raw materials, packaging and external testing are charged separately where applicable. <button type="button" class="link" data-start>Request a quotation</button>'],
    [/manufactur|bulk|produc|moq|order quantity/i, 'This is formulation consultancy. Manufacturing and bulk production are not included, and there is no fixed MOQ for consultancy.'],
    [/experience|years|who|about|background/i, 'Jawwad Ahmed has 14+ years in R&D, Q.C. lab and production. <a href="experience.html">See the timeline</a>.'],
    [/contact|phone|whats|email|reach|call|linkedin/i, 'WhatsApp / call: <a href="tel:+923222827123">+92 322 2827123</a> or <a href="tel:+923128472192">+92 312 8472192</a><br>Email: <a href="mailto:'+C.email+'">'+C.email+'</a><br><a href="contact.html">All contact options</a>'],
    [/^(hi|hello|hey|salam|assalam|aoa)\b/i, 'Hello! Ask about products, services, how to start, or how to get in touch.']
  ];
  var SUG = ['What products can be formulated?','What services are available?','How do I start a project?','How can I request a quotation?','How do I contact Jawwad Ahmed?'];
  var KEYS = [0,1,2,3,6];
  var box = d.createElement('div'); box.className = 'chat';
  box.innerHTML = '<button type="button" class="chat-fab" aria-label="Open the assistant" aria-expanded="false"><svg aria-hidden="true"><use href="#i-chat"/></svg></button>'+
    '<section class="chat-win" role="dialog" aria-label="Project assistant" hidden><header><div><strong>Project Assistant</strong><small>'+(C.aiEndpoint?'AI assistant':'Automated guide, not a live person or AI')+'</small></div>'+
    '<button type="button" data-min aria-label="Minimize">–</button><button type="button" data-x aria-label="Close">×</button></header>'+
    '<div class="chat-log" aria-live="polite"></div><div class="chat-sug">'+SUG.map(function(s,i){return '<button type="button" data-q="'+i+'">'+s+'</button>';}).join('')+'</div>'+
    '<form><label class="sr" for="chat-in">Your question</label><input id="chat-in" maxlength="300" placeholder="Type your question" autocomplete="off"><button class="btn small" type="submit">Send</button></form></section>';
  d.body.appendChild(box);
  var fab = box.querySelector('.chat-fab'), win = box.querySelector('.chat-win'), log = box.querySelector('.chat-log'), form = box.querySelector('form'), input = form.querySelector('input');
  function bubble(html, who){ var p = d.createElement('div'); p.className = 'msg '+who; p.innerHTML = html; log.appendChild(p); log.scrollTop = log.scrollHeight; return p; }
  function greet(){ log.innerHTML = ''; bubble('Welcome. How can I help with your formulation project?', 'bot'); }
  function toggle(on, reset){ win.hidden = !on; box.classList.toggle('open', on); fab.setAttribute('aria-expanded', on); S.set('chat',{open:on}); if(on) input.focus({preventScroll:true}); else { fab.focus({preventScroll:true}); if(reset) greet(); } }
  function ask(q, idx){
    bubble(JA.esc(q), 'me');
    var typing = bubble('<i></i><i></i><i></i>', 'bot typing');
    function local(){ var hit = idx!=null ? QA[idx] : QA.filter(function(x){return x[0].test(q);})[0]; return hit ? hit[1] : 'I don’t have an answer for that. Please ask Jawwad Ahmed directly on <a target="_blank" rel="noopener" href="https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent('Hello, I have a question: '+q)+'">WhatsApp</a>.'; }
    function reply(h){ typing.remove(); bubble(h, 'bot'); }
    if(C.aiEndpoint && idx==null){
      fetch(C.aiEndpoint,{method:'POST', body:JSON.stringify({question:q})}).then(function(r){return r.json();}).then(function(j){ reply(JA.esc(j.answer)); }).catch(function(){ reply(local()); });
    } else setTimeout(function(){ reply(local()); }, 550);
  }
  fab.addEventListener('click', function(){ toggle(win.hidden); });
  box.querySelector('[data-min]').addEventListener('click', function(){ toggle(false); });
  box.querySelector('[data-x]').addEventListener('click', function(){ toggle(false, true); });
  box.querySelector('.chat-sug').addEventListener('click', function(e){ var b = e.target.closest('[data-q]'); if(b) ask(SUG[+b.dataset.q], KEYS[+b.dataset.q]); });
  form.addEventListener('submit', function(e){ e.preventDefault(); var q = input.value.trim(); if(q){ input.value=''; ask(q); } });
  d.addEventListener('keydown', function(e){ if(e.key==='Escape' && !win.hidden && !d.querySelector('.modal')) toggle(false); });
  d.addEventListener('click', function(e){ if(e.target.closest('[data-start]') && !win.hidden) toggle(false); });
  greet();
  if(S.get('chat',{}).open && innerWidth > 800) toggle(true);
})();
