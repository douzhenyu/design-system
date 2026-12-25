# List 列表

用来连续展示同类条目。

## 状态

- 默认：文字 `color.text`，行与行之间用 `color.border` 或留白分开。
- 选中：背景 `color.selected`，文字 `color.text`，选中行圆角 12。选中在相邻条目间移动时，用一块滑动高亮跟着走，时长 220ms（`move`），不回弹。
- 状态灯：行首可以放一颗 7px 状态灯点（`led.dotSize`）。成功、完成、在线用绿灯 `color.ledSuccess`，进行中、同步、信息用蓝灯 `color.ledInfo`，错误、警示、录制用红灯 `color.ledAlert`，这三种彩色灯点都带呼吸光晕，参数相同，只是颜色不同。等待、未开始用熄灯 `color.ledOff`；警告用中性点加文字说明，不加黄色，不发光。行尾状态字样用 `font.mono`，彩色状态字分别用 `color.successText`、`color.infoText`、`color.dangerText`，中性状态字用 `color.textSecondary`。
- 选中项不加粗文字，避免文字宽度变化导致换行或位置偏移。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 禁用：文字 `color.disabledText`，不可点。

## 使用

用来连续展示同类条目。不要用列表放需要并排比较的大块内容，那种情况用卡片。
