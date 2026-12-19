export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string;
  url: string;
  date: string;
  category: "product" | "update" | "industry" | "tutorial";
}

// 快讯数据 - 由 scripts/fetch-news.mjs 自动更新
// 最后更新时间: 2026-12-19 03:47:49 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "刚刚，MiniMax发布金融AI「终极考卷」，40位专家联手共创",
    summary: "大Bench理论是对的",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517972.html",
    date: "2026-12-18",
    category: "product",
  },
  {
    id: "news-002",
    title: "对话陈安妮：搞破产了都要做仿生Agent",
    summary: "Livo要做仿生大脑。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517876.html",
    date: "2026-12-18",
    category: "product",
  },
  {
    id: "news-003",
    title: "本周看什么 | 最近值得一看的 9 部作品",
    summary: "☕️TL;DR近期佳作推荐：[韩剧]梦响年代、[电影]沧海琴声、[电影]戴高乐之战：淬炼时代、[韩剧]好搭档2、[美剧]好女儿、[台剧]我们的蓝调时光、[英剧]我是海伦、[真人秀]钢铁女人团3、[综艺 ...<a href=&#34;https://sspai.com/post/120995&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120995",
    date: "2026-12-18",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "具透 Plus：近期你可能感兴趣的小众硬件和外设",
    summary: "iPhone13mini，现（拟）以Android提供考验小屏手机党诚意的时刻（又）到了。2022年，因为找不到合适的屏幕供应商，Pebble创始人EricMigicovsky提出的SmallAndr ...<a href=&#34;https://sspai.com/prime/story/ins",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/inside-release-notes-261218",
    date: "2026-12-18",
    category: "tutorial",
  },
  {
    id: "news-005",
    title: "受够了在隐私和手感之间做选择，我自己做了款 iOS 输入法：Lokey",
    summary: "Lokey 是一款主打离线输入的 iOS 中文输入法，在尽可能还原原生键盘手感的同时，支持自定义词库、本地纠错和多种拼音输入方案。<a href=&#34;https://sspai.com/post/119798&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119798",
    date: "2026-12-18",
    category: "tutorial",
  },
  {
    id: "news-006",
    title: "11月音乐精选：听这6张专辑，开启新的缘分",
    summary: "编者注：2026年我们将重启少数派音乐推荐栏目FM3.14，特邀资深音乐从业者及爱好者为大家推荐优质的华语独立、流行音乐，今年我们也很荣幸邀请到老朋友飞傲，为本栏目冠名。飞傲目前拥有品牌以音乐发烧友为 ...<a href=&#34;https://sspai.com/post/120946&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120946",
    date: "2026-12-18",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "派早报：富士 X-T6 相机正式开售、大疆发布 Osmo Mobile 9 手机云台等",
    summary: "Anthropic 与 Arm 合作推进 MHS 标准、一加发布 Turbo 7 系列等。<a href=&#34;https://sspai.com/post/120954&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120954",
    date: "2026-12-18",
    category: "product",
  },
  {
    id: "news-008",
    title: "推理成本不到7分钱！36B国产具身模型刷新榜单，现免费开放API",
    summary: "跨本体跨任务零样本泛化",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517829.html",
    date: "2026-12-17",
    category: "product",
  }
];

export const newsCategories = [
  { id: "all", name: "全部", icon: "📡" },
  { id: "product", name: "新品发布", icon: "🚀" },
  { id: "update", name: "产品更新", icon: "🔄" },
  { id: "industry", name: "行业动态", icon: "📰" },
  { id: "tutorial", name: "教程资源", icon: "📚" },
];
