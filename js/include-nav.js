// include-nav.js
// Finds elements with `data-include="navbar1"` or `data-include="navbar2"`
// and loads the corresponding file from `./includes/` relative to the current HTML page.
(function(){
  async function loadInclude(el, name){
    try{
      const resp = await fetch('includes/' + name + '.html');
      if(!resp.ok) throw new Error('Include fetch failed: ' + resp.status);
      const html = await resp.text();
      el.innerHTML = html;
    }catch(err){
      console.error('include-nav error:', err);
    }
  }

  document.addEventListener('DOMContentLoaded', function(){
    const includeEls = document.querySelectorAll('[data-include]');
    includeEls.forEach(el => {
      const name = el.getAttribute('data-include');
      if(name) loadInclude(el, name);
    });
  });
})();
