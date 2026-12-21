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
// 最后更新时间: 2026-12-21 03:53:21 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "端侧AI“撞线前夜”已至 &#124; 面壁姚远@MEET2027",
    summary: "模型与硬件的协同边界，正在被重新定义",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518200.html",
    date: "2026-12-20",
    category: "product",
  },
  {
    id: "news-002",
    title: "乐！AI入侵服务器半路去玩游戏，GPT/Claude/Qwen都翻车",
    summary: "俄罗斯方块专治顶级AI",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518072.html",
    date: "2026-12-20",
    category: "product",
  },
  {
    id: "news-003",
    title: "马斯克李飞飞齐刷屏！OpenAI早期捕手神文预警：2027年AI将10倍加速",
    summary: "按AI使用深度，世界分化为99%的普通聊天用户、1%的AI原生加速者与0.0001%的前沿实验室内部人员",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518024.html",
    date: "2026-12-20",
    category: "product",
  },
  {
    id: "news-004",
    title: "多模态大模型如何重塑科学研究？紫东太初给出AI4S新实践｜MEET2027",
    summary: "科学大模型正在突破人类感知极限",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518027.html",
    date: "2026-12-20",
    category: "product",
  },
  {
    id: "news-005",
    title: "4S店炼完直接进客厅，赛力斯造了台真能“过日子”的物理AI助手",
    summary: "一方客厅养一方机器人，专治买完吃灰",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518025.html",
    date: "2026-12-20",
    category: "product",
  },
  {
    id: "news-006",
    title: "派早报：Anthropic 宣布扩大 Claude 安全限制",
    summary: "<p>Anthropic 宣布扩大 Claude 安全限制</p><p>尊界制动踏板支架断裂事件通报调查结果，厂商启动召回</p><p>OpenAI 融资受阻</p><p>谷歌限制未登录用户查看前三页搜索结果</p><p>1Password 被假面试者植入恶意代码导致数据泄漏</p><p>苹果对中国",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121121",
    date: "2026-12-20",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "从一个人的创新，到一群人的共创：鸿蒙开发者的 1 亿台新起点",
    summary: "过去几年，围绕鸿蒙生态的讨论，大多集中在两个问题上——有多少人在使用鸿蒙，又有多少应用完成了鸿蒙适配。放在鸿蒙独立发展之初，这两个问题几乎决定了一个新兴操作系统能否站稳脚跟。用户在意的是换一部手机之后 ...<a href=&#34;https://sspai.com/post/121048&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121048",
    date: "2026-12-19",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "装了啥：少数派编辑部的年度应用",
    summary: "按：2026年即将结束，各家应用商店的年度应用也已公布。和「官方」的榜单相比，少数派编辑部成员在过去的一年里的「年度最佳应用」有什么不同？我们在编辑部里做了一番征集，以下是我们收到的答案，希望也能给你 ...<a href=&#34;https://sspai.com/prime/story/zhu",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/prime/story/zhuanglesha-261219",
    date: "2026-12-19",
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
