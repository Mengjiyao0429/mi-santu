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

/* 每个景点都带更详细的信息，供二级详情展示 */
const SPOTS = [
  { id:'mogao', name:'莫高窟', city:'酒泉市', district:'敦煌市', level:'5A', price:238, rating:4.9, img:'mogao-cliff.jpg',
    tags:['世界遗产','丝路艺术'], best:'4–10 月', duration:'2–3 小时', fee:'旺季 ¥238 / 淡季 ¥140', address:'敦煌市东南 25 公里鸣沙山东麓',
    desc:'千年壁画与彩塑凝结的敦煌艺术宝库，现存洞窟 735 个，是丝路文化的巅峰之作。',
    tips:'实行预约参观，旺季请提前在官方渠道购票；窟内禁止拍照，请遵守讲解员安排。', more:['mogao-mural.jpg'] },
  { id:'yueya', name:'鸣沙山月牙泉', city:'酒泉市', district:'敦煌市', level:'5A', price:110, rating:4.8, img:'yueya-night.jpg',
    tags:['沙漠奇观','日落机位'], best:'5–10 月', duration:'2–3 小时', fee:'¥110（三日内可重复入园）', address:'敦煌市南郊 5 公里',
    desc:'沙山环抱中的千年清泉，流沙与泉水共生不改，夜晚灯光亮起时尤为梦幻。',
    tips:'下午进园可同时看日落与夜景；备好防沙鞋套，骑骆驼另按项目收费。', more:['mingsha-camels.jpg','mingsha-ride.jpg'] },
  { id:'danxia', name:'张掖七彩丹霞', city:'张掖市', district:'临泽县', level:'5A', price:75, rating:4.8, img:'zhangye-danxia.jpg',
    tags:['彩色丘陵','摄影胜地'], best:'6–9 月', duration:'2–3 小时', fee:'门票 ¥75 + 观光车 ¥20', address:'张掖市临泽县倪家营镇南台村',
    desc:'层理交错的山体如同打翻的调色盘，是国内唯一的丹霞地貌与彩色丘陵复合区，日落时分最出片。',
    tips:'景区内有 4 个观景台，建议乘观光车串联；雨后晴天色彩最艳丽。', more:['danxia-peak.jpg','danxia-wide.jpg','danxia-stairs.jpg'] },
  { id:'yadan', name:'雅丹国家地质公园', city:'酒泉市', district:'敦煌市', level:'4A', price:120, rating:4.7, img:'hero-yadan.jpg',
    tags:['魔鬼城','雅丹地貌'], best:'5–10 月', duration:'2 小时', fee:'门票 ¥120 + 观光车 ¥70', address:'敦煌市西北约 180 公里',
    desc:'风蚀形成的土墩与沟槽连绵延伸，苍凉壮阔宛如异星，因大风呼啸又称"魔鬼城"。',
    tips:'距离市区较远，通常与玉门关、阳关安排在同一天；日落前光线最立体。', more:['yadan-peacock.jpg'] },
  { id:'yumen', name:'玉门关', city:'酒泉市', district:'敦煌市', level:'4A', price:40, rating:4.5, img:'yumen-gate.jpg',
    tags:['边关遗址','丝路驿站'], best:'4–10 月', duration:'1 小时', fee:'¥40', address:'敦煌市西北约 90 公里戈壁',
    desc:'春风不度玉门关，残存的汉长城与烽燧静静诉说着丝路往昔。', tips:'与雅丹、阳关同 direction 游览，注意防晒补水。', more:[] },
  { id:'yangguan', name:'阳关遗址', city:'酒泉市', district:'敦煌市', level:'4A', price:50, rating:4.4, img:'yangguan.jpg',
    tags:['边关文化','历史遗迹'], best:'4–10 月', duration:'1 小时', fee:'¥50', address:'敦煌市西南约 70 公里阳关镇',
    desc:'西出阳关无故人，在这里感受古丝绸之路的离别与豪情。', tips:'可体验仿古出关仪式，景区内有烽燧遗址。', more:[] },
  { id:'gucheng', name:'敦煌古城', city:'酒泉市', district:'敦煌市', level:'4A', price:60, rating:4.3, img:'dunhuang-gucheng.jpg',
    tags:['仿古街区','影视取景'], best:'全年', duration:'1–2 小时', fee:'¥60', address:'敦煌市西南约 15 公里',
    desc:'重现唐宋时期敦煌街市风貌，是多部影视作品的取景地。', tips:'适合拍照，可与阳关顺路安排。', more:['gucheng-camel.jpg','dunhuang-lamb.jpg'] },
  { id:'zhongshan', name:'兰州中山桥', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-bridge-night.jpg',
    tags:['黄河地标','夜景'], best:'全年', duration:'1 小时', fee:'免费开放', address:'兰州市城关区滨河中路白塔山下',
    desc:'横跨黄河的百年铁桥，1909 年建成，是兰州最深入人心的城市地标，夜色里灯火沿着河面铺开。',
    tips:'傍晚到夜间灯光最佳；桥北可顺路上白塔山公园。', more:['lanzhou-bridge-dusk.jpg','lanzhou-bridge-dusk.jpg'] },
  { id:'baita', name:'白塔山公园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.6, img:'lanzhou-baita.jpg',
    tags:['登高望远','城市全景'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市城关区白塔山路 1 号',
    desc:'白塔耸立山顶，登高可俯瞰黄河与兰州城，山下即中山桥，是俯瞰金城全景的首选。',
    tips:'从中山桥北端步行上山约 20 分钟；清晨人少适合拍照。', more:['baita-aerial.jpg','baita-river.jpg'] },
  { id:'museum', name:'甘肃省博物馆', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.8, img:'gansu-museum.jpg',
    tags:['铜奔马','历史文博'], best:'全年', duration:'2 小时', fee:'免费（需预约）', address:'兰州市七里河区西津西路 3 号',
    desc:'镇馆之宝铜奔马与大量彩陶、佛教艺术品，一眼看尽陇原大地的千年历史。',
    tips:'周一闭馆，需提前预约；建议预留 2 小时慢慢看。', more:['gansu-museum-wide.jpg','gansu-museum-wide.jpg'] },
  { id:'mother', name:'黄河母亲雕塑', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.5, img:'lanzhou-mother.jpg',
    tags:['城市雕塑','黄河岸边'], best:'全年', duration:'30 分钟', fee:'免费开放', address:'兰州市七里河区滨河路中段',
    desc:'以母亲与孩子象征母亲河，是黄河风情线上最具代表性的城市雕塑。', tips:'与中山桥同在滨河路，可步行串联游览。', more:['lanzhou-mother.jpg'] },
  { id:'lanshan', name:'兰山夜景', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.4, img:'lanshan-night.jpg',
    tags:['夜景观景','城市漫步'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市城关区兰山公园',
    desc:'夜幕降临，兰州城的灯火沿着山势一层层亮起，是俯瞰金城夜色最好的地方。',
    tips:'可乘缆车上山；山风较凉，夜里注意添衣。', more:['lanshan-cloud.jpg'] },
  { id:'street', name:'兰州老街', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.3, img:'lanzhou-street.jpg',
    tags:['夜市美食','仿古街区'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'兰州市七里河区马滩',
    desc:'青砖灰瓦的街巷，夜里灯笼亮起格外热闹，是集美食与夜景于一体的仿古街区。', tips:'傍晚后人最多，小吃集中在主街两侧。', more:['lanzhou-street-night.jpg'] },
  { id:'noodle', name:'兰州牛肉面体验', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-noodle.jpg',
    tags:['地方美食','清晨味道'], best:'全年', duration:'40 分钟', fee:'约 ¥15–25 / 碗', address:'兰州市城关区各大牛肉面馆',
    desc:'一清二白三红四绿五黄，是兰州最日常的一碗面，也是这座城市清晨的仪式感。',
    tips:'多数面馆下午两点后歇业，想吃正宗的要趁早。', more:[] },
  { id:'tower', name:'黄河楼', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.2, img:'lanzhou-tower.jpg',
    tags:['仿古楼阁','黄河风光'], best:'全年', duration:'1 小时', fee:'登楼以现场为准', address:'兰州市七里河区黄河岸边',
    desc:'黄河岸边的仿古楼阁，登楼远眺水色天光，是黄河风情线上的新地标。', tips:'与黄河母亲雕塑、兰州老街顺路。', more:['lanzhou-tower-day.jpg'] },
  { id:'danxia-ice', name:'冰沟丹霞', city:'张掖市', district:'肃南县', level:'4A', price:60, rating:4.6, img:'danxia-bridge.jpg',
    tags:['丹霞地貌','宫殿式'], best:'5–9 月', duration:'2 小时', fee:'¥60', address:'张掖市肃南县康乐乡',
    desc:'以"宫殿式"丹霞著称，窗棂宫殿式地貌造型奇特，与七彩丹霞相距不远却风格迥异。',
    tips:'游客比七彩丹霞少，适合安静看地貌；可与七彩丹霞安排同一天。', more:['danxia-stairs.jpg'] },
  { id:'danxia-town', name:'丹霞口文旅小镇', city:'张掖市', district:'临泽县', level:'免费', price:0, rating:4.2, img:'danxia-gate.jpg',
    tags:['民俗街区','夜市'], best:'5–10 月', duration:'1–2 小时', fee:'免费开放', address:'张掖市临泽县丹霞口',
    desc:'七彩丹霞景区旁的文旅小镇，汇集小吃、民俗表演与特色住宿，是游丹霞后的落脚处。',
    tips:'晚间有民俗演出，旺季建议提前订房。', more:[] }
];

/* 兰州、张掖的二级介绍页数据 */
const CITY_PAGES = {
  '兰州市': {
    img: 'lanzhou-baita.jpg',
    lead: '甘肃省会，黄河唯一穿城而过的城市。白塔山与中山桥隔河相望，一碗牛肉面从清晨开始。',
    districts: [
      { name: '城关区', note: '黄河风情线核心', ids: ['zhongshan','baita','lanshan','noodle'] },
      { name: '七里河区', note: '文博与街区', ids: ['museum','mother','street','tower'] }
    ]
  },
  '张掖市': {
    img: 'zhangye-danxia.jpg',
    lead: '古称甘州，"不望祁连山顶雪，错把张掖当江南"。七彩丹霞与冰沟丹霞是这里最亮眼的名片。',
    districts: [
      { name: '临泽县', note: '七彩丹霞所在地', ids: ['danxia','danxia-town'] },
      { name: '肃南县', note: '裕固族风情与冰沟丹霞', ids: ['danxia-ice'] }
    ]
  }
};

const POPULAR_IDS = ['mogao','yueya','danxia','museum','zhongshan','yadan','baita','noodle','danxia-ice','mother'];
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
  { file:'lanzhou-bridge-night.jpg', title:'中山桥夜景', desc:'黄河上的百年铁桥，夜色里灯火沿河铺开。', spot:'zhongshan' },
  { file:'lanzhou-baita.jpg', title:'白塔山', desc:'白塔耸立山顶，登高可俯瞰黄河与兰州城。', spot:'baita' },
  { file:'lanzhou-mother.jpg', title:'黄河母亲', desc:'黄河岸边的雕塑，以母亲与孩子象征母亲河。', spot:'mother' },
  { file:'gansu-museum.jpg', title:'甘肃省博物馆', desc:'从铜奔马到彩陶，一眼看尽陇原的历史。', spot:'museum' },
  { file:'zhangye-danxia.jpg', title:'七彩丹霞', desc:'彩色丘陵层层叠叠，像大地铺开的调色盘。', spot:'danxia' },
  { file:'danxia-peak.jpg', title:'丹霞山峦', desc:'山脊起伏，色带随着光线不断变换。', spot:'danxia' },
  { file:'danxia-wide.jpg', title:'丹霞全景', desc:'登高远望，彩色山峦一直铺到天边。', spot:'danxia' },
  { file:'danxia-bridge.jpg', title:'冰沟丹霞', desc:'宫殿式丹霞与山中栈道，可近距离看地貌纹理。', spot:'danxia-ice' },
  { file:'danxia-stairs.jpg', title:'丹霞栈道', desc:'木栈道蜿蜒穿行于彩色丘陵之间。', spot:'danxia' },
  { file:'lanshan-night.jpg', title:'兰山夜景', desc:'华灯初上，兰州城的灯火沿着山势亮起。', spot:'lanshan' },
  { file:'lanzhou-noodle.jpg', title:'兰州牛肉面', desc:'一清二白三红四绿五黄，是兰州的清晨味道。', spot:'noodle' },
  { file:'lanzhou-street.jpg', title:'兰州老街', desc:'青砖灰瓦的街巷，夜里灯笼亮起格外热闹。', spot:'street' },
  { file:'lanzhou-tower.jpg', title:'黄河楼', desc:'黄河岸边的仿古楼阁，登楼远眺水色天光。', spot:'tower' },
  { file:'baita-aerial.jpg', title:'白塔山俯瞰', desc:'从空中看白塔山与黄河，城市格局一目了然。', spot:'baita' },
  { file:'gansu-museum-wide.jpg', title:'博物馆展厅', desc:'展厅里陈列着从彩陶到铜奔马的陇原文物。', spot:'museum' },
  { file:'lanzhou-bridge-dusk.jpg', title:'中山桥暮色', desc:'暮色中的铁桥与白塔山，是兰州最经典的构图。', spot:'zhongshan' },
  { file:'danxia-gate.jpg', title:'丹霞口小镇', desc:'丹霞景区旁的文旅小镇，民俗与烟火气兼具。', spot:'danxia-town' },
  { file:'dunhuang-lamb.jpg', title:'敦煌味道', desc:'敦煌羊肉与面食，是丝路旅途里扎实的一餐。', spot:'' },
  { file:'lanzhou-street-night.jpg', title:'老街夜色', desc:'夜里的兰州老街灯笼高挂，人来人往。', spot:'street' },
  { file:'lanshan-cloud.jpg', title:'兰山云海', desc:'云雾漫过兰山，城市若隐若现。', spot:'lanshan' },
  { file:'lanzhou-tower-day.jpg', title:'黄河楼白日', desc:'晴天里的仿古楼阁，飞檐与河水相映。', spot:'tower' },
  { file:'baita-river.jpg', title:'白塔与黄河', desc:'白塔山下的黄河水静静流过。', spot:'baita' }
];

/* 「走进甘肃」下拉里的热门推荐：自然、人文、美食兼顾 */
const RECOMMENDS = [
  { name:'张掖七彩丹霞', type:'自然奇观', href:'danxia.html', img:'zhangye-danxia.jpg' },
  { name:'敦煌莫高窟', type:'世界遗产', id:'mogao', img:'mogao-cliff.jpg' },
  { name:'鸣沙山月牙泉', type:'沙漠奇观', id:'yueya', img:'yueya-night.jpg' },
  { name:'兰州中山桥', type:'黄河地标', id:'zhongshan', img:'lanzhou-bridge-night.jpg' },
  { name:'雅丹魔鬼城', type:'地貌奇观', id:'yadan', img:'hero-yadan.jpg' },
  { name:'山丹皇家马场', type:'祁连草原', href:'zhangye.html', img:'shandan-horses.jpg' },
  { name:'张掖大佛寺', type:'西夏古刹', href:'zhangye.html', img:'dafo-temple.jpg' },
  { name:'兰州牛肉面', type:'金城味道', href:'lanzhou.html', img:'lanzhou-noodle.jpg' }
];

const TRANSPORT_PRESET = { self:260, train:180, flight:420 };
const CITY_PAGE_FILE = { '兰州市':'lanzhou.html', '张掖市':'zhangye.html' };
const state = { selected: new Set(), custom: [] };
const $ = (id) => document.getElementById(id);
const spotById = (id) => SPOTS.find(s => s.id === id);
const money = (n) => '¥' + Math.round(n).toLocaleString('zh-CN');

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove('show'), 2000);
}

/* ---------- 详情层 ---------- */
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
  const s = spotById(id);
  if (!s) return;
  const added = state.selected.has(id);
  const more = s.more.filter(f => {
    const src = IMG_BASE + f;
    return src; // 图片已在素材目录，直接使用
  }).map(f => `<img src="${IMG_BASE}${f}" alt="${s.name} 实景" data-photo="${f}">`).join('');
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
      <div class="detail-actions">
        <button class="btn btn-solid btn-sm" type="button" data-add-detail="${s.id}">${added ? '✓ 已在行程中（点击取消）' : '+ 加入行程'}</button>
        <button class="btn btn-outline btn-sm" type="button" data-close>返回</button>
      </div>
    </div>`);
}

function openCity(name) {
  const c = CITY_PAGES[name];
  if (!c) return;
  const blocks = c.districts.map(d => {
    const spots = d.ids.map(spotById).filter(Boolean);
    return `<div class="district">
      <div class="district-head"><h3>${d.name}</h3><span>${d.note} · ${spots.length} 处</span></div>
      <div class="city-spots">${spots.map(s => `
        <div class="city-spot" data-detail="${s.id}">
          <img src="${IMG_BASE}${s.img}" alt="${s.name}">
          <div class="info"><strong>${s.name}</strong><small>大众点评 ${s.rating} · ${s.price ? money(s.price) : '免费'}</small></div>
          <span class="go">›</span>
        </div>`).join('')}</div>
    </div>`;
  }).join('');
  const total = c.districts.reduce((n, d) => n + d.ids.length, 0);
  openLayer(`
    <div class="city-hero">
      <img src="${IMG_BASE}${c.img}" alt="${name}">
      <div class="title"><span>GANSU · CITY GUIDE</span><h2>${name}</h2></div>
    </div>
    <p class="city-intro">${c.lead}</p>
    <div class="city-body">
      <div class="city-summary"><span>收录 <b>${total}</b> 处景点</span><span>覆盖 <b>${c.districts.length}</b> 个区县</span><span>点景点查看详细介绍</span></div>
      ${blocks}
      <div class="detail-actions">
        <button class="btn btn-outline btn-sm" type="button" data-city-query="${name}">在景点查询中筛选 ${name} →</button>
        <button class="btn btn-outline btn-sm" type="button" data-close>返回</button>
      </div>
    </div>`);
}

function openPhoto(file, title, desc, spotId) {
  openLayer(`
    <div class="photo-panel">
      <img src="${IMG_BASE}${file}" alt="${title}">
      <div class="photo-info">
        <span class="detail-kicker">实景照片</span>
        <h2>${title}</h2>
        <p>${desc}</p>
        <div class="photo-actions">
          ${spotId ? `<button class="btn btn-outline btn-sm" type="button" data-detail="${spotId}">查看景点详情 →</button>` : ''}
          <a href="${IMG_BASE}${file}" download>下载图片</a>
        </div>
      </div>
    </div>`);
}

/* ---------- 顶部下拉 ---------- */
function buildDropdowns() {
  const ranked = POPULAR_IDS.map(spotById).filter(Boolean).sort((a, b) => b.rating - a.rating);
  $('dropPopular').innerHTML = `
    <div class="drop-head"><b>热门目的地</b><span>按大众点评评分排序</span></div>
    <div class="drop-list">${ranked.map((s, i) => `
      <button class="drop-row" type="button" data-detail="${s.id}">
        <span class="drop-rank">${i + 1}</span>
        <img src="${IMG_BASE}${s.img}" alt="">
        <span class="txt"><strong>${s.name}</strong><small>${s.city} · ${s.district}</small></span>
        <span class="drop-score">大众点评 <b>${s.rating}</b></span>
      </button>`).join('')}</div>
    <div class="drop-foot">共 ${ranked.length} 处 · 点击查看详情，评分来自大众点评</div>`;

  if ($('recommendList')) {
    $('recommendList').innerHTML = RECOMMENDS.map(r => {
      const attr = r.href ? `href="${r.href}"` : `href="#query" data-recommend="${r.id}"`;
      return `<a class="recommend-row" ${attr}>
        <img src="${IMG_BASE}${r.img}" alt="" loading="lazy">
        <span class="rec-name">${r.name}</span><small>${r.type}</small>
      </a>`;
    }).join('');
  }

  const cityNames = Object.keys(CITIES);
  $('dropCities').innerHTML = `
    <div class="drop-head"><b>甘肃市州</b><span>全部 ${cityNames.length} 个市州 · 点击查看景点</span></div>
    <div class="drop-grid">${cityNames.map(c => `
      <button class="drop-city${CITY_PAGES[c] ? ' hot' : ''}" type="button" data-city-query="${c}">${c}${CITY_PAGES[c] ? ' ★' : ''}</button>`).join('')}</div>
    <div class="drop-foot">带 ★ 的城市有专题介绍页，也可在下方卡片点开。</div>`;
}

/* ---------- 热门 ---------- */
function renderPopular() {
  const ranked = POPULAR_IDS.map(spotById).filter(Boolean).sort((a, b) => b.rating - a.rating);
  $('popularGrid').innerHTML = ranked.map((s, i) => {
    const added = state.selected.has(s.id);
    return `<article class="popular-card${added ? ' added' : ''}" data-detail="${s.id}" tabindex="0" role="button">
      <div class="thumb"><img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">
        <span class="popular-rank">${i + 1}</span><span class="popular-kind">景点</span></div>
      <div class="popular-body">
        <h3>${s.name}</h3>
        <div class="popular-place">${s.city} · ${s.district}</div>
        <div class="popular-foot">
          <span class="dp-score">大众点评 <b>${s.rating}</b></span>
          <button class="pick" type="button" data-add="${s.id}">${added ? '已加入' : '+ 加入行程'}</button>
        </div>
      </div>
    </article>`;
  }).join('') + Object.keys(CITY_PAGES).map((name, i) => `
    <a class="popular-card is-city" href="${CITY_PAGE_FILE[name]}" aria-label="进入${name}专题页">
      <div class="thumb"><img src="${IMG_BASE}${CITY_PAGES[name].img}" alt="${name}" loading="lazy">
        <span class="popular-rank">${ranked.length + i + 1}</span><span class="popular-kind">城市专页</span></div>
      <div class="popular-body">
        <h3>${name}</h3>
        <div class="popular-place">按区县看景点 · 点击进入</div>
        <div class="popular-foot"><span class="dp-score">${CITY_PAGES[name].districts.length} 个区县</span><span class="pick">进入专页 →</span></div>
      </div>
    </a>`).join('');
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
    ? `<button type="button" class="chip hint" data-city="${city}">${city} 全部</button>` + list.map(d => `<button type="button" class="chip" data-district="${d}">${d}</button>`).join('')
    : '<span style="font-size:11px;color:var(--ink-soft)">先选市州，这里会展开对应的区县</span>';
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
    return `<article class="spot-card" data-detail="${s.id}" tabindex="0" role="button">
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
function filterByCity(name) {
  closeLayer();
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('open'));
  $('keyword').value = '';
  $('citySelect').value = name;
  $('districtSelect').value = '';
  $('levelSelect').value = '';
  updateDistricts();
  document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c.dataset.city === name));
  renderSpots();
  $('query').scrollIntoView({ behavior: 'smooth' });
}

/* ---------- 行程与预算 ---------- */
function toggleSpot(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  renderPopular(); renderSpots(); renderItinerary(); calcBudget();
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
    <li><span>${c.name}</span><span>${money(c.amount)} <button type="button" data-custom-remove="${c.id}" aria-label="删除 ${c.name}">×</button></span></li>`).join('');
}
function calcBudget() {
  const days = Number($('days').value) || 1;
  const people = Number($('people').value) || 1;
  const cap = Number($('cap').value) || 0;
  $('perPerson').textContent = `按 ${days} 天 ${people} 人估算`;
  $('daysValue').textContent = days + ' 天';

  const hasPlan = state.selected.size > 0 || state.custom.length > 0;
  $('resultHint').hidden = hasPlan;
  $('budgetBars').hidden = !hasPlan;
  $('resultTotal').hidden = !hasPlan;
  $('copyBudget').hidden = !hasPlan;
  if (!hasPlan) {
    $('budgetStatus').hidden = true; $('perPersonResult').hidden = true; $('ticketDetail').hidden = true;
    $('ticketEstimate').textContent = money(0); return;
  }

  const chosen = SPOTS.filter(s => state.selected.has(s.id));
  const spotTickets = chosen.reduce((sum, s) => sum + s.price, 0) * people;
  const ticketRate = Number($('ticketRate').value) || 0;
  const extraTickets = ticketRate * people * days;
  const tickets = spotTickets + extraTickets;
  $('ticketEstimate').textContent = money(tickets);
  const transportRate = Number($('transportRate').value) || 0;
  const hotelRate = Number($('hotelRate').value) || 0;
  const foodRate = Number($('foodRate').value) || 0;
  const insuranceRate = Number($('insuranceRate').value) || 0;
  const shoppingRate = Number($('shoppingRate').value) || 0;
  const transport = transportRate * days;
  const hotel = hotelRate * Math.ceil(people / 2) * Math.max(0, days - 1);
  const food = foodRate * people * days;
  const insurance = insuranceRate * people;
  const shopping = shoppingRate;
  const customSum = state.custom.reduce((sum, item) => sum + item.amount, 0);
  const total = tickets + transport + hotel + food + insurance + shopping + customSum;
  const parts = [
    ['门票', tickets, 'c1'], ['交通', transport, 'c2'], ['住宿', hotel, 'c3'],
    ['餐饮', food, 'c4'], ['保险', insurance, 'c6'], ['购物', shopping, 'c7'],
    ...state.custom.map(item => [item.name, item.amount, 'c5'])
  ].filter(([, val]) => val > 0);
  $('itineraryTickets').textContent = money(tickets);
  $('totalCost').textContent = money(total);
  $('budgetBars').innerHTML = parts.map(([label, val, cls]) => `
    <div class="bar-row"><span>${label}</span><div class="bar-track"><div class="bar-fill ${cls}" style="width:${total ? Math.max(1, val / total * 100) : 0}%"></div></div><span>${money(val)}</span></div>`).join('');

  // 门票明细
  if (chosen.length) {
    $('ticketDetail').hidden = false;
    $('ticketDetail').innerHTML = `<div class="ticket-detail-head">门票明细 <span>${people} 人</span></div>` +
      chosen.map(s => `<div class="ticket-line"><span>${s.name}</span><span>${s.price ? money(s.price) + ' × ' + people : '免费'}</span></div>`).join('') +
      (extraTickets ? `<div class="ticket-line"><span>每日门票预算</span><span>${money(extraTickets)}</span></div>` : '');
  } else { $('ticketDetail').hidden = true; }

  // 人均与日均
  $('perPersonResult').hidden = false;
  $('perPersonCost').textContent = money(total / people);
  $('perDayCost').textContent = money(total / days);

  const status = $('budgetStatus');
  status.hidden = !cap;
  if (cap > 0) {
    status.textContent = total > cap ? `比上限多 ${money(total - cap)}，可以调低单价或减少天数。` : `在上限以内，还差 ${money(cap - total)} 用完预算。`;
    status.classList.toggle('warn', total > cap);
  }
}

/* ---------- 美景预览 ---------- */
function renderGallery() {
  $('galleryGrid').innerHTML = GALLERY.map((item, i) => `
    <figure class="gallery-item" data-gallery="${i}" tabindex="0" role="button">
      <img src="${IMG_BASE}${item.file}" alt="${item.title}" loading="lazy">
      <figcaption class="gallery-caption">
        <h3>${item.title}</h3><p>${item.desc}</p>
        <small>点击查看大图${item.spot ? '与所在景点' : ''}</small>
      </figcaption>
    </figure>`).join('');
}

/* ---------- 事件 ---------- */
function bindEvents() {
  // 导航下拉：悬停由 CSS 处理，点击用于触屏与键盘
  document.querySelectorAll('.nav-item > .nav-link').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.parentElement;
    document.querySelectorAll('.nav-item').forEach(n => { if (n !== item) n.classList.remove('open'); });
    item.classList.toggle('open');
  }));
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item')) document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('open'));
  });
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelector(btn.dataset.scroll).scrollIntoView({ behavior: 'smooth' });
  }));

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
    if (!chip || !chip.dataset.city) return;
    $('citySelect').value = chip.dataset.city;
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    updateDistricts(); renderSpots();
  });
  $('districtChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-district]');
    if (!chip) return;
    $('districtSelect').value = chip.dataset.district;
    renderSpots();
  });

  // 卡片点击：区分"加入行程"与"查看详情"
  document.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) { e.stopPropagation(); toggleSpot(addBtn.dataset.add); return; }
    const detail = e.target.closest('[data-detail]');
    if (detail) { openSpot(detail.dataset.detail); return; }
    const cityQuery = e.target.closest('[data-city-query]');
    if (cityQuery) { filterByCity(cityQuery.dataset.cityQuery); return; }
    const rec = e.target.closest('[data-recommend]');
    if (rec) {
      e.preventDefault();
      const s = spotById(rec.dataset.recommend);
      if (s) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('open'));
        $('keyword').value = s.name; $('citySelect').value = ''; $('districtSelect').value = ''; $('levelSelect').value = '';
        updateDistricts(); renderSpots(); $('query').scrollIntoView({ behavior:'smooth' });
      }
      return;
    }
    const addDetail = e.target.closest('[data-add-detail]');
    if (addDetail) { toggleSpot(addDetail.dataset.addDetail); openSpot(addDetail.dataset.addDetail); return; }
    const photo = e.target.closest('[data-photo]');
    if (photo) { openPhoto(photo.dataset.photo, '实景照片', '景点实拍照片。', ''); return; }
    if (e.target.closest('[data-close]')) { closeLayer(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest('[data-detail], [data-city-query]');
    if (el && !e.target.closest('button')) { e.preventDefault(); el.click(); }
  });
  $('itineraryList').addEventListener('click', e => {
    const btn = e.target.closest('[data-remove]');
    if (btn) toggleSpot(btn.dataset.remove);
  });
  $('goBudget').addEventListener('click', () => $('budget').scrollIntoView({ behavior: 'smooth' }));

  $('days').addEventListener('input', () => { $('daysValue').textContent = $('days').value + ' 天'; calcBudget(); });
  document.querySelectorAll('.stepper button').forEach(btn => btn.addEventListener('click', () => {
    $('people').value = Math.min(10, Math.max(1, Number($('people').value) + Number(btn.dataset.step)));
    calcBudget();
  }));
  document.querySelectorAll('#transportRate, #hotelRate, #foodRate, #ticketRate, #insuranceRate, #shoppingRate, #cap').forEach(el => el.addEventListener('input', calcBudget));
  $('transport').addEventListener('change', () => {
    $('transportRate').value = TRANSPORT_PRESET[$('transport').value];
    calcBudget();
  });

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
    copyText(`旅游到甘肃 · 丝路预算\n目的地：${names}\n天数：${$('days').value} 天｜人数：${$('people').value} 人\n交通 ${$('transportRate').value} 元/天｜住宿 ${$('hotelRate').value} 元/晚｜餐饮 ${$('foodRate').value} 元/人/天｜保险 ${$('insuranceRate').value} 元/人｜购物 ${$('shoppingRate').value} 元\n合计：${$('totalCost').textContent}｜人均：${$('perPersonCost').textContent}｜日均：${$('perDayCost').textContent}${extra ? '\n自定义项：' + extra : ''}`, '预算已复制');
  });

  $('galleryGrid').addEventListener('click', e => {
    const card = e.target.closest('[data-gallery]');
    if (card) {
      const item = GALLERY[Number(card.dataset.gallery)];
      openPhoto(item.file, item.title, item.desc, item.spot);
    }
  });
  $('galleryGrid').addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-gallery]');
    if (card) { e.preventDefault(); card.click(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('layer').hidden) closeLayer(); });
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
buildDropdowns();
renderSpots();
renderPopular();
renderItinerary();
renderCustom();
renderGallery();
bindEvents();
calcBudget();
