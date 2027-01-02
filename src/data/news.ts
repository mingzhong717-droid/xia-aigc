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
// 最后更新时间: 2027-01-02 04:47:19 UTC
export const news: NewsItem[] = [
  {
    id: "news-001",
    title: "App+1 | 光韵：让 Mac 的多屏亮度更好调节",
    summary: "怎么让两块不同的屏幕在日常调节时，观感始终同步？<a href=&#34;https://sspai.com/post/121503&#34; target=&#34;_blank&#34;>查看全文</a>",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/121503",
    date: "2027-01-02",
    category: "tutorial",
  },
  {
    id: "news-002",
    title: "爱思科技发布Agnes 3.1系列大模型，全面提升3D建模、许愿式编程与长程编程能力",
    summary: "全模态大模型企业爱思科技（Agnes AI）正式发布 Agnes 3.1 系列大模型",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2027/01/520632.html",
    date: "2027-01-01",
    category: "product",
  },
  {
    id: "news-003",
    title: "把AI训疯的研究，顶会ICLR给全满分",
    summary: "岁月静好的数据也能训出“降临派”AI。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2027/01/520618.html",
    date: "2027-01-01",
    category: "product",
  },
  {
    id: "news-004",
    title: "一家一直盈利的AI Infra企业，竟然把自家推理引擎代码全开源了",
    summary: "16张卡单月抠出10万利润",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2027/01/520603.html",
    date: "2027-01-01",
    category: "product",
  },
  {
    id: "news-005",
    title: "越扒越有！停用Claude后隐私聊天外泄，哈佛教授揪出隐藏追踪器",
    summary: "刚道歉又翻车了……",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2027/01/520542.html",
    date: "2027-01-01",
    category: "product",
  },
  {
    id: "news-006",
    title: "OpenAI也在偷偷回传用户隐私数据……",
    summary: "敲句hi就偷传代码密码？ChatGPT桌面端隐私翻车。",
    source: "量子位",
    sourceUrl: "https://www.qbitai.com",
    url: "https://www.qbitai.com/2027/01/520518.html",
    date: "2027-01-01",
    category: "product",
  },
  {
    id: "news-007",
    title: "本周看什么 | 最近值得一看的 9 部作品",
    summary: "☕️TL;DR近期佳作推荐：[电影]罗摩衍那：传奇崛起、[电影]戴高乐之战：我写下你的名字、[电影]沙丘3、[英剧]少年阿莫的秘密日记、[英剧]万物生灵2026圣诞特别集、[动画]魂环、[纪录片]守护 ...<a href=&#34;https://sspai.com/post/122079&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/122079",
    date: "2027-01-01",
    category: "tutorial",
  },
  {
    id: "news-008",
    title: "新玩意 258｜少数派的编辑们最近买了啥？",
    summary: "编注：很多读者都会好奇少数派的编辑们到底平时都「买了啥」。我们希望通过「编辑部的新玩意」介绍编辑部成员们最近在用的新奇产品，让他们自己来谈谈这些新玩意的使用体验究竟如何。内容声明：《新玩意》栏目如含有 ...<a href=&#34;https://sspai.com/post/122084&#34",
    source: "少数派",
    sourceUrl: "https://sspai.com",
    url: "https://sspai.com/post/122084",
    date: "2026-12-31",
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
