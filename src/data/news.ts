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
// 最后更新时间: 2026-12-15 18:12:52 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "国产AI用代码重建了整个卢浮宫，居然还是个Flash模型！",
    summary: "商汤SenseNova 6.9 Flash",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517454.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-002",
    title: "物理AI撞墙？群核用机器狗+3D高斯爆改数据流水线，硅谷巨头排队上车",
    summary: "世界模型不必二选一，群核开始批量生产机器人训练教材。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517395.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-003",
    title: "阿里发布世界模型HappyOyster 1.5：新增实时文本指令控制，画面1秒响应",
    summary: "12月15日，阿里巴巴发布新一代世界模型 HappyOyster 1.5（快乐生蚝1.5）。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517377.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-004",
    title: "倒反天罡！纯仿真训练效果逼近遥操，整套训练系统开源了",
    summary: "",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517350.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-005",
    title: "正行创新开源Lento 1.0，真机端到端闭环决策比GPT-6 Astra快12.5倍",
    summary: "真机闭环决策迈入亚秒级",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/517336.html",
    date: "2026-12-15",
    category: "product",
  },
  {
    id: "news-006",
    title: "社区速递 170｜雅西卡旁轴相机、米奇胶卷抱枕毯与入冬宅家好物",
    summary: "除了首页时间流和侧栏的精选展位，少数派Matrix社区还有很多优秀内容因条件所限无法得到有效曝光，因此我们决定重启Matrix周报，并在此基础上添加更多社区内容、作者投稿新玩意呈现给大家。上周社区速递 ...<a href=&#34;https://sspai.com/post/120727&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120727",
    date: "2026-12-15",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "具透 | 国行 Apple 智能、iPhone Duo 面部解锁…… iOS 27.3 值得关注的新特性",
    summary: "如果你一直在等国行Apple智能上线，那么今天凌晨推送的iOS27.3，可能是今年下半年最值得你关注的一次系统更新。除了国行Apple智能终于落地，在iOS27.2测试期间短暂露面又被撤回的新版健康A ...<a href=&#34;https://sspai.com/post/120587&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120587",
    date: "2026-12-15",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "这个跨年夜，来贵阳和科技一起过节",
    summary: "今年年末，由贵阳阿云朵仓（AYDC）发起，少数派、节庆系统设计团队nńñ、舞台现场体验设计团队「响AHEM」联合共创2026–2027跨年企划「盛筵将至FEASTINCOMING」。这次聚会你不会看到 ...<a href=&#34;https://sspai.com/post/120730&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/120730",
    date: "2026-12-15",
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
