// Optional local browser test runner. Not yet executed in the source-review environment.
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const root=process.cwd();
const manifest=JSON.parse(await fs.readFile(path.join(root,'source-manifest.json'),'utf8'));
const pages=['index.html',...new Set(manifest.apps.map(a=>a.destination_path))];
const server=http.createServer(async(req,res)=>{try{const url=new URL(req.url,'http://127.0.0.1');const file=path.resolve(root,'.'+decodeURIComponent(url.pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}const data=await fs.readFile(file);res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'application/octet-stream'});res.end(data)}catch{res.writeHead(404).end()}});
await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',resolve).once('error',reject));
const origin='http://127.0.0.1:'+server.address().port;
let browser;const results=[];
try{browser=await chromium.launch();for(const file of pages){const page=await browser.newPage({viewport:{width:1366,height:900},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));const result={file,errors,scans:[],overflowAt375:false};try{
 await page.goto(origin+'/'+file.split('/').map(encodeURIComponent).join('/'),{waitUntil:'load'});
 const scan=async(label)=>{const a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();result.scans.push({label,violations:a.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,helpUrl:v.helpUrl,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))})};
 await scan('initial');
 const tabs=page.getByRole('tab');const n=await tabs.count();for(let i=0;i<n;i++){const t=tabs.nth(i);if(await t.isVisible()&&await t.isEnabled()){await t.click();await scan('tab: '+(await t.innerText()));}}
 await page.setViewportSize({width:375,height:800});
 result.overflowAt375=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);
 await scan('375px');
 }catch(e){errors.push(String(e))}finally{await page.close();results.push(result);console.log(file, 'errors',errors.length,'axe violations',result.scans.reduce((n,s)=>n+s.violations.length,0),'narrow overflow',result.overflowAt375)}}}
finally{await browser?.close();server.close();await fs.writeFile('browser-review-results.json',JSON.stringify(results,null,2)+'\n')}
if(results.some(r=>r.errors.length||r.overflowAt375||r.scans.some(s=>s.violations.length)))process.exitCode=1;
