# 一手源白名单与信息分级

> 方法论 M3:优势来自"读得深",不是"读得快"。引擎对信息源**分级打折**——
> 越接近一手,越可信;越接近二手转述,越要折价。每条结论标来源时,顺带标它的级别。

## 信息分级(Tier)

| Tier | 类型 | 折扣 | 例子 |
|---|---|---|---|
| **T0 一手原始** | 公司法定披露、原始数据 | 不打折 | SEC EDGAR 10-K/10-Q/8-K、财报电话会逐字稿、专利、监管裁决原文 |
| **T1 一手专业** | 产业链/学术/现货 | 轻折 | 材料科学论文、IR 路演稿、Digitimes、SMM 现货价、TrendForce/Yole 报告、SEMI 数据 |
| **T2 二手综合** | 专业媒体转述 | 中折 | Bloomberg/Reuters/路透社新闻、卖方研报摘要 |
| **T3 二手观点** | 社媒/大 V/论坛 | 重折,仅作线索 | X 帖子(含 Serenity 本人)、Reddit、知乎、雪球 |

> **铁律**:T3 只能用来**发现线索**,不能用来**支撑结论**。任何进入论文的关键论断,
> 必须能回溯到至少一个 T0/T1 来源。Serenity 本人的帖子属于 T3——是灵感,不是证据。

## 常用一手源清单(按数据类型)

**法定披露 / 财务**
- SEC EDGAR 全文检索:`https://efts.sec.gov/LATEST/search-index?q=...` / 网页版 `https://www.sec.gov/cgi-bin/browse-edgar`
- 公司 IR 页面(投资者关系,找 earnings deck / 10-K)
- 财报电话会逐字稿:Seeking Alpha transcripts、Motley Fool、公司自录

**机构持仓 / 资金流**
- 13F:`https://whalewisdom.com`、SEC EDGAR 13F-HR
- 内部人交易:SEC Form 4

**产业链 / 半导体专业**
- Digitimes(台系供应链)、TrendForce、Yole Développement、SEMI、Counterpoint
- 学术:Google Scholar、arXiv、IEEE/Optica(光子学/材料)

**商品 / 原材料现货价**
- SMM 上海有色网(铟/镓/锗等)`https://www.metal.com` / `https://www.smm.cn`
- LME、Fastmarkets、USGS Mineral Commodity Summaries(美国地质调查局,稀有金属储量/产量)

**宏观 / capex 锚点**
- 超大规模厂商财报与 capex 指引(MSFT/GOOGL/META/AMZN/NVDA)
- FRED(宏观)、各国统计局

## 用法约定

- 引擎取数时,**优先按上表从 T0 往下找**;能拿到 10-K 就别只引新闻。
- WebFetch 一个一手源后,在论文里记 `来源: <URL> (T0)`。
- 拿不到的,明确写 `[未取证]`,**绝不用记忆/估计冒充取证**。
- 实时行情、付费数据库等若用户接了 MCP(见各 adapter 的"可选 MCP"段),优先用 MCP。
