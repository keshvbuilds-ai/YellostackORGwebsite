import {animateExpertise,initExpertiseControls} from './expertise-premium.js';
import {initRouter} from './router.js';
import {animatePremiumPages,initPremiumPageControls} from './premium-pages.js';
import {initOrganisationHero} from './organisation-hero.js';
import {initLocale,translate,isArabic} from './locale.js';
import {initAgent} from './agent.js';
import {initScrollEcho,initServiceVideos} from './premium-details.js';
import {initNavigationIndicator} from './navigation-indicator.js';
import {initProjectTransitions} from './project-transitions.js';
import {animateStudio,initStudioReel} from './studio-motion.js';
import {animateScenes} from './scroll-scenes.js';
import {initServicePanels} from './service-panels.js';
import Lenis from 'lenis';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);gsap.ticker.lagSmoothing(0);ScrollTrigger.config({ignoreMobileResize:true});
function mountPage(){
const lifecycle=new AbortController(),pageCleanup=[];let disposed=false;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let manualPaused=false;
initLocale();
if(!document.querySelector('body>.yello-agent'))initAgent();
pageCleanup.push(initOrganisationHero());
pageCleanup.push(initPremiumPageControls(),initExpertiseControls());
const nav=$('#main-nav'),menu=$('.menu-trigger');let menuTween=null;
function closeMenu(){if(!nav.open)return;menuTween?.kill();nav.close();menu.setAttribute('aria-expanded','false');document.body.classList.remove('menu-is-open');lenis?.start();menu.focus()}
menu?.addEventListener('click',()=>{nav.showModal();menu.setAttribute('aria-expanded','true');document.body.classList.add('menu-is-open');lenis?.stop();if(!reduced.matches&&!manualPaused)menuTween=gsap.fromTo('#main-nav .overlay-column,#main-nav .menu-brand-signature,#main-nav .apolo-menu-close',{opacity:0,y:24},{opacity:1,y:0,stagger:.07,duration:.7,ease:'power3.out',clearProps:'transform,opacity'});});
$('.menu-close')?.addEventListener('click',closeMenu);nav?.addEventListener('cancel',e=>{e.preventDefault();closeMenu()});$$('#main-nav a').forEach(a=>a.addEventListener('click',closeMenu));
initServicePanels();initStudioReel();pageCleanup.push(initNavigationIndicator());initProjectTransitions();
let scrollQueued=false;function headerState(){$('.site-header')?.classList.toggle('scrolled',scrollY>85);scrollQueued=false}window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(headerState)}},{passive:true,signal:lifecycle.signal});headerState();
// Service accordions remain native controls, including when JavaScript is absent.
$$('.service-accordions details').forEach(d=>d.addEventListener('toggle',()=>{requestAnimationFrame(()=>ScrollTrigger.refresh())}));
// Client-side filters operate on the static, crawlable sector directory.
const search=$('#sector-search');let selectedFilter='all';if(search)search.value=new URLSearchParams(location.search).get('q')||'';
function filterSectors(){const q=(search?.value||'').trim().toLowerCase();let count=0;$$('.sector-card').forEach(card=>{const show=(selectedFilter==='all'||card.dataset.group===selectedFilter)&&(!q||card.dataset.search.includes(q));card.hidden=!show;if(show)count++});const label=$('.result-count');if(label)label.textContent=q||selectedFilter!=='all'?`${count} ${count===1?'sector':'sectors'} matching your selection.`:'8 sectors. One connected partner.';if($('.no-results'))$('.no-results').hidden=count!==0;if(isArabic()&&label)label.textContent=(q||selectedFilter!=='all')?`${count} ${translate("Matching sectors")}`:translate('8 sectors. One connected partner.');const visible=$$('.sector-card:not([hidden])');if(visible.length)gsap.set(visible,{clearProps:'opacity,visibility,transform'});ScrollTrigger.refresh()}
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{selectedFilter=b.dataset.filter;$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));filterSectors()}));search?.addEventListener('input',filterSectors);if(search?.value)filterSectors();
// A selected sector carries naturally from its detail page into the enquiry.
const form=$('.enquiry-form');if(form){const selected=new URLSearchParams(location.search).get('sector');const select=form.querySelector('select[name=sector]');if(selected&&[...select.options].some(o=>o.value===selected))select.value=selected;
$$('[data-intent]').forEach(button=>button.addEventListener('click',()=>{$$('[data-intent]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));const type=button.dataset.intent;const message=form.querySelector('textarea');message.placeholder=type==='partner'?'Which operations would you like ongoing support with?':type==='explore'?'Tell us about your business and what you would like to improve.':'What would you like to build, and what does success look like?';if(type==='explore'&&!select.value)select.value='multiple';$('.studio-intent-status').textContent=type==='partner'?'Tell us which services you need. Our team will help define the right scope.':type==='explore'?'Start with your goals. We will connect you with the relevant capabilities.':'Share the essentials below and our team will take it from there.';if(isArabic()){message.placeholder=translate(message.placeholder);$('.studio-intent-status').textContent=translate($('.studio-intent-status').textContent)}form.scrollIntoView({behavior:reduced.matches||manualPaused?'instant':'smooth',block:'center'});}));
function prepare(){if(!form.reportValidity())return null;const data=new FormData(form);const sector=select.selectedOptions[0].textContent;const subject=`Project enquiry | ${sector}`;const body=`Hello Yellostack,\n\n${data.get('message')}\n\nSector: ${sector}\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${data.get('company')||'Not provided'}\nPhone: ${data.get('phone')||'Not provided'}`;return{subject,body}}
form.addEventListener('submit',e=>{e.preventDefault();const enquiry=prepare();if(!enquiry)return;const link=document.createElement('a');link.href=`mailto:sales@yellostack.com?subject=${encodeURIComponent(enquiry.subject)}&body=${encodeURIComponent(enquiry.body)}`;link.click();$('.form-note').textContent='Your email draft is ready. Send it from your email app. If it did not open, email sales@yellostack.com directly.';if(isArabic())$('.form-note').textContent=translate($('.form-note').textContent)});}
const film=$('.film-dialog');if(film){const video=film.querySelector('video');pageCleanup.push(()=>{video.pause();video.removeAttribute('src');video.load()});$('.film-button').addEventListener('click',()=>{film.showModal();lenis?.stop();video.play().catch(()=>{})});$('.film-close').addEventListener('click',()=>film.close());film.addEventListener('close',()=>{video.pause();lenis?.start()});film.addEventListener('click',e=>{if(e.target===film){const r=film.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)film.close()}})}
function splitHeading(el){if(el.dataset.split)return;el.dataset.split='true';const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(node=>{if(!node.textContent.trim())return;const fragment=document.createDocumentFragment();node.textContent.split(/(\s+)/).forEach(word=>{if(!word.trim()){fragment.append(document.createTextNode(word));return}const mask=document.createElement('span'),inner=document.createElement('span');mask.className='word-mask';inner.className='word-inner';inner.textContent=word;mask.append(inner);fragment.append(mask)});node.replaceWith(fragment)})}
$$('.hero-title,.reveal-heading,.reading-statement').forEach(splitHeading);
let ctx=null,responsive=null,cleanup=[],enabled=false,hasEntered=false,lenis=null;
const scrollFrame=time=>lenis?.raf(time*1000);
const bind=(el,type,fn)=>{el.addEventListener(type,fn);cleanup.push(()=>el.removeEventListener(type,fn))};
function enableMotion(){if(enabled)return;enabled=true;lenis=new Lenis({duration:1.2,lerp:0,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:matchMedia('(hover:hover) and (pointer:fine)').matches,syncTouch:false,anchors:{offset:document.querySelector('.ex-chapters')?0:-110},prevent:node=>node.closest?.('.film-dialog,.sector-menu')});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(scrollFrame);if(nav?.open)lenis.stop();document.body.classList.add('motion-enabled');ctx=gsap.context(()=>{
 gsap.defaults({duration:1,ease:'power3.out'});cleanup.push(animateScenes());cleanup.push(animateStudio());cleanup.push(animatePremiumPages());cleanup.push(animateExpertise());
 const opening=gsap.timeline({delay:hasEntered?0:.1});hasEntered=true;
 const heading=$('h1');if(heading&&!$('.studio-hero'))opening.fromTo(heading.querySelectorAll('.word-inner'),{yPercent:110},{yPercent:0,duration:1.05,stagger:.05},0);
 if($('.hero-copy')){opening.fromTo('.hero-copy>.eyebrow',{opacity:0,y:12},{opacity:1,y:0,duration:.7},0).fromTo('.hero-lead,.hero-description,.hero-copy>.button,.hero-secondary',{opacity:0,y:20},{opacity:1,y:0,stagger:.07,duration:.85},.35);
 const hero=gsap.timeline({scrollTrigger:{id:'hero-depth',trigger:'.hero',start:'top top',end:'bottom top',scrub:1.1}});hero.to('.hero-copy',{yPercent:22,opacity:.1,ease:'none'},0).to('.hero-photo img',{scale:1.15,yPercent:12,ease:'none'},0).to('.hero-tiles',{yPercent:-18,ease:'none'},0);opening.fromTo('.hero-photo',{clipPath:'inset(0 0 12% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.6,ease:'power3.inOut'},0).fromTo('.hero-tiles>a',{y:60,opacity:0},{y:0,opacity:1,stagger:.12,duration:1},.55);}
 if($('.page-hero-support'))opening.fromTo('.page-hero-support',{opacity:0,y:20},{opacity:1,y:0,duration:.9},.2);
 if($('.breadcrumb'))opening.fromTo('.breadcrumb',{opacity:0,y:10},{opacity:1,y:0,duration:.7},0);
 if($('.sector-hero figure'))opening.fromTo('.sector-hero figure',{clipPath:'inset(10% 0% 10% 0%)',opacity:0},{clipPath:'inset(0% 0% 0% 0%)',opacity:1,duration:1.15},.15);
 $$('.reveal-heading').filter(h=>h.tagName!=='H1'&&!document.body.classList.contains('home')).forEach(h=>gsap.fromTo(h.querySelectorAll('.word-inner'),{yPercent:108,rotation:1},{yPercent:0,rotation:0,stagger:.035,duration:1,scrollTrigger:{trigger:h,start:'top 90%',once:true}}));
 if($('.reading-statement')){gsap.set('.reading-statement .word-inner',{color:'#806900'});gsap.to('.reading-statement .word-inner',{color:'#111111',stagger:.1,ease:'none',scrollTrigger:{id:'intro-read',trigger:'.reading-statement',start:'top 85%',end:'bottom 48%',scrub:.6}})}
 $$('.sector-card,.foundation-cards article,.purpose-cards article,.values-list article,.delivery-benefits article,.related-links>a').forEach((el,i)=>gsap.fromTo(el,{opacity:0,y:28},{opacity:1,y:0,duration:.85,delay:(i%3)*.06,scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
 $$('.facts>div').forEach((el,i)=>gsap.fromTo(el,{opacity:0,y:22},{opacity:1,y:0,duration:1,delay:i*.08,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
 $$('.wide-image img,.approach-image img').forEach(el=>gsap.fromTo(el,{scale:1.08,yPercent:-5},{scale:1.02,yPercent:5,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1.2}}));
 $$('.contact-band').forEach(band=>{gsap.fromTo(band.querySelector('.band-mark'),{rotation:-12,y:40},{rotation:15,y:-30,ease:'none',scrollTrigger:{trigger:band,start:'top bottom',end:'bottom top',scrub:1.4}})});
 $$('.service-accordions details').forEach((d,i)=>gsap.fromTo(d,{opacity:0,y:18},{opacity:1,y:0,duration:.7,delay:(i%3)*.04,scrollTrigger:{trigger:d,start:'top 95%',once:true}}));
 if($('.enquiry-form'))gsap.fromTo('.enquiry-form>div,.enquiry-form>label,.enquiry-form>button',{opacity:0,y:20},{opacity:1,y:0,stagger:.06,duration:.85,scrollTrigger:{trigger:'.enquiry-form',start:'top 90%',once:true}});
 $$('[data-count]').forEach(el=>{const value={n:0};gsap.set(el,{textContent:'0'});gsap.to(value,{n:Number(el.dataset.count),duration:1.8,ease:'power2.out',onUpdate:()=>{el.textContent=String(Math.round(value.n)).padStart(Number(el.dataset.digits)||1,'0')},scrollTrigger:{trigger:el,start:'top 94%',once:true}})});
 $$('.marquee-track').forEach(el=>gsap.fromTo(el,{xPercent:0},{xPercent:-35,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1.4}}));
 $$('.profile-cover').forEach(el=>gsap.fromTo(el,{rotation:-7,y:50},{rotation:2,y:-20,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:1.2}}));
 $$('.expertise-heading,.clients-heading,.leadership blockquote,.profile-download>div:last-child').forEach(el=>gsap.fromTo(el,{y:35,opacity:0},{y:0,opacity:1,duration:1,scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
 const message=$('.building-message');if(message)gsap.fromTo(message.children,{y:32,opacity:0},{y:0,opacity:1,stagger:.16,ease:'none',scrollTrigger:{trigger:'.company-building',start:'top 75%',end:'top 15%',scrub:1.1}});
 const signature=$('.footer-signature');if(signature){const letters=$$('.footer-letter'),displacement=signature.querySelector('feDisplacementMap');let amplitude=0,phase=0,active=false;const waveTrigger=ScrollTrigger.create({id:'footer-wave',trigger:signature,start:'top bottom',end:'bottom top',onToggle:s=>{active=s.isActive;if(active)gsap.ticker.add(waveTick);else{gsap.ticker.remove(waveTick);amplitude=0;displacement.setAttribute('scale','0');letters.forEach(el=>el.setAttribute('y','265'))}},onUpdate:s=>{amplitude=Math.min(52,Math.abs(s.getVelocity())*.025);phase+=s.direction*.16}});gsap.fromTo('.footer-wordmark',{yPercent:18,scaleY:.8,transformOrigin:'center bottom'},{yPercent:0,scaleY:1,ease:'none',scrollTrigger:{trigger:signature,start:'top bottom',end:'bottom bottom',scrub:1}});function waveTick(){if(amplitude<.1){if(amplitude!==0){amplitude=0;displacement.setAttribute('scale','0');letters.forEach(el=>el.setAttribute('y','265'))}return;}if(!active){amplitude=0;displacement.setAttribute('scale','0');letters.forEach(el=>el.setAttribute('y','265'));return;}amplitude*=.91;phase+=.045;displacement.setAttribute('scale',amplitude.toFixed(2));letters.forEach((letter,i)=>letter.setAttribute('y',String(265+Math.sin(i*.8+phase)*amplitude*.48)))}cleanup.push(()=>{gsap.ticker.remove(waveTick);displacement.setAttribute('scale','0');letters.forEach(el=>el.setAttribute('y','265'))});}
 gsap.fromTo('.footer-top>div',{opacity:0,y:22},{opacity:1,y:0,stagger:.1,duration:1,scrollTrigger:{trigger:'footer',start:'top 95%',once:true}});
 gsap.to('.reading-progress>span',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2,invalidateOnRefresh:true}});
 const journey=$$('.journey-card');journey.forEach(card=>gsap.fromTo(card.querySelector('.journey-art'),{scale:.8,rotation:-5,opacity:.4},{scale:1,rotation:0,opacity:1,ease:'none',scrollTrigger:{trigger:card,start:'top 90%',end:'top 40%',scrub:.8}}));
 if(journey.length)ScrollTrigger.create({start:0,end:'max',onUpdate:()=>{let active=0;journey.forEach((c,i)=>{if(c.getBoundingClientRect().top<innerHeight*.65)active=i});$('.journey-position strong').textContent=String(active+1).padStart(2,'0')}});
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){$$('.button').forEach(button=>{const xTo=gsap.quickTo(button,'x',{duration:.4,ease:'power3.out'}),yTo=gsap.quickTo(button,'y',{duration:.4,ease:'power3.out'});bind(button,'pointermove',e=>{const r=button.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*.05);yTo((e.clientY-r.top-r.height/2)*.05)});bind(button,'pointerleave',()=>{xTo(0);yTo(0)})})}
 });
 responsive=gsap.matchMedia();responsive.add({desktop:'(min-width:1050px) and (min-height:700px)',smaller:'(max-width:1049px), (max-height:699px)'},media=>{
 const desktop=media.conditions.desktop;const cards=$$('.journey-card');if(desktop)cards.slice(0,-1).forEach((c,i)=>gsap.to(c,{scale:.94,filter:'brightness(.91)',ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top 75%',end:'top 25%',scrub:.8}}));

 });
 ScrollTrigger.refresh();
}
function disableMotion(){if(!enabled)return;enabled=false;gsap.ticker.remove(scrollFrame);lenis?.destroy();lenis=null;responsive?.revert();ctx?.revert();responsive=null;ctx=null;cleanup.forEach(fn=>fn());cleanup=[];document.body.classList.remove('motion-enabled','photo-pinned');$$('[data-count]').forEach(el=>el.textContent=String(el.dataset.count).padStart(Number(el.dataset.digits)||1,'0'));}
function syncMotion(){const off=reduced.matches;document.body.classList.toggle('motion-paused',off);off?disableMotion():enableMotion()}
reduced.addEventListener('change',syncMotion,{signal:lifecycle.signal});syncMotion();pageCleanup.push(initScrollEcho(),initServiceVideos());

document.fonts.ready.then(()=>{if(!disposed)ScrollTrigger.refresh()});window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true,signal:lifecycle.signal});window.addEventListener('pageshow',()=>ScrollTrigger.refresh(),{signal:lifecycle.signal});

// Hydrate only the interactive capability explorer; the rest of every page stays static.
const explorer=$('[data-expertise-root]');if(explorer){let loaded=false;const observer=new IntersectionObserver(async entries=>{if(loaded||!entries.some(e=>e.isIntersecting))return;loaded=true;observer.disconnect();try{const {mountExplorer}=await import('./expertise.jsx');if(disposed)return;pageCleanup.push(mountExplorer(explorer));requestAnimationFrame(()=>ScrollTrigger.refresh())}catch(error){console.warn('Capability explorer kept its static fallback.',error)}},{rootMargin:'600px'});observer.observe(explorer);pageCleanup.push(()=>observer.disconnect())}

return()=>{disposed=true;lifecycle.abort();menuTween?.kill();disableMotion();pageCleanup.forEach(fn=>fn?.());document.querySelectorAll(".project-cursor,.project-transition-portal").forEach(el=>el.remove())};
}
initRouter(mountPage);
