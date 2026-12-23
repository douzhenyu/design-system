# Button 按钮

用来触发一个动作，例如保存、运行。

## 状态

- 默认：背景 `color.primary`，文字用与主色对比足够的颜色。圆角全圆，高度 36。
- 悬停：背景 `color.primaryPressed`，过渡 120ms。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`，不改变按钮尺寸。
- 按下：背景 `color.primaryPressed`，缩放到 0.96，时长 120ms。
- 次要：背景 `color.primarySoft`，文字 `color.text`。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可点。
- 加载：锁定按钮当前宽度，显示进行中，不可重复点击，避免宽度变化挤动旁边内容。

## 使用

用来触发一个动作。不要用按钮做页面之间的跳转，那种情况用导航。
