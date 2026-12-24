(function(){
  var input=document.getElementById('q'), chips=[].slice.call(document.querySelectorAll('.chip')),
      cards=[].slice.call(document.querySelectorAll('.card')), filter='all', q='';
  function norm(s){return (s||'').toLowerCase();}
  function apply(){
    var shown=0;
    cards.forEach(function(c){
      var okQ=!q||norm(c.dataset.k).indexOf(q)>-1;
      var okF=filter==='all'||(filter==='dual'&&c.dataset.dual==='1')||(filter==='cf'&&c.dataset.cf==='1')||(filter==='gh'&&c.dataset.gh==='1')||(filter==='bad'&&c.dataset.bad==='1');
      var on=okQ&&okF;
      c.style.display=on?'':'none'; if(on)shown++;
    });
    document.querySelectorAll('.cat').forEach(function(sec){
      var n=sec.querySelectorAll('.card:not([style*="none"])').length;
      sec.style.display=n?'':'none';
    });
    document.getElementById('cnt').textContent=shown;
    document.getElementById('emptybox').style.display=shown?'none':'block';
  }
  input.addEventListener('input',function(){q=norm(this.value.trim());apply();});
  document.addEventListener('keydown',function(e){
    if(e.key==='/'&&document.activeElement!==input){e.preventDefault();input.focus();}
    if(e.key==='Escape'){input.value='';q='';apply();input.blur();}
  });
  chips.forEach(function(ch){ch.addEventListener('click',function(){
    chips.forEach(function(x){x.classList.remove('on');});ch.classList.add('on');
    filter=ch.dataset.f;apply();
  });});
  document.querySelectorAll('.side nav a').forEach(function(a){
    a.addEventListener('click',function(){
      document.querySelectorAll('.side nav a').forEach(function(x){x.classList.remove('on');});
      a.classList.add('on');
    });
  });
})();