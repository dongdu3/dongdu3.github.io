# Dong Du · Academic Homepage

这是可直接上传至 `dongdu3/dongdu3.github.io` 的静态网站。Home、Publications、Group 为三个独立页面，不需要 Hexo、Node.js、npm 或任何构建步骤。

## 本地预览

直接双击根目录的 `index.html` 即可浏览新版的三个主页面。也可以在网站目录中运行：

```powershell
python -m http.server 8000
```

然后打开 [http://localhost:8000](http://localhost:8000)。开发完成后按 Ctrl+C 关闭服务器。

## 发布到 GitHub Pages

1. 将本目录中的文件和子目录放到 `dongdu3.github.io` 仓库的根目录，包括 `.nojekyll`。上传压缩包时，请先解压并上传里面的文件，不能只上传 ZIP，也不要额外套一层目录。
2. 提交并推送到现有 GitHub Pages 发布分支。本地仓库当前分支为 `master`；请以仓库 Settings → Pages 中实际选择的分支为准。
3. 如需配置发布，在仓库 Settings → Pages → Build and deployment 中选择 `Deploy from a branch`，选择存放这些文件的分支和 `/(root)`，保存。
4. 等待 Pages 部署成功后访问 [https://dongdu3.github.io/](https://dongdu3.github.io/)。如果仍显示旧版，请强制刷新浏览器缓存。

具体选项参见 [GitHub 官方发布说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。本次只修改本地文件，没有执行 GitHub 推送或线上部署。

## 日常维护

| 文件                        | 用途                                             |
| --------------------------- | ------------------------------------------------ |
| `index.html`              | 简介、联系方式、研究方向、经历、服务、基金与荣誉 |
| `publications/index.html` | 论文列表、作者、年份、会议信息与资源链接         |
| `group/index.html`        | 学生、校友和联系方式                             |
| `css/academic-v2.css`     | 三个主页面的统一样式与响应式布局                 |
| `js/academic.js`          | 论文搜索、年份导航高亮、图片放大                 |
| `publications/images/`    | 论文原图                                         |
| `attaches/Dong_Du_CV.pdf` | 简历，替换同名文件即可更新                       |
| `projects/`               | 原有项目独立页面及资源                           |

新增论文时，在对应 `.publication-year` 内复制一个 `<article class="publication">`，修改标题、作者、图片、链接和唯一的 `paper-*` ID。图片按钮的 `data-image` 与内部图片 `src` 应保持一致，`data-caption` 与 `aria-label` 应更新为新论文标题。新增年份时，同时添加左侧 `.year-nav` 的年份链接。年度数量、总数和搜索结果在启用 JavaScript 时自动计算；同步更新 HTML 中的默认数量，可使无脚本状态也显示准确。

图片使用 `width: 100%; height: auto` 按原比例完整展示，外框内边距为 0，不拉伸、不裁切科研内容。手机端为上下排列；平板、笔记本、桌面为适合可用空间的分栏布局。图片宽度在普通桌面为 245px，大屏为 280px，平板为 180–200px，手机最大为 280px；同步缩小图文间距以协调比例。图片点击后可放大，使用 Close、Esc 或点击弹窗外关闭。

## 内容兼容性

- 三个主页面的排版与内容使用本地 CSS、JavaScript 和系统字体；仅浏览量统计依赖外部不蒜子服务。关闭 JavaScript 仍可访问所有论文、信息和页面导航。
- 原 NerVE 项目页保留内容与布局；只修复了不存在的 favicon 路径。项目页原有外部资源依赖保留。
- 网站路径统一使用小写 `publications/`、`group/`。旧 Git 历史中同时存在首字母大写的目录记录；不要用大小写不一致的路径替换新版的链接。完整 ZIP 只含一套小写目录。
- 已检查 320、390、768、1024、1366、1920、2560、3840 像素宽度下三个主页面无横向溢出。建议使用当前版本的 Chrome、Edge、Firefox 或 Safari；本次实际浏览器检查使用 Chromium，未进行多浏览器或手机真机测试。

旧版 `css/index.css`、`js/main.js`、`fancybox/` 等文件仍保留，方便回退；新版三个主页面不再引用这些文件。

## 2026-11-28 排版调整

采用墨黑正文与暗红链接，移除多余装饰与卡片外框。栏目及研究方向简介统一使用首字母大写。CCF A/B/C 与中科院分区使用酒红色等宽字体、浅红底细边框突出；Highlight、Oral 使用暗红色衬线斜体。

正文为 16px，论文作者、会议与学生说明文字为 15px，论文标题为 20px。首页英文姓名桌面为 40px（原 60px），中文姓名为 24px（原约 33px）；手机端英文姓名为 34–36px、中文为 20–22px，职称为 18px。手机、笔记本与大屏使用一致的字号，不再随屏幕宽度自动放大。使用 rem 字号，保留浏览器缩放能力。页面宽度、图片及分栏仍随屏幕调整。

## 2026-12-08 浏览量计数

首页页脚新增 `Site Views`，使用灰色标签与暗红色等宽数字。它显示 Home、Publications、Group 三个主页面接入后的累计浏览次数（PV）；同一个人刷新或访问另一个主页面也会增加次数，不是独立访客人数。独立项目页尚未接入。

- 使用 [不蒜子官方服务](https://busuanzi.ibruce.info/)，无需账号、密钥、数据库或额外构建，可直接上传 GitHub Pages。浏览器会向该第三方发送统计请求。
- 仅在 `https://dongdu3.github.io` 下启用。直接打开本地 HTML、localhost 或本地 IP 预览时不请求统计服务，计数隐藏，以免混入测试流量。
- 数字由服务返回，不设虚构初始值，不能追溯接入前未记录的访问。若该域名以前用过同一服务，可能沿用已有累计值。
- 统计异步加载；脚本被拦截或请求失败时，计数保持隐藏，页面内容与导航正常使用。
- `js/site-counter.js` 控制生产域名与统计脚本，`css/site-counter.css` 控制首页计数样式。如以后启用自定义域名，需要更新脚本中的域名条件；更换域名也可能改变统计归属。
