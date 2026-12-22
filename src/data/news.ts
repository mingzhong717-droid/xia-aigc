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
// 最后更新时间: 2026-12-22 05:28:44 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "2027节点增长大会成功举办，AI如何重构增长，20余位嘉宾给出答案！",
    summary: "12月18日，由节点财经主办的2027节点增长大会在北京·国家广告产业园成功举行。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518701.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-002",
    title: "《中国具身智能商业化报告（2026）》发布，五大年度科技榜单揭晓",
    summary: "12月19日，“迈向2027：科技品牌之夜”活动在北京举行。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518693.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-003",
    title: "报告：万亿市场实际收入38亿，具身智能的泡沫挤到哪一步了？",
    summary: "12月19日，“迈向2027：科技品牌之夜”活动在北京举行。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518687.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-004",
    title: "Claude 5.6连发两弹！编程双超GPT-6.3 Astra，重夺基模王座",
    summary: "圣诞额度最高翻倍",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518477.html",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-005",
    title: "回顾 2026 这一年，我的远程工作、开源与商业化",
    summary: "我时常在想，AI 时代，到底是人决定了上限，还是 AI 决定了上限？<a href=&#34;https://sspai.com/post/121051&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121051",
    date: "2026-12-22",
    category: "tutorial",
  },
  {
    id: "news-006",
    title: "派早报：OpenAI 推出 Voyager 计划与 GPT-Ada 等",
    summary: "少数派的近期动态给Apple的2026打分，请你一起参与。立刻前往兼顾随身阅读与自主开发的4.7英寸墨水屏设备小纸Pico现货上架少数派。前往购买你可能错过的文章一起盘算盘算，2026到底哪家盘划算？ ...<a href=&#34;https://sspai.com/post/121210&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121210",
    date: "2026-12-22",
    category: "product",
  },
  {
    id: "news-007",
    title: "砸钱买算力不如把AI当员工养！中欧国际工商学院方跃破解企业AI转型难题｜MEET2027",
    summary: "“把AI当外挂换不来生产力”",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2026/12/518444.html",
    date: "2026-12-21",
    category: "product",
  },
  {
    id: "news-008",
    title: "派评 | 近期值得关注的 App",
    summary: ">下载少数派客户端、关注少数派公众号，解锁全新阅读体验📰>实用、好用的正版软件，少数派为你呈现🚀<a href=&#34;https://sspai.com/post/121178&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121178",
    date: "2026-12-21",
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
