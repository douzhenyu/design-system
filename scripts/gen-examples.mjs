import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const groups = [
  { id: "base", title: "基础（6）", items: ["button","input","card","list","navigation","dialog"] },
  { id: "form", title: "表单与选择（6）", items: ["switch","checkbox","radio","select","slider","segmented-control"] },
  { id: "feedback", title: "反馈与浮层（5）", items: ["toast","tooltip","popover","badge","progress"] },
  { id: "data", title: "数据与布局（5）", items: ["tabs","table","empty-state","drawer","toolbar"] },
  { id: "inputx", title: "输入扩展（7）", items: ["textarea","number-input","tag-input","one-time-code","date-picker","time-picker","upload"] },
  { id: "navx", title: "导航与结构（4）", items: ["command-palette","accordion","tree","steps"] },
  { id: "fb2", title: "反馈与资料（3）", items: ["notification","popconfirm","hover-card"] },
  { id: "show", title: "数据展示（3）", items: ["avatar","code-block","chart"] },
  { id: "ai", title: "AI 对话（5）", items: ["message-bubble","composer","thinking-trace","streaming-text","approval-card"] },
];

const titles = {
  button:"Button 按钮", input:"Input 输入框", card:"Card 卡片", list:"List 列表", navigation:"Navigation 导航", dialog:"Dialog 对话框",
  switch:"Switch 开关", checkbox:"Checkbox 复选框", radio:"Radio 单选框", select:"Select 选择器", slider:"Slider 滑块", "segmented-control":"Segmented Control 分段切换",
  toast:"Toast 轻提示", tooltip:"Tooltip 文字提示", popover:"Popover / Menu 浮层与菜单", badge:"Badge / Tag 徽标与标签", progress:"Progress / Skeleton 进度与骨架屏",
  tabs:"Tabs 标签页", table:"Table 表格", "empty-state":"Empty State 空状态", drawer:"Drawer / Sheet 抽屉与面板", toolbar:"Toolbar 工具栏",
  textarea:"Textarea 多行输入框", "number-input":"Number Input 数字输入", "tag-input":"Tag Input 标签输入框", "one-time-code":"One-time Code 验证码输入", "date-picker":"Date Picker 日期选择", "time-picker":"Time Picker 时间选择", upload:"Upload 文件上传",
  "command-palette":"Command Palette 命令面板", accordion:"Accordion 折叠面板", tree:"Tree 树形控件", steps:"Steps 步骤条",
  notification:"Notification 通知", popconfirm:"Popconfirm 气泡确认", "hover-card":"Hover Card 悬浮资料卡",
  avatar:"Avatar 头像", "code-block":"Code Block 代码块", chart:"Chart 图表",
  "message-bubble":"Message Bubble 消息气泡", composer:"Composer 对话输入栏", "thinking-trace":"Thinking Trace 思考过程", "streaming-text":"Streaming Text 流式文本", "approval-card":"Approval Card 审批卡片",
};

const icon = (name, size=18) =>
  '<span data-icon="' + name + '" data-size="' + size + '"></span>';

function panel(id, body) {
  return '<section class="ex-panel" id="c-' + id + '" data-component="' + id + '">' +
    '<header class="ex-panel-h"><h3>' + titles[id] + '</h3><code>' + id + '</code></header>' +
    '<div class="ex-panel-b">' + body + '</div></section>';
}
const led = (k) => '<span class="ds-led ds-led-' + k + '" aria-hidden="true"></span>';
const strip = (lit, count=12, cur) => {
  let h = '<span class="ds-led-strip">';
  for (let i = 0; i < count; i++) {
    let k = "off";
    if (i < lit) k = "on";
    if (cur && i === lit) k = cur;
    h += led(k);
  }
  return h + "</span>";
};

const demos = {};

demos.button = () =>
  '<div class="ex-row">' +
  '<button class="ds-btn ds-btn-primary ds-focus">保存</button>' +
  '<button class="ds-btn ds-btn-secondary ds-focus">取消</button>' +
  '<button class="ds-btn ds-btn-danger ds-focus">删除</button>' +
  '<button class="ds-btn ds-btn-primary ds-focus" disabled>禁用</button>' +
  '<button class="ds-btn ds-btn-primary ds-btn-loading ds-focus" disabled><span class="ds-spin"></span>加载</button>' +
  "</div>";

demos.input = () =>
  '<label class="ds-field"><span>名称</span><input class="ds-input ds-focus" placeholder="输入名称" /></label>' +
  '<label class="ds-field ex-gap"><span>错误</span><input class="ds-input ds-error ds-focus" value="无效值" /><div class="ds-hint ds-error">请检查格式</div></label>' +
  '<label class="ds-field ex-gap"><span>禁用</span><input class="ds-input ds-focus" value="只读示例" disabled /></label>';

demos.card = () =>
  '<button class="ds-card ds-focus" type="button" aria-pressed="false" data-card-toggle>' +
  '<div class="ds-mono ex-tiny">PROJECT</div>' +
  '<div class="ex-card-title">项目卡片</div>' +
  '<div class="ex-row ex-gap">' +
  '<span class="ds-tag ds-tag-success ds-cglow ds-cglow-success">' + led("success") + '<span class="ds-mono ex-tiny">ONLINE</span></span>' +
  '<span class="ds-tag ds-tag-info ds-cglow ds-cglow-info">' + led("info") + '<span class="ds-mono ex-tiny">RUNNING</span></span>' +
  '<span class="ds-tag ds-tag-danger ds-cglow">' + led("alert") + '<span class="ds-mono ex-tiny">REC</span></span>' +
  "</div></button>";

demos.list = () =>
  '<div class="ds-list" data-list>' +
  ["不二设计","组件预览","主题配置"].map((t,i) =>
    '<button class="ds-list-row ds-focus" aria-selected="' + (i===0) + '">' + t + led(i===0?"on":"off") + "</button>"
  ).join("") + "</div>";

demos.navigation = () =>
  '<nav class="ds-nav" data-nav>' +
  '<span class="ds-nav-pill" aria-hidden="true"></span>' +
  ["概览","任务","设置"].map((t,i) =>
    '<button class="ds-nav-item ds-focus" aria-selected="' + (i===0) + '">' + t + "</button>"
  ).join("") + "</nav>";

demos.dialog = () =>
  '<div class="ex-stage" data-dialog-stage>' +
  '<div class="ex-stage-pad"><button class="ds-btn ds-btn-secondary ds-focus" data-open-dialog>打开对话框</button></div>' +
  '<div data-dialog-root hidden>' +
  '<div class="ds-backdrop" data-close-dialog data-open="false"></div>' +
  '<div class="ds-dialog" role="dialog" aria-modal="true" data-open="false">' +
  '<h3 class="ex-dialog-title">确认删除</h3>' +
  '<p class="ex-dialog-body">删除后无法恢复。危险操作用红字确认。</p>' +
  '<div class="ex-row ex-gap">' +
  '<button class="ds-btn ds-btn-secondary ds-focus" data-close-dialog>取消</button>' +
  '<button class="ds-btn ds-btn-danger ds-focus" data-close-dialog>删除</button>' +
  "</div></div></div></div>";

demos.switch = () =>
  '<div class="ex-col">' +
  '<label class="ds-optlabel"><button type="button" class="ds-switch ds-focus" role="switch" aria-checked="false" data-switch></button>关闭</label>' +
  '<label class="ds-optlabel"><button type="button" class="ds-switch ds-focus" role="switch" aria-checked="true" data-switch></button>开启</label>' +
  '<label class="ds-optlabel"><button type="button" class="ds-switch ds-focus" role="switch" aria-checked="false" disabled></button>禁用</label>' +
  "</div>";

demos.checkbox = () =>
  '<div class="ex-col" data-checkboxes>' +
  '<label class="ds-optlabel"><button type="button" class="ds-check ds-focus" role="checkbox" aria-checked="false" data-check></button>未选</label>' +
  '<label class="ds-optlabel"><button type="button" class="ds-check ds-focus" role="checkbox" aria-checked="true" data-check>' +
  '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.3l2.6 2.6L11 4.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
  '</button>已选</label>' +
  '<label class="ds-optlabel"><button type="button" class="ds-check ds-focus" role="checkbox" aria-checked="false" disabled></button>禁用</label>' +
  "</div>";

demos.radio = () =>
  '<div class="ds-radio-group" data-radios>' +
  ["选项 A","选项 B","选项 C"].map((t,i) =>
    '<label class="ds-optlabel"><button type="button" class="ds-radio ds-focus" role="radio" aria-checked="' + (i===0) + '"></button>' + t + "</label>"
  ).join("") + "</div>";

demos.select = () =>
  '<div class="ds-select" data-select>' +
  '<button type="button" class="ds-select-trigger ds-focus" aria-expanded="false">' +
  '<span data-select-label>选择框架</span>' + icon("chevron", 16) +
  "</button>" +
  '<div class="ds-select-menu" role="listbox" hidden>' +
  ["React","Vue","Svelte","Solid"].map((t,i) =>
    '<button type="button" class="ds-option ds-focus" role="option" aria-selected="' + (i===0) + '">' + t + "</button>"
  ).join("") +
  '<button type="button" class="ds-option ds-focus" role="option" aria-selected="false" disabled>禁用项</button>' +
  "</div></div>";

demos.slider = () =>
  '<div class="ds-slider" data-slider-root>' +
  '<div class="ds-slider-track" data-slider-track>' +
  '<div class="ds-slider-rail"></div>' +
  '<div class="ds-slider-fill" data-slider-fill></div>' +
  '<button type="button" class="ds-slider-thumb ds-focus" data-slider-thumb role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"></button>' +
  '</div><div class="ds-slider-value" data-slider-value>40%</div></div>';

demos["segmented-control"] = () =>
  '<div class="ds-seg-group" data-seg-group>' +
  '<span class="ds-seg-pill" aria-hidden="true"></span>' +
  ["日","周","月"].map((t,i) =>
    '<button type="button" class="ds-seg ds-focus" role="radio" aria-checked="' + (i===0) + '">' + t + "</button>"
  ).join("") + "</div>";

demos.toast = () =>
  '<div class="ds-toast-stack" aria-live="polite">' +
  '<div class="ds-toast" role="status">' + led("success") + '<span>已保存</span><button class="ds-toast-x ds-focus" aria-label="关闭" title="关闭" data-icon="close" data-size="16"></button></div>' +
  '<div class="ds-toast" role="status">' + led("info") + '<span>正在同步</span><button class="ds-toast-x ds-focus" aria-label="关闭" title="关闭" data-icon="close" data-size="16"></button></div>' +
  '<div class="ds-toast" role="alert">' + led("alert") + '<span>同步失败</span><button class="ds-toast-x ds-focus" aria-label="关闭" title="关闭" data-icon="close" data-size="16"></button></div>' +
  "</div>";

demos.tooltip = () =>
  '<div class="ds-tip-wrap"><button class="ds-btn ds-btn-secondary ds-focus ds-tip-btn">悬停看提示</button><span class="ds-tip" role="tooltip">复制到剪贴板</span></div>';

demos.popover = () =>
  '<div class="ds-pop" data-popover>' +
  '<button type="button" class="ds-btn ds-btn-secondary ds-focus" data-popover-open>打开菜单</button>' +
  '<div class="ds-menu" hidden>' +
  ["重命名","复制","移到…"].map((t) => '<button type="button" class="ds-option ds-focus">' + t + "</button>").join("") +
  '<button type="button" class="ds-option ds-focus" style="color:var(--danger)">删除</button>' +
  "</div></div>";

demos.badge = () =>
  '<div class="ex-row">' +
  '<span class="ds-tag ds-tag-success ds-cglow ds-cglow-success">' + led("success") + "完成</span>" +
  '<span class="ds-tag ds-tag-info ds-cglow ds-cglow-info">' + led("info") + "进行中</span>" +
  '<span class="ds-tag ds-tag-danger ds-cglow">' + led("alert") + "错误</span>" +
  '<span class="ds-tag ds-tag-neutral">中性</span>' +
  '<span class="ds-tag ds-tag-neutral">可关闭<button class="ds-tag-x" aria-label="关闭" title="关闭" data-icon="close" data-size="16"></button></span>' +
  "</div>";

demos.progress = () =>
  '<div class="ex-col">' +
  '<div class="ex-caption">灯带进度</div>' +
  '<div class="ds-progress-row">' + strip(5, 12) + '<span class="ex-tiny ds-mono">5/12</span></div>' +
  '<div class="ds-progress-row">' + strip(7, 12, "info") + '<span class="ex-tiny ds-mono">SYNC</span></div>' +
  '<div class="ex-caption ex-gap">骨架屏</div>' +
  '<span class="ds-skel" style="width:220px"></span>' +
  '<span class="ds-skel" style="width:160px"></span>' +
  "</div>";

demos.tabs = () =>
  '<div data-tabs>' +
  '<div class="ds-tabs" role="tablist">' +
  '<span class="ds-tab-ink" aria-hidden="true"></span>' +
  '<button class="ds-tab ds-focus" role="tab" aria-selected="true" aria-controls="tab-a" id="tabbtn-a">概览</button>' +
  '<button class="ds-tab ds-focus" role="tab" aria-selected="false" aria-controls="tab-b" id="tabbtn-b">日志</button>' +
  '<button class="ds-tab ds-focus" role="tab" aria-selected="false" aria-controls="tab-c" id="tabbtn-c">设置</button>' +
  "</div>" +
  '<div class="ds-tab-panel" role="tabpanel" id="tab-a">概览内容</div>' +
  '<div class="ds-tab-panel" role="tabpanel" id="tab-b" hidden>日志内容</div>' +
  '<div class="ds-tab-panel" role="tabpanel" id="tab-c" hidden>设置内容</div>' +
  "</div>";

demos.table = () =>
  '<table><thead><tr><th>名称</th><th>状态</th><th></th></tr></thead><tbody>' +
  [["tokens.css","完成","success"],["button.css","进行中","info"],["preview","失败","alert"]].map(([n,s,k]) =>
    '<tr class="ds-tr"><td>' + n + '</td><td>' + led(k) + ' ' + s + '</td><td><button class="ds-mini ds-rowact ds-focus">打开</button></td></tr>'
  ).join("") +
  "</tbody></table>";

demos["empty-state"] = () =>
  '<div class="ds-empty">' + led("off") +
  '<div class="ds-empty-title">还没有项目</div>' +
  '<div>创建第一个工具后，这里会列出最近使用的项目。</div>' +
  '<button class="ds-btn ds-btn-primary ds-focus ex-gap">新建项目</button></div>';

demos.drawer = () =>
  '<div class="ds-drawer-host" data-drawer-host>' +
  '<div class="ex-stage-pad"><button class="ds-btn ds-btn-secondary ds-focus" data-drawer-open="right">右侧抽屉</button> ' +
  '<button class="ds-btn ds-btn-secondary ds-focus" data-drawer-open="bottom">底部面板</button></div>' +
  '<div class="ds-drawer-backdrop" data-drawer-backdrop data-drawer-close></div>' +
  '<aside class="ds-drawer ds-drawer-right" role="dialog" aria-modal="true" aria-label="抽屉" data-drawer data-open="false">' +
  '<div class="ex-stage-pad"><strong>抽屉</strong><p class="ex-dialog-body">打开时左侧内容区不跳动。</p>' +
  '<button class="ds-btn ds-btn-secondary ds-focus" data-drawer-close>关闭</button></div>' +
  "</aside></div>";

demos.toolbar = () =>
  '<div class="ds-toolbar" data-toolbar>' +
  [["bold","加粗"],["italic","斜体"],["underline","下划线"]].map(([n,label]) =>
    '<button type="button" class="ds-iconbtn ds-focus" data-toggle aria-pressed="false" aria-label="' + label + '" title="' + label + '" data-icon="' + n + '"></button>'
  ).join("") +
  '<span class="ex-toolbar-sep"></span>' +
  '<span data-radio-group>' +
  [["undo","撤销"],["redo","重做"]].map(([n,label],i) =>
    '<button type="button" class="ds-iconbtn ds-focus" aria-pressed="' + (i===0) + '" aria-label="' + label + '" title="' + label + '" data-icon="' + n + '"></button>'
  ).join("") +
  "</span></div>";

demos.textarea = () =>
  '<label class="ds-field-area"><span class="ex-caption">说明</span>' +
  '<textarea class="ds-textarea ds-focus" rows="3" placeholder="多行输入"></textarea></label>' +
  '<label class="ds-field-area ex-gap"><span class="ex-caption">错误</span>' +
  '<textarea class="ds-textarea ds-error ds-focus" rows="2">内容过短</textarea>' +
  '<div class="ds-hint ds-error">至少 20 字</div></label>';

demos["number-input"] = () =>
  '<div class="ex-row">' +
  '<div class="ds-num" data-numfield><input class="ds-focus" value="3" /><button type="button" class="ds-numbtn" data-num-dec aria-label="减少" title="减少" data-icon="minus" data-size="18"></button><button type="button" class="ds-numbtn" data-num-inc aria-label="增加" title="增加" data-icon="plus" data-size="18"></button></div>' +
  '<div class="ds-num ds-error" data-numfield><input class="ds-focus" value="0" /><button type="button" class="ds-numbtn" data-num-dec aria-label="减少" title="减少" data-icon="minus" data-size="18"></button><button type="button" class="ds-numbtn" data-num-inc aria-label="增加" title="增加" data-icon="plus" data-size="18"></button></div>' +
  '<div class="ds-num ds-disabled"><input value="1" disabled /><button type="button" class="ds-numbtn" disabled aria-label="减少" title="减少" data-icon="minus" data-size="18"></button><button type="button" class="ds-numbtn" disabled aria-label="增加" title="增加" data-icon="plus" data-size="18"></button></div>' +
  "</div>";

demos["tag-input"] = () =>
  '<div class="ds-tagbox" data-tagbox>' +
  '<span class="ds-tag ds-tag-neutral">design<button class="ds-tag-x" aria-label="移除" title="移除" data-icon="close" data-size="16"></button></span>' +
  '<span class="ds-tag ds-tag-neutral">system<button class="ds-tag-x" aria-label="移除" title="移除" data-icon="close" data-size="16"></button></span>' +
  '<input class="ds-focus" placeholder="添加标签，回车确认" />' +
  "</div>";

demos["one-time-code"] = () =>
  '<div data-otp>' +
  '<div class="ex-caption">6 格 · 中间短横线分组 · 可粘贴整段</div>' +
  '<div class="ds-otp-row">' +
  [0,1,2].map(() => '<input class="ds-otp ds-focus" maxlength="1" inputmode="numeric" />').join("") +
  '<span class="ds-otp-gap" aria-hidden="true"></span>' +
  [3,4,5].map(() => '<input class="ds-otp ds-focus" maxlength="1" inputmode="numeric" />').join("") +
  "</div>" +
  '<div class="ds-otp-hint">输入 6 位验证码，试试 123456</div>' +
  '<button type="button" class="ds-mini ds-focus ex-gap" data-otp-clear>清空</button>' +
  '<div class="ex-caption ex-gap">成功时格子本身不变色，只在下方说明行用绿灯</div>' +
  "</div>";

demos["date-picker"] = () =>
  '<div class="ex-row ex-top">' +
  '<div class="ds-date" data-datepicker data-mode="single">' +
  '<button type="button" class="ds-date-trigger ds-focus" aria-expanded="false">' +
  '<span data-date-value class="ds-ph">选择日期</span>' + icon("calendar", 16) +
  "</button>" +
  '<div class="ds-date-panel" hidden>' +
  '<div class="ds-date-month">' +
  '<button type="button" class="ds-iconbtn ds-focus" data-date-shift="-1" aria-label="上个月" title="上个月" data-icon="chevron" data-rotate="90"></button>' +
  '<span class="ds-date-month-label"></span>' +
  '<button type="button" class="ds-iconbtn ds-focus" data-date-shift="1" aria-label="下个月" title="下个月" data-icon="chevron" data-rotate="-90"></button>' +
  "</div>" +
  '<div class="ds-date-week">' + ["一","二","三","四","五","六","日"].map((w) => "<span>" + w + "</span>").join("") + "</div>" +
  '<div class="ds-date-grid"></div>' +
  "</div>" +
  '<div class="ds-date-hint">周一起 · 选中为主色块 · 今天亮灯</div>' +
  "</div>" +
  '<div class="ds-date" data-datepicker data-mode="range">' +
  '<button type="button" class="ds-date-trigger ds-focus" aria-expanded="false">' +
  '<span data-date-value class="ds-ph">选择范围</span>' + icon("calendar", 16) +
  "</button>" +
  '<div class="ds-date-panel" hidden>' +
  '<div class="ds-date-month">' +
  '<button type="button" class="ds-iconbtn ds-focus" data-date-shift="-1" aria-label="上个月" title="上个月" data-icon="chevron" data-rotate="90"></button>' +
  '<span class="ds-date-month-label"></span>' +
  '<button type="button" class="ds-iconbtn ds-focus" data-date-shift="1" aria-label="下个月" title="下个月" data-icon="chevron" data-rotate="-90"></button>' +
  "</div>" +
  '<div class="ds-date-week">' + ["一","二","三","四","五","六","日"].map((w) => "<span>" + w + "</span>").join("") + "</div>" +
  '<div class="ds-date-grid"></div>' +
  "</div>" +
  '<div class="ds-date-hint">范围：端点主色，中间 selected</div>' +
  "</div></div>";

demos["time-picker"] = () => {
  const hours = Array.from({length: 24}, (_, i) => i);
  const mins = [0,5,10,15,20,25,30,35,40,45,50,55];
  return '<div class="ds-time" data-timepicker>' +
    '<button type="button" class="ds-time-trigger ds-focus" aria-expanded="false">' +
    '<span data-time-value>14:30</span>' + icon("clock", 16) +
    "</button>" +
    '<div class="ds-time-panel" hidden>' +
    '<div class="ds-time-col ds-noscroll">' + hours.map((h) =>
      '<button type="button" class="ds-topt ds-focus" data-hour="' + h + '">' + String(h).padStart(2,"0") + "</button>"
    ).join("") + "</div>" +
    '<div class="ds-time-col ds-noscroll">' + mins.map((m) =>
      '<button type="button" class="ds-topt ds-focus" data-minute="' + m + '">' + String(m).padStart(2,"0") + "</button>"
    ).join("") + "</div>" +
    "</div></div>";
};

demos.upload = () =>
  '<div class="ds-upload" data-upload>' +
  '<div class="ds-drop" role="button" tabindex="0">' + icon("upload", 20) +
  '<div class="ex-gap">点击或拖入文件</div>' +
  '<div class="ex-caption">支持任意类型，仅作参照演示</div></div>' +
  '<input type="file" hidden multiple />' +
  '<div class="ds-upload-list"></div></div>';

demos["command-palette"] = () =>
  '<div class="ds-cmd-host" data-command>' +
  '<div class="ex-stage-pad"><button class="ds-btn ds-btn-secondary ds-focus" data-cmd-open>打开命令面板</button></div>' +
  '<div class="ds-cmd-panel" role="dialog" aria-modal="true" aria-label="命令面板" hidden>' +
  '<input class="ds-cmd-search ds-focus" placeholder="搜索命令…" />' +
  '<div class="ds-cmd-list">' +
  [["新建文件","plus"],["打开主题","folder-open"],["切换浅色","settings"],["导出 Tokens","download"],["退出","close"]].map(([t, ic], i) =>
    '<button type="button" class="ds-cmd ds-focus" aria-selected="' + (i===0) + '">' + icon(ic, 16) + "<span>" + t + "</span></button>"
  ).join("") +
  '</div><div class="ex-caption ex-stage-pad" data-cmd-empty hidden>无匹配结果</div>' +
  "</div></div>";

demos.accordion = () =>
  '<div class="ds-acc" data-accordion>' +
  [["Tokens","颜色、字体、圆角、动效。"],["组件","按钮到审批卡片共 44 个。"],["平台","规范不绑定平台；本页是网页参照。"]].map(([t,b],i) =>
    '<div class="ds-acc-item">' +
    '<button type="button" class="ds-acc-head ds-focus" aria-expanded="' + (i===0) + '"><span>' + t + '</span><span class="ds-acc-caret" data-icon="chevron" data-size="18"></span></button>' +
    '<div class="ds-acc-panel"' + (i===0?"":" hidden") + '>' + b + "</div></div>"
  ).join("") + "</div>";

demos.tree = () =>
  '<div class="ds-tree" data-tree>' +
  '<div><div class="ds-tree-row"><button type="button" class="ds-tree-toggle" data-tree-toggle aria-expanded="true" aria-label="收起" title="收起" data-icon="chevron" data-size="16"></button>' +
  '<button type="button" class="ds-tree-node ds-focus" aria-selected="true">' + icon("folder",16) + " src</button></div>" +
  '<div class="ds-tree-children">' +
  '<div class="ds-tree-row"><span class="ds-tree-toggle"></span><button type="button" class="ds-tree-node ds-focus" aria-selected="false">components</button></div>' +
  '<div class="ds-tree-row"><span class="ds-tree-toggle"></span><button type="button" class="ds-tree-node ds-focus" aria-selected="false">tokens</button></div>' +
  "</div></div>" +
  '<div><div class="ds-tree-row"><button type="button" class="ds-tree-toggle" data-tree-toggle aria-expanded="false" aria-label="展开" title="展开" data-icon="chevron" data-size="16"></button>' +
  '<button type="button" class="ds-tree-node ds-focus" aria-selected="false">' + icon("folder",16) + " examples</button></div>" +
  '<div class="ds-tree-children" hidden>' +
  '<div class="ds-tree-row"><span class="ds-tree-toggle"></span><button type="button" class="ds-tree-node ds-focus">index.html</button></div>' +
  "</div></div></div>";

demos.steps = () =>
  '<div data-steps data-scenario="running">' +
  '<div class="ex-row">' +
  [["running","进行中"],["failed","失败"],["warning","警告"],["done","全部完成"]].map(([id,label],i) =>
    '<button type="button" class="ds-mini ds-focus" data-steps-scenario="' + id + '" aria-pressed="' + (i===0) + '">' + label + "</button>"
  ).join("") +
  "</div>" +
  '<div data-steps-mount class="ex-gap"></div>' +
  '<div class="ex-caption" data-steps-view></div>' +
  '<div class="ex-caption">已完成用亮灯；全部完成时最后一步才用绿灯</div>' +
  "</div>";

demos.notification = () =>
  '<div class="ds-notif-bell" data-notification >' +
  '<button type="button" class="ds-iconbtn ds-focus" data-notif-toggle aria-label="通知" title="通知" data-icon="bell"></button>' +
  '<span class="ds-notif-dot ds-led ds-led-alert" aria-hidden="true"></span>' +
  '<div class="ds-notif-panel" hidden>' +
  [["success","构建成功"],["info","正在同步 Tokens"],["alert","有 1 个失败检查"]].map(([k,t]) =>
    '<div class="ds-notif-item">' + led(k) + "<div><div>" + t + '</div><div class="ex-caption">刚刚</div></div></div>'
  ).join("") +
  "</div></div>";

demos.popconfirm = () =>
  '<div class="ds-popconfirm" data-popconfirm>' +
  '<button type="button" class="ds-btn ds-btn-danger ds-focus" data-popconfirm-open>删除文件</button>' +
  '<div class="ds-popconfirm-panel" hidden>' +
  '<div>确定删除？此操作不可恢复。</div>' +
  '<div class="ex-row ex-gap">' +
  '<button type="button" class="ds-btn ds-btn-secondary ds-focus" data-popconfirm-close>取消</button>' +
  '<button type="button" class="ds-btn ds-btn-danger ds-focus" data-popconfirm-close>删除</button>' +
  "</div></div></div>";

demos["hover-card"] = () =>
  '<div class="ds-hovercard" data-hovercard>' +
  '<button type="button" class="ds-btn ds-btn-secondary ds-focus">悬停查看资料</button>' +
  '<div class="ds-hovercard-panel" hidden>' +
  '<div class="ex-row"><span class="ds-avatar ds-avatar-md">DZ</span><div><div class="ex-card-title">窦振宇</div><div class="ex-caption">design-system</div></div></div>' +
  '<div class="ex-caption ex-gap">方向 K · 灯带状态</div>' +
  "</div></div>";

demos.avatar = () =>
  '<div class="ex-row">' +
  '<span class="ds-avatar ds-avatar-sm">A</span>' +
  '<span class="ds-avatar ds-avatar-md">DZ</span>' +
  '<span class="ds-avatar ds-avatar-lg ds-clickable">OK<span class="ds-avatar-status ds-led ds-led-success" aria-hidden="true"></span></span>' +
  '<span class="ds-avatar ds-avatar-md"><span class="ds-avatar-status ds-led ds-led-info" aria-hidden="true"></span>IN</span>' +
  "</div>";

demos["code-block"] = () =>
  '<div class="ex-col">' +
  '<div class="ex-caption">代码 · 行号 · 复制 · 折叠</div>' +
  '<div class="ds-code-block" data-code-block>' +
  '<div class="ds-code-head"><span class="ds-code ds-code-name">base.json</span>' +
  '<button type="button" class="ds-code ds-code-copy ds-focus" data-copy>复制</button></div>' +
  '<div class="ds-code-body" data-code-lines>' +
  "<div class=\"ds-code-line\"><span class=\"ds-code ds-code-ln\">1</span><span class=\"ds-code ds-code-src\">{</span></div><div class=\"ds-code-line\"><span class=\"ds-code ds-code-ln\">2</span><span class=\"ds-code ds-code-src\">  \"direction\": \"K · 灯带状态\",</span></div><div class=\"ds-code-line\"><span class=\"ds-code ds-code-ln\">3</span><span class=\"ds-code ds-code-src\">  \"led\": { \"dotSize\": 7, \"gap\": 5, \"stripCount\": 12 },</span></div><div class=\"ds-code-line\"><span class=\"ds-code ds-code-ln\">4</span><span class=\"ds-code ds-code-src\">  \"glow\": { \"durationMs\": 2800 },</span></div><div class=\"ds-code-line\"><span class=\"ds-code ds-code-ln\">5</span><span class=\"ds-code ds-code-src\">  \"radius\": { \"input\": 12, \"card\": 20 }</span></div><div class=\"ds-code-line\"><span class=\"ds-code ds-code-ln\">6</span><span class=\"ds-code ds-code-src\">}</span></div><div class=\"ds-code-line\" hidden><span class=\"ds-code ds-code-ln\">7</span><span class=\"ds-code ds-code-src ds-code-comment\">// 呼吸光晕只用于彩色状态</span></div><div class=\"ds-code-line\" hidden><span class=\"ds-code ds-code-ln\">8</span><span class=\"ds-code ds-code-src\">\"breath\": \"only colored status\",</span></div><div class=\"ds-code-line\" hidden><span class=\"ds-code ds-code-ln\">9</span><span class=\"ds-code ds-code-src\">\"reducedMotion\": \"static mid glow\",</span></div><div class=\"ds-code-line\" hidden><span class=\"ds-code ds-code-ln\">10</span><span class=\"ds-code ds-code-src\">\"platform\": \"neutral\"</span></div>" +
  '</div>' +
  '<div class="ds-code-foot"><button type="button" class="ds-code ds-code-more ds-focus" data-code-expand aria-expanded="false">展开全部（10 行）</button></div>' +
  '</div>' +
  '<div class="ex-caption ex-gap">差异 · 新增绿灯 / 删除红灯</div>' +
  '<div class="ds-code-block" data-code-block>' +
  '<div class="ds-code-head"><span class="ds-code-sum"><span class="ds-code ds-code-name">themes.json</span>' +
  '<span>' + led("success") + '<span class="ds-code ds-code-add">+2</span></span>' +
  '<span>' + led("alert") + '<span class="ds-code ds-code-del">−1</span></span></span>' +
  '<button type="button" class="ds-code ds-code-copy ds-focus" data-copy>复制</button></div>' +
  '<div class="ds-code-diff" data-code-lines>' + "<div class=\"ds-diff-line\"><span class=\"ds-code ds-diff-mark\"></span><span class=\"ds-code ds-code-src\">  \"themes\": {</span></div><div class=\"ds-diff-line ds-diff-del\"><span class=\"ds-code ds-diff-mark\">−</span><span class=\"ds-code ds-code-src\">    \"default\": \"blue\",</span></div><div class=\"ds-diff-line ds-diff-add\"><span class=\"ds-code ds-diff-mark\">+</span><span class=\"ds-code ds-code-src\">    \"default\": \"dark\",</span></div><div class=\"ds-diff-line ds-diff-add\"><span class=\"ds-code ds-diff-mark\">+</span><span class=\"ds-code ds-code-src\">    \"light\": { \"bg\": \"#F2F2F2\" },</span></div><div class=\"ds-diff-line\"><span class=\"ds-code ds-diff-mark\"></span><span class=\"ds-code ds-code-src\">  }</span></div>" + '</div>' +
  '</div>' +
  '<div class="ex-caption ex-gap">禁用</div>' +
  '<div class="ds-code-block ds-disabled">' +
  '<div class="ds-code-head"><span class="ds-code ds-code-name">locked.json</span>' +
  '<button type="button" class="ds-code ds-code-copy ds-focus" disabled>复制</button></div>' +
  '<div class="ds-code-body"><span class="ds-code ds-code-src">{ "readonly": true }</span></div>' +
  '</div>' +
  '</div>';

demos.chart = () =>
  '<div class="ds-chart" data-chart>' +
  '<div class="ds-chart-head"><span class="ds-chart-title">近 8 天调用量</span>' +
  '<span class="ds-chart-legend">' +
  '<button type="button" class="ds-chart-key ds-focus" data-series="a" aria-pressed="false"><svg width="16" height="7" aria-hidden="true"><line x1="0" y1="3.5" x2="16" y2="3.5" stroke="var(--primary)" stroke-width="1.5"/></svg>本周</button>' +
  '<button type="button" class="ds-chart-key ds-focus" data-series="b" aria-pressed="false"><svg width="16" height="7" aria-hidden="true"><line x1="0" y1="3.5" x2="16" y2="3.5" stroke="var(--textSecondary)" stroke-width="1.5" stroke-dasharray="4 3"/></svg>上周</button>' +
  '</span></div>' +
  '<div class="ds-chart-plot">' +
  '<svg viewBox="0 0 520 200" preserveAspectRatio="none" role="img" aria-label="折线图">' + "<line class=\"ds-chart-grid\" x1=\"32\" x2=\"508\" y1=\"176.0\" y2=\"176.0\"/><text class=\"ds-chart-tick\" x=\"26\" y=\"180.0\" text-anchor=\"end\">0</text><line class=\"ds-chart-grid\" x1=\"32\" x2=\"508\" y1=\"135.0\" y2=\"135.0\"/><text class=\"ds-chart-tick\" x=\"26\" y=\"139.0\" text-anchor=\"end\">20</text><line class=\"ds-chart-grid\" x1=\"32\" x2=\"508\" y1=\"94.0\" y2=\"94.0\"/><text class=\"ds-chart-tick\" x=\"26\" y=\"98.0\" text-anchor=\"end\">40</text><line class=\"ds-chart-grid\" x1=\"32\" x2=\"508\" y1=\"53.0\" y2=\"53.0\"/><text class=\"ds-chart-tick\" x=\"26\" y=\"57.0\" text-anchor=\"end\">60</text><line class=\"ds-chart-grid\" x1=\"32\" x2=\"508\" y1=\"12.0\" y2=\"12.0\"/><text class=\"ds-chart-tick\" x=\"26\" y=\"16.0\" text-anchor=\"end\">80</text><text class=\"ds-chart-tick\" x=\"32.0\" y=\"194\" text-anchor=\"middle\">一</text><text class=\"ds-chart-tick\" x=\"100.0\" y=\"194\" text-anchor=\"middle\">二</text><text class=\"ds-chart-tick\" x=\"168.0\" y=\"194\" text-anchor=\"middle\">三</text><text class=\"ds-chart-tick\" x=\"236.0\" y=\"194\" text-anchor=\"middle\">四</text><text class=\"ds-chart-tick\" x=\"304.0\" y=\"194\" text-anchor=\"middle\">五</text><text class=\"ds-chart-tick\" x=\"372.0\" y=\"194\" text-anchor=\"middle\">六</text><text class=\"ds-chart-tick\" x=\"440.0\" y=\"194\" text-anchor=\"middle\">日</text><text class=\"ds-chart-tick\" x=\"508.0\" y=\"194\" text-anchor=\"middle\">一</text><path class=\"ds-chart-line ds-chart-line-b\" d=\"M32.0 135.0 L100.0 126.8 L168.0 114.5 L236.0 118.6 L304.0 106.3 L372.0 108.4 L440.0 98.1 L508.0 92.0\"/><path class=\"ds-chart-line ds-chart-line-a\" d=\"M32.0 110.4 L100.0 94.0 L168.0 102.2 L236.0 69.4 L304.0 77.6 L372.0 51.0 L440.0 57.1 L508.0 32.5\"/><g class=\"ds-chart-pt\" data-tip=\"本周 32 · 上周 20\" data-x=\"6.15\" data-y=\"102.4\"><circle class=\"ds-chart-dot\" cx=\"32.0\" cy=\"110.4\" r=\"3\"/><rect class=\"ds-chart-hit\" x=\"18.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"一 32\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 40 · 上周 24\" data-x=\"19.23\" data-y=\"86.0\"><circle class=\"ds-chart-dot\" cx=\"100.0\" cy=\"94.0\" r=\"3\"/><rect class=\"ds-chart-hit\" x=\"86.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"二 40\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 36 · 上周 30\" data-x=\"32.31\" data-y=\"94.2\"><circle class=\"ds-chart-dot\" cx=\"168.0\" cy=\"102.2\" r=\"3\"/><rect class=\"ds-chart-hit\" x=\"154.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"三 36\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 52 · 上周 28 · 达标\" data-x=\"45.38\" data-y=\"61.4\"><circle class=\"ds-chart-dot ds-chart-dot-success\" cx=\"236.0\" cy=\"69.4\" r=\"3.5\"/><rect class=\"ds-chart-hit\" x=\"222.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"四 52\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 48 · 上周 34\" data-x=\"58.46\" data-y=\"69.6\"><circle class=\"ds-chart-dot\" cx=\"304.0\" cy=\"77.6\" r=\"3\"/><rect class=\"ds-chart-hit\" x=\"290.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"五 48\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 61 · 上周 33 · 异常\" data-x=\"71.54\" data-y=\"43.0\"><circle class=\"ds-chart-dot ds-chart-dot-alert\" cx=\"372.0\" cy=\"51.0\" r=\"3.5\"/><rect class=\"ds-chart-hit\" x=\"358.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"六 61\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 58 · 上周 38\" data-x=\"84.62\" data-y=\"49.1\"><circle class=\"ds-chart-dot\" cx=\"440.0\" cy=\"57.1\" r=\"3\"/><rect class=\"ds-chart-hit\" x=\"426.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"日 58\"/></g><g class=\"ds-chart-pt\" data-tip=\"本周 70 · 上周 41\" data-x=\"97.69\" data-y=\"24.5\"><circle class=\"ds-chart-dot\" cx=\"508.0\" cy=\"32.5\" r=\"3\"/><rect class=\"ds-chart-hit\" x=\"494.0\" y=\"12\" width=\"28\" height=\"164\" tabindex=\"0\" aria-label=\"一 70\"/></g>" + '</svg>' +
  '<span class="ds-led ds-led-success ds-chart-led ds-chart-led-success" aria-hidden="true"></span>' +
  '<span class="ds-led ds-led-alert ds-chart-led ds-chart-led-alert" aria-hidden="true"></span>' +
  '<div class="ds-chart-tip" hidden></div>' +
  '</div>' +
  '<div class="ds-chart-status"><span>' + led("success") + '达标</span><span>' + led("alert") + '异常</span><span>' + led("info") + '预测</span></div>' +
  '</div>';

demos["message-bubble"] = () =>
  '<div class="ex-col ex-msg-thread">' +
  '<div class="ds-msg ds-msg-user"><div><div class="ds-bubble">把验证码和日期选择按说明修好。</div><div class="ds-msg-meta">18:12</div></div></div>' +
  '<div class="ds-msg ds-msg-other"><span class="ds-msg-side">' + led("info") + '</span><div><div class="ds-bubble">好的。选中用主色，成功状态只亮下方绿灯。</div><div class="ds-msg-meta">18:13</div></div></div>' +
  '<div class="ds-msg-system">系统：已切换到深色主题</div>' +
  "</div>";

demos.composer = () =>
  '<div class="ds-composer-wrap" data-composer>' +
  '<div class="ds-composer">' +
  '<textarea rows="2" placeholder="输入消息，Enter 发送"></textarea>' +
  '<div class="ds-composer-actions">' +
  '<button type="button" class="ds-round ds-focus" data-composer-more aria-label="更多" title="更多" data-icon="plus"></button>' +
  '<button type="button" class="ds-round ds-focus" aria-label="提及" title="提及" data-icon="at"></button>' +
  '<span class="ex-flex"></span>' +
  '<button type="button" class="ds-btn ds-btn-primary ds-focus">发送</button>' +
  "</div>" +
  '<div class="ds-composer-menu" hidden>' +
  ["上传文件","插入代码","粘贴截图"].map((t) => '<button type="button" class="ds-option ds-focus">' + t + "</button>").join("") +
  "</div></div></div>";

demos["thinking-trace"] = () =>
  '<div class="ds-trace" data-trace>' +
  '<button type="button" class="ds-trace-head ds-focus" aria-expanded="true" data-trace-toggle>' +
  led("info") + '<span>思考过程</span><span class="ex-flex"></span><span class="ds-acc-caret" data-icon="chevron" data-size="18"></span></button>' +
  '<div class="ds-trace-body">1. 对照 one-time-code.md<br/>2. 格子保持 40×40<br/>3. 成功只改说明行</div></div>';

demos["streaming-text"] = () =>
  '<div class="ex-col" data-stream-demo>' +
  '<div class="ds-stream" data-stream aria-live="polite"><span data-stream-text></span><span class="ds-caret" aria-hidden="true"></span></div>' +
  '<div class="ex-row"><button type="button" class="ds-btn ds-btn-secondary ds-focus" data-stream-replay>重新播放</button><span class="ex-caption" style="margin:0">逐段出现，每段约 150ms 淡入；减少动态时直接显示全文</span></div>' +
  "</div>";

demos["approval-card"] = () =>
  '<div class="ds-approval" data-approval>' +
  '<div class="ds-approval-head">' + led("off") +
  '<span class="ds-approval-title" data-approval-label>等待批准</span>' +
  '<span class="ds-led ds-led-off" data-approval-status aria-hidden="true" hidden></span></div>' +
  '<div class="ds-approval-body">允许代理修改 design-system 仓库中的组件参照实现，并推送到 origin/main。</div>' +
  '<div class="ds-approval-actions">' +
  '<button type="button" class="ds-btn ds-btn-primary ds-focus" data-approval-ok>批准</button>' +
  '<button type="button" class="ds-btn ds-btn-secondary ds-focus" data-approval-no>拒绝</button>' +
  "</div>" +
  '<div class="ex-caption ex-gap">等待与拒绝都用熄灯；拒绝不是错误</div>' +
  "</div>";


const ICON_NAMES = [
  ["bold", "加粗"], ["italic", "斜体"], ["underline", "下划线"], ["undo", "撤销"], ["redo", "重做"],
  ["copy", "复制"], ["trash", "删除"], ["check", "确认"], ["close", "关闭"], ["chevron", "展开"],
  ["calendar", "日期"], ["clock", "时间"], ["folder", "文件夹"], ["search", "搜索"], ["plus", "添加"],
  ["minus", "减少"], ["send", "发送"], ["bell", "通知"], ["info", "信息"], ["upload", "上传"],
  ["more", "更多"], ["at", "提及"],
];
const iconOverview =
  '<section class="ex-group" id="icons"><h2>图标</h2>' +
  '<section class="ex-panel" id="c-icons" data-component="icons"><header class="ex-panel-h"><h3>Icons 图标</h3><code>components/icons.md</code></header>' +
  '<div class="ex-panel-b">' +
  '<div class="ex-caption">全部 22 个描边图标，24×24 网格，线宽 1.5，默认 18</div>' +
  '<div class="ex-icon-grid">' +
  ICON_NAMES.map(([n, label]) => '<div class="ex-icon-cell">' + icon(n, 18) + '<span>' + n + '</span><span class="ex-icon-label">' + label + '</span></div>').join("") +
  "</div>" +
  '<div class="ex-caption ex-gap">三档尺寸</div>' +
  '<div class="ex-row ex-icon-sizes">' +
  [[16, "输入框内、树节点"], [18, "默认"], [20, "上传等单独出现"]].map(([sz, use]) =>
    '<div class="ex-icon-size">' + icon("search", sz) + '<span class="ds-mono ex-tiny">' + sz + '</span><span class="ex-icon-label">' + use + "</span></div>"
  ).join("") +
  "</div>" +
  '<div class="ex-caption ex-gap">颜色状态</div>' +
  '<div class="ex-row ex-icon-states">' +
  '<span class="ex-icon-state"><span class="ex-icon-default">' + icon("bell", 18) + '</span>默认 · 次要文字色</span>' +
  '<span class="ex-icon-state"><span class="ex-icon-hover">' + icon("bell", 18) + '</span>悬停 · 正文色</span>' +
  '<span class="ex-icon-state"><span class="ex-icon-selected">' + icon("bold", 18) + '</span>选中 · onPrimary</span>' +
  '<span class="ex-icon-state"><span class="ex-icon-disabled">' + icon("bell", 18) + '</span>禁用 · disabledText</span>' +
  "</div>" +
  "</div></section></section>";

const nav = groups.map((g) => '<a href="#' + g.id + '">' + g.title.replace(/（\d+）/, "") + "</a>").join("") + '<a href="#icons">图标</a>';
const main = groups.map((g) => {
  const panels = g.items.map((id) => {
    if (!demos[id]) throw new Error("missing demo " + id);
    return panel(id, demos[id]());
  }).join("");
  return '<section class="ex-group" id="' + g.id + '"><h2>' + g.title + "</h2>" + panels + "</section>";
}).join("") + iconOverview;

const html = `<!DOCTYPE html>
<html lang="zh-CN" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>不二设计 · 组件参照</title>
<link rel="stylesheet" href="../src/fonts/fonts.css" />
<link rel="stylesheet" href="../dist/tokens.css" />
<link rel="stylesheet" href="../src/components/index.css" />
<link rel="stylesheet" href="./examples.css" />
</head>
<body class="ds">
<header class="ex-top">
  <div>
    <h1>不二设计 · 组件参照</h1>
    <p>方向 K · 灯带状态 · 网页参照实现（规范本身不绑定平台）</p>
  </div>
  <div class="ex-controls">
    <label><input type="checkbox" id="themeToggle" /> 浅色</label>
    <label><input type="checkbox" id="reducedToggle" /> 减少动态</label>
  </div>
</header>
<nav class="ex-nav">${nav}</nav>
<main class="ex-main">${main}</main>
<script type="module" src="./examples.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, "examples/index.html"), html);
console.log("wrote examples/index.html", html.length, "chars");
