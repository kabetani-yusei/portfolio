export type Account = {
  name: string;
  url: string;
  handle?: string;
};

export type Achievement = {
  title: string;
  tags?: string[];
};

export type TimelineEntry = {
  period: string;
  detail: string;
};

export const profile = {
  name: "壁谷 悠成",
  nameKana: "かべたに ゆうせい",
  familyNameKanji: "壁谷",
  givenNameKanji: "悠成",
  familyNameKana: "かべたに",
  givenNameKana: "ゆうせい",
  englishName: "KABETANI Yusei",
  role: "名古屋大学大学院 情報学研究科 数理情報学専攻 博士前期課程1年",
  research: "組合せ最適化",
  intro:
    "組合せ最適化を研究しています。競技プログラミング、機械学習コンペ、ハッカソンに参加しています。",
  affiliations: [
    "アプリ開発団体 jack",
    "競技プログラミングサークル NUCODER",
  ],
  accounts: [
    { name: "GitHub", url: "https://github.com/kabetani-yusei", handle: "kabetani-yusei" },
  ] satisfies Account[],
  email: "yuusei0565@gmail.com",
  skills: ["Python", "FastAPI", "TypeScript", "React", "C++", "Ruby"],
  certifications: [
    { name: "応用情報技術者試験 合格", date: "2023年12月" },
    { name: "基本情報技術者試験 合格", date: "2021年4月" },
    { name: "JDLA Deep Learning for ENGINEER 2026 #1（E資格）合格", date: "2026年2月" },
    { name: "JDLA Deep Learning for GENERAL 2024 #2（G検定）合格", date: "2024年3月" },
    { name: "TOEIC Listening & Reading 公開テスト 805点", date: "2023年4月" },
    { name: "実用数学技能検定 準1級 合格", date: "2022年7月" },
    { name: "普通自動車第一種運転免許（AT限定）", date: "2023年12月" },
  ],
};

export const achievements: Achievement[] = [
  { title: "AtCoder Algorithm 水色 / Heuristic 橙色", tags: ["Programming"] },
  { title: "Kaggle Expert", tags: ["Data Science"] },
  { title: "令和6年度 名古屋大学情報学部学業成績優秀者", tags: ["Academic"] },
  {
    title: "公益社団法人日本オペレーションズ・リサーチ学会主催 第1回ORコンペティション優秀賞",
    tags: ["Academic"],
  },
  {
    title: "JPHACKS 2026 Hack Day 三菱重工業株式会社 航空機・飛昇体事業部賞",
    tags: ["Hackathon"],
  },
  {
    title:
      "JPHACKS 2025 Award Day進出、審査委員特別賞、株式会社パソナ賞、株式会社サイバーエージェント賞、株式会社ハウテレビジョン賞",
    tags: ["Hackathon"],
  },
  {
    title: "JPHACKS 2024 Award Day進出、三菱重工業株式会社賞、株式会社NTTドコモ賞",
    tags: ["Hackathon"],
  },
  {
    title: "技育博2025 Vol.5 株式会社CARTA HOLDINGS賞、ウイングアーク１ｓｔ株式会社賞",
    tags: ["Hackathon"],
  },
  {
    title:
      "ALGO ARTIS プログラミングコンテスト2026 長月（AtCoder Heuristic Contest 072）全体3位 / 2,597人",
    tags: ["Programming"],
  },
  {
    title:
      "RECRUIT 日本橋ハーフマラソン 2026夏（AtCoder Heuristic Contest 069）学生24位 / 全体77位 / 2,739人",
    tags: ["Programming"],
  },
  {
    title:
      "RECRUIT 日本橋ハーフマラソン 2025秋（AtCoder Heuristic Contest 055）学生26位 / 全体82位 / 1,406人",
    tags: ["Programming"],
  },
  {
    title: "Kaggle Kaggriculture 74位 / 10,148チーム（Top 0.7%・銀メダル）",
    tags: ["Data Science"],
  },
  {
    title:
      "Kaggle The Pokémon Company - PTCG AI Battle Challenge Simulation 155位 / 6,807チーム（Top 2.3%・銀メダル）",
    tags: ["Data Science"],
  },
  {
    title:
      "Kaggle Biohub - Cell Tracking During Development 134位 / 3,947チーム（Top 3.4%・銀メダル）",
    tags: ["Data Science"],
  },
  {
    title:
      "atmaCup #20 in collaboration with Udemy 初心者枠2位 / 全体10位 / 423チーム",
    tags: ["Data Science"],
  },
  {
    title:
      "#21 atmaCup in collaboration with Elith 学生8位 / 全体41位 / 386チーム",
    tags: ["Data Science"],
  },
  {
    title:
      "atmaCup #16 in collaboration with RECRUIT 学生10位 / 全体43位 / 666チーム",
    tags: ["Data Science"],
  },
  {
    title:
      "リヴァンプ×Nishika LLMコンペティション 大手グローバル小売メーカーの商品PR文生成 5位 / 100チーム",
    tags: ["Data Science"],
  },
  { title: "自動運転AIチャレンジ2026 学生5位", tags: ["Programming"] },
];

export const experiences: Achievement[] = [
  { title: "東京大学グローバル消費インテリジェンス寄付講座（GCI）2023 Winter 修了", tags: ["Data Science"] },
  { title: "東京大学松尾・岩澤研究室 Deep Learning 基礎講座 2025 Spring 修了", tags: ["Data Science"] },
  { title: "株式会社松尾研究所 AIクオンツトレード講座 2026 Summer 修了", tags: ["Data Science"] },
  { title: "将棋ウォーズ 三段", tags: ["Shogi"] },
  { title: "第28回全国高等専門学校将棋大会 団体戦 3位", tags: ["Shogi"] },
  { title: "令和5年度 中部・近畿地区高専将棋大会 A級4位", tags: ["Shogi"] },
  { title: "第49回全国高等専門学校ハンドボール選手権大会 優勝", tags: ["Handball"] },
  { title: "第50回全国高等専門学校ハンドボール選手権大会 準優勝", tags: ["Handball"] },
  { title: "KOSENセキュリティコンテスト2022 12位", tags: ["Security"] },
  { title: "KOSENセキュリティコンテスト2023 9位", tags: ["Security"] },
  {
    title: "第10回デンソーコードコンテスト 学生3位 / 全体4位",
    tags: ["Programming"],
  },
  {
    title: "第5回デンソークラウドコンテスト 全体3位（チーム）",
    tags: ["Programming"],
  },
  { title: "jackHack2024 優勝", tags: ["Hackathon"] },
  { title: "jackHack2025 優勝", tags: ["Hackathon"] },
  {
    title:
      "jACK (jack AI competition for Koikoi) 一発部門最優秀賞、総当たり部門優秀賞、スポンサー特別賞",
    tags: ["Data Science"],
  },
  {
    title: "コヨーテAI大会 総合優勝、複数回対戦部門優勝、jack賞、C0de賞",
    tags: ["Data Science"],
  },
  {
    title: "Track主催 AIコンペ2025「人間とAI、どちらが書いたコードか判別せよ！」学生5位",
    tags: ["Data Science"],
  },
  { title: "技育CAMP2025 ハッカソン Vol.7 努力賞", tags: ["Hackathon"] },
  { title: "ICFP Programming Contest 2026 11位", tags: ["Programming"] },
  { title: "Fixstars 高速化コンテスト 2026 18位", tags: ["Programming"] },
  { title: "DISCO Equipment Coding Contest 2025（DECC 2025）本戦22位", tags: ["Programming"] },
  { title: "2023年度プログラミングコンテスト「ALGORI」 戦略賞ノミネート", tags: ["Programming"] },
];

export type TimelineCategory = "education" | "work";

export type TimelineItem = TimelineEntry & {
  category: TimelineCategory;
};

export const timeline: TimelineItem[] = [
  { period: "2026年4月", detail: "名古屋大学大学院 情報学研究科 数理情報学専攻 入学", category: "education" },
  { period: "2026年3月", detail: "名古屋大学 情報学部 自然情報学科 卒業", category: "education" },
  { period: "2024年4月", detail: "名古屋大学 情報学部 自然情報学科 編入学", category: "education" },
  { period: "2024年3月", detail: "豊田工業高等専門学校 情報工学科 卒業", category: "education" },
  { period: "2024年2月〜", detail: "株式会社マップフォー Sensing & Perception アルバイト", category: "work" },
  { period: "2019年4月", detail: "豊田工業高等専門学校 情報工学科 入学", category: "education" },
];
