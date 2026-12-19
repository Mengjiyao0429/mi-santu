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
    desc:'春风不度玉门关，残存的汉长城与烽燧静静诉说着丝路往昔。', tips:'与雅丹、阳关同一天游览，注意防晒补水。', more:[] },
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
    tips:'晚间有民俗演出，旺季建议提前订房。', more:[] },

  /* 其余市州：真实景点，暂无实景照片，统一用文字卡呈现 */
  { id:'jiayuguan-fort', name:'嘉峪关关城', city:'嘉峪关市', district:'雄关区', level:'5A', price:110, rating:4.7, img:'jiayuguan-fort.jpg',
    tags:['天下第一雄关','长城西端'], best:'4–10 月', duration:'2 小时', fee:'门票 ¥110', address:'嘉峪关市雄关区',
    desc:'明代万里长城的西端起点，人称「天下第一雄关」。登上关楼，戈壁、雪山与长城在同一条地平线上铺开。',
    tips:'可与悬壁长城、长城第一墩安排在同一天；关内风大，注意防晒。', more:[] },
  { id:'xuanshan', name:'悬壁长城', city:'嘉峪关市', district:'雄关区', level:'4A', price:21, rating:4.4, img:'xuanshan.jpg',
    tags:['黑山峡','险峻长城'], best:'4–10 月', duration:'1 小时', fee:'门票约 ¥21', address:'嘉峪关市黑山峡',
    desc:'长城像一条巨龙攀上黑山峡的陡坡，坡度陡得几乎直立，是长城沿线最险的一段。',
    tips:'台阶较陡，穿防滑鞋；与关城联票更划算。', more:[] },
  { id:'zijin', name:'紫金花城', city:'金昌市', district:'金川区', level:'4A', price:0, rating:4.3, img:'zijin.jpg',
    tags:['薰衣草','戈壁花海'], best:'6–8 月', duration:'2 小时', fee:'免费开放', address:'金昌市金川区',
    desc:'戈壁滩上种出的一片紫色浪漫。六七月间薰衣草与马鞭草连成花海，恍惚间像把普罗旺斯搬到了河西走廊。',
    tips:'花期集中在盛夏，正午光线强，清晨或傍晚拍照更好看。', more:[] },
  { id:'huanghe-shilin', name:'黄河石林', city:'白银市', district:'景泰县', level:'4A', price:0, rating:4.6, img:'huanghe-shilin.jpg',
    tags:['砂岩峰林','羊皮筏子'], best:'5–10 月', duration:'半天', fee:'门票以现场为准', address:'白银市景泰县',
    desc:'黄河在峡谷间拐出一道大弯，两岸砂岩峰林拔地而起。坐着羊皮筏子顺流而下，像穿行在一幅立体的山水长卷里。',
    tips:'景区交通为马车与羊皮筏，注意防晒防风；雨后山路湿滑。', more:[] },
  { id:'huining', name:'会宁红军会师旧址', city:'白银市', district:'会宁县', level:'4A', price:0, rating:4.3, img:'huining.jpg',
    tags:['红色记忆','会师塔'], best:'全年', duration:'1 小时', fee:'免费开放', address:'白银市会宁县',
    desc:'1936 年红军三大主力在此胜利会师，一座会师塔静静立在黄土高原上，记下那段改变命运的行军。',
    tips:'与县城红色景点可串联参观；请保持庄重。', more:[] },
  { id:'maijishan', name:'麦积山石窟', city:'天水市', district:'麦积区', level:'5A', price:90, rating:4.8, img:'maijishan.jpg',
    tags:['东方雕塑馆','悬崖栈道'], best:'4–10 月', duration:'3 小时', fee:'门票约 ¥90', address:'天水市麦积区',
    desc:'悬崖峭壁上凿出的「东方雕塑陈列馆」，泥塑神态生动得像刚刚塑成。栈道贴着崖壁盘旋而上，脚下是万丈深渊。',
    tips:'阶梯较陡，恐高者可量力而行；文物保护区内请勿触摸造像。', more:[] },
  { id:'fuxi', name:'伏羲庙', city:'天水市', district:'秦州区', level:'4A', price:20, rating:4.3, img:'fuxi.jpg',
    tags:['人文始祖','古柏参天'], best:'全年', duration:'1 小时', fee:'门票约 ¥20', address:'天水市秦州区',
    desc:'祭祀人文始祖伏羲的古老庙宇，古柏参天、庭院深深，是「陇上江南」天水最厚重的文化根脉。',
    tips:'农历正月十六有伏羲诞辰庙会，热闹非凡。', more:[] },
  { id:'leitai', name:'雷台汉墓', city:'武威市', district:'凉州区', level:'4A', price:50, rating:4.4, img:'leitai.jpg',
    tags:['铜奔马出土地','汉墓'], best:'全年', duration:'1 小时', fee:'门票约 ¥50', address:'武威市凉州区',
    desc:'铜奔马「马踏飞燕」的出土地。那匹三足腾空的青铜骏马，从此成了中国旅游的标志。',
    tips:'墓室通道狭窄，注意脚下；可与武威文庙顺路参观。', more:[] },
  { id:'tiantishan', name:'天梯山石窟', city:'武威市', district:'凉州区', level:'4A', price:30, rating:4.2, img:'tiantishan.jpg',
    tags:['石窟鼻祖','山水相依'], best:'4–10 月', duration:'1–2 小时', fee:'门票约 ¥30', address:'武威市凉州区',
    desc:'被称作「中国石窟鼻祖」，大佛依山而凿，脚下是被水库环抱的一泓碧水，山、水、佛影相映成趣。',
    tips:'距市区较远，建议自驾或包车前往。', more:[] },
  { id:'kongtong', name:'崆峒山', city:'平凉市', district:'崆峒区', level:'5A', price:110, rating:4.7, img:'kongtong.jpg',
    tags:['道教名山','黄帝问道'], best:'4–10 月', duration:'半天', fee:'门票约 ¥110', address:'平凉市崆峒区',
    desc:'道教名山，相传黄帝曾在此向广成子问道。山势险峻，道观隐在峰峦之间，云起时仿佛步入仙境。',
    tips:'山高路长，可乘索道上下；清晨常有云雾，最适合拍照。', more:[] },
  { id:'beishiku', name:'北石窟寺', city:'庆阳市', district:'西峰区', level:'4A', price:0, rating:4.2, img:'beishiku.jpg',
    tags:['北魏石窟','丝路艺术'], best:'全年', duration:'1 小时', fee:'门票以现场为准', address:'庆阳市西峰区',
    desc:'陇东黄土高原上的北魏石窟，佛像雕在砂岩崖壁上，规模宏大，是丝绸之路上被低估的艺术瑰宝。',
    tips:'地处偏僻，建议自驾；参观时请勿触摸石刻。', more:[] },
  { id:'guiqingshan', name:'贵清山', city:'定西市', district:'漳县', level:'4A', price:50, rating:4.3, img:'guiqingshan.jpg',
    tags:['陇中奇山','古寺悬壁'], best:'5–10 月', duration:'半天', fee:'门票约 ¥50', address:'定西市漳县',
    desc:'陇中奇山，兼有华山之险与黄山之秀。古寺悬于峭壁之间，云雾缭绕时，像把整座山藏进了仙境。',
    tips:'山路较陡，雨后湿滑；建议上午进山，光线更好。', more:[] },
  { id:'guanegou', name:'官鹅沟', city:'陇南市', district:'宕昌县', level:'5A', price:100, rating:4.7, img:'guanegou.jpg',
    tags:['陇上九寨','藏寨峡谷'], best:'5–10 月', duration:'半天', fee:'门票约 ¥100', address:'陇南市宕昌县',
    desc:'被称作「陇上九寨」，湖泊、瀑布、峡谷与藏寨一路串联，走在哪里都想停下来发一会儿呆。',
    tips:'景区狭长，建议乘观光车分段游览；秋季层林尽染时最美。', more:[] },
  { id:'wanxiangdong', name:'万象洞', city:'陇南市', district:'武都区', level:'4A', price:100, rating:4.4, img:'wanxiangdong.jpg',
    tags:['亿年溶洞','地下宫殿'], best:'全年', duration:'1–2 小时', fee:'门票约 ¥100', address:'陇南市武都区',
    desc:'一座形成于两亿年前的溶洞，钟乳石千姿百态，灯光下像走进了一座五彩斑斓的地下宫殿。',
    tips:'洞内潮湿阴凉，注意防滑、添衣；台阶较多。', more:[] },
  { id:'binglingsi', name:'炳灵寺石窟', city:'临夏州', district:'永靖县', level:'5A', price:0, rating:4.6, img:'binglingsi.jpg',
    tags:['高峡平湖','唐代大佛'], best:'4–10 月', duration:'半天', fee:'门票以现场为准', address:'临夏州永靖县',
    desc:'藏在刘家峡水库深处的一座石窟，要乘船穿过高峡平湖才能抵达。唐代大佛与壁画静立于悬崖之上，安静得让人屏息。',
    tips:'需乘船前往，注意班次时间；窟内禁止拍照。', more:[] },
  { id:'bafang', name:'八坊十三巷', city:'临夏州', district:'临夏市', level:'4A', price:0, rating:4.4, img:'bafang.jpg',
    tags:['回族风情','砖雕木刻'], best:'全年', duration:'2 小时', fee:'免费开放', address:'临夏州临夏市',
    desc:'临夏老城的回族聚居区，八座清真寺、十三条街巷，砖雕木刻精美细致，浓浓的烟火气里透着民族风情。',
    tips:'傍晚灯笼亮起最有味道；尊重当地习俗，着装得体。', more:[] },
  { id:'labuleng', name:'拉卜楞寺', city:'甘南州', district:'夏河县', level:'4A', price:40, rating:4.7, img:'labuleng.jpg',
    tags:['藏传佛教','转经长廊'], best:'5–10 月', duration:'3 小时', fee:'门票约 ¥40', address:'甘南州夏河县',
    desc:'藏传佛教格鲁派六大寺院之一。绵延数里的转经长廊、金顶与红墙，是安多藏区最神圣的地方之一。',
    tips:'海拔较高，放慢脚步；转经筒请顺时针转动。', more:[] },
  { id:'zhagana', name:'扎尕那', city:'甘南州', district:'迭部县', level:'4A', price:0, rating:4.8, img:'zhagana.jpg',
    tags:['石城藏寨','雪山青稞'], best:'5–10 月', duration:'半天', fee:'门票以现场为准', address:'甘南州迭部县',
    desc:'石城般的藏寨被群山环抱。晨雾升起时，木屋、青稞田与雪山层层叠叠，像神仙住的地方。',
    tips:'适合住一晚看日出云海；山路弯多，注意行车安全。', more:[] },
  { id:'sangke', name:'桑科草原', city:'甘南州', district:'夏河县', level:'自然风光', price:0, rating:4.3, img:'sangke.jpg',
    tags:['天然牧场','璀璨星空'], best:'6–9 月', duration:'2 小时', fee:'免费开放', address:'甘南州夏河县',
    desc:'甘南的天然牧场，夏日绿草如茵、野花遍地，牛羊慢悠悠地吃草。夜晚的星空低得仿佛伸手就能摸到。',
    tips:'昼夜温差大，带件外套；草原上请爱护草场。', more:[] },

  /* ===== 补全：89 个区县逐区覆盖。img 为空的等你配图，有图的直接沿用现有素材 ===== */
  /* 兰州市 · 西固/安宁/红古/永登/皋兰/榆中 */
  { id:'hekou', name:'河口古镇', city:'兰州市', district:'西固区', level:'免费', price:0, rating:4.2, img:'hekou.jpg',
    tags:['黄河古镇','明清街巷'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'兰州市西固区河口镇',
    desc:'黄河岸边保存完好的明清古镇，青石板上曾走过丝路商队，如今安静得能听见河水的声音。',
    tips:'古镇临河，傍晚光线柔和；可与西固黄河风情线顺路。', more:[] },
  { id:'plant-garden', name:'兰州植物园', city:'兰州市', district:'安宁区', level:'免费', price:0, rating:4.1, img:'plant-garden.jpg',
    tags:['城市绿肺','四季花木'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'兰州市安宁区施家湾',
    desc:'安宁区的一片绿洲，温室与花圃四季常青，春天郁金香、秋天菊花，是闹中取静的好去处。',
    tips:'春秋花期最美；园内步道平缓，适合散步。', more:[] },
  { id:'honggu', name:'海石湾', city:'兰州市', district:'红古区', level:'免费', price:0, rating:4.0, img:'honggu.jpg',
    tags:['黄河谷地','恐龙故乡'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'兰州市红古区海石湾镇',
    desc:'红古区的黄河谷地，因出土恐龙化石而知名，河谷开阔、田园宁静，是兰州西端的一处秘境。',
    tips:'适合自驾经过时顺路停留；注意防晒。', more:[] },
  { id:'luzusi', name:'鲁土司衙门', city:'兰州市', district:'永登县', level:'4A', price:20, rating:4.5, img:'luzusi.jpg',
    tags:['土司文化','古建群'], best:'4–10 月', duration:'2 小时', fee:'门票约 ¥20', address:'兰州市永登县连城镇',
    desc:'西北保存最完整的土司衙门，宫殿式古建依山而建，被称为「西北小故宫」，藏着连城鲁氏六百年的兴衰。',
    tips:'距兰州市区约两小时车程；可与妙因寺一并参观。', more:[] },
  { id:'shichuan2', name:'什川梨园', city:'兰州市', district:'皋兰县', level:'免费', price:0, rating:4.4, img:'shichuan-pear.jpg',
    tags:['万亩梨园','古梨树群'], best:'4 月花期 / 10 月采摘', duration:'2 小时', fee:'免费开放', address:'兰州市皋兰县什川镇',
    desc:'黄河畔的万亩古梨园，百年梨树连片成林，春天梨花如雪，秋天硕果满枝。',
    tips:'四月中旬花期最美；秋季可体验采摘。', more:['shichuan-autumn.jpg'] },
  { id:'xinglongshan', name:'兴隆山', city:'兰州市', district:'榆中县', level:'4A', price:40, rating:4.5, img:'xinglongshan.jpg',
    tags:['陇右名山','云杉林海'], best:'5–10 月', duration:'半天', fee:'门票约 ¥40', address:'兰州市榆中县兴隆山',
    desc:'榆中县的国家级自然保护区，云杉林海郁郁葱葱，自古就有「陇右第一名山」的美誉。',
    tips:'夏季凉爽宜避暑；山路较缓，适合徒步。', more:[] },
  /* 嘉峪关市 · 长城区/镜铁区 */
  { id:'first-pier', name:'长城第一墩', city:'嘉峪关市', district:'长城区', level:'4A', price:22, rating:4.3, img:'first-pier.jpg',
    tags:['长城西端','讨赖河峡谷'], best:'4–10 月', duration:'1 小时', fee:'门票约 ¥22', address:'嘉峪关市长城区',
    desc:'明长城西端的第一座烽燧，孤零零立在讨赖河峡谷边，脚下是百米深谷，苍凉得让人说不出话。',
    tips:'与关城、悬壁长城可安排同一天；峡谷边注意安全。', more:[] },
  { id:'donghu', name:'东湖生态旅游区', city:'嘉峪关市', district:'镜铁区', level:'4A', price:0, rating:4.2, img:'donghu.jpg',
    tags:['戈壁湖景','城市绿洲'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'嘉峪关市镜铁区',
    desc:'戈壁城里的一汪湖水，芦苇与步道环绕，夜晚灯光映在水面，是嘉峪关人散步休闲的后花园。',
    tips:'傍晚适合散步看日落；夏季注意防晒。', more:[] },
  /* 金昌市 · 永昌县 */
  { id:'liqian', name:'骊靬古城', city:'金昌市', district:'永昌县', level:'4A', price:0, rating:4.1, img:'liqian.jpg',
    tags:['丝路传奇','罗马军团之谜'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'金昌市永昌县',
    desc:'传说中古罗马军团后裔的聚居地， 复原的城池立在祁连山下，藏着一段扑朔迷离的丝路往事。',
    tips:'与永昌县城的钟鼓楼可顺路；传说部分请勿当真史料。', more:[] },
  /* 白银市 · 白银/平川/靖远 */
  { id:'jinshan', name:'金山黄河湿地', city:'白银市', district:'白银区', level:'免费', price:0, rating:4.0, img:'jinshan.jpg',
    tags:['黄河湿地','城市休闲'], best:'5–10 月', duration:'1–2 小时', fee:'免费开放', address:'白银市白银区',
    desc:'黄河在白银城区边铺开的一片湿地，芦苇与水鸟相伴，是这座工业城市柔软的一面。',
    tips:'适合傍晚散步；注意防风。', more:[] },
  { id:'quwu', name:'屈吴山', city:'白银市', district:'平川区', level:'免费', price:0, rating:4.1, img:'quwu.jpg',
    tags:['陇中山脉','森林草原'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'白银市平川区',
    desc:'平川与靖远之间的界山，山上林木葱郁、草甸绵延，是黄土高原上难得的一片清凉绿意。',
    tips:'山路弯多，自驾注意安全；春秋景色最佳。', more:[] },
  { id:'faquan', name:'法泉寺石窟', city:'白银市', district:'靖远县', level:'4A', price:0, rating:4.2, img:'faquan.jpg',
    tags:['千年石窟','黄河古寺'], best:'4–10 月', duration:'1–2 小时', fee:'以现场为准', address:'白银市靖远县',
    desc:'靖远黄河边的千年古刹，依崖开凿的石窟与楼阁层层叠叠，香火从唐代延续至今。',
    tips:'与靖远县城黄河风情线顺路；请爱护文物。', more:[] },
  /* 天水市 · 清水/秦安/甘谷/武山/张家川 */
  { id:'qingshui-spring', name:'清水温泉', city:'天水市', district:'清水县', level:'4A', price:0, rating:4.1, img:'qingshui-spring.jpg',
    tags:['温泉疗养','陇上江南'], best:'全年', duration:'半天', fee:'以现场为准', address:'天水市清水县',
    desc:'清水县的老牌温泉，水质温润、四周山色清幽，跑完麦积山来这里泡一泡，正好卸下一身疲惫。',
    tips:'旺季需提前订房；泡汤注意补水。', more:[] },
  { id:'dadiwan', name:'大地湾遗址', city:'天水市', district:'秦安县', level:'全国重点文保', price:0, rating:4.3, img:'dadiwan.jpg',
    tags:['八千年文明','原始宫殿'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'天水市秦安县五营镇',
    desc:'距今八千年的新石器时代遗址，这里有中国最早的「宫殿」地面与地画，把陇原的文明史一下子推到远古。',
    tips:'位置较偏，建议自驾；带孩子来很有教育意义。', more:[] },
  { id:'daxiangshan', name:'大象山石窟', city:'天水市', district:'甘谷县', level:'4A', price:0, rating:4.3, img:'daxiangshan.jpg',
    tags:['甘谷大佛','唐代石窟'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'天水市甘谷县',
    desc:'甘谷县城南的悬崖上，一尊二十多米高的唐代大佛依山而凿，是渭河沿线最震撼的石窟造像。',
    tips:'需攀登台阶；大佛前的平台视野开阔。', more:[] },
  { id:'shuiliandong', name:'水帘洞石窟', city:'天水市', district:'武山县', level:'4A', price:0, rating:4.2, img:'shuiliandong.jpg',
    tags:['崖壁石窟','拉梢寺'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'天水市武山县',
    desc:'武山峡谷中的石窟群，佛像绘塑在陡峭崖壁上，雨季水帘垂落，把千年造像藏在朦胧水雾之后。',
    tips:'雨天路滑注意安全；与武山温泉可安排同一天。', more:[] },
  { id:'guanshan', name:'关山草原', city:'天水市', district:'张家川县', level:'4A', price:0, rating:4.3, img:'guanshan.jpg',
    tags:['高山草甸','陇山牧场'], best:'6–9 月', duration:'半天', fee:'以现场为准', address:'天水市张家川县关山',
    desc:'陇山深处的高山草甸，夏日绿草没膝、牛羊成群，一改天水温润的江南气质，辽阔得像塞外。',
    tips:'海拔较高昼夜温差大；夏季避暑最佳。', more:[] },
  /* 武威市 · 民勤/古浪/天祝 */
  { id:'hongya', name:'红崖山水库', city:'武威市', district:'民勤县', level:'4A', price:0, rating:4.2, img:'hongya.jpg',
    tags:['沙漠水库','亚洲最大'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'武威市民勤县',
    desc:'被称为「亚洲最大沙漠水库」的人工湖，在腾格里沙漠边缘蓄起一汪碧水，是民勤绿洲的生命线。',
    tips:'适合看日落；周边沙漠风光壮阔，注意防晒。', more:[] },
  { id:'gulangxia', name:'古浪峡', city:'武威市', district:'古浪县', level:'免费', price:0, rating:4.0, img:'gulangxia.jpg',
    tags:['河西走廊','峡谷古道'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'武威市古浪县',
    desc:'古浪县境内的河西走廊咽喉，两山夹峙、古道穿行，自古是兵家必争的险要之地。',
    tips:'沿途观景即可；注意来往车辆。', more:[] },
  { id:'tiantangsi', name:'天堂寺', city:'武威市', district:'天祝县', level:'4A', price:0, rating:4.3, img:'tiantangsi.jpg',
    tags:['藏传佛寺','大通河畔'], best:'5–10 月', duration:'2 小时', fee:'以现场为准', address:'武威市天祝县',
    desc:'天祝县大通河畔的藏传佛教寺院，金瓦红墙映着雪山与河水，是华锐藏区最负盛名的寺院之一。',
    tips:'尊重宗教习俗，殿内请勿拍照；海拔较高放慢脚步。', more:[] },
  /* 张掖市 · 甘州/高台/山丹/民乐（多有现成照片） */
  { id:'dafo', name:'张掖大佛寺', city:'张掖市', district:'甘州区', level:'4A', price:40, rating:4.6, img:'dafo-temple.jpg',
    tags:['西夏古刹','室内大佛'], best:'全年', duration:'1–2 小时', fee:'门票约 ¥40', address:'张掖市甘州区大佛寺巷',
    desc:'始建于西夏的皇家寺院，殿内那尊身长三十多米的卧佛，是全国最大的室内泥塑卧佛，安静地睡了九百年。',
    tips:'寺内禁止拍照；与鼓楼、木塔寺都在城区，可步行串联。', more:['dafo-hall.jpg','dafo-pagoda.jpg'] },
  { id:'gulou', name:'张掖鼓楼', city:'张掖市', district:'甘州区', level:'免费', price:0, rating:4.2, img:'zhangye-gulou.jpg',
    tags:['古城地标','明代楼阁'], best:'全年', duration:'40 分钟', fee:'免费开放', address:'张掖市甘州区中心',
    desc:'立于甘州城中心的明代鼓楼，飞檐斗拱、气势恢宏，是张掖古城千年不变的城市坐标。',
    tips:'夜景灯光下的鼓楼更有味道；周边是老城商圈。', more:['zhangye-gulou-side.jpg'] },
  { id:'muta', name:'木塔寺', city:'张掖市', district:'甘州区', level:'免费', price:0, rating:4.2, img:'zhangye-muta.jpg',
    tags:['千年木塔','古刹'], best:'全年', duration:'1 小时', fee:'免费开放', address:'张掖市甘州区县府街',
    desc:'寺内木塔始建于北周，为八角七级楼阁式木构塔，与鼓楼、大佛寺同为甘州古城的重要遗存。',
    tips:'塔身木构精细，适合午后光线拍照；请爱护文物。', more:[] },
  { id:'wetland', name:'张掖国家湿地公园', city:'张掖市', district:'甘州区', level:'4A', price:0, rating:4.5, img:'zhangye-wetland.jpg',
    tags:['戈壁湿地','观鸟'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'张掖市甘州区城北',
    desc:'「不望祁连山顶雪，错把张掖当江南」——城北这片湿地芦苇荡漾、水鸟成群，把戈壁城市染出了一抹水乡绿。',
    tips:'清晨和傍晚鸟类活跃；木栈道适合散步骑行。', more:['zhangye-wetland-water.jpg'] },
  { id:'pingshan', name:'平山湖大峡谷', city:'张掖市', district:'甘州区', level:'4A', price:100, rating:4.7, img:'pingshan-canyon.jpg',
    tags:['红色峡谷','探险徒步'], best:'5–10 月', duration:'半天', fee:'门票约 ¥100', address:'张掖市甘州区平山湖乡',
    desc:'比科罗拉多更幽深的红色峡谷，层层叠叠的岩壁像被巨斧劈开，行走其间仿佛走进地球的裂缝。',
    tips:'谷内路线较长需体力；穿防滑鞋、带足饮水。', more:['pingshan-sunset.jpg'] },
  { id:'mati', name:'马蹄寺', city:'张掖市', district:'肃南县', level:'4A', price:75, rating:4.6, img:'mati-temple.jpg',
    tags:['石窟寺','祁连雪山'], best:'5–10 月', duration:'半天', fee:'门票约 ¥75', address:'张掖市肃南县马蹄寺景区',
    desc:'凿在祁连山崖壁上的石窟寺院，三十三天石窟层层相连， 狭窄的石阶通向崖洞，窗外就是雪山草原。',
    tips:'海拔较高、石阶陡窄，注意安全；与祁连雪山风光顺路。', more:['mati-valley.jpg'] },
  { id:'qilian', name:'祁连山雪景', city:'张掖市', district:'肃南县', level:'自然风光', price:0, rating:4.7, img:'qilian-snow.jpg',
    tags:['雪山牧场','风光摄影'], best:'11 月–次年 3 月', duration:'半天', fee:'沿途观景免费', address:'张掖市肃南县祁连山沿线',
    desc:'雪后祁连群峰披银，牧场与山峦间牧群点点，是张掖最苍茫壮阔的北国风光。',
    tips:'冬季路面结冰，自驾需备防滑链；注意保暖。', more:[] },
  { id:'shandan', name:'山丹皇家马场', city:'张掖市', district:'山丹县', level:'4A', price:0, rating:4.6, img:'shandan-horses.jpg',
    tags:['祁连草原','千年马场'], best:'6–9 月', duration:'半天', fee:'免费开放', address:'张掖市山丹县祁连山北麓',
    desc:'亚洲最大的军马场，祁连山下的草原一直铺到天边，夏季油菜花金黄、骏马奔腾，辽阔得让人忘了时间。',
    tips:'夏季花期最美；草原温差大带外套。', more:['shandan-grassland.jpg'] },
  { id:'biandou', name:'扁都口', city:'张掖市', district:'民乐县', level:'4A', price:0, rating:4.4, img:'biandoukou.jpg',
    tags:['油菜花海','祁连隘口'], best:'7–8 月', duration:'2 小时', fee:'免费开放', address:'张掖市民乐县扁都口',
    desc:'祁连山下的古老隘口，七月十几万亩油菜花同时开放，金黄的花海一直铺到雪山脚下，气势惊人。',
    tips:'七月中下旬花期最佳；沿线观景需注意行车安全。', more:['biandoukou-fields.jpg'] },
  { id:'dahu', name:'大湖湾', city:'张掖市', district:'高台县', level:'4A', price:0, rating:4.2, img:'dahu-wan-gobi.jpg',
    tags:['戈壁湿地','观鸟胜地'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'张掖市高台县大湖湾',
    desc:'戈壁深处的湿地湖泊，芦苇摇曳、水鸟栖息，被称作「祁连之肾」，是河西走廊上难得的水乡。',
    tips:'适合观鸟与日落摄影；注意防风防晒。', more:['dahu-wan-reeds.jpg'] },
  { id:'xijun', name:'西路军纪念馆', city:'张掖市', district:'高台县', level:'4A', price:0, rating:4.4, img:'xijun-memorial.jpg',
    tags:['红色记忆','烈士陵园'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'张掖市高台县',
    desc:'中国工农红军西路军纪念馆，高台战役的硝烟早已散去，纪念碑静静矗立，记下那段悲壮的西路军历史。',
    tips:'馆内参观请保持庄重；适合开展红色教育。', more:[] },
  /* 平凉市 · 泾川/灵台/崇信/华亭/庄浪/静宁 */
  { id:'dayunsi', name:'泾川大云寺', city:'平凉市', district:'泾川县', level:'4A', price:0, rating:4.3, img:'dayunsi.jpg',
    tags:['佛舍利','唐代古刹'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'平凉市泾川县',
    desc:'泾川大云寺因出土十四粒佛祖真身舍利而闻名，古塔地宫里的银椁金棺，是丝绸之路上的佛教重宝。',
    tips:'参观地宫请保持庄重；与王母宫可顺路。', more:[] },
  { id:'wangmugong', name:'西王母宫', city:'平凉市', district:'泾川县', level:'4A', price:0, rating:4.1, img:'wangmugong.jpg',
    tags:['西王母故里','道教名观'], best:'全年', duration:'1 小时', fee:'以现场为准', address:'平凉市泾川县',
    desc:'传说中西王母的降生地，宫观依山而建，每年农历三月三的庙会香火鼎盛，是陇东著名的道教圣地。',
    tips:'庙会期间人多热闹；遵守场地秩序。', more:[] },
  { id:'huangfumiao', name:'皇甫谧陵园', city:'平凉市', district:'灵台县', level:'免费', price:0, rating:4.0, img:'huangfumiao.jpg',
    tags:['针灸鼻祖','文化陵园'], best:'全年', duration:'1 小时', fee:'免费开放', address:'平凉市灵台县',
    desc:'纪念针灸学鼻祖皇甫谧的陵园，这位写下《针灸甲乙经》的灵台人，把中医针灸推向了世界。',
    tips:'适合文化寻访；陵园内请保持安静。', more:[] },
  { id:'longquansi', name:'崇信龙泉寺', city:'平凉市', district:'崇信县', level:'4A', price:0, rating:4.2, img:'longquansi.jpg',
    tags:['山水古寺','龙泉瀑布'], best:'5–10 月', duration:'2 小时', fee:'以现场为准', address:'平凉市崇信县',
    desc:'崇信县的山间古寺，殿宇沿谷而建，山泉从崖间跌落，林木幽深，是陇东一处清幽的避暑胜地。',
    tips:'山道较滑穿防滑鞋；夏季凉快宜避暑。', more:[] },
  { id:'lianhuatai', name:'莲花台', city:'平凉市', district:'华亭市', level:'4A', price:0, rating:4.1, img:'lianhuatai.jpg',
    tags:['关山秘境','森林草原'], best:'6–9 月', duration:'半天', fee:'以现场为准', address:'平凉市华亭市',
    desc:'关山深处的森林草原，山势如莲花绽放，云海翻涌时古寺若隐若现，是平凉最原生态的一方山水。',
    tips:'夏季避暑最佳；山路弯多注意行车安全。', more:[] },
  { id:'yungusi', name:'云崖寺', city:'平凉市', district:'庄浪县', level:'4A', price:0, rating:4.3, img:'yungusi.jpg',
    tags:['崖壁石窟','陇上仙境'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'平凉市庄浪县',
    desc:'庄浪县峭壁上的石窟寺院，佛像雕在悬崖之间，山泉与云雾缭绕，被称作「陇上小蓬莱」。',
    tips:'山路较陡；雨后云雾景观最佳。', more:[] },
  { id:'chengji', name:'成纪文化城', city:'平凉市', district:'静宁县', level:'4A', price:0, rating:4.0, img:'chengji.jpg',
    tags:['伏羲故里','成纪文化'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'平凉市静宁县',
    desc:'静宁古称成纪，是伏羲的故里。文化城里殿宇巍峨，把华夏人文始祖的传说与陇东的黄土风情浓缩在一起。',
    tips:'适合文化寻根；可与静宁苹果采摘园顺路。', more:[] },
  /* 酒泉市 · 肃州/玉门/金塔/瓜州/肃北/阿克塞 */
  { id:'jiuquan-park', name:'酒泉公园', city:'酒泉市', district:'肃州区', level:'4A', price:0, rating:4.3, img:'jiuquan-park.jpg',
    tags:['西汉古泉','城市园林'], best:'全年', duration:'2 小时', fee:'免费开放', address:'酒泉市肃州区',
    desc:'因「城下有泉，其水若酒」而得名的酒泉公园，湖光树影间立着西汉骠骑将军的历史记忆，是酒泉的城市原点。',
    tips:'傍晚散步最佳；园内湖面冬天可滑冰。', more:[] },
  { id:'yumen-oilfield', name:'玉门油田', city:'酒泉市', district:'玉门市', level:'红色工业', price:0, rating:4.2, img:'yumen-oilfield.jpg',
    tags:['石油摇篮','铁人精神'], best:'全年', duration:'2 小时', fee:'以现场为准', address:'酒泉市玉门市',
    desc:'新中国石油工业的摇篮，铁人王进喜曾在这里工作。老井架与油城遗迹，记着「两弹一星」之外的另一段工业传奇。',
    tips:'适合工业与红色旅游；部分厂区需预约参观。', more:[] },
  { id:'jinta-popular', name:'金塔胡杨林', city:'酒泉市', district:'金塔县', level:'4A', price:0, rating:4.6, img:'jinta-popular.jpg',
    tags:['金色胡杨','沙漠绿洲'], best:'9–10 月', duration:'半天', fee:'以现场为准', address:'酒泉市金塔县',
    desc:'金塔的胡杨林在秋天燃成一片金黄，倒映在沙漠湖泊里，是河西走廊上不输额济纳的秋色秘境。',
    tips:'9 月底到 10 月中最佳；早晚光线最适合拍照。', more:[] },
  { id:'yulin', name:'榆林窟', city:'酒泉市', district:'瓜州县', level:'全国重点文保', price:0, rating:4.5, img:'yulin.jpg',
    tags:['敦煌艺术','峡谷石窟'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'酒泉市瓜州县',
    desc:'莫高窟的姊妹窟，藏在踏实河峡谷两岸的崖壁上，壁画与彩塑的水准极高，游客却少得多，安静得能听见自己的呼吸。',
    tips:'需提前预约；窟内禁止拍照，注意防晒补水。', more:[] },
  { id:'wugemiao', name:'五个庙石窟', city:'酒泉市', district:'肃北县', level:'全国重点文保', price:0, rating:4.0, img:'wugemiao.jpg',
    tags:['党河石窟','丝路遗珍'], best:'5–10 月', duration:'1–2 小时', fee:'以现场为准', address:'酒泉市肃北县',
    desc:'党河峡谷里的五座小型石窟，壁画带着明显的西域风格，是肃北草原深处被低估的丝路艺术遗珍。',
    tips:'位置偏远建议自驾；请爱护壁画，勿触摸。', more:[] },
  { id:'dangganshan', name:'当金山', city:'酒泉市', district:'阿克塞县', level:'自然风光', price:0, rating:4.2, img:'dangganshan.jpg',
    tags:['高山垭口','草原雪山'], best:'6–9 月', duration:'沿途观景', fee:'免费开放', address:'酒泉市阿克塞县',
    desc:'连接甘肃与青海的高山垭口，翻过它便是辽阔的阿克塞草原，雪山、草甸与哈萨克风情一路铺展。',
    tips:'海拔较高注意保暖；冬季路面结冰需谨慎驾驶。', more:[] },
  /* 庆阳市 · 庆城/环县/华池/合水/正宁/宁县/镇原 */
  { id:'zhouzuling', name:'周祖陵', city:'庆阳市', district:'庆城县', level:'4A', price:0, rating:4.2, img:'zhouzuling.jpg',
    tags:['周人先祖','黄土高台'], best:'全年', duration:'2 小时', fee:'以现场为准', address:'庆阳市庆城县',
    desc:'庆城是周人先祖不窋的故地，周祖陵矗立在黄土高台之上，登临可俯瞰整个陇东川原，寻访周王朝的源头。',
    tips:'与庆城古城、鹅池洞可顺路；黄土坡路滑注意脚下。', more:[] },
  { id:'shanchengbao', name:'山城堡战役纪念馆', city:'庆阳市', district:'环县', level:'红色旅游', price:0, rating:4.1, img:'shanchengbao.jpg',
    tags:['长征终点','红色记忆'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'庆阳市环县',
    desc:'山城堡战役是红军长征的最后一战，纪念馆立在黄土高原的沟壑之间，记下那段转折关头的关键一役。',
    tips:'适合红色教育；馆内请保持庄重。', more:[] },
  { id:'nanliang', name:'南梁革命纪念馆', city:'庆阳市', district:'华池县', level:'4A', price:0, rating:4.3, img:'nanliang.jpg',
    tags:['陕甘边根据地','红色南梁'], best:'全年', duration:'2 小时', fee:'免费开放', address:'庆阳市华池县',
    desc:'南梁是陕甘边革命根据地的中心，纪念馆与旧址群重现了刘志丹、习仲勋在这里点燃西北革命火种的岁月。',
    tips:'与周边红色旧址可串联参观；请保持庄重。', more:[] },
  { id:'ziwuling', name:'子午岭', city:'庆阳市', district:'合水县', level:'自然保护区', price:0, rating:4.3, img:'ziwuling.jpg',
    tags:['黄土高原绿洲','森林秘境'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'庆阳市合水县',
    desc:'子午岭是黄土高原上罕见的大片森林，合水段古木参天、溪水潺潺，还有北魏石窟藏在山林深处。',
    tips:'林区信号弱注意安全；夏季避暑最佳。', more:[] },
  { id:'luochuan', name:'罗川古城', city:'庆阳市', district:'正宁县', level:'免费', price:0, rating:4.0, img:'luochuan.jpg',
    tags:['千年古县','明清街巷'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'庆阳市正宁县',
    desc:'正宁古称罗川，这座藏在黄土塬上的古城曾有「三达尊」石坊与古老县衙，安静得像是被时间遗落。',
    tips:'适合人文寻访；古城巷道较窄，注意行车。', more:[] },
  { id:'xiangle', name:'湘乐砖塔', city:'庆阳市', district:'宁县', level:'全国重点文保', price:0, rating:4.0, img:'xiangle.jpg',
    tags:['宋代砖塔','古塔遗珍'], best:'全年', duration:'1 小时', fee:'免费开放', address:'庆阳市宁县',
    desc:'宁县湘乐镇的一座宋代七层砖塔，塔身雕着精美的佛像与纹饰，静静立在黄土塬上已近千年。',
    tips:'位置较偏建议自驾；请爱护文物勿攀爬。', more:[] },
  { id:'qianfushan', name:'潜夫山', city:'庆阳市', district:'镇原县', level:'4A', price:0, rating:4.1, img:'qianfushan.jpg',
    tags:['王符故里','人文名山'], best:'全年', duration:'2 小时', fee:'免费开放', address:'庆阳市镇原县',
    desc:'镇原县城旁的潜夫山，因东汉思想家王符隐居著书《潜夫论》而得名，山上古柏与亭阁述说着陇东的文脉。',
    tips:'山不高适合散步；山脚有王符祠可一并参观。', more:[] },
  /* 定西市 · 安定/通渭/陇西/渭源/临洮/岷县 */
  { id:'xiyanshan', name:'西岩山公园', city:'定西市', district:'安定区', level:'免费', price:0, rating:4.0, img:'xiyanshan.jpg',
    tags:['城市山林','陇中眺望'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'定西市安定区',
    desc:'定西城边的西岩山，林木葱郁、亭台点缀，登顶可俯瞰整座陇中城市，是安定区人晨练登高最爱去的地方。',
    tips:'清晨登高视野好；山路不陡适合全家。', more:[] },
  { id:'tongwei-spring', name:'通渭温泉', city:'定西市', district:'通渭县', level:'4A', price:0, rating:4.2, img:'tongwei-spring.jpg',
    tags:['千年温泉','书画之乡'], best:'全年', duration:'半天', fee:'以现场为准', address:'定西市通渭县',
    desc:'通渭是著名的书画之乡，城外的温泉水温恒定、水质清澈，泡着热汤看陇中黄土，是件很惬意的事。',
    tips:'旺季需提前订房；泡汤注意补水。', more:[] },
  { id:'lijialonggong', name:'李家龙宫', city:'定西市', district:'陇西县', level:'4A', price:0, rating:4.3, img:'lijialonggong.jpg',
    tags:['李氏祖祠','陇西堂'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'定西市陇西县',
    desc:'陇西是天下李氏的郡望所在，李家龙宫作为李氏祖祠，殿宇重重、古柏森森，是海内外李氏寻根问祖的圣地。',
    tips:'适合姓氏文化寻根；与陇西威远楼可顺路。', more:[] },
  { id:'weiheyuan', name:'渭河源', city:'定西市', district:'渭源县', level:'4A', price:0, rating:4.3, img:'weiheyuan.jpg',
    tags:['渭河源头','鸟鼠山'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'定西市渭源县',
    desc:'渭河从鸟鼠山间发源，一路东去滋养了半个中国。源头景区林深谷幽，是寻访这条大河起点的地方。',
    tips:'与首阳山可安排同一天；山里温差大带外套。', more:[] },
  { id:'yuelu', name:'临洮岳麓山', city:'定西市', district:'临洮县', level:'4A', price:0, rating:4.1, img:'yuelu.jpg',
    tags:['洮河风光','陇上名山'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'定西市临洮县',
    desc:'临洮县城南的黄土名山，山上亭阁错落、古柏参天，登顶可望洮河蜿蜒流过，是陇中登高望远的好地方。',
    tips:'山路不陡适合散步；春秋季景色最佳。', more:[] },
  { id:'zheyangshan', name:'遮阳山', city:'定西市', district:'漳县', level:'4A', price:0, rating:4.3, img:'zheyangshan.jpg',
    tags:['峡谷奇峰','陇中山水'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'定西市漳县',
    desc:'漳县的另一处山水胜境，峡谷幽深、奇峰林立，与贵清山并称「漳县双璧」，却更显幽静原始。',
    tips:'与贵清山可安排同一天；雨后山路湿滑注意安全。', more:[] },
  { id:'minxian', name:'岷县洮河', city:'定西市', district:'岷县', level:'自然风光', price:0, rating:4.1, img:'minxian.jpg',
    tags:['洮河风光','当归之乡'], best:'5–10 月', duration:'沿途观景', fee:'免费开放', address:'定西市岷县',
    desc:'洮河穿岷县而过，两岸山川苍翠，这里还是闻名全国的「中国当归之乡」，河谷间满是药香与田园气息。',
    tips:'适合自驾沿河观景；注意山区天气多变。', more:[] },
  /* 陇南市 · 成县/文县/康县/西和/礼县/徽县/两当 */
  { id:'xixia', name:'西狭颂', city:'陇南市', district:'成县', level:'全国重点文保', price:0, rating:4.3, img:'xixia.jpg',
    tags:['东汉摩崖','书法瑰宝'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'陇南市成县',
    desc:'成县鱼窍峡中的东汉摩崖石刻，《西狭颂》与《石门颂》《郙阁颂》并称「汉三颂」，是书法史上的旷世名作。',
    tips:'峡谷幽深、栈道临水，注意防滑；书法爱好者必访。', more:[] },
  { id:'jifengshan', name:'鸡峰山', city:'陇南市', district:'成县', level:'4A', price:0, rating:4.3, img:'jifengshan.jpg',
    tags:['陇南奇山','云海日出'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'陇南市成县',
    desc:'成县境内的陇南名山，峰峦峻秀、林木葱茏，雨后云海翻涌，登顶可俯瞰整个成县盆地。',
    tips:'山路较陡需体力；清晨云海最壮观。', more:[] },
  { id:'wenxian-tianchi', name:'文县天池', city:'陇南市', district:'文县', level:'4A', price:0, rating:4.5, img:'wenxian-tianchi.jpg',
    tags:['高山湖泊','陇南九寨'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'陇南市文县',
    desc:'藏在文县群山之中的高山湖泊，湖水碧蓝深邃，四周原始森林环绕，被誉为陇南的「小九寨」。',
    tips:'山路弯多，自驾注意安全；湖边温差大带外套。', more:[] },
  { id:'yangba', name:'阳坝生态旅游区', city:'陇南市', district:'康县', level:'4A', price:0, rating:4.4, img:'yangba.jpg',
    tags:['茶园风光','陇上江南'], best:'4–10 月', duration:'半天', fee:'以现场为准', address:'陇南市康县',
    desc:'康县最南端的茶乡，群山环抱中茶园层层叠叠，溪水清冽、空气湿润，是名副其实的「陇上江南」。',
    tips:'春季采茶体验最佳；山区多雨带雨具。', more:[] },
  { id:'wanxiahu', name:'晚霞湖', city:'陇南市', district:'西和县', level:'4A', price:0, rating:4.2, img:'wanxiahu.jpg',
    tags:['乞巧文化','湖光山色'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'陇南市西和县',
    desc:'西和县的晚霞湖，湖面开阔、水鸟成群，这里是「中国乞巧文化之乡」，每年七夕前后格外热闹。',
    tips:'傍晚湖景最美；湖边注意防风。', more:[] },
  { id:'dabaozi', name:'大堡子山遗址', city:'陇南市', district:'礼县', level:'全国重点文保', price:0, rating:4.3, img:'dabaozi.jpg',
    tags:['秦人发祥地','西周遗址'], best:'全年', duration:'2 小时', fee:'免费开放', address:'陇南市礼县',
    desc:'礼县大堡子山是秦人早期的都城与墓地所在，出土的大量青铜器揭开了秦帝国崛起前那段尘封的历史。',
    tips:'适合历史爱好者；遗址区请爱护文物。', more:[] },
  { id:'qingniling', name:'青泥岭', city:'陇南市', district:'徽县', level:'免费', price:0, rating:4.0, img:'qingniling.jpg',
    tags:['蜀道遗存','李白诗路'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'陇南市徽县',
    desc:'徽县境内的古蜀道要隘，李白《蜀道难》中「青泥何盘盘」写的就是这里，山道盘旋、云雾缭绕。',
    tips:'古道崎岖注意脚下；适合徒步与怀古。', more:[] },
  { id:'liangdang', name:'两当兵变纪念馆', city:'陇南市', district:'两当县', level:'4A', price:0, rating:4.2, img:'liangdang.jpg',
    tags:['红色记忆','兵变旧址'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'陇南市两当县',
    desc:'两当兵变是甘肃境内重要的武装起义，纪念馆记录着习仲勋等革命先辈在这里发动兵变的历史时刻。',
    tips:'馆内参观请保持庄重；可与云屏三峡顺路。', more:[] },
  /* 临夏州 · 临夏县/康乐/广河/和政/东乡/积石山 */
  { id:'taizishan', name:'太子山', city:'临夏州', district:'临夏县', level:'自然保护区', price:0, rating:4.2, img:'taizishan.jpg',
    tags:['高山草甸','洮河源区'], best:'6–9 月', duration:'半天', fee:'免费开放', address:'临夏州临夏县',
    desc:'临夏县境内的高山，山势巍峨、草甸辽阔，夏季野花遍地、牛羊成群，是甘南高原的西部门户。',
    tips:'海拔较高注意保暖；适合自驾观景。', more:[] },
  { id:'lianhuashan', name:'莲花山', city:'临夏州', district:'康乐县', level:'4A', price:0, rating:4.3, img:'lianhuashan.jpg',
    tags:['花儿歌会','陇上名山'], best:'6–8 月', duration:'半天', fee:'以现场为准', address:'临夏州康乐县',
    desc:'康乐县的莲花山，山形如莲瓣层叠，每年农历六月的「花儿会」歌潮如海，是洮岷花儿的圣地。',
    tips:'花儿会期间最热闹；山路较陡穿防滑鞋。', more:[] },
  { id:'qijiaping', name:'齐家坪遗址', city:'临夏州', district:'广河县', level:'全国重点文保', price:0, rating:4.0, img:'qijiaping.jpg',
    tags:['齐家文化','青铜时代'], best:'全年', duration:'1 小时', fee:'免费开放', address:'临夏州广河县',
    desc:'广河县的齐家坪是齐家文化的命名地，四千年前的先民在这里留下了精美玉器与青铜器，改写了对西北早期文明的认知。',
    tips:'适合历史爱好者；遗址区请爱护文物。', more:[] },
  { id:'songmingyan', name:'松鸣岩', city:'临夏州', district:'和政县', level:'4A', price:0, rating:4.3, img:'songmingyan.jpg',
    tags:['森林奇观','花儿会场'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'临夏州和政县',
    desc:'和政县的山间胜境，云杉挺拔、岩壁陡峭，山泉与古寺相伴，也是「花儿」传唱的著名场所。',
    tips:'夏季凉爽宜避暑；带孩子注意山路安全。', more:[] },
  { id:'tangwangchuan', name:'唐汪川', city:'临夏州', district:'东乡县', level:'免费', price:0, rating:4.2, img:'tangwangchuan.jpg',
    tags:['杏花之乡','洮河峡谷'], best:'3–4 月花期', duration:'2 小时', fee:'免费开放', address:'临夏州东乡县',
    desc:'洮河边的唐汪川以大接杏闻名，春天杏花如雪漫山遍野，秋天果实累累，是东乡最动人的一幅田园画。',
    tips:'三月下旬花期最美；川里注意行车安全。', more:[] },
  { id:'jishiguan', name:'积石关', city:'临夏州', district:'积石山县', level:'免费', price:0, rating:4.1, img:'jishiguan.jpg',
    tags:['黄河古关','大禹导河'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'临夏州积石山县',
    desc:'积石山县的黄河古关，传说大禹在此「导河积石」，黄河从峡谷奔涌而出，关隘与大河构成壮阔的西北画卷。',
    tips:'河边风大注意安全；可与黄河沿线观景结合。', more:[] },
  /* 甘南州 · 合作/临潭/卓尼/舟曲/玛曲/碌曲 */
  { id:'milarepa', name:'米拉日巴佛阁', city:'甘南州', district:'合作市', level:'4A', price:0, rating:4.5, img:'milarepa.jpg',
    tags:['藏传佛阁','九层天宫'], best:'5–10 月', duration:'2 小时', fee:'以现场为准', address:'甘南州合作市',
    desc:'合作市的九层佛阁，供奉着藏传佛教各派的祖师，金顶在高原阳光下熠熠生辉，是甘南最醒目的地标。',
    tips:'尊重宗教习俗，殿内请勿拍照；海拔较高放慢脚步。', more:[] },
  { id:'yeliguan', name:'冶力关', city:'甘南州', district:'临潭县', level:'4A', price:0, rating:4.5, img:'yeliguan.jpg',
    tags:['山水画廊','森林湖泊'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'甘南州临潭县',
    desc:'临潭县的冶力关，雪山、森林、湖泊与藏寨串成一条风景线，被称作「甘南后花园」，夏天凉爽如春。',
    tips:'夏季避暑最佳；山区天气多变带件外套。', more:[] },
  { id:'dayugou', name:'大峪沟', city:'甘南州', district:'卓尼县', level:'4A', price:0, rating:4.4, img:'dayugou.jpg',
    tags:['峡谷森林','藏寨风光'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'甘南州卓尼县',
    desc:'卓尼县的大峪沟，是一条十余公里长的山谷，森林、溪流、草甸与藏族村寨依次展开，宁静得像世外桃源。',
    tips:'适合徒步与摄影；尊重当地藏寨习俗。', more:[] },
  { id:'lagashan', name:'拉尕山', city:'甘南州', district:'舟曲县', level:'4A', price:0, rating:4.3, img:'lagashan.jpg',
    tags:['藏寨神山','云海梯田'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'甘南州舟曲县',
    desc:'舟曲县的白龙江畔，拉尕山的藏寨依山而建，云海漫过梯田与经幡，是陇南山地里最有仙气的一座神山。',
    tips:'山路弯多注意安全；清晨云海最美。', more:[] },
  { id:'huanghewan', name:'黄河九曲第一湾', city:'甘南州', district:'玛曲县', level:'4A', price:0, rating:4.6, img:'huanghewan.jpg',
    tags:['黄河首曲','草原落日'], best:'6–10 月', duration:'2–3 小时', fee:'以现场为准', address:'甘南州玛曲县',
    desc:'黄河在玛曲草原上拐出第一道大弯，夕阳下河水镀成金带，与无边的草原、成群的牛羊构成天地间最辽阔的画面。',
    tips:'日落时分最美；高原风大注意保暖防晒。', more:[] },
  { id:'gahai', name:'尕海湖', city:'甘南州', district:'碌曲县', level:'4A', price:0, rating:4.5, img:'gahai.jpg',
    tags:['高原湖泊','候鸟天堂'], best:'6–9 月', duration:'2 小时', fee:'以现场为准', address:'甘南州碌曲县',
    desc:'碌曲草原上的高原湖泊，水草丰美、候鸟云集，湖水倒映着蓝天白云，是甘南大而安静的一颗蓝宝石。',
    tips:'观鸟请保持距离勿惊扰；高原紫外线强注意防晒。', more:[] },
  { id:'wuquanshan', name:'五泉山公园', city:'兰州市', district:'城关区', level:'4A', price:0, rating:4.5, img:'wuquanshan.jpg',
    tags:['名泉古刹','城市公园'], best:'全年', duration:'2 小时', fee:'免费开放', address:'兰州市城关区五泉南路',
    desc:'城关区南面的老牌公园，因山间五眼清泉得名，明清古建依山而列，登顶可俯瞰兰州城区。',
    tips:'清晨本地人晨练多，氛围悠闲；上山台阶较多穿舒适的鞋。', more:[] },
  { id:'guanshan-park', name:'关山森林公园', city:'兰州市', district:'西固区', level:'3A', price:0, rating:4.2, img:'guanshan-park.jpg',
    tags:['城市森林','登高'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'兰州市西固区',
    desc:'西固区东南的天然林区，松林茂密、空气清新，是兰州人周末避暑徒步的后花园。',
    tips:'林区路窄弯多自驾慢行；防火季节请勿用火。', more:[] },
  { id:'sanjangkou', name:'达川三江口', city:'兰州市', district:'西固区', level:'免费', price:0, rating:4.1, img:'sanjangkou.jpg',
    tags:['黄河湿地','芦苇水乡'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'兰州市西固区达川镇',
    desc:'湟水与庄浪河在此汇入黄河，河滩上芦苇连片、水鸟成群，是兰州少见的湿地田园。',
    tips:'傍晚光线最好；河边滩涂注意脚下安全。', more:[] },
  { id:'renshoushan', name:'仁寿山公园', city:'兰州市', district:'安宁区', level:'3A', price:0, rating:4.3, img:'renshoushan.jpg',
    tags:['桃林花海','登高'], best:'4–5 月,8–9 月', duration:'2 小时', fee:'免费开放', address:'兰州市安宁区',
    desc:'安宁区的老牌山地公园，春天桃花遍野，山顶亭台可远眺黄河与城区，是赏花的首选地。',
    tips:'桃花季人多建议错峰；山上风大注意保暖。', more:[] },
  { id:'tianfushagong', name:'天斧沙宫', city:'兰州市', district:'安宁区', level:'免费', price:0, rating:4.2, img:'tianfushagong.jpg',
    tags:['丹霞土林','自然奇观'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市安宁区大沙沟',
    desc:'黄土与红砂岩经风蚀水切形成的天然「宫殿群」，沟壑层叠如斧劈刀削，是兰州近郊的地质奇观。',
    tips:'沟内未完全开发注意安全；日落前半小时最美。', more:[] },
  { id:'yaojie', name:'窑街古镇', city:'兰州市', district:'红古区', level:'免费', price:0, rating:4.0, img:'yaojie.jpg',
    tags:['工矿记忆','古镇'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'兰州市红古区窑街',
    desc:'因煤而兴的老工矿区，老街道与工业遗迹保留着西北小城的年代感，是了解兰州工业往事的一扇窗。',
    tips:'可与海石湾串联游览；部分厂区不对外开放。', more:[] },
  { id:'huangshuihe', name:'湟水河湿地', city:'兰州市', district:'红古区', level:'免费', price:0, rating:4.0, img:'huangshuihe.jpg',
    tags:['河谷湿地','骑行'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市红古区海石湾',
    desc:'湟水河穿红古而过，沿岸湿地与滨河步道是市民散步骑行的地方，也是候鸟歇脚的中转站。',
    tips:'适合傍晚散步；注意防晒补水。', more:[] },
  { id:'tuluogou', name:'吐鲁沟国家森林公园', city:'兰州市', district:'永登县', level:'4A', price:0, rating:4.5, img:'tuluogou.jpg',
    tags:['原始森林','峡谷溪流'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'兰州市永登县连城镇',
    desc:'祁连山东麓的原始林区，沟谷幽深、溪水清冽，夏秋两季层林尽染，被称作「兰州的后花园」。',
    tips:'距市区较远建议住一晚；山区昼夜温差大。', more:[] },
  { id:'kushui', name:'苦水丹霞', city:'兰州市', district:'永登县', level:'免费', price:0, rating:4.2, img:'kushui.jpg',
    tags:['丹霞地貌','玫瑰之乡'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'兰州市永登县苦水镇',
    desc:'红色砂砾岩经风化形成的丹霞沟壑，色彩浓烈野性十足，一旁的苦水镇还是著名的玫瑰产地。',
    tips:'丹霞地松软请勿攀爬；5 月可顺路看玫瑰。', more:[] },
  { id:'qinglongshan', name:'青龙山公园', city:'兰州市', district:'永登县', level:'免费', price:0, rating:4.0, img:'qinglongshan.jpg',
    tags:['城市山林','登高'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'兰州市永登县城关',
    desc:'永登县城的青龙山，山顶可俯瞰整座县城与庄浪河谷，是当地人登高纳凉的去处。',
    tips:'早晚散步人多；冬季路面结冰小心。', more:[] },
  { id:'shidongsi', name:'石洞寺', city:'兰州市', district:'皋兰县', level:'免费', price:0, rating:4.0, img:'shidongsi.jpg',
    tags:['古寺','山林'], best:'全年', duration:'1 小时', fee:'免费开放', address:'兰州市皋兰县石洞镇',
    desc:'皋兰县城旁的小山古寺，殿宇清静、香火朴素，登寺可望见县城全景。',
    tips:'尊重宗教场所礼仪；淡季可能不开放。', more:[] },
  { id:'shichuan-wetland', name:'什川黄河湿地', city:'兰州市', district:'皋兰县', level:'免费', price:0, rating:4.1, img:'shichuan-wetland.jpg',
    tags:['黄河湿地','古梨园'], best:'4–10 月', duration:'1–2 小时', fee:'免费开放', address:'兰州市皋兰县什川镇',
    desc:'黄河在什川拐出大河湾，岸边是百年古梨园，春天梨花如雪，秋天果实挂满枝头。',
    tips:'花期在四月中旬；大梨树下别乱攀折。', more:[] },
  { id:'qingcheng', name:'青城古镇', city:'兰州市', district:'榆中县', level:'4A', price:0, rating:4.4, img:'qingcheng.jpg',
    tags:['千年古镇','明清民居'], best:'全年', duration:'半天', fee:'古镇免费，部分院落另收费', address:'兰州市榆中县青城镇',
    desc:'黄河岸边的千年古镇，明清四合院与家祠连成片，水车、古渡口依然留存，是甘肃少见的明清建筑群。',
    tips:'适合慢慢逛；古镇内小吃可尝青城长面。', more:[] },
  { id:'guantaogou', name:'官滩沟', city:'兰州市', district:'榆中县', level:'3A', price:0, rating:4.2, img:'guantaogou.jpg',
    tags:['森林峡谷','避暑'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'兰州市榆中县',
    desc:'兴隆山东侧的森林沟谷，溪水沿谷而下、林荫遮日，夏天是兰州人避暑露营的热门去处。',
    tips:'沟内温度低带外套；雨季注意山洪预警。', more:[] },
  { id:'jyg-museum', name:'嘉峪关长城博物馆', city:'嘉峪关市', district:'雄关区', level:'免费', price:0, rating:4.4, img:'jyg-museum.jpg',
    tags:['长城文化','博物馆'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'嘉峪关市雄关区',
    desc:'国内以长城为主题的专题博物馆，从烽燧、戍卒到丝路邮驿，把河西长城的故事讲得清楚又生动。',
    tips:'周一常闭馆请提前确认；与关城同游顺路。', more:[] },
  { id:'taolai-he', name:'讨赖河大峡谷', city:'嘉峪关市', district:'长城区', level:'免费', price:0, rating:4.4, img:'taolai-he.jpg',
    tags:['戈壁峡谷','地质奇观'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'嘉峪关市长城区',
    desc:'讨赖河在戈壁下切出的深峡，崖壁垂直、地势险峻，长城第一墩正立在峡谷绝壁之上。',
    tips:'崖边无护栏别靠太近；风大注意帽子。', more:[] },
  { id:'fangte', name:'嘉峪关方特丝路神画', city:'嘉峪关市', district:'长城区', level:'4A', price:230, rating:4.5, img:'fangte.jpg',
    tags:['主题乐园','亲子'], best:'全年', duration:'半天', fee:'以现场为准', address:'嘉峪关市长城区',
    desc:'以丝路文化与西域传说为主题的大型乐园，室内项目多，适合带孩子和怕晒的游客。',
    tips:'节假日排队久建议早入园；提前线上购票。', more:[] },
  { id:'zixuan', name:'紫轩葡萄酒庄园', city:'嘉峪关市', district:'镜铁区', level:'4A', price:40, rating:4.3, img:'zixuan.jpg',
    tags:['酒庄','工业旅游'], best:'全年', duration:'2 小时', fee:'以现场为准', address:'嘉峪关市镜铁区',
    desc:'戈壁上的大型葡萄酒庄园，可参观地下酒窖与酿造车间，也能坐下来品一杯河西葡萄酒。',
    tips:'品酒请勿驾车；可带瓶装酒作伴手礼。', more:[] },
  { id:'yingbinhu', name:'迎宾湖旅游园区', city:'嘉峪关市', district:'镜铁区', level:'3A', price:0, rating:4.2, img:'yingbinhu.jpg',
    tags:['城市湖泊','休闲'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'嘉峪关市镜铁区',
    desc:'戈壁钢城中的一片人工湖，湖岸绿树成荫、水鸟栖息，是市民傍晚散步与纳凉的地方。',
    tips:'日落时湖面很好看；可租船但注意安全。', more:[] },
  { id:'jinshuihu', name:'金水湖景区', city:'金昌市', district:'金川区', level:'4A', price:0, rating:4.4, img:'jinshuihu.jpg',
    tags:['城市湖泊','花海'], best:'6–9 月', duration:'2 小时', fee:'免费开放', address:'金昌市金川区',
    desc:'金昌市区北侧的大型湖泊公园，湖面开阔、荷香满塘，夏天紫金花海和湖水相映成趣。',
    tips:'夏季傍晚最舒服；环湖可骑行。', more:[] },
  { id:'jinchuan-mine', name:'金川国家矿山公园', city:'金昌市', district:'金川区', level:'4A', price:0, rating:4.3, img:'jinchuan-mine.jpg',
    tags:['工业遗迹','矿山公园'], best:'全年', duration:'2 小时', fee:'免费开放', address:'金昌市金川区',
    desc:'依托镍矿开采遗址建成的矿山公园，巨大的采坑与工业设备记录着中国镍都的奋斗史。',
    tips:'参观请沿开放路线；矿区风大注意保暖。', more:[] },
  { id:'jinchuan-park', name:'金川公园', city:'金昌市', district:'金川区', level:'免费', price:0, rating:4.1, img:'jinchuan-park.jpg',
    tags:['城市园林','休闲'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'金昌市金川区',
    desc:'金昌的老城公园，湖光亭台、树影浓密，是市区里最日常的一片绿意。',
    tips:'适合带老人孩子散步。', more:[] },
  { id:'beihaizi', name:'北海子湿地公园', city:'金昌市', district:'永昌县', level:'4A', price:0, rating:4.3, img:'beihaizi.jpg',
    tags:['湿地湖泊','古塔'], best:'6–9 月', duration:'2 小时', fee:'免费开放', address:'金昌市永昌县',
    desc:'永昌县城北的湖沼湿地，芦苇青青、水鸟低飞，旁边就是古朴的北海子塔，夏天格外清凉。',
    tips:'清晨观鸟最佳；湖边草深注意防蚊。', more:[] },
  { id:'shengrongsi', name:'圣容寺', city:'金昌市', district:'永昌县', level:'免费', price:0, rating:4.2, img:'shengrongsi.jpg',
    tags:['千年古寺','石窟遗存'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'金昌市永昌县',
    desc:'始建于北魏的河西名刹，背倚御山峡，寺旁崖壁尚存古塔与石窟遗迹，历史气息浓厚。',
    tips:'尊重宗教礼仪；殿内请勿拍照。', more:[] },
  { id:'yongchang-gulou', name:'永昌钟鼓楼', city:'金昌市', district:'永昌县', level:'免费', price:0, rating:4.2, img:'yongchang-gulou.jpg',
    tags:['明代古建','地标'], best:'全年', duration:'1 小时', fee:'免费开放', address:'金昌市永昌县城中心',
    desc:'永昌县城中心的明代楼阁，砖木结构古朴稳重，登上楼檐能望见四街烟火。',
    tips:'楼内楼梯较陡上下当心。', more:[] },
  { id:'yinfenghu', name:'银凤湖公园', city:'白银市', district:'白银区', level:'免费', price:0, rating:4.2, img:'yinfenghu.jpg',
    tags:['城市湖泊','夜景'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'白银市白银区',
    desc:'白银市区中心的人工湖，湖岸步道环绕，夜晚灯光倒映水面，是当地最热闹的休闲地。',
    tips:'夜景比白天更好看。', more:[] },
  { id:'huoyanshan', name:'白银火焰山国家矿山公园', city:'白银市', district:'白银区', level:'3A', price:0, rating:4.2, img:'huoyanshan.jpg',
    tags:['矿山遗址','工业记忆'], best:'全年', duration:'2 小时', fee:'免费开放', address:'白银市白银区',
    desc:'以老矿区遗址为主题的矿山公园，露天矿坑与老设备讲述着「铜城」白银的来路。',
    tips:'注意景区开放范围；可顺道看矿山博物馆。', more:[] },
  { id:'beiwudang', name:'北武当山', city:'白银市', district:'平川区', level:'3A', price:0, rating:4.2, img:'beiwudang.jpg',
    tags:['道教名山','登高'], best:'4–10 月', duration:'半天', fee:'以现场为准', address:'白银市平川区',
    desc:'平川区的道教山场，山势层叠、庙宇依崖而建，登顶能远眺黄河与戈壁丘陵。',
    tips:'山路陡注意脚下；庙会期间人多。', more:[] },
  { id:'dalachi', name:'打拉池会师旧址', city:'白银市', district:'平川区', level:'免费', price:0, rating:4.1, img:'dalachi.jpg',
    tags:['红色旧址','长征'], best:'全年', duration:'1 小时', fee:'免费开放', address:'白银市平川区打拉池',
    desc:'红军长征途中会师休整的重要地点，旧址与纪念设施简朴庄重，是了解长征史的一处节点。',
    tips:'建议配合讲解参观；保持庄重。', more:[] },
  { id:'hasishan', name:'哈思山', city:'白银市', district:'靖远县', level:'免费', price:0, rating:4.1, img:'hasishan.jpg',
    tags:['原始森林','避暑'], best:'6–10 月', duration:'半天', fee:'免费开放', address:'白银市靖远县',
    desc:'靖远北部的天然林山，松柏成林、云雾缭绕，是白银少有的高山避暑地。',
    tips:'山路较远结伴前往；夏季多雨带雨具。', more:[] },
  { id:'wulanshan', name:'乌兰山公园', city:'白银市', district:'靖远县', level:'免费', price:0, rating:4.0, img:'wulanshan.jpg',
    tags:['城市山林','登高'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'白银市靖远县城南',
    desc:'靖远县城南的乌兰山，亭台沿山而上，登高可俯瞰黄河与县城全貌。',
    tips:'傍晚登高视野最佳。', more:[] },
  { id:'changzheng-park', name:'红军长征胜利景园', city:'白银市', district:'会宁县', level:'4A', price:0, rating:4.4, img:'changzheng-park.jpg',
    tags:['红色景区','长征'], best:'全年', duration:'2 小时', fee:'免费开放', address:'白银市会宁县',
    desc:'以长征胜利为主题的大型景园，微缩景观与纪念建筑串起一路长征节点，适合带孩子接受一次历史课。',
    tips:'园区较大穿舒服的鞋；可请讲解。', more:[] },
  { id:'taohuashan', name:'桃花山', city:'白银市', district:'会宁县', level:'3A', price:0, rating:4.2, img:'taohuashan.jpg',
    tags:['古刹山林','登高'], best:'4–10 月', duration:'半天', fee:'以现场为准', address:'白银市会宁县',
    desc:'会宁县城东南的山峦，古寺掩映于林间，每年庙会热闹，登顶可望见会师旧址与县城。',
    tips:'庙会期间交通拥堵。', more:[] },
  { id:'yongtai', name:'永泰古城', city:'白银市', district:'景泰县', level:'4A', price:0, rating:4.4, img:'yongtai.jpg',
    tags:['明代古城','戈壁土城'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'白银市景泰县寺滩乡',
    desc:'明代为戍边而建的土城，城墙、瓮城与城门保存完整，远远望去像戈壁里的一只金龟。',
    tips:'古城内仍有人家居住请勿擅入；风沙大带口罩。', more:[] },
  { id:'shoulushan', name:'寿鹿山', city:'白银市', district:'景泰县', level:'3A', price:0, rating:4.2, img:'shoulushan.jpg',
    tags:['高山森林','避暑'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'白银市景泰县',
    desc:'景泰西部的天然林山，云杉苍翠、夏季凉爽，与黄河石林一山一水风格迥异。',
    tips:'山上气温低带外套。', more:[] },
  { id:'nanguosi', name:'南郭寺', city:'天水市', district:'秦州区', level:'4A', price:0, rating:4.4, img:'nanguosi.jpg',
    tags:['千年古刹','杜甫诗踪'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'天水市秦州区南郊',
    desc:'天水城南的古寺，寺内古柏参天，杜甫流寓秦州时曾在此题诗，是陇右有名的诗踪胜迹。',
    tips:'秋季银杏古柏最佳；殿内勿拍照。', more:[] },
  { id:'yuquanguan', name:'玉泉观', city:'天水市', district:'秦州区', level:'4A', price:0, rating:4.4, img:'yuquanguan.jpg',
    tags:['道教宫观','元代古建'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'天水市秦州区城北',
    desc:'依山而建的道教宫观群，殿宇层叠、古柏森然，山间一泉清冽甘甜，故称玉泉。',
    tips:'上山台阶多；农历庙会人多。', more:[] },
  { id:'hushi', name:'胡氏民居', city:'天水市', district:'秦州区', level:'3A', price:0, rating:4.3, img:'hushi.jpg',
    tags:['明清宅院','民俗'], best:'全年', duration:'1 小时', fee:'以现场为准', address:'天水市秦州区民主路',
    desc:'明代秦州官宦人家的宅院群，院落重重、雕饰精美，是天水古民居的代表。',
    tips:'适合慢看建筑细节。', more:[] },
  { id:'xianrenya', name:'仙人崖', city:'天水市', district:'麦积区', level:'4A', price:75, rating:4.4, img:'xianrenya.jpg',
    tags:['丹霞崖壁','石窟'], best:'4–10 月', duration:'半天', fee:'以现场为准', address:'天水市麦积区',
    desc:'麦积山景区的一部分，丹霞崖壁上凿有窟龛、崖下古寺清幽，山水与石刻相映。',
    tips:'与麦积山可联游；崖下注意落石提示。', more:[] },
  { id:'jingtusi', name:'净土寺', city:'天水市', district:'麦积区', level:'免费', price:0, rating:4.2, img:'jingtusi.jpg',
    tags:['山中古寺','清幽'], best:'全年', duration:'1 小时', fee:'免费开放', address:'天水市麦积区',
    desc:'藏在麦积山谷里的古寺，溪水绕寺、松柏掩映，游人不多，适合安静走一走。',
    tips:'寺院清静请轻声。', more:[] },
  { id:'huashiya', name:'花石崖', city:'天水市', district:'清水县', level:'3A', price:0, rating:4.1, img:'huashiya.jpg',
    tags:['丹霞石崖','森林'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'天水市清水县',
    desc:'清水县的山地景区，赭红石崖上林木丛生，溪谷清凉，夏季是避暑好去处。',
    tips:'山路湿滑注意安全。', more:[] },
  { id:'xuanyuanhu', name:'轩辕湖', city:'天水市', district:'清水县', level:'免费', price:0, rating:4.1, img:'xuanyuanhu.jpg',
    tags:['城市湖景','轩辕文化'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'天水市清水县',
    desc:'清水县城的一泓人工湖，亭桥环绕，因当地相传为轩辕故里而得名。',
    tips:'傍晚散步最宜。', more:[] },
  { id:'fengshan', name:'凤山景区', city:'天水市', district:'秦安县', level:'4A', price:0, rating:4.3, img:'fengshan.jpg',
    tags:['山岳庙宇','登高'], best:'4–10 月', duration:'2–3 小时', fee:'以现场为准', address:'天水市秦安县',
    desc:'秦安县城东南的凤山，松柏苍翠、殿阁依山而筑，登顶可以俯瞰葫芦河与县城。',
    tips:'上山路陡；春季庙会热闹。', more:[] },
  { id:'nvwagong', name:'女娲祠', city:'天水市', district:'秦安县', level:'免费', price:0, rating:4.2, img:'nvwagong.jpg',
    tags:['上古文化','民俗祭祀'], best:'全年', duration:'1 小时', fee:'免费开放', address:'天水市秦安县陇城镇',
    desc:'陇城镇相传为女娲故里，祠庙古朴，每年农历三月有传统祭祀与庙会。',
    tips:'尊重当地民俗。', more:[] },
  { id:'huagaisi', name:'华盖寺石窟', city:'天水市', district:'甘谷县', level:'免费', price:0, rating:4.1, img:'huagaisi.jpg',
    tags:['石窟艺术','古寺'], best:'全年', duration:'1 小时', fee:'免费开放', address:'天水市甘谷县',
    desc:'甘谷县的小型石窟寺，窟龛依崖开凿，造像与壁画保留着明清时期的样貌。',
    tips:'山路较窄；窟内勿触摸。', more:[] },
  { id:'gupo', name:'古坡草原', city:'天水市', district:'甘谷县', level:'3A', price:0, rating:4.2, img:'gupo.jpg',
    tags:['高山草原','避暑'], best:'6–9 月', duration:'半天', fee:'以现场为准', address:'天水市甘谷县古坡镇',
    desc:'甘谷南部的高山草甸，夏季绿草如茵、凉风习习，是陇东南少见的草原风光。',
    tips:'高原天气多变带外套。', more:[] },
  { id:'mutisi', name:'木梯寺石窟', city:'天水市', district:'武山县', level:'4A', price:0, rating:4.3, img:'mutisi.jpg',
    tags:['石窟寺','崖壁造像'], best:'全年', duration:'2 小时', fee:'以现场为准', address:'天水市武山县',
    desc:'开凿于崖壁之上的石窟寺，因昔年入寺需攀木梯得名，造像精美，是全国重点文物保护单位。',
    tips:'登寺栈道小心；窟内禁止拍照。', more:[] },
  { id:'wushan-wenquan', name:'武山温泉', city:'天水市', district:'武山县', level:'3A', price:0, rating:4.2, img:'wushan-wenquan.jpg',
    tags:['温泉康养','休闲'], best:'全年', duration:'半天', fee:'以现场为准', address:'天水市武山县',
    desc:'武山县地热资源丰富，温泉水质清冽，冬泡暖汤、夏可避暑，是陇东南的老牌疗养地。',
    tips:'泡汤别过久；旺季提前订房。', more:[] },
  { id:'huixiangyuan', name:'张家川回乡风情园', city:'天水市', district:'张家川县', level:'3A', price:0, rating:4.1, img:'huixiangyuan.jpg',
    tags:['民族风情','园林'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'天水市张家川县',
    desc:'展示回族民俗与建筑风情的文化园区，礼拜殿、民居院落与手工艺展陈别具特色。',
    tips:'尊重民族习俗，着装得体。', more:[] },
  { id:'pingan-caoyuan', name:'平安草原', city:'天水市', district:'张家川县', level:'免费', price:0, rating:4.1, img:'pingan-caoyuan.jpg',
    tags:['高山草甸','放牧'], best:'6–9 月', duration:'半天', fee:'免费开放', address:'天水市张家川县平安乡',
    desc:'关山梁上的天然草场，牛羊散落、风起草浪，夏天来避暑看云最舒服。',
    tips:'自驾路况一般慢行；早晚凉。', more:[] },
  { id:'wuwei-wenmiao', name:'武威文庙', city:'武威市', district:'凉州区', level:'4A', price:0, rating:4.5, img:'wuwei-wenmiao.jpg',
    tags:['西北学宫','碑刻'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'武威市凉州区崇文街',
    desc:'始建于明代的文庙建筑群，规模宏大、匾额林立，被誉为「陇右学宫之冠」，藏有大量历代碑刻。',
    tips:'考试季常有学子来祈愿；请爱护古建。', more:[] },
  { id:'baitasi', name:'白塔寺', city:'武威市', district:'凉州区', level:'4A', price:0, rating:4.4, img:'baitasi.jpg',
    tags:['藏传佛教','历史遗址'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'武威市凉州区武南镇',
    desc:'元代西藏与中原会盟之地，寺内白塔高耸，是研究藏汉关系与河西佛教的重要遗址。',
    tips:'请尊重宗教场所；风大注意防晒。', more:[] },
  { id:'ruianbao', name:'瑞安堡', city:'武威市', district:'民勤县', level:'4A', price:0, rating:4.4, img:'ruianbao.jpg',
    tags:['清代堡寨','民居'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'武威市民勤县三雷镇',
    desc:'民国时期修建的私家堡寨，高墙深院、防御与居住合一，是河西走廊少见的大型堡式民居。',
    tips:'堡内通道多，跟指示游览。', more:[] },
  { id:'qingtuhu', name:'青土湖', city:'武威市', district:'民勤县', level:'免费', price:0, rating:4.3, img:'qingtuhu.jpg',
    tags:['沙漠湖泊','生态治理'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'武威市民勤县',
    desc:'曾经干涸的沙漠湖泊，经生态治理重新蓄水，芦苇与水面在沙海中重现，是治沙成效的见证。',
    tips:'沙漠边缘注意防晒补水。', more:[] },
  { id:'gulang-zhanyi', name:'古浪战役纪念馆', city:'武威市', district:'古浪县', level:'免费', price:0, rating:4.3, img:'gulang-zhanyi.jpg',
    tags:['红色纪念','西路军'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'武威市古浪县',
    desc:'纪念西路军在古浪浴血奋战的专题纪念馆，展陈详实，园区庄严肃穆。',
    tips:'周一可能闭馆；保持安静。', more:[] },
  { id:'babusha', name:'八步沙林场', city:'武威市', district:'古浪县', level:'免费', price:0, rating:4.5, img:'babusha.jpg',
    tags:['治沙典范','林场'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'武威市古浪县土门镇',
    desc:'几代人接力治沙造出的绿色屏障，如今林带绵延、沙丘被锁，是「绿水青山」最生动的现场。',
    tips:'参观林场请爱护林木。', more:[] },
  { id:'maya-xueshan', name:'马牙雪山', city:'武威市', district:'天祝县', level:'免费', price:0, rating:4.4, img:'maya-xueshan.jpg',
    tags:['雪山','高原湖泊'], best:'6–10 月', duration:'半天', fee:'免费开放', address:'武威市天祝县',
    desc:'天祝县的高寒雪山，山顶积雪如马牙，山下草原与湖泊铺开，是自驾路上的壮阔风景。',
    tips:'高海拔注意保暖防高反；结伴前往。', more:[] },
  { id:'zhuaxisulong', name:'抓喜秀龙草原', city:'武威市', district:'天祝县', level:'免费', price:0, rating:4.3, img:'zhuaxisulong.jpg',
    tags:['草原','避暑'], best:'6–9 月', duration:'半天', fee:'免费开放', address:'武威市天祝县抓喜秀龙乡',
    desc:'祁连山北麓的高原草场，夏季野花遍地、牦牛成群，是兰州武威周边极好的避暑草原。',
    tips:'早晚温差大；尊重牧民草场。', more:[] },
  { id:'liyuankou', name:'梨园口战役纪念馆', city:'张掖市', district:'临泽县', level:'免费', price:0, rating:4.2, img:'liyuankou.jpg',
    tags:['红色纪念','西路军'], best:'全年', duration:'1 小时', fee:'免费开放', address:'张掖市临泽县',
    desc:'西路军在梨园口血战突围的纪念地，纪念碑与展馆简朴肃穆，紧邻丹霞景区，可顺路一访。',
    tips:'配合讲解更能理解历史；保持安静。', more:[] },
  { id:'luotuocheng', name:'骆驼城古遗址', city:'张掖市', district:'高台县', level:'3A', price:0, rating:4.3, img:'luotuocheng.jpg',
    tags:['汉唐古城','丝路遗址'], best:'4–10 月', duration:'1–2 小时', fee:'以现场为准', address:'张掖市高台县骆驼城镇',
    desc:'汉代至唐代的城池遗址，夯土城墙在戈壁上蜿蜒，曾是河西走廊重要的屯田与军镇。',
    tips:'遗址内勿攀爬取土；风大注意防晒。', more:[] },
  { id:'yanzhishan', name:'焉支山', city:'张掖市', district:'山丹县', level:'4A', price:0, rating:4.4, img:'yanzhishan.jpg',
    tags:['祁连名山','森林'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'张掖市山丹县',
    desc:'祁连山北麓的名山，松林苍翠、夏季清凉，古来便是河西的避暑胜地与兵家要地。',
    tips:'山上气温低带外套；徒步穿防滑鞋。', more:[] },
  { id:'shandan-dafosi', name:'山丹大佛寺', city:'张掖市', district:'山丹县', level:'3A', price:0, rating:4.3, img:'shandan-dafosi.jpg',
    tags:['古寺','室内大佛'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'张掖市山丹县',
    desc:'寺内供奉着一尊巨大的坐佛，殿宇古朴，是河西走廊上香火悠久的古刹。',
    tips:'殿内请勿拍照；尊重宗教礼仪。', more:[] },
  { id:'haichaoba', name:'海潮坝森林公园', city:'张掖市', district:'民乐县', level:'3A', price:0, rating:4.3, img:'haichaoba.jpg',
    tags:['原始森林','溪流'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'张掖市民乐县',
    desc:'祁连山中的林区，云杉成片、溪水清冷，夏天来此避暑，秋天满山金黄。',
    tips:'林区天气多变；注意防火。', more:[] },
  { id:'yuantongsi', name:'圆通寺塔', city:'张掖市', district:'民乐县', level:'免费', price:0, rating:4.1, img:'yuantongsi.jpg',
    tags:['明代古塔','古建'], best:'全年', duration:'1 小时', fee:'免费开放', address:'张掖市民乐县',
    desc:'明代留存的覆钵式古塔，造型敦厚古朴，是陇上少见的塔式建筑，全国重点文物保护单位。',
    tips:'塔旁请勿刻画；周边较空旷注意防晒。', more:[] },
  { id:'wenshusi', name:'文殊寺石窟', city:'张掖市', district:'肃南县', level:'3A', price:0, rating:4.3, img:'wenshusi.jpg',
    tags:['石窟寺','祁连山'], best:'5–10 月', duration:'2 小时', fee:'以现场为准', address:'张掖市肃南县祁丰区',
    desc:'祁连山深处的石窟寺群，窟龛依崖而凿，山色苍茫，兼具石窟艺术与高原风光。',
    tips:'山路较远结伴而行；窟内勿拍照。', more:[] },
  { id:'liuhu', name:'柳湖公园', city:'平凉市', district:'崆峒区', level:'免费', price:0, rating:4.3, img:'liuhu.jpg',
    tags:['古湖园林','城市公园'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'平凉市崆峒区',
    desc:'平凉城中的老公园，湖水柳荫、亭台错落，相传北宋时已开湖植柳，是市民最熟悉的一片清凉。',
    tips:'春天柳色最好；适合散步。', more:[] },
  { id:'kongtong-guzhen', name:'崆峒古镇', city:'平凉市', district:'崆峒区', level:'免费', price:0, rating:4.1, img:'kongtong-guzhen.jpg',
    tags:['仿古街区','民俗'], best:'全年', duration:'2 小时', fee:'免费开放', address:'平凉市崆峒区',
    desc:'崆峒山下的仿古街区，青砖灰瓦、店铺林立，可以尝一口平凉羊肉泡与静宁烧鸡。',
    tips:'傍晚上灯后好看；节假日人多。', more:[] },
  { id:'tianjiagou', name:'田家沟生态风景区', city:'平凉市', district:'泾川县', level:'3A', price:0, rating:4.2, img:'tianjiagou.jpg',
    tags:['水土保持','生态沟'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'平凉市泾川县',
    desc:'黄土高原上治理出的一条生态沟，梯田、林果与池塘层层铺开，是黄土塬上的绿色样本。',
    tips:'夏季采摘季热闹；沟内路况一般。', more:[] },
  { id:'gulingtai', name:'古灵台', city:'平凉市', district:'灵台县', level:'免费', price:0, rating:4.2, img:'gulingtai.jpg',
    tags:['西周遗址','历史名胜'], best:'全年', duration:'1 小时', fee:'免费开放', address:'平凉市灵台县',
    desc:'相传周文王伐密须后筑台祭天之处，历代文人题咏不绝，是灵台县城的文化地标。',
    tips:'与荆山公园可同游。', more:[] },
  { id:'jingshan-lingtai', name:'荆山森林公园', city:'平凉市', district:'灵台县', level:'免费', price:0, rating:4.1, img:'jingshan-lingtai.jpg',
    tags:['城市森林','登高'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'平凉市灵台县',
    desc:'灵台县城南的荆山，松柏成林，登顶可俯瞰县城与达溪河谷。',
    tips:'早晚锻炼的人多。', more:[] },
  { id:'wukangwang', name:'武康王庙', city:'平凉市', district:'崇信县', level:'免费', price:0, rating:4.2, img:'wukangwang.jpg',
    tags:['元代古建','祠庙'], best:'全年', duration:'1 小时', fee:'免费开放', address:'平凉市崇信县',
    desc:'为纪念唐代名将李元谅而建，现存元代大殿古朴雄浑，是全国重点文物保护单位。',
    tips:'古建珍贵请勿触摸；开放时间以现场为准。', more:[] },
  { id:'wulongshan', name:'五龙山', city:'平凉市', district:'崇信县', level:'3A', price:0, rating:4.2, img:'wulongshan.jpg',
    tags:['山林景区','避暑'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'平凉市崇信县',
    desc:'崇信县的山地景区，林木茂密、山泉清冽，崖壁间还留有古建与题刻，夏季凉爽。',
    tips:'山路湿滑注意安全。', more:[] },
  { id:'shuangfengshan', name:'双凤山公园', city:'平凉市', district:'华亭市', level:'免费', price:0, rating:4.1, img:'shuangfengshan.jpg',
    tags:['城市山林','登高'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'平凉市华亭市',
    desc:'华亭城边的山地公园，亭台依山而建，登高可望见关山与整座小城。',
    tips:'早晨空气好；台阶较多。', more:[] },
  { id:'yehuxia', name:'野狐峡', city:'平凉市', district:'华亭市', level:'免费', price:0, rating:4.2, img:'yehuxia.jpg',
    tags:['峡谷奇石','森林'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'平凉市华亭市',
    desc:'关山深处的一段峡谷，石壁夹峙、溪水穿行，幽深清凉，是华亭本地人爱去的小众徒步地。',
    tips:'峡谷内石头湿滑；雨季勿入。', more:[] },
  { id:'zhuanglang-titian', name:'庄浪梯田', city:'平凉市', district:'庄浪县', level:'免费', price:0, rating:4.5, img:'zhuanglang-titian.jpg',
    tags:['人工梯田','大地景观'], best:'4–10 月', duration:'半天', fee:'免费开放', address:'平凉市庄浪县',
    desc:'几十年修成的百万亩梯田，层层叠叠铺满黄土山坡，春夏绿波荡漾、秋天金黄如火。',
    tips:'日出日落光线最好；观景台停车注意安全。', more:[] },
  { id:'chenjiadong', name:'陈家洞石窟', city:'平凉市', district:'庄浪县', level:'免费', price:0, rating:4.2, img:'chenjiadong.jpg',
    tags:['北魏石窟','崖壁造像'], best:'5–10 月', duration:'1 小时', fee:'免费开放', address:'平凉市庄浪县',
    desc:'开凿于北魏至唐的崖壁石窟，造像朴拙浑厚，藏于林谷之中，游人罕至，清静原始。',
    tips:'进山小路窄，穿防滑鞋。', more:[] },
  { id:'jieshipu', name:'界石铺红军长征纪念园', city:'平凉市', district:'静宁县', level:'免费', price:0, rating:4.2, img:'jieshipu.jpg',
    tags:['红色纪念','长征'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'平凉市静宁县界石铺',
    desc:'红军长征途经静宁时的驻扎与休整地，纪念园展陈朴素而详实。',
    tips:'周一可能闭馆；保持庄重。', more:[] },
  { id:'jingning-wenmiao', name:'静宁文庙', city:'平凉市', district:'静宁县', level:'免费', price:0, rating:4.2, img:'jingning-wenmiao.jpg',
    tags:['明代学宫','古建'], best:'全年', duration:'1 小时', fee:'免费开放', address:'平凉市静宁县',
    desc:'保存完整的明代学宫建筑群，大成殿气势沉稳，是静宁文脉的象征。',
    tips:'与成纪文化城可同游。', more:[] },
  { id:'jiuquan-gulou', name:'酒泉鼓楼', city:'酒泉市', district:'肃州区', level:'免费', price:0, rating:4.3, img:'jiuquan-gulou.jpg',
    tags:['明代楼阁','城市地标'], best:'全年', duration:'1 小时', fee:'免费开放', address:'酒泉市肃州区',
    desc:'酒泉老城的中心鼓楼，三层木楼飞檐凌空，四门贯通，夜晚灯光亮起颇为好看。',
    tips:'周边商铺多，注意来往车辆。', more:[] },
  { id:'dafachuang', name:'大法幢寺', city:'酒泉市', district:'肃州区', level:'免费', price:0, rating:4.1, img:'dafachuang.jpg',
    tags:['佛教寺院','清幽'], best:'全年', duration:'1 小时', fee:'免费开放', address:'酒泉市肃州区',
    desc:'酒泉市区的佛教寺院，殿宇整齐、环境清静，是城里人礼佛静心的地方。',
    tips:'尊重宗教礼仪；殿内勿拍照。', more:[] },
  { id:'chijinxia', name:'赤金峡', city:'酒泉市', district:'玉门市', level:'4A', price:0, rating:4.3, img:'chijinxia.jpg',
    tags:['峡谷水库','水利风景区'], best:'5–10 月', duration:'2–3 小时', fee:'以现场为准', address:'酒泉市玉门市赤金镇',
    desc:'峡谷中拦出的一汪碧水，两岸赤壁夹峙，可乘船、漂流，是戈壁上难得的清凉地。',
    tips:'水上项目注意穿救生衣。', more:[] },
  { id:'moshan', name:'魔山地质公园', city:'酒泉市', district:'玉门市', level:'3A', price:0, rating:4.2, img:'moshan.jpg',
    tags:['风蚀地貌','戈壁奇景'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'酒泉市玉门市',
    desc:'风蚀与流水雕刻出的怪石沟壑，形态奇特如魔幻之境，是玉门新晋的地质打卡地。',
    tips:'景区设施较简；结伴前往。', more:[] },
  { id:'tayuansi', name:'塔院寺', city:'酒泉市', district:'金塔县', level:'免费', price:0, rating:4.1, img:'tayuansi.jpg',
    tags:['古寺古塔','清静'], best:'全年', duration:'1 小时', fee:'免费开放', address:'酒泉市金塔县',
    desc:'金塔县的老寺，寺后有古塔一座，林木环绕、环境清幽，也是县名「金塔」的由来之一。',
    tips:'殿内勿拍照。', more:[] },
  { id:'yuanyangchi', name:'鸳鸯池水库', city:'酒泉市', district:'金塔县', level:'免费', price:0, rating:4.1, img:'yuanyangchi.jpg',
    tags:['大漠水库','水鸟'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'酒泉市金塔县',
    desc:'讨赖河下游拦蓄的大型水库，水面浩荡、岸线曲折，秋天胡杨金黄，水鸟成群。',
    tips:'风大注意保暖；勿下水游泳。', more:[] },
  { id:'suoyangcheng', name:'锁阳城遗址', city:'酒泉市', district:'瓜州县', level:'4A', price:0, rating:4.4, img:'suoyangcheng.jpg',
    tags:['汉唐古城','世遗点'], best:'4–10 月', duration:'2 小时', fee:'以现场为准', address:'酒泉市瓜州县桥子乡',
    desc:'丝绸之路上的军镇古城，夯土城墙与角墩在戈壁上依然高大，是丝路申遗的遗产点之一。',
    tips:'遗址内请勿攀爬；戈壁日晒强带足水。', more:[] },
  { id:'dongqianfodong', name:'东千佛洞', city:'酒泉市', district:'瓜州县', level:'免费', price:0, rating:4.2, img:'dongqianfodong.jpg',
    tags:['西夏壁画','石窟'], best:'5–10 月', duration:'1 小时', fee:'免费开放', address:'酒泉市瓜州县',
    desc:'祁连山麓的石窟群，保存着珍贵的西夏壁画，色彩与故事仍清晰可辨。',
    tips:'开放受保护限制；窟内严禁拍照。', more:[] },
  { id:'mengke-bingchuan', name:'透明梦柯冰川', city:'酒泉市', district:'肃北县', level:'免费', price:0, rating:4.4, img:'mengke-bingchuan.jpg',
    tags:['冰川','祁连山'], best:'6–9 月', duration:'半天', fee:'以现场为准', address:'酒泉市肃北县老虎沟',
    desc:'祁连山中的大型山谷冰川，冰塔林在阳光下泛出幽蓝，是探险与摄影爱好者的目标。',
    tips:'海拔高路况差，须专业向导陪同。', more:[] },
  { id:'danghe-xia', name:'党河大峡谷', city:'酒泉市', district:'肃北县', level:'免费', price:0, rating:4.3, img:'danghe-xia.jpg',
    tags:['峡谷','戈壁'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'酒泉市肃北县',
    desc:'党河切割祁连山冲积扇形成的峡谷，崖壁高耸、河道蜿蜒，苍凉而壮阔。',
    tips:'注意汛期与落石；结伴自驾。', more:[] },
  { id:'boluozhuanjing', name:'博罗转井石油小镇', city:'酒泉市', district:'阿克塞县', level:'免费', price:0, rating:4.4, img:'boluozhuanjing.jpg',
    tags:['废弃小镇','影视取景'], best:'全年', duration:'2 小时', fee:'免费开放', address:'酒泉市阿克塞县',
    desc:'因水源搬迁而废弃的老县城，残破的礼堂与街道在戈壁上格外有电影感，多部影片在此取景。',
    tips:'废墟勿擅入危房；带走垃圾。', more:[] },
  { id:'sunganhu', name:'苏干湖', city:'酒泉市', district:'阿克塞县', level:'免费', price:0, rating:4.2, img:'sunganhu.jpg',
    tags:['高原湖泊','候鸟'], best:'6–9 月', duration:'2 小时', fee:'免费开放', address:'酒泉市阿克塞县',
    desc:'高原上的咸水与淡水两片湖泊，芦苇丛生、鸟群起落，是甘肃重要的候鸟繁殖地。',
    tips:'保护区核心区勿入；带望远镜观鸟。', more:[] },
  { id:'qingyang-museum', name:'庆阳博物馆', city:'庆阳市', district:'西峰区', level:'免费', price:0, rating:4.3, img:'qingyang-museum.jpg',
    tags:['历史展陈','民俗'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'庆阳市西峰区',
    desc:'从周先祖农耕到陇东民俗，一馆看懂庆阳的来处，香包与剪纸展区尤其有意思。',
    tips:'周一闭馆请提前确认。', more:[] },
  { id:'xiaokongtong', name:'小崆峒山', city:'庆阳市', district:'西峰区', level:'免费', price:0, rating:4.1, img:'xiaokongtong.jpg',
    tags:['山岳庙宇','登高'], best:'4–10 月', duration:'半天', fee:'免费开放', address:'庆阳市西峰区',
    desc:'西峰区东郊的山地，庙宇依崖而建，松柏苍翠，当地人春游登高爱来此处。',
    tips:'庙会期间人多。', more:[] },
  { id:'qingcheng-gucheng', name:'庆城古城', city:'庆阳市', district:'庆城县', level:'免费', price:0, rating:4.1, img:'qingcheng-gucheng.jpg',
    tags:['千年古城','黄土塬'], best:'全年', duration:'2 小时', fee:'免费开放', address:'庆阳市庆城县',
    desc:'黄土塬上依山临河的老县城，城墙与老街犹存，漫步其间能感受到陇东古城的慢节奏。',
    tips:'部分老巷较窄；可顺路看周祖陵。', more:[] },
  { id:'qibo-guli', name:'岐伯故里文化园', city:'庆阳市', district:'庆城县', level:'免费', price:0, rating:4.1, img:'qibo-guli.jpg',
    tags:['中医文化','纪念园'], best:'全年', duration:'1 小时', fee:'免费开放', address:'庆阳市庆城县',
    desc:'纪念中医鼻祖岐伯的文化园，园区以医典与草药为主题，展陈通俗易懂。',
    tips:'可与周祖陵同游。', more:[] },
  { id:'huanzhou-gucheng', name:'环州故城', city:'庆阳市', district:'环县', level:'3A', price:0, rating:4.2, img:'huanzhou-gucheng.jpg',
    tags:['古城遗址','边塞'], best:'全年', duration:'2 小时', fee:'以现场为准', address:'庆阳市环县',
    desc:'宋代的环州城遗址，夯土残垣在黄土梁上起伏，诉说着宋夏对峙的边塞往事。',
    tips:'遗址未全开发注意安全。', more:[] },
  { id:'donglaoyeshan', name:'东老爷山', city:'庆阳市', district:'环县', level:'免费', price:0, rating:4.2, img:'donglaoyeshan.jpg',
    tags:['道教山场','登高'], best:'4–10 月', duration:'半天', fee:'免费开放', address:'庆阳市环县',
    desc:'环县东部的道教名山，庙宇错落、山势浑厚，登顶可望见无边的黄土梁峁。',
    tips:'山路远结伴前往；庙会日热闹。', more:[] },
  { id:'qinzhi-dao', name:'秦直道遗址', city:'庆阳市', district:'华池县', level:'免费', price:0, rating:4.2, img:'qinzhi-dao.jpg',
    tags:['秦汉古道','历史遗迹'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'庆阳市华池县',
    desc:'秦始皇时期修筑的南北大道，路面遗迹在子午岭林间若隐若现，被称作中国最早的「高速公路」。',
    tips:'林区路难走；请勿挖掘破坏。', more:[] },
  { id:'dafengchuan', name:'大凤川', city:'庆阳市', district:'华池县', level:'免费', price:0, rating:4.2, img:'dafengchuan.jpg',
    tags:['子午岭森林','避暑'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'庆阳市华池县',
    desc:'子午岭深处的林场，溪水潺潺、林荫如盖，抗战时期曾是陕甘宁边区的重要后方。',
    tips:'林区注意防火；带防蚊虫用品。', more:[] },
  { id:'longdong-shike', name:'陇东古石刻艺术博物馆', city:'庆阳市', district:'合水县', level:'免费', price:0, rating:4.2, img:'longdong-shike.jpg',
    tags:['石刻造像','博物馆'], best:'全年', duration:'1 小时', fee:'免费开放', address:'庆阳市合水县',
    desc:'以陇东出土的历代石刻造像为主的专题馆，佛像与碑刻古朴生动。',
    tips:'周一可能闭馆；勿触摸展品。', more:[] },
  { id:'taerwan', name:'塔儿湾石造像塔', city:'庆阳市', district:'合水县', level:'免费', price:0, rating:4.1, img:'taerwan.jpg',
    tags:['宋代石塔','古建'], best:'全年', duration:'1 小时', fee:'免费开放', address:'庆阳市合水县',
    desc:'北宋时期的石造像塔，层层造像镌刻精细，是全国重点文物保护单位。',
    tips:'位置较偏；勿攀爬。', more:[] },
  { id:'huangdi-jingqu', name:'黄帝文化景区', city:'庆阳市', district:'正宁县', level:'3A', price:0, rating:4.2, img:'huangdi-jingqu.jpg',
    tags:['寻根文化','祭祀'], best:'全年', duration:'1–2 小时', fee:'以现场为准', address:'庆阳市正宁县',
    desc:'以轩辕黄帝文化为主题的园区，祭祀广场与展馆依山而建，每年有寻根活动。',
    tips:'尊重祭祀场所礼仪。', more:[] },
  { id:'diaolingguan', name:'调令关森林公园', city:'庆阳市', district:'正宁县', level:'免费', price:0, rating:4.1, img:'diaolingguan.jpg',
    tags:['森林关隘','避暑'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'庆阳市正宁县',
    desc:'子午岭上的古关隘与林区，林海苍茫、夏凉如秋，曾是关中通往陕北的必经关口。',
    tips:'林区路远；防火期为重。', more:[] },
  { id:'ningshousi', name:'凝寿寺塔', city:'庆阳市', district:'宁县', level:'免费', price:0, rating:4.1, img:'ningshousi.jpg',
    tags:['唐宋古塔','古建'], best:'全年', duration:'1 小时', fee:'免费开放', address:'庆阳市宁县',
    desc:'宁县政平村的古塔，砖雕仿木结构，历千年而存，是陇东古塔中的精品。',
    tips:'村道较窄；勿攀爬。', more:[] },
  { id:'wangxiaoxi', name:'王孝锡烈士纪念馆', city:'庆阳市', district:'宁县', level:'免费', price:0, rating:4.1, img:'wangxiaoxi.jpg',
    tags:['红色纪念','英烈'], best:'全年', duration:'1 小时', fee:'免费开放', address:'庆阳市宁县',
    desc:'纪念甘肃早期革命者王孝锡的纪念馆，展陈朴素感人。',
    tips:'保持安静庄重。', more:[] },
  { id:'shikongsi', name:'石空寺石窟', city:'庆阳市', district:'镇原县', level:'免费', price:0, rating:4.2, img:'shikongsi.jpg',
    tags:['石窟寺','壁画'], best:'5–10 月', duration:'1 小时', fee:'免费开放', address:'庆阳市镇原县',
    desc:'开凿于河岸崖壁的石窟寺，现存窟龛与壁画具有较高的艺术价值。',
    tips:'保护性开放；窟内勿拍照。', more:[] },
  { id:'ruhechuan', name:'茹河川', city:'庆阳市', district:'镇原县', level:'免费', price:0, rating:4.1, img:'ruhechuan.jpg',
    tags:['河谷田园','风光'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'庆阳市镇原县',
    desc:'茹河穿镇原而过，河谷两岸塬地开阔、村落点缀，是陇东黄土高原上柔美的一笔。',
    tips:'沿河小路慢行注意安全。', more:[] },
  { id:'yuhu-park', name:'玉湖公园', city:'定西市', district:'安定区', level:'免费', price:0, rating:4.2, img:'yuhu-park.jpg',
    tags:['城市湖景','休闲'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'定西市安定区',
    desc:'定西市区的人工湖公园，湖面平静、岸边绿树成荫，是当地人散步遛弯的日常去处。',
    tips:'傍晚最热闹；夏天可看荷花。', more:[] },
  { id:'chankou', name:'巉口古镇', city:'定西市', district:'安定区', level:'免费', price:0, rating:4.1, img:'chankou.jpg',
    tags:['丝路驿站','古镇'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'定西市安定区巉口镇',
    desc:'古丝路上的重要驿站，镇边留有汉代遗址与古墓群，老街仍透着西北驿镇的沧桑。',
    tips:'可与玉湖公园同游；看遗址勿踩踏。', more:[] },
  { id:'bangluo', name:'榜罗镇会议旧址', city:'定西市', district:'通渭县', level:'免费', price:0, rating:4.3, img:'bangluo.jpg',
    tags:['红色旧址','长征'], best:'全年', duration:'1 小时', fee:'免费开放', address:'定西市通渭县榜罗镇',
    desc:'红军长征在此召开重要会议，确定了落脚陕北的方针，旧址与展馆保存完好。',
    tips:'保持安静；可请讲解员。', more:[] },
  { id:'huajialing', name:'华家岭', city:'定西市', district:'通渭县', level:'免费', price:0, rating:4.2, img:'huajialing.jpg',
    tags:['黄土梁峁','风电场'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'定西市通渭县华家岭',
    desc:'黄土高原上的高山梁，风大云低，一排排风车立在梁峁之上，日落时颇为壮观。',
    tips:'风大注意保暖；路况一般慢行。', more:[] },
  { id:'renshoushan-longxi', name:'仁寿山', city:'定西市', district:'陇西县', level:'免费', price:0, rating:4.2, img:'renshoushan-longxi.jpg',
    tags:['城市山林','登高'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'定西市陇西县',
    desc:'陇西县城南的仁寿山，山上古建错落，登顶可俯瞰渭河与整座古城。',
    tips:'早晚散步人多；春季庙会热闹。', more:[] },
  { id:'weiyuanlou', name:'威远楼', city:'定西市', district:'陇西县', level:'免费', price:0, rating:4.3, img:'weiyuanlou.jpg',
    tags:['明代楼阁','古城地标'], best:'全年', duration:'1 小时', fee:'免费开放', address:'定西市陇西县',
    desc:'陇西古城的明代钟楼，楼基高大、飞檐三重，是陇西千年郡城最醒目的地标。',
    tips:'与李家龙宫可同游。', more:[] },
  { id:'shouyangshan', name:'首阳山', city:'定西市', district:'渭源县', level:'3A', price:0, rating:4.3, img:'shouyangshan.jpg',
    tags:['伯夷叔齐','山林'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'定西市渭源县',
    desc:'相传伯夷叔齐採薇隐居之地，山林茂密、泉溪清冽，也是渭河的源头之一。',
    tips:'山路多穿防滑鞋；林区防火。', more:[] },
  { id:'balingqiao', name:'灞陵桥', city:'定西市', district:'渭源县', level:'免费', price:0, rating:4.3, img:'balingqiao.jpg',
    tags:['古代名桥','木拱桥'], best:'全年', duration:'1 小时', fee:'免费开放', address:'定西市渭源县',
    desc:'明代的木结构拱桥，飞梁横跨渭水，桥上廊阁小巧，被誉为「渭河第一桥」。',
    tips:'桥边拍照注意安全。', more:[] },
  { id:'majiayao', name:'马家窑遗址', city:'定西市', district:'临洮县', level:'免费', price:0, rating:4.4, img:'majiayao.jpg',
    tags:['新石器遗址','彩陶'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'定西市临洮县洮阳镇',
    desc:'马家窑文化的命名地，出土彩陶以纹样繁丽著称，在中国史前考古上占有重要地位。',
    tips:'遗址保护范围请勿挖掘；展馆可细看。', more:[] },
  { id:'xindian', name:'辛店遗址', city:'定西市', district:'临洮县', level:'免费', price:0, rating:4.2, img:'xindian.jpg',
    tags:['辛店文化','史前遗址'], best:'全年', duration:'1 小时', fee:'免费开放', address:'定西市临洮县辛店镇',
    desc:'辛店文化的命名地，洮河岸边的史前聚落遗址，对研究西北青铜时代意义重大。',
    tips:'遗址较分散；建议先看说明牌。', more:[] },
  { id:'yanjing', name:'盐井古镇', city:'定西市', district:'漳县', level:'免费', price:0, rating:4.2, img:'yanjing.jpg',
    tags:['盐井古街','井盐文化'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'定西市漳县盐井镇',
    desc:'延续千年的井盐产地，老街上有盐坊与古井，能看看传统熬盐的老手艺。',
    tips:'老街较旧注意脚下；产区勿擅入。', more:[] },
  { id:'langdutan', name:'狼渡滩草原', city:'定西市', district:'岷县', level:'免费', price:0, rating:4.3, img:'langdutan.jpg',
    tags:['高山草甸','避暑'], best:'6–9 月', duration:'半天', fee:'免费开放', address:'定西市岷县',
    desc:'岷县东南的高山草甸，夏季绿草如毡、溪流蜿蜒，是定西难得的一片清凉草原。',
    tips:'天气多变带外套；尊重牧民草场。', more:[] },
  { id:'erlangshan', name:'二郎山', city:'定西市', district:'岷县', level:'免费', price:0, rating:4.1, img:'erlangshan.jpg',
    tags:['城市山林','庙宇'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'定西市岷县城南',
    desc:'岷县城南的二郎山，庙宇依山而建，登高可望见洮河与当归田畴。',
    tips:'庙会期间人多。', more:[] },
  { id:'wufengshan', name:'五凤山', city:'陇南市', district:'武都区', level:'3A', price:0, rating:4.2, img:'wufengshan.jpg',
    tags:['山岳森林','登高'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'陇南市武都区',
    desc:'武都城北的山地景区，林木葱郁、山花烂漫，是俯瞰白龙江谷地的好位置。',
    tips:'上山路弯多慢行。', more:[] },
  { id:'yuhe', name:'裕河自然保护区', city:'陇南市', district:'武都区', level:'免费', price:0, rating:4.3, img:'yuhe.jpg',
    tags:['原始森林','金丝猴'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'陇南市武都区裕河镇',
    desc:'秦岭南麓的原始林区，溪谷幽深，是金丝猴、大熊猫的栖息地之一，被称为「天然氧吧」。',
    tips:'保护区请沿步道走；雨林湿滑。', more:[] },
  { id:'dushaoling-ci', name:'杜少陵祠', city:'陇南市', district:'成县', level:'免费', price:0, rating:4.2, img:'dushaoling-ci.jpg',
    tags:['杜甫祠堂','古建'], best:'全年', duration:'1 小时', fee:'免费开放', address:'陇南市成县',
    desc:'纪念杜甫寓居同谷的祠堂，庭院清幽、碑刻数通，是陇南重要的文学纪念地。',
    tips:'与西狭颂可同游。', more:[] },
  { id:'bikou', name:'碧口古镇', city:'陇南市', district:'文县', level:'免费', price:0, rating:4.3, img:'bikou.jpg',
    tags:['白龙江畔','陇上江南'], best:'全年', duration:'2 小时', fee:'免费开放', address:'陇南市文县碧口镇',
    desc:'白龙江边的老码头古镇，青瓦木楼、江水碧绿，气候湿润，是甘肃少有的「江南」景象。',
    tips:'可顺路去文县天池；夏季多雨。', more:[] },
  { id:'baima', name:'白马藏乡', city:'陇南市', district:'文县', level:'免费', price:0, rating:4.3, img:'baima.jpg',
    tags:['民族村寨','风情'], best:'全年', duration:'半天', fee:'以现场为准', address:'陇南市文县铁楼乡',
    desc:'白马人的聚居地，独特的服饰、傩舞与池哥昼仪式保留至今，是活的民族风情博物馆。',
    tips:'进入村寨请尊重习俗；活动日提前问询。', more:[] },
  { id:'hadapu', name:'哈达铺红军长征纪念馆', city:'陇南市', district:'宕昌县', level:'免费', price:0, rating:4.5, img:'hadapu.jpg',
    tags:['红色圣地','长征'], best:'全年', duration:'2 小时', fee:'免费开放', address:'陇南市宕昌县哈达铺镇',
    desc:'红军长征在此休整，从报纸上得知陕北有红军，被誉为长征的「加油站」。',
    tips:'可请讲解；保持庄重。', more:[] },
  { id:'dangchang-gucheng', name:'宕昌古城', city:'陇南市', district:'宕昌县', level:'免费', price:0, rating:4.1, img:'dangchang-gucheng.jpg',
    tags:['古羌城','老街道'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'陇南市宕昌县',
    desc:'古羌人聚居的老城，城墙与街巷尚存，夜晚灯火亮起，山城气息浓郁。',
    tips:'可顺游官鹅沟。', more:[] },
  { id:'huaqiao', name:'花桥村', city:'陇南市', district:'康县', level:'3A', price:0, rating:4.3, img:'huaqiao.jpg',
    tags:['美丽乡村','田园'], best:'全年', duration:'半天', fee:'免费开放', address:'陇南市康县花桥村',
    desc:'陇南的美丽乡村样本，白墙黛瓦、茶园绿树，村中有溪流古树，适合慢下来住一晚。',
    tips:'周末人多建议提前订民宿。', more:[] },
  { id:'baiyunshan-kangxian', name:'白云山森林公园', city:'陇南市', district:'康县', level:'免费', price:0, rating:4.2, img:'baiyunshan-kangxian.jpg',
    tags:['城市森林','登高'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'陇南市康县',
    desc:'康县城南的白云山，松林茂密、空气清甜，登高可俯瞰山间小城。',
    tips:'夏季避暑好；雨天路滑。', more:[] },
  { id:'yunhuashan', name:'云华山', city:'陇南市', district:'西和县', level:'免费', price:0, rating:4.2, img:'yunhuashan.jpg',
    tags:['险峻山岳','庙宇'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'陇南市西和县',
    desc:'西和县的山岳胜景，峰峦陡峭、古寺悬于崖壁，登临颇有几分险趣。',
    tips:'山路陡峭注意安全；恐高慎行。', more:[] },
  { id:'chouchishan', name:'仇池山', city:'陇南市', district:'西和县', level:'免费', price:0, rating:4.2, img:'chouchishan.jpg',
    tags:['古国遗址','险峰'], best:'5–10 月', duration:'2 小时', fee:'免费开放', address:'陇南市西和县',
    desc:'相传上古仇池国所在，四面陡绝、山顶平阔，可耕可守，是陇南最神秘的古山之一。',
    tips:'上山路窄，结伴前往。', more:[] },
  { id:'qishanbao', name:'祁山堡', city:'陇南市', district:'礼县', level:'免费', price:0, rating:4.3, img:'qishanbao.jpg',
    tags:['三国古战场','祁山'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'陇南市礼县祁山镇',
    desc:'诸葛亮六出祁山的古战场，孤峰突起、堡寨扼守要道，登临可怀想三国风云。',
    tips:'与秦文化博物馆可同游。', more:[] },
  { id:'qin-museum', name:'甘肃秦文化博物馆', city:'陇南市', district:'礼县', level:'免费', price:0, rating:4.4, img:'qin-museum.jpg',
    tags:['秦汉文物','博物馆'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'陇南市礼县',
    desc:'礼县是秦人早期都邑所在，馆内青铜礼器与车马遗存精美，讲清了「秦从哪里来」。',
    tips:'周一闭馆；可请讲解。', more:[] },
  { id:'santan', name:'三滩风景区', city:'陇南市', district:'徽县', level:'3A', price:0, rating:4.2, img:'santan.jpg',
    tags:['高山草甸','森林'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'陇南市徽县',
    desc:'徽县南部的林区草甸，夏秋凉爽，森林与草滩相间，是陇南少有的高山牧场风光。',
    tips:'山路远结伴自驾；带外套。', more:[] },
  { id:'tianhe', name:'田河古银杏', city:'陇南市', district:'徽县', level:'免费', price:0, rating:4.3, img:'tianhe.jpg',
    tags:['千年银杏','古村落'], best:'10–11 月', duration:'2 小时', fee:'免费开放', address:'陇南市徽县嘉陵镇',
    desc:'村里成片的古银杏树，深秋满树金黄铺满古巷，是陇南最美的秋色之一。',
    tips:'银杏季在十一月中下旬；勿攀折。', more:[] },
  { id:'yunping', name:'云屏三峡', city:'陇南市', district:'两当县', level:'3A', price:0, rating:4.3, img:'yunping.jpg',
    tags:['峡谷','森林'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'陇南市两当县',
    desc:'嘉陵江支流切出的峡谷群，山高林密、溪水碧透，有「陇上小三峡」之称。',
    tips:'峡谷内凉爽；雨季注意安全。', more:[] },
  { id:'heihe-xia', name:'黑河峡谷', city:'陇南市', district:'两当县', level:'免费', price:0, rating:4.2, img:'heihe-xia.jpg',
    tags:['峡谷溪流','原始林'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'陇南市两当县',
    desc:'黑河穿行于秦岭山地之间，峡谷幽深、水清见底，是两当人夏天的避暑地。',
    tips:'路况较原生态；结伴前往。', more:[] },
  { id:'donggongguan', name:'东公馆', city:'临夏州', district:'临夏市', level:'免费', price:0, rating:4.3, img:'donggongguan.jpg',
    tags:['民国宅院','砖雕'], best:'全年', duration:'1 小时', fee:'免费开放', address:'临夏州临夏市',
    desc:'民国时期的私人宅院，砖雕木雕极其精美，是河州砖雕艺术的集中展示。',
    tips:'室内请勿触摸；适合细看雕刻。', more:[] },
  { id:'hongyuan', name:'红园', city:'临夏州', district:'临夏市', level:'免费', price:0, rating:4.3, img:'hongyuan.jpg',
    tags:['古典园林','砖雕'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'临夏州临夏市',
    desc:'临夏的老园林，亭台水榭与砖雕照壁相映，园中花木扶疏，是河州园林的代表。',
    tips:'与八坊十三巷可同游。', more:[] },
  { id:'daxiahe', name:'大夏河风情线', city:'临夏州', district:'临夏县', level:'免费', price:0, rating:4.1, img:'daxiahe.jpg',
    tags:['滨河风光','骑行'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'临夏州临夏县',
    desc:'大夏河沿岸的滨河景观带，水面宽阔、绿道延伸，傍晚散步与骑行都很惬意。',
    tips:'汛期勿近水边。', more:[] },
  { id:'beiyuan', name:'北塬现代农业园', city:'临夏州', district:'临夏县', level:'免费', price:0, rating:4.1, img:'beiyuan.jpg',
    tags:['田园采摘','花海'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'临夏州临夏县北塬',
    desc:'黄土塬上的现代农业园区，花田、果园与大棚连片，夏秋可采摘赏花。',
    tips:'采摘按斤计费；注意防晒。', more:[] },
  { id:'yanzhihu', name:'胭脂湖', city:'临夏州', district:'康乐县', level:'免费', price:0, rating:4.2, img:'yanzhihu.jpg',
    tags:['城市湖景','花海'], best:'5–10 月', duration:'1–2 小时', fee:'免费开放', address:'临夏州康乐县',
    desc:'康乐县城的湖泊公园，湖面倒映青山，夏季花海环绕，是当地最喜爱的休闲地。',
    tips:'傍晚光线好。', more:[] },
  { id:'yaoshuixia', name:'药水峡', city:'临夏州', district:'康乐县', level:'3A', price:0, rating:4.3, img:'yaoshuixia.jpg',
    tags:['峡谷森林','避暑'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'临夏州康乐县',
    desc:'莲花山下的峡谷景区，林木苍翠、溪瀑相连，夏天清凉，秋天层林尽染。',
    tips:'峡谷湿滑穿防滑鞋。', more:[] },
  { id:'liujiaxia', name:'刘家峡水库', city:'临夏州', district:'永靖县', level:'3A', price:0, rating:4.5, img:'liujiaxia.jpg',
    tags:['高峡平湖','黄河'], best:'4–10 月', duration:'半天', fee:'以现场为准', address:'临夏州永靖县',
    desc:'黄河上游的大型水库，碧水映着赭红山峦，乘船可看炳灵寺石林与水库风光。',
    tips:'乘船注意安全；提前问班次。', more:[] },
  { id:'taijidao', name:'太极岛', city:'临夏州', district:'永靖县', level:'免费', price:0, rating:4.3, img:'taijidao.jpg',
    tags:['黄河湿地','候鸟'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'临夏州永靖县',
    desc:'黄河在这里绕出太极般的弯道，岛上芦苇湿地成片、候鸟翔集，安静又清新。',
    tips:'观鸟带望远镜；湿地勿深入。', more:[] },
  { id:'qijia-museum', name:'齐家文化博物馆', city:'临夏州', district:'广河县', level:'免费', price:0, rating:4.3, img:'qijia-museum.jpg',
    tags:['齐家文化','史前玉器'], best:'全年', duration:'1 小时', fee:'免费开放', address:'临夏州广河县',
    desc:'展示齐家文化玉器、陶器与铜器的专题馆，齐家坪遗址正位于广河，是研究中国早期国家的重要窗口。',
    tips:'周一闭馆；勿触摸展柜。', more:[] },
  { id:'banshan', name:'半山遗址', city:'临夏州', district:'广河县', level:'免费', price:0, rating:4.2, img:'banshan.jpg',
    tags:['半山文化','史前遗址'], best:'全年', duration:'1 小时', fee:'免费开放', address:'临夏州广河县',
    desc:'半山类型的命名地，出土彩陶纹样粗犷有力，是马家窑文化晚期的重要遗址。',
    tips:'遗址在田野间，注意保护。', more:[] },
  { id:'huashi-museum', name:'和政古动物化石博物馆', city:'临夏州', district:'和政县', level:'免费', price:0, rating:4.5, img:'huashi-museum.jpg',
    tags:['古动物化石','博物馆'], best:'全年', duration:'2 小时', fee:'免费开放', address:'临夏州和政县',
    desc:'馆藏大量铲齿象、三趾马等古动物化石，被誉为「东方古动物化石之乡」的窗口。',
    tips:'周一闭馆；适合带孩子。', more:[] },
  { id:'hualin', name:'桦林地质公园', city:'临夏州', district:'和政县', level:'4A', price:0, rating:4.4, img:'hualin.jpg',
    tags:['丹霞地貌','化石产地'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'临夏州和政县',
    desc:'红色岩层与丹霞沟壑交错，是兼具地貌观赏与化石科考价值的地质公园。',
    tips:'沿步道游览；勿采化石。', more:[] },
  { id:'bulenggou', name:'布楞沟村', city:'临夏州', district:'东乡县', level:'免费', price:0, rating:4.3, img:'bulenggou.jpg',
    tags:['脱贫攻坚','山村新貌'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'临夏州东乡县',
    desc:'昔日的干旱山村如今路通水通，村史馆讲述着脱贫故事，是了解陇原乡村变化的现场。',
    tips:'进村请尊重村民生活。', more:[] },
  { id:'fenghuangshan-dongxiang', name:'凤凰山公园', city:'临夏州', district:'东乡县', level:'免费', price:0, rating:4.1, img:'fenghuangshan-dongxiang.jpg',
    tags:['山城登高','俯瞰'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'临夏州东乡县',
    desc:'东乡县城的山地公园，登高可俯瞰黄土山梁上层层叠叠的梯田与村落。',
    tips:'风大注意保暖。', more:[] },
  { id:'dahejia', name:'大河家', city:'临夏州', district:'积石山县', level:'免费', price:0, rating:4.2, img:'dahejia.jpg',
    tags:['黄河古渡','保安族'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'临夏州积石山县大河家镇',
    desc:'黄河边的古老渡口，也是保安族的聚居地，可以看民族风情与黄河峡谷。',
    tips:'河边注意安全；尊重民族习俗。', more:[] },
  { id:'jishixia', name:'积石峡', city:'临夏州', district:'积石山县', level:'免费', price:0, rating:4.2, img:'jishixia.jpg',
    tags:['黄河峡谷','水电工程'], best:'4–10 月', duration:'2 小时', fee:'免费开放', address:'临夏州积石山县',
    desc:'黄河切出的深峡，两岸石壁陡立、河水湍急，是黄河上游最具力量感的一段。',
    tips:'峡谷边无护栏；勿靠近急流。', more:[] },
  { id:'dangzhou', name:'当周草原', city:'甘南州', district:'合作市', level:'免费', price:0, rating:4.3, img:'dangzhou.jpg',
    tags:['城市草原','策马'], best:'5–10 月', duration:'半天', fee:'免费开放', address:'甘南州合作市',
    desc:'合作市郊的高原草甸，草坡平缓、帐房点点，夏天来骑马看云，离城不过几公里。',
    tips:'草原早晚凉；骑马先谈价。', more:[] },
  { id:'gannan-museum', name:'甘南州博物馆', city:'甘南州', district:'合作市', level:'免费', price:0, rating:4.2, img:'gannan-museum.jpg',
    tags:['藏文化','文物展陈'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'甘南州合作市',
    desc:'展示甘南藏族历史、宗教艺术与民俗的博物馆，唐卡与服饰展区值得细看。',
    tips:'周一闭馆；殿内展品勿触摸。', more:[] },
  { id:'taozhou', name:'洮州卫城', city:'甘南州', district:'临潭县', level:'免费', price:0, rating:4.2, img:'taozhou.jpg',
    tags:['明代卫城','古城墙'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'甘南州临潭县新城镇',
    desc:'明代的洮州卫城，城墙与城门保存较好，城内外汉回藏杂居，历史层次丰富。',
    tips:'城墙上行走注意安全。', more:[] },
  { id:'yehai', name:'冶海湖', city:'甘南州', district:'临潭县', level:'4A', price:0, rating:4.4, img:'yehai.jpg',
    tags:['高山湖泊','冶力关'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'甘南州临潭县冶力关镇',
    desc:'冶力关景区里的高山湖泊，碧水被松林与雪峰环抱，当地称「常爷池」，夏秋最美。',
    tips:'与冶力关同游；高原注意保暖。', more:[] },
  { id:'chandingsi', name:'禅定寺', city:'甘南州', district:'卓尼县', level:'免费', price:0, rating:4.3, img:'chandingsi.jpg',
    tags:['古刹','藏传佛教'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'甘南州卓尼县',
    desc:'始建于元代的藏传佛教寺院，殿宇层叠、经幡猎猎，是卓尼土司时代的宗教中心。',
    tips:'尊重宗教习俗；殿内勿拍照。', more:[] },
  { id:'chebagou', name:'车巴沟', city:'甘南州', district:'卓尼县', level:'免费', price:0, rating:4.3, img:'chebagou.jpg',
    tags:['秘境沟谷','原始森林'], best:'6–10 月', duration:'半天', fee:'免费开放', address:'甘南州卓尼县',
    desc:'洮河上游的深沟，森林密布、人烟稀少，是高原来的自驾与徒步秘境。',
    tips:'路况较原始；结伴同行带补给。', more:[] },
  { id:'cuifengshan', name:'翠峰山', city:'甘南州', district:'舟曲县', level:'免费', price:0, rating:4.1, img:'cuifengshan.jpg',
    tags:['山岳庙宇','登高'], best:'4–10 月', duration:'半天', fee:'免费开放', address:'甘南州舟曲县',
    desc:'舟曲县城边的翠峰山，松柏苍翠、古建错落，登顶可俯瞰白龙江与山城全貌。',
    tips:'上山台阶多；雨后路滑。', more:[] },
  { id:'daxiagou', name:'大峡沟', city:'甘南州', district:'舟曲县', level:'3A', price:0, rating:4.2, img:'daxiagou.jpg',
    tags:['峡谷森林','白龙江'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'甘南州舟曲县',
    desc:'白龙江支流切出的峡谷，林荫遮日、溪水清凉，是舟曲人夏天的避暑去处。',
    tips:'峡谷内多湿滑石面。', more:[] },
  { id:'lazikou', name:'腊子口战役遗址', city:'甘南州', district:'迭部县', level:'免费', price:0, rating:4.5, img:'lazikou.jpg',
    tags:['红色圣地','天险'], best:'全年', duration:'1–2 小时', fee:'免费开放', address:'甘南州迭部县腊子口',
    desc:'两山夹峙的险要隘口，红军曾在此突破天险，纪念碑立于峡谷之中，气势逼人。',
    tips:'栈道游览注意安全；保持庄重。', more:[] },
  { id:'ejie', name:'俄界会议旧址', city:'甘南州', district:'迭部县', level:'免费', price:0, rating:4.2, img:'ejie.jpg',
    tags:['红色旧址','长征'], best:'全年', duration:'1 小时', fee:'免费开放', address:'甘南州迭部县',
    desc:'红军长征途中召开俄界会议的小山村，旧址朴素，展陈讲述着那段艰难征程。',
    tips:'村内请保持安静。', more:[] },
  { id:'awancang', name:'阿万仓湿地', city:'甘南州', district:'玛曲县', level:'4A', price:0, rating:4.5, img:'awancang.jpg',
    tags:['黄河湿地','草原'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'甘南州玛曲县阿万仓镇',
    desc:'黄河首曲一带的草原湿地，河道蜿蜒、水草丰茂，登高远望，河流如银色丝带铺向天边。',
    tips:'高原风大太阳毒；沿栈道走。', more:[] },
  { id:'qiaoke', name:'乔科湿地', city:'甘南州', district:'玛曲县', level:'免费', price:0, rating:4.3, img:'qiaoke.jpg',
    tags:['高原沼泽','野生动物'], best:'6–9 月', duration:'半天', fee:'免费开放', address:'甘南州玛曲县',
    desc:'玛曲东部的湿地草原，是黑颈鹤等珍稀鸟类的栖息地，人迹罕至、原始宁静。',
    tips:'保护区勿随意进入；带望远镜。', more:[] },
  { id:'langmusi', name:'郎木寺', city:'甘南州', district:'碌曲县', level:'4A', price:0, rating:4.5, img:'langmusi.jpg',
    tags:['藏传佛教','小镇风情'], best:'5–10 月', duration:'半天', fee:'以现场为准', address:'甘南州碌曲县郎木寺镇',
    desc:'白龙江源头的小镇，两座寺院隔溪相望，晨钟暮鼓与转经的人流让这里安静又生动。',
    tips:'尊重宗教习俗；晨光时最美。', more:[] },
  { id:'zechashatan', name:'则岔石林', city:'甘南州', district:'碌曲县', level:'4A', price:0, rating:4.4, img:'zechashatan.jpg',
    tags:['石林奇峰','森林'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'甘南州碌曲县',
    desc:'高原上的石林群，石峰嶙峋、林木掩映，溪水穿行其间，被称为「高原小桂林」。',
    tips:'石林内步道湿滑；带外套。', more:[] },
  { id:'ganjia', name:'甘加秘境', city:'甘南州', district:'夏河县', level:'4A', price:0, rating:4.5, img:'ganjia.jpg',
    tags:['高原草原','白石崖'], best:'6–10 月', duration:'半天', fee:'以现场为准', address:'甘南州夏河县甘加镇',
    desc:'甘加草原上，白石崖如一道白色屏风横亘天际，草原、溶洞与古寺构成秘境般的画面。',
    tips:'高原注意保暖；尊重牧民与寺院。', more:[] },
  { id:'bajiaocheng', name:'八角城', city:'甘南州', district:'夏河县', level:'免费', price:0, rating:4.3, img:'bajiaocheng.jpg',
    tags:['古城遗址','丝路'], best:'5–10 月', duration:'1–2 小时', fee:'免费开放', address:'甘南州夏河县甘加镇',
    desc:'外形如八角的古代城池遗址，城墙夯土犹存，是甘南草原上最神秘的古城之一。',
    tips:'遗址勿攀爬；与甘加秘境同游。', more:[] },
];

/* 14 个市州的二级介绍数据：有实景照片的用 img，其余用 noImg 文字卡，绝不挪用别处照片 */
const CITY_PAGES = {
  '兰州市': {
    img: 'lanzhou-baita.jpg',
    lead: '黄河是它的底色，牛肉面是它的闹钟。白塔山与中山桥隔河相望，一座城把日子过得又慢又有滋味。',
    districts: [
      { name: '城关区', note: '黄河风情线核心', ids: ['zhongshan','baita','lanshan','noodle'] },
      { name: '七里河区', note: '文博与街区', ids: ['museum','mother','street','tower'] }
    ]
  },
  '嘉峪关市': {
    img: 'jiayuguan-fort.jpg',
    lead: '长城在这里走到尽头。祁连雪山做背景，戈壁做舞台，「天下第一雄关」一站就是六百年。',
    districts: [
      { name: '关城片区', note: '明长城西端起点', ids: ['jiayuguan-fort','xuanshan'] }
    ]
  },
  '金昌市': {
    img: 'zijin.jpg',
    lead: '一座因镍而生的工业城，却在戈壁上种出了大片紫色花海。硬朗与浪漫，在这里奇怪又和谐地并存。',
    districts: [
      { name: '金川区', note: '戈壁花海', ids: ['zijin'] }
    ]
  },
  '白银市': {
    img: 'huanghe-shilin.jpg',
    lead: '黄河在景泰拐出一道大弯，把亿万年的砂岩雕成石林。会宁的会师塔，则记下了另一种壮阔。',
    districts: [
      { name: '景泰县', note: '黄河石林', ids: ['huanghe-shilin'] },
      { name: '会宁县', note: '红色会师地', ids: ['huining'] }
    ]
  },
  '天水市': {
    img: 'maijishan.jpg',
    lead: '陇上江南，气候温润。麦积山的泥塑在悬崖上笑了千年，伏羲庙的古柏遮出一片清凉。',
    districts: [
      { name: '麦积区', note: '东方雕塑陈列馆', ids: ['maijishan'] },
      { name: '秦州区', note: '人文始祖故里', ids: ['fuxi'] }
    ]
  },
  '武威市': {
    img: 'leitai.jpg',
    lead: '古称凉州。一匹三足腾空的铜奔马从这里跑向世界，天梯山石窟藏着中国石窟最初的模样。',
    districts: [
      { name: '凉州区', note: '铜奔马与石窟鼻祖', ids: ['leitai','tiantishan'] }
    ]
  },
  '张掖市': {
    img: 'zhangye-danxia.jpg',
    lead: '「不望祁连山顶雪，错把张掖当江南。」七彩丹霞把大地染成调色盘，湿地与马场又把柔软留给了这里。',
    districts: [
      { name: '临泽县', note: '七彩丹霞所在地', ids: ['danxia','danxia-town'] },
      { name: '肃南县', note: '裕固族风情与冰沟丹霞', ids: ['danxia-ice','mati','qilian'] },
      { name: '甘州区', note: '古城与湿地', ids: ['dafo','gulou','muta','wetland','pingshan'] },
      { name: '山丹 / 民乐 / 高台', note: '草原、花海与红色记忆', ids: ['shandan','biandou','dahu','xijun'] }
    ]
  },
  '平凉市': {
    img: 'kongtong.jpg',
    lead: '崆峒山藏在陇东的褶皱里，道教宫观一层层往上，云雾一来，整座山就成了传说里的仙境。',
    districts: [
      { name: '崆峒区', note: '道教第一名山', ids: ['kongtong'] }
    ]
  },
  '酒泉市': {
    img: 'mogao-cliff.jpg',
    lead: '敦煌属于酒泉。莫高窟的飞天、鸣沙山的月牙、雅丹的落日——中国最像梦境的一块土地。',
    districts: [
      { name: '敦煌市', note: '丝路艺术与沙漠奇观', ids: ['mogao','yueya','yadan','yumen','yangguan','gucheng'] }
    ]
  },
  '庆阳市': {
    img: 'beishiku.jpg',
    lead: '黄土高原深处的周人故里。北石窟寺的佛像刻在崖壁上，安静地守着陇东的风与日头。',
    districts: [
      { name: '西峰区', note: '北魏石窟', ids: ['beishiku'] }
    ]
  },
  '定西市': {
    img: 'guiqingshan.jpg',
    lead: '渭河从这里出发，贵清山在云雾里若隐若现。陇中的山水，不张扬，却越看越有味道。',
    districts: [
      { name: '漳县', note: '陇中奇山', ids: ['guiqingshan'] }
    ]
  },
  '陇南市': {
    img: 'guanegou.jpg',
    lead: '甘肃最南边的一块绿洲，气候像江南。官鹅沟的水、万象洞的石，把崎岖的山地揉出了灵气。',
    districts: [
      { name: '宕昌县', note: '陇上九寨', ids: ['guanegou'] },
      { name: '武都区', note: '亿年溶洞', ids: ['wanxiangdong'] }
    ]
  },
  '临夏州': {
    img: 'binglingsi.jpg',
    lead: '黄河边的回族风情城。八坊十三巷的砖雕藏着手艺人的耐心，刘家峡深处还泊着炳灵寺的千年大佛。',
    districts: [
      { name: '临夏市', note: '八坊十三巷', ids: ['bafang'] },
      { name: '永靖县', note: '高峡石窟', ids: ['binglingsi'] }
    ]
  },
  '甘南州': {
    img: 'zhagana.jpg',
    lead: '甘肃的高原秘境。拉卜楞寺的金顶、扎尕那的石城、桑科草原的星空，是离天空最近的一片甘肃。',
    districts: [
      { name: '夏河县', note: '藏传佛寺与草原', ids: ['labuleng','sangke'] },
      { name: '迭部县', note: '石城藏寨', ids: ['zhagana'] }
    ]
  }
};

const POPULAR_IDS = ['mogao','yueya','danxia','museum','zhongshan','yadan','baita','noodle','danxia-ice','mother','yumen','lanshan'];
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
const state = { selected: new Set(), custom: [], showAllSpots: false };
const STORAGE_KEY = 'gansu-trip-plan';
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ selected: [...state.selected], custom: state.custom })); } catch (e) {}
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    state.selected = new Set(data.selected || []);
    state.custom = Array.isArray(data.custom) ? data.custom : [];
  } catch (e) {}
}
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
  const moreFiles = [...new Set(s.more)];
  const more = moreFiles.map(f => `<img src="${IMG_BASE}${f}" alt="${s.name} 实景" data-photo="${f}">`).join('');
  const headImg = s.img
    ? `<div class="detail-head-img" data-photo="${s.img}" role="button" tabindex="0" aria-label="查看${s.name}完整大图"><img src="${IMG_BASE}${s.img}" alt="${s.name}"><span class="zoom-hint">点击看完整大图 ⤢</span></div>`
    : `<div class="detail-head-ph" data-glyph="${s.city.replace(/[市区州]$/,'')}"><span>${s.name}</span></div>`;
  openLayer(`
    <div class="detail-head">
      ${headImg}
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
      <div class="detail-actions">
        <button class="btn btn-solid btn-sm" type="button" data-add-detail="${s.id}">${added ? '✓ 已在行程中（点击取消）' : '+ 加入行程'}</button>
        <a class="btn btn-outline btn-sm" href="https://uri.amap.com/search?keyword=${encodeURIComponent(s.city + ' ' + s.address)}" target="_blank" rel="noopener">地图看位置 ↗</a>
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
          <div class="info"><strong>${s.name}</strong><small>参考评分 ${s.rating} · ${s.price ? money(s.price) : '免费'}</small></div>
          <span class="go">›</span>
        </div>`).join('')}</div>
    </div>`;
  }).join('');
  const total = c.districts.reduce((n, d) => n + d.ids.length, 0);
  const hero = c.noImg
    ? `<div class="city-hero city-hero-text" data-glyph="${c.noImg}"><div class="title"><span>GANSU · CITY GUIDE</span><h2>${name}</h2></div></div>`
    : `<div class="city-hero"><img src="${IMG_BASE}${c.img}" alt="${name}"><div class="title"><span>GANSU · CITY GUIDE</span><h2>${name}</h2></div></div>`;
  openLayer(`${hero}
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

function openPhotoByFile(file) {
  const g = GALLERY.find(x => x.file === file);
  openPhoto(file, g ? g.title : '实景照片', g ? g.desc : '完整呈现，不裁切。', g ? g.spot : '');
}

function openPhoto(file, title, desc, spotId) {
  openLayer(`
    <div class="photo-panel">
      <div class="photo-stage" data-photo-zoom><img src="${IMG_BASE}${file}" alt="${title}"></div>
      <div class="photo-info">
        <span class="detail-kicker">实景照片 · 点击图片放大</span>
        <h2>${title}</h2>
        <p>${desc || '完整呈现，不裁切。'}</p>
        <div class="photo-actions">
          ${spotId ? `<button class="btn btn-outline btn-sm" type="button" data-detail="${spotId}">查看景点详情 →</button>` : ''}
          <a href="${IMG_BASE}${file}" download>下载原图</a>
        </div>
      </div>
    </div>`);
}

/* ---------- 顶部下拉 ---------- */
function buildDropdowns() {
  const ranked = POPULAR_IDS.map(spotById).filter(Boolean).sort((a, b) => b.rating - a.rating);
  $('dropPopular').innerHTML = `
    <div class="drop-head"><b>热门目的地</b><span>按参考评分从高到低排序</span></div>
    <div class="drop-list">${ranked.map((s, i) => `
      <button class="drop-row" type="button" data-detail="${s.id}">
        <span class="drop-rank">${i + 1}</span>
        <img src="${IMG_BASE}${s.img}" alt="">
        <span class="txt"><strong>${s.name}</strong><small>${s.city} · ${s.district}</small></span>
        <span class="drop-score">参考评分 <b>${s.rating}</b></span>
      </button>`).join('')}</div>
    <div class="drop-foot">共 ${ranked.length} 处 · 列表内上下滚动看全部，点击查看详情，评分为出行参考</div>`;

  if ($('citiesMenu')) {
    $('citiesMenu').innerHTML = Object.keys(CITIES).map(c => `
      <button class="cities-menu-item" type="button" data-city="${c}">${c}</button>`).join('');
  }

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
    <div class="drop-head"><b>甘肃市州</b><span>全部 ${cityNames.length} 个市州 · 点击看景点</span></div>
    <div class="drop-grid">${cityNames.map(c => `
      <button class="drop-city${CITY_PAGES[c] && CITY_PAGES[c].img ? ' hot' : ''}" type="button" data-city-query="${c}">${c}</button>`).join('')}</div>
    <div class="drop-foot">14 个市州全收录，点任意市州查看当地景点。</div>`;
}

/* ---------- 热门 ---------- */
function renderPopular() {
  const ranked = POPULAR_IDS.map(spotById).filter(Boolean).sort((a, b) => b.rating - a.rating).slice(0, 8);
  $('popularGrid').innerHTML = ranked.map((s, i) => {
    const added = state.selected.has(s.id);
    return `<article class="popular-card${added ? ' added' : ''}" data-detail="${s.id}" tabindex="0" role="button">
      <div class="thumb"><img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">
        <span class="popular-rank">${i + 1}</span><span class="popular-kind">景点</span></div>
      <div class="popular-body">
        <h3>${s.name}</h3>
        <div class="popular-place">${s.city} · ${s.district}</div>
        <div class="popular-foot">
          <span class="dp-score">参考评分 <b>${s.rating}</b></span>
          <button class="pick" type="button" data-add="${s.id}">${added ? '已加入' : '+ 加入行程'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

/* 14 个市州卡片：有实景照的用照片，其余用文字卡，统一网格 */
function renderCities() {
  const wrap = $('cityGrid');
  if (!wrap) return;
  wrap.innerHTML = Object.keys(CITIES).map((name, i) => {
    const c = CITY_PAGES[name];
    const count = SPOTS.filter(s => s.city === name).length;
    const thumb = c && c.img
      ? `<div class="city-card-thumb"><img src="${IMG_BASE}${c.img}" alt="${name}" loading="lazy"></div>`
      : `<div class="city-card-thumb city-card-glyph" data-glyph="${c ? c.noImg : name.slice(0,1)}"><span>${name}</span></div>`;
    return `<article class="city-card${c && c.img ? ' has-photo' : ''}" data-city="${name}" tabindex="0" role="button">
      ${thumb}
      <div class="city-card-body">
        <div class="city-card-top"><span class="city-card-no">${String(i + 1).padStart(2,'0')}</span><h3>${name}</h3></div>
        <p>${c ? c.lead : '走进陇原大地，看看这里的山河与烟火。'}</p>
        <div class="city-card-foot"><span>${count} 处景点</span><span class="city-card-go">了解 →</span></div>
      </div>
    </article>`;
  }).join('');
}

/* ---------- 查询 ---------- */
function readFilterParams() {
  const p = new URLSearchParams(location.search);
  return { city: p.get('city') || '', district: p.get('district') || '', q: p.get('q') || '' };
}
function syncFilterURL() {
  if (location.protocol === 'file:' || !history.replaceState) return;
  const p = new URLSearchParams();
  const q = $('keyword').value.trim();
  const city = $('citySelect').value;
  const district = $('districtSelect').value;
  if (q) p.set('q', q);
  if (city) p.set('city', city);
  if (district) p.set('district', district);
  const qs = p.toString();
  try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash); } catch (e) {}
}
function initFilters() {
  $('citySelect').innerHTML = '<option value="">全部市州</option>' + Object.keys(CITIES).map(c => `<option value="${c}">${c}</option>`).join('');
  $('cityChips').innerHTML = ['全部', ...Object.keys(CITIES)].map(c => `<button type="button" class="chip${c === '全部' ? ' active' : ''}" data-city="${c === '全部' ? '' : c}">${c}</button>`).join('');
  // 支持分享/收藏带筛选条件的链接：index.html?city=张掖市&district=临泽县&q=丹霞#query
  const init = readFilterParams();
  if (init.q) $('keyword').value = init.q;
  if (init.city && CITIES[init.city]) $('citySelect').value = init.city;
  updateDistricts();
  if (init.district) $('districtSelect').value = init.district;
  const curCity = $('citySelect').value;
  document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', (c.dataset.city || '') === curCity));
  syncDistrictChips();
  window.__deepLinkFilter = !!(init.city || init.district || init.q);
}
function updateDistricts() {
  const city = $('citySelect').value;
  const list = city ? CITIES[city] : [];
  $('districtSelect').innerHTML = '<option value="">全部区县</option>' + list.map(d => `<option value="${d}">${d}</option>`).join('');
  $('districtSelect').disabled = !city;
  const cur = $('districtSelect').value;
  $('districtChips').innerHTML = city
    ? `<button type="button" class="chip hint${cur ? '' : ' active'}" data-district="">${city} 全部</button>` + list.map(d => `<button type="button" class="chip${cur === d ? ' active' : ''}" data-district="${d}">${d}</button>`).join('')
    : '<span style="font-size:11px;color:var(--ink-soft)">先选市州，这里会展开对应的区县</span>';
}
function syncDistrictChips() {
  const cur = $('districtSelect') ? $('districtSelect').value : '';
  document.querySelectorAll('#districtChips .chip').forEach(c => c.classList.toggle('active', (c.dataset.district || '') === cur));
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
  const isFiltered = !!(kw || city || district || level);
  // 默认只显示两排（10 个 / 5 列）；查询筛选或点“查看全部”后展示完整结果
  const shown = (!isFiltered && !state.showAllSpots) ? list.slice(0, 10) : list;
  $('resultCount').textContent = `共 ${list.length} 个景点` + (shown.length < list.length ? ` · 先看 ${shown.length} 处` : '');
  $('emptyState').hidden = list.length > 0;
  const moreWrap = $('moreSpotsWrap');
  if (moreWrap) moreWrap.hidden = !(!isFiltered && list.length > 10 && !state.showAllSpots);
  $('spotGrid').style.setProperty('--cols', 5);
  $('spotGrid').innerHTML = shown.map(s => {
    const added = state.selected.has(s.id);
    const thumb = s.img
      ? `<img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">`
      : `<div class="spot-ph" data-glyph="${s.city.replace(/[市区州]$/,'')}"><span>${s.name}</span><small>${s.city}</small></div>`;
    return `<article class="spot-card" data-detail="${s.id}" tabindex="0" role="button">
      ${thumb}
      <div class="spot-body">
        <div class="spot-title"><h3>${s.name}</h3><span class="dp-score">参考评分 <b>${s.rating}</b></span></div>
        <div class="spot-meta">${s.city} · ${s.district} ｜ ${s.level === '免费' ? '免费开放' : s.level + ' 景区'} ｜ ${s.price ? money(s.price) + '/人' : '免门票'}</div>
        <p class="spot-desc">${s.desc}</p>
        <div class="tags">${s.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <button class="mini-btn${added ? ' added' : ''}" type="button" data-add="${s.id}">${added ? '✓ 已在行程中' : '+ 加入行程'}</button>
      </div>
    </article>`;
  }).join('');
  syncFilterURL();
}
function filterByCity(name) {
  closeLayer();
  state.showAllSpots = false;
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

/* ---------- 行前配套：酒店与文创 ---------- */
const TRIP_EXTRA = {
  '兰州市': { area: '南滨河路 / 西关十字', note: '看中山桥、白塔山步行可达', goods: [['铜奔马文创', '铜奔马 文创'], ['牛肉面礼盒', '兰州牛肉面 礼盒'], ['黄河母亲摆件', '黄河母亲 文创'], ['刻葫芦', '兰州 刻葫芦']] },
  '嘉峪关市': { area: '雄关区 关城路 / 迎宾路', note: '距嘉峪关关城约 10 分钟车程', goods: [['关城文创', '嘉峪关关城 文创'], ['长城主题礼品', '长城 文创 礼品'], ['丝路驼铃摆件', '丝路 骆驼 摆件']] },
  '金昌市': { area: '金川区 新华路 / 紫金花海', note: '看花海和逛市区都方便', goods: [['薰衣草香包', '薰衣草 香包'], ['骊靬文创', '骊靬 文创']] },
  '白银市': { area: '景泰县 黄河石林 / 白银区', note: '游黄河石林住景泰更近', goods: [['黄河石林文创', '黄河石林 文创'], ['会宁红色纪念品', '会宁会师 纪念品']] },
  '天水市': { area: '秦州区 伏羲庙 / 麦积区', note: '市区吃住便利，去麦积山约 40 分钟', goods: [['麦积山文创', '麦积山 文创'], ['伏羲文化礼品', '伏羲 文创'], ['甘谷辣椒礼盒', '甘谷 辣椒 礼盒']] },
  '武威市': { area: '凉州区 雷台 / 南关十字', note: '步行可达雷台与文庙', goods: [['铜奔马文创', '铜奔马 文创'], ['凉州葡萄酒', '武威 葡萄酒'], ['天马主题摆件', '马踏飞燕 摆件']] },
  '张掖市': { area: '甘州区 钟鼓楼 / 临泽县 丹霞', note: '看丹霞住临泽，逛古城住甘州', goods: [['丹霞文创', '张掖丹霞 文创'], ['裕固族手作', '裕固族 手工艺品'], ['大佛寺拓片', '张掖 大佛寺 文创']] },
  '平凉市': { area: '崆峒区 崆峒古镇', note: '上崆峒山最方便', goods: [['崆峒山文创', '崆峒山 文创'], ['平凉剪纸', '平凉 剪纸']] },
  '酒泉市': { area: '敦煌市 沙州夜市 / 鸣沙山', note: '逛夜市、去莫高窟都顺路', goods: [['飞天文创', '敦煌 飞天 文创'], ['酒泉夜光杯', '酒泉 夜光杯'], ['莫高窟藻井丝巾', '敦煌 藻井 丝巾'], ['鸣沙山摆件', '敦煌 鸣沙山 文创']] },
  '庆阳市': { area: '西峰区 市中心 / 庆城县', note: '看北石窟寺住西峰更便利', goods: [['庆阳香包', '庆阳 香包'], ['庆阳剪纸', '庆阳 剪纸']] },
  '定西市': { area: '安定区 市中心 / 漳县', note: '去贵清山住漳县更近', goods: [['洮砚', '洮砚'], ['岷县当归礼盒', '岷县 当归']] },
  '陇南市': { area: '武都区 市中心 / 宕昌县', note: '游官鹅沟住宕昌', goods: [['陇南橄榄油', '陇南 橄榄油'], ['官鹅沟文创', '官鹅沟 文创']] },
  '临夏州': { area: '临夏市 八坊十三巷 / 永靖县', note: '逛八坊住临夏市，看炳灵寺住永靖', goods: [['河州砖雕摆件', '临夏 砖雕'], ['河州盖碗茶', '河州 盖碗茶']] },
  '甘南州': { area: '夏河县 拉卜楞寺 / 合作市', note: '看拉卜楞寺住夏河，去扎尕那可住迭部', goods: [['甘南唐卡', '甘南 唐卡'], ['牦牛肉干', '甘南 牦牛肉干'], ['藏式手串', '甘南 藏式 手串']] }
};

/* ---------- 首页常驻：文创好礼 + 地图找酒店 ---------- */
const HOME_GOODS = [
  ['铜奔马摆件', '武威', 'jd', '铜奔马 文创 摆件'],
  ['敦煌飞天丝巾', '敦煌', 'tb', '敦煌 飞天 丝巾'],
  ['夜光杯', '酒泉', 'jd', '酒泉 夜光杯'],
  ['七彩丹霞文创', '张掖', 'tb', '张掖 丹霞 文创'],
  ['牛肉面礼盒', '兰州', 'jd', '兰州牛肉面 礼盒'],
  ['甘南唐卡', '甘南', 'tb', '甘南 唐卡'],
  ['裕固族手作', '张掖', 'tb', '裕固族 手工艺品'],
  ['河州砖雕', '临夏', 'tb', '临夏 砖雕 摆件'],
  ['崆峒山文创', '平凉', 'jd', '崆峒山 文创'],
  ['庆阳香包', '庆阳', 'tb', '庆阳 香包'],
  ['关城模型', '嘉峪关', 'tb', '嘉峪关 关城 模型'],
  ['飞天藻井纹样', '敦煌', 'jd', '敦煌 藻井 纹样'],
  ['伏羲文化摆件', '天水', 'tb', '天水 伏羲 文创'],
  ['陇南橄榄油', '陇南', 'jd', '陇南 橄榄油'],
  ['河州盖碗茶', '临夏', 'tb', '河州 盖碗茶']
];
const HOME_HOTELS = [
  ['兰州', '南滨河路 / 西关十字'],
  ['张掖', '甘州区钟鼓楼'],
  ['敦煌', '沙州夜市 / 鸣沙山'],
  ['甘南', '夏河县拉卜楞寺'],
  ['天水', '秦州区伏羲庙'],
  ['嘉峪关', '雄关区关城路'],
  ['武威', '凉州区雷台周边'],
  ['酒泉', '肃州区钟鼓楼'],
  ['平凉', '崆峒区崆峒山']
];
function renderHomeExtras() {
  const goodsGrid = $('homeGoodsGrid');
  const hotelGrid = $('homeHotelGrid');
  if (!goodsGrid || !hotelGrid) return;
  const jdUrl = kw => `https://search.jd.com/Search?keyword=${encodeURIComponent(kw)}&enc=utf-8`;
  const tbUrl = kw => `https://s.taobao.com/search?q=${encodeURIComponent(kw)}`;
  goodsGrid.innerHTML = HOME_GOODS.map(([name, city, platform, kw]) => {
    const href = platform === 'jd' ? jdUrl(kw) : tbUrl(kw);
    const shop = platform === 'jd' ? '京东' : '淘宝';
    return `<a class="goods-tile" href="${href}" target="_blank" rel="noopener">
      <span class="goods-tile-mark">${name.slice(0, 1)}</span>
      <span class="goods-tile-info"><b>${name}</b><small>${city} · ${shop}</small></span>
      <span class="goods-tile-go">↗</span>
    </a>`;
  }).join('');
  hotelGrid.innerHTML = HOME_HOTELS.map(([city, area]) => {
    const href = `https://uri.amap.com/search?keyword=${encodeURIComponent(city + ' 酒店')}&city=${encodeURIComponent(city)}`;
    return `<a class="hotel-tile" href="${href}" target="_blank" rel="noopener">
      <span class="hotel-tile-pin">住</span>
      <span class="hotel-tile-info"><b>${city}酒店</b><small>${area}</small></span>
      <span class="hotel-tile-go" aria-label="地图找酒店">↗</span>
    </a>`;
  }).join('');
}
function renderTripExtras() {
  const box = $('tripExtras');
  if (!box) return;
  const chosen = SPOTS.filter(s => state.selected.has(s.id));
  // 按市州归并，保持 CITIES 的固定顺序
  const order = Object.keys(CITIES);
  const byCity = {};
  chosen.forEach(s => { (byCity[s.city] = byCity[s.city] || []).push(s); });
  // 只展示 4 座城市，保持 2×2 布局：选中的景点城市优先，再用默认热门城市补齐
  const defaults = ['兰州市', '张掖市', '酒泉市', '嘉峪关市'];
  const picked = Object.keys(byCity).filter(c => TRIP_EXTRA[c]);
  const citySet = new Set([...picked, ...defaults]);
  const cities = [...citySet].filter(c => TRIP_EXTRA[c]).slice(0, 4).sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const mapUrl = (city, area) => `https://uri.amap.com/search?keyword=${encodeURIComponent(area.replace(/[\/／]/g, ' ').replace(/\s+/g, ' ').trim() + ' 酒店')}&city=${encodeURIComponent(city)}`;
  const jdUrl = kw => `https://search.jd.com/Search?keyword=${encodeURIComponent(kw)}&enc=utf-8`;
  const tbUrl = kw => `https://s.taobao.com/search?q=${encodeURIComponent(kw)}`;
  const hotelBlocks = cities.map(city => {
    const e = TRIP_EXTRA[city];
    if (!e) return '';
    return `<div class="col-block">
        <div class="col-city"><b>${city}</b><span>${byCity[city] ? byCity[city].length + ' 处景点' : '热门推荐'}</span></div>
        <p class="col-area">${e.area}</p>
        <p class="col-note">${e.note}</p>
        <a class="extra-btn" href="${mapUrl(city, e.area)}" target="_blank" rel="noopener">地图找酒店 ↗</a>
      </div>`;
  }).join('');
  const goodsBlocks = cities.map(city => {
    const e = TRIP_EXTRA[city];
    if (!e) return '';
    return `<div class="col-block">
        <div class="col-city"><b>${city}</b></div>
        <div class="extra-goods">${e.goods.map(([label, kw]) => `<a class="goods-chip" href="${jdUrl(kw)}" target="_blank" rel="noopener"><span>${label}</span><small>京东</small></a>`).join('')}<a class="goods-chip goods-more" href="${tbUrl(city + ' 文创')}" target="_blank" rel="noopener"><span>更多文创</span><small>淘宝</small></a></div>
      </div>`;
  }).join('');
  box.hidden = false;
  box.innerHTML = `<div class="extras-head">
      <div class="extras-title">
        <span class="extras-kicker">BEFORE YOU GO</span>
        <h3>行前配套 <em>酒店 · 文创</em></h3>
      </div>
      <span class="extras-count">${cities.length} 座城市</span>
    </div>
    <p class="extras-note">精选热门落脚城市，并自动加入你选中的景点城市；点链接跳到地图或电商平台的搜索结果页，价格与库存以平台为准。</p>
    <div class="extras-cols">
      <section class="extras-col extras-col-hotel">
        <div class="extras-col-head">
          <span class="extra-badge">住</span>
          <div><h4>酒店推荐</h4><small>按城市给落脚片区</small></div>
        </div>
        ${hotelBlocks}
      </section>
      <section class="extras-col extras-col-goods">
        <div class="extras-col-head">
          <span class="extra-badge extra-badge-goods">礼</span>
          <div><h4>文创好物</h4><small>当地特色伴手礼</small></div>
        </div>
        ${goodsBlocks}
      </section>
    </div>`;
}

/* ---------- 行程与预算 ---------- */
function toggleSpot(id) {
  if (state.selected.has(id)) state.selected.delete(id);
  else state.selected.add(id);
  saveState();
  if (typeof renderPopular === 'function' && $('popularGrid')) renderPopular();
  if (typeof renderSpots === 'function' && $('spotGrid')) renderSpots();
  if (typeof renderBudgetPicker === 'function' && $('budgetPicker')) renderBudgetPicker();
  renderItinerary(); calcBudget();
}
function renderItinerary() {
  const list = SPOTS.filter(s => state.selected.has(s.id));
  $('itineraryCount').textContent = list.length + ' 处';
  if ($('selectedCount')) $('selectedCount').textContent = list.length;
  $('itineraryList').innerHTML = list.length
    ? list.map(s => `<li class="itinerary-item">
        ${s.img ? `<img src="${IMG_BASE}${s.img}" alt="">` : `<span class="itinerary-ph">${s.city.replace(/[市区州]$/,'')}</span>`}
        <span class="name">${s.name}</span>
        <span class="cost">${s.price ? money(s.price) + '/人' : '免费'}</span>
        <button type="button" data-remove="${s.id}" aria-label="移除 ${s.name}">×</button>
      </li>`).join('')
    : '<li class="itinerary-empty">还没有选景点，点上面的卡片就能加进来。</li>';
  renderTripExtras();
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
  if ($('printPlan')) $('printPlan').hidden = !hasPlan;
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
  // 首页只展示前 10 张（两排，每排 5 张），其余图片仍保留在数据里供详情弹层使用
  $('galleryGrid').innerHTML = GALLERY.slice(0, 10).map((item, i) => `
    <figure class="gallery-item" data-gallery="${i}" tabindex="0" role="button">
      <img src="${IMG_BASE}${item.file}" alt="${item.title}" loading="lazy">
      <figcaption class="gallery-caption">
        <h3>${item.title}</h3><p>${item.desc}</p>
        <small>点击查看大图${item.spot ? '与所在景点' : ''}</small>
      </figcaption>
    </figure>`).join('');
}

/* ---------- 预算页可复用事件 ---------- */
function bindBudgetEvents() {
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
    saveState(); renderCustom(); calcBudget(); toast('已加入预算');
  });
  $('customList').addEventListener('click', e => {
    const btn = e.target.closest('[data-custom-remove]');
    if (!btn) return;
    state.custom = state.custom.filter(c => c.id !== btn.dataset.customRemove);
    saveState(); renderCustom(); calcBudget();
  });
  $('copyBudget').addEventListener('click', () => {
    const names = SPOTS.filter(s => state.selected.has(s.id)).map(s => s.name).join('、') || '未选景点';
    const extra = state.custom.map(c => `${c.name} ${money(c.amount)}`).join('；');
    copyText(`旅游到甘肃 · 丝路预算\n目的地：${names}\n天数：${$('days').value} 天｜人数：${$('people').value} 人\n交通 ${$('transportRate').value} 元/天｜住宿 ${$('hotelRate').value} 元/晚｜餐饮 ${$('foodRate').value} 元/人/天｜保险 ${$('insuranceRate').value} 元/人｜购物 ${$('shoppingRate').value} 元\n合计：${$('totalCost').textContent}｜人均：${$('perPersonCost').textContent}｜日均：${$('perDayCost').textContent}${extra ? '\n自定义项：' + extra : ''}`, '预算已复制');
  });
  if ($('printPlan')) $('printPlan').addEventListener('click', () => window.print());
}

/* ---------- 事件 ---------- */
function bindEvents() {
  // 导航下拉：悬停由 CSS 处理，点击用于触屏与键盘
  document.querySelectorAll('.nav-item > .nav-link, .nav-item > .page-entry').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.parentElement;
    document.querySelectorAll('.nav-item').forEach(n => { if (n !== item) n.classList.remove('open'); });
    item.classList.toggle('open');
  }));
  document.querySelectorAll('.page-menu .drop a').forEach(a => a.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('open'));
  }));
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-item')) document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('open'));
  });
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    document.querySelector(btn.dataset.scroll).scrollIntoView({ behavior: 'smooth' });
  }));

  let keywordTimer = 0;
  $('keyword').addEventListener('input', () => {
    clearTimeout(keywordTimer);
    keywordTimer = setTimeout(renderSpots, 150);
  });
  if ($('moreSpots')) $('moreSpots').addEventListener('click', () => {
    state.showAllSpots = true;
    renderSpots();
  });
  $('citySelect').addEventListener('change', () => {
    const cur = $('citySelect').value;
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', (c.dataset.city || '') === cur));
    updateDistricts(); renderSpots();
  });
  $('districtSelect').addEventListener('change', () => { syncDistrictChips(); renderSpots(); });
  $('levelSelect').addEventListener('change', renderSpots);
  $('resetFilter').addEventListener('click', () => {
    state.showAllSpots = false;
    $('keyword').value = ''; $('citySelect').value = ''; $('districtSelect').value = ''; $('levelSelect').value = '';
    updateDistricts();
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c.dataset.city === ''));
    renderSpots();
  });
  $('cityChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-city]');
    if (!chip) return;
    $('citySelect').value = chip.dataset.city || '';
    $('districtSelect').value = '';
    document.querySelectorAll('#cityChips .chip').forEach(c => c.classList.toggle('active', c === chip));
    updateDistricts(); renderSpots();
  });
  $('districtChips').addEventListener('click', e => {
    const chip = e.target.closest('[data-district]');
    if (!chip) return;
    $('districtSelect').value = chip.dataset.district;
    syncDistrictChips();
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
    const cityCard = e.target.closest('.city-card[data-city], .cities-menu-item[data-city]');
    if (cityCard) {
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('open'));
      openCity(cityCard.dataset.city);
      return;
    }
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
    const zoom = e.target.closest('[data-photo-zoom]');
    if (zoom) { const panel = zoom.closest('.photo-panel'); if (panel) panel.classList.toggle('zoomed'); return; }
    const photo = e.target.closest('[data-photo]');
    if (photo) { openPhotoByFile(photo.dataset.photo); return; }
    if (e.target.closest('[data-close]')) { closeLayer(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest('[data-detail], [data-city-query], .city-card[data-city], .cities-menu-item[data-city]');
    if (el && !e.target.closest('button')) { e.preventDefault(); el.click(); }
  });
  // 滚轮转发：确保弹层内容超出视口时可正常滚动（兼容内嵌预览面板）
  $('layer').addEventListener('wheel', e => {
    const layer = e.currentTarget;
    const max = layer.scrollHeight - layer.clientHeight;
    if (max <= 0) return;
    if ((e.deltaY > 0 && layer.scrollTop < max) || (e.deltaY < 0 && layer.scrollTop > 0)) {
      e.preventDefault();
      layer.scrollTop += e.deltaY;
    }
  }, { passive: false });
  $('itineraryList').addEventListener('click', e => {
    const btn = e.target.closest('[data-remove]');
    if (btn) toggleSpot(btn.dataset.remove);
  });
  $('goBudget').addEventListener('click', () => $('budget').scrollIntoView({ behavior: 'smooth' }));

  bindBudgetEvents();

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

  const top = document.querySelector('.back-top');
  if (top) {
    top.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 500), { passive: true });
  }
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

/* ---------- 预算页景点选择 ---------- */
const BUDGET_PICKER_GROUPS = {
  all: POPULAR_IDS,
  nature: ['danxia', 'yadan', 'yueya', 'danxia-ice', 'baita', 'lanshan', 'guanegou', 'zhagana'],
  culture: ['mogao', 'museum', 'yumen', 'yangguan', 'gucheng', 'maijishan', 'leitai', 'labuleng'],
  city: ['zhongshan', 'noodle', 'street', 'mother', 'tower', 'kongtong', 'jiayuguan-fort', 'binglingsi']
};
function renderBudgetPicker(key = 'all') {
  const wrap = $('budgetPicker');
  if (!wrap) return;
  const ids = BUDGET_PICKER_GROUPS[key] || BUDGET_PICKER_GROUPS.all;
  const list = ids.map(spotById).filter(Boolean);
  wrap.innerHTML = list.map(s => {
    const added = state.selected.has(s.id);
    const thumb = s.img
      ? `<img src="${IMG_BASE}${s.img}" alt="${s.name}" loading="lazy">`
      : `<div class="picker-ph" data-glyph="${s.city.replace(/[市区州]$/,'')}"><span>${s.name}</span></div>`;
    return `<article class="picker-card${added ? ' added' : ''}" data-detail="${s.id}" tabindex="0" role="button">
      ${thumb}
      <div class="picker-body">
        <h3>${s.name}</h3>
        <div class="picker-meta">${s.city} · ${s.district} ｜ 参考评分 ${s.rating}</div>
        <div class="picker-foot">
          <span class="picker-price">${s.price ? money(s.price) + '/人' : '免门票'}</span>
          <button class="picker-add" type="button" data-add="${s.id}">${added ? '已加入' : '+ 加入行程'}</button>
        </div>
      </div>
    </article>`;
  }).join('');
  document.querySelectorAll('#pickerToolbar .chip').forEach(c => c.classList.toggle('active', c.dataset.picker === key));
}

/* ---------- 滚动显现 ---------- */
function initReveal() {
  if (!('IntersectionObserver' in window)) return;
  const els = document.querySelectorAll('.section, .sub-section, .site-footer, .sub-footer');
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

/* ---------- 预算页初始化 ---------- */
function initBudgetPage() {
  renderBudgetPicker();
  renderItinerary();
  renderCustom();
  calcBudget();
  bindBudgetEvents();
  initReveal();

  $('pickerToolbar').addEventListener('click', e => {
    const chip = e.target.closest('[data-picker]');
    if (chip) renderBudgetPicker(chip.dataset.picker);
  });
  $('itineraryList').addEventListener('click', e => {
    const btn = e.target.closest('[data-remove]');
    if (btn) toggleSpot(btn.dataset.remove);
  });
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) { e.stopPropagation(); toggleSpot(add.dataset.add); return; }
    const addDetail = e.target.closest('[data-add-detail]');
    if (addDetail) { toggleSpot(addDetail.dataset.addDetail); openSpot(addDetail.dataset.addDetail); return; }
    const detail = e.target.closest('[data-detail]');
    if (detail) { openSpot(detail.dataset.detail); return; }
    const zoom = e.target.closest('[data-photo-zoom]');
    if (zoom) { const panel = zoom.closest('.photo-panel'); if (panel) panel.classList.toggle('zoomed'); return; }
    const photo = e.target.closest('[data-photo]');
    if (photo) { openPhotoByFile(photo.dataset.photo); return; }
    if (e.target.closest('[data-close]')) closeLayer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('layer').hidden) closeLayer();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.picker-card')) {
      e.preventDefault(); e.target.closest('.picker-card').click();
    }
  });
}

/* ---------- 初始化 ---------- */
loadState();
if (document.body.dataset.page === 'budget') {
  initBudgetPage();
} else {
  initFilters();
  buildDropdowns();
  renderSpots();
  renderPopular();
  renderCities();
  renderItinerary();
  renderCustom();
  renderGallery();
  bindEvents();
  calcBudget();
  initReveal();
  if (window.__deepLinkFilter) {
    setTimeout(() => { const q = $('query'); if (q) q.scrollIntoView(); }, 120);
  }
}

