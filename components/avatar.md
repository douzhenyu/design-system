# Avatar 头像

用来用图像或首字母代表人、账号或 Agent。

## 尺寸

三种尺寸：24、32、40，同一处只用一种。圆角全圆（999）。没有图像时显示首字母，背景 `color.surfaceMuted`，文字 `color.text`；24 用 `caption` 12/16，32 和 40 用 `label` 14/20。头像组叠放时，后一个盖住前一个约三分之一，每个头像外圈 2px `color.surface` 描边，用来分开相邻头像。超出显示数量时，最后放一个“+N”头像，N 用等宽数字。

## 状态

- 默认：图像或首字母。
- 在线状态：右下角可以放一颗 7px 状态灯点，外圈 2px `color.surface` 描边。在线用绿灯 `color.ledSuccess`，带呼吸光晕（`glow.successDot`）；忙碌或处理中用蓝灯 `color.ledInfo`，带呼吸光晕（`glow.infoDot`）；离线用熄灯 `color.ledOff`；出错用红灯 `color.ledAlert`，带呼吸光晕（`glow.alertDot`）。
- 可点击悬停：外圈描边改为 `color.controlBorder`，过渡 120ms。
- 聚焦：可点击时外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 禁用：降低对比，文字 `color.disabledText`，不可点。

头像本身不发光，只有彩色状态灯点发光并呼吸。

## 布局

状态灯点画在头像边缘，不改变头像尺寸。头像组增减成员时，整组位置不变。

## 使用

用于标识人、账号或 Agent，或在列表和评论里辅助识别。不要用头像代替名称文字，旁边通常同时写出名称。
