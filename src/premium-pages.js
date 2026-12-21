import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export {initJourneySlideshow as initPremiumPageControls} from './journey-slideshow.js';
export function animatePremiumPages(){if(!document.body.classList.contains('inner-page'))return()=>{};
 const media=gsap.matchMedia();
 // Keep motion reversible and tied to scroll; native content remains accessible without JS.
 document.querySelectorAll('.inner-page .story .large-copy').forEach(el=>{const words=el.textContent.trim().split(/\s+/);el.textContent='';words.forEach((word,i)=>{const span=document.createElement('span');span.textContent=word;span.className='org-reading-word';el.append(span);if(i<words.length-1)el.append(' ')});gsap.fromTo(el.children,{color:'#c8c9c0'},{color:'#171815',stagger:.08,ease:'none',scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 45%',scrub:.5}})});
 const wide=document.querySelector('.inner-page .wide-image');if(wide)gsap.fromTo(wide,{clipPath:'inset(8% 10% round 32px)'},{clipPath:'inset(0% 0% round 24px)',ease:'none',scrollTrigger:{trigger:wide,start:'top 90%',end:'top 15%',scrub:.5}});
 document.querySelectorAll('.inner-page .contact-band').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 5% round 42px)'},{clipPath:'inset(0 0% round 30px)',ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 45%',scrub:.5}}));
 document.querySelectorAll('.sector-subnav a[href^="#"],.org-page-index a[href^="#"]').forEach(link=>{const target=document.querySelector(link.hash);if(target)ScrollTrigger.create({trigger:target,start:'top 40%',end:'bottom 40%',onToggle:s=>{link.classList.toggle('is-active',s.isActive);if(s.isActive)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}})});
 media.add('(min-width:1050px) and (min-height:760px)',()=>{
 const image=document.querySelector('.sector-hero-grid figure img');if(image)gsap.fromTo(image,{scale:1.04,yPercent:-3},{scale:1.12,yPercent:4,ease:'none',scrollTrigger:{trigger:'.sector-hero',start:'top top',end:'bottom top',scrub:.5}});
 return()=>document.querySelector('.org-journey')?.classList.remove('is-pinned');
 });return()=>{media.revert();document.querySelectorAll('.org-reading-word').forEach(span=>span.replaceWith(span.textContent))};
}

