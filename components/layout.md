# Layout 页面布局

规定页面的断点、内容宽度、栅格，以及工具软件常见的页面骨架。数值在 `tokens/base.json` 的 `layout` 里，平台无关，单位为逻辑像素。`src/components/layout.css` 是网页参照实现。

## 断点

断点按页面的**可用宽度**判断，不按设备类型。

| 档位 | 可用宽度 | Token |
| --- | --- | --- |
| 紧凑 | < 640 | — |
| sm | 640–959 | `layout.breakpoint.sm` = 640 |
| md | 960–1279 | `layout.breakpoint.md` = 960 |
| lg | 1280–1599 | `layout.breakpoint.lg` = 1280 |
| xl | ≥ 1600 | `layout.breakpoint.xl` = 1600 |

## 内容宽度

| Token | 最大宽度 | 用途 |
| --- | --- | --- |
| `layout.container.narrow` | 720 | 设置、表单、单篇说明 |
| `layout.container.default` | 1120 | 常规页面 |
| `layout.container.wide` | 1440 | 表格、看板、多列数据 |

内容区超过最大宽度时居中，两侧留白。

## 栅格

| 可用宽度 | 列数 | 列间距 |
| --- | --- | --- |
| ≥ 960 | 12（`layout.grid.columns`） | 16（`layout.grid.gutter`） |
| 640–959 | 8（`layout.grid.columnsMedium`） | 16 |
| < 640 | 4（`layout.grid.columnsCompact`） | 12（`layout.grid.gutterCompact`） |

- 页面内边距：默认 24（`layout.shell.pagePadding`），可用宽度 < 640 时 16（`layout.shell.pagePaddingCompact`）。
- 一个区块可以跨多列，例如 12 列里放 3 个各占 4 列的卡片；跨列数不超过当前列数。

## 工具软件骨架

| 区域 | Token | 尺寸 |
| --- | --- | --- |
| 顶栏 | `layout.shell.topbarHeight` | 高 48 |
| 侧栏 | `layout.shell.sidebarWidth` | 宽 240 |
| 侧栏折叠 | `layout.shell.sidebarCollapsedWidth` | 宽 56，只显示图标 |
| 检查器 | `layout.shell.inspectorWidth` | 宽 320 |
| 主区 | `layout.shell.mainMinWidth` | 最小宽 480 |

三种骨架：

1. **单栏**：顶栏 + 主区。主区内容按内容宽度居中。
2. **侧栏 + 主区**：顶栏在上；下面左侧侧栏，右侧主区。
3. **侧栏 + 主区 + 检查器**：在第 2 种基础上，主区右侧加检查器，放当前选中对象的属性和详情。

- 顶栏放全局入口：产品名、全局搜索、命令面板入口、通知、账户。高度固定 48，不随内容变化。
- 侧栏放区域导航、项目树或文件树。折叠后宽 56，图标 18，每个图标按钮配中文可读名称和文字提示。
- 检查器放选中对象的属性；没有选中对象时显示空状态，不隐藏检查器位置（宽度足够时）。
- 区域之间用 1px `color.border` 分隔。背景：外壳和主区 `color.bg`，顶栏、侧栏、检查器 `color.surface`。

## 响应式收起

按可用宽度从宽到窄依次收起，先收检查器，再收侧栏：

| 可用宽度 | 侧栏 | 检查器 |
| --- | --- | --- |
| ≥ 1280（lg、xl） | 展开 240，可手动折叠到 56 | 显示 320 |
| 960–1279（md） | 展开 240，可手动折叠到 56 | 收起，改为右侧覆盖抽屉（Drawer） |
| 640–959（sm） | 折叠为 56 图标栏 | 收起，改为右侧覆盖抽屉 |
| < 640（紧凑） | 收起，改为左侧覆盖抽屉 | 收起，改为右侧覆盖抽屉 |

- 三栏并排所需最小宽度：240 + 480 + 320 = 1040，低于 lg 时检查器让位给主区。
- 覆盖抽屉浮在内容上方，带遮罩，关闭后焦点回到打开它的按钮，规则同 `components/drawer.md`。
- 用户手动折叠侧栏的选择优先于自动规则，但可用宽度 < 640 时仍改为抽屉。

## 独立滚动

- 外壳占满可用高度，页面本身不滚动。
- 顶栏固定不动。
- 侧栏、主区、检查器各自独立滚动；滚动其中一个不影响另外两个，也不带动顶栏。
- 滚动区域内部的粘性标题只相对自己的滚动区域固定。
- 滚动条出现或消失不应改变内容宽度（预留滚动条槽位）。

## 网页参照实现

`src/components/layout.css` 提供：

- 骨架：`.ds-shell`、`.ds-shell-topbar`、`.ds-shell-body`、`.ds-shell-sidebar`、`.ds-shell-main`、`.ds-shell-inspector`；`.ds-shell-sidebar-collapsed` 折叠侧栏。
- 内容宽度：`.ds-container`，加 `.ds-container-narrow` 或 `.ds-container-wide` 切换。
- 栅格：`.ds-grid`，子元素用 `.ds-col-N` 指定跨列数（1–12）。
- 响应式收起用容器查询，按骨架自身宽度而不是整个窗口宽度判断；放进预览框或分屏里也能正确收起。

## 什么时候用 / 什么时候不用

- **用**：工具软件的主窗口用三种骨架之一；列表、卡片组用 12 列栅格；设置和表单页用单栏加 `narrow` 内容宽度。
- **不用**：不要在主区里再嵌一套带顶栏的骨架；不要让整个页面和主区同时滚动；不要把检查器用于临时提示或确认，那种情况用浮层或对话框。
