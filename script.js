const STORAGE_KEYS = {
  favorites: "dwGuide:favorites",
  history: "dwGuide:history",
  undo: "dwGuide:undoStack"
};

const tagGroups = [
  { key: "budget", title: "预算", items: ["500以内", "500-1000", "1000+"] },
  { key: "scene", title: "场景", items: ["上课", "通勤", "约会", "健身", "旅行", "送礼"] },
  { key: "style", title: "风格", items: ["低调", "街头", "复古", "甜酷", "运动", "轻奢"] }
];

const extraTagGroups = [
  { key: "category", title: "品类", items: ["球鞋", "卫衣", "包", "耳机", "手表", "香水"] },
  { key: "concern", title: "顾虑", items: ["怕撞款", "怕踩雷", "不知道尺码", "不知道怎么搭", "想要性价比"] }
];

const loadingLines = [
  "正在帮你筛掉不适合的选项...",
  "正在比对预算、风格和使用场景...",
  "正在找更适合你的那几个选择..."
];

const productData = [
  {
    id: "product-001",
    name: "灰白低帮通勤球鞋",
    category: "球鞋",
    priceRange: "¥599-799",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-001",
    dewuFavoriteId: "dw-fav-001",
    recommendationScore: 92,
    suitableScenes: ["上课", "通勤", "旅行"],
    styleTags: ["低调", "运动", "高性价比"],
    reason: "这双更适合日常穿，不容易出错，灰白配色也不太挑裤子。",
    riskTip: "鞋底不是特别软，走路很多的话可以先看评价里的脚感反馈。",
    sizeTip: "脚背高可以考虑大半码，喜欢包裹感就按平时码。",
    outfitTip: "直筒牛仔裤、灰色卫裤、黑色工装裤都能接住。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-001"]
  },
  {
    id: "product-002",
    name: "黑白复古板鞋",
    category: "球鞋",
    priceRange: "¥429-629",
    imageUrl: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-002",
    dewuFavoriteId: "dw-fav-002",
    recommendationScore: 88,
    suitableScenes: ["上课", "约会", "通勤"],
    styleTags: ["复古", "低调", "学生党"],
    reason: "预算卡得比较紧的话，先别冲贵的，这款胜在干净好搭。",
    riskTip: "鞋型偏窄，宽脚试穿会更稳。",
    sizeTip: "宽脚建议大半码，瘦脚正常选。",
    outfitTip: "配深色牛仔裤和短夹克最稳，想松弛一点就搭宽松卫裤。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-002"]
  },
  {
    id: "product-003",
    name: "电光蓝缓震跑鞋",
    category: "球鞋",
    priceRange: "¥899-1199",
    imageUrl: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-003",
    dewuFavoriteId: "dw-fav-003",
    recommendationScore: 84,
    suitableScenes: ["健身", "旅行", "通勤"],
    styleTags: ["运动", "街头"],
    reason: "喜欢街头感可以冲，但它不算特别百搭，适合衣柜里基础色比较多的人。",
    riskTip: "颜色存在感强，平时穿搭太花会容易乱。",
    sizeTip: "正常脚型按平时码，跑步厚袜可以大半码。",
    outfitTip: "上身尽量压住颜色，黑白灰外套会更干净。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-003"]
  },
  {
    id: "product-004",
    name: "炭黑重磅连帽卫衣",
    category: "卫衣",
    priceRange: "¥399-699",
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-004",
    dewuFavoriteId: "dw-fav-004",
    recommendationScore: 90,
    suitableScenes: ["上课", "旅行", "约会"],
    styleTags: ["低调", "街头", "学生党"],
    reason: "第一次买潮牌卫衣可以从黑灰入手，耐穿也不容易踩雷。",
    riskTip: "厚度偏高，南方春秋可能会热。",
    sizeTip: "想要街头松弛感选大一码，日常合身就正常码。",
    outfitTip: "下身配直筒裤，鞋子用白灰色会轻一点。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-004"]
  },
  {
    id: "product-005",
    name: "奶白短款拉链卫衣",
    category: "卫衣",
    priceRange: "¥459-759",
    imageUrl: "https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-005",
    dewuFavoriteId: "dw-fav-005",
    recommendationScore: 86,
    suitableScenes: ["约会", "上课", "通勤"],
    styleTags: ["甜酷", "复古", "低调"],
    reason: "想低调但有点质感，这个更稳，浅色会让整套看起来干净。",
    riskTip: "浅色更容易显脏，通勤频繁要考虑打理成本。",
    sizeTip: "肩宽正常选平时码，想短款利落不要盲目加码。",
    outfitTip: "搭深蓝牛仔裤或黑色半裙，甜酷感会出来。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-005"]
  },
  {
    id: "product-006",
    name: "尼龙月牙斜挎包",
    category: "包",
    priceRange: "¥299-499",
    imageUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-006",
    dewuFavoriteId: "dw-fav-006",
    recommendationScore: 89,
    suitableScenes: ["通勤", "旅行", "上课"],
    styleTags: ["低调", "街头", "高性价比"],
    reason: "这款不是最便宜，但容量和搭配都稳，出门背它不用想太多。",
    riskTip: "尼龙材质偏休闲，正式场合不一定合适。",
    sizeTip: "能放折叠伞和小水杯，但不适合装大电脑。",
    outfitTip: "搭宽松衬衫、卫衣或短外套都自然。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-006"]
  },
  {
    id: "product-007",
    name: "银灰降噪耳机",
    category: "耳机",
    priceRange: "¥799-1099",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-007",
    dewuFavoriteId: "dw-fav-007",
    recommendationScore: 91,
    suitableScenes: ["通勤", "旅行", "送礼"],
    styleTags: ["低调", "轻奢", "运动"],
    reason: "送礼的话这款更安全，不太挑对方风格，实用感也强。",
    riskTip: "头戴式夏天会闷，怕热的人可以看入耳款。",
    sizeTip: "头梁可调，眼镜党要留意夹耳反馈。",
    outfitTip: "灰黑穿搭里露出来很顺，拍照也不会抢戏。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-007"]
  },
  {
    id: "product-008",
    name: "雾黑方形运动手表",
    category: "手表",
    priceRange: "¥899-1299",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-008",
    dewuFavoriteId: "dw-fav-008",
    recommendationScore: 85,
    suitableScenes: ["健身", "通勤", "送礼"],
    styleTags: ["运动", "低调", "轻奢"],
    reason: "这款适合想稳一点的人，不适合追求强辨识度的人。",
    riskTip: "表盘偏运动，正装场景会弱一点。",
    sizeTip: "手腕细选小表径，表带别留太长。",
    outfitTip: "搭运动外套或黑色衬衫都行，干净利落。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-008"]
  },
  {
    id: "product-009",
    name: "冷木质中性香",
    category: "香水",
    priceRange: "¥559-899",
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-009",
    dewuFavoriteId: "dw-fav-009",
    recommendationScore: 87,
    suitableScenes: ["约会", "送礼", "通勤"],
    styleTags: ["低调", "轻奢", "复古"],
    reason: "想送礼又怕太冒险，木质调比甜香更安全一点。",
    riskTip: "留香不是猛的那种，喜欢很强存在感的人可能嫌淡。",
    sizeTip: "小容量更适合先试，不确定喜好别直接大瓶。",
    outfitTip: "适合干净衬衫、针织、长外套这类不吵的搭配。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-009"]
  },
  {
    id: "product-010",
    name: "紫雾街头双肩包",
    category: "包",
    priceRange: "¥699-999",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-010",
    dewuFavoriteId: "dw-fav-010",
    recommendationScore: 82,
    suitableScenes: ["上课", "旅行", "健身"],
    styleTags: ["街头", "甜酷", "运动"],
    reason: "想更有辨识度可以看它，颜色有记忆点，但不算万能。",
    riskTip: "紫色点缀会挑衣服，衣柜基础色少的话先谨慎。",
    sizeTip: "能放 14 寸电脑，肩带偏厚，娇小身材别装太满。",
    outfitTip: "黑色短外套、灰色卫裤、银色配饰会比较顺。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-010"]
  },
  {
    id: "product-011",
    name: "松石绿宽松棒球衫",
    category: "卫衣",
    priceRange: "¥529-829",
    imageUrl: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-011",
    dewuFavoriteId: "dw-fav-011",
    recommendationScore: 83,
    suitableScenes: ["约会", "上课", "旅行"],
    styleTags: ["街头", "复古", "甜酷"],
    reason: "想要一点潮流感但别太夸张，这件可以把基础裤子穿出层次。",
    riskTip: "颜色有存在感，不适合每天想省心出门的人。",
    sizeTip: "版型偏宽，肩窄可以按正常码，别过度 oversize。",
    outfitTip: "内搭白 T，下面配水洗牛仔或黑色短裙都好看。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-011"]
  },
  {
    id: "product-012",
    name: "极简黑色入耳耳机",
    category: "耳机",
    priceRange: "¥399-699",
    imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80",
    productUrl: "https://example.com/dewu/product-012",
    dewuFavoriteId: "dw-fav-012",
    recommendationScore: 86,
    suitableScenes: ["上课", "通勤", "健身"],
    styleTags: ["低调", "运动", "高性价比"],
    reason: "上课通勤都能用，价格不算飘，黑色也最省心。",
    riskTip: "入耳式久戴会有压迫感，耳道敏感的人先谨慎。",
    sizeTip: "换小号耳塞更稳，运动时不容易掉。",
    outfitTip: "没什么搭配负担，黑色配件会让整套更利落。",
    statusTag: "初始推荐",
    relatedFeedbackIds: ["fb-012"]
  }
];

const dewuFeedbackData = [
  {
    id: "fb-001",
    platform: "得物",
    authorName: "@鞋柜快放不下了",
    publishTime: "1周前",
    title: "通勤五天后",
    excerpt: "通勤穿了五天，优点是真的好搭，缺点是鞋底没有想象中软，走路多的人要考虑一下。",
    sourceUrl: "https://example.com/dewu/post-001",
    tags: ["通勤实穿", "鞋底偏硬", "百搭"],
    relatedProduct: "product-001",
    relatedCategory: "球鞋",
    relatedScenario: "通勤",
    feedbackType: "商品评价"
  },
  {
    id: "fb-002",
    platform: "得物",
    authorName: "@今天也穿板鞋",
    publishTime: "3天前",
    title: "黑白真的省事",
    excerpt: "黑白配色比想象中耐看，宽脚会觉得前掌有点挤，建议别买太刚好的码。",
    sourceUrl: "https://example.com/dewu/post-002",
    tags: ["宽脚留意", "复古", "学生党"],
    relatedProduct: "product-002",
    relatedCategory: "球鞋",
    relatedScenario: "上课",
    feedbackType: "尺码反馈"
  },
  {
    id: "fb-003",
    platform: "得物",
    authorName: "@蓝色别太上头",
    publishTime: "2周前",
    title: "颜色很抓眼",
    excerpt: "脚感不错，蓝色很亮，黑裤子搭起来最好看，衣服颜色多的时候会有点抢。",
    sourceUrl: "https://example.com/dewu/post-003",
    tags: ["颜色醒目", "脚感不错", "搭配留意"],
    relatedProduct: "product-003",
    relatedCategory: "球鞋",
    relatedScenario: "健身",
    feedbackType: "穿搭反馈"
  },
  {
    id: "fb-004",
    platform: "得物",
    authorName: "@卫衣不嫌多",
    publishTime: "5天前",
    title: "厚度很有安全感",
    excerpt: "面料挺重，帽型也不错，南方现在穿会热一点，秋冬上课很合适。",
    sourceUrl: "https://example.com/dewu/post-004",
    tags: ["重磅", "帽型好", "偏厚"],
    relatedProduct: "product-004",
    relatedCategory: "卫衣",
    relatedScenario: "上课",
    feedbackType: "购买体验"
  },
  {
    id: "fb-005",
    platform: "得物",
    authorName: "@浅色控",
    publishTime: "1个月前",
    title: "奶白显干净",
    excerpt: "版型短一点会显比例，浅色确实显干净，但袖口要注意别蹭脏。",
    sourceUrl: "https://example.com/dewu/post-005",
    tags: ["显比例", "浅色", "打理成本"],
    relatedProduct: "product-005",
    relatedCategory: "卫衣",
    relatedScenario: "约会",
    feedbackType: "避坑提醒"
  },
  {
    id: "fb-006",
    platform: "得物",
    authorName: "@包里啥都有",
    publishTime: "6天前",
    title: "容量比看着大",
    excerpt: "日常小东西都能塞，背起来轻，缺点是太正式的衣服不太搭。",
    sourceUrl: "https://example.com/dewu/post-006",
    tags: ["容量够", "轻便", "休闲"],
    relatedProduct: "product-006",
    relatedCategory: "包",
    relatedScenario: "通勤",
    feedbackType: "商品评价"
  },
  {
    id: "fb-007",
    platform: "得物",
    authorName: "@地铁降噪中",
    publishTime: "4天前",
    title: "通勤安静很多",
    excerpt: "地铁上降噪挺明显，戴眼镜两小时会有一点夹，送人建议先确认对方喜不喜欢头戴。",
    sourceUrl: "https://example.com/dewu/post-007",
    tags: ["降噪", "眼镜党留意", "送礼"],
    relatedProduct: "product-007",
    relatedCategory: "耳机",
    relatedScenario: "送礼",
    feedbackType: "购买体验"
  },
  {
    id: "fb-008",
    platform: "得物",
    authorName: "@今天去练腿",
    publishTime: "9天前",
    title: "运动记录够用",
    excerpt: "健身记录挺清楚，表盘不花，手腕细的人建议选小一点的尺寸。",
    sourceUrl: "https://example.com/dewu/post-008",
    tags: ["健身", "小表径", "低调"],
    relatedProduct: "product-008",
    relatedCategory: "手表",
    relatedScenario: "健身",
    feedbackType: "尺码反馈"
  },
  {
    id: "fb-009",
    platform: "得物",
    authorName: "@木质调爱好者",
    publishTime: "2天前",
    title: "不甜不冲",
    excerpt: "味道不甜不冲，刚喷有点冷，后面会柔一点，留香中等。",
    sourceUrl: "https://example.com/dewu/post-009",
    tags: ["木质", "留香中等", "送礼安全"],
    relatedProduct: "product-009",
    relatedCategory: "香水",
    relatedScenario: "送礼",
    feedbackType: "商品评价"
  },
  {
    id: "fb-010",
    platform: "得物",
    authorName: "@紫色有点酷",
    publishTime: "2周前",
    title: "拍照好看",
    excerpt: "实物颜色比图片柔一点，拍照好看，日常衣服如果都是彩色会不好搭。",
    sourceUrl: "https://example.com/dewu/post-010",
    tags: ["拍照好看", "颜色留意", "街头"],
    relatedProduct: "product-010",
    relatedCategory: "包",
    relatedScenario: "旅行",
    feedbackType: "穿搭反馈"
  },
  {
    id: "fb-011",
    platform: "得物",
    authorName: "@外套先别扣",
    publishTime: "8天前",
    title: "颜色比黑灰有意思",
    excerpt: "松石绿很显眼，内搭白色最稳，肩窄的人别买太大。",
    sourceUrl: "https://example.com/dewu/post-011",
    tags: ["松石绿", "肩宽留意", "复古"],
    relatedProduct: "product-011",
    relatedCategory: "卫衣",
    relatedScenario: "约会",
    feedbackType: "穿搭反馈"
  },
  {
    id: "fb-012",
    platform: "得物",
    authorName: "@图书馆常驻",
    publishTime: "1周前",
    title: "上课够用了",
    excerpt: "续航够一整天，黑色很低调，小号耳塞戴着更稳，久戴会有点胀。",
    sourceUrl: "https://example.com/dewu/post-012",
    tags: ["续航", "小号耳塞", "久戴留意"],
    relatedProduct: "product-012",
    relatedCategory: "耳机",
    relatedScenario: "上课",
    feedbackType: "避坑提醒"
  }
];

const appState = {
  currentInput: "",
  selectedTags: {
    budget: [],
    scene: [],
    style: [],
    category: [],
    concern: []
  },
  recommendations: [],
  productData,
  dewuFeedbackData,
  savedItems: readStorage(STORAGE_KEYS.favorites, []),
  historyRecords: readStorage(STORAGE_KEYS.history, []),
  undoStack: readStorage(STORAGE_KEYS.undo, []),
  resultMode: "idle",
  hasUnsavedDemandChange: false,
  selectedProductId: null
};

const elements = {
  demandInput: document.querySelector("#demandInput"),
  generateButton: document.querySelector("#generateButton"),
  inputHint: document.querySelector("#inputHint"),
  coreTags: document.querySelector("#coreTags"),
  extraTags: document.querySelector("#extraTags"),
  changeBar: document.querySelector("#changeBar"),
  replaceButton: document.querySelector("#replaceButton"),
  appendButton: document.querySelector("#appendButton"),
  keepButton: document.querySelector("#keepButton"),
  loadingCard: document.querySelector("#loadingCard"),
  loadingText: document.querySelector("#loadingText"),
  results: document.querySelector("#results"),
  resultConclusion: document.querySelector("#resultConclusion"),
  recommendationGrid: document.querySelector("#recommendationGrid"),
  compareTable: document.querySelector("#compareTable"),
  compareVerdict: document.querySelector("#compareVerdict"),
  regenerateButton: document.querySelector("#regenerateButton"),
  followActions: document.querySelector("#followActions"),
  detailDrawer: document.querySelector("#detailDrawer"),
  detailContent: document.querySelector("#detailContent"),
  historyButton: document.querySelector("#historyButton"),
  historyDrawer: document.querySelector("#historyDrawer"),
  historyList: document.querySelector("#historyList"),
  undoButton: document.querySelector("#undoButton"),
  toastZone: document.querySelector("#toastZone")
};

init();

function init() {
  renderTagGroups(tagGroups, elements.coreTags);
  renderTagGroups(extraTagGroups, elements.extraTags);
  bindEvents();
  renderAll();
}

function bindEvents() {
  elements.demandInput.addEventListener("input", (event) => {
    appState.currentInput = event.target.value;
    markDemandChanged();
  });

  elements.demandInput.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      handleGenerate(appState.recommendations.length ? "regenerate" : "initial");
    }
  });

  elements.generateButton.addEventListener("click", () => handleGenerate("initial"));
  elements.regenerateButton.addEventListener("click", () => handleGenerate("regenerate"));
  elements.replaceButton.addEventListener("click", () => handleGenerate("replace"));
  elements.appendButton.addEventListener("click", () => handleAppend());
  elements.keepButton.addEventListener("click", () => {
    appState.hasUnsavedDemandChange = false;
    renderChangeBar();
  });

  document.querySelectorAll(".quick-chip").forEach((button) => {
    button.addEventListener("click", () => {
      elements.demandInput.value = button.textContent.trim();
      appState.currentInput = elements.demandInput.value;
      markDemandChanged();
      elements.demandInput.focus();
    });
  });

  elements.followActions.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-follow]");
    if (!button) return;
    handleFollowup(button.dataset.follow);
  });

  elements.recommendationGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-product-id]");
    if (!card) return;
    const productId = card.dataset.productId;
    if (event.target.closest("[data-delete]")) {
      deleteRecommendation(productId);
      return;
    }
    if (event.target.closest("[data-save]")) {
      saveProduct(productId);
      return;
    }
    openDetail(productId);
  });

  elements.recommendationGrid.addEventListener("keydown", (event) => {
    if (!["Enter", " "].includes(event.key)) return;
    const card = event.target.closest("[data-product-id]");
    if (!card || event.target.closest("button")) return;
    event.preventDefault();
    openDetail(card.dataset.productId);
  });

  document.querySelectorAll("[data-close-drawer]").forEach((node) => {
    node.addEventListener("click", closeDetail);
  });

  document.querySelectorAll("[data-close-history]").forEach((node) => {
    node.addEventListener("click", closeHistory);
  });

  elements.historyButton.addEventListener("click", openHistory);
  elements.undoButton.addEventListener("click", undoLastStep);

  elements.historyList.addEventListener("click", (event) => {
    const item = event.target.closest("[data-history-id]");
    if (!item) return;
    restoreHistory(item.dataset.historyId);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDetail();
      closeHistory();
    }
  });
}

function renderTagGroups(groups, mount) {
  mount.innerHTML = groups
    .map(
      (group) => `
        <div class="tag-group">
          <div class="tag-group-title">${group.title}</div>
          <div class="tag-row">
            ${group.items
              .map(
                (item) => `
                  <button class="tag-chip" type="button" data-tag-key="${group.key}" data-tag-value="${item}">
                    ${item}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `
    )
    .join("");

  mount.querySelectorAll(".tag-chip").forEach((button) => {
    button.addEventListener("click", () => toggleTag(button.dataset.tagKey, button.dataset.tagValue));
  });
}

function toggleTag(key, value) {
  const group = appState.selectedTags[key];
  if (group.includes(value)) {
    appState.selectedTags[key] = group.filter((item) => item !== value);
  } else {
    appState.selectedTags[key] = [...group, value];
  }
  markDemandChanged();
  renderTags();
}

function markDemandChanged() {
  elements.inputHint.textContent = "";
  if (appState.recommendations.length > 0) {
    appState.hasUnsavedDemandChange = true;
    renderChangeBar();
  }
}

async function handleGenerate(mode) {
  const input = appState.currentInput.trim();
  if (!input) {
    elements.inputHint.textContent = "先告诉我你想买什么";
    showToast("先告诉我你想买什么");
    return;
  }

  saveSnapshot();
  setLoading(true);
  await wait(720);

  const next = generateRecommendation(input, appState.selectedTags, mode, appState.recommendations);
  appState.recommendations = next.map((item) => ({
    ...item,
    statusTag: appState.savedItems.includes(item.id) ? "已收藏" : item.statusTag || "初始推荐"
  }));
  appState.resultMode = mode;
  appState.hasUnsavedDemandChange = false;
  addHistoryRecord();
  setLoading(false);
  renderAll();
  scrollToResults();

  if (mode === "replace") showToast("已根据新的需求重新推荐");
  if (mode === "regenerate") showToast("这轮换了一组新的");
}

async function handleAppend() {
  if (!appState.currentInput.trim()) {
    showToast("先告诉我你想买什么");
    return;
  }
  saveSnapshot();
  setLoading(true);
  await wait(620);
  const additions = generateRecommendation(
    appState.currentInput,
    appState.selectedTags,
    "append",
    appState.recommendations
  );
  appState.recommendations = [...appState.recommendations, ...additions];
  appState.resultMode = "append";
  appState.hasUnsavedDemandChange = false;
  addHistoryRecord();
  setLoading(false);
  renderAll();
  showToast("已加上几个新选择");
}

function handleFollowup(type) {
  if (appState.recommendations.length === 0) return;
  saveSnapshot();

  if (type === "more") {
    const additions = generateRecommendation(
      appState.currentInput,
      appState.selectedTags,
      "append",
      appState.recommendations
    );
    appState.recommendations = [...appState.recommendations, ...additions];
    showToast("已加上几个新选择");
  } else {
    appState.recommendations = appState.recommendations.map((item, index) =>
      tuneRecommendation(item, type, index)
    );
    showToast(followupToast(type));
  }

  appState.resultMode = "followup";
  addHistoryRecord();
  renderAll();
}

function generateRecommendation(userInput, selectedTags, mode, previousRecommendations = []) {
  const tokens = [
    userInput,
    ...Object.values(selectedTags).flat()
  ].join(" ");
  const previousIds = new Set(previousRecommendations.map((item) => item.id));

  const scored = appState.productData
    .map((product) => ({
      product,
      score: getMatchScore(product, tokens, selectedTags)
    }))
    .sort((a, b) => b.score - a.score || b.product.recommendationScore - a.product.recommendationScore);

  const pool = mode === "append" ? scored.filter((item) => !previousIds.has(item.product.id)) : scored;
  const count = mode === "append" ? 2 : 3;
  const picked = pool.slice(0, count).map(({ product }) => ({
    ...structuredClone(product),
    statusTag: mode === "append" ? "新增推荐" : mode === "followup" ? "已调整" : "初始推荐"
  }));

  if (picked.length < count && mode === "append") {
    return scored
      .filter((item) => !picked.some((pickedItem) => pickedItem.id === item.product.id))
      .slice(0, count - picked.length)
      .map(({ product }) => ({ ...structuredClone(product), statusTag: "新增推荐" }));
  }

  return picked;
}

function getMatchScore(product, tokens, selectedTags) {
  let score = product.recommendationScore;
  const lowerTokens = tokens.toLowerCase();
  const allTags = [...product.suitableScenes, ...product.styleTags, product.category];

  allTags.forEach((tag) => {
    if (tokens.includes(tag)) score += 20;
  });

  selectedTags.scene.forEach((tag) => {
    if (product.suitableScenes.includes(tag)) score += 26;
  });
  selectedTags.style.forEach((tag) => {
    if (product.styleTags.includes(tag)) score += 22;
  });
  selectedTags.category.forEach((tag) => {
    if (product.category === tag) score += 32;
  });
  selectedTags.concern.forEach((tag) => {
    if (tag === "想要性价比" && product.styleTags.includes("高性价比")) score += 20;
    if (tag === "怕踩雷" && product.styleTags.includes("低调")) score += 14;
    if (tag === "怕撞款" && !product.styleTags.includes("低调")) score += 12;
    if (tag === "不知道尺码" && product.sizeTip) score += 8;
    if (tag === "不知道怎么搭" && product.outfitTip) score += 8;
  });

  selectedTags.budget.forEach((tag) => {
    if (budgetFits(product.priceRange, tag)) score += 22;
  });

  if (/学生|上课|校园/.test(tokens) && product.styleTags.includes("学生党")) score += 22;
  if (/礼物|生日|送/.test(tokens) && product.suitableScenes.includes("送礼")) score += 28;
  if (/日常|百搭|通勤/.test(tokens) && product.styleTags.includes("低调")) score += 18;
  if (/街头|潮|辨识度/.test(tokens) && product.styleTags.includes("街头")) score += 18;
  if (/便宜|性价比|预算/.test(tokens) && product.styleTags.includes("高性价比")) score += 20;
  if (/耳机|降噪/.test(lowerTokens) && product.category === "耳机") score += 30;
  if (/香水|味道|香/.test(tokens) && product.category === "香水") score += 30;
  if (/手表|表/.test(tokens) && product.category === "手表") score += 30;
  if (/包|背包/.test(tokens) && product.category === "包") score += 30;
  if (/卫衣|外套|上衣/.test(tokens) && product.category === "卫衣") score += 30;
  if (/鞋|球鞋|板鞋|跑鞋/.test(tokens) && product.category === "球鞋") score += 30;

  return score;
}

function budgetFits(priceRange, budgetTag) {
  const prices = priceRange.match(/\d+/g).map(Number);
  const low = prices[0];
  const high = prices[1] || prices[0];
  if (budgetTag === "500以内") return low <= 500;
  if (budgetTag === "500-1000") return low <= 1000 && high >= 500;
  if (budgetTag === "1000+") return high >= 900;
  return false;
}

function tuneRecommendation(item, type, index) {
  const tuned = { ...item, statusTag: appState.savedItems.includes(item.id) ? "已收藏" : "已调整" };
  const edits = {
    cheap: {
      reason: `${item.reason} 如果想压预算，优先看活动价或同色基础款，别为了小 logo 多花太多。`,
      riskTip: "价格合适再冲，溢价太高时先放一放。"
    },
    student: {
      reason: `${item.reason} 学生日常穿用频率高，耐搭和耐脏比稀缺感更重要。`,
      outfitTip: "书包、卫裤、牛仔裤都能搭，早八出门不用重新想一套。"
    },
    quiet: {
      reason: `${item.reason} 想低调一点的话，把亮色面积收小，会更耐看。`,
      outfitTip: "黑白灰和水洗蓝就够了，配饰别太多。"
    },
    street: {
      reason: `${item.reason} 想更有潮流感，可以用它做整套里唯一的重点。`,
      outfitTip: "加宽松外套、银色配饰或尼龙包，会更有街头感。"
    },
    outfit: {
      reason: `${item.reason} 这一套可以按“上身宽松、下身利落、鞋包呼应”来搭。`,
      outfitTip: index === 0
        ? "灰色卫衣 + 深蓝直筒裤 + 白袜，清爽不费力。"
        : "黑色短外套 + 宽松长裤 + 小面积亮色配饰，稳里带点态度。"
    }
  };

  return { ...tuned, ...edits[type] };
}

function syncToDewuFavorites(productId) {
  return {
    ok: true,
    dewuFavoriteId: appState.productData.find((product) => product.id === productId)?.dewuFavoriteId
  };
}

function fetchPublicDewuFeedback(productId) {
  const product = appState.productData.find((item) => item.id === productId);
  if (!product) return null;
  const feedbackId = product.relatedFeedbackIds[0];
  return appState.dewuFeedbackData.find((feedback) => feedback.id === feedbackId) || null;
}

function saveProduct(productId) {
  if (appState.savedItems.includes(productId)) {
    showToast("已经在得物收藏里了");
    return;
  }

  saveSnapshot();
  const result = syncToDewuFavorites(productId);
  if (!result.ok) return;

  appState.savedItems = [...appState.savedItems, productId];
  appState.recommendations = appState.recommendations.map((item) =>
    item.id === productId ? { ...item, statusTag: "已收藏" } : item
  );
  persistSavedItems();
  renderAll();
  if (appState.selectedProductId === productId) renderDetail(productId);
  showToast("已同步到得物收藏");
}

function deleteRecommendation(productId) {
  saveSnapshot();
  appState.recommendations = appState.recommendations.filter((item) => item.id !== productId);
  renderAll();
  showToast("已移除这个选择", {
    label: "撤回",
    onClick: undoLastStep
  });
}

function undoLastStep() {
  if (appState.undoStack.length === 0) {
    showToast("还没有可以撤回的操作");
    renderUndoButton();
    return;
  }

  const snapshot = appState.undoStack.pop();
  restoreSnapshot(snapshot);
  persistUndoStack();
  persistSavedItems();
  persistHistory();
  renderAll();
  closeDetail();
  showToast("已撤回上一步");
}

function saveSnapshot() {
  const snapshot = {
    currentInput: appState.currentInput,
    selectedTags: structuredClone(appState.selectedTags),
    recommendations: structuredClone(appState.recommendations),
    savedItems: structuredClone(appState.savedItems),
    historyRecords: structuredClone(appState.historyRecords),
    resultMode: appState.resultMode,
    hasUnsavedDemandChange: appState.hasUnsavedDemandChange,
    selectedProductId: appState.selectedProductId
  };
  appState.undoStack = [...appState.undoStack, snapshot].slice(-30);
  persistUndoStack();
  renderUndoButton();
}

function restoreSnapshot(snapshot) {
  appState.currentInput = snapshot.currentInput;
  appState.selectedTags = structuredClone(snapshot.selectedTags);
  appState.recommendations = structuredClone(snapshot.recommendations);
  appState.savedItems = structuredClone(snapshot.savedItems);
  appState.historyRecords = structuredClone(snapshot.historyRecords);
  appState.resultMode = snapshot.resultMode;
  appState.hasUnsavedDemandChange = snapshot.hasUnsavedDemandChange;
  appState.selectedProductId = snapshot.selectedProductId;
}

function addHistoryRecord() {
  const record = {
    id: `history-${Date.now()}`,
    input: appState.currentInput,
    selectedTags: structuredClone(appState.selectedTags),
    recommendations: structuredClone(appState.recommendations),
    createdAt: new Date().toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    })
  };

  appState.historyRecords = [record, ...appState.historyRecords].slice(0, 20);
  persistHistory();
}

function restoreHistory(historyId) {
  const record = appState.historyRecords.find((item) => item.id === historyId);
  if (!record) return;
  saveSnapshot();
  appState.currentInput = record.input;
  appState.selectedTags = structuredClone(record.selectedTags);
  appState.recommendations = structuredClone(record.recommendations);
  appState.resultMode = "history";
  appState.hasUnsavedDemandChange = false;
  closeHistory();
  renderAll();
  showToast("已回到这次记录");
}

function renderAll() {
  elements.demandInput.value = appState.currentInput;
  renderTags();
  renderChangeBar();
  renderUndoButton();
  renderResults();
  renderHistory();
}

function renderTags() {
  document.querySelectorAll(".tag-chip").forEach((button) => {
    const selected = appState.selectedTags[button.dataset.tagKey].includes(button.dataset.tagValue);
    button.classList.toggle("selected", selected);
  });
}

function renderChangeBar() {
  elements.changeBar.classList.toggle("hidden", !appState.hasUnsavedDemandChange);
}

function renderUndoButton() {
  elements.undoButton.disabled = appState.undoStack.length === 0;
}

function renderResults() {
  const hasResults = appState.recommendations.length > 0;
  elements.results.classList.toggle("hidden", !hasResults);
  if (!hasResults) {
    elements.recommendationGrid.innerHTML = "";
    return;
  }

  elements.resultConclusion.textContent = buildConclusion();
  elements.recommendationGrid.innerHTML = appState.recommendations.map(renderProductCard).join("");
  renderCompareTable();
}

function renderProductCard(product) {
  const isSaved = appState.savedItems.includes(product.id);
  const status = isSaved ? "已收藏" : product.statusTag;
  return `
    <article class="product-card" data-product-id="${product.id}" tabindex="0">
      <button class="image-link" type="button" data-title="${escapeHtml(product.name)}" aria-label="查看${escapeHtml(product.name)}详情">
        <img src="${product.imageUrl}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');" />
      </button>
      <div class="product-body">
        <div class="card-topline">
          <span class="status-pill ${isSaved ? "saved" : ""}">${status}</span>
          <span class="score">${product.recommendationScore}% 推荐</span>
        </div>
        <h3>${escapeHtml(product.name)}</h3>
        <p class="price">${product.priceRange}</p>
        <div class="mini-tags">
          ${[...product.suitableScenes.slice(0, 2), ...product.styleTags.slice(0, 2)]
            .map((tag) => `<span>${tag}</span>`)
            .join("")}
        </div>
        <p class="reason">${escapeHtml(product.reason)}</p>
        <p class="tip">${escapeHtml(product.riskTip)}</p>
        <div class="card-actions">
          <button class="small-dark" type="button">看详情</button>
          <button class="small-light" type="button" data-save>${isSaved ? "已收藏" : "收藏到得物"}</button>
          <button class="small-danger" type="button" data-delete>删除</button>
        </div>
      </div>
    </article>
  `;
}

function renderCompareTable() {
  const rows = [
    ["价格友好度", "price"],
    ["日常百搭度", "daily"],
    ["风格辨识度", "style"],
    ["舒适度", "comfort"],
    ["搭配难度", "matchHard"],
    ["踩雷风险", "risk"]
  ];
  const letters = ["A", "B", "C", "D", "E"];
  const products = appState.recommendations.slice(0, 5);

  elements.compareTable.innerHTML = `
    <thead>
      <tr>
        <th>维度</th>
        ${products.map((product, index) => `<th>${letters[index]} · ${escapeHtml(product.name)}</th>`).join("")}
      </tr>
    </thead>
    <tbody>
      ${rows
        .map(
          ([label, key]) => `
            <tr>
              <td>${label}</td>
              ${products.map((product) => `<td>${renderMeter(getCompareValue(product, key))}</td>`).join("")}
            </tr>
          `
        )
        .join("")}
    </tbody>
  `;

  const first = products[0]?.name || "A";
  const second = products[1]?.name || "B";
  const third = products[2]?.name || "C";
  elements.compareVerdict.textContent = `想稳一点选 ${first}；想更有风格选 ${second}；预算优先选 ${third}。`;
}

function renderMeter(value) {
  return `<span class="meter" aria-label="${value}分"><span style="width:${value}%"></span></span>`;
}

function getCompareValue(product, key) {
  const base = {
    price: product.priceRange.includes("299") || product.priceRange.includes("399") ? 92 : product.priceRange.includes("599") ? 78 : 64,
    daily: product.styleTags.includes("低调") ? 92 : 72,
    style: product.styleTags.includes("街头") || product.styleTags.includes("甜酷") ? 90 : 68,
    comfort: product.category === "球鞋" || product.category === "耳机" ? 82 : 74,
    matchHard: product.styleTags.includes("低调") ? 28 : product.styleTags.includes("街头") ? 62 : 44,
    risk: product.riskTip.includes("谨慎") || product.riskTip.includes("挑") ? 64 : 38
  };
  return Math.max(12, Math.min(96, base[key]));
}

function renderHistory() {
  if (appState.historyRecords.length === 0) {
    elements.historyList.innerHTML = `<div class="empty-state">还没有生成记录，先问一个想买的东西吧。</div>`;
    return;
  }

  elements.historyList.innerHTML = appState.historyRecords
    .map((record) => {
      const tags = Object.values(record.selectedTags).flat().slice(0, 4).join(" · ");
      return `
        <button class="history-item" type="button" data-history-id="${record.id}">
          <strong>${escapeHtml(record.input)}</strong>
          <span>${record.createdAt}${tags ? ` · ${tags}` : ""}</span>
        </button>
      `;
    })
    .join("");
}

function openDetail(productId) {
  appState.selectedProductId = productId;
  renderDetail(productId);
  document.body.classList.add("drawer-active");
  elements.detailDrawer.classList.add("open");
  elements.detailDrawer.setAttribute("aria-hidden", "false");
}

function renderDetail(productId) {
  const product =
    appState.recommendations.find((item) => item.id === productId) ||
    appState.productData.find((item) => item.id === productId);
  if (!product) return;
  const feedback = fetchPublicDewuFeedback(productId);
  const isSaved = appState.savedItems.includes(productId);

  elements.detailContent.innerHTML = `
    <div class="detail-content">
      <div class="detail-hero" data-title="${escapeHtml(product.name)}">
        <img src="${product.imageUrl}" alt="${escapeHtml(product.name)}" onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');" />
      </div>
      <h2>${escapeHtml(product.name)}</h2>
      <div class="detail-meta">
        <span class="status-pill">${product.priceRange}</span>
        <span class="status-pill">${product.recommendationScore}% 推荐</span>
        ${product.suitableScenes.map((item) => `<span class="status-pill">${item}</span>`).join("")}
        ${product.styleTags.map((item) => `<span class="status-pill">${item}</span>`).join("")}
      </div>
      <div class="detail-actions">
        <button class="small-dark" type="button" data-open-product>查看得物单品</button>
        <button class="small-light" type="button" data-detail-save>${isSaved ? "已收藏" : "收藏到得物"}</button>
      </div>
      ${detailBlock("为什么推荐", product.reason)}
      ${detailBlock("入手提醒", product.riskTip)}
      ${detailBlock("尺码提示", product.sizeTip)}
      ${detailBlock("搭配建议", product.outfitTip)}
      ${detailBlock("风险提醒", product.riskTip)}
      <div class="detail-block">
        <h3>得物用户怎么说</h3>
        ${feedback ? renderFeedback(feedback) : `<p class="empty-state">暂时没有合适的反馈可以参考。</p>`}
      </div>
    </div>
  `;

  elements.detailContent.querySelector("[data-open-product]").addEventListener("click", () => {
    window.open(product.productUrl, "_blank", "noopener,noreferrer");
  });

  elements.detailContent.querySelector("[data-detail-save]").addEventListener("click", () => {
    saveProduct(productId);
  });
}

function detailBlock(title, content) {
  return `
    <div class="detail-block">
      <h3>${title}</h3>
      <p>${escapeHtml(content)}</p>
    </div>
  `;
}

function renderFeedback(feedback) {
  return `
    <article class="feedback-card">
      <div class="feedback-top">
        <span>${feedback.platform} · ${feedback.authorName}</span>
        <span>${feedback.publishTime}</span>
      </div>
      <p><strong>${escapeHtml(feedback.title)}</strong></p>
      <p>「${escapeHtml(feedback.excerpt)}」</p>
      <div class="mini-tags">
        ${feedback.tags.map((tag) => `<span>${tag}</span>`).join("")}
      </div>
      <button class="small-light" type="button" data-feedback-link="${feedback.sourceUrl}">查看得物反馈</button>
      <p class="reference-tip">${buildFeedbackTip(feedback)}</p>
    </article>
  `;
}

function buildFeedbackTip(feedback) {
  const tag = feedback.tags[1] || feedback.tags[0] || "细节";
  return `这条反馈主要提醒：${tag}需要注意。`;
}

function buildConclusion() {
  const input = appState.currentInput;
  const first = appState.recommendations[0];
  const second = appState.recommendations[1];
  if (!first) return "";
  if (/送|礼物|生日/.test(input)) return `送礼的话${second?.name || first.name}更安全，不太挑对方风格。`;
  if (/贵|预算|便宜|学生/.test(input)) return "这次不建议直接冲贵的，先看中间价位会更稳。";
  if (/街头|辨识度|潮/.test(input)) return `如果想稳一点，${first.name}更适合；如果想更有辨识度，可以看${second?.name || "第二个选择"}。`;
  return `更推荐你先看${first.name}：预算合适、日常好搭，而且不太挑穿搭。`;
}

function setLoading(isLoading) {
  elements.loadingCard.classList.toggle("hidden", !isLoading);
  elements.generateButton.disabled = isLoading;
  elements.regenerateButton.disabled = isLoading;
  elements.replaceButton.disabled = isLoading;
  elements.appendButton.disabled = isLoading;
  if (isLoading) {
    elements.loadingText.textContent = loadingLines[Math.floor(Math.random() * loadingLines.length)];
  }
}

function openHistory() {
  renderHistory();
  document.body.classList.add("drawer-active");
  elements.historyDrawer.classList.add("open");
  elements.historyDrawer.setAttribute("aria-hidden", "false");
}

function closeHistory() {
  elements.historyDrawer.classList.remove("open");
  elements.historyDrawer.setAttribute("aria-hidden", "true");
  syncDrawerBodyState();
}

function closeDetail() {
  elements.detailDrawer.classList.remove("open");
  elements.detailDrawer.setAttribute("aria-hidden", "true");
  appState.selectedProductId = null;
  syncDrawerBodyState();
}

function syncDrawerBodyState() {
  const hasOpenDrawer =
    elements.detailDrawer.classList.contains("open") ||
    elements.historyDrawer.classList.contains("open");
  document.body.classList.toggle("drawer-active", hasOpenDrawer);
}

function scrollToResults() {
  window.requestAnimationFrame(() => {
    elements.results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function showToast(message, action) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${message}</span>${action ? `<button type="button">${action.label}</button>` : ""}`;
  elements.toastZone.append(toast);

  if (action) {
    toast.querySelector("button").addEventListener("click", () => {
      action.onClick();
      toast.remove();
    });
  }

  window.setTimeout(() => {
    toast.remove();
  }, action ? 5200 : 3200);
}

function followupToast(type) {
  return {
    cheap: "已把预算压得更稳一点",
    student: "已往学生党更友好的方向调",
    quiet: "已调得更低调一点",
    street: "已加重一点潮流感",
    outfit: "已补上整套搭配思路"
  }[type];
}

function persistSavedItems() {
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(appState.savedItems));
}

function persistHistory() {
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(appState.historyRecords));
}

function persistUndoStack() {
  localStorage.setItem(STORAGE_KEYS.undo, JSON.stringify(appState.undoStack));
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.addEventListener("click", (event) => {
  const feedbackButton = event.target.closest("[data-feedback-link]");
  if (feedbackButton) {
    window.open(feedbackButton.dataset.feedbackLink, "_blank", "noopener,noreferrer");
  }
});
