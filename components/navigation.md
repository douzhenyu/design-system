# Navigation 导航

用来在几个主要区域之间切换。

## 状态

- 默认：文字 `color.textSecondary`，圆角全圆。
- 当前：用一块滑动高亮表示，背景 `color.primary`，文字 `color.onPrimary`。深色是白块，浅色是黑块。导航轨道背景 `color.surface`（浅色为 `color.surfaceMuted`）。选中块不发光。切换时这块高亮移到新的当前项，时长 220ms（`move`），可轻微回弹。不为每一项单独切换背景。
- 当前项不加粗文字，避免文字宽度变化挤动旁边的项。
- 聚焦：外侧 2px 描边，外偏 2px，颜色 `color.focus`。

## 使用

用来在几个主要区域之间切换。不要用导航执行保存、删除这类动作。
