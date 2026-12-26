// Click a project image to see it full size. Without script, the link opens the image file.
(function(){
  var links=[].slice.call(document.querySelectorAll('.project figure a'));
  if(!links.length||!window.HTMLDialogElement)return;
  var box=document.createElement('dialog'),img=document.createElement('img'),close=document.createElement('button'),at=0;
  box.className='zoom';box.setAttribute('aria-label','Full-size image');
  close.type='button';close.textContent='Close';
  box.append(close,img);document.body.append(box);
  function show(i){
    at=(i+links.length)%links.length;
    img.src=links[at].href;img.alt=links[at].querySelector('img').alt;
    box.scrollTop=0;
  }
  links.forEach(function(a,i){a.addEventListener('click',function(e){
    if(e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();show(i);box.showModal();
  })});
  box.addEventListener('click',function(){box.close()});
  box.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight')show(at+1);
    if(e.key==='ArrowLeft')show(at-1);
  });
})();
