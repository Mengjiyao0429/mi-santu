/* 寻梦丝路 · 甘肃旅游导览 —— 原生 JS 交互 */
const IMG_BASE = 'assets/images/';
const RAW_BASE = 'https://raw.githubusercontent.com/Mengjiyao0429/mi-santu/main/assets/images/';

const CITIES = {
  '兰州市': ['城关区', '七里河区', '西固区', '安宁区', '红古区', '永登县', '皋兰县', '榆中县'],
  '嘉峪关市': ['雄关区', '长城区', '镜铁区'],
  '金昌市': ['金川区', '永昌县'],
  '白银市': ['白银区', '平川区', '靖远县', '会宁县', '景泰县'],
  '天水市': ['秦州区', '麦积区', '清水县', '秦安县', '甘谷县', '武山县', '张家川县'],
  '武威市': ['凉州区', '民勤县', '古浪县', '天祝县'],
  '张掖市': ['甘州区', '临泽县', '高台县', '山丹县', '民乐县', '肃南县'],
  '平凉市': ['崆峒区', '泾川县', '灵台县', '崇信县', '华亭市', '庄浪县', '静宁县'],
  '酒泉市': ['肃州区', '玉门市', '敦煌市', '金塔县', '瓜州县', '肃北县', '阿克塞县'],
  '庆阳市': ['西峰区', '庆城县', '环县', '华池县', '合水县', '正宁县', '宁县', '镇原县'],
  '定西市': ['安定区', '通渭县', '陇西县', '渭源县', '临洮县', '漳县', '岷县'],
  '陇南市': ['武都区', '成县', '文县', '宕昌县', '康县', '西和县', '礼县', '徽县', '两当县'],
  '临夏州': ['临夏市', '临夏县', '康乐县', '永靖县', '广河县', '和政县', '东乡县', '积石山县'],
  '甘南州': ['合作市', '临潭县', '卓尼县', '舟曲县', '迭部县', '玛曲县', '碌曲县', '夏河县']
};

const SPOTS = [
  { id:'mogao', name:'莫高窟', city:'酒泉市', district:'敦煌市', level:'5A', price:238, rating:4.9, img:'mogao-cliff.jpg', tags:['世界遗产','丝路艺术'], desc:'千年壁画与彩塑凝结的敦煌艺术宝库，丝路文化的巅峰之作。' },
  { id:'yueya', name:'鸣沙山月牙泉', city:'酒泉市', district:'敦煌市', level:'5A', price:110, rating:4.8, img:'yueya-night.jpg', tags:['沙漠奇观','日落机位'], desc:'沙山环抱中的千年清泉，夜晚灯光亮起时尤为梦幻。' },
  { id:'danxia', name:'张掖七彩丹霞', city:'张掖市', district:'临泽县', level:'5A', price:75, rating:4.8, img:'zhangye-danxia.jpg', tags:['彩色丘陵','摄影胜地'], desc:'层理交错的山体如同大自然打翻的调色盘，日落时分最出片。' },
  { id:'yadan', name:'雅丹国家地质公园', city:'酒泉市', district:'敦煌市', level:'4A', price:120, rating:4.7, img:'hero-yadan.jpg', tags:['魔鬼城','雅丹地貌'], desc:'风蚀形成的土墩与沟槽连绵延伸，苍凉壮阔宛如异星。' },
  { id:'yumen', name:'玉门关', city:'酒泉市', district:'敦煌市', level:'4A', price:40, rating:4.5, img:'yumen-gate.jpg', tags:['边关遗址','丝路驿站'], desc:'“春风不度玉门关”，残存的汉城墙静静诉说着丝路往事。' },
  { id:'yangguan', name:'阳关遗址', city:'酒泉市', district:'敦煌市', level:'4A', price:50, rating:4.4, img:'yangguan.jpg', tags:['边关文化','历史遗迹'], desc:'西出阳关无故人，在这里感受古丝绸之路的离别与豪情。' },
  { id:'gucheng', name:'敦煌古城', city:'酒泉市', district:'敦煌市', level:'4A', price:60, rating:4.3, img:'dunhuang-gucheng.jpg', tags:['仿古街区','影视取景'], desc:'重现唐宋时期敦煌街市风貌，是体验丝路市井的绝佳地点。' },
  { id:'zhongshan', name:'兰州中山桥', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-bridge-night.jpg', tags:['黄河地标','夜景'], desc:'横跨黄河的百年铁桥，夜晚灯光与白塔山夜景交相辉映。' },
  { id:'baita', name:'白塔山公园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.6, img:'lanzhou-baita.jpg', tags:['登高望远','城市全景'], desc:'登临白塔山俯瞰黄河穿城而过，是兰州市区的经典视角。' },
  { id:'museum', name:'甘肃省博物馆', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.8, img:'gansu-museum.jpg', tags:['铜奔马','历史文博'], desc:'镇馆之宝“马踏飞燕”所在地，系统了解丝路文明与陇原历史。' },
  { id:'mother', name:'黄河母亲雕塑', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.5, img:'lanzhou-mother.jpg', tags:['城市雕塑','亲子打卡'], desc:'以母子形象象征黄河孕育中华文明，是兰州的城市名片。' },
  { id:'lanshan', name:'兰山夜景', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.4, img:'lanshan-night.jpg', tags:['夜景观景','城市漫步'], desc:'华灯初上时登兰山，满城灯火与黄河倒影尽收眼底。' },
  { id:'street', name:'兰州老街', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.3, img:'lanzhou-street.jpg', tags:['夜市美食','仿古街区'], desc:'青砖灰瓦的复古街区，汇聚甘肃各地小吃与非遗展示。' },
  { id:'noodle', name:'兰州牛肉面体验', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-noodle.jpg', tags:['地方美食','一清二白'], desc:'一碗牛肉面读懂兰州：一清二白三红四绿五黄，滋味悠长。' },
  { id:'maijishan', name:'麦积山石窟', city:'天水市', district:'麦积区', level:'5A', price:110, rating:4.8, img:null, emoji:'🗿', tags:['世界遗产','悬崖栈道'], desc:'峭壁之上的佛教石窟群，泥塑艺术被誉为“东方微笑”。' },
  { id:'leitai', name:'雷台汉墓', city:'武威市', district:'凉州区', level:'4A', price:50, rating:4.4, img:null, emoji:'🏛️', tags:['铜奔马出土地','汉代遗存'], desc:'铜奔马的故乡，走进东汉墓室感受河西走廊的昔日繁华。' },
  { id:'kongtong', name:'崆峒山', city:'平凉市', district:'崆峒区', level:'5A', price:110, rating:4.6, img:null, emoji:'⛰️', tags:['道教名山','丹霞地貌'], desc:'中华道教第一山，山势险峻、林海苍茫，兼具人文与自然之美。' },
  { id:'suoyang', name:'锁阳城遗址', city:'酒泉市', district:'瓜州县', level:'4A', price:40, rating:4.2, img:null, emoji:'🏜️', tags:['古城遗址','世界遗产'], desc:'丝绸之路上保存最完整的古城遗址之一，苍茫而厚重。' }
];

const POPULAR_IDS = ['mogao','yueya','danxia','yadan','zhongshan','yumen','maijishan','museum'];

const GALLERY = [
  ['hero-yadan.jpg','雅丹地貌'], ['mingsha-camels.jpg','鸣沙山驼队'], ['yueya-night.jpg','月牙泉夜色'],
  ['mogao-cliff.jpg','莫高窟外景'], ['mogao-mural.jpg','莫高窟壁画'], ['dunhuang-gucheng.jpg','敦煌古城'],
  ['yumen-gate.jpg','玉门关'], ['yangguan.jpg','阳关遗址'], ['yadan-peacock.jpg','雅丹孔雀'],
  ['mingsha-ride.jpg','沙漠骑驼'], ['gucheng-camel.jpg','古城驼铃'], ['dunhuang-lamb.jpg','敦煌美食'],
  ['lanzhou-bridge-night.jpg','中山桥夜景'], ['lanzhou-baita.jpg','白塔山'], ['lanzhou-mother.jpg','黄河母亲'],
  ['gansu-museum.jpg','甘肃省博物馆'], ['zhangye-danxia.jpg','七彩丹霞'], ['danxia-peak.jpg','丹霞山峦'],
  ['lanshan-night.jpg','兰山夜景'], ['lanzhou-noodle.jpg','兰州牛肉面'], ['lanzhou-street.jpg','兰州老街'],
  ['lanzhou-tower.jpg','黄河楼']
];

const state = { selected: new Set(), style: 'comfort' };
const $ = (id) => document.getElementById(id);
const money = (n) => '¥' + Math.round(n).toLocaleString('zh-CN');

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyText(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
    toast(msg || '已复制到剪贴板');
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast(msg || '已复制到剪贴板');
  }
}

/* ---------- 景点查询 ---------- */
function initFilters() {
  const citySelect = $('citySelect');
  citySelect.innerHTML = '<option value="">全部市州</option>' + Object.keys(CITIES).map(c => `<option value="${c}">${c}</option>`).join('');
  $('cityChips').innerHTML = ['全部', ...Object.keys(CITIES)].map(c => `<button type="button" class="chip${c === '全部' ? ' active' : ''}" data-city="${c === '全部' ? '' : c}">${c}</button>`).join('');
  updateDistricts();
}

function updateDistricts() {
  const city = $('citySelect').value;
  const sel = $('districtSelect');
  const list = city ? CITIES[city] : [];
  sel.innerHTML = '<option value="">全部区级</option>' + list.map(d => `<option value="${d}">${d}</option>`).join('');
  sel.disabled = !city;
  $('districtChips').innerHTML = city
    ? list.map(d => `<button type="button" class="chip" data-district="${d}">${d}</button>`).join('')
    : '<span style="font-size:12px;color:var(--ink-soft)">请先选择市级地区，即可展开区级列表</span>';
}

function spotCard(s) {
  const added = state.selected.has(s.id);
  const thumb = s.img
    ? `<img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">`
    : `<span aria-hidden="true">${s.emoji || '📍'}</span>`;
  const dl = s.img
    ? `<a class="mini-btn" href="${IMG_BASE}${s.img}" download="${s.img}">下载图片</a>`
    : `<button class="mini-btn" type="button" disabled>暂无图片</button>`;
  return `<article class="spot-card">
    <div class="spot-thumb">${thumb}</div>
    <div class="spot-body">
      <div class="spot-title"><h3>${s.name}</h3><span>★ ${s.rating}</span></div>
      <div class="spot-meta">${s.city} · ${s.district} ｜ ${s.level === '免费' ? '免费开放' : s.level + ' 景区'} ｜ 门票 ${s.price ? money(s.price) : '免费'}</div>
      <p class="spot-desc">${s.desc}</p>
      <div class="tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="card-actions">
        <button class="mini-btn primary${added ? ' added' : ''}" type="button" data-add="${s.id}">${added ? '✓ 已加入行程' : '+ 加入行程'}</button>
        ${dl}
      </div>
    </div>
  </article>`;
}

function renderSpots() {
  const kw = $('keyword').value.trim().toLowerCase();
  const city = $('citySelect').value;
  const district = $('districtSelect').value;
  const level = $('levelSelect').value;
  const list = SPOTS.filter(s => {
    const text = [s.name, s.city, s.district, s.level, ...s.tags].join(' ').toLowerCase();
    return (!kw || text.includes(kw)) && (!city || s.city === city) && (!district || s.district === district) &&
      (!level || (level === '免费' ? s.price === 0 : s.level === level));
  });
  $('resultCount').textContent = `共 ${list.length} 个景点`;
  $('emptyState').hidden = list.length > 0;
  $('spotGrid').innerHTML = list.map(spotCard).join('');
}

/* ---------- 热门目的地 ---------- */
function renderPopular() {
  $('popularGrid').innerHTML = POPULAR_IDS.map((id, i) => {
    const s = SPOTS.find(x => x.id === id);
    const bg = s.img
      ? `background-image:url('${IMG_BASE}${s.img}')`
      : `background:linear-gradient(140deg,#b98b5e,#5d4130)`;
    const emoji = s.img ? '' : `<div style="position:absolute;inset:0;display:grid;place-items:center;font-size:84px;opacity:.75">${s.emoji || '📍'}</div>`;
    return `<article class="popular-card${state.selected.has(id) ? ' selected' : ''}" data-pick="${id}" tabindex="0" role="button" aria-pressed="${state.selected.has(id)}">
      <div class="pop-bg" style="${bg}"></div>${emoji}
      <span class="pop-rank">TOP ${String(i + 1).padStart(2, '0')}</span>
      <div class="popover-inner">
        <h3>${s.name}</h3>
        <p>${s.city} · ${s.district} ｜ ${s.price ? money(s.price) + '/人' : '免费'}</p>
        <span class="pick">${state.selected.has(id) ? '✓ 已加入行程' : '+ 加入行程'}</span>
      </div>
    </article>`;
  }).join('');
}

/* ---------- 行程与预算 ---------- */
function toggleSpot(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  renderSpots();
  renderPopular();
  renderItinerary();
  calcBudget();
}

function renderItinerary() {
  const list = SPOTS.filter(s => state.selected.has(s.id));
  $('itineraryCount').textContent = list.length + ' 项';
  $('selectedCount').textContent = list.length;
  $('itineraryList').innerHTML = list.length
    ? list.map(s => `<li>${s.name} <b>${s.price ? money(s.price) : '免费'}</b></li>`).join('')
    : '<li class="placeholder">尚未选择景点，去上面的清单点亮几个吧</li>';
}

function calcBudget() {
  const days = Number($('days').value);
  const people = Number($('people').value);
  const cap = Number($('cap').value) || 0;
  const tickets = SPOTS.filter(s => state.selected.has(s.id)).reduce((sum, s) => sum + s.price, 0) * people;
  const styleRates = { economy: { hotel: 140, food: 80 }, comfort: { hotel: 320, food: 150 }, premium: { hotel: 620, food: 260 } };
  const travelRates = { self: 260, train: 180, flight: 420 };
  const rate = styleRates[state.style];
  const transport = Math.round(travelRates[$('transport').value] * days * (1 + (people - 1) * 0.35));
  const hotel = rate.hotel * Math.ceil(people / 2) * Math.max(0, days - 1);
  const food = rate.food * people * days;
  const other = Math.round((transport + hotel + food + tickets) * 0.08);
  const total = transport + hotel + food + tickets + other;
  const parts = [
    ['门票', tickets, 'c1'], ['交通', transport, 'c2'], ['住宿', hotel, 'c3'],
    ['餐饮', food, 'c4'], ['其他', other, 'c5']
  ];
  $('totalCost').textContent = money(total);
  $('perPerson').textContent = `人均 ${money(total / people)} ｜ ${days} 天 ${people} 人`;
  $('budgetBars').innerHTML = parts.map(([label, val, cls]) => `
    <div class="bar-row"><span>${label}</span><div class="bar-track"><div class="bar-fill ${cls}" style="width:${total ? Math.max(2, val / total * 100) : 0}%"></div></div><span>${money(val)}</span></div>`).join('');
  const status = $('budgetStatus');
  if (!state.selected.size) {
    status.textContent = '选择目的地后自动计算门票与总花费';
    status.classList.remove('warn');
  } else if (cap > 0 && total > cap) {
    status.textContent = `超出设定预算 ${money(total - cap)}，可减少天数或降低出行档次`;
    status.classList.add('warn');
  } else if (cap > 0) {
    status.textContent = `预算可控，预计结余 ${money(cap - total)}`;
    status.classList.remove('warn');
  } else {
    status.textContent = `当前方案人均约 ${money(total / people)}，含 ${state.selected.size} 个景点`;
    status.classList.remove('warn');
  }
  $('copyBudget').disabled = !state.selected.size;
}

/* ---------- 图片素材库 ---------- */
function renderGallery() {
  $('galleryGrid').innerHTML = GALLERY.map(([file, title]) => `
    <figure class="gallery-item">
      <img src="${IMG_BASE}${file}" alt="${title}" loading="lazy">
      <figcaption class="gallery-cover">
        <span>${title}</span>
        <div class="gallery-actions">
          <a href="${IMG_BASE}${file}" download="${file}">下载</a>
          <button type="button" data-link="${RAW_BASE}${file}">复制链接</button>
        </div>
      </figcaption>
    </figure>`).join('');
}

/* ---------- 事件绑定 ---------- */
function bindEvents() {
  $('keyword').addEventListener('input', renderSpots);
  $('citySelect').addEventListener('change', () => { updateDistricts(); renderSpots(); });
  $('districtSelect').addEventListener('change', renderSpots);
  $('levelSelect').addEventListener('change', renderSpots);
  $('resetFilter').addEventListener('click', () => {
    $('keyword').value = '';
    $('citySelect').value = '';
    $('districtSelect').value = '';
    $('levelSelect').value = '';
    updateDistricts();
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c.dataset.city === ''));
    renderSpots();
  });
  $('cityChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-city]');
    if (!chip) return;
    $('citySelect').value = chip.dataset.city;
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    updateDistricts();
    renderSpots();
  });
  $('districtChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-district]');
    if (!chip) return;
    $('districtSelect').value = chip.dataset.district;
    document.querySelectorAll('#districtChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    renderSpots();
  });
  $('spotGrid').addEventListener('click', e => {
    const btn = e.target.closest('[data-add]');
    if (btn) toggleSpot(btn.dataset.add);
  });
  $('popularGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-pick]');
    if (card) toggleSpot(card.dataset.pick);
  });
  $('popularGrid').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-pick]');
    if (card) { e.preventDefault(); toggleSpot(card.dataset.pick); }
  });
  $('goBudget').addEventListener('click', () => $('budget').scrollIntoView({ behavior: 'smooth' }));
  $('days').addEventListener('input', () => { $('daysValue').textContent = $('days').value + ' 天'; calcBudget(); });
  document.querySelectorAll('.stepper button').forEach(btn => btn.addEventListener('click', () => {
    const v = Math.min(10, Math.max(1, Number($('people').value) + Number(btn.dataset.step)));
    $('people').value = v;
    calcBudget();
  }));
  $('styleOptions').addEventListener('click', e => {
    const btn = e.target.closest('[data-style]');
    if (!btn) return;
    state.style = btn.dataset.style;
    document.querySelectorAll('#styleOptions button').forEach(b => b.classList.toggle('active', b === btn));
    calcBudget();
  });
  $('transport').addEventListener('change', calcBudget);
  $('cap').addEventListener('input', calcBudget);
  $('copyBudget').addEventListener('click', () => {
    const names = SPOTS.filter(s => state.selected.has(s.id)).map(s => s.name).join('、');
    copyText(`寻梦丝路 · 甘肃大环线预算方案\n目的地：${names}\n天数：${$('days').value} 天｜人数：${$('people').value} 人\n预计总花费：${$('totalCost').textContent}（人均 ${$('perPerson').textContent.split('｜')[0]}）`, '预算方案已复制');
  });
  $('galleryGrid').addEventListener('click', e => {
    const btn = e.target.closest('[data-link]');
    if (btn) copyText(btn.dataset.link, '图片链接已复制');
  });
}

/* ---------- 初始化 ---------- */
initFilters();
renderSpots();
renderPopular();
renderItinerary();
renderGallery();
bindEvents();
calcBudget();
