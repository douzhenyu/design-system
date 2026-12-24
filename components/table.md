# Table 表格

用来并排展示和比较多列结构化数据。

## 尺寸

按 4px 间距网格。单元格上下内边距 8，左右内边距 12，行高 36 或 40。表头文字 `caption` 12/16，颜色 `color.textSecondary`；英文表头可用 `font.mono`；单元格文字 `label` 14/20，颜色 `color.text`。行与行之间用 `color.border` 分隔。表头与同列单元格对齐方式一致，数字列右对齐并用等宽数字。

## 状态

- 默认：背景 `color.surface`。
- 行悬停：背景 `color.surfaceMuted`，过渡 120ms。
- 行选中：背景 `color.selected`，文字保持 `color.text`。
- 状态列：可以用一颗 7px 状态灯点加 `font.mono` 状态字样。成功、完成、在线用绿灯 `color.ledSuccess`，进行中、同步、信息用蓝灯 `color.ledInfo`，错误、警示、录制用红灯 `color.ledAlert`，这三种彩色灯点都带呼吸光晕，参数相同，只是颜色不同。等待、未开始用熄灯 `color.ledOff`；警告用中性点加文字说明，不加黄色，不发光。状态字样用 `font.mono`，彩色状态字分别用 `color.successText`、`color.infoText`、`color.dangerText`，中性状态字用 `color.textSecondary`。
- 排序：可排序表头显示排序标记，当前排序列文字 `color.text`。
- 聚焦：键盘焦点所在的行或单元格，显示 2px 描边，颜色 `color.focus`，画在内侧，不改变行列尺寸。
- 禁用：文字 `color.disabledText`，不可操作。

## 布局

列宽固定，排序、选中和悬停都不改变列宽。行内次要操作默认隐藏，悬停或键盘焦点进入该行时显现，但始终占着位置，不挤动其他内容。

## 使用

用于多维结构化数据的比较和批量查看。只有一列的简单条目改用列表。
