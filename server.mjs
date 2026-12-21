import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const routes = new Map([['/', ['index.html','text/html']],['/index.html',['index.html','text/html']],['/src/app.js',['src/app.js','text/javascript']],['/src/core.js',['src/core.js','text/javascript']],['/src/style.css',['src/style.css','text/css']]]);
const server=http.createServer(async(req,res)=>{
  const route=routes.get(new URL(req.url,'http://localhost').pathname);
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return}
  if(!route){res.writeHead(404);res.end('Not found');return}
  try{
    const data=await readFile(fileURLToPath(new URL(route[0],import.meta.url)));
    res.writeHead(200,{'Content-Type':route[1]+'; charset=utf-8','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",'Referrer-Policy':'no-referrer'});
    res.end(req.method==='HEAD'?undefined:data);
  }catch{res.writeHead(500);res.end('Server error')}
});
const port=Number(process.env.PORT??4173);
server.listen(port,'127.0.0.1',()=>console.log('Demo: http://127.0.0.1:'+port));
