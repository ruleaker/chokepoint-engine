# 参考:Serenity 方法论调研档案

> 本引擎的方法论原型来自交易员 Serenity。这里记录**他是谁、方法是什么、以及哪些说法未经核实**。
> 原则:**复刻他的分析方法,不复刻、不背书他的收益率。**

## 他是谁
- X: [@aleabitoreddit](https://x.com/aleabitoreddit)(自称 "AI/Semi Supply Chain Analyst");Reddit 旧 ID:u/AleaBito。
- 因在 r/wallstreetbets 发硬核化合物半导体研究、与论坛文化冲突被永久封号,转战 X,粉丝 12.7 万 → 36 万+。
- 自称前 AI 研究科学家、有 Nature 论文、RISC-V 基金会背景,据报道曾拒绝 NVIDIA offer。
  **以上身份均为自述,未经第三方核实。**

## ⚠️ 战绩可信度(必须打折看)
- 自报"两年 +22,561% / 225x""某时点 +501.24% YTD"等 —— **全部自报、无第三方审计、有严重幸存者偏差**。
- 他本人近期也承认"不如以前了"。
- 真实可考的是若干**逻辑兑现**的 call:$AXTI(InP 卡点,后被 IntelliEPI CEO 公开印证短缺)、
  $RPI(预测营收增速 55%,实际 ~58%,而分析师仅 14%)、$SIVE(单日大涨)。
- **本仓库只学方法,不信收益数字。** 战绩以本引擎自己的 `track-record.md` 为准。

## 方法论提炼(已编码进 methodology/)
1. **卡点理论**:找供应链最窄、物理不可替代、被 1-2 家垄断的节点("霍尔木兹海峡")。→ M1
2. **自顶向下锚点 + 自底向上拆链**:从 NVDA/hyperscaler 需求出发,逆向拆到原材料。→ M2 + 阶段 1/2
3. **读一手**:材料论文、IR、Digitimes、SMM 现货价、韩国 CPO 产业链资料,不交易二手新闻。→ M3
4. **多模型对抗红队**:发布前把草稿喂多个 LLM 扮"魔鬼代言人"找漏洞,"像顶级 IC 会议"。→ red-team-lenses
5. **提前建模然后等待**:不预测涨跌,提前建模 + 登记验证条件,等催化剂。→ M5 + watch-trigger
6. **纪律**:营收拐点闸门、稀释审查(警告 $IREN 60 亿 ATM)、地缘折价(伊朗局势把杠杆降到 0)。→ H5/H6/H4

## 已有的同类尝试(差异化参照)
- **`leslieyeo/serenity-reply`**(GitHub):把他思维蒸馏成 SKILL.md(5 心智模型+8 启发式+表达 DNA),
  分析 1700+ 推文。**纯 prompt、不连实时数据**,本质是"用他视角聊天"。
  → 本引擎的差异:**接活数据管道 + 多智能体流水线 + 累积自有战绩**。
- **semiconstocks.com**:追踪他持仓/观点的 Serenity Tracker 网站。

## 调研来源(2026-05 检索)
- Inside the Mind of Serenity — https://singularityresearchfund.substack.com/p/inside-the-mind-of-serenity-aleabitoreddit
- 225x returns in 2 years (futunn) — https://news.futunn.com/en/ja/post/73707645
- Serenity vs Leopold(PANews)— https://www.panewslab.com/en/articles/019e69f3-28a3-72ca-9edc-409b4fbb4a50
- Refusing an NVIDIA offer (Odaily) — https://www.odaily.news/en/post/5210924
- serenity-reply(GitHub)— https://github.com/leslieyeo/serenity-reply
- Serenity Tracker — https://semiconstocks.com
- 他本人关于 $AXTI / InP 卡点的代表推文 — https://x.com/aleabitoreddit/status/2004936335702753729
- IntelliEPI CEO 印证 InP 短缺的推文 — https://x.com/aleabitoreddit/status/2053270948414099915
- InP 瓶颈科普(第三方)— https://yianisz.substack.com/p/indium-phosphide-inp-the-quiet-bottleneck

> 来源分级见 `data/sources.md`:上述 X 帖子为 T3(线索),Substack/媒体为 T2-T3,
> 任何进入论文的论断须回溯到 T0/T1。
