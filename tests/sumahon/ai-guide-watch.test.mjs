import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {checkSources,resolveReview,observeBrowser,archiveBenchmark,loadConfig,listSources} from '../../scripts/automation/ai-guide-watch.mjs';
function setup(t){const root=path.resolve('logs/scout/ai-guide-tests');fs.mkdirSync(root,{recursive:true});const dir=fs.mkdtempSync(path.join(root,'sumalabo-ai-watch-test-'));t.after(()=>{const resolved=path.resolve(dir);assert.equal(path.dirname(resolved),root);assert.ok(path.basename(resolved).startsWith('sumalabo-ai-watch-test-'));fs.rmSync(resolved,{recursive:true});});return dir;}
const source={id:'pricing',url:'https://example.org/pricing',groups:['pricing']};
const config={enabled:true,allowedHosts:['example.org'],excludedPathPattern:'\\.png$',sourceFiles:[],discoverySources:[{url:source.url,group:'pricing'}],timeoutMs:1000,maximumBytes:10000,minimumTextLength:15,concurrency:2};
const page=text=>new Response(`<html><title>Official plans</title><main>${text}</main></html>`,{headers:{'content-type':'text/html'}});
const state=dir=>JSON.parse(fs.readFileSync(path.join(dir,'state.json')));
function evidence(dir,item,extra={}){const file=path.join(dir,'review.json');fs.writeFileSync(file,JSON.stringify({sourceId:source.id,url:source.url,observedHash:item.hash,method:'official_http',checkedAt:new Date().toISOString(),facts:['Official individual plan remains $20 per month'],...extra}));return file;}
test('first observation needs review; repeated fetch never marks it reviewed',async t=>{const dir=setup(t);const options={config,stateDirectory:dir,sources:[source],fetchImpl:async()=>page('Individual plan costs $20 per month.')};await checkSources(options);const first=state(dir);await checkSources(options);assert.equal(Object.keys(state(dir).pending).length,1);assert.equal(state(dir).sources.pricing.hash,first.sources.pricing.hash);assert.ok(!state(dir).sources.pricing.reviewedHash);});
test('reviewed no-change stays clear; actual price change reopens one item',async t=>{const dir=setup(t);const options={config,stateDirectory:dir,sources:[source],fetchImpl:async()=>page('Individual plan costs $20 per month.')};await checkSources(options);let item=state(dir).pending.pricing;resolveReview({stateDirectory:dir,sourceId:source.id,observedHash:item.hash,resolution:'verified_no_change',evidenceFile:evidence(dir,item)});await checkSources(options);assert.equal(Object.keys(state(dir).pending).length,0);await checkSources({...options,fetchImpl:async()=>page('Individual plan now costs $25 per month.')});item=state(dir).pending.pricing;assert.equal(item.reason,'source_changed');assert.notEqual(item.hash,item.previousHash);});
test('403 keeps last successful observation and other sources still progress',async t=>{const dir=setup(t);const options={config,stateDirectory:dir,sources:[source],fetchImpl:async()=>page('Individual plan costs $20 per month.')};await checkSources(options);const hash=state(dir).sources.pricing.hash;const result=await checkSources({...options,sources:[source,{...source,id:'second',url:'https://example.org/models'}],fetchImpl:async url=>url.endsWith('pricing')?new Response('Forbidden',{status:403}):page('New official model has one million context.')});assert.equal(result.failed,1);assert.equal(result.successful,1);assert.equal(state(dir).sources.pricing.hash,hash);assert.equal(state(dir).pending.pricing.reason,'fetch_failed_needs_browser');});
test('stale review cannot clear a newer source update',async t=>{const dir=setup(t);const options={config,stateDirectory:dir,sources:[source],fetchImpl:async()=>page('Individual plan costs $20 per month.')};await checkSources(options);const old=state(dir).pending.pricing;const file=evidence(dir,old);await checkSources({...options,fetchImpl:async()=>page('Individual plan costs $25 per month.')});assert.throws(()=>resolveReview({stateDirectory:dir,sourceId:source.id,observedHash:old.hash,resolution:'no_material_change',evidenceFile:file}),/stale/);assert.equal(Object.keys(state(dir).pending).length,1);});
test('published resolution requires the exact verified production commit',async t=>{const dir=setup(t);await checkSources({config,stateDirectory:dir,sources:[source],fetchImpl:async()=>page('Individual plan costs $20 per month.')});const item=state(dir).pending.pricing;const file=evidence(dir,item,{publishedCommit:'123456789abcffff'});const proof=path.join(dir,'proof.json');fs.writeFileSync(proof,JSON.stringify({ok:true,production:true,base:'https://sumalabo.com',build:'othercommit'}));const args={stateDirectory:dir,sourceId:source.id,observedHash:item.hash,resolution:'published',evidenceFile:file,productionProofFile:proof};assert.throws(()=>resolveReview(args),/production_commit/);fs.writeFileSync(proof,JSON.stringify({ok:true,production:true,base:'https://sumalabo.com',build:'123456789abc'}));assert.equal(resolveReview(args).ok,true);});
test('redirect to an unapproved host is rejected without fetching it',async t=>{const dir=setup(t);const calls=[];const result=await checkSources({config,stateDirectory:dir,sources:[source],fetchImpl:async url=>{calls.push(url);return new Response(null,{status:302,headers:{location:'https://unapproved.example/private'}});}});assert.deepEqual(calls,[source.url]);assert.equal(result.failed,1);assert.equal(result.results[0].error,'redirect_host_not_allowed');});
test('browser observation can supplement an HTTP failure without auto-resolving it',async t=>{const dir=setup(t);const input=path.join(dir,'browser-input.json');fs.writeFileSync(input,JSON.stringify({url:source.url,method:'official_browser',checkedAt:new Date().toISOString(),text:'Official individual plan is still $20 per month.'}));const result=observeBrowser({config,stateDirectory:dir,inputFile:input});assert.ok(result.hash);const s=state(dir);assert.equal(s.pending[result.id].reason,'browser_review');assert.ok(!s.sources[result.id].reviewedHash);});
test('concurrent runs do not overwrite the existing lock',async t=>{const dir=setup(t);const lock=path.join(dir,'check.lock');fs.writeFileSync(lock,'existing run');await assert.rejects(checkSources({config,stateDirectory:dir,sources:[source],fetchImpl:async()=>page('Official plan details are unchanged.')}),/EEXIST/);assert.equal(fs.readFileSync(lock,'utf8'),'existing run');});
test('HTTP recovery still needs a review but no longer requires a browser',async t=>{const dir=setup(t);const options={config,stateDirectory:dir,sources:[source]};await checkSources({...options,fetchImpl:async()=>new Response('Forbidden',{status:403})});await checkSources({...options,fetchImpl:async()=>page('Individual plan costs $20 per month.')});const item=state(dir).pending.pricing;assert.equal(item.reason,'source_recovered_needs_review');assert.equal(resolveReview({stateDirectory:dir,sourceId:source.id,observedHash:item.hash,resolution:'verified_no_change',evidenceFile:evidence(dir,item)}).ok,true);});
test('benchmark archive is immutable and repeat execution is idempotent',t=>{const dir=setup(t);const file=path.join(dir,'public/data/ai-benchmarks/current.json');fs.mkdirSync(path.dirname(file),{recursive:true});const raw=JSON.stringify({checkedAt:'2026-11-16',version:'5.0.1',rows:[{model:'test',score:50}]});fs.writeFileSync(file,raw);const archived=archiveBenchmark(dir);assert.equal(archived.status,'archived');assert.equal(archiveBenchmark(dir).status,'already_archived');fs.writeFileSync(file,JSON.stringify({checkedAt:'2026-11-17',version:'6.0',rows:[{model:'test',score:60}]}));assert.equal(archiveBenchmark(dir).status,'archived');assert.equal(fs.readFileSync(archived.path,'utf8'),raw);});

// Preserve the registered source identity/history when the official docs migrate.
test('configured official documentation and legal redirects retain source identity and require review',async t=>{
 const liveConfig=loadConfig();
 const migrations=[
  ['https://docs.x.ai/developers/models','https://docs.grok.com/developers/models',301],
  ['https://docs.x.ai/grok/faq','https://docs.grok.com/grok/faq',301],
  ['https://docs.x.ai/grok/overview','https://docs.grok.com/grok/overview',301],
  ['https://docs.x.ai/x-subscription/grok-bot','https://docs.grok.com/x-subscription/grok-bot',301],
  ['https://docs.x.ai/x-subscription/pricing','https://docs.grok.com/x-subscription/pricing',301],
  ['https://prod.cursor.com/docs/models-and-pricing','https://docs.grok.com/build/agents-window/models-and-pricing',308],
  ['https://x.ai/legal/terms-of-service','https://spacexsi.com/legal/terms-of-service',301],
 ];
 const registered=listSources(liveConfig);
 for(const [original,target,status] of migrations){
  const dir=setup(t),item=registered.find(s=>s.url===original),calls=[];
  assert.ok(item,`Registered source missing: ${original}`);
  const result=await checkSources({config:liveConfig,stateDirectory:dir,sources:[item],fetchImpl:async url=>{
   calls.push(url);
   if(url===original)return new Response(null,{status,headers:{location:target}});
   assert.equal(url,target);
   return page('Official documentation with current models, prices, usage limits, tax and subscription details. '.repeat(5));
  }});
  assert.equal(result.failed,0);assert.equal(result.successful,1);
  assert.deepEqual(calls,[original,target]);
  assert.equal(state(dir).sources[item.id].url,original);
  assert.equal(state(dir).sources[item.id].finalUrl,target);
  assert.equal(state(dir).pending[item.id].reason,'initial_review');
  assert.ok(!state(dir).sources[item.id].reviewedHash);
 }
});
