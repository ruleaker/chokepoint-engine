# Adapter:需求锚点(Demand Anchor)

**目的(阶段 1):** 锁定"几乎确定会发生"的需求驱动,并量化它的量级与确定性。

## 要取什么
- 赛道支配者的 **capex 指引**(已承诺资本开支 = 最高确定性锚点)
- 龙头 **roadmap / 产品节奏**(下一代产品、产能扩张计划)
- 大客户**订单/指引措辞**(财报电话会里关于某环节的供需评论)

## 取数配方

| 工具 | 怎么用 |
|---|---|
| WebSearch | `"<龙头公司> capex guidance <年份> earnings"`、`"<龙头> data center capex 2026 2027"` |
| WebSearch | `"<行业> bottleneck shortage <环节> earnings call"`(找高管亲口承认的短缺) |
| WebFetch | 抓超大规模厂商最新财报 deck / 8-K,提取 capex 数字与同比 |
| 可选 MCP | 若接了财经数据 MCP(如行情/财报 API),优先用它取结构化 capex 序列 |

## 查询模板(直接可套)
```
WebSearch: "Microsoft Google Meta Amazon AI capex 2026 guidance"
WebSearch: "NVIDIA Blackwell ramp roadmap 2026 2027 optical"
WebSearch: "<目标环节> supply tight \"earnings call\" 2026"
WebFetch  <hyperscaler IR 财报 URL>  prompt: "提取本季 capex、同比增速、对 AI/数据中心支出的指引原话"
```

## 确定性分级(写进锚点)
- **高**:已签 capex / 已开工产能(T0/T1)
- **中**:公司 roadmap / 正式指引
- **低**:仅卖方/分析师预测 → 打折,标 `[预测]`

## 输出
1–3 个锚点,每个:`{ driver, magnitude(带单位), horizon, certainty(高/中/低), 来源(URL,Tier) }`。
喂给阶段 2 当拆链的起点,喂给评分卡 D4。
