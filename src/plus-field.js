// Decorative, resolution-capped canvas field. No video or WebGL dependency.
export function initPlusField(hero){
 const canvas=document.createElement('canvas');canvas.className='hero-plus-field';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);
 const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return()=>{}};
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),pointer={x:-2000,y:-2000};
 let width=0,height=0,frame=0,last=0,time=0,visible=true,disposed=false;
 // Smooth value noise drives continuous blobs rather than repeating sine stripes.
 const lattice=new Float32Array(256*256);let seed=8517;
 for(let i=0;i<lattice.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;lattice[i]=seed/4294967295}
 const mix=(a,b,t)=>a+(b-a)*t;
 const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
 function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),u=smooth(0,1,x-ix),v=smooth(0,1,y-iy);const at=(a,b)=>lattice[((b&255)<<8)+(a&255)];return mix(mix(at(ix,iy),at(ix+1,iy),u),mix(at(ix,iy+1),at(ix+1,iy+1),u),v)}
 function draw(){
  ctx.clearRect(0,0,width,height);
  const step=width<700?10:14;
  const scale=Math.max(width,900)/6;
  for(let y=step/2;y<height;y+=step)for(let x=step/2;x<width;x+=step){
   const nx=x/scale,ny=y/scale;
   const warp=noise(nx*.65+time*.13,ny*.65-time*.1);
   const field=noise(nx+warp*1.6-time*.23,ny+warp*1.1+time*.14)*.76+noise(nx*2.1+time*.13,ny*2.1-time*.21)*.24;
   const distance=Math.hypot(x-pointer.x,y-pointer.y);
   const touch=Math.max(0,1-distance/180)*.065;
   const density=smooth(.28,.76,field+touch);
   if(density<.035)continue;
   // Arms grow all the way to neighbouring cells; stems thicken in the peaks.
   const arm=mix(.65,step*.52,Math.pow(density,1.6));
   const stem=mix(.75,2.65,smooth(.2,.95,density));
   const accent=smooth(.62,.77,density)*(1-smooth(.87,.97,density));
   const grey=Math.round(mix(144,22,smooth(.05,.87,density)));
   ctx.fillStyle=`rgb(${Math.round(mix(grey,255,accent))},${Math.round(mix(grey,197,accent))},${Math.round(mix(grey,0,accent))})`;
   ctx.globalAlpha=smooth(.015,.22,density);
   ctx.fillRect(x-arm,y-stem/2,arm*2,stem);
   ctx.fillRect(x-stem/2,y-arm,stem,arm*2);
  }
  ctx.globalAlpha=1;
 }
 function tick(now){frame=0;if(disposed||!visible||document.hidden||motion.matches)return;if(now-last>32){time+=Math.min((now-last)/1000,.05);last=now;draw()}frame=requestAnimationFrame(tick)}
 function sync(){cancelAnimationFrame(frame);frame=0;last=performance.now();if(!motion.matches&&visible&&!document.hidden)frame=requestAnimationFrame(tick);else draw()}
 function resize(){const box=hero.getBoundingClientRect();width=box.width;height=box.height;const ratio=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);ctx.setTransform(ratio,0,0,ratio,0,0);draw()}
 function move(e){const box=hero.getBoundingClientRect();pointer.x=e.clientX-box.left;pointer.y=e.clientY-box.top}
 function leave(){pointer.x=pointer.y=-2000}
 const observer=new ResizeObserver(resize);observer.observe(hero);
 const intersection=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});intersection.observe(hero);
 hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);resize();sync();
 return()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync);canvas.remove()};
}
