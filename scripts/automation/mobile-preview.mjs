import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { SOURCE_ROOT } from './night-environment.mjs';
import { mobileAngle } from './mobile-news.mjs';
import { loadConfig, parseFeed, findExclusion, findDuplicate, slugFromPick } from './scout.mjs';

export function rankMobile(items,{config=loadConfig(),now=Date.now(),prior=[],titles=[],maxAgeHours=96}={}) {
  const seen=prior.map(p=>p.link);
  const known=[...titles,...prior.map(p=>p.title).filter(Boolean)];
  const candidates=[];
  for (const item of items) {
    const angle=mobileAngle(item,seen,now,maxAgeHours);
    if (!angle || findExclusion(item,config) || findDuplicate(item,known)) continue;
    seen.push(item.link);
    known.push(item.title);
    const slug=slugFromPick(item,new Date(now)).replace(/-scout-[a-z0-9]+$/,'').slice(0,59).replace(/-+$/,'');
    const suffix=createHash('sha256').update(item.link).digest('hex').slice(0,8);
    candidates.push({
      slot:'mobile', title:item.title, link:item.link, pubDate:item.pubDate,
      readerChange:angle.question, score:angle.priority, suggestedSlug:slug+'-mobile-'+suffix,
    });
  }
  return candidates.sort((a,b)=>b.score-a.score || Date.parse(b.pubDate)-Date.parse(a.pubDate));
}

// No pick ledger, app chart or publication writes in this command.
export async function previewMobile({root=SOURCE_ROOT,feed='https://smhn.info/feed',maxAgeHours=96}={}) {
  const previous=path.join(root,'data','automation','scout-picked.json');
  const prior=existsSync(previous) ? JSON.parse(readFileSync(previous,'utf8')) : [];
  const dir=path.join(root,'content','articles');
  const titles=readdirSync(dir).filter(f=>f.endsWith('.mdx')).map(f=>
    readFileSync(path.join(dir,f),'utf8').match(/^title:\s*["']?(.+?)["']?\s*$/m)?.[1]).filter(Boolean);
  if (feed!=='https://smhn.info/feed') throw Error('unrecognized_mobile_feed');
  const response=await fetch(feed,{signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Mozilla/5.0 (sumalabo-scout)'}});
  if (!response.ok || new URL(response.url).origin!=='https://smhn.info') throw Error('mobile_feed_unavailable');
  const items=parseFeed(await response.text());
  if (!items.length) throw Error('mobile_feed_unreadable');
  return {items:items.length,candidates:rankMobile(items,{prior,titles,maxAgeHours})};
}

if (process.argv[1] && import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href) {
  console.log(JSON.stringify(await previewMobile(),null,2));
}
