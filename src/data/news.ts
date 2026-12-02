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
// 最后更新时间: 2026-12-02 19:58:59 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "刚刚，「云计算一哥」首个开源大模型发布！有美版DeepSeek那味儿了",
    summary: "万亿参数，2200 Token/s",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514404.html",
    date: "2026-12-02",
    category: "product",
  },
  {
    id: "news-002",
    title: "OmAI联汇再获资本青睐完成新一轮融资，加速领跑物理AI基础模型",
    summary: "OmAI 联汇正以端侧原生多模态基础模型，推动人工智能在真实物理世界的规模化落地",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514400.html",
    date: "2026-12-02",
    category: "product",
  },
  {
    id: "news-003",
    title: "倒计时7天！一年一度的AI年度大戏，不要错过！",
    summary: "12月9日，锁定MEET2027智能未来大会",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514391.html",
    date: "2026-12-02",
    category: "product",
  },
  {
    id: "news-004",
    title: "黄仁勋缺席GTC，英伟达照样放开源大招：旗舰开源模型更新，主攻Coding和Agent",
    summary: "明年要把72颗Rubin送进太空",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/514331.html",
    date: "2026-12-02",
    category: "update",
  },
  {
    id: "news-005",
    title: "一日一技｜在 Windows 11 上手动启用新版搜索和运行对话框",
    summary: "告新版运行对话框和新版搜索即将推送，但如果你不打算等……<a href=&#34;https://sspai.com/post/119918&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119918",
    date: "2026-12-02",
    category: "tutorial",
  },
  {
    id: "news-006",
    title: "入门到精通：从今天开始成为感冒专家",
    summary: "感冒，这个看似微不足道的小病，似乎却成了人类和疾病斗争的缩影。<a href=&#34;https://sspai.com/post/84574&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/84574",
    date: "2026-12-02",
    category: "tutorial",
  },
  {
    id: "news-007",
    title: "久违的金属机身，重回 6 英寸的便携感受：Kindle 2026 体验",
    summary: "2026年，亚马逊对Kindle产品线进行了新一轮更新，包括Kindle、KindlePaperwhite和KindleColorsoft。其中最吸引我的，是Kindle基础产品线新增的32GB铝金属 ...<a href=&#34;https://sspai.com/post/119867&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119867",
    date: "2026-12-02",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "派早报：影石发布 Ace Pro 3、Google 调整 Antigravity 用户条款等",
    summary: "123 云盘调整免费下载流量，Meta 推出 Muse Charm 等。<a href=&#34;https://sspai.com/post/119902&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/119902",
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
