import {expertise} from '../src/expertise-data.js';
export function organizationMenu(brand,sectors,slugs,esc,active=''){
 const link=(href,label,key)=>`<a href="${href}" ${key===active?'aria-current="page"':''}>${esc(label)}</a>`;
 return `<dialog class="navigation-overlay org-navigation apolo-menu" id="main-nav" aria-label="Main navigation" data-lenis-prevent>
 <div class="apolo-menu-brand">${brand}</div>
 <div class="apolo-menu-columns">
 <nav class="overlay-column" aria-label="Company navigation"><h2>Yellostack</h2>${[['/','Home',''],['/company/','Our company','company'],['/sectors/','All services','sectors'],['/expertise/','Technology expertise','expertise'],['/approach/','Our approach','approach'],['/contact/','Contact us','contact']].map(([href,label,key])=>link(href,label,key)).join('')}</nav>
 <nav class="overlay-column" aria-label="Our sectors"><h2>Our services</h2>${sectors.map((s,i)=>link('/sectors/'+slugs[i]+'/',s.title)).join('')}</nav>
 <nav class="overlay-column" aria-label="Technology expertise"><h2>Our expertise</h2>${expertise.map(x=>link('/expertise/#'+x.id,x.label)).join('')}</nav>
 <div class="overlay-column apolo-menu-connect"><h2>Let’s connect</h2>${link('/contact/','Start a conversation')}${link('/company/#company-story','Our story')}${link('/approach/#delivery-journey','How we deliver')}<a href="mailto:sales@yellostack.com">sales@yellostack.com</a><p class="apolo-menu-note">SAUDI ROOTS. SHARED AMBITION.</p></div>
 </div>
 <div class="menu-brand-signature"><span class="brand-symbol" aria-hidden="true"><img src="/assets/logo-small.webp" alt="" width="260" height="111"></span><p>One partner. Every possibility.</p></div>
 <div class="apolo-menu-close"><button class="menu-close" aria-label="Close menu" autofocus><i aria-hidden="true">&#215;</i><span>CLOSE</span></button></div>
 </dialog>`;
}

export function organizationSections(body,active){
 const sections={company:[['story','company-story','Our company'],['purpose','company-purpose','Our Mission'],['values','company-values','Our Values']],approach:[['delivery-journey','delivery-journey','How we deliver'],['promise','delivery-commitment','Our on-time commitment.'],['questions','delivery-questions','Good questions. Clear answers.']]};
 const index=sections[active];if(!index)return body;
 for(const [cls,id] of index)body=body.replace(`class="${cls} section"`,`class="${cls} section" id="${id}"`);
 const end=body.indexOf('</section>');
 return body.slice(0,end+10)+`<nav class="org-page-index" aria-label="On this page">${index.map(([,id,label],i)=>`<a href="#${id}"><small aria-hidden="true">0${i+1}</small><span>${label}</span><i aria-hidden="true">&#8595;</i></a>`).join('')}</nav>`+body.slice(end+10);
}

