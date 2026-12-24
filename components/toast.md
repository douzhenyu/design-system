# Toast 轻提示

用来在操作完成后给一条短暂反馈，不打断当前操作。

## 尺寸

圆角 12，内边距上下 12、左右 16。文字 `label` 14/20。可选一个“撤销”操作按钮，与文字间距 12。同一时间只显示一条，新的替换旧的。

## 类型

- 默认：背景 `color.surface`，描边 `color.border`，文字 `color.text`。
- 成功：背景 `color.surface`，描边 `color.border`，状态标记是一颗 7px 绿灯 `color.ledSuccess`，文字 `color.text`。绿灯带呼吸光晕（`glow.successDot`），提示消失时一起消失。
- 进行中、信息：背景 `color.surface`，描边 `color.border`，状态标记是一颗 7px 蓝灯 `color.ledInfo`，文字 `color.text`。蓝灯带呼吸光晕（`glow.infoDot`）。
- 警告：背景 `color.surface`，描边 `color.border`，状态标记是一颗 7px 熄灯或中性点，文字 `color.text`，用文字说明警告。
- 错误：背景 `color.surface`，描边 `color.border`，状态标记是一颗 7px 红灯 `color.ledAlert`，文字 `color.text`。红灯带呼吸光晕（`glow.alertDot`），提示消失时一起消失。

轻提示本身不发光，只有绿、蓝、红三种彩色状态点发光并呼吸，参数相同，只是颜色不同。

## 状态

- 入场：从边缘出现，200ms，`ease-out`，落位平稳，不来回晃。
- 显示：默认停留 3–4 秒后自动消失；带“撤销”时延长到 5–6 秒。鼠标悬停或键盘焦点在提示上时暂停计时。
- 退场：150ms，`ease-in`。
- 操作按钮聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`。

动画中途可以打断。减少动态时只淡入淡出，约 150ms，不位移。

轻提示浮在内容上方，出现和消失都不挤动页面内容。

## 使用

用于操作完成的反馈，或作为可撤销操作的撤销入口。不要放长段说明，也不要放必须让用户决定才能继续的报错，那种情况用对话框。
