# Agent 接入指南

给构建工具类软件的其他 agent 使用。以 `douzhenyu/design-system` 当前版本（见 `CHANGELOG.md` 与 `tokens/base.json` 的 `meta.version`）为唯一设计规范来源。

## 开始前先读

1. `README.md`、`CHANGELOG.md`
2. `tokens/base.json`、`tokens/themes.json`
3. `components/layout.md`、`components/icons.md`、`components/typography.md`、`components/accessibility.md`
4. 本次界面实际用到的 `components/<组件>.md`

## 必须遵守的风格红线（方向 K · 灯带状态）

- **色彩**：界面扁平、黑白灰为主，只引用语义 token 名（如 `color.primary`、`color.surface`），不写死色值。禁止渐变、毛玻璃、拟物阴影和 3D 装饰。
- **状态色**：颜色只用于状态——绿表示成功/完成/在线，蓝表示进行中/同步/信息，红表示错误/警示/录制/危险。不使用黄色警告（警告用中性色加文字）。
- **呼吸光晕**：只有红、绿、蓝灯点和红、绿、蓝状态标签带呼吸光晕；黑、白、灰不发彩色光。
- **双主题**：默认深色（`dark`），浅色在根节点加 `data-theme="light"`；所有界面必须同时兼容两套模式。
- **间距与圆角**：间距只取 `4 / 8 / 12 / 16 / 24 / 32`，组件样式里的 padding / margin / gap 引用 `--space-1`–`--space-6` 或用途间距 `--space-role-*`，不写阶梯外的数值。用途间距：`space.role.inline` 8（图标与文字、同组相邻控件）、`space.role.stack` 8（相关条目之间）、`space.role.insetCompact` 12（紧凑控件、列表行）、`space.role.inset` 16（卡片内边距）、`space.role.insetLoose` 24（对话框、页面内边距）、`space.role.section` 32（区块之间）。唯一例外是灯带点间距 `led.gap` = 5。
- **安全边距**：内容留在页面内边距之内，默认 24（`layout.safeMargin.default`），可用宽度 < 640 时 16（`layout.safeMargin.compact`）。浮层、对话框、轻提示离可用区域边缘至少留同样的安全边距。目标平台有系统安全区时，在安全边距之外再叠加。640–959 的 8 列栅格按 `components/layout.md` 的跨列映射换算，跨列数不超过当前列数。圆角：输入框与控件 `12`、卡片与弹窗 `20`、胶囊标签 `999`、复选框 `6`；嵌套圆角遵守 `外圆角 - 间距`（最小 `4`）。
- **字体与数字**：数字用 `tabular-nums`、字重 `300`；短英文标签用 `Space Mono` 大写、`0.12em` 字距。
- **无障碍**：聚焦描边 `2px`、外偏 `2px`（`color.focus`）；所有动效遵守 `prefers-reduced-motion: reduce` 与 `.ds-reduced`；键盘、语义和热区规则见 `components/accessibility.md`。

## 怎么接入

- **网页项目**：按顺序引入 `src/fonts/fonts.css`、`dist/tokens.css`、`src/components/index.css`。组件使用 `ds-` 前缀 class，交互脚本按需从 `src/components/` 用 ES module 引入，图标使用 `src/components/icons.js`（已自带悬停动效以及 `bell` / `folder` 状态切换）。不要手改 `dist/`。可以用 git 依赖安装：`npm install github:douzhenyu/design-system`，再用包导出路径引入，例如 `@douzhenyu/design-system/components.css`。React、Vue 等框架的接入步骤见 `docs/frameworks.md`。
- **非网页项目**：本规范不绑定平台。将 `tokens/*.json`、`components/*.md` 和 `src/components/` 当作对照标准，在目标平台按相同的 token 数值、状态与布局骨架实现。

## 遇到规范里没有的组件或素材怎么办

1. **优先组合**：先用现有 45 个组件拼装（如 `Card` + `List` + `Toolbar` + `Drawer` + `Badge`），避免重复造轮子。
2. **缺图标**：不要手搓 SVG，也不要混用其他图标库。只从 `kubai-icons` 的 `line` 风格补充，导出为 `24×24`、线宽 `1.5`、`currentColor` 并保留 `data-l` 动效分层；库里没有时按 `kubai-icons` 规则新画并跑自检。
3. **缺组件**：确实需要新建时，只使用 `tokens/base.json` 与 `tokens/themes.json` 中的 token，严守上面的方向 K 红线，补齐默认 / 悬停 / 聚焦 / 按下 / 禁用 / 加载态，并同时验证深浅两套与减少动态效果。
4. **缺配图或数据图**：不做多色插画或 3D 装饰。空状态用 `18px` 单色线性图标（置于 `24×24` 框内）配一句说明和一个主按钮；数据图与示意图按 `components/chart.md` 执行（黑白灰线框 + 仅状态节点用红绿蓝呼吸点）。

## 仓库边界与回填

- 在业务项目开发期间，**不要直接修改** `douzhenyu/design-system` 仓库。
- 新建的组件、新增的图标，以及发现的规范与业务冲突点，先放在业务项目本地，并在交付时列出清单，后续统一评估是否回填进不二设计。

## Framework packages

- `packages/react` → `@douzhenyu/design-system/react`（peer: react >= 18，可选）
- `packages/vue` → `@douzhenyu/design-system/vue`（peer: vue >= 3，可选）
- 接入说明见 `docs/frameworks.md` 的「React / Vue 组件封装」。
