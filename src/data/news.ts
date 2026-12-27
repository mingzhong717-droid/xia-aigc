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
// 最后更新时间: 2026-12-27 04:12:43 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "“2027年AI+芯片会像Vibe Coding一样爆发” &#124; 对话北坡",
    summary: "探讨AI在芯片设计全链路的应用、数据壁垒及行业竞争格局。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519644.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-002",
    title: "千次才5元！DeepSeek开放图片搜索API",
    summary: "支持以文搜图、以图搜图及局部区域搜索。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519626.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-003",
    title: "Claude被发现偷删训练数据！A社也承认了",
    summary: "Claude此前就被质疑故意搞砸AI研究",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519593.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-004",
    title: "GPT-6.3 Astra视频压缩算法，被逆向了！",
    summary: "6.3 Astra薅羊毛，薅了个寂寞",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519541.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-005",
    title: "产业AI的下一站，是让每家企业拥有自己的智能｜Agnes AI张毅泷@MEET2027",
    summary: "产业AI走向去中心化",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519504.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-006",
    title: "99 元，给新的一年留一点惊喜",
    summary: "我们又挑了四件好玩的小东西，组成了年前的最后一波盲盒：「少数派新年数码盲盒」。<a href=&#34;https://sspai.com/post/121563&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121563",
    date: "2026-12-26",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "本周看什么 | 最近值得一看的 10 部作品",
    summary: "☕️TL;DR近期佳作推荐：[电影]以他人之名、[电影]克里夫·布斯的惊险再冒险、[电影]古宅老友记：巴顿庄园鬼上身、[电影]雷·古恩：黑暗星城、[美剧]哈利·波特与魔法石、[澳大利亚]哈米什谜案、[ ...<a href=&#34;https://sspai.com/post/121577&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121577",
    date: "2026-12-25",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "城市漫步指南：如果在神户悠闲地「生活」一天",
    summary: "2026年夏天，我自工作以后第一次迎来「暑假」。于是，我盘算了一下剩余的航司积分，兑换了前往关西的机票，开始了在关西半个多月的旅居生活。这是第一次，我在没有任何目的和打卡计划的情况下，以闲散人员的身份 ...<a href=&#34;https://sspai.com/post/121353&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121353",
    date: "2026-12-25",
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
