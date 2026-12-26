(function(){
  // Stickers can be dragged around with a mouse. On touch they only open, so the page still scrolls.
  var top=5;
  document.querySelectorAll('.sticker').forEach(function(s){
    var x=0,y=0,sx,sy,moved=false;
    s.addEventListener('dragstart',function(e){e.preventDefault()});
    s.addEventListener('pointerdown',function(e){
      moved=false;
      if(e.pointerType!=='mouse'||e.button)return;
      sx=e.clientX-x;sy=e.clientY-y;s.setPointerCapture(e.pointerId);s.classList.add('held');s.style.zIndex=top=Math.min(top+1,9);
      if(top===9){top=5;document.querySelectorAll('.sticker').forEach(function(o){if(o!==s)o.style.zIndex=''})}
    });
    s.addEventListener('pointermove',function(e){
      if(!s.classList.contains('held'))return;
      var nx=e.clientX-sx,ny=e.clientY-sy;
      if(!moved&&Math.hypot(nx-x,ny-y)<5)return;
      moved=true;x=nx;y=ny;s.style.setProperty('--dx',x+'px');s.style.setProperty('--dy',y+'px');
    });
    ['pointerup','pointercancel'].forEach(function(n){s.addEventListener(n,function(){s.classList.remove('held')})});
    s.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopImmediatePropagation();moved=false}},true);
  });
  // Rows of spreads slide past each other as the page scrolls.
  var wall=document.querySelector('.wall'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,queued=false;
  function drift(){queued=false;var r=wall.getBoundingClientRect();
    if(!still&&r.bottom>0&&r.top<innerHeight)wall.style.setProperty('--p',((r.top+r.height/2-innerHeight/2)/innerHeight).toFixed(3))}
  addEventListener('scroll',function(){if(!queued){queued=true;requestAnimationFrame(drift)}},{passive:true});drift();
  // Mark the category in view.
  var links=document.querySelectorAll('.jump a');
  var seen=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){
    var on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})})},{rootMargin:'-45% 0px -54% 0px'});
  document.querySelectorAll('.cat').forEach(function(c){seen.observe(c)});
})();
