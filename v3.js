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
