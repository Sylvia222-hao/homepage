# 郝馨雨 · Sylvia — 求职个人主页

**线上地址：https://sylvia222-hao.github.io/homepage/**

AI 产品方向的求职个人主页，中英双语单页长页，创意活力风设计。纯静态页面，无任何构建步骤、无外网依赖，双击即可打开，也可一键部署到 GitHub Pages。

## 本地使用

直接双击打开 `index.html` 即可（或 `python3 -m http.server` 本地起服务），无需安装任何东西。

## 功能

- 🌐 **中英双语**：右上角「EN / 中文」按钮一键切换，语言偏好保存在浏览器本地，刷新后自动保持。
- 📱 **响应式**：手机、平板、桌面均适配；小屏下导航收起为汉堡菜单。
- 🎨 **创意活力风**：奶油底色 + 珊瑚橙/青绿点缀、大圆角卡片、头像旋转虚线环与贴纸、滚动浮现动画。
- 📄 **简历下载**：页面多处「下载简历」按钮，打开 `assets/resume.pdf`（AI 产品方向定制版）。
- 🔗 **个人项目**：项目区展示「英文名生成器 Name·」卡片，链接到 [findyourenglishname.netlify.app](https://findyourenglishname.netlify.app/)。
- ♿ **无障碍**：语义化标签、键盘可操作、`prefers-reduced-motion` 下自动关闭动画。

## 文件结构

```
index.html        页面结构（中英双语节点，默认中文）
css/style.css     样式（设计变量 / 布局 / 响应式 / 动效）
js/app.js         双语词典与切换、移动端导航、滚动高亮、浮现动画
assets/photo.png  头像照片
assets/resume.pdf 简历 PDF（下载简历按钮指向此文件）
README.md         本文档
```

> 技术约束：为保证 `file://` 直接打开可用，未使用 ES Module 与 `fetch`，数据以全局对象内嵌在 `js/app.js`；字体使用系统字体栈，不依赖外网。

## 部署到 GitHub Pages

网站是纯静态文件，可部署到任意静态托管平台。GitHub Pages 步骤如下：

### 方式一：网页操作（推荐，无需命令行）

1. 在 GitHub 新建一个仓库（如 `xinyu-homepage`），把本目录下的所有文件上传到仓库根目录（可用网页端 Add files → Upload files 直接拖拽上传）。
2. 仓库 **Settings → Pages** → Source 选择 **Deploy from a branch** → 分支选 `main`，目录 `/ (root)`。
3. 点 Save，等待 1–2 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。

### 方式二：命令行

```bash
cd outputs
git init
git add .
git commit -m "init: personal homepage"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
# 然后到仓库 Settings → Pages 选择 main 分支 / (root) 部署
```

## 后续更新方法

- 改文字：直接编辑 `index.html`（中文默认文案）与 `js/app.js`（`I18N.zh` / `I18N.en` 双语词典）。
- 换头像：用高清原图替换 `assets/photo.png`（建议竖版、面部居中，圆角裁切会自动处理）。
- 换简历：用新 PDF 替换 `assets/resume.pdf`，文件名保持 `resume.pdf` 即可。
- 更新完 `git add . && git commit -m "update" && git push`，GitHub Pages 约 1 分钟内自动生效。
