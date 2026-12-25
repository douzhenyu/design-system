# Typography 字体规范

本规范不绑定平台；`src/fonts/` 下的 `.woff2` 与 `fonts.css` 是网页参照实现。其他平台按同样的字族、字重和等宽数字规则映射到本地字体。

## 字体栈

| 用途 | Token | 字族 |
| --- | --- | --- |
| 界面正文与标题 | `font.family` | `Inter, "Noto Sans SC", "Source Han Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif` |
| 状态短标签与代码 | `font.mono.family` | `"Space Mono", ui-monospace, monospace` |

- 拉丁字符与数字优先走 `Inter`；中文走思源黑体（`Noto Sans SC` / `Source Han Sans SC`），未安装时回退到系统黑体。
- `Space Mono` 用于英文短标签、状态字样和代码块。

## 字号与字重

数值定义在 `tokens/base.json`：

| 级别 | Token | 字号 | 行高 | 常用字重 |
| --- | --- | --- | --- | --- |
| 辅助说明 | `font.size.caption` | 12 | 16 | 400 |
| 标签与控件 | `font.size.label` | 14 | 20 | 400 / 600 |
| 正文 | `font.size.body` | 15 | 22 | 400 |
| 标题 | `font.size.title` | 20 | 28 | 600 |

- 字重只用三档：`light` 300、`regular` 400、`semibold` 600。不用 700/800 做大块正文。

## 读数与等宽标签规则

- **读数与数值（`font.numeric`）**：读数、指标、计数器用细体 `300`，并开启 `tabular-nums`（等宽数字），避免数值刷新时宽度抖动；表格和列表里的常规数字至少开启 `tabular-nums`。
- **等宽短标签（`font.mono`）**：英文短状态字样（如 `DONE`、`RUNNING`、`ALERT`、`REC`）用 `Space Mono`、全大写（`uppercase`）、字距 `0.12em`。
- **代码块**：同样用 `Space Mono`，但保持原大小写、字距 `0`，不套用 `0.12em`。

## 网页参照实现（`src/fonts/`）

仓库内置离线可用的拉丁子集字体（SIL Open Font License 1.1，见 `src/fonts/OFL.txt`）：

- `src/fonts/inter-latin-wght-normal.woff2`：Inter 可变字体（字重 100–900，覆盖 300 / 400 / 500 / 600 / 700）
- `src/fonts/space-mono-latin-400-normal.woff2`：Space Mono Regular（400）
- `src/fonts/space-mono-latin-700-normal.woff2`：Space Mono Bold（700）
- `src/fonts/fonts.css`：`@font-face` 声明，`font-display: swap`

在网页工具中，把 `fonts.css` 放在 `tokens.css` 和组件样式之前引入：

```html
<link rel="stylesheet" href="path/to/design-system/src/fonts/fonts.css" />
<link rel="stylesheet" href="path/to/design-system/dist/tokens.css" />
<link rel="stylesheet" href="path/to/design-system/src/components/index.css" />
```

### 中文字体为何不随本仓库打包

完整的中文字体（`Noto Sans SC` / `Source Han Sans SC`）单字重通常在数 MB 到十几 MB，不适合直接提交进不二设计仓库。本规范默认回退到系统黑体；若具体工具需要跨系统严格一致的中文字形，在**产品仓库**里二选一处理：

1. 使用按 `unicode-range` 切片的包（如 `@fontsource/noto-sans-sc`）并在构建产物里托管分片。
2. 用 `pyftsubset` 或 `cn-font-split` 按产品实际字符集做子集化后自托管。

## 什么时候用 / 什么时候不用

- **用**：指标读数用 `300 + tabular-nums`；短英文状态标识用 `Space Mono + uppercase + 0.12em`；所有网页工具引入本地 `src/fonts/fonts.css`，不外链 Google Fonts CDN。
- **不用**：不要对中文短句或长英文句子开启 `0.12em` 大写等宽；不要在表格数字里关闭 `tabular-nums`；不要把多 MB 完整 CJK 二进制直接塞进不二设计仓库。
