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
// 最后更新时间: 2026-12-12 13:36:34 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "如何看待可穿戴设备给出的健康建议？",
    summary: "自从6年前入手第一个Fitbit，可穿戴设备已经变成了我生活中不可缺少的一部分。从最开始只是运动的时候每天戴，到现在两三个设备双管齐下，「能实时观测身体数据」这件事总让能让我安心。今年最让我期待的新玩 ...<a href=&#34;https://sspai.com/prime/story/how",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/how-credible-is-the-advice-from-wearable-devices",
    date: "2026-12-12",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "2026 全球主流 AI 大模型实测盘点",
    summary: "从模型能力、订阅价格到用量额度，今年国内和海外大模型都在卷什么？<a href=&#34;https://sspai.com/post/120297&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120297",
    date: "2026-12-12",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "谷歌新版AlphaFold模型发布，但和DeepMind还是各玩各玩的",
    summary: "两款语音模型，一并放送",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516661.html",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-004",
    title: "刚刚，国产AI视频模型实现24小时直播！1分钟比离线生成1秒还便宜",
    summary: "SenseNova Realita",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516571.html",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-005",
    title: "MiniMax还有高手！内部模型MIM，今起向科研机构分级开放",
    summary: "“部分前沿研究能力超出预期”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516558.html",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-006",
    title: "网易有道CEO周枫：2026 年终观察——生产力 AI 的起点",
    summary: "网易有道CEO周枫在个人公众号发表《2026 年终观察：生产力 AI 的起点》",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516554.html",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-007",
    title: "无问芯穹中标广东联通产互AI+PC项目，以端云协同全栈技术加速端侧智能落地",
    summary: "攻坚整机推理、端云协同与内生安全三道关",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516549.html",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-008",
    title: "本周看什么 | 最近值得一看的 11 部作品",
    summary: "☕️TL;DR近期佳作推荐：[韩剧]第二个信号、[电影]目击者约瑟芬、[电影]悲惨世界、[英剧]斯特莱克探案集：奔跑的坟墓、[美剧]伦敦只有谋杀、[英剧]账单全包、[电影]蚊子杯：最后一役、[电影]荒 ...<a href=&#34;https://sspai.com/post/120420&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120420",
    date: "2026-12-11",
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
