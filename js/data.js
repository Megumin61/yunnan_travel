/* ========================================
   数据模块 · 猫猫旅行主题
   ======================================== */

// 图片资源（水彩猫猫主题）
export const IMAGES = {
    heroBg: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/742d5df8-ab01-4206-bbaa-b611c6e01449/d13069976df743b58d35c475eef9041d.png',
    erhai: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/de583160-1829-4a63-9f02-47d2594411f2/601a7b61a34a47f6a82ef4356ef896e3.png',
    lijiang: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/989bea01-6479-4e21-8ab0-973d896d7d42/4fe3e31397b24f3398b8b4644b92232d.png',
    snow: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/58a18f10-0250-4b80-8eb8-b4589ed98a8a/dbdc278594b84da5a03fc51a495a4a4e.png',
    blueValley: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/53778c3d-0c6d-4e04-9907-5946afe5856c/1eb8a635fa944c8bb607b97660f8ea9a.png',
    xizhou: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/4cecb42a-e6e1-4870-8219-adc222ad8a85/6560c1b5edbc4939b3e3c85a9fafdc61.png',
    cycling: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/c0bff545-dae9-4473-9b8b-b86d4e36df55/5f218fbc4ce24e01a39102079146a14f.png',
    jacaranda: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/3d005e1d-92b9-4092-9695-02b899f97386/18e2fcd0606e460985772e287a54a51d.png',
    luoping: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/ab55ce6c-12ce-4333-ae9a-ce290a7ac104/2132f143e965450480f7a9b58262e9c7.png',
    stay: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/208ccea7-67f3-4eab-9d0b-0e028ebe3713/3fb03edfbc1949b9b6243f7e18588bf4.png',
    mascot: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/f382c327-54b2-4e7b-9214-c3a58d5a3453/a1bb74c6e76d41c0922fa6447fb74ffa.png',
    pathCat: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/abed48ee-0f44-425f-8263-10c106edb01a/6d1228aaab124418b96a70145bf36333.png',
    mapCat: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/copilot/83bffd60-9596-4959-abba-9dd3877a2500/e5cc175e3f10473eb0363ac8ae686d51.png'
};

// 概览卡片（4 张）
export const OVERVIEW_DATA = [
    {
        icon: 'ri-map-pin-line',
        title: '经典环线',
        sub: 'Classic Loop',
        desc: '大理古城出发 → 喜洲 → 双廊 → 丽江 → 玉龙雪山 → 束河，五天四夜慢慢走。',
        statNum: 480,
        statUnit: '公里',
        color: '#c89878',
        bg: 'rgba(200, 152, 120, 0.12)'
    },
    {
        icon: 'ri-camera-3-line',
        title: '精选机位',
        sub: 'Photo Spots',
        desc: '白族建筑、海景栈道、雪山前景、蓝花楹紫海，每个机位都有最佳拍摄时段。',
        statNum: 42,
        statUnit: '处',
        color: '#d8a79a',
        bg: 'rgba(216, 167, 154, 0.12)'
    },
    {
        icon: 'ri-home-heart-line',
        title: '主理人民宿',
        sub: 'Cozy Stays',
        desc: '白族院落、纳西小筑、海景民宿，每一家都带猫咪，让你的旅途多几分温柔。',
        statNum: 12,
        statUnit: '家',
        color: '#a9b89a',
        bg: 'rgba(169, 184, 154, 0.14)'
    },
    {
        icon: 'ri-heart-pulse-line',
        title: '健康无忧',
        sub: 'Safe Travel',
        desc: '高原反应自测、急救包清单、索道预约、路况提醒，让你玩得安心。',
        statNum: 24,
        statUnit: '项',
        color: '#b8a0b4',
        bg: 'rgba(184, 160, 180, 0.14)'
    }
];

// 行程时间线（5 天）· 每天猫咪的小日记
export const ROUTE_DATA = [
    {
        day: '01',
        label: 'Day One',
        title: '初抵大理 · 白日梦开始',
        path: '大理机场 → 大理古城 → 人民路散步',
        desc: '柚柚猫第一次戴上小草帽，跳进洱海边的咖啡馆。古城的石板路、慢步的行人、远远的苍山剪影。',
        tags: ['飞机抵达', '古城漫步', '人民路咖啡'],
        catNote: '"今天第一次看见那么大的湖，猫爪踩进沙子凉凉的，想吃小鱼干了～" —— 柚柚'
    },
    {
        day: '02',
        label: 'Day Two',
        title: '洱海骑行 · 风与湖面',
        path: '海西骑行 → 喜洲古镇 → 海舌公园 → 双廊',
        desc: '沿海西公路一路骑到喜洲。午后的田园白得像一幅水彩画。傍晚入住双廊海景民宿，看夕阳把洱海染成蜜色。',
        tags: ['环海骑行', '喜洲粑粑', '海舌落日'],
        catNote: '"骑行帽风吹起来真舒服，喜洲粑粑好香好香，一定要打包两个。" —— 橘橘'
    },
    {
        day: '03',
        label: 'Day Three',
        title: '双廊转场丽江 · 穿山越岭',
        path: '双廊日出 → 洱源温泉 → 丽江古城',
        desc: '清晨在双廊看日出，午餐吃一顿石锅鱼。下午穿越苍山，抵达丽江。夜晚逛四方街，听民谣。',
        tags: ['日出', '温泉', '古城酒吧'],
        catNote: '"丽江的石板路好像迷宫，躲在老板娘的披肩下睡着了。" —— 豆豆'
    },
    {
        day: '04',
        label: 'Day Four',
        title: '玉龙雪山 · 云端冰川',
        path: '玉龙雪山大索道 → 冰川公园 → 蓝月谷 → 甘海子',
        desc: '戴上氧气瓶，坐索道直达 4506 米。冰川公园白雪皑皑，蓝月谷湖水清透如琉璃。下午返回丽江休息。',
        tags: ['高海拔', '冰川徒步', '蓝月谷'],
        catNote: '"围巾要紧紧系好，山上的风真的像针一样，但星空特别近。" —— 毛毛'
    },
    {
        day: '05',
        label: 'Day Five',
        title: '束河慢生活 · 与山告别',
        path: '束河古镇 → 茶马花街 → 丽江机场返程',
        desc: '最后一天慢慢走。束河比丽江更安静，适合买伴手礼。中午吃纳西烤鱼，下午悠悠返程。',
        tags: ['束河古镇', '伴手礼', '返程'],
        catNote: '"把小草帽放进包里，明年春天我们还要一起来。" —— 柚柚'
    }
];

// 洱海骑行 Tabs
export const ERHAI_DATA = [
    {
        key: 'west',
        title: '海西 · 田园风光线',
        distance: '38',
        time: '4h',
        level: '休闲',
        desc: '海西是洱海最经典的一段。白族田园、海边栈道、田野里的风马旗，非常适合新手骑行。柚柚猫最爱这段，沿途有很多咖啡馆可以歇脚。',
        spots: [
            { icon: 'ri-plant-line', name: '喜洲古镇', desc: '白族建筑群代表' },
            { icon: 'ri-water-flash-line', name: '海舌公园', desc: '突入湖心的观景地' },
            { icon: 'ri-coffee-line', name: '才村码头', desc: '拍照咖啡休息点' },
            { icon: 'ri-restaurant-line', name: '金花午餐', desc: '白族特色三道茶' }
        ]
    },
    {
        key: 'east',
        title: '海东 · 高瞰湖景线',
        distance: '42',
        time: '5h',
        level: '中级',
        desc: '海东多丘陵，视野开阔。能俯瞰整个洱海，日落最美。骑行有一定难度，适合有经验的朋友。',
        spots: [
            { icon: 'ri-sun-line', name: '文笔村', desc: '海东日出观景台' },
            { icon: 'ri-building-line', name: '挖色古镇', desc: '古朴白族渔村' },
            { icon: 'ri-camera-line', name: '小普陀', desc: '湖心小岛机位' },
            { icon: 'ri-restaurant-2-line', name: '双廊', desc: '豆豆猫宵夜点' }
        ]
    },
    {
        key: 'north',
        title: '海北 · 湿地生态线',
        distance: '26',
        time: '3h',
        level: '轻松',
        desc: '环绕洱海北岸，沿途是湿地与花田。这段平坦好走，特别适合亲子或猫咪同行（可爱的小推车哦）。',
        spots: [
            { icon: 'ri-leaf-line', name: '上关花海', desc: '五一花开正盛' },
            { icon: 'ri-plant-line', name: '沙村湿地', desc: '观鸟胜地' },
            { icon: 'ri-bird-line', name: '沙溪古镇', desc: '茶马古道驿站' },
            { icon: 'ri-compass-3-line', name: '苍山西麓', desc: '云雾缭绕机位' }
        ]
    },
    {
        key: 'full',
        title: '环湖全程线',
        distance: '128',
        time: '2天',
        level: '挑战',
        desc: '一整圈完整绕洱海，需要两天时间分两段完成。建议装备：电助力自行车、头盔、手套、防晒衣、补给水壶。',
        spots: [
            { icon: 'ri-time-line', name: 'Day 1', desc: '大理→喜洲→双廊' },
            { icon: 'ri-time-line', name: 'Day 2', desc: '双廊→挖色→大理' },
            { icon: 'ri-tools-line', name: '装备租赁', desc: '古城内多家店铺' },
            { icon: 'ri-map-2-line', name: 'APP推荐', desc: '奥维互动地图' }
        ]
    }
];

// 玉龙雪山 Tips 卡片
export const SNOW_TIPS = [
    {
        icon: 'ri-ticket-2-line',
        title: '索道门票',
        desc: '大索道 182 元含进山 + 100 元保险，需提前一天预约（尤其五一高峰期）。'
    },
    {
        icon: 'ri-time-line',
        title: '最佳时间',
        desc: '8:00-10:00 到达山门，避开中午云雾，也避开客流高峰。'
    },
    {
        icon: 'ri-cloudy-line',
        title: '天气判断',
        desc: '前一天晚上查看丽江天气，如果次日大雨，建议改行束河或泸沽湖。'
    },
    {
        icon: 'ri-t-shirt-line',
        title: '穿搭推荐',
        desc: '冲锋衣 + 抓绒 + 保暖帽。山下 22℃ 山上 -2℃，注意分层穿着。'
    },
    {
        icon: 'ri-first-aid-kit-line',
        title: '防高反',
        desc: '提前 2 天服用红景天，现场购买氧气瓶备用，不要奔跑。'
    }
];

// 民宿（12 家）
export const STAYS_DATA = [
    { cat: '大理', name: '苍山慢舍', tag: '海景 VIP', location: '大理古城', rating: 4.9, price: 888, features: ['海景房', '带阳台', '早餐', '宠物友好'], desc: '面朝苍山，背靠古城' },
    { cat: '大理', name: '喜洲白月', tag: '白族院落', location: '喜洲古镇', rating: 4.8, price: 666, features: ['百年老宅', '三道茶', '田园', '天台'], desc: '被田园包围的百年白族老宅' },
    { cat: '大理', name: '双廊日出', tag: '网红民宿', location: '双廊', rating: 4.7, price: 1288, features: ['无边泳池', '日出房', '摄影', '下午茶'], desc: '打卡无边泳池看日出' },
    { cat: '大理', name: '猫猫咖啡屋', tag: '猫咪主题', location: '大理古城', rating: 4.9, price: 558, features: ['宠物猫 6 只', '手冲咖啡', '庭院', '书屋'], desc: '主理人养了 6 只可爱猫咪' },
    { cat: '丽江', name: '纳西小筑', tag: '纳西风情', location: '丽江古城', rating: 4.8, price: 788, features: ['中庭', '古朴', '茶艺', '管家'], desc: '四方街旁的安静院子' },
    { cat: '丽江', name: '束河雪山', tag: '雪山景观', location: '束河古镇', rating: 4.9, price: 1088, features: ['正对雪山', '大露台', '温泉池', '早餐'], desc: '抬头就能看到玉龙雪山' },
    { cat: '丽江', name: '青旅蜗居', tag: '年轻人首选', location: '丽江古城', rating: 4.6, price: 198, features: ['青年旅舍', '公共空间', '活动', '猫咪'], desc: '适合独自旅行认识朋友' },
    { cat: '丽江', name: '云上花园', tag: '花园别墅', location: '束河古镇', rating: 4.9, price: 2088, features: ['独立别墅', '花园', '泳池', '管家'], desc: '整栋别墅独享' },
    { cat: '丽江', name: '小桥流水居', tag: '古镇核心', location: '丽江古城', rating: 4.7, price: 688, features: ['临水', '三层小楼', '设计', '亲子'], desc: '推窗就是小桥流水' },
    { cat: '大理', name: '才村咖啡宿', tag: '文艺', location: '大理才村', rating: 4.8, price: 688, features: ['咖啡馆', '一楼咖啡', '海景', '自驾'], desc: '一楼就是文艺咖啡馆' },
    { cat: '大理', name: '海东落日岬', tag: '日落绝佳', location: '大理海东', rating: 4.9, price: 1188, features: ['全景房', '日落', '私厨', '按摩'], desc: '全景玻璃屋看日落' },
    { cat: '丽江', name: '束河猫咖宿', tag: '猫咪主题', location: '束河古镇', rating: 5.0, price: 888, features: ['12 只猫', '阅读', '院落', '早餐'], desc: '12 只流浪猫的家，附带住宿' }
];

// 民宿过滤
export const STAY_FILTERS = [
    { key: 'all', label: '全部 · 12 家' },
    { key: '大理', label: '大理 · 6 家' },
    { key: '丽江', label: '丽江 · 6 家' },
    { key: '猫咪主题', label: '🐱 猫咪主题' },
    { key: '海景', label: '海景民宿' }
];

// 鲜花季拍照机位（9 张 masonry）
export const BLOOM_DATA = [
    { name: '罗平油菜花海', location: '曲靖罗平', img: 'luoping', tag: '4 月底', month: '4-5月', best: '日出日落', star: '★★★★★' },
    { name: '丽江蓝花楹', location: '丽江古城四方街', img: 'jacaranda', tag: '五月限定', month: '5 月中', best: '傍晚', star: '★★★★☆' },
    { name: '洱海樱花路', location: '大理海西公路', img: 'cycling', tag: '早春尾声', month: '4-5月', best: '上午', star: '★★★★' },
    { name: '喜洲蔷薇院', location: '喜洲古镇', img: 'xizhou', tag: '白族院落', month: '5 月初', best: '午后', star: '★★★★★' },
    { name: '束河古镇紫藤', location: '束河茶马花街', img: 'mapCat', tag: '紫色浪漫', month: '4-5月', best: '上午', star: '★★★★' },
    { name: '蓝月谷芍药园', location: '玉龙雪山脚下', img: 'blueValley', tag: '高山花海', month: '5 月中', best: '全天', star: '★★★★★' },
    { name: '大理郁金香园', location: '大理大花园', img: 'erhai', tag: '网红打卡', month: '4-5月', best: '上午', star: '★★★★' },
    { name: '丽江玫瑰庄园', location: '玉龙雪山景区', img: 'snow', tag: '玫瑰花海', month: '5 月', best: '全天', star: '★★★★★' },
    { name: '双廊日落花田', location: '双廊', img: 'pathCat', tag: '诗意', month: '5 月', best: '傍晚', star: '★★★★☆' }
];

// 健康 Tips（6 条）
export const HEALTH_TIPS = [
    { icon: 'ri-water-percent-line', title: '多喝温水', desc: '高原干燥，每天至少 2L 温水，帮助代谢和缓解头痛。' },
    { icon: 'ri-moon-line', title: '充足睡眠', desc: '前一晚不熬夜，抵达当日避免剧烈运动，让身体适应。' },
    { icon: 'ri-medicine-bottle-line', title: '红景天', desc: '出发前 3-7 天开始服用，到达后继续服用 5-7 天。' },
    { icon: 'ri-restaurant-2-line', title: '清淡饮食', desc: '避免暴饮暴食和饮酒，选择高糖低脂的食物补充能量。' },
    { icon: 'ri-first-aid-kit-line', title: '携带氧气', desc: '山上可以购买便携氧气罐，头晕恶心时立即吸氧。' },
    { icon: 'ri-alarm-warning-line', title: '识别警报', desc: '严重头痛、呕吐、失眠、口唇青紫需立即下撤就医。' }
];

// 症状自测
export const SYMPTOMS = [
    { key: 'headache', label: '轻微头痛', weight: 1 },
    { key: 'dizzy', label: '头晕目眩', weight: 2 },
    { key: 'tired', label: '乏力倦怠', weight: 1 },
    { key: 'sleep', label: '失眠多梦', weight: 1 },
    { key: 'nausea', label: '恶心呕吐', weight: 3 },
    { key: 'breath', label: '胸闷气短', weight: 3 },
    { key: 'heart', label: '心跳加速', weight: 2 },
    { key: 'appetite', label: '食欲下降', weight: 1 }
];

// 行李清单（12 项）
export const KIT_LIST = [
    { emoji: '🧥', name: '冲锋衣' },
    { emoji: '🧣', name: '保暖围巾' },
    { emoji: '🧢', name: '防晒帽' },
    { emoji: '🥾', name: '登山鞋' },
    { emoji: '🕶️', name: '墨镜' },
    { emoji: '🧴', name: '高倍防晒' },
    { emoji: '💧', name: '保温水杯' },
    { emoji: '💊', name: '红景天胶囊' },
    { emoji: '🫧', name: '便携氧气' },
    { emoji: '🔋', name: '暖宝宝' },
    { emoji: '📱', name: '充电宝' },
    { emoji: '🐟', name: '猫咪零食*' }
];

// 路况查询（3 条高速）
export const HIGHWAY_DATA = [
    { name: 'G56 杭瑞高速 · 大丽段', status: 'good', text: '通畅 · 92 km/h' },
    { name: '大丽公路 S221', status: 'warning', text: '喜洲段施工减速' },
    { name: '丽江-玉龙景区道路', status: 'warning', text: '五一日均拥堵 2h' },
    { name: 'G5611 大瑞高速', status: 'good', text: '通畅 · 98 km/h' },
    { name: '丽宁公路 S308', status: 'danger', text: '部分路段管制' }
];

// 景点预约
export const BOOKING_SPOTS = [
    { icon: 'ri-mountain-line', name: '玉龙雪山大索道', status: 'tight', quota: '当日剩余 23 张', time: '4/30 开放预约' },
    { icon: 'ri-building-2-line', name: '丽江古城 · 木府', status: 'good', quota: '当日剩余 186 张', time: '随时可约' },
    { icon: 'ri-ancient-gate-line', name: '大理崇圣寺三塔', status: 'good', quota: '当日剩余 210 张', time: '需身份证' },
    { icon: 'ri-plant-line', name: '蓝月谷生态区', status: 'tight', quota: '当日剩余 42 张', time: '限时 2h' },
    { icon: 'ri-water-flash-line', name: '洱海月湿地公园', status: 'good', quota: '免费预约', time: '8:00-18:00' },
    { icon: 'ri-sailboat-line', name: '洱海游船（喜洲）', status: 'full', quota: '今日已满', time: '5/1 可约' }
];

// 路线地图节点坐标（SVG viewBox 100x110）
export const MAP_NODES = [
    {
        x: 20, y: 75, name: '大理机场', type: 'start',
        day: 'Day 01',
        tagline: '启程 · 云上降落',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/eeb193d3-9bd1-4b1a-a4e5-478c9b6706d0/image_1776744239_1_1.jpg',
        bestTime: '09:00 · 晨光',
        highlight: '从空中俯瞰苍洱，抵达第一口米酒咖啡。'
    },
    {
        x: 28, y: 65, name: '大理古城', type: 'city',
        day: 'Day 01',
        tagline: '石板路 · 风花雪月',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/d2c979db-f2c9-4119-ab66-c944608f7e1f/image_1776744249_2_1.jpg',
        bestTime: '16:00 · 斜阳',
        highlight: '五华楼、洋人街、人民路的慢咖啡与猫。'
    },
    {
        x: 35, y: 52, name: '喜洲', type: 'spot',
        day: 'Day 02',
        tagline: '白族田园 · 粑粑飘香',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/883711ae-4ce5-4aa0-b9d4-48c23b260f11/image_1776744258_1_1.jpg',
        bestTime: '10:00 · 田野',
        highlight: '三坊一照壁的百年白院，金色麦田与风马旗。'
    },
    {
        x: 45, y: 42, name: '双廊', type: 'spot',
        day: 'Day 02',
        tagline: '洱海一颗眼泪',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/f3cfa1b8-b156-46ac-8d05-02d8be1901fd/image_1776744264_1_1.jpg',
        bestTime: '06:20 · 日出',
        highlight: '清晨薄雾中的湖面，海景民宿的无边泳池。'
    },
    {
        x: 58, y: 32, name: '玉龙雪山', type: 'peak',
        day: 'Day 04',
        tagline: '4506m · 云端冰川',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/da238c2c-7f1d-4520-a34b-d7ad24870429/image_1776744271_2_1.jpg',
        bestTime: '08:30 · 雪光',
        highlight: '冰川公园的蓝白世界，脚下云海翻涌。'
    },
    {
        x: 68, y: 42, name: '丽江', type: 'city',
        day: 'Day 03',
        tagline: '古城夜灯 · 纳西小曲',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/98ef8b4a-e203-4588-8f59-1f894c927711/image_1776744282_2_3.jpg',
        bestTime: '20:00 · 夜色',
        highlight: '四方街的灯火与流水，酒吧里的民谣。'
    },
    {
        x: 75, y: 52, name: '束河', type: 'spot',
        day: 'Day 05',
        tagline: '茶马古道的余温',
        photo: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/df7c4b12-4d61-46cc-9f20-0264c52cfd11/image_1776744289_1_1.jpg',
        bestTime: '11:00 · 慢时光',
        highlight: '比丽江更慢的石板街，青旅、手作与猫。'
    }
];

// 海拔曲线数据
export const ALTITUDE_POINTS = [
    { x: 0, y: 2000, label: '大理' },
    { x: 15, y: 2090, label: '双廊' },
    { x: 35, y: 2400, label: '丽江' },
    { x: 55, y: 3100, label: '甘海子' },
    { x: 70, y: 3850, label: '云杉坪' },
    { x: 85, y: 4506, label: '冰川公园' },
    { x: 100, y: 4680, label: '顶峰' }
];

// 猫猫 Story 章节（3 章）
export const STORY_DATA = [
    {
        num: 'Ch.01',
        img: 'erhai',
        title: '柚柚猫遇见洱海',
        lines: [
            '柚柚戴上了外婆亲手编的小草帽，从家门口的咖啡馆出发，坐上了飞往大理的航班。',
            '洱海比她想象中大得多。风吹过耳朵，沙沙的像春天的声音。',
            '她第一次知道，原来猫也可以有假期。'
        ],
        quote: '"风里有云的味道，还有一点点海腥味。" —— 柚柚'
    },
    {
        num: 'Ch.02',
        img: 'snow',
        title: '毛毛在雪山之巅',
        lines: [
            '毛毛是大理小院里的常驻灰猫，这次她穿着小小的滑雪镜和针织围巾。',
            '索道把她带到了 4506 米的冰川公园。积雪漫过肚子，她小心翼翼地走。',
            '往下看，是整个云海。她觉得自己像一只小小的雪团。'
        ],
        quote: '"如果把云踩在爪子下，是一种什么样的感觉呢？" —— 毛毛'
    },
    {
        num: 'Ch.03',
        img: 'stay',
        title: '橘橘的午后时光',
        lines: [
            '在喜洲一家白族老宅改造的民宿里，橘橘猫穿着一件缂丝的小汉服。',
            '桌上摆着三道茶，阳光透过雕花窗棂打在地板上。她打了一个长长的哈欠。',
            '这可能是她这辈子见过的，最温柔的下午。'
        ],
        quote: '"时间在这里走得比别处慢一些。" —— 橘橘'
    }
];