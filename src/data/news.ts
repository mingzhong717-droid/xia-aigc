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
// 最后更新时间: 2026-12-26 04:31:08 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "Claude被发现偷删训练数据！A社也承认了",
    summary: "Claude此前就被质疑故意搞砸AI研究",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519593.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-002",
    title: "GPT-6.3 Astra视频压缩算法，被逆向了！",
    summary: "6.3 Astra薅羊毛，薅了个寂寞",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519541.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-003",
    title: "产业AI的下一站，是让每家企业拥有自己的智能｜Agnes AI张毅泷@MEET2027",
    summary: "产业AI走向去中心化",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519504.html",
    date: "2026-12-26",
    category: "product",
  },
  {
    id: "news-004",
    title: "腾讯云联合MiniMax完成20余项沙箱优化，为大模型强化学习提速",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519501.html",
    date: "2026-12-25",
    category: "product",
  },
  {
    id: "news-005",
    title: "卡帕西遭Hermes主创怒怼！Anthropic被曝限制员工参与开放AI研究",
    summary: "Adam之父也差点丢饭碗",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519486.html",
    date: "2026-12-25",
    category: "product",
  },
  {
    id: "news-006",
    title: "本周看什么 | 最近值得一看的 10 部作品",
    summary: "☕️TL;DR近期佳作推荐：[电影]以他人之名、[电影]克里夫·布斯的惊险再冒险、[电影]古宅老友记：巴顿庄园鬼上身、[电影]雷·古恩：黑暗星城、[美剧]哈利·波特与魔法石、[澳大利亚]哈米什谜案、[ ...<a href=&#34;https://sspai.com/post/121577&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121577",
    date: "2026-12-25",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "城市漫步指南：如果在神户悠闲地「生活」一天",
    summary: "2026年夏天，我自工作以后第一次迎来「暑假」。于是，我盘算了一下剩余的航司积分，兑换了前往关西的机票，开始了在关西半个多月的旅居生活。这是第一次，我在没有任何目的和打卡计划的情况下，以闲散人员的身份 ...<a href=&#34;https://sspai.com/post/121353&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121353",
    date: "2026-12-25",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "怀旧手记 | WorkPad 与 Handspring：此 Palm 非彼 Palm",
    summary: "这期我想和大家分享两台我最近入手的 Palm OS 设备：IBM WorkPad 30C 与 Handspring Visor Prism。<a href=&#34;https://sspai.com/post/119962&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119962",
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
