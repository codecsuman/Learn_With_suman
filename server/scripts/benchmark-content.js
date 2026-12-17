import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { performance } from 'node:perf_hooks';
import { ContentRegistry } from '../src/content/contentRegistry.js';
const results=[];
for (const count of [100,1000,10000]) {
 const root=await mkdtemp(path.join(os.tmpdir(),'lws-bench-'));
 try {
  const dir=path.join(root,'courses','benchmark','module'); await mkdir(dir,{recursive:true});
  const config=(id,extra={})=>JSON.stringify({schemaVersion:1,id,slug:id,title:id,published:true,order:1,...extra});
  await writeFile(path.join(dir,'..','skill.json'),config('benchmark'));
  await writeFile(path.join(dir,'module.json'),config('benchmark-module',{type:'notes'}));
  for(let start=0;start<count;start+=100) await Promise.all(Array.from({length:Math.min(100,count-start)},(_,offset)=>{
   const index=start+offset;return writeFile(path.join(dir,`${index}.md`),`---\n${config(`article-${index}`)}\n---\n## Example\n\nGenerated benchmark fixture.\n`);
  }));
  const registry=new ContentRegistry(root); const before=performance.now(); await registry.refresh(true); const startupMs=performance.now()-before;
  const listing=performance.now();registry.list();const listMs=performance.now()-listing;
  const warm=performance.now();await registry.refresh(true);const rescanMs=performance.now()-warm;
  results.push({articles:count,startupMs:Math.round(startupMs),listMs:Math.round(listMs*100)/100,rescanMs:Math.round(rescanMs),rssMB:Math.round(process.memoryUsage().rss/1024/1024),errors:registry.errors.length});
 } finally {await rm(root,{recursive:true,force:true});}
}
process.stdout.write(JSON.stringify(results,null,2)+'\n');
