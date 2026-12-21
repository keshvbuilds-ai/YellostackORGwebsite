import {expertisePremiumArabic} from './locale-expertise-premium-ar.js';
import {arabic} from './locale-ar.js';
import {pagesArabic} from './locale-pages-ar.js';
import {expertiseArabic} from './locale-expertise-ar.js';
const normal=s=>s.replace(/\s+/g,' ').trim();
const dictionary=new Map(Object.entries({...arabic,...pagesArabic,...expertiseArabic,...expertisePremiumArabic}).map(([a,b])=>[normal(a).toLowerCase(),b]));
export const isArabic=()=>document.documentElement.lang==='ar';
export function translate(value){const key=normal(value),known=dictionary.get(key.toLowerCase());if(known)return value.replace(value.trim(),known);const count=key.match(/^(\d+) (connected )?capabilities$/i);if(count)return `${count[1]} ${count[2]?'قدرات مترابطة':'قدرات'}`;const chapter=key.match(/^(0\d) \/ (.+)$/);if(chapter)return `${chapter[1]} / ${translate(chapter[2])}`;const discuss=key.match(/^Discuss (.+)$/i);if(discuss)return `ناقش ${translate(discuss[1])}`;const sector=key.match(/^Tell us what you need in (.+)\. We’ll put together the right solution\.$/);if(sector)return `أخبرنا باحتياجاتك في ${translate(sector[1])}، وسنضع الحل المناسب.`;const title=key.match(/^(.+) \| Yellostack$/);if(title)return `${translate(title[1])} | يلوستاك`;return value;}
export function initLocale(){
 const query=new URLSearchParams(location.search);let language=query.get('lang');try{language=language||localStorage.getItem('yellostack-language')}catch{}language=language==='ar'?'ar':'en';try{localStorage.setItem('yellostack-language',language)}catch{}document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
 const button=document.querySelector('.language-toggle');if(button){button.lang=language==='ar'?'en':'ar';button.setAttribute('aria-label',language==='ar'?'Switch to English':'التبديل إلى العربية');button.innerHTML=language==='ar'?'<span>English</span><small>EN</small>':'<span>العربية</span><small>AR</small>';button.addEventListener('click',()=>{const next=language==='ar'?'en':'ar';try{localStorage.setItem('yellostack-language',next)}catch{}const url=new URL(location.href);url.searchParams.set('lang',next);document.dispatchEvent(new CustomEvent('site:navigate',{detail:{url:url.href}}))})}
 if(language!=='ar')return;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement?.closest('script,style,svg,.brand,.language-toggle,[translate=no],.yello-agent')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(node=>node.textContent=translate(node.textContent));
 document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{if(el.closest('.language-toggle'))return;for(const name of ['placeholder','aria-label','title'])if(el.hasAttribute(name))el.setAttribute(name,translate(el.getAttribute(name)))});
 document.title=translate(document.title);document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"]').forEach(el=>el.content=translate(el.content));
 document.querySelectorAll('.sector-card').forEach(card=>card.dataset.search+=' '+card.textContent.toLowerCase());
 // Keep the selected language when storage is unavailable, including menu/form routes.
 document.querySelectorAll('a[href]').forEach(a=>{const url=new URL(a.getAttribute('href'),location.href);if(url.origin===location.origin&&!/\.[a-z0-9]+$/i.test(url.pathname)&&!a.getAttribute('href').startsWith('#')){url.searchParams.set('lang','ar');a.href=url.pathname+url.search+url.hash}});
}
