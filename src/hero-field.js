import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
// A single full-screen triangle: no models, textures, or external WebGL engine.
export function animateHeroField(){
 const canvas=document.querySelector('.hero-field');if(!canvas||innerWidth<700)return()=>{};
 const hero=canvas.parentElement,gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!gl)return()=>{};
 const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null}return s};
 const vertex=shader(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}');
 const fragment=shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 uv;uniform float t;uniform float scroll;uniform float aspect;uniform vec2 pointer;
 void main(){vec2 p=uv;p.x*=aspect;vec2 center=vec2(aspect*.94,.53)+pointer*.045;vec2 q=p-center;float r=length(q*vec2(.9,1.1));float a=atan(q.y,q.x);float wave=r+.038*sin(a*3.+t*.23+scroll*1.5)+.024*sin(a*5.-t*.12);float band=abs(fract(wave*19.-t*.045)-.5);float line=1.-smoothstep(.025,.065,band);float fade=smoothstep(.30,.82,uv.x)*(1.-smoothstep(.58,1.25,r));float glow=exp(-r*2.5)*.1;vec3 gold=vec3(1.,.753,0.);gl_FragColor=vec4(gold,fade*(line*.34+glow));}`);
 if(!vertex||!fragment)return()=>{};
 const program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return()=>{};gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const uniforms=Object.fromEntries(['t','scroll','aspect','pointer'].map(k=>[k,gl.getUniformLocation(program,k)]));let active=true,last=0,lost=false;const pointer={x:0,y:0},target={x:0,y:0};
 function resize(){const r=hero.getBoundingClientRect(),ratio=Math.min(devicePixelRatio,1.25);canvas.width=Math.round(r.width*ratio);canvas.height=Math.round(r.height*ratio);gl.viewport(0,0,canvas.width,canvas.height);gl.uniform1f(uniforms.aspect,r.width/r.height)}
 function draw(time){if(!active||document.hidden||lost||time-last<1/30)return;last=time;pointer.x+=(target.x-pointer.x)*.07;pointer.y+=(target.y-pointer.y)*.07;gl.uniform1f(uniforms.t,time);gl.uniform1f(uniforms.scroll,Math.min(1,scrollY/hero.offsetHeight));gl.uniform2f(uniforms.pointer,pointer.x,pointer.y);gl.drawArrays(gl.TRIANGLES,0,3)}
 const move=e=>{const r=hero.getBoundingClientRect();target.x=(e.clientX-r.left)/r.width-.5;target.y=.5-(e.clientY-r.top)/r.height};const leave=()=>{target.x=target.y=0};const loss=e=>{e.preventDefault();lost=true;hero.classList.remove('field-ready')};
 resize();hero.classList.add('field-ready');gsap.ticker.add(draw);const observer=new ResizeObserver(resize);observer.observe(hero);hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);canvas.addEventListener('webglcontextlost',loss);
 const trigger=ScrollTrigger.create({trigger:hero,start:'top bottom',end:'bottom top',onToggle:s=>active=s.isActive});
 gsap.to(canvas,{yPercent:18,opacity:.15,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:1}});
 return()=>{trigger.kill();gsap.ticker.remove(draw);observer.disconnect();hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);canvas.removeEventListener('webglcontextlost',loss);hero.classList.remove('field-ready');gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vertex);gl.deleteShader(fragment)};
}
