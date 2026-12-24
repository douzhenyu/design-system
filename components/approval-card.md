# Approval Card 审批卡片

用来让用户批准或拒绝助手将要执行的操作。

## 尺寸

沿用卡片：背景 `color.surface`，描边 `color.border`，圆角 20，内边距 16。顶部一行状态：一颗 7px 状态灯点加 `font.mono` 状态字样。标题 `label` 14/20，颜色 `color.text`，说明要执行的操作。操作内容（例如命令、文件改动）放在一个嵌套区域里，背景 `color.surfaceMuted`，内边距 12，圆角 = 20 − 16 = 4（嵌套规则）；命令用代码块样式。底部按钮行与内容间距 12，按钮之间间距 8：拒绝用次要按钮，批准用主按钮；危险操作用危险按钮样式，确认前不发光。

## 状态

- 等待批准：灯点用熄灯 `color.ledOff`，状态字 `WAITING` 或“等待批准”，颜色 `color.textSecondary`。等待批准属于等待，不用蓝灯；助手正在执行已批准的操作时，可以用蓝灯 `color.ledInfo` 表示进行中。
- 已批准：灯点用绿灯 `color.ledSuccess`，带呼吸光晕（`glow.successDot`），状态字 `APPROVED`，颜色 `color.successText`。按钮换成结果文字。
- 已拒绝：灯点用熄灯 `color.ledOff`，状态字“已拒绝”，颜色 `color.textSecondary`。拒绝是用户的选择，不用红色。
- 已过期：灯点用熄灯 `color.ledOff`，状态字“已过期”，颜色 `color.textSecondary`，按钮不可点。
- 执行失败：灯点用红灯 `color.ledAlert`，带呼吸光晕（`glow.alertDot`），写出原因。
- 悬停、聚焦、按下：按钮沿用 Button 的状态；聚焦时外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 处理中：点批准后按钮进入加载状态，锁定宽度，不可重复点击。

卡片本身不发光，只有彩色状态灯点发光并呼吸。

## 布局

状态变化只换灯点和状态字，按钮行换成结果文字时卡片高度尽量不变，结果文字所在行预留按钮高度。

## 使用

用于助手执行有影响的操作前请求用户同意。普通的删除确认用气泡确认或对话框。
