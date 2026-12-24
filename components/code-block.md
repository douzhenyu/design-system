# Code Block 代码块

用来显示一段代码或一处差异，可以带行号和复制按钮。

## 尺寸

圆角 12（`radius.input`），背景 `color.surface`，描边 `color.border`。代码用 `font.mono` 的等宽字体，但不大写、不加字距，字号 `caption` 12/16 或 `label` 14/20，行高按字号加 6。内边距 12。行号列宽按最长行号固定，右对齐，用等宽数字，颜色 `color.textSecondary`，与代码间距 12。顶部可以有一行标题栏，高 32，左侧文件名或语言，右侧复制按钮；标题栏与代码之间 1px `color.border` 分隔线。

## 类型

- 代码：代码文字 `color.text`，注释 `color.textSecondary`。语法不使用彩色高亮，保持黑白灰。
- 差异：新增行左侧一颗 7px 绿灯 `color.ledSuccess` 或 “+” 标记，行背景 `color.successSoft`；删除行用红灯 `color.ledAlert` 或 “−” 标记，行背景 `color.dangerSoft`。差异里的绿灯和红灯可以带呼吸光晕，但同一块里灯点很多时只给汇总状态灯点加光晕。

## 状态

- 默认：如上。
- 复制：点击复制按钮后，按钮文字短暂变为“已复制”，约 1.5 秒后恢复；按钮宽度固定，文字变化不挤动旁边内容。
- 悬停：复制按钮背景 `color.surfaceMuted`，过渡 120ms。
- 聚焦：复制按钮外侧 2px 描边，外偏 2px，颜色 `color.focus`。
- 折叠：代码很长时默认只显示前若干行，底部“展开全部”；展开后高度随内容。
- 禁用：文字 `color.disabledText`，复制按钮不可点。

## 使用

用于展示代码、命令、配置或差异。普通文字说明不用代码块。
