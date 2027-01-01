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
// 最后更新时间: 2027-01-01 05:17:18 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "这年头具身大模型的就业面，属实有点广了啊&#8230;",
    summary: "模型能力用于新的行业作业任务",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520408.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-002",
    title: "亚历山大王因“反人类”热搜了：痛批人类太弱智，AI创业都会被巨头创飞",
    summary: "「我们真是一群弱智。」",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520409.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-003",
    title: "马未都谈AI短剧：中国人的审美，三千年来一直在由雅到俗",
    summary: "唐诗、宋词、元曲、明清小说、AI短剧。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520392.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-004",
    title: "清华三兄弟：Skydive还需要更本质的创新",
    summary: "时空稀疏视觉大模型XeeAGI，面世了",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520348.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-005",
    title: "全球AI最野考场竟藏在B站，还炸出了顶尖模型厂商？！",
    summary: "连10后都进命题组了",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520322.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-006",
    title: "新玩意 258｜少数派的编辑们最近买了啥？",
    summary: "编注：很多读者都会好奇少数派的编辑们到底平时都「买了啥」。我们希望通过「编辑部的新玩意」介绍编辑部成员们最近在用的新奇产品，让他们自己来谈谈这些新玩意的使用体验究竟如何。内容声明：《新玩意》栏目如含有 ...<a href=&#34;https://sspai.com/post/122084&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/122084",
    date: "2026-12-31",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "告别 2026，用这些数据回顾这一年",
    summary: "一起来看看你在这些数字载体上留下的痕迹吧。<a href=&#34;https://sspai.com/post/121840&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121840",
    date: "2026-12-31",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "城市漫游指南：在神户、在山与海之间散步",
    summary: "从大阪到神户离开海游馆，我们折回大阪市区。原本的打算很简单，先把路上缺的东西买齐，再动身去神户。大阪站和梅田连成一片，地上地下层层相接，像一副咬合得很好的齿轮，置办些日用品并不费什么力气。东西拎在手里 ...<a href=&#34;https://sspai.com/post/121822&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121822",
    date: "2026-12-31",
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
