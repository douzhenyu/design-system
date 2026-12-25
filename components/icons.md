# Icons 图标

用来在按钮、输入框、树节点等位置辅助表达操作或对象。规范不绑定平台；`src/icons/` 和 `src/components/icons.js` 是网页参照实现。

## 样式

只用描边图标。不引入外部图标库，只用本仓库这一套。

- 网格 24×24。
- 线宽 1.5。
- 线端和转角都是圆的（round）。
- 线条不填充（fill 为 none），描边颜色用 `currentColor`，跟随所在文字。
- 少数图标里的小圆点（info 的点、more 的三个点、calendar 的日期点、bell 的铃舌）按来源画法为实心，填充同样用 `currentColor`。

32 个图标和 2 个状态图标（bell-off、folder-open）使用 Kubai Line Icons 的线性风格：24×24、线宽 1.5、outline 变体，颜色为 `currentColor`。网页参照文件保持上面的统一写法。SVG 里带有 Kubai 的动效分层（`data-l`），静止时的外观和普通静态 SVG 相同。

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

共 32 个，另有 2 个状态图标，文件在 `src/icons/<名称>.svg`，网页参照里用 `src/components/icons.js` 的 `icon(名称, 尺寸)` 或 `iconHTML(名称, 尺寸)`。

`src/components/icons.js` 输出的内容和对应的 SVG 文件一致。copy 和 bell-off 用到遮罩，同一页面出现多个时，每个实例会使用各自的遮罩 id。

bold、italic、underline、undo、redo、copy、trash、check、close、chevron、calendar、clock、folder、search、plus、minus、send、bell、info、upload、more、at、paperclip、file、terminal、square、play、wrench、download、rotate-ccw、settings、bot。

后补的 10 个用于 agent harness 一类的工具：

| 图标 | 用途 |
| --- | --- |
| paperclip | 附件。上传动作用 upload，附件本身用 paperclip |
| file | 文件、附件和产物。目录用 folder |
| terminal | 终端或日志入口 |
| square | 停止生成或停止运行 |
| play | 运行或继续 |
| wrench | 工具调用 |
| download | 下载产物、日志或差异 |
| rotate-ccw | 重新生成或重试 |
| settings | 设置，以及模型和运行配置 |
| bot | Agent 身份 |

左右方向不另设图标，旋转 chevron 即可。

状态图标只表示对应图标的另一种状态，不单独当作新图标使用：

| 状态图标 | 对应图标 | 含义 |
| --- | --- | --- |
| bell-off | bell | 通知已关闭：铃上多一条斜线 |
| folder-open | folder | 文件夹已打开：前盖向右翻开 |

展开和收起统一用 chevron：默认指向下方，收起时旋转 −90° 指向右侧；折叠面板展开时旋转 180° 指向上方。关闭和移除统一用 close，加减用 plus 和 minus。不要再用 `×`、`+`、`−`、`▾`、`▸` 这类文字符号代替图标。

复选框里的勾是控件标记，不是图标，保持 14×14 视图框、线宽 1.8。代码块差异里的 `+`、`−` 是文本内容，不是图标。

## 动态

图标是动态的：悬停，或图标本身、它所在的控件获得键盘焦点时，播放 Kubai Line 为这个图标定义的动作，动作表现图标本身的含义。每次悬停或键盘聚焦播放一次，结束后回到静止状态；循环类动作在指针停留期间持续，离开后把当前一轮播完再停。键盘聚焦只播放一次，不在焦点停留期间循环。

- 触发范围：指针悬停在图标本身，或悬停在图标所在的控件上（按钮、图标按钮、工具栏按钮、树节点、折叠面板标题、上传区、选择器等），都会播放。图标单独放在展示格里时，悬停展示格也会播放。键盘把焦点移到图标本身，或移到它所在的控件上时，也会播放一次。只响应键盘焦点（`focus-visible`），鼠标点击带来的聚焦不播放，避免和悬停各播一次。
- 减少动态：系统开启“减少动态效果”（`prefers-reduced-motion: reduce`），或页面带 `ds-reduced` 类时，悬停和键盘聚焦都不播放动作，图标保持静止。
- 动效不改变图标的尺寸、线宽和颜色规则，也不加呼吸光晕。
- 网页参照：`src/components/kubai-motion.js` 是 Kubai 的动效运行代码（未修改，保留原版权声明），`src/components/icon-motion.js` 保存各图标的动作定义并负责悬停和键盘聚焦触发。页面加载 `src/components/icons.js` 后自动生效，包括之后动态插入的图标。

| 图标 | 悬停动作 |
| --- | --- |
| bold | 整体像心跳一样轻弹两下 |
| italic | 以底部为轴倾斜一下再回正 |
| underline | 下方横线重新描画一遍 |
| undo | 整体向左轻移再弹回 |
| redo | 整体向右轻移再弹回 |
| copy | 前后两张纸向相反方向分开再合拢 |
| trash | 桶盖向上掀起再落下 |
| check | 勾重新描画一遍 |
| close | 叉旋转 90° |
| chevron | 整体向下轻点再弹回 |
| calendar | 日期点依次亮起 |
| clock | 分针转一整圈 |
| folder | 前盖向下压一下，整体轻轻弹跳 |
| search | 整体绕小圈环绕一周 |
| plus | 加号旋转 90° |
| minus | 横线横向缩短再恢复 |
| send | 纸飞机向右上飞出并缩小消失，再从左下飞回 |
| bell | 铃身和铃舌绕顶部摆动，铃舌稍晚一点 |
| info | 点和竖线依次弹跳 |
| upload | 箭头的竖线和箭头重新描画一遍 |
| more | 三个点依次明暗变化，循环 |
| at | @ 的内圈和外圈依次描画一遍 |
| bell-off | 斜线重新描画一遍，铃身随之轻晃 |
| folder-open | 整体轻轻弹跳 |
| paperclip | 整体向下轻移再弹回 |
| file | 整体从底部轻轻弹跳 |
| terminal | 光标横线明暗闪动 |
| square | 整体旋转 90° |
| play | 整体向右轻移再弹回 |
| wrench | 绕扳手头摆动一下再回正 |
| download | 箭头的竖线和箭头重新描画一遍 |
| rotate-ccw | 整体逆时针转一整圈 |
| settings | 齿轮旋转 90° |
| bot | 眼睛眨一下 |

## 状态切换

bell 和 folder 有点击切换的状态：bell 与 bell-off 互切，folder 与 folder-open 互切。切换时播放 Kubai Line 的切换过渡：两个状态共有的部分保持不动，变化的部分缩小淡出、再放大淡入，斜线沿自身方向画出或收回。

- bell → bell-off：斜线画出，铃身换成带斜线的样子；过渡结束后铃身绕顶部轻晃一下再回正。
- bell-off → bell：斜线收回，铃身恢复；过渡结束后铃再摆动一次。
- folder → folder-open、folder-open → folder：只播放过渡，前盖翻开或合上。
- 网页参照：`swapIcon(svg, 目标名称)` 把图标切换到目标状态并播放过渡，返回显示新状态的 `<svg>`；`toggleIconSwap(svg)` 切换到对应的另一个状态。两者也从 `src/components/icons.js` 导出。`swapIcon(svg, 目标名称, { animate: false })` 直接切换、不播放过渡。
- 减少动态：系统开启“减少动态效果”（`prefers-reduced-motion: reduce`），或页面带 `ds-reduced` 类时，直接换成新状态，不播放过渡和后续动作。
- 用在哪里：树节点的文件夹图标随展开和收起切换，展开时是 folder-open，收起时是 folder；初始状态按节点是否展开直接显示，不播放过渡。bell 与 bell-off 用于表示通知开关这类开关状态。图标展示里，bell 和 folder 两格可以点击或用回车、空格切换，格子带 `aria-pressed` 表示当前状态。

## 无障碍

- 只有图标、没有文字的按钮必须有名称（网页里用 `aria-label`）。
- 同时用文字提示（Tooltip）说明这个按钮的含义。
- 图标本身对读屏隐藏（网页里 `aria-hidden="true"`）。

## 使用

用于辅助识别操作或对象，尤其是只有图标的按钮。不要用图标代替必须读懂的文字说明，也不要把图标当作状态颜色使用，状态用彩色灯点。
