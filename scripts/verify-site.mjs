import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
const root=resolve('dist');const routes=JSON.parse(readFileSync(resolve(root,'routes.json'),'utf8'));let failures=[];let links=0;
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"');
for(const route of [...routes,'/404.html']){
 const file=resolve(root,'.'+(route.endsWith('/')?route+'index.html':route));const html=readFileSync(file,'utf8');
 if((html.match(/<h1[\s>]/g)||[]).length!==1)failures.push(`${route}: expected one h1`);
 if(!/<meta name="description" content="[^"]+"/.test(html))failures.push(`${route}: missing description`);
 for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  const ref=decode(m[1]);if(/^(https?:|mailto:|tel:|data:)/.test(ref))continue;links++;
  const u=new URL(ref,'https://local.test'+route);let target=resolve(root,'.'+u.pathname);if(existsSync(target)&&statSync(target).isDirectory())target=resolve(target,'index.html');
  if(!existsSync(target)){failures.push(`${route}: missing ${ref}`);continue;}
  if(u.hash&&target.endsWith('.html')){const body=readFileSync(target,'utf8');if(!body.includes(`id="${decodeURIComponent(u.hash.slice(1))}"`))failures.push(`${route}: missing anchor ${ref}`)}
 }
 if(/(?:src|href)=["'][^"']*(?:\/scene\.js|\/motion\.js|\/three(?:\.|\/))/.test(html))failures.push(`${route}: obsolete 3D reference`);
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log(`Verified ${routes.length} pages + 404; ${links} local links/assets; unique headings, descriptions and valid anchors.`);
