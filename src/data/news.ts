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
// 最后更新时间: 2026-12-31 04:56:27 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "200+任务零样本泛化、89倍效率硬刚GPT-Ada！具身模型“支楞”起来了",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520277.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-002",
    title: "威云创达Day 0支持Sand.ai新一代模型MAGI-2本地部署，加速AI视频创作技术落地",
    summary: "让前沿模型真正服务于生产",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520260.html",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-003",
    title: "城市漫游指南：在神户、在山与海之间散步",
    summary: "从大阪到神户离开海游馆，我们折回大阪市区。原本的打算很简单，先把路上缺的东西买齐，再动身去神户。大阪站和梅田连成一片，地上地下层层相接，像一副咬合得很好的齿轮，置办些日用品并不费什么力气。东西拎在手里 ...<a href=&#34;https://sspai.com/post/121822&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121822",
    date: "2026-12-31",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "派早报：阿里巴巴推出 Qwen 系列新款模型等",
    summary: "deepin 27 正式版发布、Pixel 系列将移除 AI 拍摄指导功能等。<a href=&#34;https://sspai.com/post/121983&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121983",
    date: "2026-12-31",
    category: "product",
  },
  {
    id: "news-005",
    title: "高德发布具身仿真平台ABot-Sim 0，打通具身仿真训练全链路，真机补拣货成功率超90%",
    summary: "近日，阿里巴巴旗下高德正式发布具身仿真平台ABot-Sim 0",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520106.html",
    date: "2026-12-30",
    category: "product",
  },
  {
    id: "news-006",
    title: "小米发布Xiaomi-Robotics-2，走向真实世界的通用机器人基座模型",
    summary: "12月30日，小米发布国内首个“真实场景开箱即用”的通用机器人基座模型",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520099.html",
    date: "2026-12-30",
    category: "product",
  },
  {
    id: "news-007",
    title: "B站「AI无限竞技场」年度测评趋势：00后创作者占比超五成、生活兴趣测评更受青睐",
    summary: "12月30日，B站「AI无限竞技场」发布2026 AI测评趋势观察，同步升级模型测评榜单",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/520088.html",
    date: "2026-12-30",
    category: "product",
  },
  {
    id: "news-008",
    title: "抄了五条咖啡冠军诀窍后，发现降本增效才是普通人喝咖啡的王道",
    summary: "Matrix首页推荐Matrix是少数派的写作社区，我们主张分享真实的产品体验，有实用价值的经验与思考。我们会不定期挑选Matrix最优质的文章，展示来自用户的最真实的体验和观点。文章代表作者个人观点 ...<a href=&#34;https://sspai.com/post/121517&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121517",
    date: "2026-12-30",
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
