import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import {handleAgent} from './server/agent.mjs';
const root=path.resolve('public');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.mp4':'video/mp4','.webm':'video/webm','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.pdf':'application/pdf','.xml':'application/xml; charset=utf-8'};
const requestedPort=Number(process.env.PORT||4173);let port=requestedPort;
const server=http.createServer(async(req,res)=>{
 if(await handleAgent(req,res))return;
 let file;try{file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));}catch{res.writeHead(400).end('Bad request');return;}
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end('Forbidden');return;}
 if(file===root||fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 fs.readFile(file,(err,data)=>{const send=(status,body,type)=>{const compress=/\bgzip\b/.test(req.headers['accept-encoding']||'')&&body.length>1024&&/text\/|javascript|json|xml|svg/.test(type);const payload=compress?gzipSync(body):body;res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-cache','Vary':'Accept-Encoding',...(compress?{'Content-Encoding':'gzip'}:{}),'Content-Length':payload.length});res.end(req.method==='HEAD'?undefined:payload)};
 if(err){fs.readFile(path.join(root,'404.html'),(notFoundError,body)=>{if(notFoundError){res.writeHead(404).end('Not found');return;}send(404,body,'text/html; charset=utf-8')});return;}
 send(200,data,types[path.extname(file)]||'application/octet-stream');
 });
});
server.on('error',err=>{if(err.code==='EADDRINUSE'&&port<requestedPort+10){console.log(`Port ${port} is in use; trying ${port+1}.`);port++;server.listen(port,'0.0.0.0')}else{console.error(err.message);process.exitCode=1}});
server.on('listening',()=>console.log(`Yellostack preview: http://localhost:${port}`));server.listen(port,'0.0.0.0');
