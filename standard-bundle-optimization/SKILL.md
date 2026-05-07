---
name: "standard-bundle-optimization"
description: "识别项目大文件与重复依赖，输出分包策略与按需加载配置建议。用户提到包体积过大、首屏慢、vendor膨胀、重复依赖/多版本时调用。"
---

# Standard Bundle Optimization

## 目标
- 找出导致构建产物体积大的主要来源（大文件/大依赖/不合理分包）
- 识别重复依赖（同一包多版本、同类库并存、依赖树膨胀）
- 给出可落地的分包策略与按需加载（Vue/webpack/Vue CLI 优先）配置建议，并标注风险与验证点
- 在用户未明确授权优化代码时，仅输出方案与建议，不要擅自改动项目代码；输出末尾明确追问是否需要执行代码优化

## 适用场景（何时调用）
- 产物体积大、加载慢、首屏白屏时间长
- vendor 包过大、chunk 数异常、缓存命中差
- lockfile 里同一依赖出现多个版本（duplicate dependency）
- 想做路由级/组件级懒加载、第三方库按需引入、优化 splitChunks

## 输入（尽量收集）
- 项目根目录下：package.json、vue.config.js、babel.config.js、tsconfig.json（如有）
- lockfile：package-lock.json / yarn.lock / pnpm-lock.yaml（至少一个）
- 构建产物信息（任选其一）：
  - webpack-bundle-analyzer 生成的 stats.json / 报告截图
  - dist 目录文件清单（含文件大小）
  - 你本地运行命令输出（把结果粘贴给我即可）

## 诊断流程（按顺序执行）
### 1) 快速判定技术栈与构建入口
- 判断是否 Vue CLI（存在 vue.config.js / @vue/cli-service）
- 判断 webpack 版本与压缩器（terser/uglify）
- 检查是否已启用 gzip/brotli、是否产出 source map、是否已有 splitChunks 自定义

### 2) 大文件识别（两类）
**A. 代码大：**
- 重点检查：moment、echarts、lodash 全量、monaco-editor、antd/element 全量、pdfjs、three.js、xlsx、crypto 相关、map SDK、富文本编辑器等
- 检查是否把“仅开发用”库打进生产：mock、调试工具、dev-only 插件

**B. 资源大：**
- dist 下超大图片/字体/视频
- 源码中直接 import 大图/大 JSON/大字典文件

**Windows 建议命令（用户自行执行，不在此处运行）：**
- 查看 dist 最大文件（PowerShell）：
  - `Get-ChildItem -Recurse .\dist | Sort-Object Length -Descending | Select-Object -First 50 FullName,Length`
- 查看 src/public 最大文件：
  - `Get-ChildItem -Recurse .\src,.\public | Sort-Object Length -Descending | Select-Object -First 50 FullName,Length`

### 3) 重复依赖识别（duplicate dependencies）
- 从 lockfile 识别同名多版本：例如同一包出现 2+ 版本
- 找到“引入链路”：谁依赖了旧版本/不同版本
- 优先处理对体积影响大的重复项：UI 库、图表、日期库、polyfill、core-js、lodash 等

**常用定位命令（用户自行执行）：**
- npm：
  - `npm ls <package-name>`
  - `npm dedupe`
- yarn：
  - `yarn why <package-name>`
- pnpm：
  - `pnpm why <package-name>`

### 4) 输出可执行的优化方案（按收益从高到低排序）
每条建议必须包含：
- 现象/证据（来自报告或文件清单）
- 改动点（具体文件与配置位置）
- 预期影响（体积/请求数/缓存）
- 风险与验证点（例如：分包导致并发请求增加、异步 chunk 预取、SSR 不适用等）

## 分包策略（Vue CLI / webpack 通用）
### A. 路由级代码分割（优先）
- Vue Router：把路由组件改成动态 import
- 适合：后台系统、模块相对独立的页面

示例（仅示意，具体按项目路由写法调整）：
- `component: () => import(/* webpackChunkName: "user" */ "@/views/user/index.vue")`

### B. 组件级懒加载（按需）
- 大组件/低频组件（富文本、图表、导出模块、地图）改为异步组件加载
- 配合 skeleton/loading，避免交互阻塞

### C. webpack splitChunks（vendor 与 commons）
- 目标：稳定缓存（hash 更稳）、避免一个超大 vendor、把高频公共代码沉淀
- 常用拆分维度：
  - framework：vue/vue-router/vuex 等
  - ui：element-ui/ant-design-vue（若存在）
  - chart：echarts、g2、highcharts（若存在）
  - utils：lodash/dayjs/axios 等（视实际依赖而定）

Vue CLI 常见落点：vue.config.js
- 优先使用 `chainWebpack` 配置 optimization.splitChunks / runtimeChunk
- 如项目已存在 splitChunks，遵循现有 cacheGroups 风格扩展，不推翻重写

### D. 动态导入第三方大库（低频功能）
- “导出 Excel / PDF / 图片处理 / 地图 / 代码编辑器”等：点击按钮后再 import 对应库
- 示例：`const XLSX = await import("xlsx")`

## 按需加载（减少全量引入）
### 1) UI 框架按需
- element-ui / ant-design-vue 等：优先使用官方推荐的按需引入方案（babel 插件或组件级导入）
- 必须先确认项目是否已安装相应插件，再给出落地配置（不要假设）

### 2) lodash/moment 等替换或按需
- lodash：优先使用 `lodash-es` + tree-shaking（取决于构建是否支持 ESM）
- moment：优先换 dayjs；或剔除 locale（只保留 zh-cn）
- 注意：替换需验证格式化/时区/相对时间等行为差异

### 3) 图标与语言包裁剪
- 图标：避免一次性引入整套图标（改为按需/子集）
- i18n：仅打包实际使用的语言包

## 重复依赖治理策略
- 版本对齐：把多个版本收敛到一个（优先选择上游兼容范围内的最高版本）
- 锁定策略：
  - npm：overrides（npm v8+）
  - yarn：resolutions
  - pnpm：overrides
- 依赖替换：避免同类库并存（例如同时存在 moment/dayjs，或多套工具库）
- 删除隐式依赖：清理未使用依赖与重复功能包（需结合实际引用点）

## 交付物（我会输出的内容格式）
- **Top 大文件/大依赖清单**：名称、来源（入口/引用链）、估算体积、建议动作
- **重复依赖列表**：包名、版本分布、引入链路、收敛方案（含 overrides/resolutions 建议）
- **分包方案**：推荐的 cacheGroups 拆分策略（framework/ui/chart/commons 等）
- **按需加载清单**：可改为动态 import 的模块与示例改法
- **配置建议**：vue.config.js / babel.config.js 的具体改动点（基于项目现状给出最小改动）
- **执行提示**：建议结尾明确追问“是否需要按上述方案进行代码优化？”；在未获授权前不进行任何代码改动

## 使用示例
当用户说：
- “打包出来 vendor 太大/首屏慢”
- “bundle analyzer 里 echarts/moment 占比很高”
- “yarn.lock 里同一个包好多版本”
就调用本 Skill，并先索要：package.json、lockfile、vue.config.js、（如有）stats.json 或 dist 文件大小清单。