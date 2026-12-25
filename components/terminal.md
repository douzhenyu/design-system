# Terminal / Log 终端或日志

用来持续显示 shell 输出和运行日志。输出会一行行追加，默认跟随最新一行。规范不绑定平台；`src/components/terminal.css` 和 `src/components/terminal.js` 是网页参照实现。

## 结构

- 外框：圆角 20（`radius.card`），背景 `color.surface`，1px 描边 `color.border`。
- 标题栏：高 40，左右内边距 12（`space.role.insetCompact`），各项间距 8（`space.role.inline`）。从左到右：18px `terminal` 图标、标题（`label` 14/20）、一颗 7px 状态灯和状态文字（`caption` 12/16）、右侧操作。操作用 32×32 图标按钮：`square` 停止、`download` 下载日志；文字按钮“跟随最新”是开关，`aria-pressed` 表示是否跟随。标题栏与输出区之间 1px `color.border` 分隔线。
- 输出区：等宽字体 `font.mono`，不大写、不加字距，字号 `caption` 12/16，行高 18。内边距 12。输出区固定高度并可滚动，默认高度约 12 行；长行不折行，横向滚动。
- 一行：可选时间（`color.textSecondary`，等宽数字）、可选级别、正文。时间、级别与正文间距 8。
- 命令行：行首提示符 `$ `，颜色 `color.textSecondary`，后面是输入的命令，颜色 `color.text`。
- 光标：正在输出时，最后一行末尾显示 2px 宽、与行高一致的光标，颜色 `color.text`，约 1s 周期明暗变化，不发光。
- 底部状态行：高 32，左右内边距 12，与输出区之间 1px `color.border` 分隔线。左侧写跟随状态和行数（行数用等宽数字）；暂停跟随时右侧出现“回到最新”。

## 日志级别

级别用文字加颜色，不单独靠颜色表意。不使用黄色。

| 级别 | 文字 | 颜色 |
| --- | --- | --- |
| 普通输出 | 不写级别，或 `LOG` | `color.text` |
| 信息、运行中 | `INFO`、`RUN` | `color.infoText` |
| 成功 | `OK` | `color.successText` |
| 警告 | `WARN` | `color.textSecondary`，靠文字说明 |
| 错误 | `ERROR` | `color.dangerText` |

错误行可以加 `color.dangerSoft` 背景，只用于错误行。

## 状态

- 默认：已有输出，停在最新一行，跟随开启。状态灯按当前运行状态显示。
- 等待：还没有开始输出，状态灯熄灭 `color.ledOff`，状态文字“等待”。
- 持续输出：新行追加在末尾，最后一行末尾显示光标；状态灯用蓝灯 `color.ledInfo`，带呼吸光晕（`glow.infoDot`），状态文字“运行中”。
- 跟随最新：输出区滚到最新一行，新行出现时继续滚到底。“跟随最新”为按下状态。
- 暂停跟随：用户向上滚动，或关闭“跟随最新”后，新行继续追加，但输出区不再滚动。“跟随最新”取消按下，底部状态行显示“已暂停跟随”，并出现“回到最新”。点击“回到最新”、重新打开“跟随最新”，或用户自己滚回底部，都恢复跟随并滚到最新一行。
- 完成：光标消失，状态灯用绿灯 `color.ledSuccess`，带呼吸光晕（`glow.successDot`），状态文字“已完成”。
- 错误：保留已有输出，错误行按错误级别显示；状态灯用红灯 `color.ledAlert`，带呼吸光晕（`glow.alertDot`），状态文字“出错”。
- 空：没有任何输出时，输出区居中显示 18px `terminal` 图标和一句说明“还没有输出”，颜色 `color.textSecondary`。
- 悬停：标题栏和底部的按钮背景 `color.surfaceMuted`，过渡 120ms。
- 聚焦：按钮和可滚动的输出区外侧 2px 描边，外偏 2px，颜色 `color.focus`。输出区可以用键盘滚动。
- 禁用：文字和图标 `color.disabledText`，按钮不可点。

## 动效

新行约 150ms 淡入。跟随滚动可以直接跳到底部，也可以平滑滚动。减少动态时新行直接出现，光标保持常亮，滚动直接跳到底部，状态灯保持静态中等光晕。

## 使用

用于持续追加的 shell 输出、构建输出和运行日志，需要看到最新一行时使用。一次性展示的代码、命令或差异用代码块；助手的推理步骤和工具调用过程用思考过程。

## 网页参照

- 根节点 `.ds-term`，用 `data-state` 表示 `idle`、`running`、`done`、`error`。
- `src/components/terminal.js` 的 `mountTerminal(root)` 负责跟随、暂停跟随和“回到最新”，并返回 `append(line)`、`setState(state)`、`clear()`、`follow()`、`unfollow()`。`append` 接受字符串，或 `{ time, level, text, prompt }`。
