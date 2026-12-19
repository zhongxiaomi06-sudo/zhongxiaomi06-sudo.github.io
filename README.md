# 钟笑咪 · Agent 开发与交互作品

个人互动作品集，使用纯静态 HTML、CSS 和 JavaScript。

[GitHub Pages 地址](https://zhongxiaomi06-sudo.github.io/)

## 文件结构

| 文件 | 作用 |
|---|---|
| `index.html` | 首页：随机作品推荐、作品筛选、个人简介与联系方式 |
| `project.html?p=<id>` | 作品详情：介绍、职责、技术栈与体验链接 |
| `assets/data.js` | 全部作品数据与共用封面渲染，新增作品与荣誉状态改这里 |
| `assets/wall.js` | 首页随机推荐与分类筛选 |
| `assets/project.js` | 详情页渲染 |
| `assets/site.css` | 全站样式、响应式布局与减少动态效果支持 |
| `assets/images/` | 来自真实项目页面或项目仓库的封面素材 |

## 维护入口

首页的实习、赛事与源码目录保留在 `index.html`，关闭脚本也可阅读。项目详情和筛选由 `assets/data.js` 驱动。更新时同步检查项目 ID、源码可见性与团队授权，避免将方案写成成果。

## 新增作品

在 `assets/data.js` 的 `PROJECTS` 中增加记录。保持已有 `id` 不变，方便沿用详情链接。

- `category` 可选 `build`、`play`、`study`、`life`，分别对应 Agent 与工程、3D 与互动、数学建模、摄影与校园。
- `featured: true` 用于精选与随机推荐。保留至少两项精选，首屏使用 Wind Room。
- `status` 的可选值和中文标签在 `STATUS_LABEL`。区分实践、工具、原型、方案与笔记。
- `image` 是可选封面，缺省时使用 `mark`。仅放有权公开的素材，私人文档和内部系统不放外链。
- 详情页通过 `from` 保留分类，首页通过 `filter` 恢复筛选。无效项目编号显示全部目录。

## 本地预览

```bash
python3 -m http.server 8000
```

打开 `http://localhost:8000`。不要直接用 `file://` 验证完整行为，应通过本地 HTTP 服务检查首页、详情页与资源加载。
