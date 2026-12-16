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
// 最后更新时间: 2026-12-16 10:57:12 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "有关后量子加密，你值得了解的这些事",
    summary: "在此前的《向后量子密码学的提前迁移》中，我们介绍了最近AI在数学研究上的进展，如何打乱了密码学界原本为应对量子计算而制定的迁移计划。本文中，我们继续这个话题，从一次具体的上网经历出发，聊聊这些变化和你 ...<a href=&#34;https://sspai.com/prime/story/pos",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/post-quantum-migration-under-the-hood",
    date: "2026-12-16",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "在寒冷的冬天，来一碗热乎乎的汤面吧",
    summary: "希望每一个忙碌的人，都能在这碗朴素的味道中找到一丝慰藉，找到属于自己的幸福滋味。<a href=&#34;https://sspai.com/post/94969&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/94969",
    date: "2026-12-16",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "用好 AI 的第一步：折腾提示词之前，先搞懂数据安全",
    summary: "用任何 AI 工具之前，先弄清自己的数据从哪来、到哪去，我认为比先学什么技巧都更有长期价值。<a href=&#34;https://sspai.com/post/118379&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/118379",
    date: "2026-12-16",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "派早报：问界新 M7 上市、DeepSeek V4.1 Flash-1214 发布等",
    summary: "Google 发布 Lyria 4 音乐模型，iPhone 国行上线地震预警通知等。<a href=&#34;https://sspai.com/post/120800&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120800",
    date: "2026-12-16",
    category: "product",
  },
  {
    id: "news-005",
    title: "国产AI用代码重建了整个卢浮宫，居然还是个Flash模型！",
    summary: "商汤SenseNova 6.9 Flash",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517454.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-006",
    title: "物理AI撞墙？群核用机器狗+3D高斯爆改数据流水线，硅谷巨头排队上车",
    summary: "世界模型不必二选一，群核开始批量生产机器人训练教材。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517395.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-007",
    title: "阿里发布世界模型HappyOyster 1.5：新增实时文本指令控制，画面1秒响应",
    summary: "12月15日，阿里巴巴发布新一代世界模型 HappyOyster 1.5（快乐生蚝1.5）。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517377.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-008",
    title: "倒反天罡！纯仿真训练效果逼近遥操，整套训练系统开源了",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517350.html",
    date: "2026-12-15",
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
