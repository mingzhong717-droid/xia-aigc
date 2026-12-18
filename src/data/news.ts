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
// 最后更新时间: 2026-12-18 03:52:28 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "11月音乐精选：听这6张专辑，开启新的缘分",
    summary: "编者注：2026年我们将重启少数派音乐推荐栏目FM3.14，特邀资深音乐从业者及爱好者为大家推荐优质的华语独立、流行音乐，今年我们也很荣幸邀请到老朋友飞傲，为本栏目冠名。飞傲目前拥有品牌以音乐发烧友为 ...<a href=&#34;https://sspai.com/post/120946&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120946",
    date: "2026-12-18",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "派早报：富士 X-T6 相机正式开售、大疆发布 Osmo Mobile 9 手机云台等",
    summary: "Anthropic 与 Arm 合作推进 MHS 标准、一加发布 Turbo 7 系列等。<a href=&#34;https://sspai.com/post/120954&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120954",
    date: "2026-12-18",
    category: "product",
  },
  {
    id: "news-003",
    title: "推理成本不到7分钱！36B国产具身模型刷新榜单，现免费开放API",
    summary: "跨本体跨任务零样本泛化",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517829.html",
    date: "2026-12-17",
    category: "product",
  },
  {
    id: "news-004",
    title: "还在让AI当打字机？文明奇点照进现实，你的AI也可以自主研究量子物理",
    summary: "24小时AI自主科研系统，完全开源",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517821.html",
    date: "2026-12-17",
    category: "product",
  },
  {
    id: "news-005",
    title: "DeepSeek开源昇腾推理代码之后，轮到用国产大模型反过来优化国产芯片",
    summary: "国产算力生态迎来新变量",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517805.html",
    date: "2026-12-17",
    category: "product",
  },
  {
    id: "news-006",
    title: "迈向物理 AI 时代：威云创达探索空间智能与算力协同新路径",
    summary: "威云创达以空间智能与异构算力底座支撑物理AI落地",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517786.html",
    date: "2026-12-17",
    category: "product",
  },
  {
    id: "news-007",
    title: "AIROB消费级四足机器人Brio首次公开亮相",
    summary: "赛力斯旗下物理AI品牌AIROB的消费级四足机器人——Brio，首次公开亮相",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517780.html",
    date: "2026-12-17",
    category: "product",
  },
  {
    id: "news-008",
    title: "你的隐私你做主，所有人都应该知道的 iPhone 隐私保护技巧",
    summary: "这篇文章整理了一些能够让你更好地保护 iPhone 数据和隐私安全的技巧，希望能对你有所帮助。<a href=&#34;https://sspai.com/post/99910&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/99910",
    date: "2026-12-17",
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
