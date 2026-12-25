/* Scroll-linked CSS 3D scenes. Native scroll remains in control; no wheel interception. */
(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const mouse = matchMedia('(hover:hover) and (pointer:fine)');
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  let frame=0, scenes=[], steps=[], current=-1;
  const phase = () => document.getElementById('workflow-phase');
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view'); observer.unobserve(entry.target);
      }
    });
  }, {threshold:.08}) : null;
  let lenis=null, lenisFrame=0;
  function syncSmoothScroll(){
    if (motion.matches && mouse.matches && !lenis && window.Lenis) {
      lenis=new window.Lenis({duration:0.8,smoothWheel:true,syncTouch:false});
      window.portfolioScroll=lenis;
      const tick=time=>{if(!lenis)return;lenis.raf(time);lenisFrame=requestAnimationFrame(tick)};
      lenisFrame=requestAnimationFrame(tick);
    } else if ((!motion.matches || !mouse.matches) && lenis) {
      cancelAnimationFrame(lenisFrame);lenis.destroy();lenis=null;window.portfolioScroll=null;
    }
  }
  function register(){
    scenes=[...document.querySelectorAll('[data-cinematic]')];
    syncSmoothScroll();
    steps=[...document.querySelectorAll('[data-workflow-step]')].filter(el=>el.tagName==='LI');
    if (observer && motion.matches) {
      document.querySelectorAll('[data-reveal], .landing section:not(#home) h3.font-extrabold, #skills .lg\\:col-span-7, #skills .lg\\:col-span-5, #contact .glass-card, #experience .career-timeline > div, #experience .achievements > div, #skills .group, #skills .tool-rail, .case-view .case-hero, .case-view section:not(.case-hero) > div').forEach(el=>{
        if(el.dataset.observed) return;
        el.dataset.observed='yes'; el.classList.add('motion-ready'); observer.observe(el);
      });
    }
    scenes.forEach(scene=>{
      if(scene.dataset.motionBound) return;
      scene.dataset.motionBound='yes';
      scene.addEventListener('pointermove',event=>{
        if(!motion.matches || !mouse.matches) return;
        const r=scene.getBoundingClientRect();
        scene.style.setProperty('--tilt-y',clamp((event.clientX-r.left-r.width/2)/r.width*10,-5,5)+'deg');
        scene.style.setProperty('--tilt-x',clamp(-(event.clientY-r.top-r.height/2)/r.height*8,-4,4)+'deg');
      },{passive:true});
      scene.addEventListener('pointerleave',()=>{
        scene.style.setProperty('--tilt-y','0deg'); scene.style.setProperty('--tilt-x','0deg');
      });
    });
    schedule();
  }
  function paint(){
    frame=0;
    if(!motion.matches) return;
    const h=innerHeight;
    scenes.forEach(scene=>{
      const r=scene.getBoundingClientRect();
      if(r.bottom<0||r.top>h||r.height===0) return;
      const p=clamp((h*.5-(r.top+r.height*.5))/h,-1,1);
      scene.style.setProperty('--scroll-shift',p*26+'px');
      scene.style.setProperty('--scene-y',p*7+'px');
    });
    if(window.connectedJourney?.full())return;
    const visibleSteps=steps.filter(el=>el.offsetWidth);
    if(!visibleSteps.length) return;
    let idx=0, distance=Infinity;
    visibleSteps.forEach((el,i)=>{const r=el.getBoundingClientRect();const d=Math.abs(r.top+r.height*.5-h*.53);if(d<distance){distance=d;idx=i}});
    if(current!==idx){
      current=idx;
      visibleSteps.forEach((el,i)=>el.classList.toggle('current-step',i===idx));
      if(phase()) phase().textContent=visibleSteps[idx].querySelector('h3')?.textContent||'Requirements';
      const stage=document.querySelector('.workflow-visual');
      const poses=[[8,-14,-5,0],[3,12,-4,.3],[13,-18,5,.6],[8,-28,1,1],[3,20,-4,.7],[0,-5,0,.2],[0,0,0,0]];
      const [rx,ry,rz,open]=poses[Math.min(idx,poses.length-1)];
      if(stage){stage.style.setProperty('--work-rx',rx+'deg');stage.style.setProperty('--work-ry',ry+'deg');stage.style.setProperty('--work-rz',rz+'deg');stage.style.setProperty('--work-open',open)}
    }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
  motion.addEventListener('change',()=>{if(!motion.matches){document.querySelectorAll('.motion-ready').forEach(e=>e.classList.add('in-view'));scenes.forEach(e=>['--tilt-y','--tilt-x','--scroll-shift','--scene-y','--work-rx','--work-ry','--work-rz','--work-open'].forEach(k=>e.style.removeProperty(k)))}register()});
  mouse.addEventListener('change',syncSmoothScroll);
  // Alpine generates the project grid and workflow elements; watch additions and route changes.
  let queued=false;const update=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;register()})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',register);else register();
  document.addEventListener('alpine:initialized',register);
  new MutationObserver(update).observe(document.querySelector('main'),{childList:true,subtree:true});
})();
