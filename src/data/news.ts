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
// 最后更新时间: 2026-12-17 04:35:44 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "日记 App 的文艺复兴：一本有触感、可以翻动的数字手账",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/120537&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120537",
    date: "2026-12-17",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "派早报：Google 发布决策模型 Gemini Decision 2 等",
    summary: "字节跳动发布新款模型、微软推出多款小型 AI 模型等。<a href=&#34;https://sspai.com/post/120876&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120876",
    date: "2026-12-17",
    category: "product",
  },
  {
    id: "news-003",
    title: "百曜科技亮出AI虚拟细胞“登月”计划：打造生命科学版EDA",
    summary: "AI虚拟细胞有望成为“Bio-EDA”中的核心仿真和预测引擎之一。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517538.html",
    date: "2026-12-16",
    category: "product",
  },
  {
    id: "news-004",
    title: "AI迈向持续在线，模思智能发布MOSS-Live 1.1",
    summary: "模思智能MOSS正式发布旗下全双工实时交互系统 MOSS-Live 的全新迭代版本 MOSS-Live 1.1",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517531.html",
    date: "2026-12-16",
    category: "product",
  },
  {
    id: "news-005",
    title: "华为云携手任意门、元汐发布多场景交互AI硬件解决方案",
    summary: "多场景交互AI硬件解决方案发布",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517527.html",
    date: "2026-12-16",
    category: "product",
  },
  {
    id: "news-006",
    title: "OpenAI Skydive刚发就被逆向！GitHub光速6.3k星",
    summary: "怎么开的？没准你也能自己搓一个",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517519.html",
    date: "2026-12-16",
    category: "product",
  },
  {
    id: "news-007",
    title: "刚刚，OpenAI自研芯片推理性能超过英伟达！GPT参与研发",
    summary: "“每瓦吞吐量就是收入。”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517511.html",
    date: "2026-12-16",
    category: "product",
  },
  {
    id: "news-008",
    title: "有关后量子加密，你值得了解的这些事",
    summary: "在此前的《向后量子密码学的提前迁移》中，我们介绍了最近AI在数学研究上的进展，如何打乱了密码学界原本为应对量子计算而制定的迁移计划。本文中，我们继续这个话题，从一次具体的上网经历出发，聊聊这些变化和你 ...<a href=&#34;https://sspai.com/prime/story/pos",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/post-quantum-migration-under-the-hood",
    date: "2026-12-16",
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
