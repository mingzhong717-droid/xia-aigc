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
// 最后更新时间: 2026-12-14 12:20:57 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "派评 | 近期值得关注的 App",
    summary: ">下载少数派客户端、关注少数派公众号，解锁全新阅读体验📰>实用、好用的正版软件，少数派为你呈现🚀<a href=&#34;https://sspai.com/post/120675&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120675",
    date: "2026-12-14",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "从 iPhone Duo 到触摸屏 Mac，听开发者聊 Apple 游戏体验",
    summary: "在iPhone、iPad和Mac这些屏幕尺寸、交互方式各不相同的设备上玩游戏，体验上有什么区别？最近，我们有机会体验到了几款国内外开发商出品的游戏，其中不少还专门为iPhoneDuo做了适配。借着这个 ...<a href=&#34;https://sspai.com/post/120661&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120661",
    date: "2026-12-14",
    category: "tutorial",
  },
  {
    id: "news-003",
    title: "不靠摆拍留住氛围，vivo S70 旗舰版用「光」重塑人像质感",
    summary: "常年与王家卫合作的摄影指导杜可风，在接受《FilmandDigitalTimes》采访时，把灯光比作空间里的「风水」，他认为光线是最容易操控的元素，可以用来营造舒适感，而演员一旦因此和空间有了默契，动 ...<a href=&#34;https://sspai.com/post/120610&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120610",
    date: "2026-12-14",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "2026年度AI十大趋势发布｜量子位智库",
    summary: "如何组织智能成为关键命题",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516918.html",
    date: "2026-12-13",
    category: "product",
  },
  {
    id: "news-005",
    title: "采用异构混推方案，性价比最高能达到海外主流算力方案的3倍｜商汤大装置宣善明@MEET2027",
    summary: "大模型竞争的主战场上，算力供给的底层逻辑正在发生偏移。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516849.html",
    date: "2026-12-13",
    category: "product",
  },
  {
    id: "news-006",
    title: "OpenAI证明π与e代数独立，只用21页",
    summary: "人类数学史上悬置百年的“世纪之问”，刚刚被OpenAI内部模型一锤定音。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516837.html",
    date: "2026-12-13",
    category: "product",
  },
  {
    id: "news-007",
    title: "昆仑万维方汉：中国短剧正在成为全球第四大视听形态 &#124; MEET2027",
    summary: "“AI时代的奈飞正在冉冉升起”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516815.html",
    date: "2026-12-13",
    category: "product",
  },
  {
    id: "news-008",
    title: "仅145页论文！黎曼猜想被OpenAI用全新方法证明",
    summary: "数学家已验证",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/516751.html",
    date: "2026-12-13",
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
