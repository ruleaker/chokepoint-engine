# theses/ — 论文存档

每次引擎跑完产出的结构化建仓论文存在这里,一篇一文件。

## 命名约定
```
<数据截止日>-<标的代码>.md      例:2026-05-31-AXTI.md
未上市标的用公司名:            例:2026-05-31-sivers.md
```

## 每篇必须对齐 `schemas/thesis.schema.json`
至少包含:数据截止日 · 需求锚点 · 卡点逻辑 · 7 维评分明细 · 红队幸存假设 · 估值三档 ·
催化剂(何时何事验证 + 预期差) · 证伪信号 · 信念度 · 免责声明。

## 落盘后别忘了
1. 在 [`../track-record.md`](../track-record.md) 追加一行登记触发器(status=pending)。
2. 这样日后才能回填命中/打脸,攒出可验证战绩。

> 参考完整范例:[`../../templates/semiconductor/example-thesis-axti.md`](../../templates/semiconductor/example-thesis-axti.md)
