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
// 最后更新时间: 2026-12-10 12:53:31 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "一日一技｜借 ESP8266 实现 NAS 远程开机",
    summary: "用 Cloudflare Worker 当外网按钮和状态机，用一块 ESP8266 当信使发 Wake-on-LAN。<a href=&#34;https://sspai.com/post/117393&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/117393",
    date: "2026-12-10",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "冬天也不用裹成球，这是你需要了解的冬季穿衣指南",
    summary: "你必须要知道的秋衣外穿和 ECWCS 穿衣系统的细节。<a href=&#34;https://sspai.com/post/93614&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/93614",
    date: "2026-12-10",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "派早报：OpenAI 推出 Dots 专属邮箱、Meta 发布新模型等",
    summary: "字节扣子将更名为 TRAE 轻量版、昆仑万维发布全球首个全音频一体化模型 SkyAudio 等。<a href=&#34;https://sspai.com/post/120288&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120288",
    date: "2026-12-10",
    category: "product",
  },
  {
    id: "news-004",
    title: "国产灵巧手赛道跑出黑马！成立半年，在迪拜爆火！",
    summary: "高端腱绳驱动灵巧手，至今仍是一门少数玩家才能做的生意。这也暴露了物理AI竞争的另一面：算法再强，硬件上的功课也省不了。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516225.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-005",
    title: "抽卡自由了！15秒2K大片仅需2毛，秘塔把AI视频干到1分钱/秒",
    summary: "白菜价满血MiniMax H3",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516214.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-006",
    title: "AI4S升温，传统超算与智算需要深度融合｜太初元碁@MEET2027",
    summary: "技术闭环始终取决于核心业务场景。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516191.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-007",
    title: "暗讽Dario！微软CEO最新长文：光往数据中心塞天才，建不起前沿经济体",
    summary: "构建智能的前沿，以及用智能去构建的前沿",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516185.html",
    date: "2026-12-09",
    category: "product",
  },
  {
    id: "news-008",
    title: "浙大校友三年2夺NeurIPS最佳论文！英伟达开源模型加冕",
    summary: "整个11月都焦头烂额的英伟达，在12月迎来了学术界的最高认可。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516163.html",
    date: "2026-12-09",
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
