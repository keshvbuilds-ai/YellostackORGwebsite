import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

export function initScrollEcho(){
 const rail=document.querySelector('.scroll-echo');if(!rail)return;const ticks=[...rail.children],reduce=matchMedia('(prefers-reduced-motion:reduce)');let position=0,target=0,echo=0,running=false;
 const paint=()=>{const delta=Math.min(gsap.ticker.deltaRatio(60),3);position+=(target-position)*(1-Math.pow(.82,delta));echo+=(position-echo)*(1-Math.pow(.94,delta));ticks.forEach((tick,i)=>{const main=Math.exp(-Math.pow((i-position)/1.5,2)),trail=Math.exp(-Math.pow((i-echo)/3,2));tick.style.width=`${(i%5===0?32:20)+main*29+trail*9}px`;tick.style.opacity=String(.2+main*.65+trail*.15)});if(Math.abs(target-position)<.002&&Math.abs(position-echo)<.002){gsap.ticker.remove(paint);running=false}};
 const update=()=>{target=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*(ticks.length-1);if(reduce.matches){position=echo=target;paint();return}if(!running){running=true;gsap.ticker.add(paint)}};
 window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);reduce.addEventListener('change',update);update();return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);reduce.removeEventListener('change',update);gsap.ticker.remove(paint)};
}

export function initServiceVideos(){
 const stage=document.querySelector('.studio-service-stage');if(!stage)return;const videos=[...stage.querySelectorAll('video')],section=stage.closest('.studio-services'),reduce=matchMedia('(prefers-reduced-motion:reduce)');let visible=false;
 function sync(){videos.forEach((video,i)=>{const active=visible&&!document.hidden&&!reduce.matches&&(section.classList.contains('is-presenting')||i===0);if(active){if(!video.getAttribute('src'))video.src=video.dataset.src;video.play().catch(()=>{})}else video.pause()})}
 const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{rootMargin:'120px'});visibility.observe(stage);
 const mutation=new MutationObserver(sync);mutation.observe(section,{attributes:true,attributeFilter:['data-active','class']});reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);return()=>{visibility.disconnect();mutation.disconnect();reduce.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);videos.forEach(v=>v.pause())};
}

export {depthSequence} from './depth-scene.js';
