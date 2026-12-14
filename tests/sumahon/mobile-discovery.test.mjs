import test from 'node:test';
import assert from 'node:assert/strict';
import { parseFeed, reviewDiscovery, mergeCandidates, health, referenceHints } from '../../scripts/automation/mobile-discovery.mjs';

const time = '2026-12-14T00:00:00Z';
const offer = { carrier:'rakuten', model:'nubia S2R', storage:'64GB', id:'rakuten-s2r', status:'verified', mnpYen:1, checkedAt:time, endsAt:null };
const rakuten = '<span>nubia S2R</span> 製品価格 22,001円 他社から乗り換えで -22,000円 値引き後価格 1円 <span>moto g37j</span> 製品価格 <del>22,990円</del> 22,001円 他社から乗り換えで -22,000円 値引き後価格 1円';
const order = {model_name:'nubia S2',page_path:'/lineup/smartphone/nubia_s2/',sale_flg:1,display_flag:1,storages:[{storage:128,price:{product:21984,new:{plan_m:{total:10}},mnp:{plan_s:{total:3000,discount:18984},plan_m:{total:1,discount:21983,tokusapo_24:1}}}}]};
const ym = orders => parseFeed('ymAndroid',JSON.stringify({orders}));
test('12月14日：取得済みの同じ特典欄から掲載済みと未掲載を分離する',()=>{
  const rows = parseFeed('rakuten',rakuten);
  assert.deepEqual(rows.map(r=>[r.model,r.yen]),[['nubia S2R',1],['moto g37j',1]]);
  const study = reviewDiscovery({candidates:rows,problems:[]}, [offer], [],time);
  assert.equal(study.pending.length,1);
  assert.equal(study.pending[0].model,'moto g37j');
});
test('MNP一括だけを使う。別契約、月々1円、中古、0円は採用しない',()=>{
  assert.equal(ym([order])[0].yen,1);
  assert.equal(ym([{...order,used_flg:1}]).length,0);
  const copy=structuredClone(order);
  copy.storages[0].price.mnp.plan_m.total=0;
  assert.equal(ym([copy])[0].yen,3000);
  delete copy.storages[0].price.mnp;
  assert.equal(ym([copy]).length,0);
});
test('UQはMNPの一括割引を取り出す。割引額や別契約の価格を販売額にしない',()=>{
  const row='<tr><td><a href="/detail/oppo_a5_5g/">OPPO A5 5G</a></td><td>128 GB</td><td>一括払い</td><td>22,000円割引</td></tr>';
  const list=parseFeed('uq','<table data-a="new">'+row+'</table><table data-a="mnp">'+row+row.replace('一括払い','分割払い')+'</table>');
  assert.equal(list.length,1);
  assert.equal(list[0].yen,null);
  assert.equal(list[0].discount,22000);
});
test('IIJの24回払いを無視し、ahamoでは返却額を使わない',()=>{
  const [i]=parseFeed('iijSale','MNP転入 <tr><td>OPPO A5 5G</td><td>一括：2,990円<br>24回：126円</td></tr>');
  assert.equal(i.yen,2990);
  const [a]=parseFeed('ahamo',JSON.stringify({mobilephone:[{type:'Android',status:1,productName:'Galaxy A25 5G SC-53F',detailUrl:'/products/android/a25/',itemInfo:[{price:{amount:22000},finalPrice:{mnp:{price:{amount:9900},priceKaedoki:{amount:1}}}}]}]}));
  assert.equal(a.yen,9900);
});
test('同名他社、異容量、別型番、前日未処理、取得失敗を消さない',()=>{
  const y=ym([order])[0];
  const list=mergeCandidates([y,y], [{...y,carrier:'uq'}, {...y,storage:'256GB'}]);
  assert.equal(list.length,3);
  const r=reviewDiscovery({candidates:list,problems:['failed']},[offer],[],time);
  assert.equal(r.pending.length,3);
  assert.equal(health({mnp:2,iphone:0},r,{},'full'),'partial');
});
test('他サイトの記載だけでは価格確定や除外はできない',()=>{
  const [hint]=referenceHints('返却せずに一括1円 <table><tr><th>楽天モバイル</th><td>moto g37j</td></tr><tr><th>au</th><td>別機種</td></tr></table><table><tr><th>楽天モバイル</th><td>月1円</td></tr></table>');
  assert.equal(hint.yen,null);
  const bad={key:hint.key,reason:'在庫なし',url:'https://example.com/',checkedAt:time};
  assert.equal(reviewDiscovery({candidates:[hint],problems:[]},[],[bad],time).pending.length,1);
});

test('公式照合による除外だけを認め、消えた候補は確認まで残す',()=>{
  const [row]=ym([order]);
  const d={key:row.key,outcome:'excluded',url:row.detail,checkedAt:time,reason:'オンラインショップの全色の在庫表示を確認'};
  const scan={candidates:[],problems:[{feed:'ymAndroid'}]};
  const held=reviewDiscovery(scan,[],[],time,[row]);
  assert.equal(held.pending[0].reason,'not_seen_today');
  assert.equal(reviewDiscovery(scan,[],[d],time,[row]).pending.length,0);
  assert.equal(reviewDiscovery(scan,[],[{...d,url:'https://example.org/'}],time,[row]).pending.length,1);
  assert.equal(reviewDiscovery(scan,[],[d],'2026-12-16T00:00:00Z',[row]).pending.length,1);
});

test('価格の競合・容量違い・確認中の行では候補を解決しない',()=>{
  const [row]=ym([order]);
  const match={...offer,model:row.model,storage:'128GB',carrier:row.carrier};
  const scan={candidates:[row],problems:[]};
  assert.equal(reviewDiscovery(scan,[match],[],time).matched.length,1);
  for(const edit of [{storage:'64GB'},{carrier:'rakuten'},{model:'nubia S2R'},{mnpYen:100},{status:'checking'}])
    assert.equal(reviewDiscovery(scan,[{...match,...edit}],[],time).pending.length,1);
  assert.equal(reviewDiscovery({...scan,candidates:[row,{...row,yen:100}]},[match],[],time).pending.length,1);
});

test('調査範囲・取得・掲載判定の独立性を維持する',()=>{
  const good={mnp:0,iphone:0}, scan={problems:[],pending:[]};
  const stats={mnp:{failed:0,held:0},iphone:{failed:0,held:0}};
  assert.equal(health(good,scan,stats,'full'),'complete');
  assert.equal(health({...good,iphone:2},scan,stats,'full'),'partial');
  assert.equal(health(good,scan,stats,'partial'),'partial');
  assert.equal(health(good,{...scan,pending:[offer]},stats,'full'),'partial');
  assert.equal(health(good,scan,{...stats,mnp:{failed:0,held:1}},'full'),'partial');
  assert.equal(health({...good,mnp:{error:'offline'}},scan,stats,'full'),'failed');
});

test('他社の同型・表頭・返却表・対象外キャリアを区別する',()=>{
  const rows=referenceHints('返却不要の一括1円 <table><thead><tr><th>会社</th><th>機種</th></tr></thead><tbody><tr><th>楽天モバイル</th><td>Galaxy A25 5G<br>nubia S2R</td></tr><tr><th>ワイモバイル</th><td>Samsung Galaxy A25 5G</td></tr><tr><th>au</th><td>OPPO</td></tr></tbody></table><table><tr><th>楽天モバイル</th><td>返却</td></tr></table>');
  assert.deepEqual(rows.map(r=>r.key),['rakuten:galaxya255g:?','rakuten:nubias2r:?','ymobile:galaxya255g:?']);
});
