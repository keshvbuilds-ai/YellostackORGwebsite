import {gsap} from 'gsap';
export function initNavigationIndicator(){
 const nav=document.querySelector('.studio-nav');if(!nav)return;
 const links=[...nav.querySelectorAll('a')],current=nav.querySelector('[aria-current="page"]'),slider=nav.querySelector('.nav-slider');
 const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('motion-paused');
 const position=link=>({x:link.offsetLeft,y:link.offsetTop,width:link.offsetWidth,height:link.offsetHeight});
 let previous;try{previous=sessionStorage.getItem('yellostack-nav')}catch{}
 const update=()=>{if(!current||!nav.offsetWidth){slider.hidden=true;return}slider.hidden=false;if(!gsap.isTweening(slider))gsap.set(slider,position(current));nav.classList.add('indicator-ready')};
 update();
 if(current&&nav.offsetWidth&&previous&&!reduce()){const from=links.find(a=>a.pathname===previous);if(from&&from!==current){gsap.fromTo(slider,position(from),{...position(current),duration:.65,ease:'power3.inOut'})}}
 links.forEach(link=>link.addEventListener('click',()=>{try{sessionStorage.setItem('yellostack-nav',current?.pathname||location.pathname)}catch{}}));
 const observer=new ResizeObserver(update);observer.observe(nav);document.fonts.ready.then(()=>{if(nav.isConnected)update()});
 document.querySelectorAll('.overlay-column a').forEach(link=>{if(link.pathname===location.pathname&&!link.hash)link.setAttribute('aria-current','page')});
 return()=>{observer.disconnect();gsap.killTweensOf(slider)};
}
