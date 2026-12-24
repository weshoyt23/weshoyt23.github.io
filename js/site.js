(function(){
  var btns=document.querySelectorAll('.filters button');
  btns.forEach(function(b){b.addEventListener('click',function(){
    var f=b.dataset.filter;
    btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
    document.querySelectorAll('.grid.index .tile').forEach(function(t){
      t.hidden=!(f==='all'||(t.dataset.type||'').split(' ').indexOf(f)>-1);
    });
  })});
  // design.html#identity opens the page with that filter on
  var preset=location.hash&&document.querySelector('.filters button[data-filter="'+location.hash.slice(1).replace(/[^a-z]/g,'')+'"]');
  if(preset){preset.click();preset.closest('.bar').scrollIntoView()}
  var dlg=document.querySelector('dialog.lb');
  if(!dlg)return;
  document.querySelectorAll('[data-lightbox]').forEach(function(t){t.addEventListener('click',function(){
    var tpl=document.getElementById(t.dataset.lightbox);
    dlg.querySelector('.lb-content').replaceChildren(tpl.content.cloneNode(true));
    dlg.showModal();
  })});
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('.lb-close'))dlg.close()});
})();
