(function(){
  var r=document.documentElement,b=document.getElementById('theme-btn');if(!b)return;
  function dark(){return r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
  function sync(){var d=dark();b.setAttribute('aria-pressed',d);b.setAttribute('aria-label',d?'라이트 모드로 전환':'다크 모드로 전환')}
  b.addEventListener('click',function(){r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('ch-theme',r.dataset.theme)}catch(e){}sync()});
  sync();
})();
