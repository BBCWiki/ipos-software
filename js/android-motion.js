/* iPOS Bistrò – animazioni */
(function(){
  var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  // barra lettura + header
  var bar=document.createElement('div');bar.className='vm-progress';document.body.appendChild(bar);
  var header=document.querySelector('header'),stage=document.getElementById('hero-stage');
  var tick=false;
  function onScroll(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.transform='scaleX('+(max>0?h.scrollTop/max:0)+')';
    if(header)header.classList.toggle('vm-scrolled',h.scrollTop>20);
    if(stage&&!RM&&h.scrollTop<900)stage.style.translate='0 '+(h.scrollTop*.12)+'px';
    tick=false;
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
  if(RM)return;
  // titolo parola per parola
  var t=document.querySelector('.hero-title');
  if(t){var i=0;(function walk(n){$('*',n).length;Array.prototype.slice.call(n.childNodes).forEach(function(c){
    if(c.nodeType===3){var f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){
      if(!w.trim()){f.appendChild(document.createTextNode(w));return}
      var s=document.createElement('span');s.className='vm-word';s.style.setProperty('--d',(i++*.07)+'s');s.textContent=w;f.appendChild(s)});
      c.replaceWith(f)}else if(c.nodeType===1)walk(c)})})(t);}
  // reveal
  var groups=[['.hero-sub,.hero-actions,.hero-trust-strip',.12,.5],['.trust-item',.12,.7],['.comparison-copy > *',.1,0],['.comparison-wrap',0,.1],['.bento-tile',.12,0],['.config-panel,.config-preview-card',.15,0],['section h2',0,0],['.spec-row,.option-row',.08,0]];
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -40px 0px'});
  groups.forEach(function(g){$(g[0]).forEach(function(el,k){if(el.classList.contains('vm-reveal'))return;el.classList.add('vm-reveal');el.style.setProperty('--d',(g[2]+k*g[1])+'s');io.observe(el)})});
  // hero 3D mouse
  if(stage&&FINE){var hero=document.getElementById('hero');hero.addEventListener('mousemove',function(e){var r=stage.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;stage.style.transform='perspective(1200px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg)'});
    hero.addEventListener('mouseleave',function(){stage.style.transform=''})}
  // bento luce
  if(FINE)$('.bento-tile').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')})});
  // showcase barra
  var frames=$('.showcase-frame'),hud=document.querySelector('.showcase-hud'),cap=document.querySelector('.showcase-caption')||hud;
  if(frames.length&&cap){var b=document.createElement('div');b.className='vm-bar';b.innerHTML='<i></i>';cap.appendChild(b);var fill=b.firstChild;
    function upd(){var a=frames.findIndex(function(f){return f.classList.contains('is-active')});fill.style.width=((Math.max(a,0)+1)/frames.length*100)+'%'}
    frames.forEach(function(f){new MutationObserver(upd).observe(f,{attributes:true,attributeFilter:['class']})});upd()}
  // configuratore
  document.addEventListener('click',function(e){var btn=e.target.closest('.choice-btn,.seg-btn');if(!btn)return;
    btn.classList.remove('vm-pop');void btn.offsetWidth;btn.classList.add('vm-pop');
    var s=document.querySelector('.config-preview-summary');if(s){s.classList.remove('vm-swap');void s.offsetWidth;s.classList.add('vm-swap')}});
})();
