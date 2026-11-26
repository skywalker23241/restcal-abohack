# AGENT.md

本文件为 AI 编码助手在「休历 · RestCal」仓库中工作提供项目上下文、架构约定、硬性约束与验证流程。

---

## 1. 项目概览

**休历（RestCal）** 是一个面向中国职场人的本地优先（Local-First）请假、出勤、工资与个税核算、节假日火车票/机票提醒及习惯打卡日历工具。

- **核心原则**：纯前端、**零前端构建步骤、零运行时外部框架依赖**（原生 HTML / CSS / JavaScript），数据默认存储在客户端 `localStorage`。
- **三端发布形态**（共用 `public/` 静态前端代码）：
  1. **Web / PWA**：直接发布 `public/`，线上部署在 Netlify（配合 `netlify/functions/` 同源代理）；本地开发由 `server.js` 提供服务。
  2. **Windows 桌面版**：Electron 33（`desktop/main.js` + `desktop/preload.js`），通过自定义特权协议 `app://xiuli/` 加载 `public/`，支持 `restcal://day/YYYY-MM-DD` 深链、系统 `.ics` 联动、`mailto:` 邮件以及 Google Calendar 单向增量同步。
  3. **Android APK**：Capacitor 6（`capacitor.config.ts` + `android/`），通过 `scripts/build-android-web.cjs` 将 `public/` 加工输出到 `mobile/` 后打包。

---

## 2. 目录结构与关键文件

```text
.
├── public/                        # 唯一前端源码与发布根目录（Web/Electron/Android 共用）
│   ├── index.html                 # 中英文介绍落地页
│   ├── app.html                   # 单页应用主入口（定义 script 加载顺序）
│   ├── privacy.html               # 隐私说明页
│   ├── manifest.webmanifest       # PWA 清单
│   ├── sw.js                      # Service Worker（含 CACHE_VERSION 与 PRECACHE）
│   └── assets/
│       ├── css/                   # styles.css, themes.css, scrollbars.css, hero-annotations.css
│       ├── js/                    # 独立纯计算/纯数据模块（不读 DOM/全局状态，可直接 Node 测试）
│       │   ├── payroll.js         # 工资、扣薪比例与个税累计预扣纯计算
│       │   ├── ics-exporter.js    # RFC 5545 iCalendar 导出器
│       │   ├── calendar-years.js  # 由 chinese-days/years/*.json 生成的离线日历数据包
│       │   ├── railway-stations.js / airports.js
│       │   ├── app-i18n-v1.4.9.js # 中→英精确匹配词典与 DOM 观察器
│       │   ├── onboarding.js / product-tour.js / hero-carousel.js
│       │   └── app/               # 主应用分片（按固定顺序以传统 <script> 加载）
│       │       ├── shell.js       # init(), 主题, 遮罩与滚动锁, 视图切换
│       │       ├── form-controls.js
│       │       ├── events.js
│       │       ├── calendar-view.js
│       │       ├── stats.js
│       │       ├── day-modal.js
│       │       ├── search.js
│       │       ├── integrations.js
│       │       ├── reports.js
│       │       ├── settings-sync.js
│       │       ├── calendar-data.js
│       │       ├── core.js
│       │       ├── ticket-routes.js
│       │       └── bootstrap.js   # 必须最后加载：全部顶层常量/状态/els/启动调用
│       └── vendor/
│           ├── chinese-days/      # 2004–2026 法定节假日、调休与农历数据
│           └── phosphor/          # 本地 Phosphor Icon 字体（regular & fill）
├── shared/                        # 三端共用的 Node 配置（必须保持 CommonJS）
│   ├── webdav-policy.js           # WebDAV 代理校验与白名单策略
│   └── quote-sources.js           # 每日一言上游配置
├── netlify/functions/             # 线上同源代理（/__webdav, /__quote）
├── desktop/                       # Electron 主进程、preload、WebDAV 与 Google Calendar 同步
├── android/                       # Capacitor Android 工程（含 WebDavPlugin.java, CalendarPlugin.java, MainActivity.java）
├── scripts/                       # 构建、截图与自动化校验/测试脚本
│   ├── lib/dev-server.js          # 本地校验脚本共用的随机空闲端口服务启动器
│   ├── test-*.js                  # 零依赖 Node 单元测试
│   └── verify-*.js                # 结构、数据、服务与 Electron UI 专项校验
├── server.js                      # 本地开发静态服务器（含 /__webdav 与 /__quote 代理）
├── netlify.toml                   # Netlify 构建、/app 重写与缓存头配置
└── capacitor.config.ts            # Capacitor 配置（webDir: "mobile"）
```

**生成物目录（勿手动修改，已列入 `.gitignore`）：**
- `mobile/`：由 `scripts/build-android-web.cjs` 从 `public/` 自动生成（仅把 `<html lang="zh-CN">` 替换为 `<html class="android-shell" lang="zh-CN">` 并把 `app.html` 写入 `index.html`）。
- `dist/`：Electron Builder 打包输出目录。
- `scripts/shots/`：截图与视觉回归临时输出目录。

---

## 3. 架构约定与硬性约束（踩坑清单）

### 3.1 传统 `<script>` 模块与加载顺序（`public/assets/js/app/`）
- 项目无构建工具，主脚本分片**不是 ES Module**，而是 `public/app.html` 末尾按顺序引入的传统 `<script>`，顶层 `function`/`const`/`let` 共享同一个全局词法作用域。
- **只声明不执行原则**：除 `bootstrap.js` 外，其余 `app/*.js` 文件**只能包含函数声明**，不得有立即执行的顶层语句或模块级变量初始化。
- **`bootstrap.js` 必须最后加载**：所有顶层常量、状态变量、`els` 引用以及最后的 `init()` 调用集中在 `public/assets/js/app/bootstrap.js`，否则会触发 TDZ（暂时性死区）报错。
- **新增脚本/样式必须同步三处**：
  1. `public/app.html`（或 `public/index.html`）中的 `<script>` / `<link>` 标签
  2. `public/sw.js` 的 `PRECACHE` 数组（`verify:structure` 会强制检查，漏加会报错）
  3. `CONTRIBUTING.md` 的加载顺序说明

### 3.2 Service Worker 与缓存版本门禁
- **修改 `public/` 下除 `public/sw.js` 之外的任何文件后，必须递增 `public/sw.js` 顶部的 `CACHE_VERSION`**（约定格式：`<版本号>-<本次改动的短名>`，如 `v2.3.1-footer-paper-art`）。
- CI 与 `npm run verify` 会运行 `scripts/verify-cache-version.js` 对比基点提交；若 `public/` 有变动而 `CACHE_VERSION` 未变化，校验会直接失败。

### 3.3 `shared/` 必须保持 CommonJS
- `shared/webdav-policy.js` 与 `shared/quote-sources.js` 被 `server.js`（CJS）、`desktop/`（Electron 33 内置 Node 20，`require()` 无法加载 ESM）以及 `netlify/functions/*.mjs`（ESM 可直接 `import` CJS）共同引用。
- **严禁将 `shared/` 改为 ESM**。
- 修改 WebDAV 允许的方法、请求头或主机白名单规则时，**只修改 `shared/webdav-policy.js`**，不要在 `server.js`、`desktop/webdav.js` 或 `netlify/functions/webdav.mjs` 中另写规则。公网入口（Netlify）使用 `publicPolicy()`（强制 HTTPS + `WEBDAV_ALLOWED_HOSTS` 白名单，默认仅 `dav.jianguoyun.com`），本机入口使用 `LOOPBACK_POLICY`。

### 3.4 日历数据与本地日期规范
- 离线节假日数据位于 `public/assets/vendor/chinese-days/years/*.json`。新增年份 JSON 后，运行 `npm run build:calendar` 重新生成 `public/assets/js/calendar-years.js`。
- `public/assets/js/app/bootstrap.js` 中的兜底常量 `HOLIDAY_DATA` 必须与 `calendar-years.js` 保持一致（由 `verify:calendar-data` 校验）。
- **日期格式化必须使用本地时间**（如 `core.js` 中的 `toISO()`），严禁对本地日期对象调用 `.toISOString().slice(0, 10)`（在 UTC+8 下会整体偏差一天）。

### 3.5 i18n 英文翻译机制
- 英文切换通过 `public/assets/js/app-i18n-v1.4.9.js` 对**中文原文精确匹配**完成（使用 ` · ` 分隔的复合字符串会自动按段拆分翻译，无需为每种组合写规则）。
- **修改或新增任何中文 UI 文案（文本、`title`、`aria-label`、`placeholder`）时，必须同步更新 `app-i18n-v1.4.9.js` 词典**，否则英文模式会静默退回中文。
- 改完文案后请运行 `npm run verify:i18n`，它会在 Electron 中切换到英文并展开主要视图与弹窗，扫描 DOM 中的漏翻汉字。

### 3.6 图标、无障碍与 UI 约束
- **禁止内联 `<svg>`**：`public/app.html` 和 `public/index.html` 中不允许出现 `<svg>` 标签（`verify:structure` 会拦截）。所有 UI 图标必须使用本地 Phosphor Icon 字体（`<i class="ph ... icon"></i>` 或 `ph-fill`）。
- **图标按钮必填属性**：`app.html` 中所有带 `.icon-only` 的 `<button>` 必须同时具备 `aria-label="..."`、`title="..."` 以及本地 Phosphor `<i class="ph... icon">` 子元素。
- **四套主题与双模式**：`styles.css` 与 `themes.css` 需同时兼容 `light` / `dark` 与四套配色（`paper`、`forest`、`ocean`、`plum`），并兼顾桌面端与移动端响应式布局（无横向溢出）。
- **双语 README**：`README.md` 与 `README.en.md` 需保持互相跳转链接且内部相对文件引用有效（由 `verify:structure` 校验）。

### 3.7 跨平台能力桥接约定
前端在 `public/assets/js/app/` 中按以下优先级调用原生或代理能力，改动接口签名时需同步检查对应端实现：
- **WebDAV**：`window.xiuliDav?.request`（Electron） → `window.Capacitor?.Plugins?.WebDav?.request`（Android） → `POST /__webdav` 带 `X-Xiuli-Proxy: 1` 请求头（Web / 本地 `server.js`）。
- **系统日历写入与深链**：`window.Capacitor?.Plugins?.Calendar?.addEvent`（Android） → `window.xiuliCalendar?.addEvent`（Electron 写临时 `.ics` 调系统默认日历） → 浏览器下载单事件 `.ics`。深链格式为 `restcal://day/YYYY-MM-DD`（原生）与 `?date=YYYY-MM-DD`（Web）。
- **邮件与 Google 日历**：`window.xiuliMail?.compose`；`window.xiuliGoogleCalendar`（仅桌面端可用，OAuth PKCE + `safeStorage` 加密存储，限定 `calendar.app.created` 次级日历单向同步）。
- **每日一言**：`GET /__quote?lang=zh|en`（本地 `server.js` 与线上 Netlify Function 共用 `shared/quote-sources.js`），离线或失败时回退内置语料。

### 3.8 本地校验脚本开发规范
- 若需编写新的基于本地服务器的验证或截图脚本，**必须复用 `scripts/lib/dev-server.js` 的 `startDevServer()`**（自动申请空闲端口并通过 `manifest.webmanifest` 哨兵校验服务属于当前工作区），严禁在测试脚本中写死 `8765` 端口。

---

## 4. 常用命令与验证门禁

### 开发与预览
```bash
npm run serve            # 启动本地静态与代理服务器（http://127.0.0.1:8765/，app 在 /app.html 或 /app）
npm start                # 启动 Electron 桌面端窗口（需先 npm install）
npm run build:calendar   # 从 public/assets/vendor/chinese-days/years/*.json 重新生成 calendar-years.js
```

### 自动化验证（零外部依赖，与 CI `.github/workflows/verify.yml` 一致）
在提交任何改动前，务必运行：
```bash
npm run verify
```
该命令依次执行：
1. `npm run verify:structure` — 校验 `index.html`、`app.html`、`README*.md`、`manifest.webmanifest`、`sw.js` `PRECACHE` 完整性、无内联 SVG 及 `.icon-only` 无障碍属性。
2. `npm run verify:calendar-data` — 校验 `bootstrap.js` 的 `HOLIDAY_DATA` 与 `calendar-years.js` 一致。
3. `npm run verify:server` — 启动 `server.js` 校验路由、MIME Type 及根目录越界防护（如 `/package.json` 返回 404）。
4. `npm test` — 运行纯 Node 单元测试：
   - `scripts/test-ics.js`（iCalendar 导出）
   - `scripts/test-payroll.js`（工资与个税计算）
   - `scripts/test-google-sync.js`（Google 日历同步逻辑）
   - `scripts/test-webdav-policy.js`（WebDAV 代理策略）
5. `npm run verify:cache-version` — 检查 `public/` 改动是否伴随 `public/sw.js` `CACHE_VERSION` 递增（默认对比 `origin/main`，可传入 `<baseRef>`）。

### Electron UI / 集成专项检查（需先 `npm install`，本地图形/渲染改动时运行）
```bash
npm run verify:i18n          # 英文模式全界面漏翻扫描
npm run verify:mobile        # 移动端布局与溢出检查
npm run verify:themes        # 四套配色 × 深浅模式检查
npm run verify:overview      # 首页快捷概览模块检查
npm run verify:calendar      # 日历视图与交互集成检查
npm run verify:ticket-routes # 车站/机场与分段路线检查
npm run verify:scrollbars    # 滚动条样式检查
npm run verify:buttons       # 按钮样式与状态检查
npm run verify:desk-calendar # 桌面端日视图台历检查
npm run verify:integrations  # Google 日历 / 邮件 / 联动集成检查
```

### 打包发布
```bash
npm run dist             # 打包 Windows portable / setup / zip 到 dist/
npm run build:android    # 生成 mobile/、cap sync android 并构建 Debug APK（需 JDK 17 + Android SDK）
```
> 注意：勿将 `dist/`、`mobile/`、`scripts/shots/` 或构建产生的 `.exe` / `.apk` / `.zip` 提交到 Git；`releases/` 仅保留 `RELEASE_NOTES-*.md` 与 `SHA256SUMS-*.txt`。
