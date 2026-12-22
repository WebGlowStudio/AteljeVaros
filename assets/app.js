(function(){
  var burger=document.getElementById('burger'), nav=document.getElementById('nav');
  function setMenu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open?'true':'false');burger.setAttribute('aria-label',open?'Zatvori meni':'Otvori meni');}
  burger.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>900)setMenu(false);});

  var flts=document.querySelectorAll('.flt'), cards=document.querySelectorAll('#grid .card'), status=document.getElementById('flt-status');
  flts.forEach(function(b){b.addEventListener('click',function(){
    var f=b.dataset.f, n=0;
    flts.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});
    cards.forEach(function(c){var show=f==='svi'||c.dataset.cat===f;c.hidden=!show;if(show)n++;});
    status.textContent='Prikazano projekata: '+n;
  });});

  var form=document.getElementById('upit'), ok=document.getElementById('form-ok'), err=document.getElementById('form-err');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ime=document.getElementById('f-ime'), k=document.getElementById('f-kontakt'), bad=false;
    [ime,k].forEach(function(el){var v=el.value.trim()==='';el.classList.toggle('invalid',v);if(v)bad=true;});
    if(bad){err.hidden=false;ok.hidden=true;return;}
    err.hidden=true;
    document.getElementById('ok-ime').textContent=', '+ime.value.trim().split(/\s+/)[0];
    ok.hidden=false;
    form.querySelectorAll('input,textarea').forEach(function(el){el.value='';});
  });
  document.getElementById('yr').textContent=new Date().getFullYear();
})();
