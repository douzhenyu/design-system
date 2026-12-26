# Button 按钮

用来触发一个动作，例如保存、运行。

## 状态

- 默认：背景 `color.primary`，文字 `color.onPrimary`。深色是白块配深字，浅色是黑块配白字。圆角全圆，高度 36。按钮不发光。
- 悬停：背景 `color.primaryPressed`，过渡 120ms。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`，不改变按钮尺寸。
- 按下：背景 `color.primaryPressed`，缩放到 0.96，时长 120ms。
- 次要：背景透明，1px 描边 `color.controlBorder`，文字 `color.text`。
- 危险：背景透明，1px 描边和文字 `color.danger`，只用于删除这类危险动作；确认前不发光。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可点。
- 加载：锁定按钮当前宽度，显示进行中，不可重复点击，避免宽度变化挤动旁边内容。加载中的按钮仍保持黑白，不变成蓝色。

## 使用

用来触发一个动作。不要用按钮做页面之间的跳转，那种情况用导航。

- Do：同一操作区仅保留一个主按钮，其余使用次要或危险按钮。
- Don't：在同组并排放置多个主按钮，或把按钮当纯文本导航链接堆砌。
