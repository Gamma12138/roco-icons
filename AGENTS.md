# roco-icons 代理工作指南

本文件适用于整个仓库。面向使用者的安装、调用和预览说明见 [README.md](README.md)。与用户沟通使用中文

## 开始工作

1. 在仓库根目录运行 `git status --short --branch`，识别用户已有的改动，保留与当前任务无关的文件
2. 从 [catalog.json](catalog.json) 查找图标的 `id`、中文名、组件名和路径。同名图标可能属于不同分类，例如 `stats/speed` 和 `partners/speed`
3. 修改图形前，先查看原图、当前 SVG 和引用该图形的模板。区分源图形错误、组件渲染错误和预览背景造成的可见性问题
4. 用户提供的截图和更正用于确定图形与语义。现有证据不足且不同解释会改变交付结果时，使用 question 工具确认

## 文件职责

| 任务 | 修改位置 | 注意事项 |
| --- | --- | --- |
| 新增、改名、调整原始尺寸或换色能力 | `src/catalog/icons.json` | 每项为 `"分类/名称": ["中文名", 宽, 高, 是否单色]` |
| 独立图形 | `src/art/<id>.svg` | 包含完整的 SVG 根节点、尺寸和 `viewBox` |
| 组合图形 | `src/art/<id>.tpl` | 只写根节点内部内容，构建时补齐画布。同一 ID 同时存在两种源文件时，生成器优先读取 `.svg` |
| 共用图形、底板、颜色和位置 | `src/shared/` | 先查清所有引用，修改后检查受影响的每种变体 |
| SVG、索引生成规则 | `tools/generate.mjs` | 生成 `icons/` 和 `catalog.json`，这两项随源文件提交 |
| 框架组件、类型与共享运行时 | `src/core/`、`src/vue/`、`src/react/`、`src/solid/`、`src/svelte/`、`tools/*.mjs` | `dist/` 由安装或构建生成，禁止手改和提交。`src/solid/runtime.jsx` 保留 `../../core/runtime.js` 引用路径供编译产物使用 |
| 预览站 | `site/App.vue`、`site/style.css`、`site/vite.config.ts` | 新分类同步更新 `sections` 和 `order`，构建产物为 `site-dist/` |
| 自动验证 | `tests/verify.mjs`、`tests/frameworks.test.mjs`、`tests/client-frameworks.test.mjs`、`tests/imports.ts` | 接口和构建规则变更应同步覆盖各框架的导出、服务端渲染、客户端更新、动态加载和类型测试 |
| GitHub Pages 部署 | `.github/workflows/deploy-pages.yml` | 推送到 `main` 或手动触发，运行测试并发布 `site-dist/`。Pages 使用 GitHub Actions 发布，构建产物不入库 |
| npm 发布 | `.github/workflows/publish-npm.yml`、`package.json` | 仅 `workflow_dispatch` 手动触发。首次由维护者登录后本地发布，后续使用 npm Trusted Publishing。推送分支或创建标签均不发布 npm 包 |

## 绘制与复用

- 按原图逐张手工重绘。禁止用脚本批量描摹位图、提取轮廓或自动转换为 SVG。允许用工具组合已有手绘部件、计算规则几何、生成索引、构建组件、排版对照图和验证结果
- 先确认原始画布、图案中心、留白和遮挡顺序。圆、椭圆、对称星形和等距边框优先使用基本图元或规则曲线。保留真实的非对称细节，避免沿像素台阶逐点描边
- 18 系属性、血脉和血脉横向标签共用 `src/shared/types/` 中的核心图案、`palette.json` 与底板模板。位置调整先查 `offsets.json` 和对应模板。特殊血脉单独维护
- 搭档六维和技能分类优先引用 `src/art/stats/` 的图形。中毒和技能封禁共用 `src/shared/status/skull.svg`，保留下缘齿缝，不加嘴线。禁止更换保留两端链节
- 普通模板中，`{{art/stats/speed}}` 读取 `src/art/stats/speed.svg`，`{{status/skull}}` 读取 `src/shared/status/skull.svg`。生成器只插入 SVG 根节点内部内容，外层变换和颜色写在引用处。普通模板不递归展开其他模板
- 单色图标默认白色，使用 `currentColor`，并显式标记 `mono: true`。彩色图标可以局部使用 `currentColor`，换色能力由索引决定。检查白色图标在浅色预览中的可见性，预览背景不得写入 SVG
- 独立 SVG 必须可单独复制使用。禁止嵌入位图、脚本、事件处理器、外链或本机路径。内部引用使用双引号属性和本地标识，如 `id="rim"`、`url(#rim)`、`href="#rim"`。由生成器添加图标前缀，各框架运行时再添加实例前缀

## 描边、留白与投影

- 分开检查主体到描边外缘的距离、描边到画布的余量和投影偏移。沿轮廓的法线比较边宽，重点看尖角、凹口、圆弧和图形交接处。保留原图有意偏置的投影和装饰
- 等宽白边优先复用主体路径。用 `<defs>` 定义轮廓，按投影、描边、主体的顺序用 `<use>` 叠放。主体覆盖描边内半段时，`stroke-width` 取目标可见宽度的两倍。避免通过放大整张图或另画近似轮廓模拟等距描边
- 复合图形分别检查底板、镂空与投影。重叠子路径的方向和填充规则可能产生意外孔洞。应露出底色的位置铺实底板，原图透明的位置保持透明。在深浅两种背景上检查是否有黑缝、漏色或露出的投影
- 以索引的宽、高和 `viewBox` 为准。圆形底板按当前画布中心和短边确定半径。图标缩放时同时核对描边宽度、圆角和投影范围，避免非等比变换拉伸外框。先调整对应图层，保留公开尺寸和原图有意的留白
- 排查裁边时，在临时副本上向四周等量扩展 `viewBox` 和输出尺寸，保持原坐标和比例，检查原画布之外的可见像素。百分比坐标要先按原画布换算。发现越界时定位到主体、描边或投影，再回到源文件修改。禁止用隐藏溢出或额外裁剪掩盖问题
- 修正后对照原图检查独立 SVG 和 Vue 渲染结果，覆盖同一图形的选中、未选中、横标、地图及赛季变体。异色污染的地图图标与图鉴横标共用 `src/shared/shiny-nightmare.svg`，两个模板都需提供描边引用的 `planet` 节点

## 命名与兼容性

- 中文名以游戏内文案和用户确认的名称为准。英文优先使用可核实的官方译名，缺少译名时通用概念用英文，游戏专有名词用无声调拼音。不要直接采用解包文件名、资源编号或内部常量
- 使用小写字母、数字和短横线组成 `分类/名称`。公开 ID、文件路径和组件名忽略大小写后仍须唯一。将改名视为接口变更，检查旧路径、动态名称、导出、站点和示例。仅需修正显示文字时优先保持 ID 稳定
- 已确认的地图名称为「魔力之源」和「守护地」。`energy` 分类显示为「发光属性」，内部资源名不能证明游戏机制的正式名称
- 五个框架共用 `src/core/runtime.js` 的尺寸、配色、无障碍属性和实例引用规则。Vue、React、Solid、Svelte 提供独立静态入口。Preact 通过 `preact/compat` 复用 `roco-icons/react`，不再新增 `roco-icons/preact`
- Vue 与 React 的静态导出和动态加载表分离。`roco-icons/react/dynamic` 仅面向客户端，服务端只输出等尺寸占位，不在服务端加载图标模块。Vue 动态入口保持现有服务端和客户端行为
- Solid 通过官方 `@solidjs/compiler` 生成浏览器和服务端入口，运行时使用 `solid-js` 与 `@solidjs/web`，应用使用 `@solidjs/vite-plugin`。Svelte 分别编译同名组件的客户端与服务端代码。两者的 `exports` 条件决定入口，不能只验证其中一种渲染环境。组件的 `size` 表示高度，横向标签按原比例计算宽度
- 仅在用户调整范围时收录此前排除的巨兽、黑魔法、异核及奖牌。新增或删除图标后，按生成索引核对 README 中的数量和示例

## 构建与验收

首次安装或锁文件变化时运行 `npm ci`。安装阶段的 `prepare` 构建全部框架组件。修改图标源文件、组件运行时、编译器配置或源索引后，在仓库根目录依次运行

```sh
npm run generate
npm run build
npm test
npm run site:build
```

- `npm run generate` 写入独立 SVG 和索引。删除或改名时，核对并移除对应的旧成品，避免遗留文件。不要直接修补生成结果
- `npm run build` 生成 `dist/core/` 及各框架产物。Vue、React、Solid 的单项文件由同一模板生成，共享核心改动必须重新构建全部框架。Svelte 由编译器生成客户端和服务端两套文件，Solid 由 `@solidjs/compiler` 生成 DOM 与 SSR 两套文件。生成器应清理旧产物，避免残留已删除的组件
- `npm run verify` 只读核对生成结果，检查文件、索引、Vue 导出、内部引用和两种 Vue 组件渲染。`npm test` 还检查 TypeScript、React 与 Preact 共用入口、Solid、Svelte 的服务端渲染，以及在 `happy-dom` 中运行 React 动态加载、Svelte 与 Solid 客户端更新。只改文档时，核对链接、命令、示例和相关接口即可
- 用 `npm run site:dev` 调试，或在构建后用 `npm run site:preview` 查看静态站。修改图形后，逐张对照原尺寸和两倍尺寸，必要时进一步放大检查曲线、接缝、裁切、孔洞、阴影和方向。对照图标明左侧原图、右侧 SVG，存放在仓库外
- 修改共享部件时检查所有引用者。修改运行时或打包方式时，验证单图导入、动态切换、加载失败、同页重复挂载和移除后的渐变与裁剪。React 与 Preact 共用 `roco-icons/react`，Preact 项目不应安装 React 或 `@types/react`。Solid 当前验证范围为 2.0.6 及以上 2.x，不沿用旧的 `babel-preset-solid` 或 `vite-plugin-solid`
- 发布包由 `npm pack` 或 `npm publish` 从 `package.json` 的 `files` 和 `exports` 生成。发布检查须在仓库外安装实际 `.tgz`，核对五个框架的类型、构建和运行，同时确认包内只有 SVG、索引、组件产物、许可证与文档。不要将 `node_modules/`、`site-dist/`、`dist/` 或 `.tgz` 提交入库
- 修改部署配置时验证根路径和子目录下的资源加载与下载
- 测试结果和视觉复核结果分别报告。说明实际检查范围、未验证项和仍有差异的部分

## 提交边界

- 原始位图、图集、解包配置、原名映射、对照图和本机路径留在仓库外。构建过程不得依赖原始素材目录
- 不提交 `node_modules/`、`dist/`、`site-dist/`、安装包或部署压缩包。更新用户已有交付包时，在仓库外核对包内 SVG 与本次成品一致
- 提交前检查 `git diff --cached --check` 和暂存清单，遵循用户的 Git 身份与邮箱要求。仅在用户明确授权后推送、发布或部署
- npm 的首次发布由维护者完成身份验证后手动执行。后续发布只通过 `publish-npm.yml` 的 `workflow_dispatch` 手动触发，使用 npm Trusted Publishing 的 OIDC 身份。禁止把 npm Token 写入仓库、日志或工作流。发布前核对 `package.json` 版本和 npm 上是否已存在同一版本
- 提交信息遵循 Conventional Commits，使用中文描述和可选的作用域，例如 `fix(icons): 修正地图图标描边与投影裁切`
