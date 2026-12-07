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
// 最后更新时间: 2026-12-07 06:05:11 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "百万美金“掀翻”大模型牌桌！这家AI初创让搞模型不再是大厂专利",
    summary: "模型、数据、训练框架都开源了",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515669.html",
    date: "2026-12-07",
    category: "product",
  },
  {
    id: "news-002",
    title: "从looped到回环：脸谱心智发布回环模型基准LoopBench",
    summary: "大规模回环DiT视频生成模型即将发布",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515661.html",
    date: "2026-12-07",
    category: "product",
  },
  {
    id: "news-003",
    title: "用不完的Token别浪费！现在可以拿去攻克世纪数学难题了",
    summary: "千禧年七大难题在ShoaI开启全网直播",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515631.html",
    date: "2026-12-07",
    category: "product",
  },
  {
    id: "news-004",
    title: "从 1.8 亿台设备验证的开源底座，看新一代 AI 硬件创意如何落地",
    summary: "12 月 3 日，2026 通明湖论坛在北京经济技术开发区正式启幕",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515608.html",
    date: "2026-12-07",
    category: "product",
  },
  {
    id: "news-005",
    title: "LaunchOS：原生的启动台，给念旧的你",
    summary: "LaunchOS 是一个专为 macOS 26 及以上研发的启动台替代产品，可以通过它找回近乎一模一样的原生旧版启动台的使用体验。<a href=&#34;https://sspai.com/post/103701&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/103701",
    date: "2026-12-07",
    category: "product",
  },
  {
    id: "news-006",
    title: "MSRA全新开源Agent框架，一个bash跑赢御三家官方Harness",
    summary: "Agent框架也有苦涩的教训",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515599.html",
    date: "2026-12-06",
    category: "product",
  },
  {
    id: "news-007",
    title: "派早报：特斯拉 FSD 在中国落地",
    summary: "<p>特斯拉 FSD 在中国落地</p><p>黄仁勋在美国国会受到严厉质询</p><p>税务总局明确个人折价出售闲置物品无需缴纳个税</p><p>美国国家安全局考虑限制 AI 密码学研究</p><p>因应潜在安全风险，Chrome 宣布弃用 ECDSA P-256 证书</p><p>《咬文嚼字》发布",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120108",
    date: "2026-12-06",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "OhMyShot：开源 CleanShot X 替代，一站式搞定常见需求",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/119330&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119330",
    date: "2026-12-06",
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
