/* ============================================================
   钟笑咪 · 作品影院 — 全部片目数据(唯一真相源)
   index.html 与 project.html 共用。
   status: live=正在热映(在线体验) repo=源码典藏 doc=剧本档案
   roleType: director=主导(导演) producer=监制 writer=编剧 co=联合出品
   ============================================================ */

const SITE = {
  name: "钟笑咪",
  en: "ASHLEY ZHONG",
  studio: "ZHONG XIAOMI PICTURES",
  tagline: "AI 应用开发者 · 校园创业者 · 黑客松组织者",
  season: "2025–2026 赛季",
  email: "zhongxiaomi06@gmail.com",
  github: "https://github.com/zhongxiaomi06-sudo",
  pages: "https://zhongxiaomi06-sudo.github.io",
  school: "宁波大学 · 阳明学院(2025–2029)",
  city: "浙江 · 宁波",
};

const PROJECTS = [
  {
    id: "brainx",
    art: "file",
    title: "Brain X",
    cn: "猎头职位决策工作台",
    year: "2026",
    role: "独立全栈开发",
    roleType: "director",
    status: "repo",
    glyph: "猎",
    palette: { bg: "#0d1b2e", fg: "#34d399", accent: "#8bf5c9" },
    genre: "决策系统 / 工作流",
    tagline: "把猎头群里流走的职位,变成可回放、可审计的决策闭环。",
    stack: ["Node.js 零依赖", "SQLite (WAL)", "飞书 OAuth", "MCP 工具层", "事件溯源"],
    links: [
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/brainx", primary: true },
    ],
    brief: [
      "面向猎头顾问的一体化工作台:职位事实从群消息中提炼为草稿,经本人确认后入库;推荐引擎为每位顾问生成「今日 Top3」;顾问在台上完成 查看 → 关注 → 承接 → 进展 → 终局(入职/关闭) 的全流程。",
      "系统里每一次状态变更都带幂等键并留下事件:冻结的推荐快照、当轮 run、承接记录与结果观察可以随时做「决策回放」——为什么推了这单、谁接了、卡在哪一步,全部可追溯。",
    ],
    role_detail: [
      "数据模型设计:job_facts / recommendations / events / outcomes 四层结构,推荐行冻结保存,回放不依赖当下状态",
      "承接状态机:接单必须带目标、第一行动与截止时间;释放必须带原因——从机制上杜绝「接了不跟」",
      "幂等写入:所有结果观察与进展记录凭 idempotency_key 去重,重试安全",
      "飞书 OAuth 登录,数据按顾问隔离;MCP 工具层让 AI 代理可以代人操作工作台,但草稿确认权始终在人",
      "零依赖 Web 前端:工作台首屏(同步状态 / 承接摘要 / 今日 Top3)与 API 同源渲染",
    ],
    philosophy: [
      "猎头行业的痛点不是缺职位,而是「信息在群里流走、决策没有痕迹」。所以 Brain X 的第一原则是可审计:AI 可以提炼、可以推荐,但确认与承接必须留痕到人。",
      "第二原则是零依赖。部署目标是小团队内部的一台机器,npm install 的失败率就是最大的运维成本——原生 http + 单文件 SQLite,拷过去就能跑,备份就是复制一个文件。",
    ],
    decisions: [
      "为什么不用 Postgres:单顾问级并发 SQLite(WAL)绰绰有余,省掉一个进程就是省掉一类故障",
      "为什么推荐要「冻结」:回放时必须看到当轮推荐的原文,而不是被后续数据污染的对照组",
      "为什么行动必须带截止时间:没有 due_at 的「待办」只是愿望",
    ],
  },

  {
    id: "xianshu",
    art: "giant",
    title: "《献书》",
    cn: "AI 驱动互动叙事游戏",
    year: "2025",
    role: "项目负责人 · 全栈开发",
    roleType: "director",
    status: "live",
    glyph: "献",
    palette: { bg: "#2b0e12", fg: "#e04f3f", accent: "#d4a24e" },
    genre: "互动叙事 / 历史",
    tagline: "东晋历史题材:40+ 个 AI 电影级片段,6 维数值,11 种结局。",
    stack: ["JavaScript 模块化", "HTML5 Video", "AI 视频生成", "Prompt 链设计", "TTS 管线"],
    links: [
      { label: "在线体验(TTS 版)", url: "https://zhongxiaomi06-sudo.github.io/xianshu-game-tts/", primary: true },
      { label: "源码 · TTS", url: "https://github.com/zhongxiaomi06-sudo/xianshu-game-tts" },
      { label: "源码 · 原版", url: "https://github.com/zhongxiaomi06-sudo/xianshu-game" },
    ],
    brief: [
      "一款东晋历史题材的互动短视频叙事游戏。玩家的每个选择写入 6 维数值系统(声望、谋略、忠诚等),30+ 个交互选项收束到 11 种结局分支;全部 40+ 个视频片段由 AI 工具生成,角色定妆与分镜提示词经 Claude / GPT 系统化产出。",
      "后续迭代的 TTS 版为角色加入语音配音,把「看剧情」升级为「听剧情」。",
    ],
    role_detail: [
      "立项与剧本架构:数值追踪系统设计、结局树与分支收束规则",
      "AI 视频生产线:提示词模板库、角色定妆一致性方案、40+ 片段的生成与管理",
      "全栈实现:视频系统 / 游戏逻辑 / UI 三模块完全分离,剧情数据独立成 JSON 可热迭代",
      "桌面与移动端双端适配;TTS 版追加配音管线",
      "作为负责人把控节奏与交付,协调内容与工程两条线",
    ],
    philosophy: [
      "互动叙事的难点是「选择要有重量」:每个选项都必须改变可观测的数值与结局走向,拒绝假分支。玩家感到被尊重,才会二刷三刷去解锁别的结局。",
      "视频不是贴图素材,而是叙事本体。所以架构上播放系统、状态机、UI 彻底解耦——改剧情不动引擎,换片段不动逻辑,这是内容型项目能持续迭代的前提。",
    ],
    decisions: [
      "为什么用 AI 生成视频而不是素材剪辑:东晋题材的表演素材几乎不存在,AI 生成是唯一可控成本的路径,定妆提示词模板保证跨片段角色一致",
      "为什么结局做成 11 种但选项只有 30+:分支数可控才能逐个打磨,结局多样性靠数值组合而非纯树状爆炸",
    ],
  },

  {
    id: "a-igent",
    art: "space",
    title: "a-igent",
    cn: "AI 交互式教程系统",
    year: "2025",
    role: "独立全栈开发",
    roleType: "director",
    status: "doc",
    glyph: "导",
    palette: { bg: "#0b1e33", fg: "#38bdf8", accent: "#9adcff" },
    genre: "移动端 / 计算机视觉",
    tagline: "把「看视频学操作」重构为「当前这一步该点哪里」。",
    stack: ["Flutter / Dart", "FastAPI", "OpenAI Vision", "EasyOCR", "yt-dlp", "Android 无障碍"],
    links: [],
    brief: [
      "面向移动端操作教学的 AI 交互式教程 App。用户粘贴一条教学视频链接,系统自动完成视频下载、关键帧抽取、AI 步骤解析,并在 Android 真机上通过悬浮层与无障碍能力逐步高亮引导——不用暂停、不用切换、不用对照。",
    ],
    role_detail: [
      "视频理解管线:yt-dlp 下载 → 关键帧抽取 → Vision 模型 + EasyOCR 双路解析出分步操作",
      "Flutter 客户端与 FastAPI 后端的全链路独立开发",
      "Android 悬浮窗 + AccessibilityService:在真实屏幕上叠加「这一步点哪里」的高亮引导",
    ],
    philosophy: [
      "教程的终点不是「看懂」,是「做对」。看视频学操作最大的摩擦是反复暂停—切屏—对照,步骤解析得再详细,摩擦还在。",
      "所以把引导直接叠在真实屏幕上,让认知负担趋近于零。选「真机悬浮层 + 无障碍」是刻意的:只有系统级 overlay 才能跨 App 引导,网页截图式的教程做不到这一点。",
    ],
    decisions: [
      "为什么 Vision 与 OCR 双路:纯视觉模型对中文 UI 文字的识别不稳,OCR 结果用来校验与纠错,显著降低步骤错位率",
    ],
  },

  {
    id: "hackathon",
    art: "giant",
    title: "宁波 AI 黑客松",
    cn: "企业定制化赛事 · 发起人",
    year: "2025–26",
    role: "发起人 & 执行方负责人",
    roleType: "director",
    status: "doc",
    glyph: "赛",
    palette: { bg: "#241305", fg: "#fb923c", accent: "#ffd9a8" },
    genre: "赛事策划 / 组织",
    tagline: "企业命题 → 高校竞赛 → 人才转化,10 万元级合作计划书。",
    stack: ["赛事框架设计", "三方合作模型", "预算与招商", "高校渠道", "政府对接"],
    links: [],
    brief: [
      "对标抖音 AI 创变者计划,面向宁波本地高校与数字化转型企业,策划并推动「企业定制化 AI 黑客松」落地:企业出真实需求命题,高校全渠道招募,现场竞赛,赛后人才转化闭环。已出具 10 万元起步的合作计划书,面向宁波制造业企业推广。",
    ],
    role_detail: [
      "设计「企业 — 高校 — 执行团队」三方合作模型与利益分配结构",
      "完整赛事框架:命题征集 → 招募 → 现场赛制 → 评审 → 转化对接",
      "预算设计与合作计划书撰写,独立面向企业路演推广",
      "规划覆盖宁波 6 所本科高校,单场 30–40 支团队的规模模型",
    ],
    philosophy: [
      "黑客松的终点不是颁奖,是「人才与需求的匹配成交」。所以每个环节都为转化服务:命题必须是企业的真实数字化需求,评审席必须有企业方,赛后必须有对接机制——赛事只是形式,撮合才是产品。",
    ],
    decisions: [
      "为什么从制造业切入:宁波制造业数字化转型需求密集且预算真实,比泛互联网命题更容易成交",
    ],
  },

  {
    id: "my-memory",
    art: "vert",
    title: "记忆中枢",
    cn: "跨平台 AI 记忆基础设施",
    year: "2025–26",
    role: "架构设计 & 云端部署",
    roleType: "producer",
    status: "repo",
    glyph: "忆",
    palette: { bg: "#17102b", fg: "#a78bfa", accent: "#d4c6ff" },
    genre: "云服务 / 基础设施",
    tagline: "让 Trae、VS Code、Cline、JetBrains 里的 AI 共享同一个记忆库。",
    stack: ["阿里云 ECS", "Node.js", "Docker", "systemd", "SQLite", "git-crypt"],
    links: [
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/my-memory", primary: true },
    ],
    brief: [
      "在阿里云 ECS 上部署的多 Agent 记忆中枢:Node.js Memory API 提供公开读取与写入接口,让不同平台的 AI Agent(Trae / VS Code / Cline CLI / JetBrains)共享统一记忆库;systemd 守护进程、安全组配置与自动化部署脚本一应俱全。",
      "2026 年演进为 Git 版本化的记忆仓库:纯文本 + Markdown 存储,Git 做同步与版本管理,敏感配置用 git-crypt 加密——记忆像代码一样可 diff、可回滚、可审计。",
    ],
    role_detail: [
      "Memory API 的接口与数据模型设计(读公开、写受控)",
      "ECS 部署:Docker 化、systemd 守护、安全组与密钥管理",
      "二代架构迁移:从自建 API 到 Git 单一真相源,多终端启动时 pull、结束时 push 的同步纪律",
    ],
    philosophy: [
      "AI 的价值随上下文增长,而上下文不该锁死在任何一个工具里。记忆是基础设施,就该用基础设施的标准来做:简单、可迁移、不绑定厂商。",
      "刻意不用重型数据库:纯文本 + Git 是最长寿的存储格式,十年后的工具一样读得懂。",
    ],
    decisions: [
      "为什么从自建 API 迁到 Git:API 要维护可用性,Git 仓库天然离线可用、自带版本史,运维成本趋近于零",
    ],
  },

  {
    id: "submet",
    art: "space",
    title: "Subnet:暗流",
    cn: "Bittensor 策略博弈游戏",
    year: "2025",
    role: "游戏设计 & 规则架构",
    roleType: "writer",
    status: "repo",
    glyph: "流",
    palette: { bg: "#06201f", fg: "#2dd4bf", accent: "#a7f3ea" },
    genre: "博弈设计 / Web3",
    tagline: "6 人非完全信息博弈:AI 智囊团、黑箱随机数、公共质押池。",
    stack: ["博弈论", "Bittensor", "TypeScript", "Express", "Socket.IO"],
    links: [
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/submet", primary: true },
    ],
    brief: [
      "基于 Bittensor 去中心化 AI 网络的策略博弈游戏。把「矿工—验证者—质押」的链上逻辑转译为 6 人角色扮演的非完全信息博弈,包含 AI 智囊团(数据分析型角色)、黑箱随机数生成、智能合约逻辑模拟与公共质押池等机制。",
    ],
    role_detail: [
      "博弈规则架构:角色能力、信息分配与胜负条件设计",
      "数值平衡:质押池收益曲线与背叛成本调参",
      "Web 端原型:Express + Socket.IO 实时房间,支持多人即时同步",
    ],
    philosophy: [
      "好的博弈设计是「信息的不对称分配」,而不是规则复杂。每个角色掌握的信息碎片不同,合谋与猜疑自然涌现。",
      "AI 智囊团是刻意的设计:把「数据分析」本身做成一个可扮演的职业——AI 能力是游戏机制的一部分,而不是贴上去的噱头。",
    ],
    decisions: [
      "为什么引入黑箱随机数:可验证的运气成分能打破纯策略的最优解僵局,让每局都有不可复制的走向",
    ],
  },

  {
    id: "xianjian",
    art: "vert",
    title: "弦间",
    cn: "AI 吉他陪练",
    year: "2026",
    role: "产品设计 & 开发",
    roleType: "director",
    status: "live",
    glyph: "弦",
    palette: { bg: "#241708", fg: "#e8b25f", accent: "#ffe3b0" },
    genre: "音频 AI / 教育",
    tagline: "听得见你弹琴的 AI 陪练:反馈从每周一次缩到秒级。",
    stack: ["音频分析", "AI 反馈生成", "移动端 Web", "静态构建"],
    links: [
      { label: "复赛体验站", url: "https://zhongxiaomi06-sudo.github.io/xianjian-demo/", primary: true },
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/xianjian-demo" },
    ],
    brief: [
      "面向吉他学习者的 AI 陪练:听音频输入、指出问题、给出针对性练习建议。本仓库为赛事复赛体验站的静态构建版本。",
    ],
    role_detail: [
      "产品形态与练习回路设计:弹 → 听 → 评 → 改的秒级闭环",
      "复赛体验站的静态构建与交付",
    ],
    philosophy: [
      "学乐器最大的问题是反馈回路太长——上课一周一次,错了一周才知道。AI 陪练把反馈缩到秒级:弹错立刻知道,练习密度决定进步速度。",
    ],
    decisions: [],
  },

  {
    id: "miaomiao",
    art: "strip",
    title: "妙喵教学",
    cn: "视频博主的宠物 Agent",
    year: "2026",
    role: "全栈开发",
    roleType: "director",
    status: "live",
    glyph: "喵",
    palette: { bg: "#2b1220", fg: "#f9a8d4", accent: "#ffd7ea" },
    genre: "Agent / 创作者工具",
    tagline: "把博主的全部视频变成可对话的知识库,粉丝 1v1 答疑。",
    stack: ["Python", "视频 RAG", "Agent", "Web 前端"],
    links: [
      { label: "在线体验", url: "https://zhongxiaomi06-sudo.github.io/miaomiao-tutor/", primary: true },
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/miaomiao-tutor" },
    ],
    brief: [
      "面向视频博主的宠物 Agent:粉丝可以就博主的视频内容提问(视频 RAG)、按步骤学习、追踪播放进度——创作者的私域互动入口。",
    ],
    role_detail: [
      "视频内容的切分、索引与检索增强管线",
      "分步学习与播放进度追踪的产品与全栈实现",
    ],
    philosophy: [
      "博主的内容是存量资产,互动才是增量服务。让 Agent「吃」完全部视频,每个粉丝都能得到 1v1 答疑——私域互动从此可以规模化,博主只管创作。",
    ],
    decisions: [],
  },

  {
    id: "talentmatch",
    art: "file",
    title: "TalentMatch",
    cn: "猎头智能匹配系统",
    year: "2026",
    role: "全栈开发",
    roleType: "director",
    status: "live",
    glyph: "配",
    palette: { bg: "#0c221a", fg: "#4ade80", accent: "#bbf7cf" },
    genre: "招聘系统 / ML",
    tagline: "规则引擎讲清硬门槛,XGBoost 补上软特征——每次推荐都可解释。",
    stack: ["FastAPI", "React", "XGBoost", "规则引擎", "飞书 Bot"],
    links: [
      { label: "在线体验", url: "https://zhongxiaomi06-sudo.github.io/talentmatch/", primary: true },
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/talentmatch" },
    ],
    brief: [
      "FastAPI + React 的猎头简历解析与 JD-候选人匹配系统:规则引擎与 XGBoost 混合评分,集成飞书 Bot 通知。",
    ],
    role_detail: [
      "简历解析与特征抽取管线",
      "混合评分模型:规则引擎(硬门槛)× XGBoost(软特征)的分层设计",
      "飞书 Bot 集成:匹配结果直推顾问",
    ],
    philosophy: [
      "匹配系统既要可解释,又要有泛化。纯规则漏人,纯模型说不清——分层混合让每一次推荐都能给顾问讲清楚「为什么是这个人」,猎头敢用,系统才有价值。",
    ],
    decisions: [],
  },

  {
    id: "smart-clone-0g",
    art: "space",
    title: "智慧分身",
    cn: "Memory OS × 0G 可验证推理",
    year: "2026",
    role: "架构 & 开发",
    roleType: "director",
    status: "live",
    glyph: "身",
    palette: { bg: "#081226", fg: "#22d3ee", accent: "#b3f1fb" },
    genre: "隐私计算 / Hackathon",
    tagline: "敢把记忆交给它的数字分身:隐私是架构,不是功能。",
    stack: ["Python", "0G Compute Network", "可验证推理", "Memory OS"],
    links: [
      { label: "在线体验", url: "https://zhongxiaomi06-sudo.github.io/smart-clone-0g/", primary: true },
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/smart-clone-0g" },
    ],
    brief: [
      "隐私优先的个人记忆与对话系统,集成 0G Compute Network 可验证推理——0G Hackathon 赛道 2 参赛作品。",
    ],
    role_detail: [
      "Memory OS 架构:个人记忆本地优先存储",
      "0G Compute Network 集成:云端推理附带可验证证明",
    ],
    philosophy: [
      "「数字分身」的前提是你敢把记忆交给它。所以隐私不是功能清单里的一项,而是架构本身:记忆本地优先,云端只跑可验证推理——信任靠密码学,不靠承诺。",
    ],
    decisions: [],
  },

  {
    id: "maoe",
    art: "file",
    title: "MAOE",
    cn: "Skill 工作流编译与调度引擎",
    year: "2026",
    role: "引擎设计 & 实现",
    roleType: "director",
    status: "repo",
    glyph: "擎",
    palette: { bg: "#1c1c14", fg: "#d9f99d", accent: "#f0ffd0" },
    genre: "Multi-Agent / 编译",
    tagline: "把 Agent 编排从提示词接龙,变成可编译、可调度的程序。",
    stack: ["Python", "工作流编译", "Pareto 调度", "Multi-Agent"],
    links: [
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/maoe", primary: true },
    ],
    brief: [
      "Skill 原生的工作流编译与 Pareto 调度引擎:输入目标,编译为技能编排图,在成本 / 质量 / 时延的多目标空间里做 Pareto 调度执行。海聚英才 OPC 极客组参赛作品。",
    ],
    role_detail: [
      "技能(Skill)抽象:声明为带代价与质量模型的可调度单元",
      "编译器:目标 → 技能编排图",
      "调度器:多目标 Pareto 前沿选点执行",
    ],
    philosophy: [
      "Agent 编排不该是「提示词接龙」。把技能声明成带代价和质量模型的单元,调度器就能像编译器优化一样在 Pareto 前沿上选点,而不是盲目串联。",
    ],
    decisions: [],
  },

  {
    id: "nietzsche",
    art: "giant",
    title: "尼采数字分身",
    cn: "命运推演 · 电影卡片流",
    year: "2026",
    role: "设计 & 开发",
    roleType: "director",
    status: "repo",
    glyph: "哲",
    palette: { bg: "#1a0505", fg: "#f43f5e", accent: "#d4a24e" },
    genre: "生成式交互 / 叙事",
    tagline: "用强人格 + 叙事框架,把 AI 从「客服」变回「角色」。",
    stack: ["TypeScript", "DeepSeek API", "代理架构", "电影卡片流 UI"],
    links: [
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/nietzsche-ai-cinema", primary: true },
    ],
    brief: [
      "尼采视角的命运推演交互:电影卡片式叙事流驱动体验,主交付 cinema.html 经 /api/twin 代理调用 DeepSeek 真 AI 数字分身,密钥不落前端。",
    ],
    role_detail: [
      "人格与叙事框架设计:尼采式语言风格的提示词约束",
      "代理架构:前端零密钥,代理层作为唯一出口",
      "电影卡片流 UI:生成内容与镜头节奏的一体化设计",
    ],
    philosophy: [
      "哲学生成内容的通病是「正确的废话」。用强人格(尼采)+ 命运推演的叙事框架约束生成空间,AI 才有角色感。安全上密钥绝不进前端,这是底线而非选项。",
    ],
    decisions: [],
  },

  {
    id: "vibe-ppt",
    art: "strip",
    title: "VibePPT",
    cn: "AI PPT 生成工具",
    year: "2025",
    role: "独立开发",
    roleType: "director",
    status: "live",
    glyph: "演",
    palette: { bg: "#241f05", fg: "#facc15", accent: "#ffefa8" },
    genre: "AIGC / 效率工具",
    tagline: "一句话生成 PPT:消灭空白页,不替代审美。",
    stack: ["JavaScript", "AI 文本生成", "模板系统"],
    links: [
      { label: "在线体验", url: "https://zhongxiaomi06-sudo.github.io/vibe_ppt_zxm12138/", primary: true },
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/vibe_ppt_zxm12138" },
    ],
    brief: [
      "AI 驱动的 PPT 自动生成工具:输入主题,自动产出大纲、配图与可编辑幻灯片,通过提示词与模板系统快速创建演示文稿。",
    ],
    role_detail: [
      "提示词与模板系统设计:主题 → 大纲 → 分页 → 配图的生成链",
      "前端编辑器与导出",
    ],
    philosophy: [
      "做 PPT 的痛苦在「从 0 到 1 的空白页」。先让 AI 给出 60 分的结构,人来做 90 分的表达——工具的价值是消灭空白页,不是替代审美。",
    ],
    decisions: [],
  },

  {
    id: "eazo",
    art: "strip",
    title: "Eazo 矩阵",
    cn: "互动小程序系列交付",
    year: "2026",
    role: "交互设计 & 前端",
    roleType: "producer",
    status: "repo",
    glyph: "境",
    palette: { bg: "#1c0f2b", fg: "#c084fc", accent: "#eedcff" },
    genre: "互动体验 / 系列",
    tagline: "13+ 个 mobile-first 互动体验:一个念头,一次心动。",
    stack: ["TypeScript", "Mobile-first", "响应式审计", "正版影像素材"],
    links: [
      { label: "Wind Room", url: "https://github.com/zhongxiaomi06-sudo/wind-room", primary: true },
      { label: "Framebound 胶片记忆", url: "https://github.com/zhongxiaomi06-sudo/framebound" },
      { label: "Keepsake Ticket 纪念票根", url: "https://github.com/zhongxiaomi06-sudo/keepsake-ticket" },
      { label: "Live Birth Globe 出生地球", url: "https://github.com/zhongxiaomi06-sudo/live-birth-globe" },
      { label: "Photo Alive 照片复活", url: "https://github.com/zhongxiaomi06-sudo/photo-alive-studio" },
      { label: "Weird Matter 物质沙盒", url: "https://github.com/zhongxiaomi06-sudo/weird-matter-lab" },
      { label: "Who Shared the Year 历史图谱", url: "https://github.com/zhongxiaomi06-sudo/who-shared-the-year" },
      { label: "Scroll to Space 滚动到太空", url: "https://github.com/zhongxiaomi06-sudo/eazo-scroll-to-space-v2" },
      { label: "Ideal Day Lab 理想一日", url: "https://github.com/zhongxiaomi06-sudo/ideal-day-lab-production" },
      { label: "Y2K Loop Lab", url: "https://github.com/zhongxiaomi06-sudo/y2k-loop-lab" },
      { label: "Paper Reader 论文阅读", url: "https://github.com/zhongxiaomi06-sudo/academic-paper-reader" },
      { label: "Elsewhere Now 别处此刻", url: "https://github.com/zhongxiaomi06-sudo/eazo-life-elsewhere-now" },
      { label: "Five Experiences 五重体验", url: "https://github.com/zhongxiaomi06-sudo/eazo-five-experiences" },
    ],
    brief: [
      "为 Eazo 平台系列交付的 13+ 个 mobile-first 互动体验:从「滚动到太空」的纵深旅程,到「照片复活」「纪念票根」的单张照片仪式感,再到「历史重叠图谱」的证据分级内容设计。",
      "每个作品都经过生产级审计:响应式设计核查、测试与正版影像素材授权。",
    ],
    role_detail: [
      "交互设计:单场景、单交互、强氛围的体验公式",
      "TypeScript 前端实现与移动端适配",
      "生产审计:响应式断点核查、自动化测试、素材授权管理",
    ],
    philosophy: [
      "小程序的正确形态是「一个念头,一次心动」:30 秒内完成一次完整体验,不堆砌功能。移动优先不是适配,是设计起点——先在拇指范围内成立,再谈桌面增强。",
    ],
    decisions: [
      "为什么坚持做素材授权审计:氛围感体验高度依赖影像质感,正版素材是底线,也是量产的护城河",
    ],
  },

  {
    id: "xiaoya",
    art: "space",
    title: "小雅",
    cn: "macOS 桌面宠物",
    year: "2026",
    role: "独立开发",
    roleType: "director",
    status: "repo",
    glyph: "雅",
    palette: { bg: "#2b1414", fg: "#fda4af", accent: "#ffdbe0" },
    genre: "桌面应用 / 陪伴",
    tagline: "不抢焦点、常驻边缘、随叫随到的低负担陪伴。",
    stack: ["Swift", "macOS", "Gonka Router", "DMG 分发"],
    links: [
      { label: "源码", url: "https://github.com/zhongxiaomi06-sudo/xiaoya-desktop-pet", primary: true },
    ],
    brief: [
      "macOS 桌面宠物应用:Swift 原生开发,支持 Gonka Router 模型对话与趣味交互,DMG 打包分发。",
    ],
    role_detail: [
      "Swift 原生应用:无边框悬浮窗、动画状态机",
      "模型对话接入与交互设计",
    ],
    philosophy: [
      "桌面宠物是「低负担陪伴」:它不该是一条通知,而该是一个存在——不抢焦点、常驻边缘、随叫随到。",
    ],
    decisions: [],
  },

  {
    id: "workshop",
    art: "vert",
    title: "AIGC Workshop",
    cn: "× Emerge甬现 高校社群",
    year: "2025",
    role: "联合策划 · 社群运营",
    roleType: "co",
    status: "doc",
    glyph: "坊",
    palette: { bg: "#0f1a24", fg: "#7dd3fc", accent: "#cdefff" },
    genre: "课程体系 / 社群",
    tagline: "「3 小时手搓 AIGC 创意短片」——能复制到每所高校的标准课。",
    stack: ["课程标准化", "政企社三方协作", "高校联络员网络", "活动执行"],
    links: [],
    brief: [
      "联合刺猬星球 AIGC 平台、Emerge甬现社群与政府部门,策划「3 小时手搓 AIGC 创意短片」线下 Workshop:教学 60min + 创作 90min + 点评 20min + 人才对接 20min 的标准流程,目标每月每校 1 场,覆盖宁波全部本科高校。",
      "同时参与运营 Emerge甬现高校 AI 创新社群:高校渠道宣发、学员招募、活动执行,搭建联动 6 所高校校团委、计算机协会与 KOL 的联络员网络。",
    ],
    role_detail: [
      "课程流程标准化:把一场活动拆成可复制的 4 段式 SOP",
      "三方协作模型:平台出课程、社群做执行、政府给补贴与背书",
      "政府对接(人社局 / 经信局 / 团委)与高校联络员网络搭建",
    ],
    philosophy: [
      "课程要能复制:标准化到「任何一所高校、任何一个执行人」都能落地,规模才是设计出来的,不是堆人堆出来的。",
    ],
    decisions: [],
  },
];

/* 仅入档案、不上墙的补充片目 */
const ARCHIVE = [
  { title: "Ashley Blog", note: "AI 驱动成长日志 · 个人博客", url: "https://200141.xin", status: "live" },
  { title: "环球足球赛 2026", note: "世界杯主题 HTML5 足球小游戏", url: "https://zhongxiaomi06-sudo.github.io/usmexcan-worldcup-2026/", status: "live" },
  { title: "Hydrogen AI Nexus", note: "氢能 × AI 主题站点", url: "https://zhongxiaomi06-sudo.github.io/hydrogen-ai-nexus/", status: "live" },
  { title: "job-h5", note: "移动端招聘 H5:岗位浏览 / 意向提交 / JD 发布", url: "https://github.com/zhongxiaomi06-sudo/job-h5", status: "repo" },
  { title: "AI Recruit Router", note: "招聘流程的多 Agent 路由实验", url: "https://github.com/zhongxiaomi06-sudo/ai-recruit-router", status: "repo" },
  { title: "豆芽 AI 写作工作流", note: "公众号 / 小红书 / 视频脚本的 AI 写作流水线", url: "https://github.com/zhongxiaomi06-sudo/douya-ai-writing-workflow", status: "repo" },
  { title: "AgentPay Vault", note: "Agent 支付金库实验", url: "https://github.com/zhongxiaomi06-sudo/agentpay-vault", status: "repo" },
  { title: "AI Word Guitar", note: "单词 × 吉他练习小实验", url: "https://github.com/zhongxiaomi06-sudo/ai-word-guitar", status: "repo" },
];

/* 组织经历(非片目,首页简述) */
const ORG = [
  { year: "2025–26", name: "宁波企业定制化 AI 黑客松", role: "发起人 & 执行方负责人", note: "企业命题 → 高校竞赛 → 人才转化闭环,10 万元级合作计划书。", link: "project.html?p=hackathon" },
  { year: "2025", name: "AIGC Workshop × Emerge甬现", role: "联合策划 · 社群运营", note: "标准化课程 × 6 高校联络员网络,政企社三方协作。", link: "project.html?p=workshop" },
  { year: "2025", name: "知行工作室 · 毕业典礼项目", role: "项目策划 & 执行", note: "方案设计、物料采购、现场统筹与多方协调。", link: "" },
  { year: "2023", name: "Marimekko × 小红书", role: "KOL 营销 & 广告执行", note: "内容创作、品牌文案与商业合作谈判。", link: "" },
];

const STATUS_LABEL = { live: "正在热映", repo: "源码典藏", doc: "剧本档案" };
const ROLE_LABEL = { director: "导演 · 主导", producer: "监制", writer: "编剧", co: "联合出品" };

/* 海报 DOM(首页墙与详情页共用)— 五种构图原型:
   giant 巨字式 / vert 竖排式 / space 留白式 / file 档案式 / strip 胶卷式 */
function posterHTML(p, extraClass = "") {
  const no = String(PROJECTS.indexOf(p) + 1).padStart(2, "0");
  const seal = p.roleType === "director"
    ? `<span class="seal">主导</span>`
    : `<span class="role-tag">${ROLE_LABEL[p.roleType] || ""}</span>`;
  const st = p.status === "live"
    ? `<span class="seal seal-hot">热映</span>`
    : `<span class="st-text">${STATUS_LABEL[p.status] || ""}</span>`;
  /* 真·演职员字幕块:出品→制片→领衔→技术阵容→类型→导演(永远最后) */
  const billing = `
    <div class="billing">
      ZHONG XIAOMI PICTURES <span class="b-dim">出品</span>&nbsp;&nbsp;钟笑咪 <span class="b-dim">作品</span>&nbsp;&nbsp;<span class="b-dim">领衔</span> ${p.role}&nbsp;&nbsp;<span class="b-dim">技术阵容</span> ${p.stack.slice(0, 4).join(" / ")}&nbsp;&nbsp;<span class="b-dim">类型</span> ${p.genre}&nbsp;&nbsp;<span class="b-dim">年份</span> ${p.year}&nbsp;&nbsp;<span class="b-dim">导演</span> 钟笑咪
    </div>`;

  let inner = "";
  if (p.art === "giant") {
    inner = `
      <div class="pg-glyph" aria-hidden="true">${p.glyph}</div>
      <div class="pg-top">${seal}${st}</div>
      <div class="pg-bottom">
        <div class="pg-title">${p.title}</div>
        <div class="pg-cn">${p.cn}</div>
      </div>`;
  } else if (p.art === "vert") {
    inner = `
      <div class="pv-top">${seal}${st}</div>
      <div class="pv-title">${p.title}</div>
      <div class="pv-cn">${p.cn}</div>
      <div class="pv-glyph" aria-hidden="true">${p.glyph}</div>`;
  } else if (p.art === "space") {
    inner = `
      <div class="ps-top">${seal}${st}</div>
      <div class="ps-arc" aria-hidden="true"></div>
      <div class="ps-glyph" aria-hidden="true">${p.glyph}</div>
      <div class="ps-bottom">
        <div class="ps-title">${p.title}</div>
        <div class="ps-cn">${p.cn}</div>
      </div>`;
  } else if (p.art === "file") {
    inner = `
      <div class="pf-head"><span>出 品 档 案</span><span>NO.${no}</span></div>
      <div class="pf-rule"></div>
      <div class="pf-row"><span>片名</span><b>${p.title}</b></div>
      <div class="pf-row"><span>类型</span><b>${p.genre}</b></div>
      <div class="pf-row"><span>年份</span><b>${p.year}</b></div>
      <div class="pf-glyph" aria-hidden="true">${p.glyph}</div>
      <div class="pf-stamp">${st}${seal}</div>
      <div class="pf-cn">${p.cn}</div>`;
  } else {
    /* strip 胶卷式 */
    inner = `
      <div class="pt-top">${seal}${st}</div>
      <div class="pt-frames">
        <div class="pt-frame"><span>${p.title}</span></div>
        <div class="pt-frame pt-main"><span>${p.glyph}</span></div>
        <div class="pt-frame"><span>${p.cn}</span></div>
      </div>`;
  }

  return `<div class="poster pa-${p.art} ${extraClass}" style="--pbg:${p.palette.bg};--pfg:${p.palette.fg};--pac:${p.palette.accent}">${inner}${billing}</div>`;
}
