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
// 最后更新时间: 2026-12-25 04:33:55 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "范式智能PhanthyMotus接入4B端侧Planner Phai-E1，官方称无网环境可逼近GPT-6.3 Astra级机器人规划",
    summary: "范式智能团队发布并开源端侧机器人规划模型 Phai-E1",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519396.html",
    date: "2026-12-25",
    category: "product",
  },
  {
    id: "news-002",
    title: "语音Coding爽飞！豆包输入法超进化：免跳转、支持中英混打、工位“气声”也能识别",
    summary: "方言也没问题",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519374.html",
    date: "2026-12-25",
    category: "product",
  },
  {
    id: "news-003",
    title: "OpenAI曝光AI婚礼内幕！写中文情书，办仙侠婚礼，首席科学家也去搂席了",
    summary: "17个Agent，自己把婚结了、娃养了",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519354.html",
    date: "2026-12-25",
    category: "product",
  },
  {
    id: "news-004",
    title: "怀旧手记 | WorkPad 与 Handspring：此 Palm 非彼 Palm",
    summary: "这期我想和大家分享两台我最近入手的 Palm OS 设备：IBM WorkPad 30C 与 Handspring Visor Prism。<a href=&#34;https://sspai.com/post/119962&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119962",
    date: "2026-12-25",
    category: "tutorial",
  },
  {
    id: "news-005",
    title: "派早报：腾讯混元发布 Hy4.1 flash 模型等",
    summary: "智谱开源 GLM-5.4 AI 模型。OpenAI 升级 ChatGPT 与 Codex 声音生成能力等<a href=&#34;https://sspai.com/post/121513&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121513",
    date: "2026-12-25",
    category: "product",
  },
  {
    id: "news-006",
    title: "全球第一！国产AI打破新药结构预测天花板，首选成功率达82%",
    summary: "亮出中国版“AI联合科学家”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519324.html",
    date: "2026-12-24",
    category: "product",
  },
  {
    id: "news-007",
    title: "AI4S卷起主观能动性！北大系团队推出科研Personal Agent Fili，一路从论文追踪干到实验台",
    summary: "开源RSI4S-Bench，实测科研Agent递归自我改进",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/519301.html",
    date: "2026-12-24",
    category: "product",
  },
  {
    id: "news-008",
    title: "30 岁开始的养老计划，为了 80 岁还能独立拉屎",
    summary: "我想了半天，觉得无论如何，得能自己上厕所。<a href=&#34;https://sspai.com/post/121231&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121231",
    date: "2026-12-24",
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
