# One-time Code 验证码输入

用来分格输入一次性验证码，例如登录或确认操作时收到的验证码。

## 尺寸

通常 4 或 6 格。每格 40×40，圆角 12（`radius.input`），背景 `color.surface`，边框 `color.inputBorder`，格间距 8。位数较多时，中间可以用 8 宽的短横线分组，短横线颜色 `color.textSecondary`。数字用细体 300 和等宽数字，字号 `title` 20/28。

## 状态

- 默认：空格，边框 `color.inputBorder`。
- 当前格：边框改为 `color.focus`，显示输入光标。
- 已填：数字 `color.text`，边框 `color.inputBorder`。
- 聚焦：整个组件获得键盘焦点时，当前格另加外侧 2px 描边、外偏 2px，颜色 `color.focus`。
- 校验中：各格边框不变，下方说明行显示“正在校验”，可以用一颗 7px 蓝灯 `color.ledInfo` 表示进行中，蓝灯带呼吸光晕（`glow.infoDot`）。
- 成功：下方说明行用一颗 7px 绿灯 `color.ledSuccess` 加文字说明，绿灯带呼吸光晕（`glow.successDot`）。格子本身不变色。
- 错误：各格边框改为 `color.danger`，下方用说明文字写出原因；清空后可以重新输入。
- 禁用：背景 `color.disabledBg`，文字 `color.disabledText`，不可输入。

## 动效

输入一位后焦点自动移到下一格，删除时回到上一格。粘贴一整段验证码时，按顺序填入各格，约 120ms 内完成，不逐格播放动画。减少动态时只改颜色。

## 布局

说明文字、校验中和错误提示共用下方的同一行，并始终预留这一行的高度（行高 16）。

## 使用

用于位数固定的一次性验证码或 PIN。普通的短文本或密码用输入框。
