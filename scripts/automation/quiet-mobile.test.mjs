import test from 'node:test';
import assert from 'node:assert/strict';
test('mobile news requires a dated, relevant item and excludes reviews, speculation and repeats',async()=>{
  const {mobileAngle}=await import('./mobile-news.mjs');
  const item={title:'ドコモ、5G対応スマホの月額料金を改定',pubDate:'2026-12-12T03:00:00Z',link:'https://smhn.info/202612-test'};
  const check=(changes={},seen=[])=>mobileAngle({...item,...changes},seen,Date.parse('2026-12-13T02:00:00Z'),96);
  assert.ok(check());
  for(const title of ['スマホを使ってみた','Pixel 12 実機レビュー','iPhoneを試す','Galaxy ファーストインプレッション','新型スマホの噂','Pixel 11 ハンズオン','生成AIが公開','PR：スマホ発売','iPhone Air3、存在せず？']) assert.equal(check({title}),null,title);
  for(const link of ['http://smhn.info/a','https://smhn.info.example.org/a']) assert.equal(check({link}),null);
  assert.equal(check({},[item.link]),null);
  for(const pubDate of ['', '2026-10-10','2026-12-15']) assert.equal(check({pubDate}),null);
});
test('press photos need permission evidence, credit and matching original bytes',async()=>{
  const {validatePress}=await import('./press-assets.mjs');
  const asset={file:'press-01.webp',url:'https://example.org/original.jpg',source:'https://example.org/news',terms:'https://example.org/media',basis:'Editorial reproduction allowed on commercial media',credit:'Example Press',verified:true,originalSha256:'a'.repeat(64),commercialEditorial:true,checkedAt:'2026-12-14',sha256:'a'.repeat(64)};
  assert.doesNotThrow(()=>validatePress(asset,asset.sha256));
  for(const bad of [{file:'../press-01.webp'},{credit:''},{url:'https://smhn.info/test'},{basis:''},{terms:''},{verified:false},{commercialEditorial:false},{sha256:'b'.repeat(64)}]) assert.throws(()=>validatePress({...asset,...bad},asset.sha256));
});

test('mobile shortlist keeps only eligible, new, non-repeated items',async()=>{
  const {rankMobile}=await import('./mobile-preview.mjs');
  const item={title:'ドコモ、5G対応スマホの月額料金を改定',pubDate:'2026-12-12T03:00:00Z',link:'https://smhn.info/202612-test'};
  const options={now:Date.parse('2026-12-13T02:00:00Z')};
  const list=rankMobile([item,item],options);
  assert.equal(list.length,1);
  assert.match(list[0].suggestedSlug,/^202612-[a-z0-9-]*mobile-[0-9a-f]{8}$/);
  assert.deepEqual(rankMobile([item],{...options,prior:list}),[]);
  assert.deepEqual(rankMobile([item],{...options,titles:[item.title]}),[]);
  assert.deepEqual(rankMobile([{...item,title:'スマホ新製品を使ってみた'}],options),[]);
  assert.deepEqual(rankMobile([item],{...options,config:{excludeCategories:{skip:['ドコモ']}}}),[]);
});
test('press audit verifies actual files and captions, plus explained no-photo fallback',async t=>{
  const {verifyPressAssets}=await import('./press-assets.mjs');
  const fs=await import('node:fs');
  const path=await import('node:path');
  const {tmpdir}=await import('node:os');
  const {createHash}=await import('node:crypto');
  const root=fs.mkdtempSync(path.join(tmpdir(),'sumalabo-press-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  const slug='202612-test';
  const dir=path.join(root,'public/images/articles',slug);
  const logs=path.join(root,'logs/article');
  for(const folder of [dir,logs]) fs.mkdirSync(folder,{recursive:true});
  const audit=path.join(logs,slug+'.press.json');
  assert.throws(()=>verifyPressAssets(root,slug,'',true));
  const data={slug,assets:[],checkedSources:['https://example.org/press'],reason:'素材の掲載条件が不明'};
  fs.writeFileSync(audit,JSON.stringify(data));
  verifyPressAssets(root,slug,'',true);
  const bytes=await (await import('sharp')).default({create:{width:1,height:1,channels:3,background:'white'}}).webp().toBuffer();
  const file=path.join(dir,'press-01.webp');
  fs.writeFileSync(file,bytes);
  const asset={file:'press-01.webp',conversionAllowed:true,url:'https://example.org/1.png',source:data.checkedSources[0],terms:'https://example.org/media',basis:'Editorial use',credit:'Press team',verified:true,originalSha256:'a'.repeat(64),commercialEditorial:true,checkedAt:'2026-12-14',sha256:createHash('sha256').update(bytes).digest('hex')};
  const html='<figure><img src="/images/articles/202612-test/press-01.webp" alt="sample" /><figcaption><a href="https://example.org/press">Press team</a></figcaption></figure>';
  assert.throws(()=>verifyPressAssets(root,slug,html,true));
  fs.writeFileSync(audit,JSON.stringify({...data,assets:[asset]}));
  verifyPressAssets(root,slug,html,true);
  assert.throws(()=>verifyPressAssets(root,slug,html.replace('Press team',''),true));
  fs.appendFileSync(file,'modified');
  assert.throws(()=>verifyPressAssets(root,slug,html,true));
});

test('normal and mobile runs keep independent daily guards and weekly counters',async t=>{
  const fs=await import('node:fs');
  const path=await import('node:path');
  const {tmpdir}=await import('node:os');
  const root=fs.mkdtempSync(path.join(tmpdir(),'sumalabo-slots-'));
  const before=process.env.SUMALABO_SLOT;
  t.after(()=>{
    if (before===undefined) delete process.env.SUMALABO_SLOT;
    else process.env.SUMALABO_SLOT=before;
    fs.rmSync(root,{recursive:true,force:true});
  });
  process.env.SUMALABO_SLOT='morning';
  const am=await import('./test-mode.mjs?am');
  am.recordNightRun({root,slug:'202612-ai',result:'completed'});
  process.env.SUMALABO_SLOT='mobile';
  const pm=await import('./test-mode.mjs?pm');
  assert.equal(am.canRunTonight({root}).ok,false);
  assert.equal(pm.canRunTonight({root}).ok,true);
  pm.recordNightRun({root,slug:'202612-phone',result:'completed'});
  assert.equal(pm.canRunTonight({root}).ok,false);
  assert.equal(am.countRunsInLastDays({root}),1);
  assert.equal(pm.countRunsInLastDays({root}),1);
});
test('scheduled validation never selects a topic and mobile never uses the stock fallback',async ()=>{
  const {readFileSync}=await import('node:fs');
  const ps=readFileSync(new URL('./night-run.ps1',import.meta.url),'utf8');
  assert.ok(ps.indexOf('invalid_or_expired_acceptance_request')<ps.indexOf('scout.mjs --auto-pick'));
  assert.match(ps,/\$stockReason -and -not \$ResumeSlug -and -not \$RunnerSelfTest -and -not \$MobileSlot/);
  assert.match(ps,/SUMALABO_PRESS_REQUIRED/);
});
