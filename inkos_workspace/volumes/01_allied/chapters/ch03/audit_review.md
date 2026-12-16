# 第3章 紫色迷雾与灰烬之城 — 逐行审校与去 AI 味诊断（audit_review.md）

> 审校依据：`INKOS_V6_1_CRAFT_SYNTHESIS.md`（`K1`–`K10`、`R1`–`R3`）、`foundation/02_world_and_unbreakable_rules.md`、`foundation/04_cast_bible.md`、`semantic-cleanup.md` 与 `review-matrix.md`。本审校仅提交证据化观察项与最小修订路由，不作数字打分。

## Observations

1. **[`TIMELINE_OR_PROP_CONTRADICTION` | severity=high | route=local | lines=L175, L195]**
   - **证据**：
     - L175 写出 `安迪甚至来不及去抓地上的“POTOMAC”，猛扑过去一把抱住凯伦的腰`；但紧接着 L181 三英里半径内一切地表物件全被 MIDAS 震成苍白焦灰，若“POTOMAC”扔在广场地上便会随城市蒸发，直接与后续全卷（含希望角战壕）安迪仍持该枪的正史不变量冲突；
     - L195 写出 `扯掉腰间磨破的吊带布条`，但 L159 安迪已将吊带从左手腕扯断，需交代其顺手塞进裤兜或腰带的过渡，以免瞬移。
   - **Reader Impact**：核心跨卷不变量配枪若在叙事逻辑上被毁却于后文凭空复现，会破坏物理真实感。
   - **修订指令**：将 L159 后半与 L175 改写为：打塌增幅器后安迪把扯下的帆布吊带顺手塞进裤袋，枪带斜挎在右肩上，MIDAS 闪爆来临瞬间是连人带挂在身上的“POTOMAC”一并滚入地铁阶梯井；L195 相应从裤袋摸出该半截吊带包扎凯伦小臂。

2. **[`DESLOP_LAB_JARGON_OR_CLICHE` / `PACING_GPS_OR_SENSORY_GAP` | severity=medium | route=local | lines=L9, L11, L41, L53, L63, L67, L89, L97, L99, L109, L135, L139, L149, L153, L159, L161, L171, L179, L183, L189, L203, L205]**
   - **证据**：
     - 力度/速度副词密集重复：`死死` 达 5 次（L63, L109, L135, L139, L183，且 L109 出现`死死堵死`准叠词疲劳），`缓缓` 3 次、`猛地` 3 次、`瞬间` 3 次；
     - 多分句复合长句超过 75 字符达 14 句（远超呼吸参考上限 3 句与脚本红线 8 句），如 L153 战鹰、火箭兵、企业航母、艾布拉姆斯与铁幕全塞进同一句尾，导致节奏发滞。
   - **Reader Impact**：多从句战报长句与高频“死死/瞬间”钝化了城市巷战与 214 号殉职的切肤痛感。
   - **修订指令**：按 `polish` 模式拆散 14 句超长句至 `>75ch <= 3` 句；用精准动词替代多余力度副词（`死死/缓缓/猛地/瞬间` 各压至 `<= 2`）；保持总字数、正史事件与人物抉择 100% 不变。

3. **[`CANON_PHYSICS_AND_HOOK_CHECK` 复核 | severity=pass | lines=L19–L67, L87–L105, L149–L207]**
   - **核验结论**：纽约场景（`ABADAPPLE`）严格零出现心灵专家，芝加哥场景（`ABMIND`）正式让心灵专家初登场且零玄幻触手喻；海豚与光棱攻城兵淡紫蓝光束、艾布拉姆斯与战鹰正红激光完全合乎 `unit_fx_ground_truth.json`；MIDAS 呈纯白地震塌缩而非传统辐射蘑菇云，并由莫斯科暴怒加密通话与圣路易斯兵团倒戈完成三线认知反转收束。
