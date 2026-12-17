window.JAValidate = {
  rules: {
    name: function(v){ return v.length >= 2 ? '' : 'Please enter your name.'; },
    whatsapp: function(v){ var d = v.replace(/\D/g,''); return /^\+?[\d\s()-]+$/.test(v) && d.length >= 8 && d.length <= 15 ? '' : 'Enter a WhatsApp number with country code, e.g. +92 300 1234567.'; },
    email: function(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter a valid email address, e.g. you@company.com.'; },
    country: function(v){ return v.length >= 2 ? '' : 'Please enter your country.'; },
    category: function(v){ return v ? '' : 'Choose a product category.'; },
    product: function(v){ return v.length >= 2 ? '' : 'Enter the product name.'; },
    description: function(v){ return v.length >= 15 ? '' : 'Describe your project in at least 15 characters.'; }
  },
  field: function(el){
    var rule = this.rules[el.name], msg = rule ? rule(el.value.trim()) : '';
    var box = el.closest('.field'), out = box && box.querySelector('.err');
    if(out) out.textContent = msg;
    if(box) box.classList.toggle('bad', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
};
