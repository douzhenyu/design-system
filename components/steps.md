# Steps 步骤条

用来显示多步骤流程走到第几步，以及每一步的状态。

## 尺寸

每一步用一颗灯点表示状态，灯点 7px，与标题间距 8。步骤之间用 1px 连接线，颜色 `color.border`，已走过的连接线可以用 `color.ledOn`。标题 `label` 14/20，说明文字 `caption` 12/16，颜色 `color.textSecondary`。步骤序号可用 `font.mono` 和等宽数字。可以横向排列，也可以纵向排列。

## 状态

- 已完成：灯点用亮灯 `color.ledOn`，和进度灯带一致；需要强调成功时，最后一步可以用绿灯 `color.ledSuccess`。深色亮灯带轻微静态白色光晕，不呼吸。
- 进行中：灯点用蓝灯 `color.ledInfo`，带呼吸光晕（`glow.infoDot`）。
- 失败：灯点用红灯 `color.ledAlert`，带呼吸光晕（`glow.alertDot`），下方写出失败原因。
- 未开始：灯点用熄灯 `color.ledOff`，标题 `color.textSecondary`。
- 警告：中性点加文字说明，不加黄色，不发光。
- 可点击：已完成的步骤可以点回去查看，悬停时标题变为 `color.text`，过渡 120ms。
- 聚焦：可点击步骤外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 禁用：灯点和文字 `color.disabledText`。

整条步骤条不染色，颜色只出现在进行中、失败和成功的灯点上。

## 布局

状态变化只换灯点颜色，灯点大小和步骤位置不变，标题不加粗。

## 使用

用于有固定顺序的多步流程，例如配置向导。表示单个任务完成了多少用进度。
