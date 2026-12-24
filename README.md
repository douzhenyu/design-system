# 设计系统

这是之后做工具类软件时共用的设计规范。目前不绑定平台。

方向是「K · 灯带状态」：参考 Nothing 的科技感和简约，但不照搬它的品牌。黑白灰为主，红色只做状态。界面保持扁平，状态用一排小灯点表示，亮起的数量表示进度，红灯表示警示或录制。

视觉身份有两套：深色 `dark` 和浅色 `light`。结构、字体、圆角和灯带相同，只换颜色。默认是 `dark`。

呼吸光晕是设计要点：只有有颜色的点和组件发光并呼吸，目前是红色灯点和红色标签。黑、白、灰的点不发彩色光。深色里的白色亮灯保留轻微静态白色光晕，不呼吸。

颜色仍可以配置，但默认外观是方向 K。原来的 `blue`、`teal`、`ink` 已删除，被 K 取代。

## 文件

- `tokens/base.json`：固定数值，包括字体、间距、圆角、焦点描边、动效、文字提示延时、灯带、呼吸光晕
- `tokens/themes.json`：颜色配置。`dark` 和 `light` 两套方向 K，默认 `dark`
- `components/`：22 个组件的状态，以及什么时候用、什么时候不用

## 组件

### 基础（6）

- `components/button.md`：Button 按钮
- `components/input.md`：Input 输入框
- `components/card.md`：Card 卡片
- `components/list.md`：List 列表
- `components/navigation.md`：Navigation 导航
- `components/dialog.md`：Dialog 对话框

### 表单与选择（6）

- `components/switch.md`：Switch 开关
- `components/checkbox.md`：Checkbox 复选框
- `components/radio.md`：Radio 单选框
- `components/select.md`：Select 选择器
- `components/slider.md`：Slider 滑块
- `components/segmented-control.md`：Segmented Control 分段切换

### 反馈与浮层（5）

- `components/toast.md`：Toast 轻提示
- `components/tooltip.md`：Tooltip 文字提示
- `components/popover.md`：Popover / Menu 浮层与菜单
- `components/badge.md`：Badge / Tag 徽标与标签
- `components/progress.md`：Progress / Skeleton 进度与骨架屏

### 数据与布局（5）

- `components/tabs.md`：Tabs 标签页
- `components/table.md`：Table 表格
- `components/empty-state.md`：Empty State 空状态
- `components/drawer.md`：Drawer / Sheet 抽屉与面板
- `components/toolbar.md`：Toolbar 工具栏

## 怎么用颜色

组件只引用颜色名字，例如 `color.primary`，不写死色值。切换深色和浅色，或以后替换主题时，只替换 `tokens/themes.json` 里的那一套。

- `color.primary`：主按钮、选中分段、选中导航。深色是白块，浅色是黑块。上面的文字用 `color.onPrimary`。
- `color.selected`：列表、表格、选择器选项的选中底。
- `color.accent`：唯一的彩色，等于红色 `color.ledAlert`，只用于警示、录制等状态。
- 灯带：亮灯 `color.ledOn`，熄灯 `color.ledOff`，红灯 `color.ledAlert`。

键盘焦点描边使用 `color.focus`。

状态色：成功用亮灯表示，`color.success` 是亮灯色；警告用中性色加文字说明。只有错误和警示用红色 `color.danger`，红色浅底是 `color.dangerSoft`，红底上的红字是 `color.dangerText`。不再使用绿色和琥珀色。

## 字体

界面用 Inter 和思源黑体。读数用细体 300 和等宽数字。英文短标签和状态字样用 Space Mono 大写，字距 0.12em。

## 圆角

输入 12，卡片、对话框、浮层、抽屉 20，按钮、分段、导航、徽标与标签 999。小浮层如文字提示 12。复选框 18×18 用 6，保持方形。嵌套规则不变：内圆角 = 外圆角 − 间距，最小 4。

## 动效

动效按用途分开：按下和悬停 120ms，入场 200ms，退场 150ms，位移 220ms。轻微回弹只给导航、分段切换这类切换指示和小于 64 的小元素，对话框、抽屉、下拉面板和浮层不回弹。动画中途可以打断，从当前画面接着走。

## 呼吸光晕

- 周期 2.8s 一次来回，`ease-in-out`，无限循环，同一界面里的彩色元素同步。
- 只改光晕的透明度和扩散范围，点或组件本身的大小和颜色不变。
- 深色红点 `#FF3B30`：扩散 1.6× → 3.2× 点直径，不透明度 35% → 85%。深色红色标签：外圈 `0 0 14px 3px`，不透明度 30% → 70%。
- 浅色红点 `#D71921`：扩散 1.6× → 3.4×，不透明度 30% → 72%。浅色红色标签：外圈 `0 0 12px 2px`，不透明度 25% → 70%。
- 系统开启减少动态效果时，停止呼吸，保留最弱和最强之间的静态光晕。
- 光晕画在元素背后，不占布局，不挤动旁边内容。

## 文字提示延时

`tooltipDelay`：首次悬停 400ms，同一组内切换 0ms，离开 400ms 后重置，移向提示本身留 200ms 宽限。
