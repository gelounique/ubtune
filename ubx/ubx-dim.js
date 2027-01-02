/* UNIQUEBABY · Hintergrund-Ringe je nach sichtbarer Textmenge leicht abdunkeln + minimal blurren */
(function(){
  'use strict';
  var root=document.documentElement,last='',busy=0,lo=-1,ring=!!document.querySelector('.ubx-ring--tune,.ubx-ring--master,.ubx-ring--drip,.ubx-ring--vfx');
  var SKIP='.gh,header,footer,nav,.ubx-modal,#ld,.loader,.picker,.bgs,.bgring,.ubx-ring';
  function measure(){
    busy=0;
    var vw=innerWidth,vh=innerHeight,a=0,els=document.querySelectorAll('p,h1,h2,h3,h4,li,dd,td,blockquote,figcaption');
    for(var i=0;i<els.length;i++){
      var e=els[i],r=e.getBoundingClientRect();
      if(r.bottom<=0||r.top>=vh||r.width<24||r.height<10||e.closest(SKIP))continue;
      var w=Math.min(r.right,vw)-Math.max(r.left,0),h=Math.min(r.bottom,vh)-Math.max(r.top,0);
      if(w>0&&h>0)a+=w*h;
    }
    var d=Math.max(0,Math.min(1,a/(vw*vh*.30)));
    d=Math.round(d*8)/8;
    var f=d<.06?'none':'blur('+(d*3.2).toFixed(2)+'px) brightness('+(1-d*.5).toFixed(2)+')';
    if(f!==last){last=f;root.style.setProperty('--ubx-f',f)}
    if(ring){var o=Math.max(0,Math.min(1,(scrollY-.35*vh)/(.5*vh)));o=Math.round(o*20)/20;if(o!==lo){lo=o;root.style.setProperty('--ubx-ro',o)}}
  }
  function q(){if(!busy){busy=1;setTimeout(measure,ring?30:90)}}
  addEventListener('scroll',q,{passive:true});addEventListener('resize',q);addEventListener('load',q);
  document.addEventListener('DOMContentLoaded',q);setTimeout(q,1200);setTimeout(q,3500);

  /* UBMaster: LUFS-Anzeige im Hintergrund-Halo driftet leicht */
  var bn=document.getElementById('bmNum');
  if(bn&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var lt=0;setInterval(function(){lt+=1;bn.textContent=(-14+Math.sin(lt*.7)*.5+Math.sin(lt*1.9)*.2).toFixed(1).replace('-','\u2212')},900)}
})();
