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
// 最后更新时间: 2026-12-06 05:43:23 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "具透 Plus：向后量子密码学的提前迁移；Android 生态推进侧载应用身份验证",
    summary: "<p>[......]</p><a href=&#34;https://sspai.com/prime/story/inside-release-notes-261205&#34; target=&#34;_blank&#34;>查看全文</a><p>本文为会员文章，出自<a href=&#34;h",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/inside-release-notes-261205",
    date: "2026-12-05",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "浏览器扩展合集：实用而有趣的浏览器扩展，我们又为你找到了这 7 款",
    summary: "我们又为你搜集了 7 款值得一试的浏览器扩展，其中既有派友自荐和社区分享的小工具，也有最近冒头的新面孔。<a href=&#34;https://sspai.com/post/120053&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120053",
    date: "2026-12-05",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "本周看什么 | 最近值得一看的 9 部作品",
    summary: "☕️TL;DR近期佳作推荐：[电影]辩护倒数、[法剧]保罗、[动画]愚者之夜、[电影]每时每刻、[纪录片]泰森、[纪录片]马修·派瑞：老友最后的传记、🔦[纪录片]守护解放西·传承季、[真人秀]只是异性 ...<a href=&#34;https://sspai.com/post/120038&#3",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120038",
    date: "2026-12-04",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "怀旧手记｜惠普 OmniBook 900B：1999 年的美系轻薄笔记本",
    summary: "为什么绝大部分人，包括我对于惠普早期的笔记本印象几乎都是 Evo、NX、NC 呢？惠普自家的 OmniBook 系列在「千禧年」之后哪去了？<a href=&#34;https://sspai.com/post/119145&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119145",
    date: "2026-12-04",
    category: "tutorial",
  },
  {
    id: "news-005",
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
