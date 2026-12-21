import {writeFileSync} from 'node:fs';
const names=['Business intelligence','Connected workplace','Project operations','Smart facilities','Team management','Digital commerce'];
for(let i=0;i<6;i++){
 const phone=i%3===1,w=phone?320:940,h=620,dark=i%3===0,bg=dark?'#161819':'#f4f5f3',panel=dark?'#232629':'#fff',ink=dark?'#f8f8f5':'#252827',muted=dark?'#8d9294':'#858b88';
 const text=(x,y,t,size=14,color=ink)=>`<text x="${x}" y="${y}" fill="${color}" font-family="Arial,sans-serif" font-size="${size}">${t.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`;
 const rect=(x,y,a,b,c=panel,r=12)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" fill="${c}"/>`;
 let art=rect(0,0,w,h,bg,20)+text(24,37,'yellostack',18)+text(w-80,36,'•••',20)+`<path d="M20 55H${w-20}" stroke="${muted}" opacity=".2"/>`;
 if(phone){art+=text(24,99,['','Your workspace','','','Your team'][i]||'Your workspace',23)+text(24,125,'Everything connected.',13,muted)+rect(20,150,280,220)+text(42,188,i===1?'Workday overview':'People & progress',17)+`<circle cx="160" cy="272" r="67" fill="none" stroke="#eeefeb" stroke-width="17"/><circle cx="160" cy="272" r="67" fill="none" stroke="#ffc000" stroke-width="17" stroke-dasharray="320 420" transform="rotate(-90 160 272)"/>`+text(119,280,'84%',36)+text(116,305,'Completed',12,muted);
 for(let j=0;j<3;j++)art+=rect(20,390+j*64,280,52)+rect(34,402+j*64,28,28,'#ffcf00',8)+text(76,421+j*64,['Team check-in','Project milestones','Service requests'][j],13)+text(265,421+j*64,'↗',15);
 }else{art+=rect(16,73,160,530)+text(34,108,'WORKSPACE',10,muted);['Overview','Projects','Analytics','Messages','Resources','Settings'].forEach((t,n)=>art+=(n===0?rect(28,126+n*43,136,33,'#ffc000',7):'')+text(42,148+n*43,t,13,n===0?'#111':muted));
 art+=text(202,107,names[i],26)+text(202,132,'A clearer view of your business.',13,muted)+rect(774,85,139,34,'#ffc000',18)+text(792,107,'Create report  +',12,'#111');
 for(let j=0;j<3;j++)art+=rect(202+j*242,155,224,96)+text(220+j*242,181,['Active projects','Team capacity','Delivery score'][j],12,muted)+text(220+j*242,220,['24','92%','98.4%'][j],29)+text(356+j*242,218,'↗ 12%',12,'#7e9b6f');
 art+=rect(202,268,466,215)+text(222,298,'Performance overview',15)+text(222,319,'Across your connected operations',11,muted);
 for(let j=0;j<10;j++){const b=35+(j*23+i*17)%100;art+=rect(225+j*42,450-b,19,b,j%3===0?'#ffc000':dark?'#626968':'#d5dad7',4)}
 art+=rect(685,268,241,215)+text(706,298,'Project activity',15);for(let j=0;j<4;j++)art+=`<circle cx="713" cy="${331+j*37}" r="5" fill="#ffc000"/>`+text(730,335+j*37,['Design review','Site coordination','Team deployment','Delivery planning'][j],12,muted);
 art+=rect(202,500,724,103)+text(222,528,'Upcoming milestones',14)+text(222,563,'Connected platform rollout',12,muted)+rect(624,547,102,24,'#ffc000',12)+text(644,563,'On schedule',11,'#111')+text(809,563,'View details',12,muted);
 }
 writeFileSync(`public/assets/product-${i}.svg`,`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${art}</svg>`);
}
