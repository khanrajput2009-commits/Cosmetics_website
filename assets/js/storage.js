/* Safe localStorage wrapper: the site keeps working if storage is blocked. */
window.JAStore = {
  get: function(k, d){ try{ var v = localStorage.getItem('ja_'+k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
  set: function(k, v){ try{ localStorage.setItem('ja_'+k, JSON.stringify(v)); }catch(e){} },
  del: function(k){ try{ localStorage.removeItem('ja_'+k); }catch(e){} }
};
