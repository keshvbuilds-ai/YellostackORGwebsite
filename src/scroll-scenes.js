import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export function animateScenes(){
 const media=gsap.matchMedia();media.add('(min-width: 1050px) and (min-height: 700px)',()=>{
  document.body.classList.add('scenes-pinned');
  const about=document.querySelector('.home .introduction');if(about){gsap.timeline({scrollTrigger:{id:'about-held',trigger:about,start:'top 77px',end:'+=450',pin:true,scrub:1,anticipatePin:1}}).fromTo(about.querySelector('.intro-bottom'),{y:35,opacity:.3},{y:0,opacity:1,ease:'none'})}
  document.querySelectorAll('.connected-scenes').forEach(section=>{const track=section.querySelector('.connected-track'),cards=[...section.querySelectorAll('.connected-card')],distance=()=>Math.max(0,track.scrollWidth-section.querySelector('.connected-viewport').clientWidth);let selected=-1;
   gsap.to(track,{x:()=>-distance(),ease:'none',scrollTrigger:{id:'connected-slide',trigger:section,start:'top 77px',end:()=>'+='+Math.round(distance()*1.1),pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true,onUpdate:s=>{const index=Math.min(2,Math.floor(s.progress*3));if(index!==selected){selected=index;section.querySelector('.connected-status b').textContent=String(index+1).padStart(2,'0')}gsap.set(section.querySelector('.connected-progress i'),{scaleX:s.progress})}}});
   cards.forEach(card=>gsap.fromTo(card.querySelector('.scene-image img'),{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:1}}));
  });
  return()=>document.body.classList.remove('scenes-pinned');
 });
 document.querySelectorAll('.expertise-section,.profile-download,.purpose').forEach(section=>gsap.fromTo(section,{clipPath:'inset(0 2.5% 0 2.5% round 28px)'},{clipPath:'inset(0 0% 0 0% round 0px)',ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'top 30%',scrub:.8}}));
 const rail=document.querySelector('.chapter-rail');if(rail){rail.querySelectorAll('a').forEach(a=>{const target=document.querySelector(a.getAttribute('href'));if(target)ScrollTrigger.create({trigger:target,start:'top 50%',end:'bottom 50%',onToggle:s=>a.classList.toggle('is-active',s.isActive)})})}
 return()=>{media.revert();document.querySelectorAll('.connected-status b').forEach(e=>e.textContent='01');document.querySelectorAll('.connected-progress i').forEach(e=>e.style.transform='scaleX(0)')};
}
