# Adapter:供应链逆向拆链(Supply Chain Map)

**目的(阶段 2):** 从成品出发,一层层往上游拆,直到摸到原材料和工艺设备,标出每个节点。

## 拆链方法(自底向上 / 逆向)
从需求锚点的"成品"开始,反复问:**"要造出上一层,必须先有什么?谁来供?"**
直到拆到:`成品 → 模组/集成 → 关键器件 → 处理/制造设备 → 衬底/材料 → 原材料/矿`。

## 取数配方

| 工具 | 怎么用 |
|---|---|
| WebSearch | `"<成品> supply chain teardown bill of materials"`、`"<器件> who supplies <客户>"` |
| WebSearch | `"<材料> manufacturers market share"`、`"<环节> sole supplier OR duopoly"` |
| WebFetch | 抓 Yole/TrendForce/Digitimes/SEMI 的产业链拆解文章或图 |
| WebFetch | 抓候选公司 10-K 的 "customers / suppliers / competition" 章节,反推它在链上的位置 |
| WebSearch | 学术:`"<材料> epitaxy substrate review"`(Google Scholar)确认物理替代性 |

## 查询模板
```
WebSearch: "<锚点成品> supply chain map components suppliers"
WebSearch: "<上游器件> market share 2025 2026 leading suppliers"
WebSearch: "<候选材料> alternative substitute replacement research"   # 查替代路线,喂红队 L1
WebFetch  <10-K URL>  prompt: "提取 Customers、Competition、Raw Materials & Suppliers 三节,
                              告诉我这家公司在供应链处于哪一层、上游依赖谁、下游卖给谁"
```

## 每个节点要记录(对齐 schemas/node.schema.json)
`{ layer(层级), name(公司/标的), ticker, supplies(供什么), customers(卖给谁),
   substitutes(已知替代), concentration(供给集中度线索), 来源 }`

## 输出
一张分层图谱(可用嵌套列表或表格表达)。标出"看起来最窄"的 2–3 层,作为阶段 3 重点打分对象。
**注意 M4**:每发现一个节点,顺手问它的二阶/三阶波及对象,补进图谱。
