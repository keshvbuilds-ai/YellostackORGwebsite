import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

// Static HTML remains the source of truth for deep links, crawlers and no-JS visits.
export function initRouter(mount){
 let dispose=mount(),request=null,serial=0,renderedRoute=location.pathname+location.search;
 history.scrollRestoration='manual';
 const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 const remember=()=>history.replaceState({...history.state,scroll:[scrollX,scrollY]},'');
 async function navigate(href,{pop=false,scroll=null}={}){
  const url=new URL(href,location.href),id=++serial;
  request?.abort();request=new AbortController();
  document.documentElement.classList.add('route-loading');
  try{
   const response=await fetch(url,{signal:request.signal,headers:{Accept:'text/html'}});
   if(!response.ok||!response.headers.get('content-type')?.includes('text/html'))throw new Error('Unavailable page');
   const next=new DOMParser().parseFromString(await response.text(),'text/html');
   if(!next.querySelector('main')||!next.querySelector('.site-header'))throw new Error('Invalid page');
   if(id!==serial)return;
   if(!pop)remember();
   const previous=document.querySelector('.studio-nav [aria-current="page"]');
   try{sessionStorage.setItem('yellostack-nav',previous?.pathname||location.pathname)}catch{}
   const oldMain=document.querySelector('main');
   if(!reduce())await gsap.to(oldMain,{opacity:0,y:-10,duration:.18,ease:'power2.in'});
   if(id!==serial)return;
   const agent=document.querySelector('body>.yello-agent'),launch=document.querySelector('.agent-header-launch');
   dispose?.();
   if(!pop)history.pushState({},'',url);
   renderedRoute=url.pathname+url.search;
   document.title=next.title;
   const metadata='meta[name="description"],meta[property^="og:"],meta[name^="twitter:"],link[rel="canonical"],link[rel="alternate"],script[type="application/ld+json"]';
   document.head.querySelectorAll(metadata).forEach(el=>el.remove());
   next.head.querySelectorAll(metadata).forEach(el=>document.head.append(document.importNode(el,true)));
   document.body.className=next.body.className;
   document.body.dataset.page=next.body.dataset.page;
   document.body.replaceChildren(...Array.from(next.body.childNodes).map(el=>document.importNode(el,true)));
   if(agent)document.body.append(agent);
   if(launch)document.querySelector('.header-actions').insertBefore(launch,document.querySelector('.language-toggle'));
   window.scrollTo({top:0,behavior:'instant'});
   dispose=mount();
   const main=document.querySelector('main');
   main.setAttribute('tabindex','-1');main.focus({preventScroll:true});
   if(!reduce())gsap.fromTo(main,{opacity:0,y:12},{opacity:1,y:0,duration:.45,ease:'power2.out',clearProps:'opacity,transform'});
   ScrollTrigger.refresh();
   if(scroll)window.scrollTo({left:scroll[0],top:scroll[1],behavior:'instant'});
   else if(url.hash){const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));target?.scrollIntoView({behavior:'instant'});}
   document.dispatchEvent(new CustomEvent('site:arrived'));
  }catch(error){if(error.name!=='AbortError'&&id===serial)location.assign(url.href)}
  finally{if(id===serial)document.documentElement.classList.remove('route-loading')}
 }
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.hasAttribute('download')||link.target&&link.target!=='_self')return;
  const url=new URL(link.href);
  if(url.origin!==location.origin||/\.[a-z0-9]+$/i.test(url.pathname)||!['http:','https:'].includes(url.protocol))return;
  if(url.pathname===location.pathname&&url.search===location.search){if(url.hash)return;event.preventDefault();window.scrollTo({top:0,behavior:reduce()?'instant':'smooth'});return;}
  event.preventDefault();navigate(url.href);
 });
 document.addEventListener('site:navigate',e=>navigate(e.detail.url));
 window.addEventListener('popstate',e=>{if(location.pathname+location.search===renderedRoute)return;navigate(location.href,{pop:true,scroll:e.state?.scroll||[0,0]})});
}
