import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, lstatSync } from 'node:fs';
import path from 'node:path';

function assert(value, message) {
  if (!value) throw new Error('press_asset_invalid:' + message);
}
export function validatePress(asset, digest) {
  assert(/^press-\d{2,3}\.webp$/.test(asset.file),'filename');
  for (const key of ['url','source','terms']) {
    const url=new URL(asset[key]);
    assert(url.protocol==='https:' && !url.username && !url.password && !/(^|\.)smhn\.info\.?$/i.test(url.hostname),key);
  }
  for (const field of ['basis','credit']) assert(typeof asset[field]==='string' && asset[field].trim(), field);
  assert(asset.verified===true && asset.commercialEditorial===true,'permission');
  assert(/^\d{4}-\d{2}-\d{2}$/.test(asset.checkedAt) && Number.isFinite(Date.parse(asset.checkedAt)), 'date');
  assert(/^[0-9a-f]{64}$/.test(asset.originalSha256),'original');
  if (asset.originalSha256 !== digest) assert(asset.conversionAllowed === true,'conversion');
  assert(/^[0-9a-f]{64}$/.test(asset.sha256) && asset.sha256===digest,'digest');
}

// The private record of the editorial check stays outside the public commit.
export function verifyPressAssets(root,slug,mdx,required=false) {
  const manifest=path.join(root,'logs','article',slug+'.press.json');
  const dir=path.join(root,'public','images','articles',slug);
  const names=existsSync(dir) ? readdirSync(dir).filter(f=>/^press-/i.test(f)) : [];
  const prefix='/images/articles/'+slug+'/press-';
  const figures=[...mdx.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi)].map(m=>m[0]).filter(f=>f.includes(prefix));
  if (!existsSync(manifest) && !required && !names.length && !mdx.includes(prefix)) return;
  assert(existsSync(manifest),'missing_manifest');
  const data=JSON.parse(readFileSync(manifest,'utf8').replace(/^\uFEFF/,''));
  assert(data.slug===slug && Array.isArray(data.assets),'identity');
  assert(Array.isArray(data.checkedSources) && data.checkedSources.length && data.checkedSources.every(url=>/^https:\/\//.test(url) && !url.includes('smhn.info')),'search');
  const files=new Set(names);
  assert(data.assets.length===files.size && figures.length===files.size,'count');
  if (!files.size) assert(data.reason?.trim() && !mdx.includes(prefix),'explain_omission');
  for (const asset of data.assets) {
    assert(files.delete(asset.file),'missing_or_repeated');
    const file=path.join(dir,asset.file);
    assert(lstatSync(file).isFile(),'regular_file');
    const bytes=readFileSync(file);
    assert(bytes.length>0 && bytes.length<=20*1024*1024,'size');
    assert(bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP','webp');
    validatePress(asset,createHash('sha256').update(bytes).digest('hex'));
    const src='/images/articles/'+slug+'/'+asset.file;
    const rows=figures.filter(f=>f.includes('src="'+src+'"'));
    assert(rows.length===1 && /<img\b[^>]*\balt="[^"]+"/.test(rows[0]),'image');
    const caption=rows[0].match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i)?.[1];
    assert(caption?.includes(asset.credit) && caption.includes('href="'+asset.source.replaceAll('&','&amp;')+'"'),'source_and_credit');
  }
}
