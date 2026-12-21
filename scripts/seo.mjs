export const siteOrigin=new URL(process.env.SITE_URL||'https://yellostack.org').origin;
const titles={ '/':'Technology & Multi-Sector Services in Saudi Arabia','/company/':'About Yellostack | Saudi Company Since 2017','/sectors/':'Technology, Infrastructure & Business Services','/approach/':'Our Approach | Accountable Project Delivery','/contact/':'Contact Yellostack | Dammam, Saudi Arabia','/expertise/':'AI, Software, Healthcare & Cloud Expertise'};
export function seoMeta(path,title,description){
 const finalTitle=(titles[path]||title)+' | Yellostack';
 const concise=description.length>165?description.slice(0,161).replace(/\s+\S*$/,'')+'.':description;
 const canonical=siteOrigin+path;
 const organization={'@type':'Organization','@id':siteOrigin+'/#organization',name:'Yellostack',url:siteOrigin,logo:siteOrigin+'/assets/logo.png',foundingDate:'2017',email:'sales@yellostack.com',telephone:'+966136643530',address:{'@type':'PostalAddress',streetAddress:'Al Hussaini Tower, Suite 404, 4th Floor, 1st Street',addressLocality:'Dammam',addressRegion:'Eastern Province',addressCountry:'SA'},sameAs:['https://www.linkedin.com/company/yellostack','https://www.instagram.com/_yellostack/']};
 const page={'@type':path==='/company/'?'AboutPage':path==='/contact/'?'ContactPage':path==='/sectors/'?'CollectionPage':'WebPage','@id':canonical+'#webpage',url:canonical,name:finalTitle,description:concise,isPartOf:{'@id':siteOrigin+'/#website'},about:{'@id':organization['@id']},inLanguage:'en'};
 const graph=[organization,{'@type':'WebSite','@id':siteOrigin+'/#website',url:siteOrigin,name:'Yellostack',publisher:{'@id':organization['@id']}},page];
 if(path!=='/'&&path!=='/404.html'){const pieces=path.split('/').filter(Boolean),items=[{'@type':'ListItem',position:1,name:'Home',item:siteOrigin+'/'}];if(pieces[0]==='sectors'&&pieces.length>1)items.push({'@type':'ListItem',position:2,name:'Our sectors',item:siteOrigin+'/sectors/'});items.push({'@type':'ListItem',position:items.length+1,name:title,item:canonical});graph.push({'@type':'BreadcrumbList',itemListElement:items})}
 if(path.startsWith('/sectors/')&&path!=='/sectors/')graph.push({'@type':'Service',name:title,description:concise,url:canonical,provider:{'@id':organization['@id']},areaServed:{'@type':'Country',name:'Saudi Arabia'}});
 return {title:finalTitle,description:concise,canonical,graph};
}
