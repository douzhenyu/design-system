# Badge / Tag 徽标与标签

用来标记状态、分类或数量。

## 尺寸

高度 20，左右内边距 6，文字 `caption` 12/16。圆角全圆（999，`radius.tag`）。文字可用 `font.mono`（等宽、大写、字距 0.12em）。可移除标签右侧放移除按钮，移除按钮点击区域不小于 20×20。数字用等宽数字。

## 类型

- 中性：背景 `color.surfaceMuted`，文字 `color.textSecondary`。
- 主色：背景 `color.primary`，文字 `color.onPrimary`。
- 成功：背景 `color.successSoft`，文字 `color.text`，左侧一颗 7px 亮灯 `color.ledOn`。
- 警告：背景 `color.warningSoft`，文字 `color.text`，左侧一颗 7px 熄灯 `color.ledOff`，并写出文字说明。
- 错误或警示：背景 `color.dangerSoft`，文字 `color.dangerText`，左侧一颗 7px 红灯 `color.ledAlert`。红色标签带呼吸光晕（`glow.alertComponent`）：周期 2.8s，只变光晕透明度；减少动态时停止呼吸，保留中间强度的静态光晕。

只有错误或警示这类红色标签发光并呼吸，其他标签不发光。

## 状态

- 静态：只展示，不可点。
- 可交互悬停：背景略加深，过渡 120ms。
- 聚焦：可交互或可移除时，外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 可移除：点移除按钮后移除该标签，约 120ms 淡出；后面的标签补位时不跳动。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可点。

状态或数量变化时，徽标宽度变化不影响旁边内容的位置。

## 使用

用于标记状态、分类或数量。不要当主操作按钮用，单张卡片里不超过 3 个。
