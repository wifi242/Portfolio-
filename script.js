
(function(){
  var q=document.getElementById('q'),count=document.getElementById('count'),root=document.querySelector('main'),hits=[],i=-1;
  function clear(){
    root.querySelectorAll('mark').forEach(function(m){m.replaceWith(document.createTextNode(m.textContent))});
    root.normalize();hits=[];i=-1;
  }
  function run(){
    clear();
    var t=q.value.trim();
    if(t.length<2){count.textContent='';return}
    var re=new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),nodes=[],n;
    while(n=w.nextNode()){if(n.nodeValue.trim())nodes.push(n)}
    nodes.forEach(function(node){
      var s=node.nodeValue;re.lastIndex=0;
      if(!re.test(s))return;
      re.lastIndex=0;
      var f=document.createDocumentFragment(),last=0,m;
      while(m=re.exec(s)){
        f.appendChild(document.createTextNode(s.slice(last,m.index)));
        var k=document.createElement('mark');k.textContent=m[0];f.appendChild(k);hits.push(k);
        last=m.index+m[0].length;
        if(m[0].length===0)re.lastIndex++;
      }
      f.appendChild(document.createTextNode(s.slice(last)));
      node.replaceWith(f);
    });
    count.textContent=hits.length?hits.length+(hits.length>1?' résultats':' résultat'):'Aucun résultat';
    if(hits.length)go(0);
  }
  function go(d){
    if(!hits.length)return;
    if(hits[i])hits[i].classList.remove('cur');
    i=(d===0&&i<0)?0:(i+(d||1)+hits.length)%hits.length;
    hits[i].classList.add('cur');
    hits[i].scrollIntoView({block:'center',behavior:'smooth'});
  }
  q.addEventListener('input',run);
  q.addEventListener('keydown',function(e){
    if(e.key==='Enter'){e.preventDefault();go(e.shiftKey?-1:1)}
    if(e.key==='Escape'){q.value='';run();q.blur()}
  });
})();

(function(){var e=document.querySelectorAll('.rv');
if(!('IntersectionObserver' in window)){e.forEach(function(x){x.classList.add('in')});return}
var o=new IntersectionObserver(function(l){l.forEach(function(x){var t=x.target;if(x.isIntersecting){t.classList.remove('up');t.classList.add('in')}else{t.classList.toggle('up',x.boundingClientRect.top<0);t.classList.remove('in')}})},{threshold:.15});
e.forEach(function(x,i){o.observe(x)})})();



(function(){
var V=[].slice.call(document.querySelectorAll('.view')),H=['histoire','mission','bureau','actualites','promesse'],mb=document.getElementById('mb'),mp=document.getElementById('mp'),q=document.getElementById('q');
function menu(o){mp.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Fermer le menu':'Ouvrir le menu')}
mb.addEventListener('click',function(){menu(!mp.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
document.addEventListener('click',function(e){if(!mp.contains(e.target)&&!mb.contains(e.target))menu(false)});
function route(){
  var id=decodeURIComponent(location.hash.slice(1))||'accueil',v=(id==='accueil'||H.indexOf(id)>-1)?'home':id;
  var el=V.filter(function(x){return x.dataset.v===v})[0]||V.filter(function(x){return x.dataset.v==='404'})[0];
  V.forEach(function(x){x.classList.toggle('on',x===el)});
  document.title=el.dataset.title;menu(false);
  if(q&&q.value){q.value='';q.dispatchEvent(new Event('input'))}
  var t=H.indexOf(id)>-1&&document.getElementById(id);
  if(t){t.scrollIntoView({behavior:'smooth'})}else{window.scrollTo(0,0)}
  document.querySelectorAll('nav a,#mp a').forEach(function(a){a.removeAttribute('aria-current');if(a.getAttribute('href')==='#'+id)a.setAttribute('aria-current','page')});
}
window.addEventListener('hashchange',route);route();
})();

(function(){var b=document.getElementById('totop');if(b)b.addEventListener('click',function(){var r=matchMedia('(prefers-reduced-motion:reduce)').matches;window.scrollTo({top:0,behavior:r?'auto':'smooth'})})})();

(function(){var f=document.getElementById('cf');if(!f)return;
var EMAIL='',st=document.getElementById('st'),cnt=document.getElementById('cnt'),msg=document.getElementById('msg'),done=document.getElementById('done'),ck=document.getElementById('ckl'),box=document.getElementById('ok');
msg.addEventListener('input',function(){cnt.textContent=msg.value.length+' / 600'});
box.addEventListener('change',function(){ck.classList.remove('bad')});
f.addEventListener('submit',function(e){e.preventDefault();var bad=[];
['nom','email','msg'].forEach(function(n){var c=f.elements[n],v=c.value.trim()&&(n!=='email'||/^\S+@\S+\.\S+$/.test(c.value.trim()));c.setAttribute('aria-invalid',v?'false':'true');if(!v)bad.push(c)});
if(!box.checked){ck.classList.add('bad');bad.push(box)}
if(bad.length){st.textContent='Vérifiez les éléments signalés en rouge.';bad[0].focus();return}
if(!EMAIL){st.textContent='Le formulaire est prêt, mais l’adresse de réception reste à renseigner.';return}
st.textContent='';
location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(f.elements.sujet.value+' – '+f.nom.value)+'&body='+encodeURIComponent(f.msg.value+'\n\n'+f.nom.value+' ('+f.email.value+')');
f.hidden=true;done.hidden=false;done.focus()});
document.getElementById('again').addEventListener('click',function(){f.reset();cnt.textContent='0 / 600';st.textContent='';f.hidden=false;done.hidden=true;f.elements.nom.focus()});
})();

(function(){
var d=document.documentElement,R=matchMedia('(prefers-reduced-motion:reduce)').matches,tg=document.getElementById('tg');
var th=null;try{th=localStorage.getItem('gi-theme')}catch(e){}
function set(t){d.setAttribute('data-theme',t);tg.setAttribute('aria-pressed',t==='dark');tg.setAttribute('aria-label',t==='dark'?'Passer au thème clair':'Passer au thème sombre')}
set(th||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
tg.addEventListener('click',function(){var t=d.getAttribute('data-theme')==='dark'?'light':'dark';set(t);try{localStorage.setItem('gi-theme',t)}catch(e){}});
var pg=document.getElementById('pg'),tk=false;
function bar(){var m=document.body.scrollHeight-innerHeight;pg.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')';tk=false}
addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(bar)}},{passive:true});bar();
var main=document.getElementById('mainc');
document.getElementById('skip').addEventListener('click',function(){main.focus()});
addEventListener('hashchange',function(){setTimeout(function(){bar();if(!/^#(histoire|mission|bureau|actualites|promesse)$/.test(location.hash))main.focus({preventScroll:true})},0)});
document.querySelectorAll('.member').forEach(function(c,i){var p=c.querySelector('p'),b=document.createElement('button');p.id='bio'+i;b.type='button';b.className='more';b.textContent='Lire le parcours';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',p.id);
b.addEventListener('click',function(){var o=c.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Réduire':'Lire le parcours'});c.appendChild(b)});
var qi=document.getElementById('q');if(qi)qi.addEventListener('input',function(){document.querySelectorAll('.member mark').forEach(function(m){var c=m.closest('.member');c.classList.add('open');c.querySelector('.more').textContent='Réduire'})});
var y=new Date().getFullYear();
function cnt(el){var n=el.dataset.from?y-(+el.dataset.from):+el.dataset.n;if(R){el.textContent=n;return}var t0=null;function f(t){t0=t0||t;var k=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
var els=document.querySelectorAll('.sg b');
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){cnt(x.target);o.unobserve(x.target)}})},{threshold:.6});els.forEach(function(e){o.observe(e)})}else els.forEach(cnt);
})();

