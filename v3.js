(()=>{const d=document;d.documentElement.classList.add('js');d.body.classList.add('v3');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress=()=>{const max=d.documentElement.scrollHeight-innerHeight;d.body.style.setProperty('--scroll-progress',max>0?String(Math.min(1,scrollY/max)):'0')};progress();addEventListener('scroll',progress,{passive:true});
const items=[...d.querySelectorAll('.section-head,.card,.skill-icon-card,.trust li,.faq details,.final-cta')];
items.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${Math.min(i%6,5)*55}ms`)});
if(reduced||!('IntersectionObserver'in window)){items.forEach(el=>el.classList.add('is-visible'))}else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -6%'});items.forEach(el=>io.observe(el))}
if(!reduced&&matchMedia('(pointer:fine)').matches){
 d.querySelectorAll('.card,.skill-icon-card').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',`${((e.clientX-r.left)/r.width*100).toFixed(1)}%`);el.style.setProperty('--my',`${((e.clientY-r.top)/r.height*100).toFixed(1)}%`)})});
 const fig=d.querySelector('.hero-figure');if(fig){fig.addEventListener('pointermove',e=>{const r=fig.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;fig.style.transform=`perspective(900px) rotateY(${(-x*5).toFixed(2)}deg) rotateX(${(y*5).toFixed(2)}deg)`});fig.addEventListener('pointerleave',()=>fig.style.transform='')}
}
})();

/* Header dropdowns + mobile menu */
(()=>{const d=document,toggle=d.querySelector('.nav-toggle'),nav=d.querySelector('.main-nav');if(!nav)return;
const drops=[...nav.querySelectorAll('.has-dropdown')];
const closeDrops=(except)=>drops.forEach(li=>{if(li!==except){li.classList.remove('open');li.querySelector('.nav-drop-btn')?.setAttribute('aria-expanded','false')}});
drops.forEach(li=>{const btn=li.querySelector('.nav-drop-btn');btn.addEventListener('click',()=>{const open=li.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));closeDrops(li)});
li.addEventListener('keydown',e=>{if(e.key==='Escape'){li.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.focus()}})});
toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة')});
d.addEventListener('click',e=>{if(!e.target.closest('.main-nav,.nav-toggle')){closeDrops();nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{closeDrops();nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
})();
