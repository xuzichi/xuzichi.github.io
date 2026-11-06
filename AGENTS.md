# xuzichi.github.io — 项目说明（AI 助手工作指南）

个人 GitHub Pages 静态站点（<https://xuzichi.github.io/>），用纯 HTML/CSS/JS 托管了几个彼此独立的玩具项目。**无构建工具、无包管理器、无框架**（仅用 CDN 引入 Tailwind / FontAwesome / jQuery）。修改后直接 push 到 `main` 分支即自动部署，无需其他发布步骤。

## 目录结构与模块

```
index.html                      # 导航首页（跳转各项目入口）
blackmyth_wukong.html           # ① 黑神话悟空展票务监控页面
blackmyth_wukong.json           # ① Apifox API 集合导出（接口定义，仅供查阅）
BLACKMYTH_WUKONG.md             # ① 抢票平台设计文档（含 V1 监控系统实现说明）
mygo_avemujica2025.html         # ② 鸡狗对邦场贩数据展示页（~380KB，数据内嵌）
pintu.html                      # ⑤ 图片拼接工具（多图合并/对齐/导出）
zhengjianzhao.html              # ⑥ 国考/省考报名照片处理（规格裁切 + 压 KB + 导出）
cuowei-quant/                   # ⑦ 《错位的量化金融》读书镜像（12 章，预渲染 HTML）
  index.html                    # ⑦ 系列目录页
  ch01.html … ch12.html         # ⑦ 各章正文（已预渲染 KaTeX 公式）
  assets/style.css              # ⑦ 阅读页样式（无框架，含深色模式）
  assets/app.js                 # ⑦ 深色模式 / 阅读进度 / 目录高亮 / 代码复制 / 键盘翻页
JR/
  orangeSpeedCheck_v3.js        # ③ 赛博新干线测速 Tampermonkey 脚本
  CyberShinKansen.js            # ③ 赛博新干线表单自动填写脚本
oshi-tabi/                      # ④ 「推し旅」Bang Dream 10周年×JR东海活动页镜像
  bang-dream-10th/poppin_party/ # ④ 页面主体：index.html、certificate/、certificate_used/
  jsConfig/config.js            # ④ voistock API 配置（API_KEY / API_SECRET / API_SERVER）
  jsConfig/commonFunction.js    # ④ cookie 与通用工具函数
  css/ js/ jquery/ w3css/ vendor/ font/ icon/ img/ logo/ photo/ svg/ ui/ gtag/ ajax/  # ④ 静态资源
  view/event/bang-dream-10th/   # ④ 活动样式与图片（mygo/、poppin_party/ 两个乐队主题）
```

## 各模块要点

### ① 黑神话悟空展票务监控（blackmyth_wukong.html）
- 纯前端轮询监控 zhongzhiyou.cn 票务接口（无需鉴权），Tailwind CDN 样式。
- 数据流：`/product/month/priceList?month=&scenicProductId=` 拿到可售日期 → 遍历 enabled 日期 id → `/product/getSessionList/{dayId}` 拿各时段库存。
- 默认每 60s 轮询，页面可调频率、勾选产品类型（10396/10397）。产品 id 范围 10396-10399（全价/半价/儿童/老人）。
- 扩展思路（详见 `BLACKMYTH_WUKONG.md`）：监听模式 + 集中抢票模式 + 持久化 + 表单输入。

### ② 鸡狗场贩数据展示（mygo_avemujica2025.html）
- 单文件数据快照页，**内嵌 JSON 数据截止于 2025/04/29 08:47:00**，更新数据时同步修改表格底部的截止时间文案。
- 数据含 Authentication 登录凭据（faker 账号），属公开占位，勿复用。

### ③ JR/ Tampermonkey 脚本（赛博新干线）
- `orangeSpeedCheck_v3.js`：测速后满足条件（时间/速度/区域/方向）时自动开启问卷，`import orangeModule from "/js/orangeModule.js"` —— **orangeModule.js 不在仓库内**（托管于外部站点），改脚本时注意别破坏其调用契约（`getRideHistoryFromOrange()` 返回 `{data:{ride_histories:[...]}}`）。
- `CyberShinKansen.js`：`@match https://oshi-tabi.voistock.com/bang-dream-10th/voice/*`，依赖 jQuery，document-start 注入。
- 测试方式：在浏览器 Tampermonkey 中直接加载本地文件验证，仓库内无测试设施。

### ④ oshi-tabi/ 活动页镜像
- 从 oshi-tabi.voistock.com 复刻的静态资源，本地可直接打开，HTML 内资源路径为**根绝对路径**（如 `/oshi-tabi/css/style.css`），部署在 GitHub Pages 根路径下可用；若要部署到子路径需全局改写。
- `jsConfig/config.js` 中 `API_KEY` / `API_SECRET` 为仓库既有内容（镜像自带），属敏感凭据：**不要新增、更换或外泄更多凭据**；改动时保持 `DEV=false`、`devmode=""` 的线上模式。
- poppin_party 下 `certificate/`（证书生成）与 `certificate_used/`（已用证书）是两个独立页面，链接回跳逻辑曾出过 bug（见提交 24342b8）。

### ⑤ 图片拼接（pintu.html）
- 点击/拖拽/粘贴多图 → 横/纵拼接 → 导出 PNG/JPG/WebP；合并预览按长边 900px 缩放绘制。
- 脚本内所有监听器回调必须写成箭头函数：直接传后面 `const` 声明的函数引用会触发 TDZ，整段脚本初始化中断（见提交 f6f77c1）。

### ⑥ 国考/省考报名照片处理（zhengjianzhao.html）
- **只做格式处理**：按规格裁切（比例锁定，不拉伸）→ 精确输出像素 → JPEG 质量二分压到目标 KB 区间 → 写入 300 DPI → 下载；不做抠图/换底色（曾计划加，已按需求砍掉）。
- 规格预设（国考/江苏/福建/广东等/通用尺寸/自定义）均为**常见口径**，页面已标注「以本省公告为准」。国考官方口径：蓝底或白底、JPG、宽≥295、高≥413，官方照片处理工具保存后约 10KB，且**禁止放大不达标照片**（体检报告会因此报警）。
- 自动构图靠 YCbCr 肤色最大连通域估算头顶/下巴，仅用于摆放裁切框；识别失败则铺满居中。
- 工作副本长边限制 2400px 省内存，「源图清晰度」检查用 `crop.w / workScale` 换算回原图像素，避免误报放大。

### ⑦ 错位的量化金融读书镜像（cuowei-quant/）
- 知乎作者「栀染」的量化专栏全 12 章镜像，原文托管于 zhuanlan.zhihu.com（作者主页 <https://www.zhihu.com/people/ysrlxfu>），页脚保留原文链接，文责与版权归原作者。
- **预渲染静态页**：本地用 jsdom + Turndown + KaTeX 把 Markdown 转成 HTML 后提交，仓库里不跑任何构建。增删章节或改模板要重新生成后再推，别在 HTML 上手改正文。
- 公式在生成阶段就渲染成 KaTeX HTML，页面只额外从 jsDelivr 引入 KaTeX 的 CSS；highlight.js 也从 CDN 加载，语言在浏览器端自动识别（知乎导出的代码块语言标记一律是 `text`）。
- 功能：深色模式（localStorage 记忆）、阅读进度条、右侧目录 scrollspy、代码块复制按钮、`←`/`→` 键盘翻章。
- 章节间导航（`ch01 → ch12`）由生成脚本按章节号自动生成；章节号与标题即文件名，重命名前先看 `index.html` 里的卡片列表。
- Markdown 源文件不入库，保留在本地 `D:/Code/错位的量化金融/`。

## 约定与注意事项

- **提交信息**：沿用仓库现有风格 —— Conventional Commits 前缀（`feat:` / `fix:` / `style:` / `update:`），中英混合描述，单行简洁即可。
- **语言**：页面注释与文档用中文；oshi-tabi 页面文案保留日文原样，不要翻译。
- **时间敏感数据**：票务库存、场贩数据均为历史快照，更新时务必标注/同步截止时间。
- **敏感信息**：黑神话页面监控接口虽无需鉴权，但若后续加抢票功能需要 Authorization 头，**不要硬编码真实凭据进仓库**。
- **不要动第三方依赖**：oshi-tabi/jquery、w3css、vendor 等是从上游站点原样拉取的，除非必要否则不修改、不升级。
- 仓库曾使用 CNAME（已删除），域名相关变更需谨慎。

## 快速操作

- 本地预览：直接用浏览器打开 HTML 文件即可（oshi-tabi 用 `python -m http.server` 起本地服务效果更好）。
- 发布：`git add -A && git commit -m "update: 说明" && git push origin main`，GitHub Pages 自动部署。
- 端到端测试：仓库外的 `~/pintu-test/`（puppeteer-core + pngjs）——`node test-pintu.js`、`node test-zhengjianzhao.js`，页面内可直接读顶层 `const` 变量（如 `state`、`images`）当状态探针。

## 故障排障：站点 404 / 部署卡住

- 现象：`pages build and deployment` 的 deploy 阶段报 `Deployment failed, try again later`，随后站点 404、Pages 状态一直卡在 `building`（曾发生在 2026-07 删除 CNAME 后）。
- 原因：GitHub 侧临时部署失败，且构建状态未自动恢复；超一个月的失败 run 无法用 `gh run rerun` 重跑。
- 修复：往 `main` 推任意新提交（如空提交或文档改动）触发一次全新构建即可，无需改动任何配置。
- 验证：`curl -I https://xuzichi.github.io/` 应返回 200；`gh api repos/xuzichi/xuzichi.github.io/pages/builds/latest` 状态应为 `built`。
