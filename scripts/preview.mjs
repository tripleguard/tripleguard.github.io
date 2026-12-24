import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, resolve, sep, dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'../out');
const types={'.html':'text/html; charset=utf-8','.txt':'text/plain; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2'};
export async function preview(port=4173){
  await stat(join(root,'index.html'));await stat(join(root,'en','index.html'));
  const server=createServer(async(req,res)=>{
    try{
      const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
      if(!['GET','HEAD'].includes(req.method)||path.includes('\\')||path.split('/').includes('..')||path.split('/').some(s=>s.startsWith('.'))){res.writeHead(404);res.end();return;}
      let file=resolve(root,'.'+path);
      if(file!==root&&!file.startsWith(root+sep)){res.writeHead(404);res.end();return;}
      if((await stat(file)).isDirectory()){
        if(!path.endsWith('/')){res.writeHead(308,{Location:path+'/'});res.end();return;}
        file=join(file,'index.html');
      }
      const bytes=await readFile(file);
      res.writeHead(200,{'Content-Type':types[extname(file)]||'application/octet-stream','Content-Length':bytes.length,'X-Content-Type-Options':'nosniff'});
      res.end(req.method==='HEAD'?undefined:bytes);
    }catch{const bytes=await readFile(join(root,'404.html')).catch(()=>Buffer.from('Not found'));res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(bytes);}
  });
  await new Promise((ok,fail)=>{server.once('error',fail);server.listen(port,'127.0.0.1',ok);});
  return {origin:'http://127.0.0.1:'+server.address().port,close:()=>new Promise(ok=>server.close(ok))};
}
if(process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href){
  const app=await preview(Number(process.argv[2]||4173));console.log('Vera: '+app.origin+' (RU) | '+app.origin+'/en/ (EN). Ctrl+C to stop.');
}
