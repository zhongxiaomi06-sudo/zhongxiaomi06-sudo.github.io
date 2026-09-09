# 钟笑咪 · 作品影院

个人主页:一堵可以走进去的 3D 电影海报墙。
**Live → https://zhongxiaomi06-sudo.github.io**

## 结构

| 文件 | 作用 |
|---|---|
| `index.html` | 首页:3D 海报墙 + 导演阐述 / 档案 / 技术栈 / 策展 / 全部片目 |
| `project.html?p=<id>` | 项目详情页:职责、设计理念、技术栈、成果链接 |
| `assets/data.js` | 全部项目数据(唯一真相源,新增作品改这里) |
| `assets/wall.js` | 3D 环形海报墙(拖拽 / 惯性 / 自动巡展) |
| `assets/project.js` | 详情页渲染器 |
| `assets/site.css` | 全站样式(暗夜影院主题) |

## 新增一部作品

在 `assets/data.js` 的 `PROJECTS` 里加一条记录(含 palette / glyph / links 等字段),
首页海报墙、字幕条、片目列表和详情页会自动生成,无需改其他文件。
