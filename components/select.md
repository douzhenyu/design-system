# Select 选择器

用来从一组选项里选一个，选项收在下拉面板里。

## 尺寸

触发框沿用输入框：高度 40，圆角 12（`radius.input`），边框 `color.inputBorder`，右侧放展开标记。下拉面板圆角 20，面板内边距 4，选项圆角 = 20 − 4 = 16（嵌套规则）。选项行高 36。

## 状态

- 收起：触发框背景 `color.surface`，边框 `color.inputBorder`，显示当前选中项或占位文字 `color.textSecondary`。
- 展开：边框 `color.focus`；面板背景 `color.surface`，描边 `color.border`。当前选中项背景 `color.selected`，文字 `color.text`，前面可以放一颗 7px 亮灯 `color.ledOn`。
- 悬停：触发框边框颜色略加深，过渡 120ms；面板里的选项悬停时，一块高亮在选项之间移动，高亮背景 `color.surfaceMuted`。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`；展开后键盘焦点在选项上时同样显示。
- 错误：边框改为 `color.danger`，下方用说明文字写出原因。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可展开。
- 选项禁用：文字 `color.disabledText`，不可选。

## 动效

面板从触发框一侧展开，入场 200ms，`ease-out`；退场 150ms，`ease-in`。面板不回弹。动画中途可以打断。减少动态时只淡入淡出，约 150ms。

## 布局

和输入框一样，说明文字和错误提示共用触发框下方的同一行，并始终预留这一行的高度（行高 16）。出错时只替换这一行的文字。选中项文字不加粗，触发框宽度固定，不随选中内容变化。

## 使用

用于互斥选项多于 5 个，或空间紧凑的情况。少于 4 个且经常切换时，优先用分段切换或单选框。

- Do：选项超过 4 项、或文本较长时使用 Select。
- Don't：只有 2–3 个高频短选项时藏进下拉（改用 Segmented Control）。
