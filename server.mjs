// Local demo server (Node stdlib only). On Amplify, public/ is hosted statically
// and the same data model runs on managed Postgres (see migrations/).
import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {extname,join} from 'node:path';
import {SEED,filterVenues,stats} from './public/core.js';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'};
const port=process.env.PORT||4173;
createServer(async(req,res)=>{
  const url=new URL(req.url,'http://x');
  if(url.pathname==='/api/venues'){res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify(filterVenues(SEED,{q:url.searchParams.get('q')||''})));}
  if(url.pathname==='/api/stats'){res.writeHead(200,{'content-type':'application/json'});return res.end(JSON.stringify(stats(SEED)));}
  if(url.pathname==='/health'){res.writeHead(200,{'content-type':'application/json'});return res.end('{"ok":true}');}
  const path=url.pathname==='/'?'index.html':url.pathname.slice(1);
  try{const body=await readFile(join('public',path));res.writeHead(200,{'content-type':types[extname(path)]||'text/plain'});res.end(body);}
  catch{res.writeHead(404);res.end('Not found');}
}).listen(port,()=>console.log(`StepFree Atlas http://localhost:${port}`));
