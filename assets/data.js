const SITE = {
  name: "钟笑咪",
  en: "ASHLEY ZHONG",
  email: "zhongxiaomi06@gmail.com",
  github: "https://github.com/zhongxiaomi06-sudo",
  school: "宁波大学 · 阳明学院",
  graduation: "预计 2028 年毕业",
};

const PROJECTS = [
  {
    "id": "wind-room",
    "title": "Wind Room",
    "cn": "可以拨动的 3D 风铃",
    "year": "2026",
    "category": "play",
    "role": "eazo 互动应用开发",
    "status": "proto",
    "tone": "yellow",
    "mark": "风",
    "summary": "把风铃拉到一边，再松手。看它怎样摆动、慢慢停下，听这一串动作留下的声音。",
    "stack": [
      "Three.js",
      "Web Audio",
      "TypeScript",
      "WebGL"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/wind-room",
        "primary": true
      }
    ],
    "brief": [
      "一组风铃有四个槽位。用户可以改变位置、材质和观看角度，通过阻尼摆动和音阶反馈感受同一次拨动。"
    ],
    "role_detail": [
      "交互设计从手指落点开始，把屏幕拖拽转成空间位移。",
      "松手后的余振和乐句让用户既能看见动作，也能听见反馈。"
    ],
    "featured": true,
    "image": "assets/images/wind-room.webp",
    "imagePosition": "center 38%"
  },
  {
    "id": "xianshu",
    "title": "献书",
    "cn": "灯下抉择 · 九回历史叙事游戏",
    "year": "2025",
    "category": "play",
    "role": "项目负责人 · 全栈开发",
    "status": "doc",
    "tone": "yellow",
    "mark": "献",
    "summary": "朝廷催着交书，手里的残篇却还没核实。你是东晋的梅颐，要先交出残编，还是再争取一夜？",
    "stack": [
      "互动叙事",
      "HTML5 Video",
      "AI 视频",
      "TTS"
    ],
    "links": [],
    "brief": [
      "我想让玩家亲手做一次编书人的选择。从第一回「征书令」到第九回「献书」，搜求、校勘和撰述都要花去行动机会。手上的材料拿来查证，就少了一份能立刻写进书里的底稿。"
    ],
    "role_detail": [
      "我设计了 12 张抉择牌和分支结局。「假弟之名」能让压力降低两点，也会让你与弟弟梅陶的关系降低两点。",
      "用压力、信念、真实度、完整度、兄弟关系和学者忠诚度记录选择的后果，配合角色配音推进剧情。",
      "完成视频播放、游戏逻辑与界面开发，并适配桌面和移动端"
    ],
    "featured": true,
    "image": "assets/images/xianshu.svg"
  },
  {
    "id": "suzhou",
    "title": "墙、树、月、灯",
    "cn": "苏州 · 摄影手记",
    "year": "组照",
    "category": "life",
    "role": "个人摄影",
    "status": "note",
    "tone": "blue",
    "mark": "月",
    "summary": "同一片蓝天，先被屋脊切开，再留一点位置给月亮。最后把目光收回到一盏灯。",
    "stack": [
      "建筑",
      "自然光",
      "组照"
    ],
    "links": [],
    "brief": [
      "我喜欢城里的小景。把四个画面排在一起时，我先找形状之间的联系，再看光线怎样变化。"
    ],
    "role_detail": [
      "墙 · 从圆洞看进去，树和石凳都有了边框。",
      "天和树 · 屋脊在白墙和蓝天之间划出一条斜线。",
      "月 · 枝条退到边缘，给一弯月亮留下大片蓝色。",
      "灯 · 从室外的冷色，回到暗木头里的一点暖光。"
    ],
    "featured": true,
    "image": "assets/images/moon.svg"
  },
  {
    "id": "vibe-ppt",
    "image": "assets/images/vibe-ppt.png",
    "title": "秘语 Miyu",
    "cn": "本地排版与设计检查引擎 · 0.12.0rc1",
    "year": "2026.12",
    "category": "build",
    "role": "设计引擎开发",
    "status": "tool",
    "tone": "coral",
    "mark": "秘",
    "summary": "写一份 Markdown 讲稿，就能得到可编辑的 PowerPoint。想改其中一页，可以保留其余页面再导出。",
    "stack": [
      "Python",
      "PPTX",
      "Playwright"
    ],
    "links": [
      {
        "label": "看排版样例",
        "url": "https://200141.xin/vibe_ppt_zxm12138/",
        "primary": true
      },
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/vibe_ppt_zxm12138",
        "primary": false
      }
    ],
    "brief": [
      "最早的 VibePPT 用来试验演示文稿的编辑流程。现在的秘语可以在本机生成和修改 PPTX，也能测量海报与静态界面里的文字。网页提供实际导出的样例，本地引擎负责生成。"
    ],
    "role_detail": [
      "从 Markdown 读取内容，保存可继续编辑的 .miyu 项目。",
      "让浏览器测量文字，比较不同构图，记录遮挡与对比度问题。",
      "固定画幅检查不能覆盖弹窗、滚动和跨屏交互。"
    ],
    "featured": true,
    "playable": true
  },
  {
    "id": "xianjian",
    "title": "弦间",
    "cn": "AI 吉他陪练 · eazo 全球黑客松一等奖",
    "year": "2026.07–08",
    "category": "play",
    "role": "团队项目 · 产品、调优评测、前端与部署",
    "status": "prize",
    "tone": "coral",
    "mark": "弦",
    "summary": "把双手动作与琴谱放到同一条时间轴。拖动进度，看看左手在哪一刻换了按弦位置。",
    "stack": [
      "音频分析",
      "逐帧核对",
      "3D 交互"
    ],
    "links": [
      {
        "label": "试试三维跟练",
        "url": "https://200141.xin/xianjian-demo/",
        "primary": true
      },
      {
        "label": "GitHub 演示文件",
        "url": "https://github.com/zhongxiaomi06-sudo/xianjian-demo",
        "primary": false
      }
    ],
    "brief": [
      "跟练时，手型与谱面对得上，谱面也可能与原视频不一致。需要分两次核对。"
    ],
    "role_detail": [
      "我拆分练习流程、调试转谱、抽帧检查接触点，并处理变速和按弦高亮。",
      "我负责产品定义、前端交互与部署，和队友共同完成了获奖作品。",
      "队友负责双手三维重建。公开版使用 8 秒动作数据与同步谱面，不含原始教学视频和在线转谱服务。"
    ],
    "image": "assets/images/xianjian.webp",
    "featured": true,
    "playable": true
  },
  {
    "id": "a-igent",
    "image": "assets/images/a-igent.png",
    "title": "a-igent",
    "cn": "从测试生成新手引导",
    "year": "2026.12",
    "category": "build",
    "role": "Web 引导引擎开发",
    "status": "tool",
    "tone": "coral",
    "mark": "点",
    "summary": "网页多了一步，教程也要重录吗？我让引导直接跟着验收测试更新。",
    "stack": [
      "Playwright",
      "CLI",
      "SDK"
    ],
    "links": [
      {
        "primary": true,
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/a-igent"
      }
    ],
    "brief": [
      "在测试里标出任务起点和成功条件。测试通过后，a-igent 把浏览器实际执行的步骤变成页面上的高亮提示。"
    ],
    "role_detail": [
      "在 MAOE 里，访客可以跟着高亮新建项目、填写想法，再开始梳理。",
      "v0.4 自动嵌入并复验引导，生成和播放都无需调用额外模型。"
    ],
    "featured": true
  },
  {
    "id": "worldcup",
    "title": "环球足球赛 2026",
    "cn": "60 秒浏览器足球",
    "year": "2026",
    "category": "play",
    "role": "浏览器小游戏",
    "status": "proto",
    "tone": "mint",
    "mark": "球",
    "summary": "按空格开始一场 60 秒的比赛。方向键或 WASD 移动，K / Z 传球，L / X 射门。建议用电脑键盘。",
    "stack": [
      "Canvas",
      "键盘交互",
      "HTML5"
    ],
    "links": [
      {
        "label": "马上开球",
        "url": "https://200141.xin/usmexcan-worldcup-2026/",
        "primary": true
      },
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/usmexcan-worldcup-2026/tree/gh-pages",
        "primary": false
      }
    ],
    "brief": [
      "把足球比赛压缩成一个单局小游戏，让方向与时机成为主要操作。"
    ],
    "role_detail": [
      "用二维画布呈现球场与球员，处理键盘输入和回合计时。",
      "造世界里的三维足球是另一个版本。"
    ],
    "image": "assets/images/worldcup.webp",
    "featured": false,
    "playable": true
  },
  {
    "id": "weird-matter",
    "title": "Weird Matter Lab",
    "cn": "二维物质实验沙盒",
    "year": "2026",
    "category": "play",
    "role": "eazo 互动应用开发",
    "status": "proto",
    "tone": "mint",
    "mark": "物质",
    "summary": "在网格里画出材料，搅动或暂停，逐步看清相邻格子之间的变化。",
    "stack": [
      "Web Worker",
      "Canvas",
      "TypeScript"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/weird-matter-lab",
        "primary": true
      }
    ],
    "brief": [
      "把 256×144 网格的计算放进 Worker，让界面专注于绘制与输入。"
    ],
    "role_detail": [
      "材料与挑战分别放进配置表，包含 72 种材料与 30 项挑战。",
      "用暂停和单步区分绘制、网格更新与反应规则。"
    ],
    "image": "assets/images/weird-matter.webp",
    "featured": false
  },
  {
    "id": "xiaoya",
    "title": "小雅",
    "cn": "macOS 桌面宠物",
    "year": "2026",
    "category": "play",
    "role": "桌面交互原型",
    "status": "proto",
    "tone": "coral",
    "mark": "小雅",
    "summary": "一只住在屏幕边缘的小伙伴，会根据互动改变动作。",
    "stack": [
      "Swift",
      "macOS",
      "动画状态"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/xiaoya-desktop-pet",
        "primary": true
      }
    ],
    "brief": [
      "把喂食、好感度和对话收进一个小浮窗。"
    ],
    "role_detail": [
      "用状态切换组织动画，探索窗口边缘的动作反馈。"
    ],
    "featured": false
  },
  {
    "id": "maoe",
    "image": "assets/images/maoe.png",
    "title": "MAOE",
    "cn": "多项目协作与智能编排",
    "year": "2026.06 – 12",
    "category": "build",
    "role": "工作流设计与原型开发",
    "status": "proto",
    "tone": "yellow",
    "mark": "M",
    "summary": "在 DeepSeek Harness 里登记项目、安排协作、检查交付。再次接手时，先核对上次工作的版本和验证结果。",
    "stack": [
      "DeepSeek Harness",
      "任务调度",
      "自动验收"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/maoe",
        "primary": true
      }
    ],
    "brief": [
      "从拆分任务到并行开发，我把项目登记、模型选择和交付检查放进同一个工作台。"
    ],
    "role_detail": [
      "按项目记录目录、模型与授权范围，使用独立副本验证改动。",
      "接手前先验证原版和运行环境，记录构建结果与诊断信息。",
      "根据验证结果决定继续、恢复或重新规划。自动检查通过不代表人工验收完成。"
    ],
    "featured": false
  },
  {
    "id": "brainx",
    "title": "BrainX",
    "cn": "TTC · 职位决策工作台",
    "year": "2026.08 起",
    "category": "build",
    "role": "Agent 工程实习生 · 产品设计与核心开发",
    "status": "case",
    "tone": "blue",
    "mark": "B",
    "summary": "招聘顾问今天先跟进哪一个职位？把 CRM、表格和业务群里的线索汇到一起，给每天的优先级排序。",
    "stack": [
      "Node.js",
      "SQLite",
      "飞书",
      "React"
    ],
    "links": [
      {
        "primary": true,
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/brainx"
      }
    ],
    "brief": [
      "BrainX 结合 TTC CRM、Felix CSV 和飞书数据，按明确的评分规则为顾问生成每日职位推荐，记录承接、关注和关闭等操作。"
    ],
    "role_detail": [
      "我跟着顾问走了一遍业务流程，把消息里的固定字段和需要模型判断的部分拆开。",
      "置信度低时交还顾问复核。释放岗位等关键动作需要在界面确认。",
      "我参与联调和异常回滚，把接口影响和测试数据检查放进合并前的复核流程。"
    ],
    "featured": false
  },
  {
    "id": "ai-workflow",
    "title": "ai-workflow",
    "cn": "编程任务调度与复核",
    "year": "2026.06 起",
    "category": "build",
    "role": "独立开发 · 个人工具",
    "status": "tool",
    "tone": "yellow",
    "mark": "flow",
    "summary": "编程任务跑了几个小时，如何判断它卡在哪一步？我把执行现场和验收证据分开保存。",
    "stack": [
      "tmux",
      "模型路由",
      "任务日志"
    ],
    "links": [],
    "brief": [
      "长任务中断后，单看最后一句回复很难判断结果。我用独立的 tmux 会话保留执行、监控和计时进程，按任务选择模型。"
    ],
    "role_detail": [
      "通过启动、状态查询和日志脚本找回现场，必要时手动接管。",
      "我要求执行端交出测试日志或接口响应，再让另一个模型对照需求和改动复核。",
      "我的复核约定是最多退回三轮，升级推理档位仍失败时转人工判断。"
    ],
    "featured": false
  },
  {
    "id": "lingxi",
    "title": "灵犀",
    "cn": "三城联动黑客松 · 宁波场三等奖",
    "year": "2026.10–12",
    "category": "play",
    "role": "团队成员 · 动作预演与产品展示",
    "status": "award",
    "tone": "coral",
    "mark": "犀",
    "summary": "一个会回应夸奖的桌面伙伴。获杭甬温三城联动黑客松宁波场 AI＋硬件赛道三等奖。",
    "stack": [
      "Blender",
      "动作编排",
      "AI 硬件"
    ],
    "links": [
      {
        "label": "参展采访",
        "url": "https://www.cnnb.com.cn/yongpai/static_pages/news/2026/12/16/6b2271cde4b0cf2f3eee97d7.html",
        "primary": true
      },
      {
        "label": "赛后报道",
        "url": "https://t.cj.sina.com.cn/articles/view/6161265374/16f3d72de001024qh0?finpagefr=p_103"
      }
    ],
    "brief": [
      "我们把坐姿判断与底盘动作分开处理。识别结果不确定时，桌宠先保持静止。收到指令回执之后，动作是否完成还需要进一步判断。"
    ],
    "role_detail": [
      "我参与制作了约 25 秒的三组配音预演，从「被夸后努力绷住」到「夸奖签收」，用表情和动作表现性格。",
      "我还参与制作产品展示页，12 月在宁波 AI＋跨境电商生态市集介绍团队作品。",
      "动作片段是软件预演，实体装配、碰撞和载荷需要另行验证。"
    ],
    "featured": false
  },
  {
    "id": "jiachi",
    "title": "招聘数据复核",
    "cn": "嘉驰国际 · 招聘工作台",
    "year": "2026.11.10 入职",
    "category": "build",
    "role": "Agent 产品经理（实习）",
    "status": "case",
    "tone": "mint",
    "mark": "核",
    "summary": "当搜索结果看起来像答案，怎样区分证据充分、缺少来源和页面打不开？",
    "stack": [
      "数据质量",
      "OCR 评测",
      "人工复核"
    ],
    "links": [],
    "brief": [
      "人才寻访需要逐项追溯依据。姓名匹配并不能说明其余字段也有足够证据。我参与复核，分开记录证据不足和访问受阻的情况。"
    ],
    "role_detail": [
      "逐项检查公开资料与字段的对应关系，保留需要人工判断的记录。",
      "对比两种 OCR 方案，用词错误率、耗时和双栏阅读顺序判断文档识别效果。",
      "核对批量导入时，把原件、解析条目和最终档案分开计数。针对扫描件拆分、同名和缺少映射的情况，保留人工复核项。",
      "参与改进部署脚本，为中断的下载增加续传，并保留可回滚的历史版本。"
    ],
    "featured": false
  },
  {
    "id": "robot-lab",
    "title": "机器人实验",
    "cn": "东方理工实验室 · 灵巧手方向",
    "role": "研究实习 · 实验测试与数据整理",
    "year": "2026.04–07",
    "tone": "mint",
    "mark": "手",
    "stack": [
      "机器狗",
      "灵巧手",
      "映射数据"
    ],
    "summary": "参与机器狗和灵巧手测试，整理灵巧手映射所需的实验数据。",
    "brief": [
      "团队在探索如何把动作映射到灵巧手上。测试过程中，需要把动作、数据和观察到的结果对应起来。"
    ],
    "role_detail": [
      "参与机器狗和灵巧手的实际测试，协助核对实验结果。",
      "我的工作集中在灵巧手映射环节的数据整理，为后续算法实验准备材料。"
    ],
    "links": [],
    "category": "build",
    "status": "case",
    "featured": false
  },
  {
    "id": "bank-review",
    "title": "账户风险复核",
    "cn": "金融科技 · 需求与验证方案",
    "role": "需求访谈与方案整理",
    "year": "2026.10–11",
    "tone": "yellow",
    "mark": "序",
    "stack": [
      "特征设计",
      "风险排序",
      "人工复核"
    ],
    "summary": "人手有限时，哪些账户最值得先看？从复核人员的工作量倒推排序方案。",
    "brief": [
      "与银行软件团队讨论如何在固定的人工复核量下，找到更多需要关注的账户。"
    ],
    "role_detail": [
      "把近期行为、历史变化和规则命中作为排序依据，为每个结果保留可读的理由。",
      "提出用模拟数据和保留标签做对比，在相同复核量下比较风险覆盖。当前处于方案阶段。"
    ],
    "links": [],
    "category": "build",
    "status": "plan",
    "featured": false
  },
  {
    "id": "finance-eval",
    "title": "金融 AI 产品评测",
    "cn": "研究工具 · 一致性检查",
    "role": "产品试用与问题复现",
    "year": "2026.10",
    "tone": "blue",
    "mark": "研",
    "stack": [
      "产品评测",
      "跨页核对",
      "异常反馈"
    ],
    "summary": "同一个判断在两个页面显示了相反的结论。怎样定位这类问题？",
    "brief": [
      "我从一只股票的快速诊断开始，再补入不同市场的标的和无效输入，检查研究工具在正常和失败路径上的表现。"
    ],
    "role_detail": [
      "对照页面结果和请求返回，区分展示差异、请求失败与降级提示。",
      "整理复现步骤、影响和验收建议，交付两份产品反馈。"
    ],
    "links": [],
    "category": "build",
    "status": "case",
    "featured": false
  },
  {
    "id": "kinex",
    "title": "KINE//X",
    "cn": "三维动作跟练",
    "role": "运动交互项目记录",
    "year": "2026.07",
    "tone": "coral",
    "mark": "动",
    "stack": [
      "Three.js",
      "MediaPipe",
      "动作对齐"
    ],
    "summary": "从多个角度看一段标准动作，再让摄像头里的练习动作与它逐帧对齐。",
    "brief": [
      "动作教学中，视频的单一拍摄角度容易遮挡手脚。原型将动作提取为可旋转、可慢放的骨骼轨迹。"
    ],
    "role_detail": [
      "把标准视频转成时间序列，练习时通过摄像头获取姿态关键点。",
      "对齐后查看关节差异，回放需要调整的动作片段。"
    ],
    "links": [],
    "category": "play",
    "status": "proto",
    "featured": false
  },
  {
    "id": "wowland",
    "title": "WowLand",
    "cn": "抖音校园 · 宁波大学站",
    "year": "2026.10–11",
    "category": "life",
    "role": "校内主办团队 · 组织协调",
    "status": "case",
    "tone": "yellow",
    "mark": "岛",
    "summary": "从企业合作到造世界编辑器教学，宁波大学站线下共 117 人到场。",
    "stack": [
      "校园活动",
      "企业合作",
      "技术教学"
    ],
    "links": [],
    "brief": [
      "「百校造百岛」让同学们在一次线下活动里接触造世界编辑器。场地、招募和教学安排需要一起推进。"
    ],
    "role_detail": [
      "我对接企业赞助与校内场地，协调招募和技术教学安排。",
      "活动后跟进决算，分别核对预算、到场记录和实际支出。"
    ],
    "featured": false
  },
  {
    "id": "hydrogen",
    "title": "氢能互动展厅",
    "cn": "手势控制的三维信息展示",
    "role": "空间交互项目记录",
    "year": "2026",
    "tone": "blue",
    "mark": "氢",
    "stack": [
      "Three.js",
      "MediaPipe",
      "手势识别"
    ],
    "summary": "拖动指尖牵引氢粒子，切换到手势识别或数据展板。公开展厅用示例数据展示制氢趋势。",
    "brief": [
      "为展厅设计的三维互动原型。支持鼠标和触摸，在兼容的浏览器里还可以选择启用摄像头。"
    ],
    "role_detail": [
      "Three.js 绘制三维能量核心，MediaPipe 用于浏览器端手势识别。",
      "GitHub Pages 版使用本地模拟数据，无需连接展厅数据库。"
    ],
    "links": [
      {
        "label": "进入互动展厅",
        "url": "https://200141.xin/hydrogen-ai-nexus/",
        "primary": true
      },
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/hydrogen-ai-nexus",
        "primary": false
      }
    ],
    "category": "play",
    "status": "proto",
    "featured": false,
    "playable": true
  },
  {
    "id": "lucky-link",
    "title": "Lucky Link",
    "cn": "手机链碰撞与消除",
    "role": "互动游戏项目记录",
    "year": "2026",
    "tone": "mint",
    "mark": "链",
    "stack": [
      "Canvas",
      "Three.js",
      "Web Audio"
    ],
    "summary": "把手机链配饰投进托盘，让三个同款碰到一起。每局 60 秒，达标就能解锁下一件挂件。",
    "brief": [
      "手机链的摆放有随机性，游戏需要在物理运动和明确的消除条件之间取得平衡。"
    ],
    "role_detail": [
      "用固定时间步处理物体运动，单帧限制更新次数。",
      "在奖励揭晓后保留本地收藏记录。"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/lucky-link",
        "primary": true
      }
    ],
    "category": "play",
    "status": "proto",
    "featured": false
  },
  {
    "id": "framebound",
    "title": "Framebound",
    "cn": "本地影片手帐",
    "role": "影像工具项目记录",
    "year": "2026",
    "tone": "yellow",
    "mark": "映",
    "stack": [
      "React",
      "Canvas",
      "本地存储"
    ],
    "summary": "把一部看过的电影记下来，换一种版式，再做成竖幅手帐。",
    "brief": [
      "记录时先固定影片信息，避免后续修改影响过去的条目。"
    ],
    "role_detail": [
      "从影片搜索、信息修正到本地存档，提供三种版式。",
      "提供 1080 × 1920 PNG 的导出路径。"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/framebound",
        "primary": true
      }
    ],
    "category": "play",
    "status": "proto",
    "featured": false
  },
  {
    "id": "photo-alive",
    "title": "Photo Alive Studio",
    "cn": "照片动效工作室",
    "role": "eazo 影像交互",
    "year": "2026",
    "tone": "coral",
    "mark": "影",
    "stack": [
      "Canvas",
      "MediaRecorder",
      "IndexedDB"
    ],
    "summary": "让静止的照片动起来，预览不同效果，再选择保存方式。",
    "brief": [
      "将图像绘制与录制分开，先在画布上预览运动效果，再选择导出的形式。"
    ],
    "role_detail": [
      "尝试通过逐帧采集制作动图，也可走浏览器视频录制路径。",
      "用本地存储管理创作记录。"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/photo-alive-studio",
        "primary": true
      }
    ],
    "category": "play",
    "status": "proto",
    "featured": false
  },
  {
    "id": "microgrid",
    "title": "微网购电与储能",
    "cn": "数学建模 · 2026 国赛 C 题",
    "year": "2026",
    "category": "study",
    "role": "赛题研究记录",
    "status": "study",
    "tone": "mint",
    "mark": "电",
    "summary": "光伏发电量和用电量都在变。前一天买多少电，第二天该怎样调整？",
    "stack": [
      "线性规划",
      "场景抽样",
      "CVaR"
    ],
    "links": [],
    "brief": [
      "全天被分成 144 个十分钟时段。先按已知供需建立购电与储能模型，再让负荷、光伏和电价带上不确定性。"
    ],
    "role_detail": [
      "从历史序列提取趋势与周期，用抽样产生 300 个场景，再聚为 10 个代表场景。",
      "在日前安排之外，比较一天四次更新光伏预报时的调整方法。成本来自赛题仿真。"
    ],
    "featured": false
  },
  {
    "id": "credit",
    "title": "企业信贷决策",
    "cn": "金融工程 · 2020 国赛 C 题复练",
    "year": "历年题",
    "category": "study",
    "role": "建模训练",
    "status": "study",
    "tone": "yellow",
    "mark": "贷",
    "summary": "企业没有历史信贷记录，还能从哪些数据判断经营情况？",
    "stack": [
      "TOPSIS",
      "LightGBM",
      "情景分析"
    ],
    "links": [],
    "brief": [
      "题目给出 123 家有信贷记录和 302 家无记录的企业。先从发票整理经营指标，再比较有无历史标签时能用的证据。"
    ],
    "role_detail": [
      "从指标评价走向额度分配，观察外部冲击如何改变决策。",
      "样本来自训练题，结论只讨论建模假设。"
    ],
    "featured": false
  },
  {
    "id": "battery",
    "title": "手机续航预测",
    "cn": "数学建模 · 2026 MCM A 题",
    "year": "2026",
    "category": "study",
    "role": "赛题研究记录",
    "status": "study",
    "tone": "coral",
    "mark": "时",
    "summary": "同一块手机电池，为什么换一种使用方式，剩余时间就会不同？",
    "stack": [
      "负载建模",
      "数值积分",
      "敏感性分析"
    ],
    "links": [],
    "brief": [
      "把使用场景转换成随时间变化的负载，再联合电路与温度模型估计手机可以继续运行多久。"
    ],
    "role_detail": [
      "从使用状态的切换观察耗电速度。",
      "比较关机条件和参数改变对预测值的影响。"
    ],
    "featured": false
  },
  {
    "id": "submet",
    "title": "Subnet：暗流",
    "cn": "多人经济博弈",
    "year": "2025–26",
    "category": "play",
    "role": "网页游戏原型",
    "status": "proto",
    "tone": "mint",
    "mark": "流",
    "summary": "玩家分饰矿工、验证者和子网所有者。有人申报质量，有人打分或举报，还有人决定是否审计，三轮后结算。",
    "stack": [
      "Socket.IO",
      "Express",
      "博弈设计"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/submet",
        "primary": true
      }
    ],
    "brief": [
      "角色能力、收益和背叛成本影响玩家的决定。"
    ],
    "role_detail": [
      "用实时房间组织多人状态，继续探索结算规则与公平性。"
    ],
    "featured": false
  },
  {
    "id": "nietzsche",
    "title": "尼采数字分身",
    "cn": "角色对话与电影卡片",
    "year": "2026",
    "category": "play",
    "role": "叙事交互原型",
    "status": "proto",
    "tone": "coral",
    "mark": "哲",
    "summary": "把人物设定和电影片段放进同一个对话界面。",
    "stack": [
      "TypeScript",
      "角色设定",
      "对话界面"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/nietzsche-ai-cinema",
        "primary": true
      }
    ],
    "brief": [
      "从一张电影卡片开始，探索角色视角如何改变对话。"
    ],
    "role_detail": [
      "拆分叙事界面、角色设定与模型请求。"
    ],
    "featured": false
  },
  {
    "id": "eazo",
    "title": "Eazo 互动实验",
    "cn": "影像、时间与空间",
    "year": "2026.08–10",
    "category": "play",
    "role": "Mini App 开发实习生",
    "status": "proto",
    "tone": "blue",
    "mark": "玩",
    "summary": "滑动屏幕，从街道一路升到近地轨道。换个场景，试着重新分配一天的时间。",
    "stack": [
      "TypeScript",
      "移动交互",
      "Canvas"
    ],
    "links": [
      {
        "label": "滚动到太空",
        "url": "https://github.com/zhongxiaomi06-sudo/eazo-scroll-to-space-v2",
        "primary": false
      },
      {
        "label": "时间分配",
        "url": "https://github.com/zhongxiaomi06-sudo/ideal-day-lab-production",
        "primary": false
      },
      {
        "label": "历史图谱",
        "url": "https://github.com/zhongxiaomi06-sudo/who-shared-the-year-atlas",
        "primary": false
      },
      {
        "label": "地球可视化",
        "url": "https://github.com/zhongxiaomi06-sudo/live-birth-globe",
        "primary": false
      },
      {
        "label": "音乐循环",
        "url": "https://github.com/zhongxiaomi06-sudo/y2k-loop-lab",
        "primary": false
      },
      {
        "label": "口红调色",
        "url": "https://github.com/zhongxiaomi06-sudo/lipstick-atelier",
        "primary": false
      },
      {
        "label": "生活场景",
        "url": "https://github.com/zhongxiaomi06-sudo/eazo-life-elsewhere-now",
        "primary": false
      }
    ],
    "brief": [
      "Scroll to Space 用滚动表现高度的变化，Ideal Day Lab 让人重新安排一天，Life Elsewhere, Now 用模拟场景对比各地的生活。"
    ],
    "role_detail": [
      "从主题拆解开始，设计单场景反馈并适配移动端。",
      "为这三个应用分别整理可复用的 Skill，把空间尺度叙事、时间安排和生活场景比较写进各自仓库。"
    ],
    "featured": false
  },
  {
    "id": "smart-clone-0g",
    "title": "智慧分身",
    "cn": "智慧分身 · 个人记忆检索",
    "year": "2026",
    "category": "build",
    "role": "架构与接入探索",
    "status": "proto",
    "tone": "blue",
    "mark": "0G",
    "summary": "一句话背后有哪些记录？用虚构的手账片段检索线索，沿着来源读回原文。",
    "stack": [
      "Python",
      "0G",
      "检索"
    ],
    "links": [
      {
        "label": "试用记忆检索",
        "url": "https://200141.xin/smart-clone-0g/",
        "primary": true
      },
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/smart-clone-0g",
        "primary": false
      }
    ],
    "brief": [
      "完整项目用 FastAPI 管理个人记忆，通过 Skill 和 MCP 扩展使用场景。公开体验只在浏览器中检索示例记录，不需要账号和密钥。"
    ],
    "role_detail": [
      "整理记录、检索和引用之间的关系，让每条结果可以追溯。",
      "录音转写、模型对话和 0G 集成需要单独部署，公开版不连接这些服务。"
    ],
    "featured": false,
    "playable": true
  },
  {
    "id": "hackathon",
    "title": "宁波 AI 黑客松",
    "cn": "高校与企业合作方案",
    "year": "2025–26",
    "category": "life",
    "role": "活动方案策划",
    "status": "plan",
    "tone": "yellow",
    "mark": "赛",
    "summary": "如果题目来自企业，高校团队在短时间里能交付什么？",
    "stack": [
      "赛事策划",
      "预算",
      "高校合作"
    ],
    "links": [],
    "brief": [
      "把企业出题、高校招募和团队执行拆成不同职责。"
    ],
    "role_detail": [
      "整理题目、预算、作品反馈与人才对接流程。"
    ],
    "featured": false
  },
  {
    "id": "workshop",
    "title": "AIGC Workshop",
    "cn": "高校创意短片课程",
    "year": "2025",
    "category": "life",
    "role": "课程联合策划",
    "status": "plan",
    "tone": "mint",
    "mark": "课",
    "summary": "把三小时分给示范、动手拍片和小组点评。",
    "stack": [
      "课程设计",
      "短片创作",
      "社群"
    ],
    "links": [],
    "brief": [
      "一份面向高校的短片工作坊方案。"
    ],
    "role_detail": [
      "安排教学、创作和反馈的时间，规划高校联络方式。"
    ],
    "featured": false
  },
  {
    "id": "my-memory",
    "title": "跨平台 Agent 记忆",
    "cn": "Git 版本化记忆系统",
    "year": "2025–26",
    "category": "build",
    "role": "架构设计 & 云端部署",
    "status": "case",
    "tone": "blue",
    "mark": "M",
    "summary": "用 Git 和 SKILL.md 管理多个 Agent 的读取、写回与版本同步。",
    "stack": [
      "Git",
      "git-crypt",
      "SKILL.md",
      "Node.js"
    ],
    "links": [],
    "brief": [
      "从中心化 Memory API 演进为 Git + git-crypt 文件系统记忆，让不同平台的 Agent 通过 SKILL.md 协议读取、写回并同步版本。"
    ],
    "role_detail": [
      "设计 Memory API 与后续 Git 文件记忆架构",
      "完成云端部署与多终端同步流程",
      "用版本历史支持差异查看与回滚"
    ],
    "featured": false
  },
  {
    "id": "video-guide",
    "title": "视频转教程 Agent",
    "cn": "抖音黑客松 · 二等奖",
    "year": "上海松江站",
    "category": "build",
    "role": "交互式教程项目",
    "status": "prize",
    "tone": "coral",
    "mark": "点",
    "summary": "把教学视频一键转成分步教程。用户跟着提示操作，少在视频和应用之间来回切换。",
    "stack": [
      "视频抽帧",
      "步骤拆解",
      "界面高亮"
    ],
    "links": [],
    "brief": [
      "我想解决一个很具体的问题。视频教到第三步，手机还停在第一步，用户只好反复暂停、回看、切换应用。"
    ],
    "role_detail": [
      "从视频里找出关键画面，把连续操作拆成可以逐项跟随的步骤。",
      "按操作顺序给出下一步提示，尝试用界面高亮标出目标控件。",
      "该项目获抖音黑客松上海松江站二等奖。"
    ],
    "featured": false
  }
];

const STATUS_LABEL = { doc: "项目记录", case: "实践记录", proto: "项目原型", tool: "个人工具", award: "团队获奖", prize: "竞赛获奖", study: "建模笔记", plan: "方案", note: "摄影手记" };
const CATEGORY_LABEL = { featured: "精选", build: "Agent 与工程", play: "好玩的", study: "数学建模", life: "摄影与校园", all: "全部" };

function primaryLink(project) {
  return project.links.find((link) => link.primary) || project.links[0];
}

// Hand-drawn cover motifs for projects without published screenshots.
const motifs = {
  xiaoya: '<path fill="#ffda42" d="M69 74Q54 20 111 23Q159 23 154 78Q178 137 108 136Q44 138 54 92L30 71Z"/><path d="M123 60l42 10-42 10Z" fill="#eb5325"/><circle cx="109" cy="56" r="5"/><path d="M74 85q31 39 41 4M85 134v12H72m50-13v13h-13M86 23l-4-13 19 9 9-14"/>',
  brainx: '<circle cx="100" cy="80" r="65"/><circle cx="100" cy="80" r="44"/><circle cx="100" cy="80" r="23" fill="var(--spot)"/><path d="M100 80l57-52 3-17 33-6-10 18 9 8-32 4Z" fill="var(--paper)"/>',
  "ai-workflow": '<path d="M28 84h38l37-40h69M66 84l37 39h69"/><rect x="9" y="63" width="40" height="40" fill="var(--spot)"/><circle cx="167" cy="43" r="22"/><path d="M167 99l24 24-24 24-24-24Z"/>',
  lingxi:'<path d="M48 60L40 9l40 35h47l36-33-9 51q38 68-48 73T48 60Z" fill="var(--paper)"/><rect x="54" y="68" width="97" height="42" rx="19" fill="var(--ink)"/><path d="M80 83v10m45-10v10" stroke="var(--spot)" stroke-width="9"/><path d="M15 58v22M4 69h22m159 33v26m-13-13h26"/>',
  jiachi:'<path d="M30 28h110v110H30zM50 54h68M50 77h59M50 102h36"/><circle cx="133" cy="83" r="40" fill="var(--paper)"/><path d="M161 113l28 30" stroke-width="12"/><path d="M112 83l13 14 27-28" stroke="var(--spot)" stroke-width="9"/>',
  "robot-lab":'<path d="M69 133l-36-48q-5-19 15-13l21 21V31q8-15 17 0v40V17q10-17 19 0v49-43q12-15 19 1v50-28q9-14 17 0v64l-16 23v13H70Z" fill="var(--paper)"/><circle cx="102" cy="104" r="18" fill="var(--spot)"/><path d="M70 51h16m1-14h17m2 9h17m2 14h15m-38 62v22"/>',
  "bank-review":'<path d="M27 46l72-36 72 36Z" fill="var(--spot)"/><path d="M28 127h144M18 141h164M48 61v50m35-50v50m34-50v50m34-50v50" stroke-width="10"/>',
  "finance-eval":'<path d="M20 22v114h166M49 112V78m34 34V51m34 61V67m33 45V36" stroke-width="10"/><path d="M28 59l53-34 36 17 49-29m-25-2 27 1-7 22" stroke="var(--spot)"/>',
  kinex:'<circle cx="115" cy="26" r="16" fill="var(--spot)"/><path d="M41 55l37-15 43 32 44-32M91 55 68 88l51 14-11 44M68 88l-19 34H14" stroke-width="15"/><path d="M9 67h31M4 82h21m118 13h46"/>',
  wowland:'<path d="M13 124q35-36 83-22t90 22q-72 47-173 0Z" fill="var(--spot)"/><path d="M79 115q6-49 31-68M107 49Q61 19 34 77l48-17-12 25Zm0 0Q80-9 42 21Zm0 0Q153-7 173 38Zm0 0q45-5 47 50Z" fill="var(--paper)"/>',
  hydrogen:'<circle cx="100" cy="80" r="12" fill="var(--spot)"/>'+[0,60,120].map(a=>'<ellipse cx="100" cy="80" rx="82" ry="29" transform="rotate('+a+' 100 80)"/>').join(""),
  "lucky-link":'<path d="M53 15Q4 150 107 116Q195 85 136 12"/>'+[[40,60],[46,93],[73,116],[110,114],[142,89],[152,51]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="17" fill="'+(i%2?'var(--paper)':'var(--spot)')+'"/>').join(""),
  framebound:'<path d="M13 28h174v104H13ZM13 51h174M13 109h174M38 28v23m31-23v23m31-23v23m31-23v23m31-23v23M38 109v23m31-23v23m31-23v23m31-23v23m31-23v23"/><path fill="var(--spot)" d="M84 60l40 20-40 20Z"/>',
  "photo-alive":'<path d="M18 47h38l13-21h53l13 21h43v87H18Z" fill="var(--paper)"/><circle cx="99" cy="88" r="36" fill="var(--spot)"/><circle cx="99" cy="88" r="19"/><path d="M35 66h16M163 13v19m-10-9h20"/>',
  microgrid:'<path d="M90 14h48l-31 51h45L63 151l27-62H50Z" fill="var(--spot)"/><path d="M15 30l26 17M12 111l21-9m126-62 22-12m-24 76 27 15"/>',
  credit:'<path d="M35 40h130m-65-22v116M63 137h74M46 40 13 100h67ZM155 40l30 60h-60Z"/><path d="M13 100q30 47 67 0Zm112 0q30 47 60 0Z" fill="var(--spot)"/>',
  battery:'<rect x="17" y="44" width="156" height="78" rx="12"/><path d="M173 64h16v38h-16M42 65v36m26-36v36m26-36v36" stroke-width="12"/><circle cx="141" cy="62" r="38" fill="var(--spot)"/><path d="M141 39v24l18 12"/>',
  submet:'<path d="M100 7l65 36v74l-65 36-65-36V43ZM35 43l130 74m0-74L35 117M100 7v146"/><circle cx="100" cy="80" r="22" fill="var(--spot)"/>',
  nietzsche:'<path d="M5 80q89-104 190 0Q103 184 5 80Z" fill="var(--paper)"/><circle cx="100" cy="80" r="43" fill="var(--spot)"/><circle cx="100" cy="80" r="18" fill="var(--ink)"/><circle cx="112" cy="66" r="9" fill="var(--paper)" stroke="none"/>',
  eazo:'<circle cx="100" cy="80" r="54" fill="var(--spot)"/><ellipse cx="100" cy="80" rx="98" ry="17" transform="rotate(-24 100 80)"/><path d="M31 14v28M17 28h28m121 80v30m-15-15h30"/>',
  "smart-clone-0g":'<path d="M23 137q0-51 56-51t56 51Z" fill="var(--spot)"/><circle cx="78" cy="50" r="34" fill="var(--spot)"/><path d="M70 137q0-51 56-51t56 51Z" fill="var(--paper)"/><circle cx="126" cy="50" r="34" fill="var(--paper)"/>',
  hackathon:'<path d="M48 48 11 80l37 32m104-64 37 32-37 32M115 18 83 142" stroke-width="14"/><path d="M134 110v35m-17-18h35" stroke="var(--spot)"/>',
  workshop:'<path d="M21 60h158v77H21Z" fill="var(--paper)"/><path d="M21 60 17 32 166 8l5 27Z" fill="var(--spot)"/><path d="M40 29l23 23m16-29 23 23m14-29 23 23M37 85h125M37 112h69"/>',
  "my-memory":'<path d="M58 19v118M149 35q0 55-91 63"/><circle cx="58" cy="22" r="15" fill="var(--paper)"/><circle cx="58" cy="134" r="15" fill="var(--paper)"/><circle cx="149" cy="32" r="19" fill="var(--spot)"/>',
  "video-guide":'<rect x="17" y="20" width="161" height="106" rx="8"/><path fill="var(--spot)" d="M76 42l51 30-51 26Z"/><path d="M125 87l15 61 13-18 20 20 11-11-20-20 21-6Z" fill="var(--paper)"/>'
};

function coverHTML(project, options = {}) {
  const loading = options.eager ? "eager" : "lazy";
  const priority = options.eager ? ' fetchpriority="high"' : "";
  if (project.image) {
    return `<div class="cover-image tone-${project.tone}"><img src="${project.image}" alt="${project.title}${project.id === 'suzhou' ? '手记插画' : '项目封面'}" loading="${loading}"${priority} style="object-position:${project.imagePosition || "center"}"></div>`;
  }
  const motif = motifs[project.id];
  const artwork = motif
    ? `<svg viewBox="0 0 200 160" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${motif}</svg>`
    : `<span class="fallback-mark">${project.mark}</span>`;
  return `<div class="cover-fallback tone-${project.tone}" aria-hidden="true">${artwork}</div>`;
}
