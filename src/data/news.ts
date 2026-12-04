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
// 最后更新时间: 2026-12-04 12:53:00 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "奥特曼马斯克握手言和！Grok Build重获全系GPT-6",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/515018.html",
    date: "2026-12-04",
    category: "product",
  },
  {
    id: "news-002",
    title: "豆包工作AI同事来了！进通讯录、走审批，团队共用的领先形态长这样",
    summary: "全组共用一个AI同事，超丝滑！",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514978.html",
    date: "2026-12-04",
    category: "product",
  },
  {
    id: "news-003",
    title: "面壁智能周树峰：密度定律推动智能从云端走向端侧",
    summary: "2026企业家博鳌论坛系列活动在海南博鳌举行",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514935.html",
    date: "2026-12-04",
    category: "product",
  },
  {
    id: "news-004",
    title: "AICon 北京 2026 开幕在即｜当 AI 开始承担工作，13 大专题、58 场演讲回答 Agent 落地生产的真问题",
    summary: "AICon 北京 2026 ：一张 Agent 进入企业生产系统的完整工程地图",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514926.html",
    date: "2026-12-04",
    category: "product",
  },
  {
    id: "news-005",
    title: "登顶Robocurve具身模型实测榜，来自破壳机器人的Poke-Aurora",
    summary: "许华哲创业最新交卷",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514914.html",
    date: "2026-12-04",
    category: "product",
  },
  {
    id: "news-006",
    title: "本周看什么 | 最近值得一看的 9 部作品",
    summary: "☕️TL;DR近期佳作推荐：[电影]辩护倒数、[法剧]保罗、[动画]愚者之夜、[电影]每时每刻、[纪录片]泰森、[纪录片]马修·派瑞：老友最后的传记、🔦[纪录片]守护解放西·传承季、[真人秀]只是异性 ...<a href=&#34;https://sspai.com/post/120038&#3",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120038",
    date: "2026-12-04",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "怀旧手记｜惠普 OmniBook 900B：1999 年的美系轻薄笔记本",
    summary: "为什么绝大部分人，包括我对于惠普早期的笔记本印象几乎都是 Evo、NX、NC 呢？惠普自家的 OmniBook 系列在「千禧年」之后哪去了？<a href=&#34;https://sspai.com/post/119145&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119145",
    date: "2026-12-04",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "为了不让阅读输给短视频，我做了「每次只读 100 字」的阅读器",
    summary: "为什么阅读总是输给短视频我曾经多次在刷短视频刷到疲倦时问自己，如果今天拿一本书来读，哪怕只读一页，会怎么样。我也不止一次在社交媒体上刷到这样的帖子：一边沉迷短视频，一边又反思自己为什么不能少刷一点。短 ...<a href=&#34;https://sspai.com/post/119956&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119956",
    date: "2026-12-04",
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
