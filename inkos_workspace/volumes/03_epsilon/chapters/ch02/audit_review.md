# 第2章 蝎尾之盟 — 证据化审稿报告 (`audit_review.md`)

> 依据 `INKOS_V6_1_CRAFT_SYNTHESIS.md`、`inkos-story-review` 审校矩阵与 `inkos-story-deslop` 语义七问执行非评分证据化审稿。

## Observations

1. **`PACING_GPS_OR_SENSORY_GAP` & 场景预算偏紧** (`category: "pacing"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:71-106`, `draft.md:109-151`
   - **Evidence**: 全章正文 5,969 汉字，低于 `memo.json` 设定的 ~7,500 字戏剧预算；巴哈马（36 行）与普里莫尔斯克（42 行）段落推进偏快，如“十分钟后，三名神色恭顺的‘欧洲特工’先后刷开三座苏联战争工厂”一笔带过，缺少磁暴步兵逼近幻象边缘时的具体体感压迫与海上防空火网的交锋阻力。
   - **Reader Impact**: 中段两大高危行动显得略顺滑，削弱异教“刀尖走钢丝”与卡修斯近距离目睹同胞被当“缓冲人盾”的生理寒意。
   - **Fix**: 补实巴哈马港口美军间谍与神盾巡洋舰的阻滞细节、以及普里莫尔斯克磁暴步兵逼近时护目镜蓝白电流反光扫过心灵专家隐形轮廓的惊险僵持，将全章自然充实至 ~6,800 汉字。

2. **`PACING_GPS_OR_SENSORY_GAP` (超长多从句)** (`category: "style"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:19`, `draft.md:45`, `draft.md:59`, `draft.md:81`, `draft.md:105`, `draft.md:139`, `draft.md:169`, `draft.md:183`, `draft.md:199`, `draft.md:207`
   - **Evidence**: 全章共有 11 句超过 75 字符的长句，超出 `verify_readers_edition.mjs` 的 `8` 句红线与 `<=3` 工艺目标。
   - **Reader Impact**: 机械细节与战术转场挤在同一句里，拉低白描锐度。
   - **Fix**: 拆分为短主谓宾加精准及物动词，把长句数压低至 `<= 3`。

3. **`CANON_PHYSICS_VIOLATION` 边界微调** (`category: "canon"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:159`, `draft.md:183`, `draft.md:89`
   - **Evidence**:
     - 第 183 行写螳螂拼装坦克“用自爆和炮击把两辆艾布拉姆斯拖进近距离缠斗”，易被误读为自杀炸弹车（`TERROR` / `IVAN`），而实机机制是螳螂脆甲战毁爆炸时的残件可修补邻近同型螳螂坦克；
     - 第 159 行易误解为拉什迪直接替厄普西隆造出了 `YACNST` 主建造场；
     - 第 89 行“粗壮触腕”虽指巨型乌贼，仍建议改用“粗壮腕足”彻底规避触手意象误触。
   - **Reader Impact**: 影响实机机制严谨度与军工因果链条。
   - **Fix**: 精准写明螳螂坦克在正红激光轰击下解体、飞散残件修补紧随其后的友军螳螂车；厘清“拉什迪逆向斯大林之拳交出设计草图、尤里工程队借此展开前进建造场，而拉什迪手头最后一台移动建设车原型却被美军抢走”。

4. **`DESLOP_LAB_JARGON_OR_CLICHE` & 冰山微露校准** (`category: "craft"`, `routing: "local"`)
   - **sourceRefs**: `draft.md:21`, `draft.md:207-211`
   - **Evidence**:
     - 第 21 行阿米娜一出场先说“你们的车连个窗框都没有”，第 211 行木箱刷着“前端耗材测试单元 · 批号三 · 损耗容差百分之百”略带系统面板腔；
     - 阿米娜的“黄铜水井牌”在开罗初登场时若无半句生活气息带出与水井/外援的冷硬关系，末段并置时的冷感可再深一层（仍严格守住冰山，不提弟弟姓名与具体死因）。
   - **Reader Impact**: 优化木箱油漆字为更真实的军需暗语，增强厄普西隆行政冷恐怖与阿米娜人物锚点质感。
   - **Fix**: 木箱油漆字改为“外围校准配属箱 · Ⅲ型耗材 · 零返还编目”；在开罗场加入阿米娜擦拭扳手时摸过铜牌对水源与外援的半句冷嘲（不剧透）。
