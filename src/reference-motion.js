import {depthSequence} from './premium-details.js';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {characters} from './scroll-choreography.js';

export function referenceMotion(){
 const media=gsap.matchMedia(),clean=[];
 const hero=document.querySelector('.studio-hero');if(!hero)return()=>{};
 const entrance=gsap.timeline({defaults:{duration:1.1,ease:'power2.out'}});
 if(!hero.classList.contains('organisation-hero'))entrance.fromTo('.studio-hero .studio-badge,.studio-hero-intro',{opacity:0,y:20,filter:'blur(6px)'},{opacity:1,y:0,filter:'blur(0px)',stagger:.13},0)
  .fromTo('.studio-hero .word-inner',{opacity:0,y:8,filter:'blur(8px)'},{opacity:1,y:0,filter:'blur(0px)',stagger:.045},.25)
  .fromTo('.studio-hero-bottom,.studio-hero-actions',{opacity:0,y:18,filter:'blur(5px)'},{opacity:1,y:0,filter:'blur(0px)',stagger:.1},.55)
  .fromTo('.studio-reel',{opacity:0,y:30,filter:'blur(6px)'},{opacity:1,y:0,filter:'blur(0px)'},.65);
 media.add({desktop:'(min-width:1050px)',mobile:'(max-width:1049px)'},context=>{
  const mobile=context.conditions.mobile;
  const story=document.querySelector('.story-track'),about=story.querySelector('.studio-about');const holdStory=(innerWidth>=1050&&innerHeight>=700)||(innerWidth>=360&&innerWidth<700&&innerHeight>=760);if(holdStory){story.classList.add('is-held');
  const chars=[...about.querySelectorAll('h2,.studio-about-copy>p')].flatMap(characters);
  gsap.timeline({scrollTrigger:{id:'studio-about',trigger:story,start:'top top',end:'bottom bottom',scrub:.3,invalidateOnRefresh:true}})
   .fromTo(chars,{color:'#c4c4c4'},{color:'#111111',duration:.02,stagger:{amount:.98},ease:'none'},0)
   .fromTo(about.querySelector('.studio-pill'),{autoAlpha:0,y:16,filter:'blur(8px)'},{autoAlpha:1,y:0,filter:'blur(0px)',duration:.55,ease:'power2.out'},1);}
  const depth=document.querySelector('.depth-track');let disposeDepth;
  {depth.classList.add('is-held');const section=depth.querySelector('.studio-depth');section.classList.add('is-depth-scene');const cards=[...section.querySelectorAll('.depth-card')];
   disposeDepth=depthSequence(depth,section,mobile);
  }
  const track=document.querySelector('.services-track'),section=track.querySelector('.studio-services');track.classList.add('is-held');section.classList.add('is-presenting');
  const slides=[...section.querySelectorAll('.studio-service-slide')],arts=[...section.querySelectorAll('.studio-service-art')],dots=[...section.querySelectorAll('.studio-service-position span')];
  const headingChars=characters(section.querySelector('h2'));
  const activate=()=>{const values=slides.map(s=>Number(gsap.getProperty(s,'opacity'))),index=values.indexOf(Math.max(...values));section.dataset.active=String(index+1);slides.forEach((s,i)=>{s.inert=i!==index;s.classList.toggle('is-active',i===index);dots[i]?.classList.toggle('is-active',i===index)})};
  gsap.set(slides,{autoAlpha:0,y:24,filter:'none'});gsap.set(arts,{autoAlpha:0});gsap.set([slides[0],arts[0]],{autoAlpha:1,y:0,filter:'blur(0px)'});activate();
  const tl=gsap.timeline({onUpdate:activate,scrollTrigger:{id:'studio-service-slides',trigger:track,start:()=>`top -${Math.max(0,section.offsetHeight-innerHeight)}px`,end:'bottom bottom',scrub:mobile?1.5:.4,invalidateOnRefresh:true}});
  gsap.fromTo(headingChars,{opacity:0,y:8,filter:'blur(4px)'},{opacity:1,y:0,filter:'blur(0px)',stagger:.015,duration:.45,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 80%',toggleActions:'play none none reverse'}});
  const titles=slides.map(s=>characters(s.querySelector('h3')));gsap.set(titles.flat(),{opacity:0,filter:'blur(4px)'});tl.to(titles[0],{opacity:1,filter:'blur(0px)',duration:.2,stagger:{amount:.14},ease:'none'},0);
  [0.5,1.6].forEach((at,j)=>{tl.to(slides[j],{autoAlpha:0,y:-30,filter:'none',duration:.3,ease:'none'},at).to(arts[j],{autoAlpha:0,duration:.35,ease:'none'},at)
   .to(arts[j+1],{autoAlpha:1,duration:.35,ease:'none'},at+.075).to(slides[j+1],{autoAlpha:1,y:0,filter:'blur(0px)',duration:.3,ease:'none'},at+.15).to(titles[j+1],{opacity:1,filter:'blur(0px)',duration:.2,stagger:{amount:.14},ease:'none'},at+.175)});
  tl.to({}, {duration:.3},2.5);
  return()=>{disposeDepth?.();story.classList.remove('is-held');depth.classList.remove('is-held');depth.querySelector('.studio-depth').classList.remove('is-depth-scene');track.classList.remove('is-held');section.classList.remove('is-presenting');delete section.dataset.active;slides.forEach(s=>{s.inert=false;s.classList.remove('is-active')})};
 });
 media.add('(prefers-reduced-motion:reduce)',()=>{
  document.querySelectorAll('.studio-about-copy h2,.studio-about-copy>p').forEach(p=>gsap.fromTo(characters(p),{color:'#aaa'},{color:'#111',stagger:.025,ease:'none',scrollTrigger:{trigger:p,start:'top 85%',end:'bottom 55%',scrub:.3}}));
 });
 document.querySelectorAll('.studio-project-image,.project-caption,.studio-section-heading,.studio-company-copy,.studio-engagement>h2,.engagement-cards,.clients-section,.studio-contact>div,.studio-contact>.button').forEach(el=>gsap.fromTo(el,{autoAlpha:0,y:30,filter:'blur(6px)'},{autoAlpha:1,y:0,filter:'blur(0px)',duration:1.15,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}}));
 document.querySelectorAll('.company-floating-image').forEach((el,i)=>gsap.fromTo(el,{rotation:i?12:-12,y:50},{rotation:i?4:-4,y:-30,ease:'none',scrollTrigger:{trigger:'.studio-company',start:'top bottom',end:'bottom top',scrub:.5}}));
 const background=document.querySelector('.studio-page-background'),projects=document.querySelector('.studio-projects'),depth=document.querySelector('.depth-track'),services=document.querySelector('.services-track');
 ScrollTrigger.create({start:0,end:'max',onUpdate:()=>{const h=innerHeight,p=projects.getBoundingClientRect().top,d=depth.getBoundingClientRect().top,s=services.getBoundingClientRect();const fadeOut=gsap.utils.clamp(0,1,(h-p)/(h*.55)),fadeIn=gsap.utils.clamp(0,1,(h-d)/(h*.55));background.style.opacity=String(1-fadeOut+fadeIn);document.body.classList.toggle('in-dark-scene',s.top<80&&s.bottom>80)}});
 clean.push(()=>{background.style.removeProperty('opacity');document.body.classList.remove('in-dark-scene')});
 media.add('(min-width:360px)',()=>{
  const reel=document.querySelector('.studio-reel'),track=reel.querySelector('.studio-reel-track'),set=track.firstElementChild;let position=track.scrollLeft,held=false,visible=false;reel.classList.add('is-looping');
  const tick=()=>{if(!visible||document.hidden)return;if(held){position=track.scrollLeft;return}const distance=set.offsetWidth+parseFloat(getComputedStyle(track).gap);position=(position+61.12*Math.min(gsap.ticker.deltaRatio(60)/60,.05))%distance;track.scrollLeft=position};
  const hold=()=>held=true,release=()=>held=false,focusout=e=>{if(!reel.contains(e.relatedTarget))held=false};
  reel.addEventListener('pointerdown',hold);window.addEventListener('pointerup',release);reel.addEventListener('pointercancel',release);reel.addEventListener('focusin',hold);reel.addEventListener('focusout',focusout);
  const trigger=ScrollTrigger.create({trigger:reel,start:'top bottom',end:'bottom top',onToggle:s=>{visible=s.isActive;if(visible)gsap.ticker.add(tick);else gsap.ticker.remove(tick)}});
  return()=>{trigger.kill();gsap.ticker.remove(tick);reel.classList.remove('is-looping');reel.removeEventListener('pointerdown',hold);window.removeEventListener('pointerup',release);reel.removeEventListener('pointercancel',release);reel.removeEventListener('focusin',hold);reel.removeEventListener('focusout',focusout)};
 });
 return()=>{media.revert();clean.forEach(f=>f())};
}
