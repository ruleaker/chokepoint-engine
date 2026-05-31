# chokepoint-engine

> 输入一个行业,吐出**带实时数据的"卡脖子"分析 + 建仓论文 + 提前预判触发器**。
>
> 这不是一个"用某交易员视角陪你聊天"的角色扮演技能。这是一台把一套定性投资直觉,
> 工程化成 **可执行评分规则 + 活数据管道 + 多智能体流水线** 的分析引擎。

---

## 它从哪来

方法论原型来自 X 交易员 **Serenity ([@aleabitoreddit](https://x.com/aleabitoreddit),Reddit 旧 ID u/AleaBito)** 的
"卡点理论(Chokepoint Theory)"——不看龙头,而是去找供应链里那个**物理上不可替代、被
一两家垄断、断了整个 buildout 就停摆**的沉默节点。代表性案例:$AXTI(InP 磷化铟基板)、
$SIVE(Sivers,CPO 激光光源)、$RPI(Raspberry Pi)。

⚠️ **关于他的战绩**:他自报"两年 225x / +22,561%"、某时点"+501% YTD"等数字**均为自报、
未经第三方核实、且存在严重幸存者偏差**。本仓库**只复刻他的分析方法,不复刻、不背书他的
收益率**。详见 [`references/serenity-methodology.md`](references/serenity-methodology.md)。

## 为什么要做(和已有的 `serenity-reply` 有什么不同)

GitHub 上已有 `leslieyeo/serenity-reply` —— 一个把他思维蒸馏成"5 心智模型 + 8 启发式 +
表达 DNA"的 **静态大脑**,但它**手动喂数据、不连任何实时源**,本质是"用他的视角帮我看看"。

本项目要做的是把那个大脑**接到一条活的数据流水线上,并让它累积自己的可验证战绩**:

```
L1 方法论层  把直觉变成可执行评分规则(不是人设)   methodology/
L2 数据层    Claude 用 WebSearch/WebFetch/MCP 拉实时数据   data/
L3 工作流层  可复跑的多智能体流水线(含对抗红队)    workflows/
L4 复用层    打包成 Claude Skill + 固定输出 schema + 累积知识库   SKILL.md / schemas/ / knowledge-base/
```

## 怎么用

**方式 A — 直接在 Claude 会话里(最简单):**
```
用 chokepoint 分析「AI 数据中心散热」这个行业
```
Claude 会读取 `SKILL.md`,按 6 阶段流程跑一遍,产出一篇结构化论文写进 `knowledge-base/theses/`。

**方式 B — 跑自动化多智能体引擎(最彻底):**
通过 Claude Code 的 Workflow 运行 [`workflows/chokepoint-pipeline.js`](workflows/chokepoint-pipeline.js),
并行拆链 + 并行对抗红队,适合一次扫一个大行业。

## 6 阶段流程

| 阶段 | 做什么 | 产出 |
|---|---|---|
| 1. Anchor 锚点 | 锁定近乎确定的需求驱动(如 hyperscaler capex) | 需求锚点 + 量级 |
| 2. Map 拆链 | 从成品逆向拆出分层供应链图谱 | 节点图(`schemas/node`) |
| 3. Score 打分 | 每个节点过 7 维评分卡 + 3 条 kill 标准 | 候选短名单 |
| 4. Red-team 对抗 | 多个"魔鬼代言人"从不同视角找漏洞 | 存活/淘汰判决 |
| 5. Value 估值 | 价格 vs 价值,算非对称性 | bull/base/bear 目标 |
| 6. Synthesize 出稿 | 论文 + 信念度 + 催化剂 + 证伪信号 | `schemas/thesis` |

## "提前预判"怎么落地

他真正的 alpha 不是"预测对错",而是**提前把行业模型建好,然后等催化剂验证**。本引擎把这点
变成软件:每篇论文都登记 **watch 触发器**(下次财报日、预期营收增速 vs 共识、关键商品价阈值、
证伪信号),存进 `knowledge-base/`。配合 `/schedule` 或 `/loop` 定期重跑,催化剂临近或证伪信号
触发时主动提醒你 —— 命中/打脸都记进 [`knowledge-base/track-record.md`](knowledge-base/track-record.md),
攒出**你自己可验证的战绩**。

## 内置样板

[`templates/semiconductor/`](templates/semiconductor/) 是一份完整的 worked example:AI 光子学供应链
图谱 + InP/$AXTI 卡点的范例论文。新行业可以照着它套。

## 免责声明

本仓库为**研究与教育用途**,所有产出**不构成投资建议(not financial advice)**。市场有风险,
任何决策与后果由使用者自负。引擎刻意对二手新闻打折、要求一手源,但仍可能出错——它的作用是
**让你更结构化地思考**,不是替你下注。
