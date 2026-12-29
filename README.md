# roco-icons

[![SVG 350](https://img.shields.io/badge/SVG-350-4c1?style=flat&logo=svg&logoColor=white)](icons/)
[![Vue ^3.5.0](https://img.shields.io/badge/Vue-%5E3.5.0-42b883?style=flat&logo=vuedotjs&logoColor=white)](package.json)
[![TypeScript 7.1.2](https://img.shields.io/badge/TypeScript-7.1.2-3178c6?style=flat&logo=typescript&logoColor=white)](tsconfig.json)
[![Vite 7.3.8](https://img.shields.io/badge/Vite-7.3.8-646cff?style=flat&logo=vite&logoColor=white)](site/vite.config.ts)

《洛克王国：世界》非官方图标库，收录 22 类、350 张重绘的 SVG。可以直接复制单张文件，也可以在 Vue 3 中按需导入或按名称加载

| 草系 | 草系血脉 | 普通咕噜球 | 炫彩 | 首领血脉标签 |
| :---: | :---: | :---: | :---: | :---: |
| ![草系](icons/types/grass.svg) | ![草系血脉](icons/bloodlines/grass.svg) | ![普通咕噜球](icons/guluqiu/normal.svg) | ![炫彩](icons/marks/chroma.svg) | ![首领血脉标签](icons/bloodline-labels/leader.svg) |

[浏览 SVG](icons/) · [查看图标索引](catalog.json) · [启动预览站](#启动预览站)

## 直接使用 SVG

从 [icons/](icons/) 复制需要的文件即可，每张图标都包含自身所需的图形、渐变和裁剪定义。例如把 [草系图标](icons/types/grass.svg) 放到网站的 `public/icons/types/` 后，在页面中引用

```html
<img src="/icons/types/grass.svg" alt="草系" height="32">
```

只指定高度即可保留原始宽高比。单色图标默认白色，适合放在深色背景上。通过 `<img>` 引用时，页面的 `color` 不会传入 SVG。需要改色时，可以从预览站下载调色后的文件，或使用 Vue 组件

## 在 Vue 中使用

使用 Vue 3.5 及以上的 3.x 版本，组件以 ES 模块提供，附带 TypeScript 类型声明

### 安装

在已有的 Vue 项目中，可以通过 Git 安装

```sh
npm install "git+https://github.com/Gamma12138/roco-icons.git"
```

需要固定版本时，在地址末尾追加 `#` 和提交哈希。从 Git 安装时，npm 需要执行 `prepare` 来构建组件

### 使用本地安装包

安装环境禁用脚本时，可以在允许构建的环境中进入图标库根目录打包

```sh
npm ci
npm pack
```

在与 `roco-icons` 同级的 Vue 项目根目录安装。以下示例使用当前版本的文件名，其他版本以 `npm pack` 输出为准

```sh
npm install ../roco-icons/roco-icons-1.0.0.tgz
```

### 固定图标

图标在编写页面时已确定，可以直接导入对应组件。下面的草系图标保留原色，速度图标显示为蓝色

```vue
<script setup>
import { TypeGrass, StatSpeed } from 'roco-icons/vue'
</script>

<template>
  <TypeGrass :size="32" label="草系" />
  <StatSpeed :size="24" color="#2866ff" label="速度" />
</template>
```

### 按名称加载

图标由数据决定时，给 `RocoIcon` 传入索引中的 `id`。例如修改下拉框选项时，组件会按需加载对应属性图标

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { IconName } from 'roco-icons/vue'
import { RocoIcon } from 'roco-icons/vue/dynamic'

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

| 参数 | 用法 |
| --- | --- |
| `size` | 设置高度，宽度按比例计算。省略时使用原始尺寸。像素值写作 `:size="32"`，相对单位可写作 `size="1.5em"` |
| `color` | 仅对索引中 `mono: true` 的 82 张单色图标生效。默认白色，彩色图标保留原色 |
| `label` | 提供无障碍名称。图标旁已有同义文字时可省略，组件默认对读屏软件隐藏 |
| `name` | 仅 `RocoIcon` 必填，格式为 `分类/名称`。名称无效或加载失败时可通过 `fallback` 插槽提供替代内容 |

## 查找图标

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

## 启动预览站

建议使用 Node.js 22.12 或更高版本和 npm。首次使用时克隆仓库，进入项目目录后安装依赖并启动预览站，打开终端显示的地址

```sh
git clone git@github.com:Gamma12138/roco-icons.git
cd roco-icons
npm ci
npm run site:dev
```

预览站支持中文、英文标识和拼音搜索。例如输入「速度」、`speed` 或 `sudu`，选择图标后可以调整尺寸、背景和单色图标的颜色，复制 SVG、路径或 Vue 代码。下载的文件保留所选尺寸和颜色，背景只用于预览

### 静态部署

预览站通过 [Deploy GitHub Pages](.github/workflows/deploy-pages.yml) 自动发布到 [GitHub Pages](https://gamma12138.github.io/roco-icons/)。推送到 `main` 或手动触发工作流后，Actions 会安装依赖、运行测试、构建预览站，并将 `site-dist/` 上传到 Pages

本地可以构建并预览

```sh
npm run site:build
npm run site:preview
```

将 `site-dist/` 内的全部文件部署到其他静态服务器时，保留 `assets/` 和 `icons/` 的目录结构。站点使用相对资源路径，支持域名根目录和子目录部署

## 素材说明

图标按游戏画面重绘，部分细节为小尺寸显示做了简化。中文名称优先采用游戏内文案，缺少可核实英文译名时，通用概念使用英文，游戏专有名词使用拼音。分类名称如「发光属性」用于检索，不代表游戏内的正式机制名称

仓库仅收录矢量图标及相关代码，不包含游戏原始位图、图集或解包数据

## 许可与声明

本项目的原创代码、构建工具、索引、文档和重绘 SVG 采用 [MIT 许可证](LICENSE) 发布。游戏名称、角色、标识及相关素材的权利归各自权利人所有。使用前请阅读 [NOTICE.md](NOTICE.md)
