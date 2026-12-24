# 变更记录

格式参考 Keep a Changelog，版本号遵循语义化版本（SemVer）。

## 版本策略

- `主版本.次版本.修订号`，当前为 `0.x` 阶段。
- `0.x` 阶段：次版本号变化可以包含不兼容改动；修订号只用于修复和小幅补充。
- `1.0.0` 之后：不兼容改动升主版本，兼容的新增升次版本，兼容的修复升修订号。
- 改名或删除 token、组件 class、状态规则都算不兼容改动，需在本文件写明替代项。
- 每个版本打附注标签 `vX.Y.Z`。版本号同时记录在 `tokens/base.json` 的 `meta.version`。

## [v0.1.0] - 2026-12-24

首个版本。

### 新增

- **方向 K「灯带状态」token**：`tokens/base.json`（字体、间距、圆角、焦点描边、动效、文字提示延时、灯带、呼吸光晕、浮层阴影）和 `tokens/themes.json`（深色 `dark`、浅色 `light` 两套）。
- **构建脚本** `scripts/build-tokens.mjs`：从上述 JSON 生成 `dist/tokens.css` 和 `dist/tokens.js`。
- **基础规范**：`components/icons.md` 图标、`components/typography.md` 字体、`components/accessibility.md` 无障碍、`components/layout.md` 页面布局。
- **页面布局 Layout**：新增 `layout` token，包括断点 640 / 960 / 1280 / 1600、内容最大宽度 720 / 1120 / 1440、12 列栅格（间距 16）、工具软件骨架（顶栏 48、侧栏 240、折叠侧栏 56、检查器 320、主区最小宽 480、页面内边距 24）。定义单栏、侧栏 + 主区、侧栏 + 主区 + 检查器三种骨架，以及响应式收起和独立滚动规则。网页参照 `src/components/layout.css`，示例页新增「页面布局」预览。
- **组件规范**：`components/` 下 44 个组件的尺寸、状态，以及什么时候用、什么时候不用。
- **网页参照组件**：`src/components/` 下各组件 CSS 与交互 JS，由 `index.css` 汇总；`examples/index.html` 提供本地预览，可切换深色 / 浅色和减少动态。
- **图标**：24 个 Kubai Line 描边图标，网格 24×24，线宽 1.5，含 22 个基础图标和 `bell-off`、`folder-open` 两个状态图标。悬停图标或所在控件时播放动作；`bell` ↔ `bell-off`、`folder` ↔ `folder-open` 点击切换并播放过渡，树形菜单的文件夹随展开状态切换。减少动态时保持静止。
- **本地字体**：`src/fonts/` 内置 Inter 与 Space Mono 拉丁子集 woff2，离线可用；中文回退系统黑体。

### 修复

- 浅色 `color.textSecondary` 由 `#6B6B6B` 改为 `#5F5F5F`。在浅色背景上的对比度：`#FFFFFF` 6.39:1，`#F2F2F2` 5.70:1，`#E6E6E6` 5.12:1，`#EDEDED` 5.45:1，均达到 WCAG 2.1 AA 正文要求的 4.5:1。

### 移除

- 删除已过时的 `scripts/gen-components.mjs`。

### 无障碍

- 深色与浅色的正文、次要文字和状态文字组合均满足 WCAG 2.1 AA；实测值见 `components/accessibility.md`。
