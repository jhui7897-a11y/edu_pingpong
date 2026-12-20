(function(){
"use strict";
var steps=[].slice.call(document.querySelectorAll('.step'));
var links=[].slice.call(document.querySelectorAll('[data-step-link]'));
var prev=document.getElementById('prevBtn'),next=document.getElementById('nextBtn');
var pos=document.getElementById('position');
var KEY='edu-pingpong-progress-v1';
var done={};
try{done=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){done={};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(done));}catch(e){}}
function indexFromHash(){
  var id=(location.hash||'').replace('#','');
  for(var i=0;i<steps.length;i++) if(steps[i].id===id) return i;
  return 0;
}
var current=indexFromHash();
function renderProgress(){
  var count=steps.filter(function(s){return done[s.id];}).length;
  var pct=Math.round(count/steps.length*100);
  document.getElementById('progressText').textContent=count+' / '+steps.length+'단계 완료';
  document.getElementById('progressPct').textContent=pct+'%';
  document.getElementById('progressFill').style.width=pct+'%';
  document.getElementById('progressBar').setAttribute('aria-valuenow',pct);
  links.forEach(function(a){a.classList.toggle('done',!!done[a.getAttribute('data-step-link')]);});
  steps.forEach(function(s){
    var box=s.querySelector('[data-done]'); if(box) box.checked=!!done[s.id];
  });
}
function show(i,focus){
  current=Math.max(0,Math.min(steps.length-1,i));
  steps.forEach(function(s,j){s.classList.toggle('current',j===current);});
  links.forEach(function(a,j){
    var active=j===current;
    a.classList.toggle('active',active);
    if(active)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current');
  });
  var s=steps[current];
  pos.textContent=(current+1)+' / '+steps.length+'단계 · '+s.getAttribute('data-chapter')+' · '+s.getAttribute('data-title');
  document.title=s.getAttribute('data-title')+' | 슬기로운 핑퐁체험';
  prev.disabled=current===0; next.disabled=current===steps.length-1;
  next.textContent=current===steps.length-1?'마지막 단계입니다':'다음 단계 →';
  if(location.hash!=='#'+s.id) history.replaceState(null,'','#'+s.id);
  var sidebar=document.getElementById('sidebar');
  sidebar.classList.remove('open');
  document.getElementById('menuBtn').setAttribute('aria-expanded','false');
  if(focus){s.focus({preventScroll:true});window.scrollTo({top:0,behavior:'smooth'});}
}
prev.addEventListener('click',function(){show(current-1,true);});
next.addEventListener('click',function(){show(current+1,true);});
links.forEach(function(a,i){a.addEventListener('click',function(ev){ev.preventDefault();show(i,true);});});
window.addEventListener('hashchange',function(){show(indexFromHash(),false);});
document.addEventListener('keydown',function(ev){
  var tag=(ev.target&&ev.target.tagName)||'';
  if(tag==='INPUT'||tag==='TEXTAREA'||ev.metaKey||ev.ctrlKey||ev.altKey)return;
  if(ev.key==='ArrowRight')show(current+1,true);
  if(ev.key==='ArrowLeft')show(current-1,true);
});
steps.forEach(function(s){
  var box=s.querySelector('[data-done]');
  if(box)box.addEventListener('change',function(){done[s.id]=box.checked;if(!box.checked)delete done[s.id];save();renderProgress();});
});
document.getElementById('resetProgress').addEventListener('click',function(){
  if(confirm('학습 진행 기록을 모두 지울까요?')){done={};save();renderProgress();}
});
var menuBtn=document.getElementById('menuBtn'),sidebar=document.getElementById('sidebar');
menuBtn.addEventListener('click',function(){
  var open=sidebar.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded',open?'true':'false');
});
var search=document.getElementById('search');
search.addEventListener('input',function(){
  var q=search.value.trim().toLowerCase(),visible=0;
  document.querySelectorAll('.toc-list li').forEach(function(li){
    var hit=!q||li.getAttribute('data-search').toLowerCase().indexOf(q)>-1;
    li.hidden=!hit; if(hit)visible++;
  });
  document.querySelectorAll('.sidebar h3').forEach(function(h){
    var list=h.nextElementSibling,any=false;
    if(list)list.querySelectorAll('li').forEach(function(li){if(!li.hidden)any=true;});
    h.hidden=!any; if(list)list.hidden=!any;
  });
  document.getElementById('searchEmpty').hidden=visible!==0;
});
renderProgress();show(current,false);
})();
