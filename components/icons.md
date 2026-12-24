# Icons 图标

用来在按钮、输入框、树节点等位置辅助表达操作或对象。规范不绑定平台；`src/icons/` 和 `src/components/icons.js` 是网页参照实现。

## 样式

只用描边图标。不引入外部图标库，只用本仓库这一套。

- 网格 24×24。
- 线宽 1.5。
- 线端和转角都是圆的（round）。
- 线条不填充（fill 为 none），描边颜色用 `currentColor`，跟随所在文字。
- 少数图标里的小圆点（info 的点、more 的三个点、calendar 的日期点、bell 的铃舌）按来源画法为实心，填充同样用 `currentColor`。

22 个图标使用 Kubai Line Icons 的线性风格：24×24、线宽 1.5、outline 变体、静态 SVG，颜色为 `currentColor`。网页参照文件保持上面的统一写法。

## 尺寸

只保留三档：

| 尺寸 | 用途 |
| --- | --- |
| 16 | 输入框内（日历、时钟、搜索、选择器箭头）、树节点、标签上的移除 |
| 18 | 默认。图标按钮、数字输入的加减、折叠面板和思考过程的展开标记 |
| 20 | 只用于单独出现的图标，例如上传区。空状态的图标是 18px，放在 24×24 框内 |

不要使用其他尺寸，也不要拉伸变形。

## 颜色

- 默认：`color.textSecondary`。
- 悬停：`color.text`。
- 选中：`color.onPrimary`（在 `color.primary` 底上）。
- 禁用：`color.disabledText`。

图标本身不加呼吸光晕。呼吸只用于红、绿、蓝彩色状态点。

## 图标清单

共 22 个，文件在 `src/icons/<名称>.svg`，网页参照里用 `src/components/icons.js` 的 `icon(名称, 尺寸)` 或 `iconHTML(名称, 尺寸)`。

`src/components/icons.js` 输出的内容和对应的 SVG 文件一致。copy 用到遮罩，同一页面出现多个 copy 时，每个实例会使用各自的遮罩 id。

bold、italic、underline、undo、redo、copy、trash、check、close、chevron、calendar、clock、folder、search、plus、minus、send、bell、info、upload、more、at。

展开和收起统一用 chevron：默认指向下方，收起时旋转 −90° 指向右侧；折叠面板展开时旋转 180° 指向上方。关闭和移除统一用 close，加减用 plus 和 minus。不要再用 `×`、`+`、`−`、`▾`、`▸` 这类文字符号代替图标。

复选框里的勾是控件标记，不是图标，保持 14×14 视图框、线宽 1.8。代码块差异里的 `+`、`−` 是文本内容，不是图标。

## 无障碍

- 只有图标、没有文字的按钮必须有名称（网页里用 `aria-label`）。
- 同时用文字提示（Tooltip）说明这个按钮的含义。
- 图标本身对读屏隐藏（网页里 `aria-hidden="true"`）。

## 使用

用于辅助识别操作或对象，尤其是只有图标的按钮。不要用图标代替必须读懂的文字说明，也不要把图标当作状态颜色使用，状态用彩色灯点。
