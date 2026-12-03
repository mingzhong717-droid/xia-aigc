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
// 最后更新时间: 2026-12-03 23:39:18 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "对标200亿美元独角兽Mercor，高阶数据被中国玩家做成了“10倍增长”",
    summary: "AI数据行业的游戏规则变了",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514545.html",
    date: "2026-12-03",
    category: "product",
  },
  {
    id: "news-002",
    title: "太初元碁与北航杭研院共建异构智能计算联合实验室",
    summary: "异构智能计算联合实验室在浙江杭州正式揭牌",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514527.html",
    date: "2026-12-03",
    category: "product",
  },
  {
    id: "news-003",
    title: "又一年 App Store Awards 年度应用揭晓，我们和获奖开发者聊了聊",
    summary: "又到年末，一年一度的2026年AppStoreAwards年度应用大奖如期而至。今年，中国大陆地区的AppStore编辑从19款入围作品中选出了五款，四个app奖项分属iPhone、iPad、Mac和 ...<a href=&#34;https://sspai.com/post/119984&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119984",
    date: "2026-12-03",
    category: "tutorial",
  },
  {
    id: "news-004",
    title: "新玩意 257｜少数派的编辑们最近买了啥？",
    summary: "编注：很多读者都会好奇少数派的编辑们到底平时都「买了啥」。我们希望通过「编辑部的新玩意」介绍编辑部成员们最近在用的新奇产品，让他们自己来谈谈这些新玩意的使用体验究竟如何。内容声明：《新玩意》栏目如含有 ...<a href=&#34;https://sspai.com/post/119988&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119988",
    date: "2026-12-03",
    category: "tutorial",
  },
  {
    id: "news-005",
    title: "Oura Ring 5 体验：一枚替代不了手表的戒指",
    summary: "设备换了一代又一代，真正决定生活走向的，始终还是屏幕之外的我自己。<a href=&#34;https://sspai.com/post/119957&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119957",
    date: "2026-12-03",
    category: "tutorial",
  },
  {
    id: "news-006",
    title: "刚刚，马斯克AI拿“FSD”直播打《暗黑4》，自动驾驶变自动代打！",
    summary: "人类不在，AI先替老马小播（ber）一会儿～",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514522.html",
    date: "2026-12-02",
    category: "product",
  },
  {
    id: "news-007",
    title: "先把名单摆上桌｜12月的成都，藏着中国AI超硬的一张牌",
    summary: "一次性看懂中国人工智能的全貌",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514512.html",
    date: "2026-12-02",
    category: "product",
  },
  {
    id: "news-008",
    title: "物理AI数据供应迈向规模化，元点科技全球首发Matrix OS 1.0",
    summary: "元点科技（SCALEFORCE）在北京举办“元点物理AI操作系统Matrix OS 1.0发布”主题发布会",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514476.html",
    date: "2026-12-02",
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
