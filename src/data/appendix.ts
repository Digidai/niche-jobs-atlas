/** 附录页的数据：伪物种辨析、灭绝与新发现、待收录名单。核对截止 2026-11-30。 */

export interface Ref {
  title: string;
  url: string;
}

export interface Verdict {
  name: string;
  stamp: string;
  text: string;
  refs: Ref[];
}

export const VERDICTS: Verdict[] = [
  {
    name: '企鹅扶正员',
    stamp: '查无此种',
    text: '传说南极的企鹅仰头看飞机会仰面摔倒，得有专人把它们一只只扶起来。英国南极调查局在南乔治亚岛观察了约 1000 只王企鹅，一共五个星期，直升机飞过时没有一只倒下。被点名“设有此岗”的爱丁堡动物园也说，没有这个职位。',
    refs: [
      { title: 'BBC News（2001）', url: 'http://news.bbc.co.uk/2/hi/science/nature/1149900.stm' },
      { title: 'AFP Fact Check（2019）', url: 'https://factcheck.afp.com/no-edinburgh-zoo-does-not-employ-penguin-erector' },
    ],
  },
  {
    name: '高薪熊猫饲养员',
    stamp: '营销夸大',
    text: '“年薪百万陪熊猫玩”查不到出处。查得到的是 2014 年的“熊猫帮主”招募：年薪 20 万元，由汽车品牌福特赞助，招聘方说胜出者“更像志愿者”。现实里，江苏一家景区的熊猫饲养员每月到手约五千元，做六休一（2023）；成都大熊猫繁育研究基地 2025 年招编外“科技饲养员”，面试之前要先测负重 15 公斤折返的耐力。',
    refs: [
      { title: '中国广播网（2014）', url: 'https://www.chinanews.com/sh/2014/05-11/6157037.shtml' },
      { title: '武汉晚报（2023）', url: 'https://www.peopleapp.com/column/30039440150-500004424725' },
      { title: '成都大熊猫繁育研究基地招聘公告（2025）', url: 'https://m.panda.org.cn/cn/news/notice/2025-07-22/8807.html' },
    ],
  },
  {
    name: '酒店试睡员',
    stamp: '不是躺赚',
    text: '真有过这个岗位。2010 年的报道称全国只有 6 位上岗者，税前月薪 1 万元，每月至少试睡 10 家酒店。到 2014 年，平台方已经表示“全职的试睡员是已经没有的了”。2022 年一位从业者说，“90%以上都是置换”，也就是拿免费住宿换推广内容。',
    refs: [
      { title: '华西都市报（2010）', url: 'https://history.thecover.cn/old/epaper/hxdsb/html/2010-07/28/content_216808.htm' },
      { title: '中国广播网（2014）', url: 'http://i1.ce.cn/district/newarea/roll/201405/06/t20140506_2772150.shtml' },
      { title: '豹变（2022）', url: 'http://www.21jingji.com/article/20220915/herald/85fb2b1c342cdfa37166a23b61bd7547.html' },
    ],
  },
  {
    name: '凶宅试睡员',
    stamp: '营销与骗局',
    text: '2020 年 12 月，阿里拍卖招过一名“凶宅试住主播”，每分钟 1 元，直播 24 小时，为的是给苏州一套法拍房引流。2023 年 2 月杭州出现“日薪 2000 元招凶宅试睡员”的招聘，当地通报是“公司员工凭空捏造”；同一篇通报里，昆明有人应聘同类岗位，被骗走 3457 元。',
    refs: [
      { title: '潇湘晨报（2020）', url: 'https://hn.rednet.cn/content/2020/12/04/8682297.html' },
      { title: '每日经济新闻', url: 'https://www.jiemian.com/article/5441814.html' },
      { title: '澎湃政务号（2023）', url: 'https://m.thepaper.cn/newsDetail_forward_21882586' },
    ],
  },
  {
    name: '大堡礁“世界上最好的工作”',
    stamp: '旅游营销',
    text: '2009 年，英国人本·索撒尔从 3.4 万名申请者里胜出，在大堡礁待了六个月，任务是四处体验、写博客，替当地旅游做宣传。他后来说，这份工作该叫“世界上最忙的工作”。任期快结束时，他还被伊鲁坎吉水母蜇伤了。',
    refs: [
      { title: 'BBC News（2012）', url: 'https://www.bbc.com/news/uk-england-17690978' },
      { title: 'The Telegraph（2009）', url: 'https://www.telegraph.co.uk/news/worldnews/australiaandthepacific/australia/6908998/Best-Job-in-World-winner-Ben-Southall-stung-by-deadly-jellyfish.html' },
    ],
  },
  {
    name: '“躺着赚钱”的航天卧床志愿者',
    stamp: '是实验',
    text: '实验是真的，但它不是一份职业。“地星二号”实验里，36 名男性志愿者头朝下 6 度卧床 90 天，吃喝拉撒都在床上（2019）。2026 年招募的“地星三号”，卧床约 15 天或 30 天，最长不超过 60 天，全程完成可以拿到 2 万到 7 万元补助。',
    refs: [
      { title: '中国载人航天官方网站（2019）', url: 'https://www.cmse.gov.cn/xwzx/zhxw/201910/t20191018_22626.html' },
      { title: '科技日报（2026）', url: 'https://www.stdaily.com/web/gdxw/2026-05/08/content_513660.html' },
    ],
  },
  {
    name: 'NASA“行星保护官”',
    stamp: '误读',
    text: '2017 年美国国家航空航天局的一则招聘，被一些媒体写成“招人保护地球不受外星人侵害”。Snopes 核查后说明，这个岗位的大部分工作是防止探测任务把地球上的生命带到别的星球上去。',
    refs: [{ title: 'Snopes（2017）', url: 'https://www.snopes.com/fact-check/nasa-planetary-protection-officer/' }],
  },
  {
    name: '景区“躺吃”的孙悟空与野人',
    stamp: '并非躺赚',
    text: '河北邯郸太行五指山景区招人扮孙悟空，底薪每月 6000 元，上午 9 点到 12 点、下午 2 点到 6 点趴在山洞里吃游客投喂的东西、跟游客互动，约每小时换一次岗；景区主播说，有扮演者入职时 120 斤，后来涨到了 150 斤（2024）。辽宁本溪关山湖景区的“野人”演员月薪 5000 元包午饭（2024）；湖北神农架 2025 年招短期“野人”巡游，日薪 500 元，要求全程不能说话，只能靠肢体动作互动。',
    refs: [
      { title: '界面新闻（2024）', url: 'https://m.traveldaily.cn/article/179191/' },
      { title: '齐鲁晚报（2024）', url: 'https://news.cqnews.net/1/detail/1260669599252086784/h5/content_1260669599252086784.html' },
      { title: '新京报（2025）', url: 'https://m.bjnews.com.cn/detail/1749460466168723.html' },
    ],
  },
  {
    name: '瑞士小镇“发钱请你去定居”',
    stamp: '购房补贴',
    text: '2017 年底，瑞士瓦莱州只剩 240 多人的山区小镇阿尔宾恩通过一项住房激励方案，被传成“搬去住就发几十万元”。镇政府随后发布英文声明澄清：没有瑞士 C 类永久居留证的外国人根本无权申请；申请人须在 45 岁以下，先在当地买房或建房、投资至少 20 万瑞士法郎，住不满 10 年还要全额退还。',
    refs: [
      { title: '阿尔宾恩镇政府声明（2017）', url: 'https://albinen.ch/wp-content/uploads/2018/09/2017_12_12_Wohnbaufoerderung_englisch.pdf' },
      { title: '新华网（2017）', url: 'http://www.xinhuanet.com/world/2017-11/28/c_129750304.htm' },
    ],
  },
  {
    name: '年薪三十万的“闻屁师”',
    stamp: '移花接木',
    text: '2012 年底，一档综艺节目带火了“年薪 30 万元、靠闻屁味判断病症”的说法。记者随后向广州多家医院核实，中医和西医都没有这个岗位，单凭排气气味也无法确诊疾病；传闻里“18–45 周岁、不吸烟不化妆、分辨 5 种单一气体”的门槛，照搬的是环保监测里嗅辨员的选拔条件（见本图鉴 No. 001）。',
    refs: [
      { title: '金陵晚报（2012）', url: 'http://www.xinhuanet.com/politics/2012-11/28/c_124012844.htm' },
      { title: '羊城晚报（2012）', url: 'http://finance.people.com.cn/n/2012/1203/c1004-19770716.html' },
    ],
  },
  {
    name: '高薪“狗粮试吃员”',
    stamp: '薪资虚传',
    text: '“吃狗粮年薪近五十万元”出自 2015 年英国《卫报》的一篇访谈：伦敦一家宠物食品公司的菲利普·威尔斯说，品控部门的新人年薪约 2 万英镑，而 5 万英镑是给兼管新技术研发与咨询的资深技术总监开的。国内一家宠物食品企业的“新品试吃官”是养在厂区里的 100 多只猫，工程师记录它们的采食量和消化情况来调配方（2026）。',
    refs: [
      { title: 'The Guardian（2015）', url: 'https://www.theguardian.com/money/2015/jan/05/from-dog-food-taster-to-eel-ecologist-six-jobs-that-are-surprisingly-enjoyable' },
      { title: '广州日报（2015）', url: 'http://finance.people.com.cn/money/n/2015/0113/c218900-26372895.html' },
      { title: '新华网（2026）', url: 'https://www.news.cn/fortune/20260622/e8a61d83dceb41499b95d9b031fcf2ad/c.html' },
    ],
  },
  {
    name: '“一部手机声入过万”的配音兼职',
    stamp: '培训骗局',
    text: '社交平台上常见的“0 元学配音、在家录有声书月入过万”，被新华社记者调查揭底：免费训练营里很少讲专业技术，主要是劝人花数千到数万元买进阶课，有的学员还背上了网贷，课后承诺的“派单”却难兑现。另有人应聘网上声播兼职，被要求先转账“刷信誉值”，前后被骗走 8 万余元（2022）。',
    refs: [
      { title: '新华社（2022）', url: 'https://www.news.cn/politics/2022-01/11/c_1128253565.htm' },
      { title: '北京商报（2022）', url: 'http://m.cyol.com/gb/articles/2022-07/19/content_v5n7wSl54.html' },
    ],
  },
];

export interface Note {
  name: string;
  text: string;
  refs: Ref[];
}

export const VANISHING: Note[] = [
  {
    name: '高速公路省界收费员',
    text: '2020 年 1 月 1 日起，全国 487 个省界收费站全部取消，1.2 万名收费员转岗。',
    refs: [{ title: '中国新闻网（2020）', url: 'https://www.xinhuanet.com/politics/2020-01/01/c_1125410710.htm' }],
  },
  {
    name: '抄表工',
    text: '智能电表全覆盖之后，南方电网的 2.1 万名抄表员转岗，“索道抄表工”成为历史（2018）。',
    refs: [{ title: '中国南方电网（2018）', url: 'http://www.sasac.gov.cn/n2588025/n2588124/c10107591/content.html' }],
  },
  {
    name: '长江渔民',
    text: '2021 年 1 月 1 日起长江十年禁渔，退捕渔船 11.1 万艘，渔民 23.1 万人。',
    refs: [
      { title: '农业农村部（2020）', url: 'https://cjyzbgs.moa.gov.cn/tpxw/202012/t20201215_6358390.htm' },
      { title: '中国政府网（2024）', url: 'https://www.gov.cn/zccfh/2024zccfh/20240402/wzsl/' },
    ],
  },
  {
    name: '象牙雕刻师',
    text: '2017 年底前全面停止商业性象牙加工销售，34 家加工单位、143 处销售场所分两批停业。',
    refs: [
      { title: '国务院办公厅通知（2016）', url: 'https://www.gov.cn/zhengce/content/2016-12/30/content_5155017.htm' },
      { title: '新华网（2018）', url: 'https://www.xinhuanet.com/politics/2018-01/02/c_1122197436.htm' },
    ],
  },
  {
    name: '新疆采棉工',
    text: '新疆棉花的机采率已在 90% 以上（2025）。兵团的季节性采棉工从 2008 年的 68.6 万人降到 2015 年的 14.29 万人。',
    refs: [
      { title: '新华社（2025）', url: 'https://www.news.cn/20251001/f067ebccfcde4cdd97ee36bbc307ba1e/c.html' },
      { title: '新疆日报（2023）', url: 'https://www.ts.cn/xwzx/shxw/202310/t20231025_16900321.shtml' },
    ],
  },
  {
    name: '收购员、平炉炼钢工、凸版制版工……',
    text: '2015 年版《职业分类大典》一次取消了 894 个职业。',
    refs: [{ title: '央广网（2015）', url: 'http://news.cntv.cn/2015/08/05/ARTI1438763702256295.shtml' }],
  },
];

export const EMERGING: Note[] = [
  {
    name: '2024 年',
    text: '滑雪巡救员成为新职业，老年助浴员、造雪师成为新工种。',
    refs: [{ title: '人社部通知附件（2024）', url: 'https://www.gov.cn/zhengce/zhengceku/202407/P020240731502013926154.pdf' }],
  },
  {
    name: '2025 年',
    text: '无人机群飞行规划员成为新职业，睡眠健康管理师、服务犬驯养师、旅拍定制师成为新工种。',
    refs: [
      { title: '新华社（2025）', url: 'https://www.gov.cn/lianbo/bumen/202507/content_7033240.htm' },
      { title: '新华网（2025）', url: 'https://www.xinhuanet.com/edu/20250722/875f221f084f47c0a9790d75f26d73a6/c.html' },
    ],
  },
  {
    name: '2026 年',
    text: '具身智能机器人应用技术员、制香香艺师成为新职业，机场净空巡查员、低空物流员、智能体开发员成为新工种。',
    refs: [{ title: '“就业在北京”（2026）', url: 'https://tyjrswj.beijing.gov.cn/fwzl/jycy/202609/t20260911_4859156.html' }],
  },
  {
    name: '总账',
    text: '2019 年以来一共发布了 8 批 121 个新职业；2022 年版《职业分类大典》共收 1639 个职业。',
    refs: [
      { title: '新华社（2026）', url: 'http://www.xinhuanet.com/20260909/0e0b0cdb616848ce81e3658078d46d3f/c.html' },
      { title: '央视新闻（2022）', url: 'https://www.news.cn/2022-09/28/c_1129038274.htm' },
    ],
  },
  {
    name: '一个提醒',
    text: '认定的年份不等于出现的年份。滑雪场的巡逻队 2022 年就上过《人民日报》，两年后才有了正式的职业名。',
    refs: [{ title: '人民日报（2022）', url: 'http://paper.people.com.cn/rmrbwap/html/2022-01/17/nw.D110000renmrb_20220117_1-15.htm' }],
  },
];

export interface Candidate {
  name: string;
  hook: string;
  ref: Ref;
}

export const BACKLOG: Candidate[] = [
  {
    name: '种子采集员',
    hook: '一份样本至少 2500 粒，采集量又不能超过原产地种子的 20%。',
    ref: { title: '人民日报', url: 'http://yn.people.com.cn/n2/2020/0227/c378439-33831396.html' },
  },
  {
    name: '鸟类环志员',
    hook: '凌晨两点在颐和园集合，布网、测量，给 107 只北京雨燕戴上金属环。',
    ref: { title: '人民日报', url: 'http://env.people.com.cn/n1/2025/0623/c1010-40506211.html' },
  },
  {
    name: '乐高专业认证大师',
    hook: '以拼乐高为业，全球只有 21 位（2023）。',
    ref: { title: 'How-To Geek', url: 'https://www.howtogeek.com/158134/could-you-become-a-lego-certified-professional/' },
  },
  {
    name: '白蚁防治工',
    hook: '在堤坝上找蚁巢先找蘑菇：找到鸡枞菌，巢区就在它下方。',
    ref: { title: '河南省地方标准 DB41/T 1761—2024', url: 'http://www.hnsky.org.cn/upfile/202411/2024112855440377.pdf' },
  },
  {
    name: '风电场叶片维修工',
    hook: '乘吊篮升到 70 余米高空，给叶片上的细微裂缝铺玻纤布、灌环氧树脂，一台“微创手术”要做 6 个多小时。',
    ref: { title: '人民日报', url: 'http://www.china.com.cn/txt/2026-07/20/content_118607746.shtml' },
  },
  {
    name: '雪道造雪师',
    hook: '天然雪像面粉一样散，缓坡反而滑不动；要在零下 20 多摄氏度的夜里把湿度控在 45%–60%、水温控在 0–4 摄氏度，造出能压实的大颗粒雪。',
    ref: { title: '人民日报', url: 'http://paper.people.com.cn/rmrb/pc/content/202603/02/content_30142990.html' },
  },
  {
    name: '极地科考机械师',
    hook: '海拔超 3000 米、零下 27 摄氏度的南极冰盖上露天修雪地车，拧螺丝没法戴手套，干活还不能太猛，怕缺氧。',
    ref: { title: '新华社', url: 'https://www.xinhuanet.com/politics/2019-01/01/c_1123934478.htm' },
  },
  {
    name: '水下焊接工',
    hook: '下水前先得拿到商业潜水执照；常在能见度极差的水里连续施焊，既要防低温和溺水，还得提防减压病。',
    ref: { title: '新华社', url: 'https://www.xinhuanet.com/world/2019-01/10/c_1210035392.htm' },
  },
  {
    name: '深井测井工',
    hook: '把测井仪下放到几千米深的钻孔里，靠声波给漆黑高温的地层做“B 超”，油气层的探测精度能到厘米级。',
    ref: { title: '人民日报', url: 'https://www.cas.cn/cm/202305/t20230506_4886145.shtml' },
  },
  {
    name: '地质岩心编录员',
    hook: '国家岩心库有 9 个篮球场大、6 层楼高，存着超 40 万米柱状岩心；用高精度仪器扫 1 米岩心就要 1 个小时。',
    ref: { title: '央视新闻', url: 'http://www.xinhuanet.com/politics/2017-09/27/c_1121734071.htm' },
  },
  {
    name: '洞穴测量员',
    hook: '贵州绥阳双河洞水洞、旱洞交错，中外科考人员探了三十多年，测出 107 个洞口连通、总长 409.9 公里（2024）。',
    ref: { title: '人民日报', url: 'https://paper.people.com.cn/rmrb/html/2024-09/09/nw.D110000renmrb_20240909_1-17.htm' },
  },
  {
    name: '猛禽康复师',
    hook: '检查前先拿大毛巾罩住猛禽头眼做“保定”，手上必须戴真皮手套：“棉手套一抓就透，根本不起作用。”',
    ref: { title: '新京报', url: 'https://www.chinanews.com.cn/sh/2022/04-12/9726162.shtml' },
  },
  {
    name: '鲸豚救护员',
    hook: '搁浅在三亚海滩的 500 公斤领航鲸“海棠”，靠救护人员与志愿者 24 小时轮班守了 145 天才重回大海。',
    ref: { title: '人民日报', url: 'https://paper.people.com.cn/rmrb/html/2024-06/03/nw.D110000renmrb_20240603_1-14.htm' },
  },
  {
    name: '昆虫标本制作师',
    hook: '专用昆虫针长 40 毫米，按虫体大小分 0 到 5 号；给蝴蝶展翅时镊子只能轻推前翅前缘脉，蹭掉鳞粉就会影响鉴种。',
    ref: { title: '中科院昆明动物博物馆', url: 'http://museum.kiz.cas.cn/museum_kp/museum_kp2/museum_kp22/201202/t20120223_3444401.html' },
  },
  {
    name: '植物科学画师',
    hook: '把植株和花托、子房的解剖图按不同比例尺画在同一张纸上，同属植物的细小差别有时照片拍不出，得靠科学画定种；从业者说全国“不过十来个”（2014）。',
    ref: { title: '中国科学报', url: 'https://news.sciencenet.cn/sbhtmlnews/2014/3/284909.shtm?log=1' },
  },
  {
    name: '茶树种质资源收集员',
    hook: '在一片橘园里认出一株叶片比硬币还小的野生独苗“小翠舌”；长沙一处资源圃就收存了 1735 份中小叶茶树种质资源。',
    ref: { title: '农民日报', url: 'https://szb.farmer.com.cn/2023/20230322/20230322_006/20230322_006_5.htm' },
  },
  {
    name: '航天育种师',
    hook: '种子上天前要像选航天员一样做“体检”；返回地面浸种催芽期间，团队每两三个小时就得轮换观察一次。',
    ref: { title: '人民日报海外版', url: 'https://paper.people.com.cn/rmrbhwb/pc/content/202506/24/content_30081693.html' },
  },
  {
    name: '盲文点字校对员',
    hook: '一部百万字的《红楼梦》做成盲文书有 16 册，摞起来超过 1 米高；每册都要明眼人与盲人搭档“唱校”三轮，连标点和换行都要读出来。',
    ref: { title: '新华社', url: 'http://www.news.cn/local/20240424/285a3306821c4093ad42c15df8c79da0/c.html' },
  },
  {
    name: '古琴斫琴师',
    hook: '琴面杉木的木龄须在 300 到 700 年之间，经上百道工序、反复擦拭 60 余次天然生漆，每次上漆后要在荫房静置半月阴干，两三年才成一床琴。',
    ref: { title: '新华网', url: 'http://js.news.cn/20250610/5b1ff5e23b54456bafe0055bc1678f04/c.html' },
  },
  {
    name: '制香香艺师',
    hook: '一枚香珠脱模后要晾晒 7 天，做中药合香还得避开“十八反十九畏”，一款成熟的香方往往要改十几次。',
    ref: { title: '新华网', url: 'https://www.news.cn/fortune/20260924/7e8d4c31ae534da987c0cb574d23db1f/c.html' },
  },
  {
    name: '竹木简牍修复师',
    hook: '战国楚墓出土的饱水竹简残损变形，要先泡纯净水清洗，再浸无水乙醇脱水加固；荆州一处中心就修过 18 万余枚竹木简牍。',
    ref: { title: '新华社', url: 'http://www.xinhuanet.com/20250916/c16270c3fb9541a98427388c2606d7f5/c.html' },
  },
  {
    name: '具身智能机器人应用技术员',
    hook: '机器人几秒钟完成的一个抓取动作，往往要先采集几百组数据，再清洗、标注。',
    ref: { title: '人民日报海外版', url: 'https://www.news.cn/politics/20261123/9b56444bd18b40ed9ccc114be0263c4f/c.html' },
  },
  {
    name: '宠物殡葬师',
    hook: '上海市农业农村委答复代表建议时写明，宠物殡葬“是一个商业概念，而非法律概念”。',
    ref: { title: '上海市农业农村委员会', url: 'https://nyncw.sh.gov.cn/jyta/rddbjy/20260601/58a4e25dcd2a4ccaa930a21160c6260b.html' },
  },
];
