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
// 最后更新时间: 2026-12-28 04:41:48 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "一日一技 | 用 BetterTouchTool 让双 Mac 跨屏共享触控板手势",
    summary: "突破通用控制限制，让三指手势也能传递。<a href=&#34;https://sspai.com/post/121230&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121230",
    date: "2026-12-28",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "模幻2026，鹈鹕只用一年从四肢乱飞到拍上公路大片了",
    summary: "AI正式进入许愿创作时代",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519794.html",
    date: "2026-12-27",
    category: "product",
  },
  {
    id: "news-003",
    title: "237行纯代码干翻神经网络！OpenAI翁家翌颠覆AI圈「常识」",
    summary: "神经网络只是通向AGI的「脚手架」吗？",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519778.html",
    date: "2026-12-27",
    category: "product",
  },
  {
    id: "news-004",
    title: "暴论！Claude Code之父：多Agent没涌现，RAG不如纯文本，好框架都在狂删Harness",
    summary: "终极目标是亲手下架Claude Code",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519770.html",
    date: "2026-12-27",
    category: "product",
  },
  {
    id: "news-005",
    title: "原来OpenAI找到了数学猜想的万能钥匙！",
    summary: "张量的欧几里得几何",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519757.html",
    date: "2026-12-27",
    category: "product",
  },
  {
    id: "news-006",
    title: "派早报：国补带动销售超 2.4 万亿，将优化实施机制",
    summary: "<p>国补带动销售超 2.4 万亿，将优化实施机制</p><p>黄仁勋称英伟达将成为前沿模型公司</p><p>北京移动默认关闭境外来电与短信接收功能</p><p>黑客借 AI 攻击银企直联账户，有企业被盗数百万元</p><p>央行发布多用途预付卡新规，首次将虚拟卡纳入监管</p><p>亚马逊因顾虑合",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121734",
    date: "2026-12-27",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "都在劝你「睡大觉」等更强的 AI，年轻人真能躺平吗？",
    summary: "AI 会变成一个越来越大的乘数；而决定这道乘法最终能把你带向何方的，终究是乘号另一边的那个你自己<a href=&#34;https://sspai.com/post/121442&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121442",
    date: "2026-12-27",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "旧时代密码告危，量子计算创业投资已经抢起来了",
    summary: "一场AI之外的创业潮，已悄然展开",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519737.html",
    date: "2026-12-26",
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
