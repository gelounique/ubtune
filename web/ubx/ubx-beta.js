/* UNIQUEBABY · Beta anfragen – gemeinsames Formular für alle Seiten (Subdomains + Lab). */
(function(){
  'use strict';
  var TO='support@uniquebaby.de', dlg;
  var EN=false;try{var ck=document.cookie.match(/(?:^|; )ub_lang=(en|de)/),q=/[?&]lang=(en|de)/.exec(location.search);var l=q?q[1]:(ck?ck[1]:localStorage.getItem('ub_lang'));EN=l?l==='en':document.documentElement.lang==='en'}catch(e){EN=document.documentElement.lang==='en'}
  var T=EN?{eb:'Beta access',h:'Request beta',sub:'Tell us who you are – you get access by e-mail.',app:'Product',name:'Name',mail:'E-mail',os:'System',both:'Windows & Mac',msg:'Message',opt:'(optional)',ph:'What will you use it for? DAW, Adobe version …',send:'Request beta',sending:'Sending …',sent:'Sent',fine:'Your details go through the form service FormSubmit to '+TO+' and are only used for this beta request.',priv:'Privacy',close:'Close',need:'Please enter your name and a valid e-mail.',ok:'<b>Received.</b> You will get access to {app} by e-mail.',fail:'Sending did not work just now. <a class="tl" href="{m}">Send the request with your mail app</a> – the text is already in.',subj:'Beta request: '}
   :{eb:'Beta-Zugang',h:'Beta anfragen',sub:'Sag kurz, wer du bist – du bekommst den Zugang per E-Mail.',app:'Programm',name:'Name',mail:'E-Mail',os:'System',both:'Windows & Mac',msg:'Nachricht',opt:'(optional)',ph:'Was machst du damit? DAW, Adobe-Version …',send:'Beta anfragen',sending:'Sende …',sent:'Gesendet',fine:'Deine Angaben gehen über den Formulardienst FormSubmit an '+TO+' und werden nur für die Beta-Anfrage genutzt.',priv:'Datenschutz',close:'Schließen',need:'Bitte Name und eine gültige E-Mail eintragen.',ok:'<b>Angekommen.</b> Du bekommst den Zugang für {app} per E-Mail.',fail:'Senden hat gerade nicht geklappt. <a class="tl" href="{m}">Anfrage per E-Mail-Programm schicken</a> – der Text ist schon drin.',subj:'Beta-Anfrage: '};
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  function build(){
    dlg=document.createElement('div'); dlg.className='ubx-modal'; dlg.setAttribute('role','dialog'); dlg.setAttribute('aria-modal','true'); dlg.setAttribute('aria-labelledby','ubxT'); dlg.hidden=true;
    dlg.innerHTML='<div class="ubx-bd" data-x></div><form class="ubx-card" novalidate>'
      +'<button type="button" class="ubx-x" data-x aria-label="'+T.close+'">×</button>'
      +'<p class="ubx-eb">'+T.eb+'</p><h2 id="ubxT">'+T.h+'</h2>'
      +'<p class="ubx-sub">'+T.sub+'</p>'
      +'<label>'+T.app+'<select name="app"><option>UBGrade</option><option>flow</option><option>UBvfx</option><option>UBDrip</option><option>UBTune</option><option>UBMaster</option><option>UBOpen &amp; Convert</option></select></label>'
      +'<div class="ubx-row"><label>'+T.name+'<input name="name" autocomplete="name" required></label><label>'+T.mail+'<input name="email" type="email" autocomplete="email" required></label></div>'
      +'<label>'+T.os+'<select name="os"><option>Windows</option><option>Mac</option><option>'+T.both.replace('&','&amp;')+'</option></select></label>'
      +'<label><em>'+T.msg+' <span>'+T.opt+'</span></em><textarea name="msg" rows="3" placeholder="'+T.ph+'"></textarea></label>'
      +'<input name="_honey" tabindex="-1" autocomplete="off" class="ubx-hp" aria-hidden="true">'
      +'<button class="btn primary ubx-send" type="submit">'+T.send+'</button>'
      +'<p class="ubx-fine">'+T.fine+' <a class="tl" href="https://uniquebaby.de/datenschutz" target="_blank" rel="noopener">'+T.priv+'</a></p>'
      +'<div class="ubx-msg" role="status" aria-live="polite"></div></form>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click',function(e){if(e.target.closest('[data-x]'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dlg.hidden)close()});
    dlg.querySelector('form').addEventListener('submit',submit);
  }
  var last;
  function open(app,os){
    if(!dlg)build(); last=document.activeElement;
    var f=dlg.querySelector('form'); f.classList.remove('sent'); dlg.querySelector('.ubx-msg').className='ubx-msg'; dlg.querySelector('.ubx-msg').textContent='';
    if(app){if(/^ubflow$/i.test(app))app='flow';[].forEach.call(f.app.options,function(o){if(o.text.toLowerCase()===app.toLowerCase())f.app.value=o.value})}
    if(os){[].forEach.call(f.os.options,function(o){if(o.text.toLowerCase()===os.toLowerCase())f.os.value=o.value})}
    dlg.hidden=false; document.documentElement.classList.add('ubx-lock');
    requestAnimationFrame(function(){dlg.classList.add('on');f.name.focus()});
  }
  function close(){dlg.classList.remove('on');document.documentElement.classList.remove('ubx-lock');setTimeout(function(){dlg.hidden=true},260);if(last&&last.focus)last.focus()}
  function submit(e){
    e.preventDefault(); var f=e.target,m=dlg.querySelector('.ubx-msg'); if(f._honey.value)return;
    var ok=true;[].forEach.call(f.querySelectorAll('[required]'),function(el){var bad=!el.value.trim()||(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(el.value));el.classList.toggle('bad',bad);if(bad)ok=false});
    if(!ok){m.className='ubx-msg show err';m.textContent=T.need;return}
    var d={app:f.app.value,name:f.name.value.trim(),email:f.email.value.trim(),os:f.os.value,msg:f.msg.value.trim()};
    var subject=T.subj+d.app, body=T.subj+d.app+'\nSystem: '+d.os+(d.msg?'\n\n'+d.msg:'')+'\n\n– '+d.name+' ('+d.email+')';
    var mailto='mailto:'+TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    var btn=f.querySelector('.ubx-send'); btn.disabled=true; btn.textContent=T.sending;
    fetch('https://uniquebaby.de/api/submit.php',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({type:'beta',program:d.app,system:d.os,name:d.name,email:d.email,message:d.msg,site:location.hostname,hp:f._honey.value})}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok===true)return{json:function(){return Promise.resolve({success:true})}};throw 0}).catch(function(){return fetch('https://formsubmit.co/ajax/'+TO,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({_subject:subject,_template:'table',_captcha:'false',_replyto:d.email,Programm:d.app,Name:d.name,'E-Mail':d.email,System:d.os,Nachricht:d.msg||'–'})})})
    .then(function(r){return r.json()}).then(function(j){
      if(j&&(j.success===true||j.success==='true')){f.classList.add('sent');m.className='ubx-msg show';m.innerHTML=T.ok.replace('{app}',esc(d.app));btn.textContent=T.sent}
      else throw 0;
    }).catch(function(){btn.disabled=false;btn.textContent=T.send;m.className='ubx-msg show err';m.innerHTML=T.fail.replace('{m}',mailto)});
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.ubx-beta,[data-beta]'); if(!t)return;
    e.preventDefault(); open(t.getAttribute('data-app'),t.getAttribute('data-os'));
  });
  if(location.hash==='#beta-anfragen')addEventListener('load',function(){open()});
  function theme(a){a=(a||'').toLowerCase();var h=location.hostname;
    if(/grade/.test(a))return'grade';if(/vfx/.test(a))return'vfx';if(/drip/.test(a))return'drip';if(/tune/.test(a))return'tune';if(/master/.test(a))return'master';if(/open/.test(a))return'open';if(/flow/.test(a))return'flow';
    return /ubgrade/.test(h)?'grade':/ubvfx/.test(h)?'vfx':/ubdrip/.test(h)?'drip':/ubtune/.test(h)?'tune':/ubmaster/.test(h)?'master':/ubopen/.test(h)?'open':/flow/.test(h)?'flow':'grade'}
  function glow(){[].slice.call(document.querySelectorAll('.ubx-beta')).forEach(function(b){
    var p=b.parentNode;if(!p||(p.classList&&p.classList.contains('ubx-glow')))return;
    var w=document.createElement('span');w.className='ubx-glow';w.setAttribute('data-gl',theme(b.getAttribute('data-app')));p.insertBefore(w,b);w.appendChild(b)})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',glow);else glow();
  window.ubxBeta=open;
})();
