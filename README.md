# DSH 软件工坊 · 软件收录站

一个纯静态的软件展示站，用来收录自己做的软件。第一个是 **C++ 视频学习**。

没有框架、没有构建步骤、没有依赖——三个文件（`index.html` + `assets/style.css` + `assets/app.js`）加一个数据文件，扔到任何静态托管上就能跑。

---

## 本地预览

直接双击 `index.html` 就能看（数据做成了 JS 变量，不受 `file://` 的 fetch 限制）。

想用本地服务器也行：

```bash
# 任选一个
python -m http.server 8080
npx serve .
```

然后打开 <http://localhost:8080>。

---

## 加一个新软件

**只需要改一个文件**：`assets/data/softwares.js`。

在 `softwares` 数组里加一条：

```js
{
  "id": "your-app",                    // 唯一 id，也是链接锚点 #/your-app
  "name": "软件名",
  "englishName": "YourApp",
  "subtitle": "一句话说清它是什么",
  "version": "1.0.0",
  "updated": "2026-11-20",
  "status": "released",
  "statusText": "已发布",
  "platforms": ["Windows"],
  "tags": ["标签1", "标签2"],
  "icon": "assets/img/your-app/icon.png",
  "intro": "一段完整介绍",
  "highlights": [{ "value": "10", "label": "个功能" }],
  "screenshots": [{ "src": "assets/img/your-app/shot1.png", "caption": "说明" }],
  "features": [{ "title": "特性名", "desc": "特性描述" }],
  "requirements": [{ "label": "操作系统", "value": "Windows 10 / 11" }],
  "downloads": [
    { "label": "Windows 安装包", "url": "https://...", "size": "12 MB", "note": "补充说明" }
  ],
  "changelog": [{ "version": "1.0.0", "date": "2026-11-20", "items": ["初始版本"] }],
  "known": ["已知问题"]
}
```

然后把图片放进 `assets/img/your-app/`。刷新页面就出现了，**不用改任何代码**。

> 首页的统计数字（款数、课程数）目前在 `assets/app.js` 的 `renderHome()` 里写死，
> 加软件后记得把「款软件」那个数字改成 `DATA.softwares.length`（其实已经是了），
> 但「节课 / 道练习题」是本项目特有的，换软件后可以删掉那两项。

---

## 部署：网站放哪、大文件放哪

这是两件事，**必须分开**：静态托管对单文件大小限制很严（Cloudflare Pages 25 MB、GitHub Pages 100 MB），
而安装包有 230–266 MB。

### 推荐组合（零成本）

| 用途 | 服务 | 说明 |
| --- | --- | --- |
| 网站 | **Cloudflare Pages** | 免费、全球 CDN、自动 HTTPS、支持自定义域名 |
| 安装包 | **GitHub Releases** | 单文件上限 2 GB，免费，下载页自带版本管理 |

**Cloudflare Pages 部署步骤**（大概 5 分钟）：

1. 把整个 `software-site` 目录传到 GitHub 仓库
2. 登录 Cloudflare → Workers & Pages → Create → Pages → Connect to Git
3. 选仓库，构建命令**留空**，输出目录填 `/`（纯静态，无需构建）
4. Deploy，拿到 `xxx.pages.dev` 域名
5. 想用自己的域名：Pages → Custom domains → 添加（域名 DNS 托管在 Cloudflare 即可）

**安装包放 GitHub Releases**：

1. 仓库 → Releases → Draft a new release
2. 填版本号 `v2.0.0`，把 `CppVideoLearner-Setup-2.0.0.exe` 拖进去上传
3. 发布后右键下载链接 → 复制链接地址
4. 把链接填回 `softwares.js` 里对应 download 的 `url`

### 其他可选

| 场景 | 方案 | 备注 |
| --- | --- | --- |
| 国内访问要快 | 阿里云 OSS + CDN | 需要**备案**的域名，有流量费 |
| 有 VPS | Nginx 直接托管整个目录 | 文件也放一起，需要备案（国内） |
| 只想最快上线 | Vercel / Netlify 拖拽上传 | 和 Cloudflare Pages 类似 |
| 安装包另外放 | 阿里云 OSS / 腾讯云 COS / Cloudflare R2 | R2 有 10 GB 免费存储且无出口流量费 |

### 关于备案

- 域名指向**国内**服务器（阿里云、腾讯云等大陆机房）→ **必须 ICP 备案**，个人备案通常 1–2 周
- 域名指向**海外**服务（Cloudflare / Vercel / GitHub Pages）→ **不需要备案**
- 用免费二级域名（`xxx.pages.dev`、`xxx.vercel.app`）→ 也不需要备案，只是域名不好看

如果暂时不想折腾域名和备案，直接上线到 `xxx.pages.dev` 是最省事的路。

---

## 目录结构

```
software-site/
├─ index.html                  页面骨架
├─ assets/
│  ├─ style.css                全部样式
│  ├─ app.js                   渲染逻辑 + hash 路由（不用改）
│  ├─ data/
│  │  └─ softwares.js          ★ 唯一需要维护的数据文件
│  └─ img/
│     └─ cpp-video-learner/    图标与截图
└─ .tmp/                       本地截图临时文件（可删）
```

---

## 路由

| 地址 | 页面 |
| --- | --- |
| `#/` 或留空 | 首页（软件列表） |
| `#/cpp-video-learner` | 某个软件的详情页 |
| `#about` | 关于 |

---

## 待办

- [ ] 把 `downloads` 里的 `url` 换成真实下载地址（现在点了会提示"还没配置"）
- [ ] 填 `site.contact` 的邮箱 / GitHub
- [ ] 决定部署平台并上线
- [ ] 有了第二个软件后，把首页 Hero 的统计数字改成通用的
