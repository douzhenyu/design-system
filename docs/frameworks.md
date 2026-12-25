# 框架接入说明

网页项目（React、Vue、Svelte 等）怎样安装并使用本设计系统。规范本身不绑定平台；这里的 CSS 和脚本是网页参照实现。

## 1. 安装

仓库是私有的 `douzhenyu/design-system`，安装的机器需要对它有读取权限（已登录的 git 凭据或 SSH key）。

```bash
npm install github:douzhenyu/design-system
pnpm add github:douzhenyu/design-system
yarn add https://github.com/douzhenyu/design-system.git
```

钉到分支或提交：

```bash
npm install github:douzhenyu/design-system#main
npm install github:douzhenyu/design-system#<提交号>
```

yarn 用 HTTPS 地址，因为 `douzhenyu/design-system` 这种简写会走 SSH；没有配置 SSH key 时会失败。钉版本时在地址后加 `#main` 或 `#<提交号>`。

不写 `#` 时跟随默认分支 `main`。标签 `v0.1.0` 早于后来的未发布改动（见 `CHANGELOG.md` 的 Unreleased），`#v0.1.0` 装到的内容不包含这些改动。当前版本号仍是 `0.1.0`。

包名是 `@douzhenyu/design-system`。`"private": true` 只阻止发布到 npm，不影响 git 依赖安装。包里没有 install / prepare 脚本，安装时不会改文件。

也可以不用包管理器，把仓库作为 git submodule 或直接拷进项目，这时按下文本地路径引用文件。

## 2. 引入样式

在应用入口按顺序引入三份 CSS：

```js
import "@douzhenyu/design-system/fonts.css";
import "@douzhenyu/design-system/tokens.css";
import "@douzhenyu/design-system/components.css";
```

| 导出路径 | 实际文件 |
| --- | --- |
| `@douzhenyu/design-system/fonts.css` | `src/fonts/fonts.css` |
| `@douzhenyu/design-system/tokens.css` | `dist/tokens.css` |
| `@douzhenyu/design-system/components.css` | `src/components/index.css` |
| `@douzhenyu/design-system/tokens` 或 `.../tokens.js` | `dist/tokens.js` |
| `@douzhenyu/design-system/icons.js` | `src/components/icons.js` |
| `@douzhenyu/design-system/components/<文件>` | `src/components/<文件>`，例如 `components/slider.js` |
| `@douzhenyu/design-system/<仓库路径>` | 仓库里的同名路径，例如 `tokens/base.json`、`src/fonts/inter-latin-wght-normal.woff2`、`components/button.md` |

`fonts.css` 用相对路径引用同目录的 woff2，字体文件随包安装，构建工具会按安装后的位置解析。

入口分别是：React / Vite 的 `src/main.jsx` 或 `src/main.tsx`，Vue 的 `src/main.js`，SvelteKit 的根 `+layout`，Next.js 的根 layout。

## 3. 根节点、主题、减少动态

- 宿主根节点加 `class="ds"`，例如 `<body class="ds">` 或应用最外层容器。组件样式以 `.ds` 为作用域。
- 默认深色。浅色在根节点或其祖先加 `data-theme="light"`。
- 减少动态：给带 `class="ds"` 的节点加 `ds-reduced`。系统开启 `prefers-reduced-motion: reduce` 时样式也会自动减少动态。

```html
<html lang="zh-CN" data-theme="light">
  <body class="ds ds-reduced">
```

## 4. 组件结构与 class

组件 class 以 `ds-` 开头。结构和 class 对照 [`examples/index.html`](../examples/index.html)，React 写 `className`，Vue 和 Svelte 写 `class`。

React：

```jsx
<button type="button" className="ds-btn ds-btn-primary ds-focus">保存</button>
```

Vue：

```vue
<button type="button" class="ds-btn ds-btn-primary ds-focus">保存</button>
```

Svelte 和其他网页框架同样写 `class="ds-btn ds-btn-primary ds-focus"`。

图标：从 `@douzhenyu/design-system/icons.js` 引入 `iconHTML(name, size)` 得到 SVG 字符串，或用 `icon(name, size)` 得到 SVG 元素。加载 `icons.js` 后会自动挂上悬停和键盘聚焦动效，不用手动调用。

## 5. 交互脚本

有交互的组件，脚本按需引入：

| 导出路径 | 函数 |
| --- | --- |
| `@douzhenyu/design-system/components/interactions.js` | `mountSwitch`、`mountCheckbox`、`mountRadioGroup`、`mountSelect`、`mountTabs`、`mountAccordion`、`mountTree`、`mountDialog`、`mountDatePicker` 等 |
| `@douzhenyu/design-system/components/slider.js` | `mountSlider` |
| `@douzhenyu/design-system/components/drawer.js` | `mountDrawer` |
| `@douzhenyu/design-system/components/toolbar.js` | `mountToolbar` |
| `@douzhenyu/design-system/components/terminal.js` | `mountTerminal` |
| `@douzhenyu/design-system/icons.js` | `icon`、`iconHTML`、`swapIcon`、`toggleIconSwap` |

规则：

- 节点渲染到页面之后再调用 `mount*`。React 放在 `useEffect`，Vue 放在 `onMounted`，Svelte 放在 `onMount`。
- `mount*` 会直接改 DOM 并绑定事件，重复调用会重复绑定。每个节点只挂一次。React 开发模式下 Strict Mode 会执行两次 effect，用一个标记避免重复挂载。
- 挂载后不要让框架重写脚本改过的节点。
- 开关、复选框、单选、标签页等状态如果由框架自己管理，只复用 class 和结构，由框架设置 `aria-checked`、`aria-selected` 等属性，不要再调用对应的 `mount*`。

React，脚本负责交互：

```jsx
import { useEffect, useRef } from "react";
import { mountSlider } from "@douzhenyu/design-system/components/slider.js";

export function VolumeSlider() {
  const ref = useRef(null);
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;
    mountSlider(ref.current, { value: 40 });
  }, []);
  return (
    <div className="ds-slider" data-slider-root ref={ref}>
      <div className="ds-slider-track" data-slider-track>
        <div className="ds-slider-rail"></div>
        <div className="ds-slider-fill" data-slider-fill></div>
        <button type="button" className="ds-slider-thumb ds-focus" data-slider-thumb role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"></button>
      </div>
      <div className="ds-slider-value" data-slider-value>40%</div>
    </div>
  );
}
```

Vue，脚本负责交互：

```vue
<script setup>
import { onMounted, ref } from "vue";
import { mountSlider } from "@douzhenyu/design-system/components/slider.js";

const el = ref(null);
onMounted(() => mountSlider(el.value, { value: 40 }));
</script>

<template>
  <div class="ds-slider" data-slider-root ref="el">
    <div class="ds-slider-track" data-slider-track>
      <div class="ds-slider-rail"></div>
      <div class="ds-slider-fill" data-slider-fill></div>
      <button type="button" class="ds-slider-thumb ds-focus" data-slider-thumb role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"></button>
    </div>
    <div class="ds-slider-value" data-slider-value>40%</div>
  </div>
</template>
```

框架自己管理状态，只复用 class 和结构，不调用 `mountSwitch`：

```jsx
// React
<button type="button" className="ds-switch ds-focus" role="switch" aria-checked={on} onClick={() => setOn(!on)} />
```

```vue
<!-- Vue -->
<button type="button" class="ds-switch ds-focus" role="switch" :aria-checked="on" @click="on = !on"></button>
```

## 6. 读取 token

```js
import { tokens } from "@douzhenyu/design-system/tokens";
import base from "@douzhenyu/design-system/tokens/base.json";
```

JSON 导入需要构建工具或 Node 支持 JSON module。

## 7. 非网页项目

SwiftUI、Compose、Flutter 等不能引入这些 CSS 和脚本。把 [`tokens/base.json`](../tokens/base.json)、[`tokens/themes.json`](../tokens/themes.json) 和 [`components/`](../components/) 下的 `*.md` 当对照标准，在目标平台按同样的数值、状态和布局实现。规范不绑定平台。

## 8. 其他参照

- 结构对照：[`examples/index.html`](../examples/index.html)
- agent 规则：[`AGENTS.md`](../AGENTS.md)

## 9. React / Vue 组件封装

仓库按 Kubai 的结构提供薄封装：核心仍是 CSS、`ds-` class 和现有 `mount*` 脚本；React / Vue 只负责渲染同样的标记，并在挂载 / 卸载时接上或拆掉交互。

封装输出的 class 必须以 `examples/index.html` 为准。常见对应：

- Badge → `ds-tag` / `ds-tag-success|info|danger|neutral`（不是 `ds-badge`）
- Progress → `ds-progress-row` + `ds-led-strip`（不是进度条 fill）
- SegmentedControl → `ds-seg-group` + `ds-seg`，`role="radio"` / `aria-checked`
- Tabs → `ds-tabs` + `ds-tab-ink` + `ds-tab-panel`
- Tooltip → `ds-tip-wrap` + `ds-tip`
- Accordion → `ds-acc` / `ds-acc-head` / `ds-acc-panel`
- NumberInput → `ds-num` / `ds-numbtn`
- Table 行 → `ds-tr`（表格本身不必加 `ds-table`）



导出：

| 路径 | 说明 |
| --- | --- |
| `@douzhenyu/design-system/react` | React 18+ |
| `@douzhenyu/design-system/vue` | Vue 3 |

`react` 与 `vue` 是可选 peer dependency，只装核心时不必安装它们。

安装后仍要引入三份 CSS，并在根节点加 `class="ds"`（可用 `DsProvider`）：

```js
import "@douzhenyu/design-system/fonts.css";
import "@douzhenyu/design-system/tokens.css";
import "@douzhenyu/design-system/components.css";
```

### React

```jsx
import { DsProvider, Button, Input, Switch, Slider, Dialog, Icon } from "@douzhenyu/design-system/react";

export function App() {
  return (
    <DsProvider>
      <Button variant="primary">保存</Button>
      <Switch defaultChecked onCheckedChange={console.log} />
      <Slider defaultValue={40} onChange={console.log} />
      <Icon name="folder" size={18} />
    </DsProvider>
  );
}
```

有状态组件支持受控 / 非受控（如 `checked` / `defaultChecked`、`value` / `defaultValue`、`open` / `defaultOpen`）。深色为默认；浅色用 `<DsProvider theme="light">` 或根节点 `data-theme="light"`。

### Vue

```js
import { DsProvider, Button, Input, Switch, Slider, Dialog, Icon } from "@douzhenyu/design-system/vue";
```

```vue
<template>
  <DsProvider>
    <Button variant="primary">保存</Button>
    <Switch v-model="on" />
    <Slider v-model="vol" />
    <Icon name="folder" :size="18" />
  </DsProvider>
</template>
```

Vue 侧优先 `v-model` / `modelValue`。

### 交互挂载

Slider、DatePicker、TimePicker、CommandPalette、Terminal、Navigation 滑动指示等仍复用核心 `mount*`。封装在 `useEffect` / `onMounted` 里挂载，在卸载时调用 `destroy`。核心脚本已做成同一节点可安全重复挂载，并清掉 `document` / `window` 监听，以兼容 React Strict Mode。`icons.js` 会在页面级挂上图标动效；`useIconMotion` 不要拆掉 `document.documentElement` 上的那组监听。

Switch、Checkbox、Select、Dialog、Tabs 等由框架自己管状态，不再调用会改 DOM 的 `mountSwitch` 一类函数。

### 不用封装时

仍可按本文前面的 class 用法，直接写 `ds-` 标记并手动调用 `mount*`。
