/* 二级页面共用逻辑 */
const IMG_BASE = 'assets/images/';

/* 景点详细数据（二级页详情弹层用） */
const DETAIL = {
  'zhongshan': { name:'兰州中山桥', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-bridge-night.jpg', tags:['黄河地标','夜景'], best:'全年', duration:'1 小时', fee:'免费开放', address:'兰州市城关区滨河中路白塔山下', desc:'横跨黄河的百年铁桥，1909 年建成，是兰州最深入人心的城市地标，夜色里灯火沿着河面铺开。', tips:'傍晚到夜间灯光最佳；桥北可顺路上白塔山公园。', more:['lanzhou-bridge-dusk.jpg'] },
  'baita': { name:'白塔山公园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.6, img:'lanzhou-baita.jpg', tags:['登高望远','城市全景'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市城关区白塔山路 1 号', desc:'白塔耸立山顶，登高可俯瞰黄河与兰州城，山下即中山桥，是俯瞰金城全景的首选。', tips:'从中山桥北端步行上山约 20 分钟；清晨人少适合拍照。', more:['baita-aerial.jpg','baita-river.jpg'] },
  'lanshan': { name:'兰山夜景', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.4, img:'lanshan-night.jpg', tags:['夜景观景','城市漫步'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市城关区兰山公园', desc:'夜幕降临，兰州城的灯火沿着山势一层层亮起，是俯瞰金城夜色最好的地方。', tips:'可乘缆车上山；山风较凉，夜里注意添衣。', more:['lanshan-cloud.jpg'] },
  'noodle': { name:'兰州牛肉面', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-noodle.jpg', tags:['地方美食','清晨味道'], best:'全年', duration:'40 分钟', fee:'约 ¥15–25 / 碗', address:'兰州市城关区各大牛肉面馆', desc:'一清二白三红四绿五黄，是兰州最日常的一碗面，也是这座城市清晨的仪式感。', tips:'多数面馆下午两点后歇业，想吃正宗的要趁早。', more:[] },
  'museum': { name:'甘肃省博物馆', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.8, img:'gansu-museum.jpg', tags:['铜奔马','历史文博'], best:'全年', duration:'2 小时', fee:'免费（需预约）', address:'兰州市七里河区西津西路 3 号', desc:'镇馆之宝铜奔马与大量彩陶、佛教艺术品，一眼看尽陇原大地的千年历史。', tips:'周一闭馆，需提前预约；建议预留 2 小时慢慢看。', more:['gansu-museum-wide.jpg'] },
  'mother': { name:'黄河母亲雕塑', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.5, img:'lanzhou-mother.jpg', tags:['城市雕塑','黄河岸边'], best:'全年', duration:'30 分钟', fee:'免费开放', address:'兰州市七里河区滨河路中段', desc:'以母亲与孩子象征母亲河，是黄河风情线上最具代表性的城市雕塑。', tips:'与中山桥同在滨河路，可步行串联游览。', more:[] },
  'street': { name:'兰州老街', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.3, img:'lanzhou-street.jpg', tags:['夜市美食','仿古街区'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'兰州市七里河区马滩', desc:'青砖灰瓦的街巷，夜里灯笼亮起格外热闹，是集美食与夜景于一体的仿古街区。', tips:'傍晚后人最多，小吃集中在主街两侧。', more:['lanzhou-street-night.jpg'] },
  'tower': { name:'黄河楼', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.2, img:'lanzhou-tower.jpg', tags:['仿古楼阁','黄河风光'], best:'全年', duration:'1 小时', fee:'登楼以现场为准', address:'兰州市七里河区黄河岸边', desc:'黄河岸边的仿古楼阁，登楼远眺水色天光，是黄河风情线上的新地标。', tips:'与黄河母亲雕塑、兰州老街顺路。', more:['lanzhou-tower-day.jpg'] },
  'danxia': { name:'张掖七彩丹霞', city:'张掖市', district:'临泽县', level:'5A', price:75, rating:4.8, img:'zhangye-danxia.jpg', tags:['彩色丘陵','摄影胜地'], best:'6–9 月', duration:'2–3 小时', fee:'门票 ¥75 + 观光车 ¥20', address:'张掖市临泽县倪家营镇南台村', desc:'层理交错的山体如同打翻的调色盘，是国内唯一的丹霞地貌与彩色丘陵复合区，日落时分最出片。', tips:'景区内有 4 个观景台，建议乘观光车串联；雨后晴天色彩最艳丽。', more:['danxia-peak.jpg','danxia-wide.jpg','danxia-stairs.jpg'] },
  'danxia-town': { name:'丹霞口文旅小镇', city:'张掖市', district:'临泽县', level:'免费', price:0, rating:4.2, img:'danxia-gate.jpg', tags:['民俗街区','夜市'], best:'5–10 月', duration:'1–2 小时', fee:'免费开放', address:'张掖市临泽县丹霞口', desc:'七彩丹霞景区旁的文旅小镇，汇集小吃、民俗表演与特色住宿，是游丹霞后的落脚处。', tips:'晚间有民俗演出，旺季建议提前订房。', more:[] },
  'danxia-ice': { name:'冰沟丹霞', city:'张掖市', district:'肃南县', level:'4A', price:60, rating:4.6, img:'danxia-bridge.jpg', tags:['丹霞地貌','宫殿式'], best:'5–9 月', duration:'2 小时', fee:'¥60', address:'张掖市肃南县康乐乡', desc:'以"宫殿式"丹霞著称，窗棂宫殿式地貌造型奇特，与七彩丹霞相距不远却风格迥异。', tips:'游客比七彩丹霞少，适合安静看地貌；可与七彩丹霞安排同一天。', more:['danxia-stairs.jpg'] },
  'mogao': { name:'莫高窟', city:'酒泉市', district:'敦煌市', level:'5A', price:238, rating:4.9, img:'mogao-cliff.jpg', tags:['世界遗产','丝路艺术'], best:'4–10 月', duration:'2–3 小时', fee:'旺季 ¥238 / 淡季 ¥140', address:'敦煌市东南 25 公里鸣沙山东麓', desc:'千年壁画与彩塑凝结的敦煌艺术宝库，现存洞窟 735 个，是丝路文化的巅峰之作。', tips:'实行预约参观，旺季请提前购票；窟内禁止拍照。', more:['mogao-mural.jpg'] },
  'yueya': { name:'鸣沙山月牙泉', city:'酒泉市', district:'敦煌市', level:'5A', price:110, rating:4.8, img:'yueya-night.jpg', tags:['沙漠奇观','日落机位'], best:'5–10 月', duration:'2–3 小时', fee:'¥110', address:'敦煌市南郊 5 公里', desc:'沙山环抱中的千年清泉，流沙与泉水共生不改，夜晚灯光亮起时尤为梦幻。', tips:'下午进园可同时看日落与夜景；备好防沙鞋套。', more:['mingsha-camels.jpg','mingsha-ride.jpg'] },
  'yadan': { name:'雅丹国家地质公园', city:'酒泉市', district:'敦煌市', level:'4A', price:120, rating:4.7, img:'hero-yadan.jpg', tags:['魔鬼城','雅丹地貌'], best:'5–10 月', duration:'2 小时', fee:'门票 ¥120 + 观光车 ¥70', address:'敦煌市西北约 180 公里', desc:'风蚀形成的土墩与沟槽连绵延伸，苍凉壮阔宛如异星，因大风呼啸又称"魔鬼城"。', tips:'距离市区较远，通常与玉门关安排在同一天。', more:['yadan-peacock.jpg'] }
};
const money = (n) => '¥' + Math.round(n).toLocaleString('zh-CN');
const $ = (id) => document.getElementById(id);

function openLayer(html) {
  $('layerBody').innerHTML = html;
  $('layer').hidden = false;
  $('layer').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLayer() {
  $('layer').hidden = true;
  $('layer').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
function openSpot(id) {
  const s = DETAIL[id];
  if (!s) return;
  const more = s.more.map(f => `<img src="${IMG_BASE}${f}" alt="${s.name} 实景" data-photo="${f}">`).join('');
  openLayer(`
    <div class="detail-head">
      <img src="${IMG_BASE}${s.img}" alt="${s.name}">
      <div class="intro">
        <span class="detail-kicker">${s.city} · ${s.district} · ${s.level === '免费' ? '免费开放' : s.level + ' 级景区'}</span>
        <h2>${s.name}</h2>
        <div class="detail-score">大众点评 <b>${s.rating}</b> ｜ ${s.price ? money(s.price) + '/人' : '免门票'}</div>
        <div class="detail-tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>
    <div class="detail-body">
      <p>${s.desc}</p>
      <div class="fact-grid">
        <div class="fact"><span>最佳季节</span><strong>${s.best}</strong></div>
        <div class="fact"><span>建议时长</span><strong>${s.duration}</strong></div>
        <div class="fact"><span>门票参考</span><strong>${s.fee}</strong></div>
        <div class="fact"><span>所在位置</span><strong>${s.district}</strong></div>
      </div>
      <p class="tips"><b>地址：</b>${s.address}</p>
      <p class="tips">${s.tips}</p>
      ${more ? `<div class="detail-gallery">${more}</div>` : ''}
      <div class="detail-actions"><button class="btn btn-outline btn-sm" type="button" data-close>返回</button></div>
    </div>`);
}
function openPhoto(file) {
  openLayer(`<div class="photo-panel">
    <img src="${IMG_BASE}${file}" alt="实景照片">
    <div class="photo-info">
      <span class="detail-kicker">实景照片</span>
      <h2>甘肃风光</h2>
      <p>点开细看这里的山水与人文。</p>
      <div class="photo-actions"><a href="${IMG_BASE}${file}" download>下载图片</a></div>
    </div>
  </div>`);
}

function initPage() {
  document.addEventListener('click', e => {
    const spot = e.target.closest('[data-detail]');
    if (spot) { openSpot(spot.dataset.detail); return; }
    const photo = e.target.closest('[data-photo]');
    if (photo) { openPhoto(photo.dataset.photo); return; }
    if (e.target.closest('[data-close]')) closeLayer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('layer').hidden) closeLayer();
  });
  const top = document.querySelector('.back-top');
  if (top) {
    top.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 500));
  }
}

/* ---------- 兰州页数据渲染 ---------- */
const LANZHOU = [
  { name:'城关区', note:'黄河风情线核心 · 4 处', spots:[
    { id:'zhongshan' }, { id:'baita' }, { id:'lanshan' }, { id:'noodle' } ] },
  { name:'七里河区', note:'文博与街区 · 4 处', spots:[
    { id:'museum' }, { id:'mother' }, { id:'street' }, { id:'tower' } ] }
];
const ZHANGYE = [
  { name:'临泽县', note:'七彩丹霞所在地 · 2 处', spots:[
    { id:'danxia' }, { id:'danxia-town' } ] },
  { name:'肃南县', note:'裕固族风情与冰沟丹霞 · 1 处', spots:[
    { id:'danxia-ice' } ] }
];
function renderDistricts(target, groups) {
  const el = document.getElementById(target);
  if (!el) return;
  el.innerHTML = groups.map(g => `
    <div class="district">
      <div class="district-head"><h3>${g.name}</h3><span>${g.note}</span></div>
      <div class="spot-list">${g.spots.map(item => {
        const s = DETAIL[item.id];
        return `<article class="spot-item" data-detail="${s ? item.id : ''}" tabindex="0" role="button">
          <img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">
          <div class="info">
            <h4>${s.name}</h4>
            <div class="meta">大众点评 ${s.rating} · ${s.price ? money(s.price) : '免费'}</div>
            <p>${s.desc}</p>
            <span class="more">查看详情 →</span>
          </div>
        </article>`;
      }).join('')}</div>
    </div>`).join('');
}
