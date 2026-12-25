/* One reversible timeline for the whole portfolio. The document remains normally scrollable.
   Each chapter has a horizontal transition and (only when needed) a reading or gallery dwell.
   Horizontal-dominant trackpad gestures are accepted in the pinned canvas, too. */
(() => {
 const q=s=>document.querySelector(s), qa=s=>Array.from(document.querySelectorAll(s));
 const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
 const ease=n=>{n=clamp(n);return n*n*(3-2*n)};
 const root=document.documentElement, runway=q('#journey-runway'),pin=q('.journey-pin'),track=q('#journey-track'),header=q('header.sticky'),landing=q('.landing'),rail=q('#project-list');
 if(!runway||!track)return;
 const motion=matchMedia('(prefers-reduced-motion:no-preference)'),desktop=matchMedia('(min-width:850px) and (min-height:540px) and (hover:hover) and (pointer:fine)');
 const defs=[['about','About'],['experience','Experience'],['tools','Tools & technologies'],['skills','Skills & toolkit'],['workflow','How I work'],['projects','Recent Works'],['contact','Contact']];
 const sections=defs.map(([id,label])=>({id,label,el:q('#'+id)})).filter(x=>x.el);
 sections.forEach(s=>{s.marker=document.createComment(s.id+'-home');s.el.before(s.marker)});
 let workflowOverride=null, workflowIndex=0;
 let full=false, ready=false, top=75,travel=0,width=0,height=0,max=0,segments=[],frames=[],lastX=0,lastRail=0,frame=0,resize=0,selected=-1,writingRail=false;
 const scale=.54,put=(el,key,val)=>{if(el&&el.style.getPropertyValue('--'+key)!==String(val))el.style.setProperty('--'+key,val)};
 const startY=()=>scrollY+runway.getBoundingClientRect().top-top;
 const time=()=>clamp(top-runway.getBoundingClientRect().top,0,Math.max(0,travel));
 const data=()=>window.Alpine?.$data(runway);
 const app=()=>window.Alpine?.$data(q('[x-data="portfolioApp()"]'));
 const scrollTo=(y,immediate=false)=>{
   y=Math.max(0,y);
   if(window.portfolioScroll&&motion.matches){window.portfolioScroll.resize?.();window.portfolioScroll.scrollTo(y,{immediate,duration:.72,force:true});if(immediate)window.scrollTo({top:y,behavior:'instant'})}
   else window.scrollTo({top:y,behavior:immediate||!motion.matches?'instant':'smooth'});
 };
 function moveDOM(next){
   if(full===next)return;
   full=next;root.classList.toggle('full-journey',next);
   if(next){
     sections.forEach(s=>{
       const body=document.createElement('div');body.className='chapter-body';
       while(s.el.firstChild)body.append(s.el.firstChild);
       s.el.append(body);s.el.classList.add('journey-frame','journey-section');s.el.dataset.chapter=s.label;s.body=body;
       track.append(s.el);
     });
   }else{
     sections.forEach(s=>{
       s.el.inert=false;s.el.classList.remove('journey-frame','journey-section','is-current');delete s.el.dataset.chapter;
       while(s.body.firstChild)s.el.insertBefore(s.body.firstChild,s.body);
       s.body.remove();s.body=null;s.marker.after(s.el);
       s.el.style.removeProperty('--chapter-parallax');
     });
     track.scrollLeft=0;selected=-1;
   }
   if(data())data().extraChapters=next?defs.map(([id,label])=>({id,label})):[];
   requestAnimationFrame(()=>window.portfolioStory?.refresh());
 }
 function currentState(t){
   for(const seg of segments){
     if(t<=seg.end+.001)return {seg,f:clamp((t-seg.start)/Math.max(1,seg.end-seg.start))};
   }
   return {seg:segments.at(-1),f:1};
 }
 function layout(){
   resize=0;if(!landing.offsetWidth||!window.Alpine)return;
   const oldFull=full, oldTime=time(), oldState=currentState(oldTime), oldTravel=travel,oldWidth=width;
   const next=motion.matches&&desktop.matches;
   top=header?.offsetHeight||75;
   moveDOM(next);runway.dataset.pinned=String(next);
   height=Math.max(410,innerHeight-top);put(runway,'journey-top',top+'px');put(runway,'journey-height',height+'px');
   width=track.clientWidth;max=Math.max(0,track.scrollWidth-width);
   frames=qa('#journey-track > .journey-frame');
   segments=[];let at=0;
   function add(kind,index,len){if(len<1)return;segments.push({kind,index,start:at,end:at+len});at+=len}
   if(full){
     for(let i=0;i<frames.length;i++){
       const el=frames[i],s=sections.find(s=>s.el===el);
       if(i===0)add('hero',i,Math.max(220,height*.43));
       else if(s?.id==='projects'){
         const dist=Math.max(0,rail.scrollWidth-rail.clientWidth);
         // Scroll through one project at a time, then continue to Contact.
         const reading=Math.max(0,s.body.scrollHeight-s.body.clientHeight);
         if(reading>4)add('read',i,reading*1.5);
         add('rail',i,Math.max(180,dist*.44));
       }else if(s){
         const dist=Math.max(0,s.body.scrollHeight-s.body.clientHeight);
         add('read',i,Math.max(s.id==='workflow'?1050:220,dist*1.55));
       }
       if(i<frames.length-1)add('move',i,Math.max(260,width*scale));
     }
   }
   travel=Math.ceil(at);put(runway,'journey-travel',travel+'px');
   q('#journey-mode').textContent=full?'Scroll down or swipe sideways':'Swipe horizontally · or use arrows';
   // Preserve the scene and fraction after filtering or a resize rather than jumping to the next area.
   if(oldFull&&full&&(Math.abs(travel-oldTravel)>5 || Math.abs(width-oldWidth)>5)&&oldState.seg&&Math.abs(oldTime)>1&&runway.getBoundingClientRect().bottom>top+10){
     const newSeg=segments.find(s=>s.kind===oldState.seg.kind&&s.index===oldState.seg.index);
     if(newSeg&&Math.abs(newSeg.start+(newSeg.end-newSeg.start)*oldState.f-oldTime)>4){
       const target=startY()+newSeg.start+(newSeg.end-newSeg.start)*oldState.f;
       // Wait for the new document height before setting the scroll position.
       requestAnimationFrame(()=>scrollTo(target,true));
     }
   }
   if(full){const s=q('#rail-guide');if(s)s.textContent='Keep scrolling to move across projects'}
   selected=-1;schedule();
 }
 function scheduleLayout(){if(!resize)resize=requestAnimationFrame(layout)}
 function setTrack(x){x=Math.round(clamp(x,0,max));lastX=x;if(Math.abs(track.scrollLeft-x)>1)track.scrollLeft=x}
 function setRail(x){x=Math.round(clamp(x,0,Math.max(0,rail.scrollWidth-rail.clientWidth)));lastRail=x;if(Math.abs(rail.scrollLeft-x)>1){writingRail=true;rail.scrollLeft=x;writingRail=false}}
 function paint(){
   frame=0;if(!landing.offsetWidth)return;
   let t=time(),state=currentState(t),x=track.scrollLeft;
   if(full&&state.seg){
     const {seg,f}=state;const i=seg.index;
     x=(i+(seg.kind==='move'?f:0))*width;
     setTrack(x);
     const visible=Math.round(x/Math.max(1,width));
     frames.forEach((el,j)=>{
       const sec=sections.find(s=>s.el===el);
       if(sec){
         const rel=clamp((x-j*width)/Math.max(1,width),-1,1);
         put(sec.el,'chapter-parallax',(-rel*40).toFixed(2)+'px');
         const limit=Math.max(0,sec.body.scrollHeight-sec.body.clientHeight);
         const v=(seg.kind==='read'&&j===i)?limit*f:i>j?limit:0;
         if(sec.id==='projects'&&((seg.kind==='rail'&&i===j)||(i===j&&seg.kind==='move')))sec.body.scrollTop=0;
         else if(Math.abs(sec.body.scrollTop-v)>1)sec.body.scrollTop=v;
         if(visible!==selected){sec.el.inert=j!==visible;sec.el.classList.toggle('is-current',j===visible);if(j===visible&&sec.id==='about')window.portfolioStory?.countStats();}
       }
     });
     const prIndex=frames.indexOf(q('#projects'));
     if(prIndex>=0){
       const distance=Math.max(0,rail.scrollWidth-rail.clientWidth);
       const rx=seg.kind==='rail'&&i===prIndex?f*distance:(i>prIndex||(i===prIndex&&seg.kind==='move'))?distance:0;
       setRail(rx);
     }
     if(visible!==selected){
       selected=visible;if(data())data().index=visible;
       const id=sections.find(s=>s.el===frames[visible])?.id||'home';
       if(app()?.currentRoute==='home')app().activeSection=id;
     }
     if(frames[i]?.id==='workflow')setWorkflow(workflowOverride===null?Math.round((seg.kind==='read'?f:1)*6):workflowOverride);
     else if(visible!==frames.indexOf(q('#workflow')))workflowOverride=null;
     const depart=clamp(x/Math.max(1,width)),intro=q('.journey-intro');
     put(intro,'intro-shift',(-depart*70).toFixed(2)+'px');put(intro,'intro-ink',(1-depart*.45).toFixed(3));
     put(intro,'intro-stage-shift',(depart*45).toFixed(2)+'px');put(intro,'intro-stage-scale',(1+.13*depart).toFixed(3));
     qa('.recent-frame').forEach((slide,j)=>{
       const rel=clamp((rail.scrollLeft-j*rail.clientWidth)/Math.max(1,rail.clientWidth),-1,1);
       const a=Math.abs(rel);
       put(slide,'copy-x',(-rel*width*.04).toFixed(2)+'px');
       put(slide,'art-x',(rel*width*.06).toFixed(2)+'px');
       put(slide,'device-turn',(-8+rel*26).toFixed(2)+'deg');
       put(slide,'device-roll',(-2+rel*7).toFixed(2)+'deg');
       put(slide,'device-scale',(1-a*.12).toFixed(3));
       put(slide,'phone-left',(-86+a*50).toFixed(2)+'%');
       put(slide,'phone-right',(86-a*50).toFixed(2)+'%');
       put(slide,'orbit-angle',(-12+rel*28).toFixed(2)+'deg');
     });
     put(runway,'journey-progress',clamp(t/Math.max(1,travel)).toFixed(4));
   }else{
     
     put(runway,'journey-progress',clamp(x/Math.max(1,max)).toFixed(4));
   }
   put(root,'site-progress',clamp(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4));
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
 function arrival(i){const first=segments.find(s=>s.index===i);return first?first.start+2:0}
 function select(i){
   workflowOverride=null;   i=clamp(i,0,Math.max(0,frames.length-1));
   if(!full){track.scrollTo({left:i*track.clientWidth,behavior:motion.matches?'smooth':'instant'});if(runway.getBoundingClientRect().top<top-50)scrollTo(startY(),!motion.matches);return true}
   scrollTo(startY()+arrival(i));return true;
 }
 function go(id,instant=false){workflowOverride=null;if(!full)return false;const i=id==='home'?0:frames.findIndex(e=>e.id===id);if(i<0)return false;scrollTo(startY()+arrival(i),instant);return true}
 function setWorkflow(index){
   index=Math.max(0,Math.min(6,index));workflowIndex=index;
   const steps=qa('[data-process-step]');
   steps.forEach((el,j)=>{el.classList.toggle('active',j===index);el.setAttribute('aria-pressed',String(j===index))});
   qa('[data-process-panel]').forEach((el,j)=>{el.classList.toggle('active',j===index);el.setAttribute('aria-hidden',String(j!==index))});
   const label=q('#workflow-phase');if(label&&steps[index])label.textContent=steps[index].querySelector('strong').textContent;
   const count=q('#workflow-stage-count');if(count)count.textContent=String(index+1).padStart(2,'0')+' / 07';
   const prev=q('#process-prev');if(prev)prev.disabled=index===0;
 }
 function chooseWorkflow(index){
   workflowOverride=index;setWorkflow(index);
   if(full){const seg=segments.find(s=>s.kind==='read'&&frames[s.index]?.id==='workflow');if(seg)scrollTo(startY()+seg.start+Math.min(seg.end-seg.start-2,Math.max(2,(seg.end-seg.start)*index/6)),true)}
 }
 function stepWithinWorkflow(delta,chapter){
   const wf=frames.indexOf(q('#workflow')),projects=frames.indexOf(q('#projects'));
   if(!full)return false;
   if(chapter===wf){
     const next=workflowIndex+delta;
     if(next>=0&&next<=6){chooseWorkflow(next);return true}
     return false;
   }
   // Reverse chapter navigation enters the end of the workflow, so each stage can be revisited.
   if(chapter===projects&&delta===-1){chooseWorkflow(6);return true}
   return false;
 }
 q('#process-prev')?.addEventListener('click',()=>chooseWorkflow(workflowIndex-1));
 q('#process-next')?.addEventListener('click',()=>{if(workflowIndex<6)chooseWorkflow(workflowIndex+1);else window.portfolioStory?.goToSection('projects')});
 function selectRail(x){
   if(!full)return false;
   const seg=segments.find(s=>s.kind==='rail');if(!seg)return false;const distance=Math.max(1,rail.scrollWidth-rail.clientWidth);
   scrollTo(startY()+seg.start+Math.max(1,Math.min(seg.end-seg.start-1,clamp(x/distance)*(seg.end-seg.start))));return true;
 }
 track.addEventListener('scroll',schedule,{passive:true});
 // Trackpad deltaX, unlike a vertical mouse wheel, doesn't advance Lenis' vertical axis.
 // Convert dominant horizontal gestures into the same timeline; don't trap overscroll at ends.
 window.addEventListener('wheel',e=>{
   workflowOverride=null;
   if(!full||!landing.offsetWidth||e.ctrlKey||Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.1)return;
   const r=runway.getBoundingClientRect();if(r.top>top+3||r.bottom<top+pin.offsetHeight-3)return;
   const t=time(),delta=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?height:1)*.8;
   if((t<1&&delta<0)||(t>=travel-1&&delta>0))return;
   e.preventDefault();e.stopImmediatePropagation();scrollTo(startY()+clamp(t+delta,0,travel),true);
 },{passive:false,capture:true});
 window.connectedJourney={select,go,selectRail,chooseWorkflow,stepWithinWorkflow,layout:scheduleLayout,full:()=>full,pinned:()=>full,reset:()=>{if(!full)track.scrollLeft=0;schedule()},inspect:()=>({travel,width,segments:segments.map(s=>({...s,id:frames[s.index]?.id||'',title:frames[s.index]?.dataset.chapter||''}))})};
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',scheduleLayout,{passive:true});desktop.addEventListener('change',scheduleLayout);motion.addEventListener('change',scheduleLayout);
 const ro=new ResizeObserver(scheduleLayout);ro.observe(track);ro.observe(rail);
 new MutationObserver(scheduleLayout).observe(track,{childList:true});new MutationObserver(scheduleLayout).observe(rail,{childList:true});new MutationObserver(scheduleLayout).observe(landing,{attributes:true,attributeFilter:['style']});
 const init=()=>{scheduleLayout();const id=location.hash.slice(1);if(defs.some(([x])=>x===id))requestAnimationFrame(()=>go(id,true))};
 document.addEventListener('alpine:initialized',init);document.fonts?.ready.then(init);scheduleLayout();
})();
