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
// 最后更新时间: 2026-12-29 05:51:53 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "App+1｜LightLog：把信息和日志放进手机，给热爱胶片摄影的你",
    summary: "我原本只是想重新搞清楚「摄影」到底是怎么一回事。结果折腾了一圈，居然还整了个 App。<a href=&#34;https://sspai.com/post/120982&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120982",
    date: "2026-12-29",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "派早报：Anthropic 被发现在 Claude 客户端中内置设备扫描模组等",
    summary: "少数派的近期动态给Apple的2026打分，请你一起参与。立刻前往兼顾随身阅读与自主开发的4.7英寸墨水屏设备小纸Pico现货上架少数派。前往购买你可能错过的文章一日一技|用BetterTouchTo ...<a href=&#34;https://sspai.com/post/121835&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121835",
    date: "2026-12-29",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "突发！谷歌给Gemini数学能力上锁，碰这三条红线直接拒答",
    summary: "巨头集体拉闸",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519945.html",
    date: "2026-12-28",
    category: "product",
  },
  {
    id: "news-004",
    title: "openJiuwen JiuwenRouter拿下模型路由双榜第一：在质量不降的前提下实现显著降本",
    summary: "成本节省率最高达66.5%",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519915.html",
    date: "2026-12-28",
    category: "product",
  },
  {
    id: "news-005",
    title: "MiniMax公开AI管家Bunny底层架构，一个窗口统筹20项并行任务",
    summary: "通过一条可以持续数月的主对话，最多同时推进20项独立任务。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519897.html",
    date: "2026-12-28",
    category: "product",
  },
  {
    id: "news-006",
    title: "360首次起底“打金”攻击，发布金融行业专项AI安全防护方案",
    summary: "企业发现攻击、判断影响和启动应急处置的时间窗口被大幅压缩。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519893.html",
    date: "2026-12-28",
    category: "product",
  },
  {
    id: "news-007",
    title: "20%任务吃掉80%Token预算！大模型算账指南来了",
    summary: "Token用量暴涨不等于业务增长。腾讯云《企业级Token治理实践指南》拆解企业AI消耗来源，探讨如何按任务算账、兼顾成本与业务效果。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519889.html",
    date: "2026-12-28",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "派评 | 近期值得关注的 App",
    summary: ">下载少数派客户端、关注少数派公众号，解锁全新阅读体验📰>实用、好用的正版软件，少数派为你呈现🚀<a href=&#34;https://sspai.com/post/121804&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121804",
    date: "2026-12-28",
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
