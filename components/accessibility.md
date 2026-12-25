# Accessibility 无障碍规范

本规范不绑定平台；HTML/ARIA/CSS 示例是网页参照实现，其他平台按同样的对比度、焦点、语义与减弱动效语义落地。

## 1. 对比度（WCAG 2.1 AA）

- **常规正文**：≥ 4.5:1。
- **大号文字**（≥ 24px 常规或 ≥ 18px 半粗）与**交互控件/语义图标**：≥ 3:1。
- **禁用态**：WCAG AA 豁免，但文字仍需可辨识。

### 方向 K 实测对比度（基于 `tokens/themes.json`）

| 组合 | 深色（`dark`） | 浅色（`light`） | 达标情况 |
| --- | --- | --- | --- |
| `text` / `bg` | `#F5F5F5` / `#0A0A0A` = **18.16:1** | `#0A0A0A` / `#F2F2F2` = **17.68:1** | AA 通过 |
| `text` / `surface` | `#F5F5F5` / `#141414` = **16.90:1** | `#0A0A0A` / `#FFFFFF` = **19.80:1** | AA 通过 |
| `text` / `surfaceMuted` | `#F5F5F5` / `#1F1F1F` = **15.12:1** | `#0A0A0A` / `#E6E6E6` = **15.86:1** | AA 通过 |
| `textSecondary` / `bg` | `#8C8C8C` / `#0A0A0A` = **5.89:1** | `#5F5F5F` / `#F2F2F2` = **5.70:1** | AA 通过 |
| `textSecondary` / `surface` | `#8C8C8C` / `#141414` = **5.48:1** | `#5F5F5F` / `#FFFFFF` = **6.39:1** | AA 通过 |
| `textSecondary` / `surfaceMuted` | `#8C8C8C` / `#1F1F1F` = **4.90:1** | `#5F5F5F` / `#E6E6E6` = **5.12:1** | AA 通过 |
| `textSecondary` / `selected`（`primarySoft`） | `#8C8C8C` / `#1F1F1F` = **4.90:1** | `#5F5F5F` / `#EDEDED` = **5.45:1** | AA 通过 |
| `onPrimary` / `primary` | `#0A0A0A` / `#FFFFFF` = **19.80:1** | `#FFFFFF` / `#0A0A0A` = **19.80:1** | AA 通过 |
| `dangerText` / `surface`（`dangerSoft`） | **6.61:1**（`5.90:1`） | **6.69:1**（`5.68:1`） | AA 通过 |
| `successText` / `surface`（`successSoft`） | **10.89:1**（`8.89:1`） | **7.18:1**（`6.25:1`） | AA 通过 |
| `infoText` / `surface`（`infoSoft`） | **7.50:1**（`6.62:1`） | **7.67:1**（`6.64:1`） | AA 通过 |
| 状态 UI `danger` / `success` / `info` 于 `surface` | **5.19:1** / **9.11:1** / **5.05:1** | **5.18:1** / **5.42:1** / **5.13:1** | ≥ 3:1 通过 |
| `focus` / `surface` | **16.90:1** | **19.80:1** | ≥ 3:1 通过 |
| `border` / `inputBorder` / `controlBorder` 于 `surface` | 1.22 / 1.46 / 1.62:1 | 1.27 / 1.56 / 1.74:1 | 低对比结构细线（见下注） |
| `disabledText` / `disabledBg` | 2.39:1 | 2.10:1 | 禁用态豁免 |

- **浅色 `textSecondary`**：v0.1.0 由 `#6B6B6B` 改为 `#5F5F5F`，在浅色 `surfaceMuted` 上由 4.27:1 提升到 5.12:1，浅色各背景均 ≥ 4.5:1。
- **结构细线**：`border`、`inputBorder`、`controlBorder` 属于低对比度分割线，交互控件不能只靠边框区分，必须同时具备清晰标签、背景层次与高对比度键盘焦点描边（`color.focus`）。

## 2. 颜色不单独表意

- 红、绿、蓝灯点和状态色**必须**同时配文字标签或语义图标，不能只放一颗彩色点让用户猜状态。
- 装饰性灯点（如网页里的 `.ds-led`）标记 `aria-hidden="true"`，避免读屏重复朗读空元素。

## 3. 键盘导航与焦点

- **焦点描边（`focusRing`）**：宽度 `2`，外偏移 `2`，颜色 `color.focus`（深色 `#F5F5F5`、浅色 `#0A0A0A`）。只在键盘导航时显示（网页用 `:focus-visible`），不得被父容器 `overflow: hidden` 裁切。
- **Tab 顺序与组合键**：
  - 按钮、复选框、开关：`Enter` / `Space` 触发。
  - Tabs / Navigation、Radio、Menu、Tree、Slider、DatePicker：支持方向键、`Home` / `End` 移动。
- **浮层与模态（Dialog、Drawer、Popover、Dropdown、Command Palette）**：
  - 按 `Escape` 关闭。
  - 模态层（Dialog、Drawer、Command Palette）声明 `role="dialog"` 与 `aria-modal="true"`，打开时把焦点移入层内并限制 `Tab` 在层内循环，关闭时把焦点还给触发按钮（网页使用 `focus({ preventScroll: true })`，避免页面跳动）。

## 4. 语义与可读名称

- **纯图标按钮**：必须同时有与界面语言一致的可读名称（`aria-label`）和悬停提示（`title` 或 Tooltip 组件），见 `components/icons.md`。
- **表单控件**：与 `<label>` 绑定；校验错误时设置 `aria-invalid="true"`，并用 `aria-describedby` 关联错误提示文本。
- **实时播报（Live Region）**：Toast、Streaming Text 及异步状态更新使用 `aria-live="polite"`（普通状态 `role="status"`）；阻断性或紧急错误用 `role="alert"`（等价 `aria-live="assertive"`）。

## 5. 减弱动效（Reduced Motion）

- 遵循系统 `prefers-reduced-motion: reduce`（网页参照同时支持宿主 class `.ds-reduced`）。
- 彩色灯点与状态标签停止呼吸动画，停在最弱与最强之间的静态中档光晕，状态色保持可见。
- Streaming Text 取消逐段淡入延时，立即显示分段内容。
- 过渡与轻回弹收成瞬时切换或 ≤ 150ms 透明度变化，不做缩放和位移动画。

## 6. 点击热区与字号底线

- **交互热区**：桌面工具最小 `32×32`，触控场景最小 `44×44`；滑块手柄（Slider thumb）热区同样计入。
- **字号底线**：字号只用阶梯 `12 / 14 / 15 / 20`；常规正文不小于 `14px`；辅助说明与等宽短标签不小于 `12px`，且必须满足对比度要求。

## 什么时候用 / 什么时候不用

- **用**：所有新组件在合入前逐项对照本页 6 条自查；纯图标按钮统一配中文 `aria-label` 与提示。
- **不用**：不要用 `outline: none` 抹掉键盘焦点；不要只靠颜色表达错误/成功；不要在关闭浮层时把焦点丢回 `<body>` 或触发页面滚动跳动。
