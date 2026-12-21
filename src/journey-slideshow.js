import {gsap} from 'gsap';
import {isArabic} from './locale.js';

export function initJourneySlideshow(){
 const scene=document.querySelector('.org-journey');if(!scene)return;
 const slides=[...scene.querySelectorAll('.org-journey-slide')],count=scene.querySelector('.org-journey-count'),bar=scene.querySelector('.org-journey-progress i');
 const reduce=matchMedia('(prefers-reduced-motion:reduce)'),controller=new AbortController();
 let index=0,visible=false,paused=reduce.matches,hover=false,focused=false,timer=null,tween=null;
 const listen=(target,event,fn)=>target.addEventListener(event,fn,{signal:controller.signal});
 const toggle=document.createElement('button');toggle.type='button';toggle.className='journey-playback';scene.querySelector('.org-journey-controls').append(toggle);
 count.removeAttribute('aria-live');scene.setAttribute('aria-roledescription',isArabic()?'عرض شرائح':'carousel');scene.classList.add('is-slideshow');
 const status=()=>{toggle.textContent=paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',isArabic()?(paused?'تشغيل عرض الشرائح':'إيقاف عرض الشرائح مؤقتاً'):(paused?'Play slideshow':'Pause slideshow'));toggle.setAttribute('aria-pressed',String(paused));};
 const schedule=()=>{clearTimeout(timer);if(visible&&!paused&&!hover&&!focused&&!document.hidden)timer=setTimeout(()=>show(index+1),6500)};
 function show(next){index=(next+slides.length)%slides.length;tween?.kill();slides.forEach((slide,i)=>{slide.inert=i!==index;slide.setAttribute('aria-hidden',String(i!==index));slide.classList.toggle('is-current',i===index);gsap.set(slide,{clearProps:'opacity,transform'})});scene.dataset.active=index;count.textContent=`0${index+1} / 0${slides.length}`;bar.style.transform=`scaleX(${(index+1)/slides.length})`;if(!reduce.matches)tween=gsap.fromTo(slides[index],{opacity:0,x:isArabic()?-28:28},{opacity:1,x:0,duration:.85,ease:'power2.out',clearProps:'opacity,transform'});schedule();}
 scene.querySelectorAll('[data-journey-step]').forEach(button=>listen(button,'click',()=>show(index+Number(button.dataset.journeyStep))));
 listen(toggle,'click',()=>{paused=!paused;status();schedule()});
 listen(scene,'pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});listen(scene,'pointerleave',()=>{hover=false;schedule()});
 listen(scene,'focusin',()=>{focused=true;schedule()});listen(scene,'focusout',e=>{if(!scene.contains(e.relatedTarget)){focused=false;schedule()}});
 listen(document,'visibilitychange',schedule);listen(reduce,'change',()=>{paused=reduce.matches;status();schedule()});
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule()},{threshold:.25});observer.observe(scene);
 slides.forEach((slide,i)=>{slide.setAttribute('role','group');slide.setAttribute('aria-roledescription',isArabic()?'شريحة':'slide');slide.setAttribute('aria-label',`${i+1} / ${slides.length}`)});
 status();show(0);
 return()=>{controller.abort();observer.disconnect();clearTimeout(timer);tween?.kill();toggle.remove()};
}
