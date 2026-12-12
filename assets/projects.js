// סינון פרויקטים לפי קטגוריה. ללא JS כל הפרויקטים מוצגים.
(function(){
  var grid=document.getElementById('pgrid');if(!grid){return;}
  var chips=document.querySelectorAll('.chip[data-filter]'),cnt=document.getElementById('flt-count');
  var names={};chips.forEach(function(c){names[c.getAttribute('data-filter')]=c.textContent;});
  function apply(f,push){var n=0;
    grid.querySelectorAll('.pcard').forEach(function(li){var show=(f==='all'||li.getAttribute('data-cat')===f);li.hidden=!show;if(show){n++;}});
    chips.forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-filter')===f?'true':'false');});
    if(cnt){cnt.textContent='מוצגים '+n+' פרויקטים'+(f==='all'?'':' בקטגוריה '+names[f]);}
    if(push&&history.replaceState){history.replaceState(null,'',f==='all'?location.pathname:location.pathname+'#'+f);}
  }
  chips.forEach(function(c){c.addEventListener('click',function(){apply(c.getAttribute('data-filter'),true);});});
  var h=location.hash.slice(1);if(h&&names[h]){apply(h,false);}
})();
