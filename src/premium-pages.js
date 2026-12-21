import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export function initPremiumPageControls(){
 const scene=document.querySelector('.org-journey');if(!scene)return;
 const viewport=scene.querySelector('.org-journey-window'),slides=[...scene.querySelectorAll('.org-journey-slide')];
 scene.querySelectorAll('[data-journey-step]').forEach(button=>button.addEventListener('click',()=>{const trigger=ScrollTrigger.getById('org-capability-journey');const current=Number(scene.dataset.active||0);const next=Math.max(0,Math.min(2,current+Number(button.dataset.journeyStep)));if(trigger){window.scrollTo({top:trigger.start+(trigger.end-trigger.start)*next/2,behavior:'instant'})}else{viewport.scrollTo({left:(document.documentElement.dir==='rtl'?-1:1)*slides[next].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});slides[next].scrollIntoView({block:'nearest',inline:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}));
 const observer=new IntersectionObserver(entries=>{if(scene.classList.contains('is-pinned'))return;entries.forEach(entry=>{if(entry.isIntersecting){const index=slides.indexOf(entry.target);scene.dataset.active=index;scene.querySelector('.org-journey-count').textContent=`0${index+1} / 03`;scene.querySelector('.org-journey-progress i').style.transform=`scaleX(${(index+1)/3})`}})},{root:viewport,threshold:.6});slides.forEach(s=>observer.observe(s));
}
export function animatePremiumPages(){if(!document.body.classList.contains('inner-page'))return()=>{};
 const media=gsap.matchMedia();
 // Keep motion reversible and tied to scroll; native content remains accessible without JS.
 document.querySelectorAll('.inner-page .story .large-copy').forEach(el=>{const words=el.textContent.trim().split(/\s+/);el.textContent='';words.forEach((word,i)=>{const span=document.createElement('span');span.textContent=word;span.className='org-reading-word';el.append(span);if(i<words.length-1)el.append(' ')});gsap.fromTo(el.children,{color:'#c8c9c0'},{color:'#171815',stagger:.08,ease:'none',scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 45%',scrub:.5}})});
 const wide=document.querySelector('.inner-page .wide-image');if(wide)gsap.fromTo(wide,{clipPath:'inset(8% 10% round 32px)'},{clipPath:'inset(0% 0% round 24px)',ease:'none',scrollTrigger:{trigger:wide,start:'top 90%',end:'top 15%',scrub:.5}});
 document.querySelectorAll('.inner-page .contact-band').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 5% round 42px)'},{clipPath:'inset(0 0% round 30px)',ease:'none',scrollTrigger:{trigger:el,start:'top 95%',end:'top 45%',scrub:.5}}));
 document.querySelectorAll('.sector-subnav a[href^="#"],.org-page-index a[href^="#"]').forEach(link=>{const target=document.querySelector(link.hash);if(target)ScrollTrigger.create({trigger:target,start:'top 40%',end:'bottom 40%',onToggle:s=>{link.classList.toggle('is-active',s.isActive);if(s.isActive)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')}})});
 media.add('(min-width:1050px) and (min-height:760px)',()=>{
 const scene=document.querySelector('.org-journey');if(scene){scene.classList.add('is-pinned');const track=scene.querySelector('.org-journey-track'),viewport=scene.querySelector('.org-journey-window');viewport.scrollLeft=0;const distance=()=>track.scrollWidth-viewport.clientWidth;const direction=document.documentElement.dir==='rtl'?1:-1;
 gsap.to(track,{x:()=>direction*distance(),ease:'none',scrollTrigger:{id:'org-capability-journey',trigger:scene,start:'top 78px',end:()=>'+='+Math.max(1600,distance()),pin:true,scrub:.5,anticipatePin:1,invalidateOnRefresh:true,onUpdate:s=>{const index=Math.min(2,Math.round(s.progress*2));scene.dataset.active=index;scene.querySelector('.org-journey-count').textContent=`0${index+1} / 03`;gsap.set(scene.querySelector('.org-journey-progress i'),{scaleX:.333+s.progress*.667})}}});
 track.querySelectorAll('a').forEach((link,i)=>link.addEventListener('focus',()=>{const t=ScrollTrigger.getById('org-capability-journey');if(t)window.scrollTo({top:t.start+(t.end-t.start)*i/2,behavior:'instant'})}));
 }
 const image=document.querySelector('.sector-hero-grid figure img');if(image)gsap.fromTo(image,{scale:1.04,yPercent:-3},{scale:1.12,yPercent:4,ease:'none',scrollTrigger:{trigger:'.sector-hero',start:'top top',end:'bottom top',scrub:.5}});
 return()=>document.querySelector('.org-journey')?.classList.remove('is-pinned');
 });return()=>{media.revert();document.querySelectorAll('.org-reading-word').forEach(span=>span.replaceWith(span.textContent))};
}

