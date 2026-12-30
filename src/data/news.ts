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
// 最后更新时间: 2026-12-30 04:52:21 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "App+1 | TypingVE：用 Vim 或 Emacs 的方式全局移动光标",
    summary: "你可以像 Vim 一样切换模式后操作操作光标，像 Emacs 一样直接使用组合键快速移动。<a href=&#34;https://sspai.com/post/121562&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121562",
    date: "2026-12-30",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "视频模型新源神来了！Sand.ai开源MAGI-2，放出全套代码权重",
    summary: "国产算力快速适配",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520025.html",
    date: "2026-12-29",
    category: "product",
  },
  {
    id: "news-003",
    title: "用iPhone直接开发App，OpenAI新功能把Mac省了",
    summary: "OpenAI又把编程门槛打下来了！",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520014.html",
    date: "2026-12-29",
    category: "product",
  },
  {
    id: "news-004",
    title: "DeepSeek“才华埋昨天”作者拒绝大睡！今年来了好多华为卡，感觉在人类黄金时代",
    summary: "“Agent一天，地上一年”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519988.html",
    date: "2026-12-29",
    category: "product",
  },
  {
    id: "news-005",
    title: "派早报：摩尔线程发布 MTT S180 显卡等多款新品、2027 年两新政策公布等",
    summary: "腾讯推出个人 AI 助手小元，腾势 Z 纯电跑车正式上市等。<a href=&#34;https://sspai.com/post/121914&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121914",
    date: "2026-12-29",
    category: "product",
  },
  {
    id: "news-006",
    title: "社区速递 172｜徕卡 Q2 Monochrom、国行 Apple 智能与派友 AI 账单",
    summary: "除了首页时间流和侧栏的精选展位，少数派Matrix社区还有很多优秀内容因条件所限无法得到有效曝光，因此我们决定重启Matrix周报，并在此基础上添加更多社区内容、作者投稿新玩意呈现给大家。上周社区速递 ...<a href=&#34;https://sspai.com/post/121846&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121846",
    date: "2026-12-29",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "对话 INFTYLAB：一个「设计师团队」的产品哲学",
    summary: "和 INFTYLAB 聊聊他们如何看待设计与功能的平衡，以及如何在「追求美感」与「满足用户需求」之间做出取舍。<a href=&#34;https://sspai.com/post/121807&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121807",
    date: "2026-12-29",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "App+1｜LightLog：把信息和日志放进手机，给热爱胶片摄影的你",
    summary: "我原本只是想重新搞清楚「摄影」到底是怎么一回事。结果折腾了一圈，居然还整了个 App。<a href=&#34;https://sspai.com/post/120982&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120982",
    date: "2026-12-29",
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
