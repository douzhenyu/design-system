# 变更记录

格式参考 Keep a Changelog，版本号遵循语义化版本（SemVer）。

## 版本策略

- `主版本.次版本.修订号`，当前为 `0.x` 阶段。
- `0.x` 阶段：次版本号变化可以包含不兼容改动；修订号只用于修复和小幅补充。
- `1.0.0` 之后：不兼容改动升主版本，兼容的新增升次版本，兼容的修复升修订号。
- 改名或删除 token、组件 class、状态规则都算不兼容改动，需在本文件写明替代项。
- 每个版本打附注标签 `vX.Y.Z`。版本号同时记录在 `tokens/base.json` 的 `meta.version`。

## [Unreleased]

## [v0.2.1] - 2026-12-25

v0.2.0 之后的修复和小幅补充。

### 修复

- 参照页 12 处：Composer 去掉输入区内部的直角焦点框，保留外框焦点环；Thinking Trace 标题行圆角回到 20；Message Bubble 的状态灯与第一行文字垂直居中，对方气泡的浅色边界改用 `controlBorder`；Notification 的状态灯与标题行垂直居中；Command Palette 搜索框聚焦改为浅底，五条命令的图标改为 `plus`、`folder-open`、`settings`、`download`、`close`；Upload 的图标和文字上下居中，虚线边框加强；Date Picker 去掉触发器上多出来的焦点描边，范围模式点第一天只记起点并保持面板打开，重新选起点时输入框只显示新起点；Tag Input 和 Badge 的关闭叉改为 14×14，右端留出内边距；Table 的「完成」改为成功绿灯；Tooltip 的文字按钮按内容宽度显示；One-time Code 只保留组件自己的焦点圈。
- 去掉网站和组件参照里的解释性小字：首页安装说明下的 React / Vue 提示、六张展示卡的说明、组件页和图标页搜索框下的说明、各页页脚左侧的「方向 K · 灯带状态 · v0.2.0 · 规范不绑定平台」，以及参照页标题下的说明和演示里的规则说明。验证码的校验结果仍会显示。文档页正文保留。

- 组件和图标搜索框的搜索图标不再和占位文字重叠。首页标题上方的「K · LED STRIP」和下面的说明「黑白灰做界面。颜色只表示成功、进行中和错误。进度用灯带亮起的数量表示。」已去掉。

- 根路径增加跳转到 `site/index.html`，并加入 `.nojekyll`，避免 GitHub Pages 忽略以下划线开头的组件文件。
- 仓库改为公开后，安装说明不再写仓库是私有的。
- 端到端检查后的修复：补上站点图标 `favicon.svg`；Steps 序号和 Upload 状态文字从阶梯外的 11px 改回 12px；Steps 序号与文字的间距从 6px 改为 8px，React 和 Vue 封装同步；文档页不再把未打包的 Noto Sans SC 写成已本地托管。
- Notification 和 Popconfirm 打开时，面板会移回视口安全边距内，避免贴左边时被裁掉。
- 网站组件卡片在日期、时间、选择器、菜单、确认气泡、通知、悬浮卡和文字提示打开时不再裁切浮层。窄屏文档表格的长路径会换行，不再撑出页面。
- Vue 的 Notification 在没有绑定 `v-model` 时，点击铃铛可以打开和关闭。

## [v0.2.0] - 2026-12-25

在 v0.1.0 之后的一次发布。对外名称改为「不二设计」。

### 变更

- **名称**：对外名称改为「不二设计」。网站、README、组件参照页和 package 描述使用这个名字。仓库名和包名仍是 `design-system`。
- **图标展示与聚焦动效**：组件参照页的图标展示格和 README 图标预览把展示用图标放到 32px，英文名和中文名保留但减轻。32 只用于展示，使用尺寸仍是 16、18、20。键盘焦点（`focus-visible`）落到图标或它所在的控件时播放一次动作，减少动态时保持静止。图标区说明写明悬停或聚焦会播放。README 开头增加目录。
- **图标展示格名称**：展示格名称保持 caption 12 和次要文字色，避免对比度不足。

### 文档

- **README**：重做说明页，加入从 `examples/index.html` 截取的深色和浅色预览，包括组件概览、状态灯与灯带、图标一览、页面布局骨架和 Terminal / Log。组件清单补上 Terminal / Log，「AI 对话」由 5 个改为 6 个，与 45 个组件一致。

### 新增

- **React / Vue 封装**：新增薄封装，入口是 `@douzhenyu/design-system/react` 和 `@douzhenyu/design-system/vue`。封装直接输出与组件参照相同的标记，挂载后接入交互，卸载时清理。
- **展示网站**：新增 `site/`，包括首页、组件浏览、图标浏览和文档。页面结构参考枯白网站的分区，外观和组件使用方向 K。README 增加网站入口。
- **框架接入**：新增根目录 `package.json`，包名 `@douzhenyu/design-system`，版本 `0.1.0`，`private: true`。其他项目可以用 `npm install github:douzhenyu/design-system` 以 git 依赖安装。导出路径包括 `./fonts.css`、`./tokens.css`、`./tokens`、`./tokens.js`、`./components.css`、`./icons.js`、`./components/*`，并用 `./*` 保留按仓库路径引用。新增 `docs/frameworks.md`，说明安装、样式引入、根节点与主题、React 和 Vue 的 class 写法、交互脚本的挂载时机，以及非网页项目的对照方式。README 和 AGENTS.md 指向这份说明。
- **Terminal / Log 终端或日志**：新增第 45 个组件，规范 `components/terminal.md`，网页参照 `src/components/terminal.css` 和 `src/components/terminal.js`。用于持续追加 shell 输出和运行日志：标题栏有 `terminal` 图标、状态灯和停止、下载、跟随最新；输出区用等宽字体，命令行带提示符 `$`，日志行可带时间和级别；底部状态行显示跟随状态和行数。状态包括默认、等待、持续输出、跟随最新、暂停跟随、完成、错误、空、悬停、聚焦和禁用。级别不用黄色：错误红、信息或运行蓝、成功绿、警告和普通输出用中性色。
- **10 个图标**：从 Kubai Line 线性风格补入 paperclip、file、terminal、square、play、wrench、download、rotate-ccw、settings、bot，24×24、线宽 1.5、`currentColor`，保留 `data-l` 动效分层，并接入各自的悬停动作。图标共 32 个，另有 2 个状态图标。
- **用途间距**：`tokens/base.json` 新增 `space.role.inline` 8、`space.role.stack` 8、`space.role.insetCompact` 12、`space.role.inset` 16、`space.role.insetLoose` 24、`space.role.section` 32，由 `scripts/build-tokens.mjs` 生成到 `dist/tokens.css` 和 `dist/tokens.js`。
- **安全边距**：新增 `layout.safeMargin.default` 24 和 `layout.safeMargin.compact` 16，规则写入 `components/layout.md`。内容留在页面内边距之内；浮层、对话框、轻提示离边缘至少留同样距离；有系统安全区时在其外再叠加。网页参照在 `.ds-shell` 外缘和 `.ds-container` 左右内边距叠加 `env(safe-area-inset-*)`；对话框和命令面板宽度不超过 `100% − 2 × 安全边距`。
- **8 列跨列映射**：可用宽度 640–959 时，`.ds-col-N` 按 1→1、2→2、3→2、4→4、5→4、6→4、7→6、8→8、9→8、10→8、11→8、12→8 换算，容器查询和媒体查询一致。媒体查询下可用宽度 < 640 时补上所有跨列占满 4 列。

### 修复

- **React / Vue 默认结构**：Upload 补上 `ds-drop` 与 `ds-upload-list`；Composer 对齐 `ds-composer-wrap` 与更多菜单；Chart 默认渲染示例图表。Notification、Toast、Badge、TagInput 等关闭或操作图标改为 Kubai 图标。Progress 与 Steps 旁注改为 12px。DatePicker 等补上示例中的图标。

- **React / Vue 封装标记**：组件 DOM 与 class 对齐 `examples/index.html` 与组件 CSS。修正 Slider、Badge/Tag、Progress 灯带、SegmentedControl、Tabs、Tooltip、Accordion、NumberInput、Table、EmptyState 等；清理错误宿主 class；Vue Select 在 setup 注册卸载清理；Dialog 归还焦点；Icon 动效钩子不再拆掉页面级监听。

- **组件间距回到阶梯**：组件和示例页的 padding / margin / gap 改为引用间距 token。阶梯外的 6 收到 8，10 收到 8 或 12，14 收到 12 或 16，2 和 3 收到 4，对话框内边距 20 改为 24，示例页 28 改为 32、80 改为 32。表格单元格上下内边距改回规范的 8；消息气泡内边距改为上下 8、左右 16，规范和实现一致。灯带点间距 5 保留。
- **圆角**：折叠面板每项和思考过程外框由 16 改为 20；标签页由 8 改为 999；文字提示的触发按钮去掉 8 的覆盖，恢复按钮胶囊 999；轻提示关闭按钮改为 999；单独使用的图标按钮由 8 改为 12，工具栏内的图标按钮保留嵌套结果 8；图表图例按钮和步骤按钮由 4 改为 12。下拉选项、命令面板条目、时间选择选项的 16 是嵌套结果 20 − 4，保留。
- **字号**：骨架分区标题 11 改为 12，日期格和思考过程正文 13 改为 14，数字输入加减号 18 改为 20（按钮仍为 32×32），示例页的 11、13、16 分别改为 12、14、20。
- **文档**：`components/list.md` 的状态灯由 8px 改为 7px，与 `led.dotSize` 一致；`AGENTS.md` 和 `README.md` 补上用途间距和安全边距。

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
