# Badge / Tag 徽标与标签

用来标记状态、分类或数量。

## 尺寸

高度 20，左右内边距 8（`space.role.inline`），文字 `caption` 12/16。圆角全圆（999，`radius.tag`）。文字可用 `font.mono`（等宽、大写、字距 0.12em）。可移除标签右侧放移除按钮，移除按钮点击区域不小于 20×20。数字用等宽数字。

## 类型

- 中性：背景 `color.surfaceMuted`，文字 `color.textSecondary`。
- 主色：背景 `color.primary`，文字 `color.onPrimary`。
- 成功、完成、在线：背景 `color.successSoft`，文字 `color.successText`，左侧一颗 7px 绿灯 `color.ledSuccess`。绿色标签带呼吸光晕（`glow.successComponent`）：周期 2.8s，只变光晕透明度；减少动态时停止呼吸，保留中间强度的静态光晕。
- 进行中、同步、信息：背景 `color.infoSoft`，文字 `color.infoText`，左侧一颗 7px 蓝灯 `color.ledInfo`。蓝色标签带呼吸光晕（`glow.infoComponent`），参数同绿色标签。
- 等待、未开始：中性背景，文字 `color.textSecondary`，左侧一颗 7px 熄灯 `color.ledOff`。
- 警告：背景 `color.warningSoft`，文字 `color.text`，左侧一颗 7px 熄灯 `color.ledOff`，并写出文字说明。
- 错误或警示：背景 `color.dangerSoft`，文字 `color.dangerText`，左侧一颗 7px 红灯 `color.ledAlert`。红色标签带呼吸光晕（`glow.alertComponent`）：周期 2.8s，只变光晕透明度；减少动态时停止呼吸，保留中间强度的静态光晕。

绿、蓝、红这三种彩色状态标签发光并呼吸，光晕参数相同，只是颜色不同。中性、主色、等待和警告标签不发光。

## 状态

- 静态：只展示，不可点。
- 可交互悬停：背景略加深，过渡 120ms。
- 聚焦：可交互或可移除时，外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 可移除：点移除按钮后移除该标签，约 120ms 淡出；后面的标签补位时不跳动。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可点。

状态或数量变化时，徽标宽度变化不影响旁边内容的位置。

## 使用

用于标记状态、分类或数量。不要当主操作按钮用，单张卡片里不超过 3 个。

- Do：彩色与呼吸光晕仅用于完成、进行中、错误等语义状态。
- Don't：把状态色当作普通标签装饰。
