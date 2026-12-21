import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

// Keep words intact for wrapping and expose the original sentence once to AT.
export function characters(element){
 if(!element.dataset.motionSplit){
  element.dataset.motionSplit='true';const clone=element.cloneNode(true);clone.querySelectorAll('br').forEach(br=>br.replaceWith(' '));const text=clone.textContent;
  const fragment=document.createDocumentFragment();
  if(/^H[1-6]$/.test(element.tagName))element.setAttribute('aria-label',text);
  else{const accessible=document.createElement('span');accessible.className='sr-only';accessible.textContent=text;fragment.append(accessible)}
  text.split(/(\s+)/).forEach(word=>{if(!word.trim()){fragment.append(document.createTextNode(word));return}const wrapper=document.createElement('span');wrapper.className='reading-word';wrapper.setAttribute('aria-hidden','true');(document.documentElement.lang==='ar'?[word]:[...word]).forEach(char=>{const span=document.createElement('span');span.className='reading-char';span.textContent=char;wrapper.append(span)});fragment.append(wrapper)});
  element.replaceChildren(fragment);
 }
 return [...element.querySelectorAll('.reading-char')];
}

export function animateChoreography(){
 const media=gsap.matchMedia();
 // Short screens retain natural flow; the immersive scenes require room to read.
 media.add({desktop:'(min-width:1050px) and (min-height:700px)',mobile:'(min-width:360px) and (max-width:699px) and (min-height:760px)'},context=>{
  const mobile=context.conditions.mobile,offset=mobile?78:88;
  const about=document.querySelector('.studio-about');
  if(about){
   about.classList.add('is-reading');const chars=[...about.querySelectorAll('.studio-about-copy h2,.studio-about-copy>p')].flatMap(characters);
   const tl=gsap.timeline({scrollTrigger:{id:'studio-about',trigger:about,start:`top ${offset}px`,end:()=>'+='+innerHeight*1.5,pin:true,scrub:.3,invalidateOnRefresh:true,anticipatePin:1}});
   tl.fromTo(chars,{color:'#c4c4bf'},{color:'#111111',stagger:{amount:1},duration:.035,ease:'none'},0)
    .fromTo(about.querySelector('.studio-pill'),{opacity:0,y:16,filter:'blur(6px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.2},.9)
    .to({}, {duration:.2});
  }
  const depth=document.querySelector('.studio-depth');
  if(depth&&!mobile){
   depth.classList.add('is-depth-scene');const cards=[...depth.querySelectorAll('.depth-card')];
   const points=[[-.38,-.32],[.34,-.33],[-.37,.34],[.38,.31],[-.08,-.42],[.08,.43],[-.48,.03],[.46,-.03],[.25,.42],[-.23,-.43]];
   const timeline=gsap.timeline({scrollTrigger:{id:'studio-depth',trigger:depth,start:`top ${offset}px`,end:()=>'+='+innerHeight*2.5,pin:true,scrub:.45,invalidateOnRefresh:true,anticipatePin:1}});
   cards.forEach((card,i)=>{const [x,y]=points[i%points.length],at=i*.045;
    timeline.fromTo(card,{x:()=>innerWidth*x*.56,y:()=>innerHeight*y*.56,z:-450-i*22,rotation:(i%2?1:-1)*4,scale:.7,opacity:0},
     {x:()=>innerWidth*x,y:()=>innerHeight*y,z:40,scale:1,opacity:1,duration:.65,ease:'none'},at)
     .to(card,{x:()=>innerWidth*x*1.65,y:()=>innerHeight*y*1.65,z:760,scale:1.08,opacity:0,duration:.85,ease:'none'},at+.65);
   });
   timeline.fromTo(depth.querySelector('.depth-copy'),{opacity:.3,scale:.92},{opacity:1,scale:1,duration:.5},.15).to({}, {duration:.22});
  }
  document.querySelectorAll('.studio-services').forEach(section=>{
   section.classList.add('is-presenting');
   const slides=[...section.querySelectorAll('.studio-service-slide')],arts=[...section.querySelectorAll('.studio-service-art')],dots=[...section.querySelectorAll('.studio-service-position span')];
   const heading=section.querySelector('h2'),chars=characters(heading);
   const select=index=>{section.dataset.active=String(index+1);slides.forEach((s,i)=>{s.inert=i!==index;s.classList.toggle('is-active',i===index);dots[i]?.classList.toggle('is-active',i===index)})};
   select(0);gsap.set(slides,{autoAlpha:0,y:30});gsap.set(arts,{autoAlpha:0,scale:1.06});gsap.set([slides[0],arts[0]],{autoAlpha:1,y:0,scale:1});
   const timeline=gsap.timeline({onUpdate:()=>{const values=slides.map(s=>Number(gsap.getProperty(s,'opacity')));select(values.indexOf(Math.max(...values)))},scrollTrigger:{id:'studio-service-slides',trigger:section,start:`top ${offset}px`,end:()=>'+='+innerHeight*3,pin:true,scrub:.4,invalidateOnRefresh:true,anticipatePin:1}});
   timeline.fromTo(chars,{opacity:.25,y:8},{opacity:1,y:0,stagger:{amount:.28},duration:.2,ease:'none'},0);
   for(let i=1;i<3;i++){
    const at=i*1.05;
    timeline.to(slides[i-1],{autoAlpha:0,y:-30,duration:.3,ease:'none'},at)
     .to(arts[i-1],{autoAlpha:0,scale:.96,duration:.35,ease:'none'},at)
     .to(slides[i],{autoAlpha:1,y:0,duration:.3,ease:'none'},at+.15)
     .to(arts[i],{autoAlpha:1,scale:1,duration:.35,ease:'none'},at+.1);
   }
   timeline.to({}, {duration:.6});
   arts.forEach(art=>gsap.fromTo(art.querySelector('.art-core'),{rotation:-8,y:18},{rotation:8,y:-18,ease:'none',scrollTrigger:{trigger:section,start:()=>timeline.scrollTrigger.start,end:()=>timeline.scrollTrigger.end,scrub:.4}}));
  });
  return()=>{about?.classList.remove('is-reading');depth?.classList.remove('is-depth-scene');document.querySelectorAll('.studio-services').forEach(s=>{s.classList.remove('is-presenting');delete s.dataset.active;s.querySelectorAll('.studio-service-slide').forEach(slide=>{slide.inert=false;slide.classList.remove('is-active')})})};
 });
 // Non-held story still reads progressively on tablets and shorter phones.
 media.add('(min-width:700px) and (max-width:1049px), (max-height:699px), (max-width:359px), (max-width:699px) and (max-height:759px)',()=>{
  document.querySelectorAll('.studio-about-copy h2,.studio-about-copy>p').forEach(p=>gsap.fromTo(characters(p),{color:'#aaa9a3'},{color:'#111',stagger:.02,ease:'none',scrollTrigger:{trigger:p,start:'top 85%',end:'bottom 55%',scrub:.3}}));
 });
 document.querySelectorAll('.studio-engagement>h2,.engagement-cards,.studio-contact>div,.studio-company-copy>p').forEach(el=>gsap.fromTo(el,{opacity:0,y:30,filter:'blur(6px)'},{opacity:1,y:0,filter:'blur(0px)',duration:1.1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}}));
 document.querySelectorAll('.studio-project-image').forEach(el=>gsap.fromTo(el,{clipPath:'inset(8% 0 8% 0 round 24px)'},{clipPath:'inset(0% 0 0% 0 round 24px)',ease:'none',scrollTrigger:{trigger:el,start:'top 92%',end:'top 35%',scrub:.5}}));
 const services=document.querySelector('.studio-services');if(services){ScrollTrigger.create({trigger:services,start:()=>ScrollTrigger.getById('studio-service-slides')?.start??services.getBoundingClientRect().top+scrollY-88,end:()=>{const held=ScrollTrigger.getById('studio-service-slides');return held?held.end+services.offsetHeight-88:services.getBoundingClientRect().bottom+scrollY-88},onToggle:s=>document.body.classList.toggle('in-dark-scene',s.isActive)})}
 return()=>{media.revert();document.body.classList.remove('in-dark-scene')};
}
