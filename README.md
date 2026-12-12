# Haolun Xu · Academic website

## 本地预览

解压后打开 `index.html` 即可浏览。项目是纯静态网站，无需安装依赖。请保留文件夹的相对路径。

如需在多个页面间预览本地编辑结果，可在这个目录运行以下命令。

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

用同一浏览器访问 [本地首页](http://127.0.0.1:8765/) 和 [本地编辑器](http://127.0.0.1:8765/admin.html)。结束后在终端按 Ctrl+C。

## 维护与发布

- 首页的布局在 `home.css`，共用的导航、字体与页脚在 `site.css`，内页样式在 `layout.css`。
- `data.js` 保存公开数据，`site.js` 在各自的栏目内显示数据。修改公开信息时，请同步更新相应 HTML 中的静态文本及元数据。幻灯片列表由 `slides.html` 维护。
- `photo.jpg` 为 1008 × 1120 的头肩照。替换图片时，请同步检查首页图片的宽高属性。研究兴趣插图位于 `assets/art/`，与原有条目 ID 1、2、3 对应。
- 本地编辑器沿用 `siteData_v7`。保存只影响当前浏览器和当前来源。旧域名、不同端口以及直接打开的文件可能使用独立的存储空间。使用无痕窗口可以查看不含个人草稿的页面。
- 编辑器没有服务器端账户或发布接口。源码中已去掉写死的口令。发布时保留 `.vercelignore`，使用其他静态托管方式时请排除 `admin.html`、`admin.js` 和 `admin.css`。
- 保留了原有域名、重定向、简历、幻灯片、原文链接和站内旧锚点。部署目录应直接包含 `index.html` 和 `assets/`。

原站 Research 页的无脚本版本有两处差异。第三篇 Working Paper 的报告记录少一场会议，博士论文题目也与开启脚本时不同。本次逐一保留了原有两种版本。日后如需统一，可在 `research.html` 和 `data.js` 中核对这两处。

## Preview and maintenance

Open `index.html` directly or run the local server command above. This static site has no build step. Use the same origin for the editor and the public pages when previewing drafts.

| Page | File | Contents |
| --- | --- | --- |
| Home | `index.html` | Profile, contact, research interests and education |
| Research | `research.html` | Working papers, publications, work in progress, dissertation and research projects |
| Paper Slides | `slides.html` | Presentations, paper links and downloads |
| Activities | `activities.html` | Conferences, talks, honors and awards |
| Publications | `publications.html` | Standalone journal article list |

Edit the public defaults in `data.js` and the corresponding HTML and metadata together. The original Research page has two existing differences between the HTML and JavaScript versions, covering the third working paper's presentation history and the dissertation topic. Both versions have been preserved.

The editor saves only in local browser storage under `siteData_v7`. It cannot publish changes. Exclude the three admin files from public deployments. The original custom domain and redirects remain in place.

## Adding a presentation

1. Place the PDF in `assets/slides/` with a descriptive ASCII filename.
2. Copy an existing `article.slide-item` in `slides.html`. Update the IDs, title, authors, presenters, source link, PDF links, page count and file size. Credit co-presenters separately from the paper authors.
3. Add a WebP thumbnail of the PDF title page and update the preview image path.
4. Update the page's structured `ItemList` and check its item count, positions and links.
