import {readFileSync,existsSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {siteOrigin} from './seo.mjs';
const root=resolve('dist'),routes=JSON.parse(readFileSync(resolve(root,'routes.json'),'utf8')),sitemap=readFileSync(resolve(root,'sitemap.xml'),'utf8'),robots=readFileSync(resolve(root,'robots.txt'),'utf8');
const failures=[],titles=new Set(),descriptions=new Set(),report=[];
for(const route of routes){const html=readFileSync(resolve(root,'.'+route+'index.html'),'utf8');const title=html.match(/<title>(.*?)<\/title>/s)?.[1],description=html.match(/<meta name="description" content="([^"]+)"/)?.[1],canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 if(!title||titles.has(title))failures.push(route+': missing or duplicate title');titles.add(title);
 if(!description||descriptions.has(description))failures.push(route+': missing or duplicate description');descriptions.add(description);
 if(canonical!==siteOrigin+route)failures.push(route+': canonical mismatch');
 if(!sitemap.includes('<loc>'+canonical+'</loc>'))failures.push(route+': absent from sitemap');
 if((html.match(/<h1[\s>]/g)||[]).length!==1)failures.push(route+': H1 count');
 if(/name="robots" content="noindex/.test(html))failures.push(route+': unexpected noindex');
 let graph;try{graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']}catch{failures.push(route+': invalid JSON-LD')}
 if(!graph?.some(x=>x['@type']==='Organization'))failures.push(route+': organization schema absent');
 if(route!=='/'&&!graph?.some(x=>x['@type']==='BreadcrumbList'))failures.push(route+': breadcrumbs schema absent');
 if(route.startsWith('/sectors/')&&route!=='/sectors/'&&!graph?.some(x=>x['@type']==='Service'))failures.push(route+': service schema absent');
 if(!html.includes('name="twitter:card" content="summary_large_image"')||!html.includes('property="og:image"'))failures.push(route+': social metadata absent');
 for(const img of html.matchAll(/<img\b[^>]*>/g))if(!/\balt="[^"]*"/.test(img[0]))failures.push(route+': image missing alt attribute');
 report.push({route,title,titleLength:title?.length,descriptionLength:description?.length,canonical,schemaTypes:graph?.map(x=>x['@type'])});
}
if(!robots.includes('Sitemap: '+siteOrigin+'/sitemap.xml'))failures.push('robots: sitemap directive absent');
if((sitemap.match(/<loc>/g)||[]).length!==routes.length||sitemap.includes('404.html'))failures.push('sitemap: route count mismatch');
if(!existsSync(resolve(root,'assets/social-cover.png')))failures.push('Social image missing');
if(!readFileSync(resolve(root,'404.html'),'utf8').includes('content="noindex,follow"'))failures.push('404: noindex absent');
mkdirSync('research',{recursive:true});writeFileSync('research/seo-verification.json',JSON.stringify({origin:siteOrigin,pages:routes.length,failures,report},null,2));
if(failures.length){console.error(failures.join('\n'));process.exitCode=1}else console.log(`SEO verified: ${routes.length} unique titles/descriptions/canonicals; sitemap, robots, JSON-LD, social metadata, image alt attributes and 404 noindex.`);
