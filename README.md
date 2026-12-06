# EpochTX · Personal Site

线上地址：<https://epochtxhub.com>

纯静态个人主页、项目目录、相册与浏览器工具站，支持浅色、深色与中英文实时切换。导航和主要按钮使用低着色的透明玻璃样式，标签透镜以 WebGL2 放大并折射下方文字。WebGL2 不可用时使用 CSS 选中态。GitHub Pages 直接托管仓库中的静态文件，无外部字体或图标 CDN 依赖。

## 页面结构

- `index.html`：两栏毛玻璃个人主页，含主页、项目与工具、经历、生活与关于五个视图。
- `projects.html`：公开项目目录，支持按分类筛选并直达线上演示、源码与 npm 包。
- `tools.html`：实用工具目录，区分站内自托管工具与外部生态应用。
- `liquid-glass/`：**流光工作台**，调光、构图、保存与放映镜头，并可导出 JPG。
- `ip.html`：**NET SIGHT** 网络工具，支持直连 IP 与公网出口 IP 对比、自定义 IP / 域名（Cloudflare DoH）查询、ASN/归属地解析及 OpenStreetMap 定位地图。
- `chouqian.html` / `cq.html`：**幸运抽签站**，支持列表抽签（去重 / 不重复池 / 批量抽取）、任意整数范围、是 / 否、权重抽签（实时概率分布预览）、快捷键及本地历史记录。
- `life.html` / `highlights.html`：生活相册与灯箱浏览，添加照片说明见 [`assets/photos/README.md`](assets/photos/README.md)。
- `panorama.html`：保留兼容访问路径（规范链接指向 `/`）。
- `404.html`：风格统一的双语自定义 404 页面，采用根相对路径适配任意嵌套 URL。

## 目录架构

```text
assets/
├── css/
│   ├── tokens.css      # 浅色 / 深色双主题色板、排版、液态玻璃与动效变量
│   ├── core.css        # 全局基础样式、无缝渐变背景、统一顶栏/抽屉、页脚、按钮与灯箱
│   ├── home.css        # 主页两栏名片与标签页视图样式
│   └── tools.css       # 项目/工具目录、相册、IP 查询、抽签与 404 样式
├── js/
│   ├── data.js         # 站点元数据、项目/工具清单、经历与完整中英双语字典
│   ├── icons.js        # 本地 Lucide SVG 图标子集（ISC 许可，见 assets/lucide-LICENSE）
│   ├── shell.js        # 统一运行时：中英切换、主题切换、共享顶栏/页脚渲染与 Toast
│   ├── liquid-glass.js # WebGL2 标签文字折射与选中态动效
│   ├── home.js         # 主页视图路由与懒加载相册
│   ├── directory.js    # 项目筛选与工具目录渲染
│   ├── album.js        # 统一生活相册与灯箱组件
│   ├── ip-tool.js      # NET SIGHT 无密钥 IP / 域名查询与地图定位
│   └── draw-tool.js    # 幸运抽签站核心逻辑与概率预览
├── photos.js           # 生活照片注册清单（window.LIFE_PHOTOS）
├── epochtx-cat.jpeg    # 地球小猫原图
├── avatar-640.webp     # 主页名片优化头像
├── avatar-256.webp     # 导航与小尺寸优化头像
├── favicon-32.png      # 站点图标
├── apple-touch-icon.png
└── og-card.png         # Open Graph 社交分享预览图
```

## 本地预览

```bash
python3 -m http.server 8000
```

在浏览器打开 `http://localhost:8000` 即可预览。

## 更新流光工作台

`glass-studio/` 是工作台源码。修改后用 Node.js 20.19+ 或 22.12+ 重新构建，并与生成的 `liquid-glass/` 一起提交。

```bash
cd glass-studio
npm ci
npm run build
```

玻璃组件来自 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass/tree/240f035e2157ef829b8855ea11abe10dda4d57c6)，源文件及 [MIT 许可](liquid-glass/LIQUID-GLASS-LICENSE.txt) 随站点发布。底图摄影来自 [Rodrigo Kammer](https://unsplash.com/photos/tw3kRlSKmHs)、[The Hunzai Lad](https://unsplash.com/photos/CBzNmAhOvVE) 和 [Oleksii Rozanov](https://unsplash.com/photos/_bN1UXyRSj0)。

## 品牌与联系

- 标识：地球小猫（`assets/epochtx-cat.jpeg`）
- 联系邮箱：`admin@epochtxhub.com`
- 图标授权：本地 Lucide 子集，详见 [`assets/lucide-LICENSE`](assets/lucide-LICENSE)
