# 第1章 无声的棋子 — 证据化审稿报告 (`audit_review.md`)

> 依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`inkos-story-review` 审校矩阵与 `inkos-story-deslop` 语义七问执行非评分证据化审稿。

## Observations

1. **`TIMELINE_OR_PROP_CONTRADICTION`** (`category: "continuity"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:77`, `draft.md:89`
   - **Evidence**: 第 77 行写海岸行动开始时间为太平洋时间 `02:07`（即华盛顿 `05:07`），但第 89 行卡修斯却在行动刚开始时说“华盛顿方面五点十分刚在纸面上完成西海岸核备战核验”，早于实际时间三分钟。
   - **Reader Impact**: 细心读者及跨卷同步对表（`05:10` 战备核验单、`05:20` 内部断锁）会发现三分钟因果倒置。
   - **Fix**: 保持 `02:07 PST / 05:07 EST` 渔港抢船启动，把五角大楼 `05:10 EST` 签单的截获回执放到 `02:10` 海岸抢滩与雷达夺占推进节点，再于 `02:20 PST / 05:20 EST` 完成内部断锁（整整十分钟后），彻底对齐跨卷时间线。

2. **`ICEBERG_SPOILER_LEAK`** (`category: "craft"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:9`
   - **Evidence**: 第 1 页第 9 行直接点破“当年做完‘前期认知清创’醒来时，那页纸角的墨迹就已经糊成了这样”，过早把洗礼抹除妹妹记忆的机构术语摊在第一屏。
   - **Reader Impact**: 削弱封底衬页模糊日期与小指抠疤的冰山余韵，读起来像作者急于解释人设。
   - **Fix**: 第一页只留水面一角（认不出是谁的旧日期墨渍＋卡修斯偏执地合对数字），将“清创”机制拆成后半程极隐晦的体征暗示，不提前交代来历。

3. **`AS_YOU_KNOW_BOB_EXPOSITION`** (`category: "dialogue"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:173`
   - **Evidence**: 卡修斯对异教说“指挥部里那些老家伙对咱们心灵部门的独立拨款已经怨声载道很久了……明天最高指挥部就会立刻借机裁掉我们的经费”，属于同僚间互相科普已知政治处境。
   - **Reader Impact**: 削弱异教与卡修斯之间冷峻、省字的上下级潜台词。
   - **Fix**: 改为具体当下的筹码与档案细节（如莫斯科审计官昨天刚扣下第三季度燃料签字），由异教一句冷指令切断。

4. **`DESLOP_LAB_JARGON_OR_CLICHE` & `PACING_GPS_OR_SENSORY_GAP`** (`category: "style"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:33`, `draft.md:93`, `draft.md:151`, `draft.md:189`, `draft.md:53`, `draft.md:103`, `draft.md:113`, `draft.md:131`, `draft.md:153`, `draft.md:169`, `draft.md:193`, `draft.md:195`, `draft.md:211`, `draft.md:219`, `draft.md:225`
   - **Evidence**:
     - “猛地”出现 4 次（超出基线且部分无功能）；
     - 存在 14 处超过 75 字的多从句长句（如 L193 120 字、L195 116 字、L153 96 字），战中推进与战后推理交织堵塞呼吸；
     - L195 对疯狂伊文“嘴里神经质地念叨着爆破倒计时”偏近漫画脸谱化，且 L233“不，准确地说”在一章内三次重复略显套路。
   - **Reader Impact**: 中后段高强度交火和收尾反转的阅读呼吸偏重，部分短语有模式化痕迹。
   - **Fix**: 删减多余“猛地”至 ≤2 次，将超长多从句拆为干净中短句与感官切换；把疯狂伊文改写为泥雪裹身的冷酷工兵动作；微调第二处自我纠偏句式避免三连重复。

5. **`DESLOP_TELLING_OVER_SHOWING`** (`category: "craft"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:225-229`
   - **Evidence**: 第 225–229 行连续三段由旁白直接总结卡修斯的震惊与世界观真相（“瞬间将他脑海里刚刚搭建起来的整套逻辑掀了个底朝天”“苏联不是主谋，莫斯科只是挡在尤里身前的一堵厚墙”）。
   - **Reader Impact**: 读者本来已经从“1977轨道私链回传”与“消耗性校准耗材”两项物证里读出了反转，旁白再次直白总结反而稀释了冷峻后劲。
   - **Fix**: 删去说教式总结，改写卡修斯核对“斯大林之拳”被刮掉厂标的图纸编号、手指在“耗材”字样上停顿并咽回酸水的具体动作，让读者自己完成认知反转。
