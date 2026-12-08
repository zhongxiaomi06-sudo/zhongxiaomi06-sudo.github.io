# 钟笑咪 · 做点好玩的

个人互动作品集，使用纯静态 HTML、CSS 和 JavaScript。

**Live → https://zhongxiaomi06-sudo.github.io**

## 文件结构

| 文件 | 作用 |
|---|---|
| `index.html` | 首页：随机作品推荐、作品筛选、个人简介与联系方式 |
| `project.html?p=<id>` | 作品详情：介绍、职责、技术栈与体验链接 |
| `assets/data.js` | 全部作品数据与共用封面渲染，新增作品改这里 |
| `assets/wall.js` | 首页随机推荐与分类筛选 |
| `assets/project.js` | 详情页渲染 |
| `assets/site.css` | 全站样式、响应式布局与减少动态效果支持 |
| `assets/images/` | 来自真实项目页面或项目仓库的封面素材 |

## 新增作品

在 `assets/data.js` 的 `PROJECTS` 中增加记录。`category` 使用 `play` 或 `build`，`status` 使用 `live`、`repo` 或 `doc`。有真实封面时设置 `image`；没有封面时会自动生成简洁的图形封面。

## 本地预览

```bash
python3 -m http.server 8000
```

打开 `http://localhost:8000`。不要直接用 `file://` 验证完整行为，应通过本地 HTTP 服务检查首页、详情页与资源加载。
