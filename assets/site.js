(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('mnav');
  if(!b||!m)return;
  function set(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');m.setAttribute('aria-hidden',o?'false':'true');document.documentElement.style.overflow=o?'hidden':'';}
  b.addEventListener('click',function(){set(true)});
  m.querySelector('.mclose').addEventListener('click',function(){set(false)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>900)set(false)});
})();
