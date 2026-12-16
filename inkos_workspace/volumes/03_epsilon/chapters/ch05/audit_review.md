# 第5章 王座倾覆 — 证据化审稿报告 (`audit_review.md`)

> 依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`inkos-story-review` 审校矩阵与 `inkos-story-deslop` 语义七问执行非评分证据化审稿。

## Observations

1. **`DESLOP_LAB_JARGON_OR_CLICHE` / 英文与裸参数泄漏** (`category: "style"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:89`, `draft.md:189`
   - **Evidence**:
     - 第 89 行阿米娜对话夹杂英文翻译痕迹 `"head（头儿）"`；
     - 第 189 行将 `unit_fx_ground_truth.json` 的原始 RGB 数值直接写入小说正文：`"射出0,200,0翠绿溶解激光"`。
   - **Reader Impact**: 严重出戏，破坏白描沉浸感。
   - **Fix**: 删去 `"head（"`，保留纯粹中文称谓 `"头儿"`；将 `"0,200,0翠绿溶解激光"` 改为纯感官色泽描述 `"刺眼翠绿的溶解激光"`。

2. **`DESLOP_LAB_JARGON_OR_CLICHE` & 力度副词 / 长句节律** (`category: "style"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:45,49,61,95,97,103,147,171,189,205`
   - **Evidence**:
     - “死死” 3 次、“瞬间” 3 次，超过每词 `<= 2` 护栏；
     - 全章共有 8 句超过 75 字符的长句，超过 `<= 5` 告警线；
     - 第 165 行把“心灵之主”底盘简写为“沉重的橡胶轮”质感偏轻。
   - **Reader Impact**: 连续长句阻塞战场与冷库高潮节奏，重复力度副词削弱高光锐度。
   - **Fix**: 将“死死/瞬间”各压至 `<= 2`，拆分超长句至 `<= 3`，并将“橡胶轮”改为“多轮装甲底盘”；同时在莫斯科护送白杨M与布兰夺回潘多拉枢纽段补充具体抵抗与体感细节，将篇幅稳固在 ~6,100 汉字左右。
