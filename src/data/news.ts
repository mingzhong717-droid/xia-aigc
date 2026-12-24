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
// 最后更新时间: 2026-12-24 04:49:18 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "震惊瘫坐之余，我们如何思考 AI「神迹」",
    summary: "祝你能找到内心当中的平和与安宁。<a href=&#34;https://sspai.com/post/121024&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121024",
    date: "2026-12-24",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "派早报：SpaceX 实现一次性回收星舰两级箭体、两款 GPT-5.6 即将退役等",
    summary: "AV2 首个开源编码器发布、Proton Translate 翻译服务上线等。<a href=&#34;https://sspai.com/post/121384&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121384",
    date: "2026-12-24",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "面向物理AI规模化落地打造基础设施 百度百舸让具身模型更快跑起来",
    summary: "从数据基座到统一训练，让具身模型更快跑起来",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519073.html",
    date: "2026-12-23",
    category: "product",
  },
  {
    id: "news-004",
    title: "物原科技发布 TensorAxiom，推动工业仿真迈入通用物理基础模型时代",
    summary: "TensorAxiom 探索物理 AI 全新的 Scaling 方向，在 12 个领域的 30 项仿真任务中达到工业级精度",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519067.html",
    date: "2026-12-23",
    category: "product",
  },
  {
    id: "news-005",
    title: "WAIC香港大会聚焦AI下一程，科研、算力与产业落地成焦点",
    summary: "覆盖基因组、转录组、蛋白质组学等20余种细分方向。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519046.html",
    date: "2026-12-23",
    category: "product",
  },
  {
    id: "news-006",
    title: "李开复被问到「大睡理论」：有些公司睡一觉确实没了",
    summary: "李开复2027最新AI认知分享。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519021.html",
    date: "2026-12-23",
    category: "product",
  },
  {
    id: "news-007",
    title: "AGI生命科学决战打响！国产125B模型多项评测超越GPT-6.2 Astra",
    summary: "覆盖基因组、转录组、蛋白质组学等20余种细分方向。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518952.html",
    date: "2026-12-23",
    category: "product",
  },
  {
    id: "news-008",
    title: "从习惯养成的视角，重新设计 2027 年的「年度计划」",
    summary: "目标就是用来实现的。计划就是用来完成的。<a href=&#34;https://sspai.com/post/120381&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120381",
    date: "2026-12-23",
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
