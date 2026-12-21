import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

export function initExpertiseControls(){
 const root=document.querySelector('.ex-chapters');if(!root)return;
 root.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>ScrollTrigger.refresh()));
 const links=[...document.querySelectorAll('.ex-chapter-nav a')];
 const observer=new IntersectionObserver(entries=>{const active=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!active)return;links.forEach(link=>{if(link.hash==='#'+active.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})},{rootMargin:'-25% 0px -45% 0px',threshold:0});
 root.querySelectorAll('.ex-chapter').forEach(el=>observer.observe(el));
 return()=>observer.disconnect();
}
export function animateExpertise(){
 if(!document.querySelector('.ex-chapters'))return()=>{};
 const context=gsap.context(()=>{
  gsap.to('.ex-nav-progress i',{scaleX:1,ease:'none',scrollTrigger:{trigger:'.ex-chapters',start:'top 50%',end:'bottom 50%',scrub:.5}});
  document.querySelectorAll('.ex-chapter').forEach(chapter=>{
   const visual=chapter.querySelector('.ex-visual');
   gsap.from(visual,{opacity:0,y:35,duration:1.1,scrollTrigger:{trigger:visual,start:'top 88%',once:true}});
   visual.querySelectorAll('.ex-line').forEach(line=>{const length=line.getTotalLength();gsap.fromTo(line,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:visual,start:'top 85%',end:'center 48%',scrub:.7}})});
   gsap.from(visual.querySelectorAll('.ex-node,.ex-core,.ex-float'),{opacity:.2,y:14,stagger:.06,duration:1,scrollTrigger:{trigger:visual,start:'top 80%',once:true}});
  });
  gsap.from('.ex-method-grid article',{opacity:0,y:25,stagger:.12,duration:.9,scrollTrigger:{trigger:'.ex-method-grid',start:'top 88%',once:true}});
 });return()=>context.revert();
}
