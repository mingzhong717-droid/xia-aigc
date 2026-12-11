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
// 最后更新时间: 2026-12-11 13:35:07 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "本周看什么 | 最近值得一看的 11 部作品",
    summary: "☕️TL;DR近期佳作推荐：[韩剧]第二个信号、[电影]目击者约瑟芬、[电影]悲惨世界、[英剧]斯特莱克探案集：奔跑的坟墓、[美剧]伦敦只有谋杀、[英剧]账单全包、[电影]蚊子杯：最后一役、[电影]荒 ...<a href=&#34;https://sspai.com/post/120420&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120420",
    date: "2026-12-11",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "Things 没有 Windows 客户端怎么办？这是我的跨生态解决方案",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/84834&#34;",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/84834",
    date: "2026-12-11",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "AI 时代，孩子还需要培养阅读能力吗？",
    summary: "人会选择最省力的路径。那时，不仅是 AI 的工作原理，连 AI 的工作产出本身，也将变成「黑箱」。<a href=&#34;https://sspai.com/post/118462&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/118462",
    date: "2026-12-11",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "派早报：小米推出多款新品等",
    summary: "大上科技发布彩色墨水屏手机投屏器 Link2C 等。<a href=&#34;https://sspai.com/post/120372&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120372",
    date: "2026-12-11",
    category: "product",
  },
  {
    id: "news-005",
    title: "21位AI一线大牛在北京分享的年度认知，已被300万人围观",
    summary: "激辩Agent时代",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516410.html",
    date: "2026-12-10",
    category: "product",
  },
  {
    id: "news-006",
    title: "四大榜单登顶！国产触觉灵巧操作模型全栈开源，超越GPT-6 Astra与Fable 5.2",
    summary: "触觉训练数据暴涨近10倍",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516393.html",
    date: "2026-12-10",
    category: "product",
  },
  {
    id: "news-007",
    title: "OmAI联汇正式发布VLX-X1 智算模组，完善端侧AI通用大脑底座布局！",
    summary: "Om AI 联汇于今日正式推出端侧多模态智算底座——VLX-X1 智算模组",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516326.html",
    date: "2026-12-10",
    category: "product",
  },
  {
    id: "news-008",
    title: "PPIO 闭门沙龙：别让沙箱的不稳定，变成模型后训练的噪声",
    summary: "「从模型训练场到真实世界：Agentic RL 的下半场」闭门沙龙在深圳南山成功举办",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516318.html",
    date: "2026-12-10",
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
