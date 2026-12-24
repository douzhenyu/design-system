# Upload 文件上传

用来选择或拖入文件上传，并显示每个文件的进度和结果。

## 尺寸

拖放区圆角 20，1px 虚线描边 `color.inputBorder`，背景 `color.surface`，内边距 24，内容居中。中间一句说明 `body` 15/22，颜色 `color.textSecondary`，下面一个次要按钮“选择文件”。文件列表在拖放区下方，间距 12；每个文件一行，行高 40，圆角 12，行间距 4。行内文件名 `label` 14/20，大小和状态用 `caption` 12/16 和等宽数字。

## 状态

- 默认：如上。
- 悬停：拖放区描边略加深，过渡 120ms。
- 拖入上方：描边改为 `color.focus`，背景 `color.surfaceMuted`，过渡 120ms。
- 聚焦：拖放区或其中的按钮获得键盘焦点时，外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 上传中：文件行左侧一颗 7px 蓝灯 `color.ledInfo`，带呼吸光晕（`glow.infoDot`）；进度用 12 颗灯带，已完成的点亮灯 `color.ledOn`，当前那一颗蓝灯，未到的熄灯；也可以用线性进度条，已完成段 `color.primary`。
- 完成：绿灯 `color.ledSuccess`，带呼吸光晕（`glow.successDot`），状态字 `color.successText`。
- 失败或被拒绝：红灯 `color.ledAlert`，带呼吸光晕（`glow.alertDot`），下方或右侧写出原因，例如超出大小或类型不支持，文字 `color.dangerText`；可以提供“重试”。
- 等待上传：熄灯 `color.ledOff`。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可选择或拖入。

## 布局

文件加入、进度变化和状态切换只改该行内容，文件行高度固定，不挤动其他行。移除文件时后面的文件行补位。

## 使用

用于上传一个或多个文件。只需要选一个本地路径、不需要上传进度时，用输入框加按钮即可。
