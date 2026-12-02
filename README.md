# 茶语 · 喝茶小程序

一个介绍茶叶品种与茶文化的小程序，基于 **Vue 3 + TypeScript + UniApp** 构建，可一键编译到微信小程序、H5 等多个平台。

> 项目需求详见 [`docs/需求文档.md`](docs/需求文档.md)。

---

## ✨ 功能概览

- **首页**
  - 顶部搜索栏
  - Banner：今日推荐（节气茶 / 新品 / 活动）
  - 快捷入口：识茶 / 泡茶 / 茶礼 / 日记
  - 今日宜饮：根据当前节气动态推荐茶品（如「小暑 · 推荐安吉白茶」）
  - 猜你喜欢：基于口味画像推荐
  - 茶文化精选：《陆羽与茶经》《潮汕工夫茶 21 式》
- **识茶**：按分类筛选茶叶，卡片展示产地、适宜节气、冲泡水温、价格等信息
- **学院**：茶文化内容（占位，待完善）
- **我的**：个人中心（占位，待完善）
- **底部导航栏**：首页 | 识茶 | 学院 | 我的（微信原生 TabBar + 图标）

---

## 🛠 技术栈

| 类别 | 选型 |
|------|------|
| 框架 | [Vue 3](https://vuejs.org/)（`<script setup>`） |
| 语言 | TypeScript |
| 跨端 | [UniApp](https://uniapp.dcloud.net.cn/)（Vue3 + Vite 版 `vite-plugin-uni`） |
| 构建 | Vite |
| 样式 | SCSS（需 `sass` 依赖） |

---

## 📁 目录结构

```
my-tea/                        # 项目根（仅编排脚本，前后端各自管理依赖）
├── web/                       # 前端 uni-app
│   ├── src/
│   │   ├── components/        # 通用组件（搜索栏、Banner、快捷入口、茶卡片等）
│   │   ├── pages/             # 页面（index/identify/academy/mine + 子页）
│   │   ├── static/tabbar/     # 底部导航栏图标（png）
│   │   ├── types/             # TS 类型定义
│   │   ├── data/              # Mock 数据（茶品、Banner、文化文章等）
│   │   ├── utils/             # 工具函数（节气计算、路由跳转）
│   │   ├── App.vue
│   │   ├── main.ts
│   │   ├── pages.json         # 页面路由 + 原生 TabBar 配置
│   │   ├── manifest.json
│   │   └── uni.scss
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
├── server/                    # 后端 NestJS + Prisma + PostgreSQL
│   ├── src/                   # 模块：auth/tea/home/search/content/user/gift
│   ├── prisma/                # schema + migrations + seed
│   └── package.json
├── docs/
│   ├── 需求文档.md
│   └── 接口文档.md            # API 接口清单
├── package.json               # 根编排脚本（前后端各自管理依赖）
└── README.md
```

---

## 🚀 快速开始

### 1. 安装依赖

```bash
# 前端（npm）
cd web && npm install

# 后端（pnpm）
cd ../server && pnpm install && pnpm prisma:generate
```

> 注意：UniApp 模板使用了 SCSS，已通过 `sass` 依赖支持，无需额外配置。

### 2. 本地开发

根目录提供统一编排脚本，也可进各子包单独运行：

```bash
# 根目录执行
npm run dev:mp        # 微信小程序（前端）
npm run dev:h5        # H5（前端）
npm run dev:app       # App（前端）
npm run dev:api       # 后端 API
```

### 3. 生产构建

```bash
npm run build:mp      # 微信小程序产物（web/dist/build/mp-weixin）
npm run build:h5      # H5 产物（web/dist/build/h5）
npm run build:api     # 后端产物（server/dist）
```

### 4. 类型检查

```bash
npm run type-check
```

---

## 📱 在微信开发者工具中预览

UniApp 源码（`web/src/`）**不能直接**被微信开发者工具识别，必须先编译成小程序代码：

1. 运行 `npm run dev:mp` 或 `npm run build:mp`，产物会生成在 `web/dist/` 下：
   - 开发模式：`web/dist/dev/mp-weixin/`（改动自动热更新）
   - 生产模式：`web/dist/build/mp-weixin/`（压缩、精简）
2. 微信开发者工具 → **项目 → 导入项目**，目录选择 **`web/dist/dev/mp-weixin`**（或 `web/dist/build/mp-weixin`）。
3. AppID 填测试号或你自己的 AppID，点击「确定」。
4. 导入后点一次「编译」，即可在模拟器中预览。

> ⚠️ **关键点**：永远让开发者工具指向 `web/dist/` 下的产物目录，不要直接指向 `web/src/`。

### 接口联调

前端已接入后端 API（`web/src/api/` + `web/src/utils/request.ts`），接口失败时自动降级到 `web/src/data/teas.ts` 的 Mock 数据。

- 接口地址配置在 `web/src/config.ts` 的 `API_BASE_URL`，默认 `http://localhost:3000/api/v1`
- 微信开发者工具需勾选：**详情 → 本地设置 → 不校验合法域名**
- 真机调试（手机与电脑不同机）：把 `API_BASE_URL` 改成电脑局域网 IP，如 `http://192.168.1.10:3000/api/v1`
- 后端需先启动：`npm run dev:api`

当前仅接入**无需鉴权**的接口（首页、识茶、搜索、详情、学院、文化）。用户相关接口（日记/收藏/画像）待接入登录后再开放。

---

## 🧭 底部导航栏（TabBar）

- 采用**微信原生 TabBar**（`pages.json` 中 `tabBar.custom: false`），由微信自身绘制，稳定可靠。
- 四个入口：`首页 | 识茶 | 学院 | 我的`，图标位于 `web/src/static/tabbar/`（未选中灰 / 选中绿两套）。
- 早期曾尝试自定义 TabBar（`custom: true`），但在开发者工具中渲染不稳定，已切换为原生方案。

---

## 📝 Git 规范

- 仓库已忽略：`node_modules/`、`dist/`、`unpackage/`、`.workbuddy/`、`.env`、`project.private.config.json` 等。
- 依赖通过 `package.json` + `package-lock.json` 还原，**不要**将 `node_modules` 提交进仓库。
- 远程仓库：`https://github.com/zgv222/my-tea.git`（SSH 方式推送）。

---

## 📌 待完善

- [ ] 「学院」「我的」页面内容填充
- [ ] 「猜你喜欢」口味画像推荐算法（当前为 Mock 数据）
- [ ] 搜索逻辑实现（当前为占位）
- [ ] 文化文章详情页
- [ ] 泡茶 / 茶礼 / 日记 子页面内容
- [ ] 更多平台（支付宝 / 抖音等）适配验证

---

## 📄 许可证

仅供学习与交流使用。
