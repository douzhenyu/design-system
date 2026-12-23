# Toolbar 工具栏

用来把当前工作区的高频操作放在一起。

## 尺寸

背景 `color.surface`，1px 描边 `color.border`，高度 40 或 44，同一套界面只用其中一种。按 4px 间距网格排列，内部控件间距 4，分组之间用 1px `color.border` 分隔线，两侧间距 8。内部控件圆角按嵌套规则：外层圆角 − 间距，最小 4。

## 状态

- 默认：图标颜色 `color.textSecondary`。
- 悬停：图标按钮背景 `color.surfaceMuted`，过渡 120ms。图标含义用文字提示说明，同一工具栏内的提示共用一组延时（`tooltipDelay`）。
- 当前开启：切换类按钮背景 `color.primarySoft`，图标 `color.primary`。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 按下：缩放到 0.96，时长 120ms。
- 禁用：图标 `color.disabledText`，不可点。

工具栏内按钮尺寸固定，状态变化不改变工具栏高度，也不挤动旁边的按钮。

## 使用

用于汇集当前工作区的高频操作。不要放导航跳转，那种情况用导航；低频设置也不要放进来，收进浮层或菜单。
