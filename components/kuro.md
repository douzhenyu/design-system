# Kuro（角色组件）

41 关节 / 36 骨骼的程序化 SVG 角色组件。透明背景，剪影与眼睛颜色通过 `--kuroInk`、`--kuroEye` 自动跟随深浅主题切换，支持 9 种状态动作与 8 种基础姿势。

## 状态（9 种）

| 状态 | 含义 | 动作特征 |
| --- | --- | --- |
| `idle` | 空闲 | 平稳呼吸、轻微重心摆动、偶发眨眼与甩耳 |
| `ready` | 就绪 | 呼吸幅度收窄、姿态稳定待命 |
| `listening` | 倾听 | 抬头、耳尖轻抬并保持专注节奏 |
| `thinking` | 思考 | 头部轻倾、眼神上扫、尾尖慢卷 |
| `working` | 执行中 | 下蹲预备、前冲拉伸、四肢交替迈步 |
| `waiting` | 等待 | 左右轻踱与小幅步态起伏 |
| `done` | 完成 | 切入时轻压起跳并带落地挤压回弹 |
| `asleep` | 休眠 | 蜷缩伏地、闭眼、缓慢呼吸并浮出 `Zzz` |
| `blocked` | 受阻 | 高频轻晃并显示红色警示徽标 |

## 姿势（8 种）

`front`（正面）、`stand34`（3/4 站姿）、`back`（背面）、`side`（侧面）、`lookup`（仰望）、`stretch`（伸懒腰）、`pounce`（扑跃）、`asleep`（蜷睡）。

## 属性与 API

- 原生：`mountKuro(container, options)` / `createKuro(options)`
- 选项 / Props：`status`、`pose`、`size`（默认 `160`）、`showRig`（骨骼调试层开关）、`interactive`（默认 `true`，支持视线跟随与点击戳一戳）、`reducedMotion`
- 实例方法：`setStatus(s)`、`setPose(p)`、`setShowRig(bool)`、`setSize(px)`、`poke()`、`destroy()`
- 减少动态：响应 `prefers-reduced-motion: reduce` 与 `.ds-reduced`，幅度降至约 28%，停止 `Zzz` 浮动动画。

## 使用

- 用在：空状态陪伴、任务执行/等待/完成/受阻等状态可视化反馈、欢迎页或助手面板。
- 不用在：高密度表格、数据表单字段内部，或需要精确读数的监控指标位。
- Do：使用语义状态（`working` / `done` / `blocked`）与系统真实状态同步，保持透明背景。
- Don't：给角色硬编码深浅主题以外的描边/底色，或在同屏重复堆放多个高幅动作实例。
