import {gsap} from 'gsap';
const key='yellostack-project-transition';
const permitted=()=>innerWidth>=768&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.body.classList.contains('motion-paused');
export function initProjectTransitions(){
 let entry;try{entry=JSON.parse(sessionStorage.getItem(key)||'null');sessionStorage.removeItem(key)}catch{}
 const target=document.querySelector('.sector-hero figure');
 if(entry&&entry.path===location.pathname&&Date.now()-entry.time<8000&&target&&permitted()){
  const portal=document.createElement('div');portal.className='project-transition-portal';portal.setAttribute('aria-hidden','true');const img=document.createElement('img');img.src=entry.image;img.alt='';portal.append(img);document.body.append(portal);
  gsap.set(portal,{left:entry.rect.x,top:entry.rect.y,width:entry.rect.width,height:entry.rect.height});
  requestAnimationFrame(()=>{const r=target.getBoundingClientRect();gsap.to(portal,{left:r.left,top:r.top,width:r.width,height:r.height,duration:1.15,ease:'power4.inOut',onComplete:()=>gsap.to(portal,{opacity:0,duration:.25,onComplete:()=>portal.remove()})})});
  setTimeout(()=>portal.remove(),2500);
 }
 document.querySelectorAll('.studio-project-image').forEach(link=>link.addEventListener('click',e=>{
  if(!permitted()||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const image=link.querySelector('img');if(!image)return;const r=link.getBoundingClientRect();
  try{sessionStorage.setItem(key,JSON.stringify({path:new URL(link.href).pathname,image:image.currentSrc,rect:{x:r.x,y:r.y,width:r.width,height:r.height},time:Date.now()}))}catch{}
 }));
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  const cursor=document.createElement('div');cursor.className='project-cursor';cursor.setAttribute('aria-hidden','true');cursor.textContent='Explore ↗';document.body.append(cursor);
  document.querySelectorAll('.studio-project-image').forEach(link=>{
   link.addEventListener('pointermove',e=>{if(!permitted())return;cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
   link.addEventListener('pointerenter',()=>{if(permitted())cursor.classList.add('is-visible')});link.addEventListener('pointerleave',()=>cursor.classList.remove('is-visible'));link.addEventListener('click',()=>cursor.classList.remove('is-visible'));
  });
 }
}
