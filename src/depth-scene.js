import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

// Measured phase boundaries: reveal → spread → depth travel → exit.
const layout=[
 [-.38,-.32,.13,.78,.015,.22,.34,-120,900,.91,1.08,.18,-1.1],
 [-.11,-.43,.19,.91,.045,.30,.40,-240,1160,.96,1.16,.12,.8],
 [.23,-.34,.16,.84,.025,.25,.36,-180,1040,.90,1.12,.22,.6],
 [.47,-.19,.28,.94,.070,.35,.47,-80,820,.94,1.06,.16,-.8],
 [-.48,.02,.22,.88,.055,.31,.43,-220,1140,.92,1.18,.20,.9],
 [.41,.07,.31,.97,.085,.39,.51,-100,920,.95,1.09,.14,-.5],
 [-.39,.32,.18,.82,.018,.24,.37,-200,1080,.90,1.14,.25,-.7],
 [-.10,.42,.34,.98,.095,.42,.53,-60,840,.96,1.07,.13,.7],
 [.20,.37,.24,.92,.060,.34,.46,-260,1170,.92,1.17,.21,-.6],
 [.48,.31,.29,.95,.078,.37,.49,-140,1000,.91,1.11,.17,.8]
];
const range=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a))),mix=(a,b,t)=>a+(b-a)*t,soft=t=>t*t*(3-2*t);
const phoneLayout=[
 [-.34,-.35,.14,.78,.015,.24,.36,-90,600,.92,1.07,.20,-.8],
 [.31,-.38,.22,.90,.05,.33,.44,-180,840,.96,1.15,.13,.7],
 [-.52,.02,.18,.84,.028,.28,.40,-140,750,.90,1.12,.24,.6],
 [.52,.04,.29,.95,.075,.39,.51,-70,580,.94,1.06,.16,-.6],
 [-.29,.36,.24,.89,.058,.35,.47,-170,820,.91,1.16,.22,-.7],
 [.30,.37,.33,.97,.09,.42,.54,-90,680,.95,1.09,.14,.6]
];
export function depthSequence(track,section,mobile){
 const cards=[...section.querySelectorAll('.depth-card')],state={p:0},lags=[.05,.14,.02,.18,.09,.22,.04,.16,.11,.07];let target=0,running=false;
 const overlays=cards.map(card=>{const img=card.querySelector('img').cloneNode();img.className='depth-focus-layer';img.removeAttribute('loading');card.append(img);return img});
 const render=()=>{const phone=innerWidth<768,p=state.p,xSpan=(phone?innerWidth*.72:Math.min(innerWidth,1600)*.75),ySpan=Math.min(innerHeight,phone?900:960)*(phone?.74:.78);
  cards.forEach((card,i)=>{const spec=(phone?phoneLayout:layout)[i];if(!spec){gsap.set(card,{display:'none'});return}const [x,y,start,end,revealA,revealB,spreadEnd,z0,z1,s0,s1,spread0,angle]=spec;const travel=range(p,start,end),reveal=range(p,revealA,revealB),spread=1-Math.pow(1-range(p,revealA,spreadEnd),2);
   gsap.set(card,{display:'block',xPercent:-50,yPercent:-50,x:x*xSpan*mix(spread0,1,spread),y:y*ySpan*mix(spread0,1,spread),z:mix(z0,z1,travel),scale:mix(s0,s1,range(travel,lags[i],1)),rotationX:0,rotationY:0,rotationZ:angle*(1-travel*.55),opacity:soft(range(p,revealA,revealA+.12))*Math.pow(1-range(travel,.92,1),3),visibility:p>=revealA?'visible':'hidden',filter:'none',force3D:true});
   gsap.set(overlays[i],{'--focus-opacity':Math.pow(1-reveal,2)});
  });
 };
 const tick=()=>{const d=target-state.p;state.p+=d*(1-Math.pow(1-(innerWidth<768?.15:.11),Math.min(3,gsap.ticker.deltaRatio(60))));if(Math.abs(d)<.0001){state.p=target;gsap.ticker.remove(tick);running=false}render()};
 const update=self=>{target=Math.min(1,self.progress/.9);if(!running){running=true;gsap.ticker.add(tick)}};
 render();const trigger=ScrollTrigger.create({id:'studio-depth',trigger:track,start:()=>`top ${Math.round((track.offsetHeight-innerHeight)*.2)}px`,end:'bottom bottom',onUpdate:update,onRefresh:self=>{target=state.p=Math.min(1,self.progress/.9);render()}});
 return()=>{trigger.kill();gsap.ticker.remove(tick);overlays.forEach(el=>el.remove())};
}
