// Source hints only. Nothing here can write to the article or approve an offer.
import { hosts, officialUrl, isDeviceOfferEnded } from '../../src/lib/mnp-device-prices.mjs';
import { sweepOfficialSources } from './price-source-check.mjs';

const feeds = {
  ahamo: ['ahamo', 'https://ahamo.com/price_info/mobilephone.json'],
  ymAndroid: ['ymobile', 'https://www.ymobile.jp/lineup/common/json/v2/android.json'],
  ymIphone: ['ymobile', 'https://www.ymobile.jp/lineup/common/json/v2/iphone.json'],
  rakuten: ['rakuten', 'https://network.mobile.rakuten.co.jp/campaign/android-discount/'],
  rakSale: ['rakuten', 'https://network.mobile.rakuten.co.jp/campaign/android-sale/'],
  uq: ['uq', 'https://shop.uqmobile.jp/shop/otokuwari/'],
  iij: ['iijmio', 'https://www.iijmio.jp/info/iij/'],
};
const reference = 'https://getnine.co.jp/mobile/device-1yen-campaign/';
const clean = html => html.replace(/<!--[^]*?-->/g, ' ').replace(/<(script|style|del)\b[^]*?<\/\1>/gi,' ');
const plain = html => html.replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;/g,' ').normalize('NFKC').replace(/\s+/g,' ').trim();
const money = s => Number(s?.replaceAll(',',''));
const price = v => Number.isSafeInteger(v) && v > 0;
const capacity = s => s?.toString().toUpperCase().match(/\d+\s*(?:GB|TB)/)?.[0].replace(/\s/g,'') ?? null;
const modelKey = s => s.normalize('NFKC').toLowerCase().replace(/^(samsung|nothing)\s+/,'').replace(/\s+[a-z]{1,2}-\d\d[a-z]$/,'').replace(/[\s()-]/g,'');
const keyOf = r => [r.carrier,modelKey(r.model),r.storage||'?'].join(':');
function hint(carrier, model, storage, yen, source, extra={}) {
  const row = {carrier,model:model.trim(),storage:capacity(storage),yen,source,...extra};
  if (!row.model || row.model.length>120 || (yen!==null && !price(yen))) throw Error('invalid_candidate');
  return {...row,key:keyOf(row)};
}
function product(carrier, path, source) {
  if (!path) throw Error('missing_product_link');
  const url = new URL(path,source);
  if (!officialUrl(url.href, hosts[carrier])) throw Error('invalid_product_link');
  return url.href;
}

function rakuten(html, add, heading=null) {
  if(!heading && /<h3\b[^>]*>[^]*?<\/h3>/i.test(html) && /一括・24回払い/.test(html)){
    for(const section of html.split(/<h3\b[^>]*>/i).slice(1)){
      const [title,rest]=section.split(/<\/h3>/i);
      if(rest) rakuten(rest,add,plain(title).replace(/一括・24回払い/g,'').trim());
    }
    return;
  }
  // Use the adjacent product label, never the global "1円" banner or a struck-out price.
  const cells=html.replaceAll('製品価格','<br>製品価格<br>').split(/<[^>]*>/).map(plain).filter(Boolean);
  let previous;
  for(let i=0;i<cells.length;i++){
    if (cells[i]!=='製品価格') continue;
    let j=i-1;
    const storage=capacity(cells[j])||capacity(heading);
    if(storage) j--;
    if (/^一括/.test(cells[j])) j--;
    const model=heading?.replace(/\s+\d+GB$/i,'') || (/円|価格|^\d+$/.test(cells[j]) ? previous : cells[j]);
    const text=cells.slice(i,i+22).join('').replace(/\s/g,'').split('おすすめポイント')[0];
    const m=text.match(/^製品価格(?:※?→)?([\d,]+)円[^円]{0,32}他社から乗り換えで-([\d,]+)円値引き後価格([\d,]+)円/);
    if(!m) continue;
    if(!model || money(m[1])-money(m[2])!==money(m[3])) throw Error('price_breakdown');
    previous=model;
    add(model,storage,money(m[3]));
  }
}

export function parseFeed(id, body, source=feeds[id]?.[1]) {
  const carrier=feeds[id]?.[0] ?? 'iijmio';
  const rows=[];
  const add=(model,storage,yen,extra)=>rows.push(hint(carrier,model,storage,yen,source,extra));
  if(id==='ahamo'){
    for(const item of JSON.parse(body).mobilephone){
      if(item.status!==1 || !['Android','iPhone'].includes(item.type)) continue;
      for(const variant of item.itemInfo){
        const yen=variant.finalPrice?.mnp?.price?.amount;
        if (!price(yen) || !(yen<variant.price?.amount)) continue;
        add(item.productName.replace(/\s+\d+(GB|TB)\b/i,''),variant.name||item.productName,yen,
          {detail:product(carrier,item.detailUrl,source)});
      }
    }
  } else if(id==='ymAndroid'||id==='ymIphone'){
    for(const phone of JSON.parse(body).orders){
      if(phone.sale_flg!==1 || phone.display_flag!==1 || Number(phone.used_flg)===1 ||
        !/^\/lineup\/(smartphone|iphone)\//.test(phone.page_path)) continue;
      for(const variant of phone.storages){
        const {product:normal,mnp}=variant.price??{};
        const values=Object.entries(mnp??{}).filter(([key,p])=>/^plan_[sml]$/.test(key) &&
          price(p?.total) && price(p.discount) && normal-p.discount===p.total);
        if(!values.length) continue;
        const yen=Math.min(...values.map(([,p])=>p.total));
        add(phone.model_name,typeof variant.storage==='number'?variant.storage+'GB':variant.storage,yen,
          {detail:product(carrier,phone.page_path,source),plans:values.filter(([,p])=>p.total===yen).map(([key])=>key)});
      }
    }
  } else if(id==='rakuten'||id==='rakSale'){
    rakuten(clean(body),add);
  } else if(id==='uq'){
    for(const [,table] of clean(body).matchAll(/<table\b[^>]*\bdata-a=["']mnp["'][^>]*>([^]*?)<\/table>/gi)){
      let name,detail;
      for(const [,tr] of table.matchAll(/<tr\b[^>]*>([^]*?)<\/tr>/gi)){
        const link=tr.match(/<a\b[^>]*href=["'](\/detail\/[\w-]+\/)["'][^>]*>([^]*?)<\/a>/i);
        if(link){name=plain(link[2]);detail=product(carrier,link[1]+'?contract=mnp',source);}
        const text=plain(tr);
        const discount=money(text.match(/([\d,]+)\s*円割引/)?.[1]);
        if(!name || /中古|Certified/.test(name) || /分割|プログラム/.test(text) || !price(discount))continue;
        add(name,text,null,{discount,detail});
      }
    }
  } else if(id==='iijSale' && /MNP転入|のりかえ価格/.test(plain(body))){
    for(const [,tr] of clean(body).matchAll(/<tr\b[^>]*>([^]*?)<\/tr>/gi)){
      const [name,payment]=[...tr.matchAll(/<td\b[^>]*>([^]*?)<\/td>/gi)].map(m=>plain(m[1]));
      const yen=money(payment?.match(/一括\s*:\s*([\d,]+)\s*円/)?.[1]);
      if(!name||!price(yen)||/美品|良品|中古|未使用|傷あり|並品/.test(name))continue;
      const storage=name.match(/(\d+(?:GB|TB))\s*[\])]?\s*$/i)?.[1];
      add(name.replace(/^\(※[^)]*販売開始\)\s*/, '').replace(/\s*[\[(]?(?:\d+GB\/)?\d+(?:GB|TB)[\])]?$/i,''),storage,yen);
    }
  }
  return rows;
}

// Optional independent leads. Never copy third-party prices, links or eligibility into the catalog.
export function referenceHints(html) {
  const names = new Map([['楽天モバイル','rakuten'],['ワイモバイル','ymobile'],['UQモバイル','uq'],['ahamo','ahamo'],['IIJmio','iijmio']]);
  const table=clean(html).match(/(?:返却せずに|返却不要の?)一括1円(?:(?!<table)[^]){0,600}<table\b[^>]*>([^]*?)<\/table>/i)?.[1]??'';
  const rows=[];
  for(const [,brand,cell] of table.matchAll(/<tr\b[^>]*>\s*<th\b[^>]*>([^<]*)<\/th>\s*<td[^>]*>([^]*?)<\/td>/gi)){
    const carrier=names.get(plain(brand));
    if(!carrier)continue;
    for(const name of cell.split(/<br\s*\/?>/i).map(plain)){
      if(name && name!=='なし') rows.push(hint(carrier,name.replace(/\(\d+(GB|TB)\)$/i,''),name,null,reference,{external:true}));
    }
  }
  return rows;
}

function notices(html) {
  // Latest official sale and standard MNP price notice, independent of URLs in yesterday's article.
  const list = [...clean(html).matchAll(/href=["'](\/info\/iij\/\d+\.html)["'][^>]*>([^<]*)<\/a>/gi)];
  return [/スマホ.*(?:特価|セール).*のりかえ/,/^のりかえ価格での端末販売/].map(re=>{
    const link=list.find(m=>re.test(plain(m[2])));
    return link && product('iijmio',link[1],feeds.iij[1]);
  });
}

export function mergeCandidates(current, previous=[]) {
  const merged=new Map();
  for(const row of current){
    const key=keyOf(row);
    const old=merged.get(key);
    if(!old) merged.set(key,{...row,key});
    else if(row.yen!==old.yen) merged.set(key,{...old,conflict:true,otherSource:row.source,otherYen:row.yen});
  }
  for(const row of previous){
    const key=keyOf(row);
    if(!merged.has(key)) merged.set(key,{...row,key,missingToday:true});
  }
  return [...merged.values()].sort((a,b)=>priority(a)-priority(b)||a.key.localeCompare(b.key));
}
function priority(r) {
  if(r.external) return 1;
  return r.yen??(r.discount?1000:Infinity);
}
function sameModel(a,b) {
  return a.carrier===b.carrier && modelKey(a.model)===modelKey(b.model);
}

export async function discoverDevices(sweep=sweepOfficialSources){
  const problems=[], sources=[], candidates=[];
  async function collect(entries){
    const targets=entries.map(([,carrier,url])=>({url,hosts:carrier?hosts[carrier]:['getnine.co.jp']}));
    const results=await sweep(targets,{includeText:true});
    return results.map(({text,...page},i)=>{
      const [feed,carrier,url]=entries[i];
      const source={...page,feed,carrier,count:0};
      sources.push(source);
      try{
        if(page.transport!=='ok') throw Error(page.error||'fetch_failed');
        if(feed==='iij') return notices(text);
        if(feed==='uqPrice'){
          const row=entries[i][3];
          const amounts=[...plain(clean(text)).matchAll(/最大割引後の機種代金\s*([\d,]+)\s*円/g)];
          const normal=money(text.match(/<em>([\d,]+)<\/em>/)?.[1]);
          const yen=money(amounts[0]?.[1]);
          if(!amounts.length || amounts.some(m=>money(m[1])!==yen) || !price(yen) || normal-row.discount!==yen ||
             /data-notation-storage=/.test(text)) throw Error('verify_capacity_and_payment');
          row.yen=yen;
          source.count=1;
          return;
        }
        const rows=feed==='reference'?referenceHints(text):parseFeed(feed,text,url);
        if(!rows.length) throw Error('no_candidates_check_layout');
        source.count=rows.length;
        return rows;
      }catch(e){
        problems.push({feed,url,reason:e instanceof SyntaxError?'invalid_json':e.message});
        return [];
      }
    });
  }
  const first=Object.entries(feeds).map(([id,[carrier,url]])=>[id,carrier,url]);
  const results=await collect([...first,['reference',null,reference]]);
  const leads=results.pop();
  const links=results.pop();
  if(!links?.[0]||!links[1]) problems.push({feed:'iij',url:feeds.iij[1],reason:'missing_notice'});
  sources.find(s=>s.feed==='iij').count=links.filter(Boolean).length;
  candidates.push(...results.flat());
  const uq=candidates.filter(c=>c.carrier==='uq' && candidates.filter(v=>v.detail===c.detail).length===1);
  const second=await collect([...links.filter(Boolean).map(url=>['iijSale','iijmio',url]),
    ...uq.map(row=>['uqPrice','uq',row.detail,row])]);
  candidates.push(...second.flat().filter(Boolean));
  for(const lead of leads){
    const match=candidates.find(row=>sameModel(row,lead) && (!lead.storage || !row.storage || row.storage===lead.storage));
    if(match) {
      match.reference=reference;
      if(match.yen!==1) match.conflict=true;
    } else candidates.push(lead);
  }
  return {sources,problems,candidates:mergeCandidates(candidates)};
}

export function reviewDiscovery(scan, catalog, decisions=[], now, previous=[]) {
  const pending=[],matched=[],excluded=[];
  const problems=scan?.problems?.slice()??[{reason:'missing_scan'}];
  const rows=mergeCandidates(scan?.candidates??[],previous);
  for(const c of rows) {
    const matches=catalog.filter(r=>sameModel(r,c) && (!c.storage || c.storage===capacity(r.storage)) &&
      !isDeviceOfferEnded(r,Date.parse(now)));
    const [row]=matches;
    if(!c.external && !c.conflict && !c.missingToday && matches.length===1 && row.status==='verified' &&
       (c.yen===row.mnpYen || (c.discount && row.normalYen-row.mnpYen===c.discount)) &&
       Date.parse(row.checkedAt)<=Date.parse(now) && Date.parse(now)-Date.parse(row.checkedAt)<86400000){
      matched.push({key:c.key,id:row.id});
      continue;
    }
    const d=decisions.find(v=>v.key===c.key);
    const age=Date.parse(now)-Date.parse(d?.checkedAt);
    if(d?.outcome==='excluded' && officialUrl(d.url,hosts[c.carrier]) && d.reason?.trim() &&
       age>=0 && age<86400000){
      excluded.push(d);
      continue;
    }
    pending.push({...c,reason:c.missingToday?'not_seen_today':c.external?'external_only':c.conflict?'conflicting_prices':
      !matches.length?'unlisted':matches.length>1?'ambiguous_capacity':'check_price_or_stock'});
  }
  if(!rows.length) problems.push({reason:'empty_discovery'});
  const bands={one:0,upTo100:0,upTo1000:0,upTo10000:0,higher:0,unknown:0};
  for(const {yen} of pending) {
    const band=!price(yen)?'unknown':yen===1?'one':yen<=100?'upTo100':yen<=1000?'upTo1000':yen<=10000?'upTo10000':'higher';
    bands[band]++;
  }
  return {problems,pending,matched,excluded,bands};
}

export function health(check, discovery, stats, scope){
  if(check.mnp?.error || check.iphone?.error) return 'failed';
  return scope==='full' && check.mnp===0 && check.iphone===0 &&
    !discovery.problems.length && !discovery.pending.length && stats.mnp && stats.iphone &&
    Object.values(stats).every(s=>s.failed===0 && s.held===0) ? 'complete':'partial';
}
