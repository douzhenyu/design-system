# 不二设计

之后做工具类软件时共用的设计规范。目前不绑定平台。

当前版本 `v0.2.0`，变更记录见 [`CHANGELOG.md`](CHANGELOG.md)。

展示网站在 [`site/index.html`](site/index.html)，用静态服务器打开。页面包括首页、组件、图标和文档。

## 目录

- [怎么在工具里引用](#怎么在工具里引用)
- [框架接入](docs/frameworks.md)
- [文件](#文件)
- [组件](#组件)
- [图标](#图标)
- [怎么用颜色](#怎么用颜色)
- [字体](#字体)
- [无障碍](#无障碍)
- [圆角](#圆角)
- [动效](#动效)
- [呼吸光晕](#呼吸光晕)
- [文字提示延时](#文字提示延时)
- [页面布局](#页面布局)
- [版本](#版本)

方向是 **「K · 灯带状态」**：参考 Nothing 的科技感和简约，但不照搬它的品牌。黑白灰为主，颜色只做状态。界面保持扁平，状态用小灯点表示，进度灯带亮起的数量表示进度。

<table>
  <tr>
    <td width="50%"><img src="docs/images/overview-dark.png" alt="深色组件预览：按钮、输入框、卡片和列表" /></td>
    <td width="50%"><img src="docs/images/overview-light.png" alt="浅色组件预览：按钮、输入框、卡片和列表" /></td>
  </tr>
  <tr>
    <td align="center">深色 · 默认</td>
    <td align="center">浅色</td>
  </tr>
</table>

视觉身份有两套：深色 `dark` 和浅色 `light`。结构、字体、圆角和灯带相同，只换颜色。默认是 `dark`。

| 状态 | 含义 |
| --- | --- |
| 绿 | 成功、完成、在线 |
| 蓝 | 进行中、同步、信息 |
| 红 | 错误、警示、录制、危险 |
| 黑白灰 | 界面本身，以及等待、未开始、警告 |

呼吸光晕是设计要点：只有有颜色的点和组件发光并呼吸，也就是红、绿、蓝灯点和红、绿、蓝状态标签。黑、白、灰的点不发彩色光。深色里的白色亮灯保留轻微静态白色光晕，不呼吸。

颜色仍可以配置，但默认外观是方向 K。原来的 `blue`、`teal`、`ink` 已删除，被 K 取代。

## 怎么在工具里引用

仓库里的 `src/components/` 和 `examples/` 是**网页参照实现**：用原生 HTML / CSS / JS，不依赖 React 或 Vue。规范本身仍然不绑定平台。如果你的工具不是网页，把这里当作对照标准，在目标平台按同样的 token 和状态去实现。

1. 改 `tokens/base.json` 或 `tokens/themes.json` 后，在仓库根目录运行：

```bash
node scripts/build-tokens.mjs
```

会生成（并应提交）`dist/tokens.css` 和 `dist/tokens.js`。不要手改 `dist/`。

2. 在网页工具里引入：

```html
<link rel="stylesheet" href="path/to/design-system/src/fonts/fonts.css" />
<link rel="stylesheet" href="path/to/design-system/dist/tokens.css" />
<link rel="stylesheet" href="path/to/design-system/src/components/index.css" />
```

深色是默认（`:root`）。浅色给根节点加 `data-theme="light"`。减少动态效果时，给宿主加 class `ds-reduced`（或跟随系统 `prefers-reduced-motion`）。

3. 组件 class 以 `ds-` 开头，例如 `ds-btn ds-btn-primary`。交互脚本在同名的 `.js` 里（如 `slider.js`、`drawer.js`），按需用 ES module 引入。

4. 本地预览：用任意静态服务器打开 [`examples/index.html`](examples/index.html)，或直接用浏览器打开该文件。页内可切换深色 / 浅色和减少动态。

React、Vue、Svelte 等框架项目可以用 git 依赖安装本仓库，接入步骤见 [框架接入说明](docs/frameworks.md)。

已提供 React / Vue 薄封装：`@douzhenyu/design-system/react` 与 `@douzhenyu/design-system/vue`（可选 peer）。用法见同一文档的「React / Vue 组件封装」。

## 文件

| 路径 | 内容 |
| --- | --- |
| [`tokens/base.json`](tokens/base.json) | 固定数值，包括字体、间距、圆角、焦点描边、动效、文字提示延时、灯带、呼吸光晕、浮层阴影、页面布局，以及版本号 `meta.version` |
| [`tokens/themes.json`](tokens/themes.json) | 颜色配置。`dark` 和 `light` 两套方向 K，默认 `dark` |
| [`components/`](components/) | 45 个组件的状态，以及什么时候用、什么时候不用 |
| [`components/layout.md`](components/layout.md) | 页面布局规范（断点、内容宽度、栅格与 8 列跨列映射、用途间距、安全边距、工具软件骨架、响应式收起、独立滚动） |
| [`components/icons.md`](components/icons.md) | 图标规范（描边、24×24 网格、线宽 1.5、尺寸 16 / 18 / 20、颜色和名称要求） |
| [`components/typography.md`](components/typography.md) | 字体规范（字族、字号、等宽数字与短标签、网页本地字体与中文子集说明） |
| [`components/accessibility.md`](components/accessibility.md) | 统一无障碍规范（对比度实测、焦点与键盘、语义、减弱动效、热区底线） |
| [`src/icons/`](src/icons/) | 32 个描边图标和 2 个状态图标（bell-off、folder-open）SVG，网页参照用 |
| [`src/fonts/`](src/fonts/) | Inter 与 Space Mono 本地 woff2 字体与 `fonts.css`，网页参照用 |
| [`scripts/build-tokens.mjs`](scripts/build-tokens.mjs) | 从 JSON 生成 `dist/tokens.css` 与 `dist/tokens.js` |
| [`dist/tokens.css`](dist/tokens.css) / [`dist/tokens.js`](dist/tokens.js) | 代码可直接读取的 token（由脚本生成，勿手改） |
| [`src/components/`](src/components/) | 网页参照实现（每组件一个 CSS，有交互的另有 JS） |
| [`examples/index.html`](examples/index.html) | 45 个组件的本地预览，末尾有图标一览和页面布局预览，可切换深色 / 浅色 |
| [`CHANGELOG.md`](CHANGELOG.md) | 版本策略与各版本变更记录 |
| [`AGENTS.md`](AGENTS.md) | 给其他 agent 的接入指南与缺项自绘规则 |
| [`docs/images/`](docs/images/) | 本页预览图，截自 `examples/index.html` |
| [`package.json`](package.json) | 包名 `@douzhenyu/design-system` 与导出路径（含 `/react`、`/vue`），供其他项目用 git 依赖安装 |
| [`packages/react`](packages/react) | React 18+ 薄封装 |
| [`packages/vue`](packages/vue) | Vue 3 薄封装 |
| [`docs/frameworks.md`](docs/frameworks.md) | 框架接入说明：git 依赖安装，class 用法，以及 React / Vue 组件封装 |

## 组件

共 45 个。

### 基础（6）

- [`components/button.md`](components/button.md)：Button 按钮
- [`components/input.md`](components/input.md)：Input 输入框
- [`components/card.md`](components/card.md)：Card 卡片
- [`components/list.md`](components/list.md)：List 列表
- [`components/navigation.md`](components/navigation.md)：Navigation 导航
- [`components/dialog.md`](components/dialog.md)：Dialog 对话框

### 表单与选择（6）

- [`components/switch.md`](components/switch.md)：Switch 开关
- [`components/checkbox.md`](components/checkbox.md)：Checkbox 复选框
- [`components/radio.md`](components/radio.md)：Radio 单选框
- [`components/select.md`](components/select.md)：Select 选择器
- [`components/slider.md`](components/slider.md)：Slider 滑块
- [`components/segmented-control.md`](components/segmented-control.md)：Segmented Control 分段切换

### 反馈与浮层（5）

- [`components/toast.md`](components/toast.md)：Toast 轻提示
- [`components/tooltip.md`](components/tooltip.md)：Tooltip 文字提示
- [`components/popover.md`](components/popover.md)：Popover / Menu 浮层与菜单
- [`components/badge.md`](components/badge.md)：Badge / Tag 徽标与标签
- [`components/progress.md`](components/progress.md)：Progress / Skeleton 进度与骨架屏

### 数据与布局（5）

- [`components/tabs.md`](components/tabs.md)：Tabs 标签页
- [`components/table.md`](components/table.md)：Table 表格
- [`components/empty-state.md`](components/empty-state.md)：Empty State 空状态
- [`components/drawer.md`](components/drawer.md)：Drawer / Sheet 抽屉与面板
- [`components/toolbar.md`](components/toolbar.md)：Toolbar 工具栏

### 输入扩展（7）

- [`components/textarea.md`](components/textarea.md)：Textarea 多行输入框
- [`components/number-input.md`](components/number-input.md)：Number Input 数字输入 / 步进器
- [`components/tag-input.md`](components/tag-input.md)：Tag Input 标签输入框
- [`components/one-time-code.md`](components/one-time-code.md)：One-time Code 验证码输入
- [`components/date-picker.md`](components/date-picker.md)：Date Picker 日期选择
- [`components/time-picker.md`](components/time-picker.md)：Time Picker 时间选择
- [`components/upload.md`](components/upload.md)：Upload 文件上传

### 导航与结构（4）

- [`components/command-palette.md`](components/command-palette.md)：Command Palette 命令面板
- [`components/accordion.md`](components/accordion.md)：Accordion 折叠面板
- [`components/tree.md`](components/tree.md)：Tree 树形控件
- [`components/steps.md`](components/steps.md)：Steps 步骤条

### 反馈与资料（3）

- [`components/notification.md`](components/notification.md)：Notification 通知
- [`components/popconfirm.md`](components/popconfirm.md)：Popconfirm 气泡确认
- [`components/hover-card.md`](components/hover-card.md)：Hover Card 悬浮资料卡

### 数据展示（3）

- [`components/avatar.md`](components/avatar.md)：Avatar 头像
- [`components/code-block.md`](components/code-block.md)：Code Block 代码块
- [`components/chart.md`](components/chart.md)：Chart 图表

### AI 对话（6）

- [`components/message-bubble.md`](components/message-bubble.md)：Message Bubble 消息气泡
- [`components/composer.md`](components/composer.md)：Composer 对话输入栏
- [`components/thinking-trace.md`](components/thinking-trace.md)：Thinking Trace 思考过程
- [`components/streaming-text.md`](components/streaming-text.md)：Streaming Text 流式文本
- [`components/approval-card.md`](components/approval-card.md)：Approval Card 审批卡片
- [`components/terminal.md`](components/terminal.md)：Terminal / Log 终端或日志

<table>
  <tr>
    <td width="50%"><img src="docs/images/terminal-dark.png" alt="深色 Terminal / Log：持续输出并跟随最新" /></td>
    <td width="50%"><img src="docs/images/terminal-light.png" alt="浅色 Terminal / Log：持续输出并跟随最新" /></td>
  </tr>
  <tr>
    <td align="center">Terminal / Log · 深色</td>
    <td align="center">Terminal / Log · 浅色</td>
  </tr>
</table>

## 图标

见 [`components/icons.md`](components/icons.md)。只用描边图标，网格 24×24，线宽 1.5；尺寸只用 16、18、20。图标是动态的：悬停图标或它所在的控件，或用键盘把焦点移到图标或它所在的控件时，播放各自的动作，减少动态时保持静止。bell 和 folder 可以切换状态（bell-off、folder-open），切换时播放过渡。

<table>
  <tr>
    <td width="50%"><img src="docs/images/icons-dark.png" alt="深色图标一览：32 个描边图标，以及三种尺寸和颜色状态" /></td>
    <td width="50%"><img src="docs/images/icons-light.png" alt="浅色图标一览：32 个描边图标，以及三种尺寸和颜色状态" /></td>
  </tr>
  <tr>
    <td align="center">深色</td>
    <td align="center">浅色</td>
  </tr>
</table>

## 怎么用颜色

组件只引用颜色名字，例如 `color.primary`，不写死色值。切换深色和浅色，或以后替换主题时，只替换 `tokens/themes.json` 里的那一套。

- `color.primary`：主按钮、选中分段、选中导航。深色是白块，浅色是黑块。上面的文字用 `color.onPrimary`。
- `color.selected`：列表、表格、选择器选项的选中底。
- `color.accent`：红色，等于 `color.ledAlert` 和 `color.danger`，只用于错误、警示、录制、危险等状态。
- 颜色只出现在状态灯点、状态标签和状态字上。按钮、导航、选中态继续用黑白，不变成绿或蓝。
- 灯点：亮灯 `color.ledOn`，熄灯 `color.ledOff`，绿灯 `color.ledSuccess`，蓝灯 `color.ledInfo`，红灯 `color.ledAlert`。

键盘焦点描边使用 `color.focus`。

<table>
  <tr>
    <td width="50%"><img src="docs/images/status-dark.png" alt="深色状态标签和进度灯带" /></td>
    <td width="50%"><img src="docs/images/status-light.png" alt="浅色状态标签和进度灯带" /></td>
  </tr>
  <tr>
    <td align="center">状态灯与灯带 · 深色</td>
    <td align="center">状态灯与灯带 · 浅色</td>
  </tr>
</table>

状态色：

| 状态 | 灯点 | 标签底 / 标签字 | 深色灯点 · 文字 · 浅底 | 浅色灯点 · 文字 · 浅底 |
| --- | --- | --- | --- | --- |
| 绿：成功、完成、在线 | `color.ledSuccess` | `color.successSoft` / `color.successText` | `#30D158` · `#5BE07E` · `rgba(48, 209, 88, 0.12)` | `#167A36` · `#12652C` · `rgba(22, 122, 54, 0.10)` |
| 蓝：进行中、同步、信息 | `color.ledInfo` | `color.infoSoft` / `color.infoText` | `#0A84FF` · `#5AA9FF` · `rgba(10, 132, 255, 0.12)` | `#0B5FFF` · `#0847C7` · `rgba(11, 95, 255, 0.10)` |
| 红：错误、警示、录制、危险 | `color.ledAlert` | `color.dangerSoft` / `color.dangerText` | `#FF3B30` · `#FF6B62` · `rgba(255, 59, 48, 0.12)` | `#D71921` · `#B8121A` · `rgba(215, 25, 33, 0.10)` |
| 等待、未开始 | 熄灯 `color.ledOff` | 中性 | 中性 | 中性 |
| 警告 | 中性点 | 中性底加文字说明 | 中性 | 中性 |

- `color.success` 等于 `color.ledSuccess`，`color.info` 等于 `color.ledInfo`，`color.danger` 等于 `color.ledAlert`。
- 警告不用黄色，仍用中性色加文字说明。
- 进度灯带：已完成的点保持亮灯 `color.ledOn`（深色白、浅色黑），当前正在进行的那一颗是蓝灯 `color.ledInfo` 并呼吸，失败或中断的那一颗是红灯 `color.ledAlert` 并呼吸，未到的是熄灯。整条进度不染成绿色；全部完成后，状态处可以用绿灯表示成功。
- 危险按钮继续红色描边，确认前不发光。

## 字体

见 [`components/typography.md`](components/typography.md)。界面用 Inter 和思源黑体。读数用细体 300 和等宽数字。英文短标签和状态字样用 Space Mono 大写，字距 0.12em。网页参照已内置 `src/fonts/` 本地字体（离线可用，中文字体走系统回退）。

## 无障碍

见 [`components/accessibility.md`](components/accessibility.md)。正文对比度 ≥ 4.5:1、颜色不单独表意、键盘焦点 `2px` 外偏移 `2px`、纯图标按钮配中文可读名称与提示、浮层支持 `Escape` 关闭并归还焦点、遵循 `prefers-reduced-motion`。

## 圆角

输入 12，卡片、对话框、浮层、抽屉 20，按钮、分段、导航、徽标与标签 999。小浮层如文字提示 12。复选框 18×18 用 6，保持方形。嵌套规则不变：内圆角 = 外圆角 − 间距，最小 4。

## 动效

动效按用途分开：按下和悬停 120ms，入场 200ms，退场 150ms，位移 220ms。轻微回弹只给导航、分段切换这类切换指示和小于 64 的小元素，对话框、抽屉、下拉面板和浮层不回弹。动画中途可以打断，从当前画面接着走。

## 呼吸光晕

- 周期 2.8s 一次来回，`ease-in-out`，无限循环，同一界面里的彩色元素同步。
- 只改光晕的透明度和扩散范围，点或组件本身的大小和颜色不变。
- 深色彩色灯点（红 `#FF3B30`、绿 `#30D158`、蓝 `#0A84FF`）：扩散 1.6× → 3.2× 点直径，不透明度 35% → 85%。深色彩色标签：外圈 `0 0 14px 3px`，不透明度 30% → 70%。
- 浅色彩色灯点（红 `#D71921`、绿 `#167A36`、蓝 `#0B5FFF`）：扩散 1.6× → 3.4×，不透明度 30% → 72%。浅色彩色标签：外圈 `0 0 12px 2px`，不透明度 25% → 70%。
- 绿、蓝的光晕参数与同模式的红色相同，只换光晕颜色。
- 深色白色亮灯只有轻微静态白色光晕，不呼吸；浅色亮灯无光晕。开关滑块不发光。
- 系统开启减少动态效果时，停止呼吸，保留最弱和最强之间的静态光晕。
- 光晕画在元素背后，不占布局，不挤动旁边内容。

## 文字提示延时

`tooltipDelay`：首次悬停 400ms，同一组内切换 0ms，离开 400ms 后重置，移向提示本身留 200ms 宽限。

## 页面布局

见 [`components/layout.md`](components/layout.md)。断点按可用宽度分为 640、960、1280、1600。内容最大宽度 720、1120、1440。栅格 12 列，间距 16。工具软件骨架：顶栏 48，侧栏 240，折叠后 56，检查器 320，主区最小宽 480，页面内边距 24。用途间距 `space.role.*`：图标与文字 8、相关条目之间 8、紧凑内边距 12、卡片内边距 16、对话框与页面内边距 24、区块之间 32。安全边距默认 24，可用宽度 < 640 时 16；浮层、轻提示离边缘至少留同样距离；有系统安全区时在其外再叠加。640–959 的 8 列栅格按 `components/layout.md` 的跨列映射换算。

<table>
  <tr>
    <td width="50%"><img src="docs/images/layout-dark.png" alt="深色页面布局骨架：侧栏、主区和检查器" /></td>
    <td width="50%"><img src="docs/images/layout-light.png" alt="浅色页面布局骨架：侧栏、主区和检查器" /></td>
  </tr>
  <tr>
    <td align="center">侧栏 + 主区 + 检查器 · 深色</td>
    <td align="center">侧栏 + 主区 + 检查器 · 浅色</td>
  </tr>
</table>

## 版本

当前 `v0.2.0`。版本策略和变更记录见 [`CHANGELOG.md`](CHANGELOG.md)。
