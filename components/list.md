# List 列表

用来连续展示同类条目。

## 状态

- 默认：文字 `color.text`，行与行之间用 `color.border` 或留白分开。
- 选中：背景 `color.selected`，文字 `color.text`，选中行圆角 12。选中在相邻条目间移动时，用一块滑动高亮跟着走，时长 220ms（`move`），不回弹。
- 状态灯：行首可以放一颗 8px 状态灯点。亮灯 `color.ledOn`（深色带轻微静态白色光晕），熄灯 `color.ledOff`，警示红灯 `color.ledAlert` 并带呼吸光晕。行尾状态字样用 `font.mono`。
- 选中项不加粗文字，避免文字宽度变化导致换行或位置偏移。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 禁用：文字 `color.disabledText`，不可点。

## 使用

用来连续展示同类条目。不要用列表放需要并排比较的大块内容，那种情况用卡片。
