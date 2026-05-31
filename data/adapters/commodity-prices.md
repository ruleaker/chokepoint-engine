# Adapter:商品 / 原材料现货价(Commodity Prices)

**目的(阶段 2/3,二阶信号 M4):** 上游原材料的现货价是"卡点正在收紧"的**领先信号**。
价格抛物线式上涨,往往先于公司财报反映出短缺。

## 经典用例
Serenity 的 $AXTI 论文里:**7N 高纯铟**现货价三个月内突破 $1000+/kg 抛物线上涨,
被他当作 InP 衬底短缺的"导数反映"——但他也注明:这是**局部(中国 SMM)报价**,
而中国控制 70%+ 供应链,所以要区分"本地报价" vs "全球到岸价"。这正是红队 L2 要查的。

## 要取什么
- 关键原材料/小金属现货价(铟 In、镓 Ga、锗 Ge、稀土等)及近 3–12 月走势
- 报价口径(本地 vs 全球)、谁控制供给(地缘集中度)
- 价格变动的"导数解读":是真短缺,还是投机/库存扰动?

## 取数配方

| 工具 | 怎么用 | Tier |
|---|---|---|
| WebSearch | `"<金属> price SMM 2026"`、`"indium price per kg trend shortage"` | T1 |
| WebFetch | metal.com / smm.cn 对应金属页,抓现价与走势 | T1 |
| WebFetch | USGS Mineral Commodity Summaries:储量、产量、各国份额 | T0/T1 |
| WebSearch | `"<金属> export control China 2026"`(地缘/出口管制) | T2 |

## 查询模板
```
WebSearch: "indium 7N price 2026 SMM trend"
WebFetch  https://www.metal.com/Minor-Metals/Indium  prompt: "提取铟当前价、近 3-6 月走势、报价口径"
WebSearch: "<金属> China export restriction 2025 2026 supply"
WebFetch  https://www.usgs.gov/centers/national-minerals-information-center  prompt:
          "提取 <金属> 全球储量/产量、各国占比、美国进口依赖度"
```

## 输出
`{ material, spot_price, unit, trend(方向+幅度+区间), 报价口径, 地缘集中度, 解读, 来源 }`。
喂给评分卡 D2(集中度)与红队 L2(集中度真相)/ L3(需求耐久性)。
**务必区分本地报价与全球价**,否则会高估短缺。
