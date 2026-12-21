import {gsap} from 'gsap';
export function initServicePanels(){
 document.querySelectorAll('.services-showcase').forEach(section=>{const pages=[...section.querySelectorAll('.service-page')],track=section.querySelector('.service-pages'),prev=section.querySelector('.services-prev'),next=section.querySelector('.services-next');let index=0;
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('motion-paused');
 function change(n){index=Math.max(0,Math.min(pages.length-1,n));pages.forEach((p,i)=>p.inert=i!==index);prev.disabled=index===0;next.disabled=index===pages.length-1;section.querySelector('.services-position b').textContent=String(index+1).padStart(2,'0');gsap.to(track,{xPercent:index*100*(document.documentElement.dir==='rtl'?1:-1),duration:reduced()?0:.85,ease:'power3.inOut',overwrite:true});pages.forEach(p=>p.classList.remove('has-active'));section.querySelectorAll('.service-panel').forEach(p=>p.classList.remove('active'))}
 prev.addEventListener('click',()=>change(index-1));next.addEventListener('click',()=>change(index+1));
 pages.forEach(p=>{const panels=[...p.querySelectorAll('.service-panel')];function select(panel){p.classList.add('has-active');panels.forEach(el=>el.classList.toggle('active',el===panel))}function clear(){p.classList.remove('has-active');panels.forEach(el=>el.classList.remove('active'))}panels.forEach(panel=>{panel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(panel)});panel.addEventListener('focus',()=>select(panel));});p.addEventListener('pointerleave',clear);p.addEventListener('focusout',e=>{if(!p.contains(e.relatedTarget))clear()})});
 });
}
