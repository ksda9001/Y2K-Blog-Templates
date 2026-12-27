# Y2K-Blog-Templates · Y2K Blog Atlas

简体中文 · [English](README.en.md)

五套原创、布局明显不同的 1999–2005 风格个人博客。每套模板为独立的 HTML 文件：CSS 和 JavaScript 内联，示例文章在静态 HTML 中，无框架、构建工具、外部字体、CDN、追踪或音频资源。

[打开本地 / GitHub Pages 模板集](index.html)

| 模板 | 风格 | 文件 |
|---|---|---|
| Aqua Index | 流体蓝色塑料、镀铬、三栏门户 | [aqua.html](templates/aqua.html) |
| Desk 2004 | 桌面窗口、文件列表、任务栏 | [desktop.html](templates/desktop.html) |
| Null Signal | CRT 终端、霓虹线路、紧凑日志 | [terminal.html](templates/terminal.html) |
| Peach Byte | 粉彩纸张、手账、贴纸 | [diary.html](templates/diary.html) |
| Static Press | 杂志封面、粗标题、半色调、多栏 | [zine.html](templates/zine.html) |

模板集首页提供真实页面预览、独立打开、下载和源码复制。示例文章、作者、机构、日期均为虚构示例，不代表真实历史或记录。界面不会生成虚假的实时访客数、系统状态或读取任何账户数据。

## 本地预览

直接打开 `index.html` 或某个 HTML 即可浏览。源码一键复制需要通过 HTTP(S) 打开；本地启动：

```bash
python -m http.server 8000
```

打开 http://127.0.0.1:8000/ 。无需安装依赖。

## 作为个人博客使用

1. 从模板集下载任一 HTML，放在目标目录并改名为 `index.html`。
2. 修改 `<title>`、meta description、页头站名、作者及介绍，必要时按目标语言修改 `<html lang="...">`。
3. 编辑每条 `article[data-card]`（标题、日期、分类、摘要），并同步编辑对应的 `article[data-article]` 正文和 archive 列表。文章链接的 `href="#post-id"` 必须与正文的 `id="post-id"` 精确匹配且全站唯一；更新下一篇链接。
4. 分类按钮的 `data-tag-filter` 与条目的 `data-tag` 一致；新增或删除文章时同步调整它们。搜索在当前条目文字内运行，不访问外部索引。
5. 替换各模板中的 “Template gallery / Gallery” 链接（原相对路径 `../index.html` 用于本模板集）。不使用 Gallery 时可移除。
6. 修改 CSS 主题部分以定制配色、布局和造型；前面的通用基础样式负责交互与无障碍。保留跳至内容、可见键盘焦点、语义化正文和 `aria-live` 提示。
7. JS 通过 URL 哈希实现文章路由，支持浏览器前进、返回以及直接文章链接。禁用 JS 时仍可查看静态正文及链接；检索和过滤需要 JS。不包含后台、评论服务、统计、数据库或 CMS。

## GitHub Pages

静态文件放在发布分支的根目录（模板集结构不必更改）。仓库 Settings → Pages → Deploy from a branch，选择 `main` / `/(root)`。所有资源和文章链接使用相对路径或本页哈希，兼容项目子路径，无部署专用 base URL。将下载的单页作为另一站点使用时，替换其图库返回链接。

## 安全与复用

所有示例内容、CSS 图形和界面均为原创的虚构演示。不含第三方音频、图片或在线服务；用户自行配置域名、内容和发布设置。直接在源码中维护小型博客；大规模内容管理可将文章列表迁移到自己选定的静态生成器。

## Tests

从仓库根目录运行 `python tests/check_site.py` 以验证 HTML 和相对路径、文章/归档/分类对应关系。可选：安装 Node.js 后运行 `node tests/check_behavior.js`，检查模拟 DOM 中的路由及筛选行为。两者不替代真实浏览器布局测试。浏览器手动检查建议：在桌面/窄屏分别打开每个模板、搜索不存在的词、清除、选择分类、阅读文章、前进/返回。不会请求第三方站点。
