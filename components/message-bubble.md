# Message Bubble 消息气泡

用来显示对话里的一条消息，区分用户发出的和对方或助手回复的。

## 尺寸

最大宽度为所在区域的 80%。圆角 20，内边距上下 10、左右 14。文字 `body` 15/22。同一方连续的多条消息间距 4，不同方之间间距 12。气泡里的时间用 `caption` 12/16，颜色 `color.textSecondary`，等宽数字。

## 类型

- 用户：靠一侧排列，背景 `color.primary`，文字 `color.onPrimary`。深色是白底深字，浅色是黑底白字。
- 对方或助手：靠另一侧排列，背景 `color.surface`，描边 `color.border`，文字 `color.text`。助手的回复也可以不用气泡，直接排在内容区，文字 `color.text`。
- 系统提示：居中，不用气泡，文字 `caption` 12/16，颜色 `color.textSecondary`。

## 状态

- 默认：如上。
- 发送中：气泡旁一颗 7px 蓝灯 `color.ledInfo`，带呼吸光晕（`glow.infoDot`）。
- 已送达或已完成：不加标记，或用一颗熄灯；需要明确表示完成时用绿灯 `color.ledSuccess`。
- 发送失败：气泡旁一颗 7px 红灯 `color.ledAlert`，带呼吸光晕（`glow.alertDot`），旁边提供“重试”，文字 `color.dangerText`。
- 悬停：消息的次要操作（复制等）在悬停或键盘焦点进入时显现，但始终占着位置。
- 聚焦：可操作的消息外侧 2px 描边，外偏 2px，颜色 `color.focus`。

气泡本身不发光，只有彩色状态灯点发光并呼吸。

## 布局

发送中变为已送达或失败时，只换状态标记，气泡位置和尺寸不变。

## 使用

用于对话式界面里逐条显示消息。普通的说明文字不用气泡。
