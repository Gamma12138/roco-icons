# roco-icons

[![SVG 887](https://img.shields.io/badge/SVG-887-4c1?style=flat&logo=svg&logoColor=white)](icons/)
[![Vue ^3.5.0](https://img.shields.io/badge/Vue-%5E3.5.0-42b883?style=flat&logo=vuedotjs&logoColor=white)](package.json)
[![React >=18 <20](https://img.shields.io/badge/React-%3E%3D18%20%3C20-61dafb?style=flat&logo=react&logoColor=20232a)](package.json)
[![Preact >=10.11 <12](https://img.shields.io/badge/Preact-%3E%3D10.11%20%3C12-673ab8?style=flat&logo=preact&logoColor=white)](package.json)
[![Solid >=2.0.6 <3](https://img.shields.io/badge/Solid-%3E%3D2.0.6%20%3C3-446b9e?style=flat&logo=solid&logoColor=white)](package.json)
[![Svelte ^5.20.0](https://img.shields.io/badge/Svelte-%5E5.20.0-ff3e00?style=flat&logo=svelte&logoColor=white)](package.json)
[![TypeScript 7.1.2](https://img.shields.io/badge/TypeScript-7.1.2-3178c6?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![Vite 8.4.6](https://img.shields.io/badge/Vite-8.4.6-646cff?style=flat&logo=vite&logoColor=white)](site/vite.config.ts)

《洛克王国：世界》非官方图标库，收录 29 类、887 张重绘的 SVG。可以直接复制单张文件，也可以在 Vue、React、Preact、Solid、Svelte 中按需导入组件

| 草系 | 草系血脉 | 普通咕噜球 | 炫彩 | 首领血脉标签 |
| :---: | :---: | :---: | :---: | :---: |
| ![草系](icons/types/grass.svg) | ![草系血脉](icons/bloodlines/grass.svg) | ![普通咕噜球](icons/guluqiu/normal.svg) | ![炫彩](icons/marks/chroma.svg) | ![首领血脉标签](icons/bloodline-labels/leader.svg) |

[浏览 SVG](icons/) · [查看图标索引](catalog.json) · [命名规则](#命名规则) · [启动预览站](#启动预览站)

## 直接使用 SVG

从 [icons/](icons/) 复制需要的文件即可，每张图标都包含自身所需的图形、渐变和裁剪定义。例如把 [草系图标](icons/types/grass.svg) 放到网站的 `public/icons/types/` 后，在页面中引用

```html
<img src="/icons/types/grass.svg" alt="草系" height="32">
```

只指定高度即可保留原始宽高比。单色图标默认白色，适合放在深色背景上。通过 `<img>` 引用时，页面的 `color` 不会传入 SVG。需要改色时，可以从预览站下载调色后的文件，或使用下方组件

## 安装

在已有项目中从 npm 安装

```sh
npm install roco-icons
```

安装包包含独立 SVG、图标索引和各框架编译后的组件与类型声明。各框架运行时由应用提供，`roco-icons` 的五个框架依赖均为可选对等依赖，不会额外安装其他框架

也可以通过 Git 安装

```sh
npm install "git+https://github.com/Gamma12138/roco-icons.git"
```

需要固定版本时，在地址末尾追加 `#` 和提交哈希。从 Git 安装时，npm 会临时安装开发依赖并执行 `prepare` 构建组件

安装环境禁用脚本或需要离线安装时，可以进入图标库根目录打包

```sh
npm ci
npm pack
```

在与 `roco-icons` 同级的目标项目中安装。以下文件名以当前版本为例，其他版本以 `npm pack` 输出为准

```sh
npm install ../roco-icons/roco-icons-0.3.3.tgz
```

| 框架 | 导入入口 | 运行要求 | 静态导入 | 动态加载 |
| --- | --- | --- | :---: | :---: |
| Vue | `roco-icons/vue`、`roco-icons/vue/dynamic` | Vue 3.5 及以上的 3.x | ✓ | ✓ |
| React | `roco-icons/react`、`roco-icons/react/dynamic` | React 18 或 19 | ✓ | 仅客户端 |
| Preact | `roco-icons/react` | Preact 10.11 及以上，低于 12 | ✓ | — |
| Solid | `roco-icons/solid` | Solid 2.0.6 及以上，低于 3 | ✓ | — |
| Svelte | `roco-icons/svelte` | Svelte 5.20 及以上，低于 6 | ✓ | — |

静态入口适合页面中固定使用的图标，单项导入只加载该项组件。需要根据数据选择图标时，Vue 和 React 可以分别使用各自的动态入口

### 按分类动态加载

图标来自同一分类时，在动态入口后加上分类名。例如咕噜球使用 `roco-icons/vue/dynamic/guluqiu` 或 `roco-icons/react/dynamic/guluqiu`。首次使用时加载该分类的全部图标，后续切换复用已加载的模块。`name` 保留完整 ID，入口导出的 `IconName` 仅包含该分类

需要在任意分类间切换时，使用 `roco-icons/vue/dynamic` 或 `roco-icons/react/dynamic`。这两个入口按单张图标加载，构建时会包含全库的加载表和分块。只需少数固定图标时，优先静态导入

## 在 Vue 中使用

Vue 实例继续使用现有的 `roco-icons/vue` 和 `roco-icons/vue/dynamic`，组件名称、属性与类型保持兼容。下面的草系图标保留原色，速度图标显示为蓝色

```vue
<script setup>
import { TypeGrass, StatSpeed } from 'roco-icons/vue'
</script>

<template>
  <TypeGrass :size="32" label="草系" />
  <StatSpeed :size="24" color="#2866ff" label="速度" />
</template>
```

由数据决定图标时，给 `RocoIcon` 传入索引中的 `id`

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { RocoIcon, type IconName } from 'roco-icons/vue/dynamic/types'

const selected = ref<IconName>('types/grass')
</script>

<template>
  <select v-model="selected" aria-label="精灵属性">
    <option value="types/grass">草系</option>
    <option value="types/fire">火系</option>
  </select>
  <RocoIcon :name="selected" :size="32">
    <template #fallback>暂无图标</template>
  </RocoIcon>
</template>
```

## 在 React 中使用

React 18 和 19 可以使用静态组件。组件以 ES 模块提供，附带 TypeScript 类型声明

```tsx
import { TypeGrass, StatSpeed } from 'roco-icons/react'

export function PartyIcons() {
  return (
    <div>
      <TypeGrass size={32} label="草系" />
      <StatSpeed size={24} color="#2866ff" label="速度" />
    </div>
  )
}
```

动态组件在浏览器挂载后加载图标，仅支持客户端渲染。服务端渲染时输出等尺寸占位，首屏 HTML 需要完整图标时使用静态组件

```tsx
'use client'

import { RocoIcon } from 'roco-icons/react/dynamic/types'

export function DynamicIcon() {
  return <RocoIcon name="types/fire" size={32} fallback={<span>暂无图标</span>} />
}
```

Next.js App Router 中，动态入口需要在客户端组件中使用。`fallback` 会在加载期间或加载失败时显示。省略 `fallback` 时显示等尺寸占位，布局保持稳定。动态入口包含按名称索引的加载表，静态入口不引用这张表

## 在 Preact 中使用

Preact 通过 [官方 React 兼容层](https://preactjs.com/guide/v10/getting-started/)复用 `roco-icons/react`，只提供静态组件

```tsx
import { TypeGrass, TypeFire } from 'roco-icons/react'

export function Attributes() {
  return (
    <div>
      <TypeGrass size={32} label="草系" />
      <TypeFire size={40} color="#ff8800" label="火系" />
    </div>
  )
}
```

使用 Vite 时，`@preact/preset-vite` 默认配置 `react` 和 `react-dom` 到 `preact/compat` 的别名。其他构建工具需要按 Preact 指南配置运行时别名

使用 TypeScript 7 时，可以在 `tsconfig.json` 中把包的类型导入映射到 Preact 兼容层。TypeScript 7 已移除 `baseUrl`，`paths` 直接相对于配置文件解析

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "preact",
    "paths": {
      "react": ["./node_modules/preact/compat/"],
      "react-dom": ["./node_modules/preact/compat/"]
    }
  }
}
```

## 在 Solid 中使用

Solid 使用独立的适配层，支持响应式属性更新。当前版本支持 Solid 2.0.6 及以上、3.0 以下的 2.x 版本，应用需要同时安装 `solid-js` 和 `@solidjs/web`

```tsx
import { TypeGrass, StatSpeed } from 'roco-icons/solid'

export function PartyIcons() {
  return (
    <div>
      <TypeGrass size={32} label="草系" />
      <StatSpeed size={24} color="#2866ff" label="速度" />
    </div>
  )
}
```

Solid 项目使用官方 `@solidjs/vite-plugin` 编译 JSX。该插件要求 Node.js 22.12 或更高版本和 Vite 8 或 9。TypeScript 配置将 `jsxImportSource` 设为 `@solidjs/web`

Solid 使用 `class` 设置样式类。打包入口会按运行环境选择浏览器构建或服务端构建，服务端输出可用于 `@solidjs/web` 的 `renderToString`

## 在 Svelte 中使用

Svelte 5 按需导入编译后的组件，行为与其他框架一致

```svelte
<script lang="ts">
  import { TypeGrass, StatSpeed } from 'roco-icons/svelte'
</script>

<TypeGrass size={32} label="草系" />
<StatSpeed size={24} color="#2866ff" label="速度" />
```

使用 TypeScript 7 运行 `svelte-check` 时，安装 `@sveltejs/ts-content-mapper` 并在 `tsconfig.json` 顶层配置。该配置与项目根目录 [tsconfig.json](tsconfig.json) 中的 `contentMappers` 结构一致

```sh
npm install --save-dev @sveltejs/ts-content-mapper
```

```json
{
  "contentMappers": [
    { "package": "@sveltejs/ts-content-mapper" }
  ]
}
```

组件会区分浏览器与服务端构建。SvelteKit 等服务端渲染环境从服务端入口生成 HTML，客户端入口负责挂载和水合

## 组件属性

五种框架使用相同的图标名称、尺寸、配色和无障碍规则

| 参数 | 类型 | 用法 |
| --- | --- | --- |
| `size` | `number \| string` | 设置高度，宽度按原始比例计算。省略时使用索引中的原始高度 |
| `color` | `string` | 仅对索引中 `mono: true` 的 102 张单色图标生效。默认白色，彩色图标保留原色 |
| `label` | `string` | 提供无障碍名称，输出 `role="img"` 和 `aria-label`。省略时对读屏软件隐藏 |
| `name` | `IconName` | 仅动态 `RocoIcon` 必填，格式为 `分类/名称`。加载期间或失败后的回退由各框架接口提供 |
| 其他 SVG 属性 | 对应框架的原生属性 | 可以传入 `class`、`className`、`style`、事件等。`color`、`size` 和 `label` 由组件统一处理 |

Vue 的 `RocoIcon` 使用 `fallback` 插槽提供回退内容。React 的 `RocoIcon` 使用名为 `fallback` 的属性，类型为 `ReactNode`。无效名称和加载失败均会显示回退内容，加载失败后再次选择该图标会重新请求

组件为每个实例的 SVG 内部引用添加独立前缀。同一页面多次使用带渐变、裁剪或遮罩的图标时，引用不会互相覆盖

## 查找图标

### 命名规则

图标 ID 使用 `分类/名称`，由小写字母、数字和短横线组成。中文名优先采用游戏内文案。英文标识优先使用可核实的官方译名，缺少译名时，通用概念用英文，游戏专有名词用无声调拼音

例如地系、武系和首领血脉分别为 `types/earth`、`types/martial` 和 `bloodlines/leader`。奇异血脉使用 `bloodlines/qiyi`，光合球使用 `guluqiu/guanghe`。普通和高级咕噜球沿用通用名称 `normal` 和 `advanced`

### 索引与文件

[索引](catalog.json) 中的 `id`、`component` 和 `file` 分别对应动态组件名称、独立组件名和仓库相对路径。同名图标可以通过分类区分

| 图标 | 动态名称 | 独立组件 | SVG 文件 |
| --- | --- | --- | --- |
| 草系 | `types/grass` | `TypeGrass` | [grass.svg](icons/types/grass.svg) |
| 草系血脉 | `bloodlines/grass` | `BloodlineGrass` | [grass.svg](icons/bloodlines/grass.svg) |
| 六维速度 | `stats/speed` | `StatSpeed` | [speed.svg](icons/stats/speed.svg) |
| 搭档速度 | `partners/speed` | `PartnerSpeed` | [speed.svg](icons/partners/speed.svg) |
| 首领血脉标签 | `bloodline-labels/leader` | `BloodlineLabelLeader` | [leader.svg](icons/bloodline-labels/leader.svg) |

在 Vite 项目里也可以直接导入索引和 SVG 地址

```js
import catalog from 'roco-icons/catalog.json'
import grassUrl from 'roco-icons/icons/types/grass.svg?url'
```

### 主界面与世界交互

主界面功能、赛季入口、生命值、任务标记、世界交互和社交互动对应 `hud`、`season`、`health`、`quests`、`interaction` 和 `social`。同一图形在不同场景出现时优先沿用已有 ID

| 图标 | ID | 组件 |
| --- | --- | --- |
| 魔法师手册 | `hud/magic-manual` | `HudMagicManual` |
| S6 共绘祈愿 | `season/s6` | `SeasonS6` |
| 完整爱心 | `health/heart` | `HealthHeart` |
| 半颗爱心 | `health/heart-half` | `HealthHeartHalf` |
| 空爱心 | `health/heart-empty` | `HealthHeartEmpty` |
| 主线任务 | `quests/main` | `QuestMain` |
| 收集 | `interaction/collect` | `InteractionCollect` |
| 聊天 | `social/chat` | `SocialChat` |

### 花种角标

[花种目录](icons/flowers/) 保留无角标版本。18 系花种均有命定版，异态版仅收录水、萌、武、草、翼五系。组合图为 108 × 100，左侧为角标预留 8 像素

| 图标 | ID | 组件 |
| --- | --- | --- |
| 草系花种 | `flowers/grass` | `FlowerGrass` |
| 草系命定花种 | `flowers/mingding-grass` | `FlowerMingdingGrass` |
| 草系异态花种 | `flowers/yitai-grass` | `FlowerYitaiGrass` |
| 命定角标 | `flowers/mingding-label` | `FlowerMingdingLabel` |
| 异态角标 | `flowers/yitai-label` | `FlowerYitaiLabel` |

### 炫彩粒子与色卡

[炫彩目录](icons/chroma/) 中的 16 个单独粒子的 ID 以 `-particle` 结尾。四角星、爱心、方块和镂空五角星另有 `-pattern` 透明粒子层，可叠加在自定义底色上。两种图形均支持 `color`

[常规色卡](icons/chroma-cards/) 收录 39 组固定配色与 4 种常规粒子的 156 个组合。ID 依次表示上层波浪色、底色和粒子，例如 `chroma-cards/blue-green-heart` 对应蓝绿爱心色卡，组件名为 `ChromaCardBlueGreenHeart`。预览站可按配色和粒子筛选。分类动态入口为 `roco-icons/vue/dynamic/chroma-cards` 和 `roco-icons/react/dynamic/chroma-cards`

黑白与 S1–S6 的 `-card` 色卡保留固定配色和粒子布局。例如 `chroma/s2-card` 是狂欢怪谈色卡，`chroma/s2-particle` 是梅花，红桃、方片和黑桃分别使用 `s2-heart-particle`、`s2-diamond-particle` 和 `s2-spade-particle`

[污染色卡](icons/chroma/pollution-card.svg) 使用固定的紫红配色和圆点图案，单独收录为 `chroma/pollution-card`，不参与常规炫彩组合

## 启动预览站

建议使用 Node.js 22.12 或更高版本和 npm。首次使用时克隆仓库，进入项目目录后安装依赖并启动预览站，打开终端显示的地址

```sh
git clone git@github.com:Gamma12138/roco-icons.git
cd roco-icons
npm ci
npm run site:dev
```

预览站支持中文、英文标识和拼音搜索。例如输入「速度」、`speed` 或 `sudu`。选择图标后可以调整尺寸、背景和单色图标的颜色，复制 SVG、路径或组件代码

使用方式区域可以切换 Vue、React、Preact、Solid、Svelte。Vue 和 React 提供静态、分类动态和全库动态示例，Preact、Solid、Svelte 提供静态示例。预览站会记住上次选择的框架。React 动态示例标明仅限客户端，Preact 示例提供兼容配置链接。下载的文件保留所选尺寸和颜色，背景只用于预览

### 静态部署

预览站通过 [Deploy GitHub Pages](.github/workflows/deploy-pages.yml) 自动发布到 [GitHub Pages](https://gamma12138.github.io/roco-icons/)。推送到 `main` 或手动触发工作流后，Actions 会安装依赖、运行测试、构建预览站，并将 `site-dist/` 上传到 Pages

本地可以构建并预览

```sh
npm run site:build
npm run site:preview
```

将 `site-dist/` 内的全部文件部署到其他静态服务器时，保留 `assets/` 和 `icons/` 的目录结构。站点使用相对资源路径，支持域名根目录和子目录部署

## 本地开发与校验

首次拉取或锁文件变化后运行 `npm ci`。`prepare` 会生成全部框架组件。修改源文件或构建工具后运行

```sh
npm run build
npm test
npm run site:build
```

`npm run build` 写入 `dist/vue/`、`dist/react/`、`dist/solid/`、`dist/svelte/` 和 `dist/core/`，这些目录不提交到 Git。`npm test` 校验独立 SVG、887 张图标的各框架导出、TypeScript 类型、服务端渲染及浏览器端行为

## 素材说明

图标按游戏画面重绘，部分细节为小尺寸显示做了简化。分类名称如「发光属性」用于检索，不代表游戏内的正式机制名称

仓库仅收录矢量图标及相关代码，不包含游戏原始位图、图集或解包数据

## 许可与声明

本项目的原创代码、构建工具、索引、文档和重绘 SVG 采用 [MIT 许可证](LICENSE) 发布。游戏名称、角色、标识及相关素材的权利归各自权利人所有。使用前请阅读 [NOTICE.md](NOTICE.md)
