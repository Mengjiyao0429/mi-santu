/* 寻梦丝路 · 甘肃旅游导览 */
const IMG_BASE = 'assets/images/';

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
  { id:'danxia', name:'张掖七彩丹霞', city:'张掖市', district:'临泽县', level:'5A', price:75, rating:4.8, img:'zhangye-danxia.jpg', tags:['彩色丘陵','摄影胜地'], desc:'层理交错的山体如同打翻的调色盘，日落时分最出片。' },
  { id:'yadan', name:'雅丹国家地质公园', city:'酒泉市', district:'敦煌市', level:'4A', price:120, rating:4.7, img:'hero-yadan.jpg', tags:['魔鬼城','雅丹地貌'], desc:'风蚀形成的土墩与沟槽连绵延伸，苍凉壮阔宛如异星。' },
  { id:'yumen', name:'玉门关', city:'酒泉市', district:'敦煌市', level:'4A', price:40, rating:4.5, img:'yumen-gate.jpg', tags:['边关遗址','丝路驿站'], desc:'春风不度玉门关，残存的汉城墙静静诉说丝路往事。' },
  { id:'yangguan', name:'阳关遗址', city:'酒泉市', district:'敦煌市', level:'4A', price:50, rating:4.4, img:'yangguan.jpg', tags:['边关文化','历史遗迹'], desc:'西出阳关无故人，在这里感受古丝绸之路的离别与豪情。' },
  { id:'gucheng', name:'敦煌古城', city:'酒泉市', district:'敦煌市', level:'4A', price:60, rating:4.3, img:'dunhuang-gucheng.jpg', tags:['仿古街区','影视取景'], desc:'重现唐宋时期敦煌街市风貌，是体验丝路市井的好去处。' },
  { id:'zhongshan', name:'兰州中山桥', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-bridge-night.jpg', tags:['黄河地标','夜景'], desc:'横跨黄河的百年铁桥，夜色里灯火沿着河面铺开。' },
  { id:'baita', name:'白塔山公园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.6, img:'lanzhou-baita.jpg', tags:['登高望远','城市全景'], desc:'白塔耸立山顶，登高可俯瞰黄河与兰州城。' },
  { id:'museum', name:'甘肃省博物馆', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.8, img:'gansu-museum.jpg', tags:['铜奔马','历史文博'], desc:'镇馆之宝铜奔马与大量彩陶，一眼看尽陇原历史。' },
  { id:'mother', name:'黄河母亲雕塑', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.5, img:'lanzhou-mother.jpg', tags:['城市雕塑','黄河岸边'], desc:'以母亲与孩子象征母亲河，是黄河岸边的经典地标。' },
  { id:'lanshan', name:'兰山夜景', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.4, img:'lanshan-night.jpg', tags:['夜景观景','城市漫步'], desc:'夜幕降临，兰州城的灯火沿着山势一层层亮起。' },
  { id:'street', name:'兰州老街', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.3, img:'lanzhou-street.jpg', tags:['夜市美食','仿古街区'], desc:'青砖灰瓦的街巷，夜里灯笼亮起格外热闹。' },
  { id:'noodle', name:'兰州牛肉面体验', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-noodle.jpg', tags:['地方美食','清晨味道'], desc:'一清二白三红四绿五黄，是兰州最日常的一碗面。' }
];

const POPULAR_IDS = ['mogao', 'yueya', 'danxia', 'yadan', 'zhongshan', 'museum', 'gucheng', 'yumen'];

const GALLERY = [
  { file:'hero-yadan.jpg', title:'雅丹地貌', desc:'风蚀出的土墩与沟槽，在日落时像一片金色迷宫。', spot:'yadan' },
  { file:'mingsha-camels.jpg', title:'鸣沙山驼队', desc:'驼队沿着沙脊缓慢前行，是敦煌最经典的画面之一。', spot:'yueya' },
  { file:'yueya-night.jpg', title:'月牙泉夜色', desc:'沙山环抱的清泉，在灯光下显出弯月般的轮廓。', spot:'yueya' },
  { file:'mogao-cliff.jpg', title:'莫高窟外景', desc:'崖壁上密布洞窟，千年壁画就藏在这一片岩壁之中。', spot:'mogao' },
  { file:'mogao-mural.jpg', title:'莫高窟壁画', desc:'壁画上的飞天与供养人，记录着丝路的审美与交流。', spot:'mogao' },
  { file:'dunhuang-gucheng.jpg', title:'敦煌古城', desc:'仿唐宋街市而建，走进去仿佛踏入一部丝路电影。', spot:'gucheng' },
  { file:'yumen-gate.jpg', title:'玉门关', desc:'残存的汉城墙立在戈壁上，是春风不度的边关。', spot:'yumen' },
  { file:'yangguan.jpg', title:'阳关遗址', desc:'西出阳关的离别之地，如今只剩烽燧与荒原。', spot:'yangguan' },
  { file:'yadan-peacock.jpg', title:'雅丹孔雀', desc:'风蚀土丘形似孔雀，是雅丹群里最出名的造型。', spot:'yadan' },
  { file:'mingsha-ride.jpg', title:'沙漠骑驼', desc:'骑骆驼穿越沙丘，感受鸣沙山的风与声响。', spot:'yueya' },
  { file:'gucheng-camel.jpg', title:'古城驼铃', desc:'驼队从城门缓缓走过，街市重现旧时模样。', spot:'gucheng' },
  { file:'dunhuang-lamb.jpg', title:'敦煌味道', desc:'敦煌羊肉与面食，是丝路旅途里扎实的一餐。', spot:'' },
  { file:'lanzhou-bridge-night.jpg', title:'中山桥夜景', desc:'黄河上的百年铁桥，夜色里灯火沿河铺开。', spot:'zhongshan' },
  { file:'lanzhou-baita.jpg', title:'白塔山', desc:'白塔耸立山顶，登高可俯瞰黄河与兰州城。', spot:'baita' },
  { file:'lanzhou-mother.jpg', title:'黄河母亲', desc:'黄河岸边的雕塑，以母亲与孩子象征母亲河。', spot:'mother' },
  { file:'gansu-museum.jpg', title:'甘肃省博物馆', desc:'从铜奔马到彩陶，一眼看尽陇原的历史。', spot:'museum' },
  { file:'zhangye-danxia.jpg', title:'七彩丹霞', desc:'彩色丘陵层层叠叠，像大地铺开的调色盘。', spot:'danxia' },
  { file:'danxia-peak.jpg', title:'丹霞山峦', desc:'山脊起伏，色带随着光线不断变换。', spot:'danxia' },
  { file:'lanshan-night.jpg', title:'兰山夜景', desc:'华灯初上，兰州城的灯火沿着山势亮起。', spot:'lanshan' },
  { file:'lanzhou-noodle.jpg', title:'兰州牛肉面', desc:'一清二白三红四绿五黄，是兰州的清晨味道。', spot:'noodle' },
  { file:'lanzhou-street.jpg', title:'兰州老街', desc:'青砖灰瓦的街巷，夜里灯笼亮起格外热闹。', spot:'street' },
  { file:'lanzhou-tower.jpg', title:'黄河楼', desc:'黄河岸边的仿古楼阁，登楼远眺水色天光。', spot:'' }
];

const state = { selected: new Set(), custom: [], style: 'comfort', currentSpot: '' };
const $ = (id) => document.getElementById(id);
const money = (n) => '¥' + Math.round(n).toLocaleString('zh-CN');

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2000);
}

/* ---------- 查询 ---------- */
function initFilters() {
  $('citySelect').innerHTML = '<option value="">全部市州</option>' + Object.keys(CITIES).map(c => `<option value="${c}">${c}</option>`).join('');
  $('cityChips').innerHTML = ['全部', ...Object.keys(CITIES)].map(c => `<button type="button" class="chip${c === '全部' ? ' active' : ''}" data-city="${c === '全部' ? '' : c}">${c}</button>`).join('');
  updateDistricts();
}

function updateDistricts() {
  const city = $('citySelect').value;
  const list = city ? CITIES[city] : [];
  $('districtSelect').innerHTML = '<option value="">全部区县</option>' + list.map(d => `<option value="${d}">${d}</option>`).join('');
  $('districtSelect').disabled = !city;
  $('districtChips').innerHTML = city
    ? list.map(d => `<button type="button" class="chip" data-district="${d}">${d}</button>`).join('')
    : '<span style="font-size:12px;color:var(--ink-soft)">先选市州，这里会展开对应的区县</span>';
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
  $('spotGrid').innerHTML = list.map(s => {
    const added = state.selected.has(s.id);
    return `<article class="spot-card" data-spot="${s.id}">
      <img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">
      <div class="spot-body">
        <div class="spot-title"><h3>${s.name}</h3><span class="dp-score">大众点评 <b>${s.rating}</b></span></div>
        <div class="spot-meta">${s.city} · ${s.district} ｜ ${s.level === '免费' ? '免费开放' : s.level + ' 景区'} ｜ ${s.price ? money(s.price) + '/人' : '免门票'}</div>
        <p class="spot-desc">${s.desc}</p>
        <div class="tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <button class="mini-btn${added ? ' added' : ''}" type="button" data-add="${s.id}">${added ? '✓ 已在行程中' : '+ 加入行程'}</button>
      </div>
    </article>`;
  }).join('');
}

function renderPopular() {
  $('popularGrid').innerHTML = POPULAR_IDS.map(id => {
    const s = SPOTS.find(x => x.id === id);
    const added = state.selected.has(id);
    return `<article class="popular-card${added ? ' selected' : ''}" data-pick="${id}" tabindex="0" role="button" aria-pressed="${added}">
      <img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">
      <div class="popular-body">
        <h3>${s.name}</h3>
        <div class="popular-place">${s.city} · ${s.district}</div>
        <div class="popular-foot">
          <span class="dp-score">大众点评 <b>${s.rating}</b></span>
          <span class="price">${s.price ? money(s.price) + '/人' : '免门票'}</span>
          <span class="pick">${added ? '已加入' : '加入行程'}</span>
        </div>
      </div>
    </article>`;
  }).join('');
}

function calcBudget() {
  const days = Number($('days').value);
  const people = Number($('people').value);
  const cap = Number($('cap').value) || 0;
  $('perPerson').textContent = `按 ${days} 天 ${people} 人估算`;
  $('daysValue').textContent = days + ' 天';

  const hasPlan = state.selected.size > 0 || state.custom.length > 0;
  $('resultHint').hidden = hasPlan;
  $('budgetBars').hidden = !hasPlan;
  $('resultTotal').hidden = !hasPlan;
  $('copyBudget').hidden = !hasPlan;

  if (!hasPlan) {
    $('budgetStatus').hidden = true;
    return;
  }

  const tickets = SPOTS.filter(s => state.selected.has(s.id)).reduce((sum, s) => sum + s.price, 0) * people;
  $('ticketEstimate').textContent = money(tickets);
  const styleRates = { economy: { hotel:140, food:80 }, comfort: { hotel:320, food:150 }, premium: { hotel:620, food:260 } };
  const travelRates = { self:260, train:180, flight:420 };
  const rate = styleRates[state.style];
  const transport = Math.round(travelRates[$('transport').value] * days * (1 + (people - 1) * 0.35));
  const hotel = rate.hotel * Math.ceil(people / 2) * Math.max(0, days - 1);
  const food = rate.food * people * days;
  const other = Math.round((tickets + transport + hotel + food) * 0.08);
  const customSum = state.custom.reduce((sum, item) => sum + item.amount, 0);
  const total = tickets + transport + hotel + food + other + customSum;
  const parts = [
    ['门票', tickets, 'c1'], ['交通', transport, 'c2'], ['住宿', hotel, 'c3'],
    ['餐饮', food, 'c4'], ['杂费', other, 'c5'],
    ...state.custom.map(item => [item.name, item.amount, 'c6'])
  ];

  $('itineraryTickets').textContent = money(tickets);
  $('totalCost').textContent = money(total);
  $('budgetBars').innerHTML = parts.map(([label, val, cls]) => `
    <div class="bar-row"><span>${label}</span><div class="bar-track"><div class="bar-fill ${cls}" style="width:${total ? Math.max(1, val / total * 100) : 0}%"></div></div><span>${money(val)}</span></div>`).join('');

  const status = $('budgetStatus');
  status.hidden = !cap;
  if (cap > 0) {
    status.textContent = total > cap ? `比上限多 ${money(total - cap)}，可以减少天数或调低档次。` : `在上限以内，还差 ${money(cap - total)} 用完预算。`;
    status.classList.toggle('warn', total > cap);
  }
}

/* ---------- 行程与自定义预算 ---------- */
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
  $('itineraryCount').textContent = list.length + ' 处';
  $('selectedCount').textContent = list.length;
  $('itineraryList').innerHTML = list.length
    ? list.map(s => `<li class="itinerary-item">
        <img src="${IMG_BASE}${s.img}" alt="">
        <span class="name">${s.name}</span>
        <span class="cost">${s.price ? money(s.price) + '/人' : '免费'}</span>
        <button type="button" data-remove="${s.id}" aria-label="移除 ${s.name}">×</button>
      </li>`).join('')
    : '<li class="itinerary-empty">还没有选景点，点上面的卡片就能加进来。</li>';
}

function renderCustom() {
  $('customList').innerHTML = state.custom.map(c => `
    <li><span>${c.name}</span><span>${money(c.amount)}</span><button type="button" data-custom-remove="${c.id}" aria-label="删除 ${c.name}">×</button></li>`).join('');
}

/* ---------- 美景预览 ---------- */
function renderGallery() {
  $('galleryGrid').innerHTML = GALLERY.map((item, i) => `
    <figure class="gallery-item" data-gallery="${i}" tabindex="0" role="button">
      <img src="${IMG_BASE}${item.file}" alt="${item.title}" loading="lazy">
      <figcaption class="gallery-caption">
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
        <small>点击查看大图 ${item.spot ? '与所在景点' : ''}</small>
      </figcaption>
    </figure>`).join('');
}

function openGallery(i) {
  const item = GALLERY[i];
  state.currentSpot = item.spot;
  $('modalImg').src = IMG_BASE + item.file;
  $('modalImg').alt = item.title;
  $('modalKicker').textContent = '实景照片';
  $('modalTitle').textContent = item.title;
  $('modalDesc').textContent = item.desc;
  $('modalDownload').href = IMG_BASE + item.file;
  $('modalDownload').setAttribute('download', item.file);
  $('modalLocate').hidden = !item.spot;
  $('detailModal').hidden = false;
  $('detailModal').setAttribute('aria-hidden', 'false');
}

function closeGallery() {
  $('detailModal').hidden = true;
  $('detailModal').setAttribute('aria-hidden', 'true');
}

function locateSpot() {
  const id = state.currentSpot;
  const spot = SPOTS.find(s => s.id === id);
  if (!spot) return;
  closeGallery();
  $('keyword').value = spot.name;
  $('citySelect').value = '';
  $('districtSelect').value = '';
  $('levelSelect').value = '';
  updateDistricts();
  document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c.dataset.city === ''));
  renderSpots();
  $('query').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => {
    const card = document.querySelector(`[data-spot="${id}"]`);
    if (card) { card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 2200); }
  }, 500);
}

/* ---------- 事件 ---------- */
function bindEvents() {
  $('keyword').addEventListener('input', renderSpots);
  $('citySelect').addEventListener('change', () => { updateDistricts(); renderSpots(); });
  $('districtSelect').addEventListener('change', renderSpots);
  $('levelSelect').addEventListener('change', renderSpots);
  $('resetFilter').addEventListener('click', () => {
    $('keyword').value = ''; $('citySelect').value = ''; $('districtSelect').value = ''; $('levelSelect').value = '';
    updateDistricts();
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c.dataset.city === ''));
    renderSpots();
  });
  $('cityChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-city]');
    if (!chip) return;
    $('citySelect').value = chip.dataset.city;
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    updateDistricts(); renderSpots();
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
  $('itineraryList').addEventListener('click', e => {
    const btn = e.target.closest('[data-remove]');
    if (btn) toggleSpot(btn.dataset.remove);
  });
  $('goBudget').addEventListener('click', () => $('budget').scrollIntoView({ behavior: 'smooth' }));
  document.querySelectorAll('[data-jump]').forEach(btn => btn.addEventListener('click', () => document.querySelector(btn.dataset.jump).scrollIntoView({ behavior: 'smooth' })));
  $('days').addEventListener('input', () => { $('daysValue').textContent = $('days').value + ' 天'; calcBudget(); });
  document.querySelectorAll('.stepper button').forEach(btn => btn.addEventListener('click', () => {
    $('people').value = Math.min(10, Math.max(1, Number($('people').value) + Number(btn.dataset.step)));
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

  $('addCustom').addEventListener('click', () => {
    const name = $('customName').value.trim();
    const amount = Number($('customAmount').value);
    if (!name) { toast('请先写项目名称'); return; }
    if (!amount || amount <= 0) { toast('请填写有效金额'); return; }
    state.custom.push({ id: 'c' + Date.now(), name, amount });
    $('customName').value = ''; $('customAmount').value = '';
    renderCustom(); calcBudget(); toast('已加入预算');
  });
  $('customList').addEventListener('click', e => {
    const btn = e.target.closest('[data-custom-remove]');
    if (!btn) return;
    state.custom = state.custom.filter(c => c.id !== btn.dataset.customRemove);
    renderCustom(); calcBudget();
  });
  $('copyBudget').addEventListener('click', () => {
    const names = SPOTS.filter(s => state.selected.has(s.id)).map(s => s.name).join('、') || '未选景点';
    const extra = state.custom.map(c => `${c.name} ${money(c.amount)}`).join('；');
    copyText(`寻梦丝路 · 甘肃大环线预算\n目的地：${names}\n天数：${$('days').value} 天｜人数：${$('people').value} 人\n合计：${$('totalCost').textContent}${extra ? '\n自定义项：' + extra : ''}`, '预算已复制');
  });

  $('galleryGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-gallery]');
    if (card) openGallery(Number(card.dataset.gallery));
  });
  $('galleryGrid').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-gallery]');
    if (card) { e.preventDefault(); openGallery(Number(card.dataset.gallery)); }
  });
  $('detailModal').addEventListener('click', e => { if (e.target.closest('[data-close]')) closeGallery(); });
  $('modalLocate').addEventListener('click', locateSpot);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('detailModal').hidden) closeGallery(); });
}

async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  toast(msg);
}

/* ---------- 初始化 ---------- */
initFilters();
renderSpots();
renderPopular();
renderItinerary();
renderCustom();
renderGallery();
bindEvents();
calcBudget();
