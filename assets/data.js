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
    "id": "brainx",
    "title": "BrainX",
    "cn": "TTC · 招聘决策工作台",
    "year": "2026.08 起",
    "category": "build",
    "role": "Agent 工程实习生 · 产品设计与核心开发",
    "status": "case",
    "tone": "blue",
    "mark": "B",
    "summary": "顾问修改了候选人资料，怎么知道上一次推荐时看到了什么？",
    "stack": [
      "Node.js",
      "SQLite",
      "飞书",
      "OpenClaw"
    ],
    "links": [],
    "brief": [
      "接单、寻访和推荐会跨越多轮聊天。BrainX 用岗位、候选人和群聊标识关联上下文，推荐时保留当时的资料快照。"
    ],
    "role_detail": [
      "我跟着顾问走了一遍业务流程，把消息里的固定字段和需要模型判断的部分拆开。",
      "置信度低时交还顾问复核。释放岗位等关键动作需要在界面确认。",
      "我参与联调和异常回滚，把接口影响和测试数据检查放进合并前的复核流程。"
    ],
    "featured": true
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
    "featured": true
  },
  {
    "id": "maoe",
    "title": "MAOE",
    "cn": "多智能体工作流编排",
    "year": "2026.06",
    "category": "build",
    "role": "工作流设计与原型开发",
    "status": "proto",
    "tone": "yellow",
    "mark": "M",
    "summary": "把目标拆成有依赖的步骤。开始前检查输入和预算，运行时留下每一步的记录。",
    "stack": [
      "Python",
      "Pydantic",
      "DAG",
      "asyncio"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/maoe",
        "primary": true
      }
    ],
    "brief": [
      "如果一个技能需要上游的输出，调度器应该先知道它依赖谁。MAOE 用结构化描述记录技能需要的输入、产生的输出以及预算。"
    ],
    "role_detail": [
      "探索把技能依赖编译成有向无环图，提前检查缺参和依赖问题。",
      "将模型路由、重试和执行记录分开。JSON 保存状态，JSONL 记录事件。",
      "目前规划和执行可以分别观察，完整自主执行与故障恢复仍在验证。",
      "一次斐波那契函数测试原计划拆成 2–5 步，实际拆出 8 步，其中 2 步重试后仍失败。这个例子让我把注意力放到规划阶段，先检查任务是否拆得过细。"
    ],
    "featured": true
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
    "featured": true
  },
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
    "id": "xianjian",
    "title": "弦间",
    "cn": "AI 吉他陪练 · eazo 全球黑客松一等奖",
    "year": "2026.07–08",
    "category": "play",
    "role": "团队项目 · 产品、调优评测、前端与部署",
    "status": "prize",
    "tone": "coral",
    "mark": "弦",
    "summary": "把视频、琴谱和三维手型放到同一条时间轴上，慢放时也能逐帧查看按弦位置。",
    "stack": [
      "音频分析",
      "逐帧核对",
      "3D 交互"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/xianjian-demo",
        "primary": true
      }
    ],
    "brief": [
      "跟练时，手型与谱面对得上，谱面也可能与原视频不一致。需要分两次核对。"
    ],
    "role_detail": [
      "我拆分练习流程、调试转谱、抽帧检查接触点，并处理变速和按弦高亮。",
      "我负责产品定义、前端交互与部署，和队友共同完成了获奖作品。",
      "双手三维重建由团队其他成员负责。仓库提供展示版。"
    ],
    "image": "assets/images/xianjian.webp"
  },
  {
    "id": "a-igent",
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
    ]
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
    ]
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
    "status": "case"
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
    "status": "plan"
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
    "status": "case"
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
    "status": "proto"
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
    ]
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
    "summary": "隔着摄像头，用手势控制三维能量核心，切换展示信息。",
    "brief": [
      "原型把摄像头捕捉到的手部关键点映射到展厅中的交互。"
    ],
    "role_detail": [
      "以几何规则区分六类手势，将识别结果用于浏览三维场景。",
      "展厅以交互演示为主，画面用于说明概念。"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/hydrogen-ai-nexus",
        "primary": true
      }
    ],
    "category": "play",
    "status": "proto"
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
    "summary": "把配饰投进容器，观察碰撞、同款消除和收藏奖励。",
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
    "status": "proto"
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
    "status": "proto"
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
    "status": "proto"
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
    ]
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
    ]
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
    ]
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
    ]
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
    "image": "assets/images/weird-matter.webp"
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
    "summary": "用键盘控制球员，试着在一分钟内完成一次射门。",
    "stack": [
      "Canvas",
      "键盘交互",
      "HTML5"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/usmexcan-worldcup-2026",
        "primary": true
      }
    ],
    "brief": [
      "把足球比赛压缩成一个单局小游戏，让方向与时机成为主要操作。"
    ],
    "role_detail": [
      "用二维画布呈现球场与球员，处理键盘输入和回合计时。",
      "造世界里的三维足球是另一个版本。"
    ],
    "image": "assets/images/worldcup.webp"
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
    ]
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
    "summary": "七个人在信息不对称的房间里选择合作、质押或背叛。",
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
    ]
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
    ]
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
    "summary": "从照片动效到纪念票根，尝试让一个页面只讲清一种交互。",
    "stack": [
      "TypeScript",
      "移动交互",
      "Canvas"
    ],
    "links": [
      {
        "label": "互动应用合集",
        "url": "https://github.com/zhongxiaomi06-sudo/eazo-five-experiences",
        "primary": true
      },
      {
        "label": "滚动到太空",
        "url": "https://github.com/zhongxiaomi06-sudo/eazo-scroll-to-space-v2",
        "primary": false
      },
      {
        "label": "纪念票根",
        "url": "https://github.com/zhongxiaomi06-sudo/keepsake-ticket",
        "primary": false
      },
      {
        "label": "时间分配",
        "url": "https://github.com/zhongxiaomi06-sudo/ideal-day-lab",
        "primary": false
      },
      {
        "label": "同年人物",
        "url": "https://github.com/zhongxiaomi06-sudo/who-shared-the-year",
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
      },
      {
        "label": "论文排版",
        "url": "https://github.com/zhongxiaomi06-sudo/academic-paper-reader",
        "primary": false
      }
    ],
    "brief": [
      "一组围绕照片、人物和时间的移动端小实验。"
    ],
    "role_detail": [
      "从主题拆解开始，设计单场景反馈并适配移动端。",
      "照片动效探索 Canvas 采帧、本地保存与视频导出。"
    ]
  },
  {
    "id": "talentmatch",
    "title": "TalentMatch",
    "cn": "人岗匹配实验",
    "year": "2026",
    "category": "build",
    "role": "人岗匹配流程与测试",
    "status": "proto",
    "tone": "mint",
    "mark": "T",
    "summary": "从简历字段到岗位匹配，逐步定位一条推荐在哪个环节发生偏差。",
    "stack": [
      "FastAPI",
      "React",
      "XGBoost"
    ],
    "links": [],
    "brief": [
      "拆开简历解析、字段提取、匹配与路由。"
    ],
    "role_detail": [
      "结合自动化测试和独立验证脚本检查不同环节的输出。"
    ]
  },
  {
    "id": "smart-clone-0g",
    "title": "智慧分身",
    "cn": "个人记忆检索",
    "year": "2026",
    "category": "build",
    "role": "架构与接入探索",
    "status": "proto",
    "tone": "blue",
    "mark": "0G",
    "summary": "试着把日志、检索与对话连起来，回看一段记忆来自哪里。",
    "stack": [
      "Python",
      "0G",
      "检索"
    ],
    "links": [],
    "brief": [
      "把日志视作可查询的资料，探索存储与对话之间的边界。"
    ],
    "role_detail": [
      "梳理转写、权限与备份的关系，区分本地与云端路径。"
    ]
  },
  {
    "id": "vibe-ppt",
    "title": "VibePPT",
    "cn": "演示文稿界面",
    "year": "2026",
    "category": "build",
    "role": "前端交互原型",
    "status": "proto",
    "tone": "coral",
    "mark": "P",
    "summary": "试验多页切换、主题选择和生成进度的界面反馈。",
    "stack": [
      "JavaScript",
      "页面状态",
      "主题切换"
    ],
    "links": [
      {
        "label": "GitHub 源码",
        "url": "https://github.com/zhongxiaomi06-sudo/vibe_ppt_zxm12138",
        "primary": true
      }
    ],
    "brief": [
      "探索生成式演示工具的编辑流程。"
    ],
    "role_detail": [
      "现阶段展示页面状态与交互，生成和文件导出仍是后续方向。"
    ]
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
    ]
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
    ]
  }
];

const STATUS_LABEL = { case: "实践记录", proto: "项目原型", tool: "个人工具", award: "团队获奖", prize: "竞赛获奖", study: "建模笔记", plan: "方案", note: "摄影手记" };
const CATEGORY_LABEL = { featured: "精选", build: "Agent 与工程", play: "3D 与互动", study: "数学建模", life: "摄影与校园", all: "全部" };

function primaryLink(project) {
  return project.links.find((link) => link.primary) || project.links[0];
}

function coverHTML(project, options = {}) {
  const loading = options.eager ? "eager" : "lazy";
  const priority = options.eager ? ' fetchpriority="high"' : "";
  if (project.image) {
    return `<div class="cover-image tone-${project.tone}"><img src="${project.image}" alt="${project.title}项目真实预览" loading="${loading}"${priority} style="object-position:${project.imagePosition || "center"}"></div>`;
  }
  return `<div class="cover-fallback tone-${project.tone}" aria-hidden="true"><span class="fallback-mark">${project.mark}</span><span class="fallback-title">${project.title}</span><span class="fallback-note">${project.cn}</span></div>`;
}
