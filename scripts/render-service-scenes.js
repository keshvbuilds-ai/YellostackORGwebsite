import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

// Offline asset renderer. Three.js is not shipped to website visitors.
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(800,800);renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.setClearColor('#cbd1dc');renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.9;document.body.append(renderer.domElement);
const scene=new THREE.Scene();scene.environment=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
const camera=new THREE.PerspectiveCamera(32,1,.1,100);camera.position.set(4.6,6.8,10.2);camera.lookAt(0,.2,0);
scene.add(new THREE.HemisphereLight(0xffffff,0xb9c1d0,1.3));const key=new THREE.DirectionalLight(0xffffff,2.5);key.position.set(-3,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;key.shadow.bias=-.001;key.shadow.radius=5;scene.add(key);
const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshStandardMaterial({color:'#cbd1dc',roughness:.9}));floor.rotation.x=-Math.PI/2;floor.position.y=-1.55;floor.receiveShadow=true;scene.add(floor);
const gold=new THREE.MeshPhysicalMaterial({color:'#ffc000',metalness:.55,roughness:.34,clearcoat:.55,clearcoatRoughness:.3});const white=new THREE.MeshPhysicalMaterial({color:'#fafafa',roughness:.34,metalness:.08,clearcoat:.25});
let root=new THREE.Group();scene.add(root);
const mesh=(geometry,material,parent=root)=>{const m=new THREE.Mesh(geometry,material);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m};
function setup(kind){scene.remove(root);root=new THREE.Group();scene.add(root);const parts=[];
 if(kind===0){const base=mesh(new RoundedBoxGeometry(3.1,.26,2.8,5,.18),white);base.position.y=-.75;for(let i=0;i<3;i++){const m=mesh(new THREE.CapsuleGeometry(.35,1.45,12,40),i===1?gold:white);m.rotation.x=Math.PI/2;m.position.set((i-1)*.88,-.22,0);parts.push(m)}}
 if(kind===1){for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++){const m=mesh(new RoundedBoxGeometry(.57,.57,.57,3,.06),x===0&&z===0?gold:white);m.position.set(x*.61,y*.61,z*.61);m.userData.base=m.position.clone();parts.push(m)}}
 if(kind===2){for(let i=0;i<3;i++){const m=mesh(new RoundedBoxGeometry(2.1,.3,1.65,5,.15),i===1?gold:white);parts.push(m)}}
 return t=>{const p=t*Math.PI*2;root.rotation.y=.2+Math.sin(p)*.25;root.position.y=-.45+Math.sin(p)*.04;
 if(kind===0){parts.forEach((m,i)=>{const lift=Math.pow((1-Math.cos(p+i*.8))/2,3)*.4;m.position.y=-.22+lift;m.position.z=Math.sin(p+i*.6)*.12});root.rotation.y=-.25+Math.sin(p)*.12}
 if(kind===1){parts.forEach(m=>{m.position.copy(m.userData.base).multiplyScalar(1+Math.pow((1-Math.cos(p))/2,2)*.28)});root.rotation.y=.2+p}
 if(kind===2){parts.forEach((m,i)=>{m.position.y=(i-1)*(.45+.15*(1+Math.sin(p)));m.rotation.y=Math.sin(p+i*.8)*.25});root.rotation.y=-.2+Math.sin(p)*.3}
 renderer.render(scene,camera)};
}
window.recordScene=async kind=>{const render=setup(kind);render(0);const poster=renderer.domElement.toDataURL('image/webp',.9);const chunks=[];const stream=renderer.domElement.captureStream(30);const recorder=new MediaRecorder(stream,{mimeType:'video/webm;codecs=vp9',videoBitsPerSecond:1200000});const done=new Promise(resolve=>recorder.onstop=resolve);recorder.ondataavailable=e=>chunks.push(e.data);recorder.start();const start=performance.now();await new Promise(resolve=>{function tick(now){const t=(now-start)/6000;render(Math.min(t,1));if(t<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});recorder.stop();await done;stream.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:'video/webm'});const video=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob)});return {poster,video};};
