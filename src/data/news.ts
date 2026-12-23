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
// 最后更新时间: 2026-12-23 04:43:16 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "奇点已至！刚刚，Claude Code之父发表长文：人类只剩想象力",
    summary: "“已经一年没手写代码了”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518900.html",
    date: "2026-12-23",
    category: "product",
  },
  {
    id: "news-002",
    title: "使用 iPhone Duo 30 天后，我为什么更少使用我的 iPad",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/120623&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120623",
    date: "2026-12-23",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "派早报：《塞尔达传说》真人电影预告公布等",
    summary: "小米发布 REDMI Note 18 系列，华硕 ROG 发布 CES 2027 OLED 显示器等。<a href=&#34;https://sspai.com/post/121293&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121293",
    date: "2026-12-23",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "教授用Astra突袭博士生课题！伯克利数学系大瓜，“丘成桐都组织800人用AI了”",
    summary: "允悲！",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518871.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-005",
    title: "厘清智能发布Litchi World，推动机器人训练环境随任务扩展",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518852.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-006",
    title: "模型决定硬件的时代开始了：一套WALL-B，自变量造出三种机器人",
    summary: "WALL-B具身通用模型撑起复杂任务",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518834.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-007",
    title: "灵巧操作“GPT时刻”将至！东阳光未来实验室推出标准化“超清教材”",
    summary: "不用数据手套！8台相机裸手捕出千万帧400Hz灵巧操作数据",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518786.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-008",
    title: "社区速递 171｜iPhone Duo、宜家星星灯与派友们的年度使用数据",
    summary: "除了首页时间流和侧栏的精选展位，少数派Matrix社区还有很多优秀内容因条件所限无法得到有效曝光，因此我们决定重启Matrix周报，并在此基础上添加更多社区内容、作者投稿新玩意呈现给大家。上周社区速递 ...<a href=&#34;https://sspai.com/post/121233&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121233",
    date: "2026-12-22",
    category: "tutorial",
  }
];

export const newsCategories = [
  { id: "all", name: "全部", icon: "📡" },
  { id: "product", name: "新品发布", icon: "🚀" },
  { id: "update", name: "产品更新", icon: "🔄" },
  { id: "industry", name: "行业动态", icon: "📰" },
  { id: "tutorial", name: "教程资源", icon: "📚" },
];
