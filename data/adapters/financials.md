# Adapter:财务数据(Financials)

**目的(阶段 3 K1 / 阶段 5 估值 / 红队 L4):** 取真实财报,验证营收拐点、毛利、现金、稀释。

## 要取什么(机械抽取,别靠印象)
- 营收 & 同比增速(近 4–8 季)、毛利率趋势
- 经营性现金流、现金余额、债务到期表
- 股本变化 / ATM 增发额度 / 股权激励(SBC)占比 → 喂红队 L4
- 客户集中度(前五大客户占比,若披露)
- 管理层指引 vs 卖方共识 → 差额 = 潜在预期差

## 取数配方

| 工具 | 怎么用 | Tier |
|---|---|---|
| WebFetch | SEC EDGAR 全文检索找 10-K/10-Q,抓财务报表与 MD&A | T0 |
| WebSearch | `"<ticker> 10-Q latest SEC filing"`、`"<ticker> earnings call transcript Q_ 2026"` | T0/T1 |
| WebFetch | 公司 IR 的 earnings press release / deck | T1 |
| WebSearch | `"<ticker> revenue growth quarterly"`、`"<ticker> ATM offering dilution share count"` | T2 |
| 可选 MCP | 若接了行情/基本面 MCP,优先取结构化财务序列与实时市值 | — |

## 查询模板
```
WebSearch: "<ticker> 10-K 2025 SEC EDGAR"
WebFetch  https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&company=<名>&type=10-K
          prompt: "提取最近三年营收/同比、毛利率、经营现金流、现金、长期债务、流通股本变化、ATM 或增发说明"
WebSearch: "<ticker> guidance vs analyst consensus revenue 2026 2027"
```

## 红线
- **优先 SEC 原文(T0)**;拿不到再退而求其次用 IR(T1)、新闻(T2)。
- 数字一律标来源与期间;估算标 `[估算]`。
- 实时市值/股价随时变,**取数时记下取数日期**,论文里写明"截至 YYYY-MM-DD"。
