/* UNIQUEBABY · Hintergrund-Ringe je nach sichtbarer Textmenge leicht abdunkeln + minimal blurren */
(function(){
  'use strict';
  var root=document.documentElement,last='',busy=0;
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
  }
  function q(){if(!busy){busy=1;setTimeout(measure,90)}}
  addEventListener('scroll',q,{passive:true});addEventListener('resize',q);addEventListener('load',q);
  document.addEventListener('DOMContentLoaded',q);setTimeout(q,1200);setTimeout(q,3500);
})();
