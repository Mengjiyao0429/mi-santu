/* 二级页面共用逻辑 */
const IMG_BASE = 'assets/images/';

/* 景点详细数据（二级页详情弹层用） */
const DETAIL = {
  'zhongshan': { name:'兰州中山桥', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-bridge-night.jpg', tags:['黄河地标','夜景'], best:'全年', duration:'1 小时', fee:'免费开放', address:'兰州市城关区滨河中路白塔山下', desc:'横跨黄河的百年铁桥，1909 年建成，是兰州最深入人心的城市地标，夜色里灯火沿着河面铺开。', tips:'傍晚到夜间灯光最佳；桥北可顺路上白塔山公园。', more:['lanzhou-bridge-dusk.jpg'] },
  'baita': { name:'白塔山公园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.6, img:'lanzhou-baita.jpg', tags:['登高望远','城市全景'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市城关区白塔山路 1 号', desc:'白塔耸立山顶，登高可俯瞰黄河与兰州城，山下即中山桥，是俯瞰金城全景的首选。', tips:'从中山桥北端步行上山约 20 分钟；清晨人少适合拍照。', more:['baita-aerial.jpg','baita-river.jpg'] },
  'lanshan': { name:'兰山夜景', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.4, img:'lanshan-night.jpg', tags:['夜景观景','城市漫步'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市城关区兰山公园', desc:'夜幕降临，兰州城的灯火沿着山势一层层亮起，是俯瞰金城夜色最好的地方。', tips:'可乘缆车上山；山风较凉，夜里注意添衣。', more:['lanshan-cloud.jpg'] },
  'noodle': { name:'兰州牛肉面', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.7, img:'lanzhou-noodle.jpg', tags:['地方美食','清晨味道'], best:'全年', duration:'40 分钟', fee:'约 ¥15–25 / 碗', address:'兰州市城关区各大牛肉面馆', desc:'一清二白三红四绿五黄，是兰州最日常的一碗面，也是这座城市清晨的仪式感。', tips:'多数面馆下午两点后歇业，想吃正宗的要趁早。', more:[] },
  'shuiche': { name:'水车博览园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.4, img:'shuiche-park.jpg', tags:['黄河水车','城市名片'], best:'4–10 月', duration:'1 小时', fee:'免费开放', address:'兰州市城关区南滨河东路 524 号', desc:'十二轮巨型水车沿黄河一字排开，吱呀转动，再现千百年前黄河岸边提水灌溉的景象。', tips:'与中山桥、黄河母亲同在风情线上，可串联步行游览。', more:[] },
  'wuquan': { name:'五泉山公园', city:'兰州市', district:'城关区', level:'免费', price:0, rating:4.5, img:'wuquanshan.jpg', tags:['山林古刹','城市绿肺'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'兰州市城关区五泉南路 3 号', desc:'因山中有甘露、掬月、摸子、惠、蒙五眼清泉得名，林木幽深，古刹依山而建。', tips:'山路不陡，适合清晨散步；山上可俯瞰市区。', more:[] },
  'xinglong': { name:'兴隆山', city:'兰州市', district:'榆中县', level:'4A', price:40, rating:4.5, img:'xinglongshan.jpg', tags:['陇右第一名山','森林氧吧'], best:'5–10 月', duration:'3 小时', fee:'门票以现场为准', address:'兰州市榆中县城西南 5 公里', desc:'双峰对峙、一水中流，古称栖云山，被誉为「陇右第一名山」，是离兰州最近的国家级自然保护区。', tips:'距市区约 60 公里，适合与榆中一日游安排在一起。', more:[] },
  'shichuan': { name:'什川梨园', city:'兰州市', district:'皋兰县', level:'免费', price:0, rating:4.3, img:'shichuan-pear.jpg', tags:['万亩梨园','古梨树群'], best:'4 月花期 / 10 月采摘', duration:'2 小时', fee:'免费开放', address:'兰州市皋兰县什川镇', desc:'黄河畔的万亩古梨园，百年梨树连片成林，春天梨花如雪，秋天硕果满枝。', tips:'四月中旬花期最美；秋季可体验采摘。', more:['shichuan-autumn.jpg'] },
  'museum': { name:'甘肃省博物馆', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.8, img:'gansu-museum.jpg', tags:['铜奔马','历史文博'], best:'全年', duration:'2 小时', fee:'免费（需预约）', address:'兰州市七里河区西津西路 3 号', desc:'镇馆之宝铜奔马与大量彩陶、佛教艺术品，一眼看尽陇原大地的千年历史。', tips:'周一闭馆，需提前预约；建议预留 2 小时慢慢看。', more:['gansu-museum-wide.jpg'] },
  'mother': { name:'黄河母亲雕塑', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.5, img:'lanzhou-mother.jpg', tags:['城市雕塑','黄河岸边'], best:'全年', duration:'30 分钟', fee:'免费开放', address:'兰州市七里河区滨河路中段', desc:'以母亲与孩子象征母亲河，是黄河风情线上最具代表性的城市雕塑。', tips:'与中山桥同在滨河路，可步行串联游览。', more:[] },
  'street': { name:'兰州老街', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.3, img:'lanzhou-street.jpg', tags:['夜市美食','仿古街区'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'兰州市七里河区马滩', desc:'青砖灰瓦的街巷，夜里灯笼亮起格外热闹，是集美食与夜景于一体的仿古街区。', tips:'傍晚后人最多，小吃集中在主街两侧。', more:['lanzhou-street-night.jpg'] },
  'tower': { name:'黄河楼', city:'兰州市', district:'七里河区', level:'免费', price:0, rating:4.2, img:'lanzhou-tower.jpg', tags:['仿古楼阁','黄河风光'], best:'全年', duration:'1 小时', fee:'登楼以现场为准', address:'兰州市七里河区黄河岸边', desc:'黄河岸边的仿古楼阁，登楼远眺水色天光，是黄河风情线上的新地标。', tips:'与黄河母亲雕塑、兰州老街顺路。', more:['lanzhou-tower-day.jpg'] },
  'danxia': { name:'张掖七彩丹霞', city:'张掖市', district:'临泽县', level:'5A', price:75, rating:4.8, img:'zhangye-danxia.jpg', tags:['彩色丘陵','摄影胜地','世界十大神奇地理奇观'], best:'6–9 月', duration:'3–4 小时', fee:'门票 ¥75 + 观光车 ¥20', address:'张掖市临泽县倪家营镇南台村', desc:'层理交错的山体如同打翻的调色盘，是国内唯一的丹霞地貌与彩色丘陵复合区，日落时分最出片。', tips:'景区内有 4 个观景台，建议乘观光车串联；雨后晴天色彩最艳丽。另可进入专题页深入了解。', more:['danxia-aerial-view.jpg','danxia-viewpoint.jpg','danxia-sunset-glow.jpg','danxia-visitors.jpg'] },
  'danxia-town': { name:'丹霞口文旅小镇', city:'张掖市', district:'临泽县', level:'免费', price:0, rating:4.2, img:'danxia-gate.jpg', tags:['民俗街区','夜市'], best:'5–10 月', duration:'1–2 小时', fee:'免费开放', address:'张掖市临泽县丹霞口', desc:'七彩丹霞景区旁的文旅小镇，汇集小吃、民俗表演与特色住宿，是游丹霞后的落脚处。', tips:'晚间有民俗演出，旺季建议提前订房。', more:[] },
  'danxia-ice': { name:'冰沟丹霞', city:'张掖市', district:'肃南县', level:'4A', price:60, rating:4.6, img:'danxia-bridge.jpg', tags:['丹霞地貌','宫殿式'], best:'5–9 月', duration:'2 小时', fee:'¥60', address:'张掖市肃南县康乐乡', desc:'以"宫殿式"丹霞著称，窗棂宫殿式地貌造型奇特，与七彩丹霞相距不远却风格迥异。', tips:'游客比七彩丹霞少，适合安静看地貌；可与七彩丹霞安排同一天。', more:['danxia-stairs.jpg'] },
  'dafo': { name:'张掖大佛寺', city:'张掖市', district:'甘州区', level:'4A', price:40, rating:4.6, img:'dafo-temple.jpg', tags:['西夏古刹','室内大佛'], best:'全年', duration:'1–2 小时', fee:'门票以现场为准', address:'张掖市甘州区民主西街大佛寺巷', desc:'始建于西夏，寺内安卧全国最大的室内泥塑卧佛，身长 34.5 米，被誉为「塞上名刹，佛国胜境」。', tips:'在张掖市区内，步行可达；寺内禁止拍照。', more:['dafo-pagoda.jpg','dafo-hall.jpg'] },
  'gulou': { name:'张掖鼓楼', city:'张掖市', district:'甘州区', level:'省级文保', price:0, rating:4.4, img:'zhangye-gulou.jpg', tags:['城市地标','明代古楼'], best:'全年', duration:'40 分钟', fee:'外观免费', address:'张掖市甘州区中心钟鼓楼广场', desc:'始建于明洪武年间，三重檐十字歇山顶立于城中央，是张掖古城的几何中心，也是这座城市最鲜明的标志。', tips:'夜间灯光亮起时最美；与市内大佛寺、木塔寺可步行串联。', more:['zhangye-gulou-side.jpg'] },
  'muta': { name:'木塔寺（万寿寺）', city:'张掖市', district:'甘州区', level:'省级文保', price:0, rating:4.2, img:'zhangye-muta.jpg', tags:['千年木塔','古刹'], best:'全年', duration:'1 小时', fee:'外观免费', address:'张掖市甘州区县府街', desc:'寺内木塔始建于北周，为八角七级楼阁式木构塔，与鼓楼、大佛寺同为甘州古城的重要遗存。', tips:'塔身木构精细，适合午后光线拍照；请爱护文物。', more:[] },
  'wetland': { name:'张掖国家湿地公园', city:'张掖市', district:'甘州区', level:'4A', price:0, rating:4.3, img:'zhangye-wetland.jpg', tags:['戈壁水乡','观鸟湿地'], best:'5–9 月', duration:'2 小时', fee:'免费开放', address:'张掖市甘州区北部', desc:'戈壁深处的一片水乡，芦苇荡与湖泊交织，是祁连山雪水滋养的城市湿地，也被称作「塞上江南」。', tips:'清晨与傍晚适合观鸟和散步；夏季注意防蚊。', more:['zhangye-wetland-water.jpg'] },
  'pingshan': { name:'平山湖大峡谷', city:'张掖市', district:'甘州区', level:'4A', price:100, rating:4.6, img:'pingshan-sunset.jpg', tags:['峡谷地貌','探险徒步'], best:'5–10 月', duration:'3–4 小时', fee:'门票以现场为准', address:'张掖市甘州区平山湖乡', desc:'红色砂岩经亿万年风蚀水切，形成纵横交错的峡谷与陡崖，被称作「比科罗拉多更震撼」的地质奇观。', tips:'景区较大需乘观光车；穿防滑鞋，注意防晒补水。', more:['pingshan-canyon.jpg'] },
  'mati': { name:'马蹄寺石窟', city:'张掖市', district:'肃南县', level:'4A', price:55, rating:4.5, img:'mati-temple.jpg', tags:['石窟寺','祁连山下'], best:'5–9 月', duration:'3 小时', fee:'门票以现场为准', address:'张掖市肃南县马蹄藏族乡', desc:'依祁连山而凿的石窟群，洞窟、寺院与峭壁融为一体，三十三天石窟沿崖壁层层而上，蔚为壮观。', tips:'海拔较高，早晚偏凉；石窟台阶较陡，注意安全。', more:['mati-valley.jpg'] },
  'qilian': { name:'祁连山雪景', city:'张掖市', district:'肃南县', level:'自然风光', price:0, rating:4.7, img:'qilian-snow.jpg', tags:['雪山牧场','风光摄影'], best:'11 月–次年 3 月', duration:'半天', fee:'沿途观景免费', address:'张掖市肃南县祁连山沿线', desc:'雪后祁连群峰披银，牧场与山峦间牧群点点，是张掖最苍茫壮阔的北国风光。', tips:'冬季路面结冰，自驾需备防滑链；注意保暖。', more:[] },
  'shandan': { name:'山丹皇家马场', city:'张掖市', district:'山丹县', level:'4A', price:50, rating:4.6, img:'shandan-horses.jpg', tags:['千年马场','祁连草原'], best:'6–9 月', duration:'半天', fee:'门票以现场为准', address:'张掖市山丹县大马营草原', desc:'世界最古老、亚洲最大的皇家马场，祁连山下的草原上骏马成群，被称作「丝路绿宝石」。', tips:'草原昼夜温差大，带外套；适合摄影与骑马体验。', more:['shandan-grassland.jpg'] },
  'biandou': { name:'扁都口', city:'张掖市', district:'民乐县', level:'4A', price:0, rating:4.3, img:'biandoukou.jpg', tags:['油菜花海','峡谷通道'], best:'7 月花期', duration:'2 小时', fee:'免费开放', address:'张掖市民乐县扁都口', desc:'祁连山中的峡谷通道，自古为丝路要道。七月万亩油菜花铺满山谷，与远山白云相映成画。', tips:'七月中旬花海最盛；山区天气多变，带件外套。', more:['biandoukou-fields.jpg'] },
  'dahu': { name:'大湖湾', city:'张掖市', district:'高台县', level:'4A', price:0, rating:4.2, img:'dahu-wan-gobi.jpg', tags:['戈壁湿地','观鸟胜地'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'张掖市高台县大湖湾', desc:'戈壁深处的湿地湖泊，芦苇摇曳、水鸟栖息，被称作「祁连之肾」，是河西走廊上难得的水乡。', tips:'适合观鸟与日落摄影；注意防风防晒。', more:['dahu-wan-reeds.jpg'] },
  'xijun': { name:'中国工农红军西路军纪念馆', city:'张掖市', district:'高台县', level:'4A', price:0, rating:4.5, img:'xijun-memorial.jpg', tags:['红色记忆','纪念馆'], best:'全年', duration:'1 小时', fee:'免费开放（需预约）', address:'张掖市高台县城关镇', desc:'坐落于高台烈士陵园内，纪念西路军在河西走廊浴血奋战的历程，是重要的红色教育基地。', tips:'馆内庄重肃静，请注意言行；周一可能闭馆。', more:[] },
  'mogao': { name:'莫高窟', city:'酒泉市', district:'敦煌市', level:'5A', price:238, rating:4.9, img:'mogao-cliff.jpg', tags:['世界遗产','丝路艺术'], best:'4–10 月', duration:'2–3 小时', fee:'旺季 ¥238 / 淡季 ¥140', address:'敦煌市东南 25 公里鸣沙山东麓', desc:'千年壁画与彩塑凝结的敦煌艺术宝库，现存洞窟 735 个，是丝路文化的巅峰之作。', tips:'实行预约参观，旺季请提前购票；窟内禁止拍照。', more:['mogao-mural.jpg'] },
  'yueya': { name:'鸣沙山月牙泉', city:'酒泉市', district:'敦煌市', level:'5A', price:110, rating:4.8, img:'yueya-night.jpg', tags:['沙漠奇观','日落机位'], best:'5–10 月', duration:'2–3 小时', fee:'¥110', address:'敦煌市南郊 5 公里', desc:'沙山环抱中的千年清泉，流沙与泉水共生不改，夜晚灯光亮起时尤为梦幻。', tips:'下午进园可同时看日落与夜景；备好防沙鞋套。', more:['mingsha-camels.jpg','mingsha-ride.jpg'] },
  'yadan': { name:'雅丹国家地质公园', city:'酒泉市', district:'敦煌市', level:'4A', price:120, rating:4.7, img:'hero-yadan.jpg', tags:['魔鬼城','雅丹地貌'], best:'5–10 月', duration:'2 小时', fee:'门票 ¥120 + 观光车 ¥70', address:'敦煌市西北约 180 公里', desc:'风蚀形成的土墩与沟槽连绵延伸，苍凉壮阔宛如异星，因大风呼啸又称"魔鬼城"。', tips:'距离市区较远，通常与玉门关安排在同一天。', more:['yadan-peacock.jpg'] }
};
const money = (n) => '¥' + Math.round(n).toLocaleString('zh-CN');
const $ = (id) => document.getElementById(id);

function initSubReveal() {
  if (!('IntersectionObserver' in window)) return;
  const els = document.querySelectorAll('.sub-section, .sub-footer');
  if (!els.length) return;
  els.forEach(el => el.classList.add('reveal'));
  // 高度远超一屏的区块不等滚动显现，直接显示，避免永远停在透明态
  els.forEach(el => { if (el.offsetHeight > window.innerHeight * 1.2) el.classList.add('in'); });
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => { if (!el.classList.contains('in')) io.observe(el); });
  // 兜底：加载后已在视口内但未触发回调的区块直接显示
  setTimeout(() => {
    els.forEach(el => {
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
    });
  }, 900);
  // 再兜底：无论观察器是否生效，2.6 秒后全部显示，避免任何情况下内容空白
  setTimeout(() => els.forEach(el => el.classList.add('in')), 2600);
}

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
  const moreFiles = [...new Set(s.more)];
  const more = moreFiles.map(f => `<img src="${IMG_BASE}${f}" alt="${s.name} 实景" data-photo="${f}">`).join('');
  openLayer(`
    <div class="detail-head">
      <div class="detail-head-img" data-photo="${s.img}" role="button" tabindex="0" aria-label="查看${s.name}完整大图"><img src="${IMG_BASE}${s.img}" alt="${s.name}"><span class="zoom-hint">点击看完整大图 ⤢</span></div>
      <div class="intro">
        <span class="detail-kicker">${s.city} · ${s.district} · ${s.level === '免费' ? '免费开放' : s.level + ' 级景区'}</span>
        <h2>${s.name}</h2>
        <div class="detail-score">参考评分 <b>${s.rating}</b> ｜ ${s.price ? money(s.price) + '/人' : '免门票'}</div>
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
      ${more ? `<div class="detail-gallery count-${moreFiles.length}">${more}</div>` : ''}
      <div class="detail-actions"><a class="btn btn-outline btn-sm" href="https://uri.amap.com/search?keyword=${encodeURIComponent(s.city + ' ' + s.address)}" target="_blank" rel="noopener">地图看位置 ↗</a><button class="btn btn-outline btn-sm" type="button" data-close>返回</button></div>
    </div>`);
}
function openPhoto(file) {
  openLayer(`<div class="photo-panel">
    <div class="photo-stage" data-photo-zoom><img src="${IMG_BASE}${file}" alt="实景照片"></div>
    <div class="photo-info">
      <span class="detail-kicker">实景照片 · 点击图片放大</span>
      <h2>甘肃风光</h2>
      <p>完整呈现，不裁切。点图片可放大细看。</p>
      <div class="photo-actions"><a href="${IMG_BASE}${file}" download>下载原图</a></div>
    </div>
  </div>`);
}

function initPage() {
  initSubReveal();
  renderProvinceCities();
  document.addEventListener('click', e => {
    const spot = e.target.closest('[data-detail]');
    if (spot) { openSpot(spot.dataset.detail); return; }
    const cityCard = e.target.closest('[data-open-city]');
    if (cityCard) { openCityPage(cityCard.dataset.openCity); return; }
    const zoom = e.target.closest('[data-photo-zoom]');
    if (zoom) { const panel = zoom.closest('.photo-panel'); if (panel) panel.classList.toggle('zoomed'); return; }
    const photo = e.target.closest('[data-photo]');
    if (photo) { openPhoto(photo.dataset.photo); return; }
    if (e.target.closest('[data-close]')) closeLayer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('layer').hidden) closeLayer();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.city-card[data-open-city]')) {
      e.preventDefault(); e.target.closest('.city-card[data-open-city]').click();
    }
  });
  $('layer').addEventListener('wheel', e => {
    const layer = e.currentTarget;
    const max = layer.scrollHeight - layer.clientHeight;
    if (max <= 0) return;
    if ((e.deltaY > 0 && layer.scrollTop < max) || (e.deltaY < 0 && layer.scrollTop > 0)) {
      e.preventDefault();
      layer.scrollTop += e.deltaY;
    }
  }, { passive: false });
  const top = document.querySelector('.back-top');
  if (top) {
    top.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 500));
  }
  // 手机端菜单：点空白处收起
  document.addEventListener('click', e => {
    document.querySelectorAll('.sub-menu[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
  });
}

/* ---------- 兰州页数据渲染 ---------- */
const LANZHOU = [
  { name:'城关区', note:'黄河风情线核心 · 5 处', spots:[
    { id:'zhongshan' }, { id:'baita' }, { id:'shuiche' }, { id:'wuquan' }, { id:'lanshan' } ] },
  { name:'七里河区', note:'文博与街区 · 4 处', spots:[
    { id:'museum' }, { id:'mother' }, { id:'street' }, { id:'tower' } ] },
  { name:'榆中县 · 皋兰县', note:'近郊山水 · 2 处', spots:[
    { id:'xinglong' }, { id:'shichuan' } ] }
];
const ZHANGYE = [
  { name:'甘州区', note:'张掖市区 · 5 处', spots:[
    { id:'dafo' }, { id:'gulou' }, { id:'muta' }, { id:'wetland' }, { id:'pingshan' } ] },
  { name:'临泽县', note:'七彩丹霞所在地 · 2 处', spots:[
    { id:'danxia' }, { id:'danxia-town' } ] },
  { name:'肃南裕固族自治县', note:'石窟、丹霞与雪山 · 3 处', spots:[
    { id:'mati' }, { id:'danxia-ice' }, { id:'qilian' } ] },
  { name:'山丹县', note:'祁连山下大草原 · 1 处', spots:[
    { id:'shandan' } ] },
  { name:'民乐县', note:'扁都口花海 · 1 处', spots:[
    { id:'biandou' } ] },
  { name:'高台县', note:'湿地与红色记忆 · 2 处', spots:[
    { id:'dahu' }, { id:'xijun' } ] }
];

/* 兰州美食文字介绍（不放牛肉面照片） */
const LANZHOU_FOOD = [
  { name:'牛肉面', en:'BEEF NOODLE', text:'一清二白三红四绿五黄，清晨一碗是金城的日常仪式。面型可按喜好选毛细、二细、韭叶、薄宽。' },
  { name:'宽粉', en:'BROAD NOODLE', text:'宽厚爽滑的粉条，配牛肉汤或麻辣烫，是本地人偏爱的一口，嚼劲十足。' },
  { name:'酿皮子', en:'LIANGPI', text:'面皮筋道，浇上蒜泥、辣椒与香醋，酸辣开胃，四季皆宜的街头小吃。' },
  { name:'灰豆子', en:'HUI DOUZI', text:'麻色豌豆慢熬成沙，加红枣与糖，绵软清甜，是兰州人记忆里的老味道。' },
  { name:'甜醅子', en:'TIAN PEIZI', text:'青稞发酵而成，酒香清甜、颗粒弹牙，夏天冰镇后尤其解暑。' },
  { name:'手抓羊肉', en:'LAMB', text:'祁连山下的羊肉，清煮后蘸椒盐，肉质鲜嫩不膻，是陇原待客的硬菜。' }
];
function renderFoods(target) {
  const el = document.getElementById(target);
  if (!el) return;
  el.innerHTML = LANZHOU_FOOD.map(f => `
    <article class="food-card">
      <span class="food-en">${f.en}</span>
      <h4>${f.name}</h4>
      <p>${f.text}</p>
    </article>`).join('');
}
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
            <div class="meta">参考评分 ${s.rating} · ${s.price ? money(s.price) : '免费'}</div>
            <p>${s.desc}</p>
            <span class="more">查看详情 →</span>
          </div>
        </article>`;
      }).join('')}</div>
    </div>`).join('');
}

/* ---------- 全省 14 市州（总览页用） ---------- */
const CITY_META = {
  '兰州市': { img:'lanzhou-baita.jpg', lead:'黄河从城中流过，一碗牛肉面叫醒整座金城。白塔山与中山桥隔河相望，日子过得又慢又有滋味。', spots:['中山桥','白塔山','甘肃省博物馆','黄河母亲','兰山夜景','兰州老街','牛肉面','黄河楼','水车博览园','五泉山','兴隆山','什川梨园'] },
  '嘉峪关市': { img:'jiayuguan-fort.jpg', lead:'长城在这里走到尽头。祁连雪山做背景，戈壁做舞台，「天下第一雄关」一站就是六百年。', spots:['嘉峪关关城','悬壁长城','长城第一墩'] },
  '金昌市': { img:'zijin.jpg', lead:'一座因镍而生的工业城，却在戈壁上种出了大片紫色花海。硬朗与浪漫，在这里奇怪又和谐地并存。', spots:['紫金花城','御山圣容寺','骊靬古城'] },
  '白银市': { img:'huanghe-shilin.jpg', lead:'黄河在景泰拐出一道大弯，把亿万年的砂岩雕成石林。会宁的会师塔，则记下了另一种壮阔。', spots:['黄河石林','会宁红军会师旧址','寿鹿山'] },
  '天水市': { img:'maijishan.jpg', lead:'陇上江南，气候温润。麦积山的泥塑在悬崖上笑了千年，伏羲庙的古柏遮出一片清凉。', spots:['麦积山石窟','伏羲庙','南郭寺','玉泉观'] },
  '武威市': { img:'leitai.jpg', lead:'古称凉州。一匹三足腾空的铜奔马从这里跑向世界，天梯山石窟藏着中国石窟最初的模样。', spots:['雷台汉墓','天梯山石窟','武威文庙','鸠摩罗什寺'] },
  '张掖市': { img:'zhangye-danxia.jpg', lead:'「不望祁连山顶雪，错把张掖当江南。」七彩丹霞把大地染成调色盘，湿地与马场又把柔软留给了这里。', spots:['七彩丹霞','冰沟丹霞','大佛寺','马蹄寺','平山湖大峡谷','山丹马场'] },
  '平凉市': { img:'kongtong.jpg', lead:'崆峒山藏在陇东的褶皱里，道教宫观一层层往上，云雾一来，整座山就成了传说里的仙境。', spots:['崆峒山','王母宫','大云寺'] },
  '酒泉市': { img:'mogao-cliff.jpg', lead:'敦煌属于酒泉。莫高窟的飞天、鸣沙山的月牙、雅丹的落日——中国最像梦境的一块土地。', spots:['莫高窟','鸣沙山月牙泉','雅丹魔鬼城','玉门关','阳关'] },
  '庆阳市': { img:'beishiku.jpg', lead:'黄土高原深处的周人故里。北石窟寺的佛像刻在崖壁上，安静地守着陇东的风与日头。', spots:['北石窟寺','周祖陵','南梁革命纪念馆'] },
  '定西市': { img:'guiqingshan.jpg', lead:'渭河从这里出发，贵清山在云雾里若隐若现。陇中的山水，不张扬，却越看越有味道。', spots:['贵清山','渭河源','遮阳山'] },
  '陇南市': { img:'guanegou.jpg', lead:'甘肃最南边的一块绿洲，气候像江南。官鹅沟的水、万象洞的石，把崎岖的山地揉出了灵气。', spots:['官鹅沟','万象洞','西狭颂','鸡峰山'] },
  '临夏州': { img:'binglingsi.jpg', lead:'黄河边的回族风情城。八坊十三巷的砖雕藏着手艺人的耐心，刘家峡深处还泊着炳灵寺的千年大佛。', spots:['炳灵寺石窟','八坊十三巷','刘家峡','松鸣岩'] },
  '甘南州': { img:'zhagana.jpg', lead:'甘肃的高原秘境。拉卜楞寺的金顶、扎尕那的石城、桑科草原的星空，是离天空最近的一片甘肃。', spots:['拉卜楞寺','扎尕那','桑科草原','尕海'] }
};

function renderProvinceCities() {
  const wrap = document.getElementById('cityGrid');
  if (!wrap) return;
  wrap.innerHTML = Object.keys(CITY_META).map((name, i) => {
    const c = CITY_META[name];
    const thumb = c.img
      ? `<div class="city-card-thumb"><img src="${IMG_BASE}${c.img}" alt="${name}" loading="lazy"></div>`
      : `<div class="city-card-thumb city-card-glyph" data-glyph="${c.glyph}"><span>${name}</span></div>`;
    return `<article class="city-card${c.img ? ' has-photo' : ''}" data-open-city="${name}" tabindex="0" role="button">
      ${thumb}
      <div class="city-card-body">
        <div class="city-card-top"><span class="city-card-no">${String(i + 1).padStart(2,'0')}</span><h3>${name}</h3></div>
        <p>${c.lead}</p>
        <div class="city-card-foot"><span>${c.spots.length} 处代表景点</span><span class="city-card-go">了解 →</span></div>
      </div>
    </article>`;
  }).join('');
}

function openCityPage(name) {
  const c = CITY_META[name];
  if (!c) return;
  const hero = c.img
    ? `<div class="city-hero"><img src="${IMG_BASE}${c.img}" alt="${name}"><div class="title"><span>GANSU · CITY GUIDE</span><h2>${name}</h2></div></div>`
    : `<div class="city-hero city-hero-text" data-glyph="${c.glyph}"><div class="title"><span>GANSU · CITY GUIDE</span><h2>${name}</h2></div></div>`;
  openLayer(`${hero}
    <p class="city-intro">${c.lead}</p>
    <div class="city-body">
      <div class="city-summary"><span>收录 <b>${c.spots.length}</b> 处代表景点</span><span>点下方按钮回首页查询更多</span></div>
      <div class="district"><div class="district-head"><h3>值得一看</h3><span>${name} · 代表景点</span></div>
        <div class="spot-chips">${c.spots.map(s => `<span class="spot-chip">${s}</span>`).join('')}</div></div>
      <div class="detail-actions">
        <a class="btn btn-solid btn-sm" href="index.html?city=${encodeURIComponent(name)}#query">在景点查询中筛选 ${name} →</a>
        <button class="btn btn-outline btn-sm" type="button" data-close>返回</button>
      </div>
    </div>`);
}
