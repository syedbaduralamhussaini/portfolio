/* V5 rail controls, section navigation and entry animations. */
(()=>{
 const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
 const rail=q('#project-list'), landing=q('.landing'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const ease=(x)=>1-Math.pow(1-x,2);
 function countStats(){
   if(reduced.matches)return;
   qa('[data-count]').forEach(el=>{
     if(el.dataset.counted==='yes')return;
     el.dataset.counted='yes';const final=parseInt(el.dataset.count,10);let begin;
     function tick(t){if(begin===undefined)begin=t;let f=Math.min(1,(t-begin)/1100);el.textContent=Math.round(ease(f)*final)+'+';if(f<1)requestAnimationFrame(tick);else el.textContent=el.dataset.count}
     requestAnimationFrame(tick);
   });
 }
 function updateRail(){
   const frames=qa('.recent-frame'),w=rail.clientWidth;if(!w||!frames.length)return;
   const index=Math.max(0,Math.min(frames.length-1,Math.round(rail.scrollLeft/w)));
   q('#rail-count').textContent=String(index+1).padStart(2,'0')+' / '+String(frames.length).padStart(2,'0');
   q('#rail-prev').disabled=index===0;q('#rail-next').disabled=index===frames.length-1;
   q('#rail-progress').style.transform='scaleX('+((index+1)/frames.length)+')';
   frames.forEach((el,j)=>{el.classList.toggle("is-current-project",j===index);el.inert=j!==index;el.setAttribute('aria-hidden',String(j!==index));});
 }
 function setRailIndex(index){
   const max=qa('.recent-frame').length-1;index=Math.max(0,Math.min(max,index));
   const x=index*rail.clientWidth;
   if(!window.connectedJourney?.selectRail(x))rail.scrollTo({left:x,behavior:reduced.matches?'instant':'smooth'});
 }
 function step(n){setRailIndex(Math.round(rail.scrollLeft/Math.max(1,rail.clientWidth))+n)}
 q('#rail-prev').addEventListener('click',()=>step(-1));q('#rail-next').addEventListener('click',()=>step(1));
 rail.addEventListener('scroll',updateRail,{passive:true});
 rail.addEventListener('keydown',e=>{if(e.target!==rail)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}});
 function resetRail(){rail.scrollLeft=0;window.connectedJourney?.layout();requestAnimationFrame(()=>requestAnimationFrame(()=>{window.connectedJourney?.selectRail(0);updateRail()}))}
 function goToSection(id){
   const el=document.getElementById(id);if(!el)return;
   if(window.connectedJourney?.go(id))return;
   const y=id==='home'?0:scrollY+el.getBoundingClientRect().top-(q('header.sticky')?.offsetHeight||74);
   if(window.portfolioScroll&&!reduced.matches)window.portfolioScroll.scrollTo(y,{duration:.75,force:true});else window.scrollTo({top:y,behavior:reduced.matches?'instant':'smooth'});
 }
 const obs=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(window.connectedJourney?.full())return;target.classList.toggle('v5-in-view',isIntersecting);if(isIntersecting&&target.id==='about')countStats();if(isIntersecting&&target.id&&window.Alpine)window.Alpine.$data(q('[x-data="portfolioApp()"]')).activeSection=target.id;}),{threshold:.2});
 qa('.v5-chapter,#home').forEach(el=>obs.observe(el));
 new ResizeObserver(updateRail).observe(rail);
 new MutationObserver(()=>requestAnimationFrame(updateRail)).observe(rail,{childList:true});
 document.addEventListener('alpine:initialized',()=>requestAnimationFrame(updateRail));
 window.portfolioStory={goToSection,refresh:updateRail,resetRail,countStats};
})();
