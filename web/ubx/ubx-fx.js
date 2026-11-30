/* UNIQUEBABY Redesign 11/2026: Difference-Hover auf Buttons (folgt der Maus) + magnetischer Zug, Cursor, Grain. */
(function(){
  'use strict';
  var SEL='.btn,.dl,.dlbtn,.lx-try,.soc a,.snd,.gh-menu,.hero-down,.ubx-send';
  var fine=matchMedia('(pointer:fine)').matches, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var g=document.createElement('div'); g.className='ub-grain'; g.setAttribute('aria-hidden','true'); document.body.appendChild(g);
  function pos(el,e){var r=el.getBoundingClientRect();el.style.setProperty('--x',(e.clientX-r.left)+'px');el.style.setProperty('--y',(e.clientY-r.top)+'px');el.style.setProperty('--d',(Math.hypot(r.width,r.height)*2.2)+'px');return r}
  document.addEventListener('pointerover',function(e){
    if(e.pointerType==='touch')return;
    var el=e.target.closest&&e.target.closest(SEL); if(!el||el.contains(e.relatedTarget))return;
    if(!el.querySelector(':scope>.hx')){var s=document.createElement('span');s.className='hx';s.setAttribute('aria-hidden','true');el.appendChild(s)}
    pos(el,e); requestAnimationFrame(function(){el.classList.add('hx-on')});
  });
  document.addEventListener('pointerout',function(e){
    var el=e.target.closest&&e.target.closest(SEL); if(!el||el.contains(e.relatedTarget))return;
    pos(el,e); el.classList.remove('hx-on'); el.style.transform='';
  });
  document.addEventListener('pointermove',function(e){
    if(e.pointerType==='touch'||reduce)return;
    var el=e.target.closest&&e.target.closest(SEL); if(!el)return;
    var r=el.getBoundingClientRect(); if(r.width>420)return;
    el.classList.add('mag');
    el.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.28).toFixed(1)+'px)';
  },{passive:true});
  if(!fine||reduce)return;
  var c=document.createElement('div');c.className='ubc';c.setAttribute('aria-hidden','true');c.innerHTML='<i class="r"></i><i class="d"></i>';document.body.appendChild(c);
  var d=c.children[1],rg=c.children[0],x=-99,y=-99,rx=-99,ry=-99,on=0;
  addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;if(!on){on=1;document.documentElement.classList.add('has-ubc');rx=x;ry=y}
    var t=e.target.closest?e.target:null;
    c.classList.toggle('btn-h',!!(t&&t.closest(SEL)));
    c.classList.toggle('link',!!(t&&!t.closest(SEL)&&t.closest('a,button,[role=button],label,select,summary')));
  },{passive:true});
  document.addEventListener('pointerleave',function(){document.documentElement.classList.remove('has-ubc');on=0});
  (function f(){rx+=(x-rx)*.2;ry+=(y-ry)*.2;d.style.transform='translate('+x+'px,'+y+'px)';rg.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(f)})();
})();
