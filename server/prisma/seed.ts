import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const teas = [
  {
    id: 'anji-baicha',
    name: '安吉白茶',
    category: '绿茶',
    origin: '浙江·湖州',
    summary: '氨基酸含量极高，鲜爽清甜如饮春风。',
    description:
      '安吉白茶虽名为「白茶」，实为绿茶。其茶树为温度敏感型变种，在早春低温时新梢呈玉白色，氨基酸含量可达普通绿茶的两倍以上，故滋味格外鲜爽、几乎无苦涩。',
    flavors: ['清甜', '鲜爽', '淡雅'],
    cover: '🍃',
    color: 'linear-gradient(135deg,#a8e063,#56ab2f)',
    season: '小暑',
    price: 128,
    brewTemp: '80–85℃',
    brewTime: '2–3 分钟',
  },
  {
    id: 'longjing',
    name: '西湖龙井',
    category: '绿茶',
    origin: '浙江·杭州',
    summary: '色绿、香郁、味甘、形美，绿茶之冠。',
    description:
      '西湖龙井是中国十大名茶之首，扁平光滑、色泽嫩绿。豆香与栗香交织，入口甘鲜，回甘持久，是江南春日里最经典的一杯。',
    flavors: ['清香', '甘鲜', '回甘'],
    cover: '🌿',
    color: 'linear-gradient(135deg,#56ab2f,#a8e063)',
    season: '清明',
    price: 158,
    brewTemp: '80–85℃',
    brewTime: '1–2 分钟',
  },
  {
    id: 'biluochun',
    name: '洞庭碧螺春',
    category: '绿茶',
    origin: '江苏·苏州',
    summary: '满身白毫，卷曲如螺，花果香浓。',
    description:
      '碧螺春茶果间作，茶树与桃李梅杏相伴生长，故天然带有淡淡花果香。条索纤细卷曲，白毫显露，一嫩三鲜，饮之满口生香。',
    flavors: ['花果香', '鲜爽', '清甜'],
    cover: '🍵',
    color: 'linear-gradient(135deg,#43cea2,#185a9d)',
    price: 138,
    brewTemp: '80℃',
    brewTime: '2 分钟',
  },
  {
    id: 'tieguanyin',
    name: '安溪铁观音',
    category: '青茶',
    origin: '福建·泉州',
    summary: '兰花香高扬，「观音韵」悠长。',
    description:
      '铁观音是乌龙茶（青茶）的代表，半发酵工艺造就其独特的「兰花香、观音韵」。汤色金黄明亮，七泡有余香，是工夫茶席上的常客。',
    flavors: ['兰花香', '醇厚', '回甘'],
    cover: '🫖',
    color: 'linear-gradient(135deg,#f7971e,#ffd200)',
    season: '秋分',
    price: 168,
    brewTemp: '95–100℃',
    brewTime: '45 秒–1 分钟',
  },
  {
    id: 'dahongpao',
    name: '武夷大红袍',
    category: '青茶',
    origin: '福建·武夷山',
    summary: '岩骨花香，乌龙茶中之王者。',
    description:
      '大红袍产于武夷山丹霞岩壑之间，独特的「岩韵」来自风化岩土与云雾滋养。香气馥郁带火功香，滋味醇厚绵长，被誉为「茶中之王」。',
    flavors: ['岩韵', '醇厚', '火香'],
    cover: '⛰️',
    color: 'linear-gradient(135deg,#c31432,#240b36)',
    price: 288,
    brewTemp: '100℃',
    brewTime: '40 秒起',
  },
  {
    id: 'zhengshan',
    name: '正山小种',
    category: '红茶',
    origin: '福建·武夷山',
    summary: '松烟香、桂圆味，红茶鼻祖。',
    description:
      '正山小种是世界红茶的鼻祖，以松针松柴熏焙，带独特松烟香与桂圆甜。汤色红艳，滋味甜醇，冷天里一杯暖意十足。',
    flavors: ['松烟香', '甜醇', '桂圆味'],
    cover: '🔥',
    color: 'linear-gradient(135deg,#ee9ca7,#ffdde1)',
    season: '大雪',
    price: 148,
    brewTemp: '90–95℃',
    brewTime: '3–5 分钟',
  },
  {
    id: 'dianhong',
    name: '云南滇红',
    category: '红茶',
    origin: '云南·临沧',
    summary: '金毫显露，蜜香浓郁，甜润饱满。',
    description:
      '滇红以大叶种鲜叶制成，金毫满披，汤色红艳金圈明显。香气以蜜香、焦糖香为主，滋味浓强鲜爽，加奶亦佳。',
    flavors: ['蜜香', '浓醇', '甜润'],
    cover: '🍯',
    color: 'linear-gradient(135deg,#f12711,#f5af19)',
    price: 118,
    brewTemp: '90℃',
    brewTime: '3 分钟',
  },
  {
    id: 'baihao',
    name: '白毫银针',
    category: '白茶',
    origin: '福建·福鼎',
    summary: '毫香蜜韵，一年茶三年药七年宝。',
    description:
      '白毫银针仅取肥壮单芽，满披白毫如银似雪。不炒不揉、自然萎凋，汤色浅杏黄，毫香蜜韵，愈陈愈醇，有「一年茶、三年药、七年宝」之说。',
    flavors: ['毫香', '清润', '回甘'],
    cover: '🌸',
    color: 'linear-gradient(135deg,#e6dada,#274046)',
    season: '谷雨',
    price: 198,
    brewTemp: '85–90℃',
    brewTime: '3–5 分钟',
  },
  {
    id: 'puer',
    name: '普洱熟茶',
    category: '黑茶',
    origin: '云南·西双版纳',
    summary: '陈香醇滑，温润养胃。',
    description:
      '普洱熟茶经渥堆发酵，茶性温和。陈香、枣香、糯香交织，汤色红浓透亮，入口顺滑温润，是日常暖胃、解腻的好选择。',
    flavors: ['陈香', '醇滑', '温润'],
    cover: '🟤',
    color: 'linear-gradient(135deg,#603813,#b29f94)',
    season: '大寒',
    price: 158,
    brewTemp: '100℃',
    brewTime: '即时出汤',
  },
  {
    id: 'junshan',
    name: '君山银针',
    category: '黄茶',
    origin: '湖南·岳阳',
    summary: '黄茶珍品，三起三落舞于杯中。',
    description:
      '君山银针是中国十大名茶中唯一的黄茶，芽头肥壮、满披银毫。冲泡时芽头三起三落、立于杯中，蔚为奇观。滋味甜醇清爽，「闷黄」工艺带来独特嫩玉米香。',
    flavors: ['清甜', '醇和', '嫩香'],
    cover: '✨',
    color: 'linear-gradient(135deg,#fceabb,#f8b500)',
    price: 228,
    brewTemp: '85℃',
    brewTime: '3–5 分钟',
  },
]

const banners = [
  {
    id: 'b-solar',
    type: '节气茶',
    title: '小暑·安吉白茶',
    subtitle: '暑气初盛，一盏清鲜最解腻',
    tag: '小暑',
    color: 'linear-gradient(135deg,#43cea2,#185a9d)',
    path: '/pages/tea-detail/tea-detail?id=anji-baicha',
    sortOrder: 0,
  },
  {
    id: 'b-new',
    type: '新品',
    title: '冷萃桂花乌龙',
    subtitle: '夏日限定，低温慢萃 8 小时',
    tag: '新品',
    color: 'linear-gradient(135deg,#f7971e,#ffd200)',
    path: '/pages/tea-detail/tea-detail?id=tieguanyin',
    sortOrder: 1,
  },
  {
    id: 'b-event',
    type: '活动',
    title: '茶友线下品鉴会',
    subtitle: '周末相约，盲品挑战赢好茶',
    tag: '活动',
    color: 'linear-gradient(135deg,#c31432,#240b36)',
    path: '/pages/search/search',
    sortOrder: 2,
  },
]

const quickEntries = [
  { id: 'q-identify', name: '识茶', icon: '🍃', path: '/pages/identify/identify', color: 'linear-gradient(135deg,#56ab2f,#a8e063)', sortOrder: 0 },
  { id: 'q-brew', name: '泡茶', icon: '🫖', path: '/pages/quick/brew', color: 'linear-gradient(135deg,#f7971e,#ffd200)', sortOrder: 1 },
  { id: 'q-gift', name: '茶礼', icon: '🎁', path: '/pages/quick/gift', color: 'linear-gradient(135deg,#c31432,#240b36)', sortOrder: 2 },
  { id: 'q-diary', name: '日记', icon: '📔', path: '/pages/quick/diary', color: 'linear-gradient(135deg,#43cea2,#185a9d)', sortOrder: 3 },
]

const cultures = [
  {
    id: 'c-chajing',
    title: '陆羽与《茶经》',
    author: '陆羽（唐）',
    cover: '📜',
    color: 'linear-gradient(135deg,#8e9e82,#556b2f)',
    summary: '世界第一部茶叶专著，奠定中国茶道千年根基。',
    tag: '经典',
    content: [
      '《茶经》成书于唐代，是中国乃至世界现存最早、最完整的一部茶叶专著，作者陆羽被后世尊为「茶圣」。',
      '全书分十章，系统论述了茶的起源、器具、烹饮、产地等，将饮茶从解渴之物提升为一门雅致的文化。',
      '「茶之为饮，发乎神农氏，闻于鲁周公。」陆羽以一己之力，为后世勾勒出中国茶文化的完整版图。',
    ],
  },
  {
    id: 'c-gongfu',
    title: '潮汕工夫茶 21 式',
    author: '潮汕茶俗',
    cover: '🍵',
    color: 'linear-gradient(135deg,#b24592,#f15f79)',
    summary: '一壶三杯，二十一式，尽显待客之道。',
    tag: '非遗',
    content: [
      '潮汕工夫茶是中国茶艺的活化石，以「壶小、杯小、茶浓」为特点，讲究「关公巡城、韩信点兵」的匀汤之法。',
      '完整流程共有二十一式，从治器、纳茶、候汤到冲点、刮沫、淋罐，每一步皆有讲究，是国家级非物质文化遗产。',
      '「茶三酒四踢跎二」，三只杯围圈而坐，体现的正是潮汕人重情守礼、和敬清寂的生活哲学。',
    ],
  },
]

const courses = [
  { id: 'course-1', title: '零基础识茶入门', desc: '10 分钟看懂六大茶类', icon: '🍃', sortOrder: 0 },
  { id: 'course-2', title: '盖碗冲泡十二式', desc: '手把手教你泡好一壶茶', icon: '🫖', sortOrder: 1 },
  { id: 'course-3', title: '茶礼与待客之道', desc: '送对茶，更送心意', icon: '🎁', sortOrder: 2 },
  { id: 'course-4', title: '我的茶日记', desc: '记录每日一盏清欢', icon: '📔', sortOrder: 3 },
]

const gifts = [
  { id: 'gift-spring', name: '春茶尝鲜礼盒', desc: '龙井 + 碧螺春 · 清新开场', emoji: '🌿', color: 'linear-gradient(135deg,#56ab2f,#a8e063)', price: 268, sortOrder: 0 },
  { id: 'gift-yan', name: '岩韵工夫礼盒', desc: '大红袍 + 铁观音 · 浓情厚意', emoji: '⛰️', color: 'linear-gradient(135deg,#c31432,#240b36)', price: 398, sortOrder: 1 },
  { id: 'gift-winter', name: '暖冬红茶礼盒', desc: '正山小种 + 滇红 · 温润相随', emoji: '🔥', color: 'linear-gradient(135deg,#f12711,#f5af19)', price: 228, sortOrder: 2 },
]

async function main() {
  console.log('Seeding database...')

  for (const tea of teas) {
    await prisma.tea.upsert({ where: { id: tea.id }, update: tea, create: tea })
  }
  for (const banner of banners) {
    await prisma.banner.upsert({ where: { id: banner.id }, update: banner, create: banner })
  }
  for (const entry of quickEntries) {
    await prisma.quickEntry.upsert({ where: { id: entry.id }, update: entry, create: entry })
  }
  for (const culture of cultures) {
    await prisma.culture.upsert({ where: { id: culture.id }, update: culture, create: culture })
  }
  for (const course of courses) {
    await prisma.course.upsert({ where: { id: course.id }, update: course, create: course })
  }
  for (const gift of gifts) {
    await prisma.gift.upsert({ where: { id: gift.id }, update: gift, create: gift })
  }

  console.log(`Seeded ${teas.length} teas, ${banners.length} banners, ${cultures.length} cultures, ${courses.length} courses, ${gifts.length} gifts`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
