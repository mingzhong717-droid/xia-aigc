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
// 最后更新时间: 2026-12-09 09:31:54 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "中国信通院全球大模型测试结果公布 榜单前十中MiniMax M4为“国模独苗”",
    summary: "代码能力专项TOP10 国模仅剩MiniMax M4",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516144.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-002",
    title: "昆仑万维Skywork AI推出全球首个全音频一体化模型SkyAudio",
    summary: "SkyAudio 将声音理解、生成与编辑连接到具体创作流程中",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516116.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-003",
    title: "这，就是2026中国AI的风向标！最值得关注的公司、产品、人物和方案，都在这里了",
    summary: "MEET2027智能未来大会",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516096.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-004",
    title: "千问创作上线HappyWan，首次生成限时免费",
    summary: "千问创作首发上线阿里新一代视频生成大模型HappyWan",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516091.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-005",
    title: "当一套操作系统走上大众晚会，看鸿蒙一亿数字背后的人与事",
    summary: "12月5日晚，由中央广播电视总台联合广东省人民政府打造的2026鸿蒙星光盛典在深圳湾体育中心「春茧」落幕。操作系统向来是藏在屏幕背后、晦涩枯燥的底层工程，把这样一件事连续两年搬上大众文艺晚会的舞台，本 ...<a href=&#34;https://sspai.com/post/120224&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120224",
    date: "2026-12-09",
    category: "tutorial",
  },
  {
    id: "news-006",
    title: "城市漫步指南｜四探霓虹：东京、箱根、金泽和名古屋",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/120073&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120073",
    date: "2026-12-09",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "派早报：Google 发布 Nano Banana 3、Nothing 发布 AI 记录耳机 Ear (note) 等",
    summary: "北京试点智驾专属车险，魅族发布魅蓝 30 等。<a href=&#34;https://sspai.com/post/120249&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120249",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-008",
    title: "打工人免费嘴替！我用网易AI输入神器把打字外包，15秒直出排版",
    summary: "站到人与AI第一次交换意图的入口",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516032.html",
    date: "2026-12-08",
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
