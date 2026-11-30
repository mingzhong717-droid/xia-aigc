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
// 最后更新时间: 2026-11-30 06:01:47 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "刚刚，黎曼猜想「升级版」也被AI攻破！00后华人女生创业公司成果",
    summary: "AI在数学领域开无双了……",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513824.html",
    date: "2026-11-30",
    category: "update",
  },
  {
    id: "news-002",
    title: "范式智能开源Phai-A1/Phai-M1：权重上线Hugging Face与ModelScope",
    summary: "11 月 25 日，范式智能（前第四范式）宣布首批自研基础模型 Phai-A1、Phai-M1 正式开源",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513820.html",
    date: "2026-11-30",
    category: "product",
  },
  {
    id: "news-003",
    title: "3年20倍，自动驾驶卡车开始收「复利」",
    summary: "原生货运物理AI",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513789.html",
    date: "2026-11-30",
    category: "product",
  },
  {
    id: "news-004",
    title: "思维导图：要自己「画」，不要「读」别人的",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/119533&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119533",
    date: "2026-11-30",
    category: "tutorial",
  },
  {
    id: "news-005",
    title: "o1之父劝优秀学生抓紧辍学，“等毕业再来搞AI就晚了！”",
    summary: "辍学并加入AI实验室",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513767.html",
    date: "2026-11-29",
    category: "product",
  },
  {
    id: "news-006",
    title: "无需Agent！Manifold AI流形空间登顶RoboDojo主榜，物理AI开始创造生产力",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513753.html",
    date: "2026-11-29",
    category: "product",
  },
  {
    id: "news-007",
    title: "派早报：Anthropic 否认 Claude 故意破坏行为",
    summary: "<p>Anthropic 否认 Claude 故意破坏行为</p><p>OpenAI 反诉苹果窃密</p><p>SpaceX 与特斯拉接近达成合并</p><p>华为以特朗普命名总部走廊</p><p>Starlink 限速制约乌军无人机作战</p><p>多家电动自行车企业被约谈要求妥善处理退车</p>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119766",
    date: "2026-11-29",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "ArcZip：更关心「下一步」的解压工具",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/119133&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119133",
    date: "2026-11-29",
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
