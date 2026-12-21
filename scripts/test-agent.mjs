import assert from 'node:assert/strict';
import http from 'node:http';
process.env.OPENAI_API_KEY='test-placeholder';
const {handleAgent,retrieve}=await import('../server/agent.mjs');
const realFetch=globalThis.fetch;let request;
globalThis.fetch=async(url,options)=>{assert.equal(url,'https://api.openai.com/v1/responses');request=JSON.parse(options.body);return {ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify({answer:'We can help with cybersecurity.',state:'done',source_urls:['/sectors/technology-software/','https://untrusted.example/'],suggestions:['What is your scope?']})}]}]})}};
const server=http.createServer((req,res)=>handleAgent(req,res));await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base=`http://127.0.0.1:${server.address().port}`;
const post=(body,headers={})=>realFetch(base+'/api/agent',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
try{
 assert.equal(retrieve('cybersecurity')[0].title,'Cybersecurity Solutions');
 assert.ok(retrieve('معدات تأجير').some(x=>x.url.includes('fleet')));
 const res=await post({message:'Do you provide cybersecurity?',history:[]});assert.equal(res.status,200);const answer=await res.json();assert.equal(answer.sources.length,1);assert.equal(request.store,false);assert.ok(request.input[0].content.includes('Cybersecurity Solutions'));
 assert.equal((await post({message:'x'.repeat(2001)})).status,400);
 assert.equal((await post({message:'hello'},{Origin:'https://evil.example'})).status,403);
 assert.equal((await post({message:'hello',history:'invalid'})).status,400);
 delete process.env.OPENAI_API_KEY;assert.equal((await post({message:'hello'})).status,503);
 console.log('Agent checks passed: retrieval, grounded context, source allowlist, input limits, origin checks, missing-key state. Provider response mocked; no API charges.');
}finally{globalThis.fetch=realFetch;server.close()}
