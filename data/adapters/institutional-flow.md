# Adapter:机构持仓 / 资金流(Institutional Flow)

**目的(阶段 4 H3,机构跟随验证):** 论文被验证的标志之一,是机构轮动/大客户/高管随后跟进。
这是**确认信号**,不是入场信号——它来得晚,用来验证"模型对了",不是用来追。

## 要取什么
- 13F 季度持仓变化:有没有聪明钱在建仓/加仓?
- 内部人交易(Form 4):高管在买还是在卖?
- 大客户公开背书:下游龙头有没有在财报/新闻里点名这个环节或公司?
- 异动:成交量/期权链异常(谨慎,T2/T3,仅作线索)

## 取数配方

| 工具 | 怎么用 | Tier |
|---|---|---|
| WebFetch | whalewisdom.com `<ticker>` 13F 持仓页 | T1 |
| WebSearch | `"<ticker> 13F holders Q_ 2026 institutional"` | T1/T2 |
| WebFetch | SEC EDGAR Form 4(内部人) | T0 |
| WebSearch | `"<下游龙头> <环节/公司> partnership OR supplier mention earnings"`(找客户背书) | T1/T2 |

## 查询模板
```
WebSearch: "<ticker> institutional ownership 13F changes 2026"
WebFetch  https://whalewisdom.com/stock/<ticker>  prompt: "提取最近一季新建仓/加仓/减仓的主要机构与变化幅度"
WebSearch: "<ticker> insider buying Form 4 2026"
WebSearch: "<下游龙头公司> mentions <候选公司或环节> earnings call 2026"
```

## 红线 / 解读
- 机构跟随是**滞后确认**,符合 M5("等验证"),**不是**让你追高的信号。
- 单季 13F 噪音大,看**趋势**(连续两季)更可靠。
- 高管抛售≠看空(可能是个人流动性),但**密集抛售**值得在红队 L4 标注。

## 输出
`{ smart_money_trend, insider_signal, customer_endorsement, 来源 }`。
喂给阶段 4(H3 验证)与阶段 6 的"催化剂/确认信号"登记。
