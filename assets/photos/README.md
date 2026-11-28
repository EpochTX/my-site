# 添加生活照片 / Add Photos

## 中文说明

`assets/photos.js` 是全站统一的生活相册数据源：写入 `window.LIFE_PHOTOS` 的照片会**自动同步显示**在独立相册页 [`life.html`](../../life.html) 以及首页的「Life · 生活」标签页（`index.html#life`）。

所有图片均启用原生懒加载（`loading="lazy"`、`decoding="async"`）；首页只有在切换打开「Life」标签页后才会构建相册网格并按需加载图片，不影响首屏加载速度。

### 添加步骤

1. 将照片放入 `assets/photos/` 目录（推荐 **JPG** 或 **WebP** 格式，长边约 **1600px**，文件名区分大小写）。
2. 编辑 `assets/photos.js`，向 `window.LIFE_PHOTOS` 数组追加条目：

```js
window.LIFE_PHOTOS = [
  {
    src: 'assets/photos/weekend.webp', // 必填：相对站点根目录的路径（区分大小写）
    alt: '周末散步时的湖面',            // 中文图片替代文本（无障碍 & 加载失败提示）
    altEn: 'The lake on a weekend walk', // 英文图片替代文本
    caption: '周末散步',                // 中文图注
    captionEn: 'A weekend walk',       // 英文图注
    date: '2026.11',                   // 可选：拍摄日期或年月标签
    position: '50% 50%'                // 可选：CSS object-position 裁切焦点
  }
];
```

### 展示与交互说明

- **任意数量**：支持添加任意数量的照片，数组为空时自动展示设计好的留白状态。
- **双语回退**：未填写 `captionEn` 或 `altEn` 时，英文界面会自动回退显示原文，避免空白。
- **大图预览**：点击任意照片可打开灯箱查看大图，支持 `Esc` 关闭以及键盘切换。

---

## English Guide

`assets/photos.js` is the single source of truth for the photo gallery. Entries added to `window.LIFE_PHOTOS` appear **automatically** on both the standalone [`life.html`](../../life.html) page and the homepage **Life** tab (`index.html#life`).

All photos use native lazy loading (`loading="lazy"`, `decoding="async"`). On the homepage, the gallery grid is only built and fetched after the **Life** tab is opened, keeping initial page load fast.

### How to Add Photos

1. Upload images into `assets/photos/` (**JPG** or **WebP** recommended, ~**1600px** on the long edge; file paths are case-sensitive).
2. Register each photo in `assets/photos.js`:

```js
window.LIFE_PHOTOS = [
  {
    src: 'assets/photos/weekend.webp', // Required: case-sensitive path from site root
    alt: '周末散步时的湖面',            // Chinese alt text for accessibility
    altEn: 'The lake on a weekend walk', // English alt text
    caption: '周末散步',                // Chinese caption
    captionEn: 'A weekend walk',       // English caption
    date: '2026.11',                   // Optional: date label
    position: '50% 50%'                // Optional: CSS object-position focal point
  }
];
```

### Behavior Notes

- **Flexible count**: Add as many photos as you like. An empty array renders the designed empty state.
- **Bilingual fallback**: If `captionEn` or `altEn` is omitted, the English view falls back gracefully to the original Chinese text.
- **Lightbox**: Click any photo to open the full preview; press `Esc` to close.
