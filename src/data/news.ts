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
// 最后更新时间: 2026-12-08 09:44:15 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "GPT-6.3和Sonnet 5.6双双偷跑！基模狂卷停不下来了",
    summary: "87美元搓出复杂3D大作",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515954.html",
    date: "2026-12-08",
    category: "product",
  },
  {
    id: "news-002",
    title: "当算力狂奔，谁来调度数据中心的&#8221;算电热冷&#8221;？",
    summary: "光合智能物理 AI 引擎，重构算力基础设施“确定性”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515936.html",
    date: "2026-12-08",
    category: "product",
  },
  {
    id: "news-003",
    title: "阿里视频合体首作给我看爽了！HappyWan实测准SOTA，LibTV联合首发",
    summary: "45秒直出、70个全模态参考",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515917.html",
    date: "2026-12-08",
    category: "product",
  },
  {
    id: "news-004",
    title: "OmAI正式发布面向物理AI的VLX-Decide决策模型，构建完整端侧通用大脑底座",
    summary: "OmAI联汇正式发布全新端侧原生多模态模型——VLX-Decide",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515914.html",
    date: "2026-12-08",
    category: "product",
  },
  {
    id: "news-005",
    title: "1万例未公开病例盲测第一！讯飞医疗影像大模型登顶哈佛ReXrank",
    summary: "做出“影像云平台+大模型”长期运营新模式",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515891.html",
    date: "2026-12-08",
    category: "product",
  },
  {
    id: "news-006",
    title: "我的 2026 年度好物",
    summary: "完美的商品并不存在。<a href=&#34;https://sspai.com/post/120162&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120162",
    date: "2026-12-08",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "论文写完只是开始：一份帮你少走弯路的投稿前核查与返修指南",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/120065&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120065",
    date: "2026-12-08",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "派早报：英国政府将于明年五月启动社交平台未成年人禁令等",
    summary: "少数派的近期动态给Apple的2026打分，请你一起参与。立刻前往兼顾随身阅读与自主开发的4.7英寸墨水屏设备小纸Pico现货上架少数派。前往购买少数派iOS客户端现已适配iPhoneDuo。下载看看 ...<a href=&#34;https://sspai.com/post/120177&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120177",
    date: "2026-12-08",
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
