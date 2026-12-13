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
// 最后更新时间: 2026-12-13 11:35:03 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "我们购买的设备，真的属于我们吗？一份来自普通消费者的观察报告",
    summary: "如果一台设备在物理上属于你，在软件和固件层面却始终由厂商决定你能做什么，那么你究竟拥有了这台设备的多少？<a href=&#34;https://sspai.com/post/118271&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/118271",
    date: "2026-12-13",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "通用大模型之外，机器人还需“养成”物理直觉丨酷哇科技MEET2027",
    summary: "机器人必须及时应对变化",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516713.html",
    date: "2026-12-12",
    category: "product",
  },
  {
    id: "news-003",
    title: "听懂，正在成为端侧智能的“第一瓶颈”",
    summary: "从Token生产到Token应用，家庭AI的价值分水岭在“最后一米”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516705.html",
    date: "2026-12-12",
    category: "product",
  },
  {
    id: "news-004",
    title: "京东这个Personal Agent，已经进化到替我尽孝了",
    summary: "把自家生态整闭环了…",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516677.html",
    date: "2026-12-12",
    category: "product",
  },
  {
    id: "news-005",
    title: "如何看待可穿戴设备给出的健康建议？",
    summary: "自从6年前入手第一个Fitbit，可穿戴设备已经变成了我生活中不可缺少的一部分。从最开始只是运动的时候每天戴，到现在两三个设备双管齐下，「能实时观测身体数据」这件事总让能让我安心。今年最让我期待的新玩 ...<a href=&#34;https://sspai.com/prime/story/how",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/how-credible-is-the-advice-from-wearable-devices",
    date: "2026-12-12",
    category: "tutorial",
  },
  {
    id: "news-006",
    title: "2026 全球主流 AI 大模型实测盘点",
    summary: "从模型能力、订阅价格到用量额度，今年国内和海外大模型都在卷什么？<a href=&#34;https://sspai.com/post/120297&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120297",
    date: "2026-12-12",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "谷歌新版AlphaFold模型发布，但和DeepMind还是各玩各玩的",
    summary: "两款语音模型，一并放送",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516661.html",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-008",
    title: "刚刚，国产AI视频模型实现24小时直播！1分钟比离线生成1秒还便宜",
    summary: "SenseNova Realita",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516571.html",
    date: "2026-12-11",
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
