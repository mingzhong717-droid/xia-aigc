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
// 最后更新时间: 2026-12-20 03:35:16 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "绷，GPT-6.3 Astra学会汽修了，听声就能修。。。",
    summary: "没拍到的东西，也能被AI猜出来了！",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518009.html",
    date: "2026-12-19",
    category: "product",
  },
  {
    id: "news-002",
    title: "A社CEO也嘉豪：本可血洗AI圈但我忍住了，少赚数十亿美元",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517999.html",
    date: "2026-12-19",
    category: "product",
  },
  {
    id: "news-003",
    title: "AI正在推动生物工程走向可编程时代 &#124; 分子之心张德强@MEET2027",
    summary: "从预测结构到设计功能，生命科学迎来关键跃迁",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517993.html",
    date: "2026-12-19",
    category: "product",
  },
  {
    id: "news-004",
    title: "菲尔兹奖得主上车AI一天连发3篇论文！陶哲轩用35页解释AI五页证明",
    summary: "未来数学论文的价值更多体现在叙事上",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517995.html",
    date: "2026-12-19",
    category: "product",
  },
  {
    id: "news-005",
    title: "刚刚，谷歌发布新一代Gemini：为并行开发而生",
    summary: "编程成本暴降30%",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517989.html",
    date: "2026-12-19",
    category: "product",
  },
  {
    id: "news-006",
    title: "从一个人的创新，到一群人的共创：鸿蒙开发者的 1 亿台新起点",
    summary: "过去几年，围绕鸿蒙生态的讨论，大多集中在两个问题上——有多少人在使用鸿蒙，又有多少应用完成了鸿蒙适配。放在鸿蒙独立发展之初，这两个问题几乎决定了一个新兴操作系统能否站稳脚跟。用户在意的是换一部手机之后 ...<a href=&#34;https://sspai.com/post/121048&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121048",
    date: "2026-12-19",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "装了啥：少数派编辑部的年度应用",
    summary: "按：2026年即将结束，各家应用商店的年度应用也已公布。和「官方」的榜单相比，少数派编辑部成员在过去的一年里的「年度最佳应用」有什么不同？我们在编辑部里做了一番征集，以下是我们收到的答案，希望也能给你 ...<a href=&#34;https://sspai.com/prime/story/zhu",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/zhuanglesha-261219",
    date: "2026-12-19",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "中国古代寺庙认神指南",
    summary: "说明：本文以中国古代雕塑、艺术史与历史文化为主要讨论对象，旨在介绍佛教造像的时代背景、艺术风格及图像辨识方法。文中涉及的佛教经典、人物与宗教观念，均作为理解古代艺术作品的历史材料加以引用，不代表对相关 ...<a href=&#34;https://sspai.com/post/119975&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119975",
    date: "2026-12-19",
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
