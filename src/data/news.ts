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
// 最后更新时间: 2026-11-29 05:30:30 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "98.2%成功率暴降至0.2%！360×北大点破安全训练“刷分”现状｜ACL&#8217;26",
    summary: "让安全训练持续获得新的挑战与反馈",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513642.html",
    date: "2026-11-29",
    category: "product",
  },
  {
    id: "news-002",
    title: "审稿人匿名的时代结束了！Claude一句话就能找出谁是谁",
    summary: "怕是要被Claude给搅黄了",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513627.html",
    date: "2026-11-29",
    category: "product",
  },
  {
    id: "news-003",
    title: "刚刚，A社否认「投毒AI研究」：恩…Claude有时会犯错",
    summary: "马斯克：亟需反内鬼机制",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513611.html",
    date: "2026-11-29",
    category: "product",
  },
  {
    id: "news-004",
    title: "200亿美元…史上最贵AI自媒体",
    summary: "这可能是有史以来，ROI（投资回报率）最高的个人博客。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513577.html",
    date: "2026-11-28",
    category: "product",
  },
  {
    id: "news-005",
    title: "谷歌Tibo亲授Gemini 4 Neon内部打开方式！第一步：删光旧规则",
    summary: "这两天转投Gemini的有福了！",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/11/513555.html",
    date: "2026-11-28",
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
