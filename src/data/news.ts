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
// 最后更新时间: 2026-12-01 14:09:33 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "自动驾驶大模型的六个问题，小米想明白了什么？深入解读小米自驾团队最新技术报告DriveFoundry",
    summary: "车上做决定和车下改模型，可以沿着同一条记录往回查",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514239.html",
    date: "2026-12-01",
    category: "product",
  },
  {
    id: "news-002",
    title: "阶跃发布全新旗舰Step 5，1T以下全球第一！5块钱直出《饥饿游戏》宣传片",
    summary: "用更少的Token，兑现更强的智能。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514193.html",
    date: "2026-12-01",
    category: "product",
  },
  {
    id: "news-003",
    title: "把GPT-6.2级视觉能力塞进0.5B模型！百度开源新作卷疯了",
    summary: "梗图、论文、CAD工程图全能重绘，还能拆开改",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514133.html",
    date: "2026-12-01",
    category: "product",
  },
  {
    id: "news-004",
    title: "GitHub万星开发者批量入驻，B站加码亿级流量扶持AI开发者",
    summary: "12 月 1 日，哔哩哔哩宣布推出AI开源先锋计划",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514127.html",
    date: "2026-12-01",
    category: "product",
  },
  {
    id: "news-005",
    title: "密码学突发大地震！Claude内部模型连发4篇论文，385个定理全部通过Lean验证",
    summary: "直接瞄准“后量子密码”，并非传闻中的RSA/ECC问题",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514115.html",
    date: "2026-12-01",
    category: "product",
  },
  {
    id: "news-006",
    title: "社区速递 168｜PITAKA 手机壳、苹果年度打分与双十一退烧",
    summary: "除了首页时间流和侧栏的精选展位，少数派Matrix社区还有很多优秀内容因条件所限无法得到有效曝光，因此我们决定重启Matrix周报，并在此基础上添加更多社区内容、作者投稿新玩意呈现给大家。上周社区速递 ...<a href=&#34;https://sspai.com/post/119862&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119862",
    date: "2026-12-01",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "往返日本数次，这是我的东京购物地图",
    summary: "Hello Tokyo，下次我再带着空行李与你相见。<a href=&#34;https://sspai.com/post/119848&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119848",
    date: "2026-12-01",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "怀旧手记｜联想天玑 1000：一台试图「与世界同步」的国产 PDA",
    summary: "你可能没见过的联想掌上电脑。<a href=&#34;https://sspai.com/post/119006&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119006",
    date: "2026-12-01",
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
