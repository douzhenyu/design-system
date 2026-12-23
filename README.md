# 设计系统

这是之后做工具类软件时共用的设计规范。目前不绑定平台。

方向是「弹性切换」：界面保持扁平，不用玻璃和立体阴影。动态感来自颜色变化、轻微缩放和短动画。

颜色不是固定的一种，而是可替换的配置。形状、间距、字体和动效是固定的。

## 文件

- `tokens/base.json`：固定数值，包括字体、间距、圆角、焦点描边、动效、文字提示延时
- `tokens/themes.json`：颜色配置。默认主题是 `blue`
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

组件只引用颜色名字，例如 `color.primary`，不写死色值。换主题时，只替换 `tokens/themes.json` 里的那一套。

键盘焦点描边使用 `color.focus`。

状态色有 `color.success`、`color.warning`、`color.danger`，以及对应的浅底 `color.successSoft`、`color.warningSoft`、`color.dangerSoft`，供轻提示、徽标和进度使用。

## 动效

动效按用途分开：按下和悬停 120ms，入场 200ms，退场 150ms，位移 220ms。轻微回弹只给导航、分段切换这类切换指示和小于 64 的小元素，对话框、抽屉、下拉面板和浮层不回弹。动画中途可以打断，从当前画面接着走。

## 文字提示延时

`tooltipDelay`：首次悬停 400ms，同一组内切换 0ms，离开 400ms 后重置，移向提示本身留 200ms 宽限。
