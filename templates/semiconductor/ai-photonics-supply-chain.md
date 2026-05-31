# 样板:AI 光子学供应链图谱(阶段 1 + 2)

> 演示用途。数据综合自公开调研,具体数字标 `[示例]` 者未实时取证。真跑请按 adapter 取一手源。

## 阶段 1 — 需求锚点

| 锚点 | 量级 | 确定性 | 依据 |
|---|---|---|---|
| Hyperscaler AI capex(MSFT/GOOGL/META/AMZN) | 合计数千亿美元/年级别 `[示例]` | 高 | 各家财报已承诺 capex(T0) |
| NVIDIA GPU 集群扩张(Blackwell→下一代) | 数百万 GPU 级 `[示例]` | 高 | NVDA roadmap + 出货指引(T1) |
| 光互连从可插拔 → CPO(co-packaged optics)迁移 | 2027–2028 规模化 `[示例]` | 中 | 行业 roadmap/Yole 预测(T1,属预测,打折) |

核心链路逻辑(M2 锚点解读):
```
GPU 集群越大 → 互连带宽需求爆炸 → 可插拔光模块功耗/密度到顶 → 转向 CPO
→ CPO 需要外置激光光源(ELS / CW DFB laser)→ 需要特定化合物半导体衬底(InP)
→ InP 衬底需要高纯铟/磷 + 特定晶体生长 know-how
```

## 阶段 2 — 分层供应链图谱(自底向上)

| 层级 | 节点 | 供什么 | 下游客户 | 已知替代 | 集中度线索 |
|---|---|---|---|---|---|
| finished_good | NVDA / 交换机厂 | GPU 集群 / 交换机 | hyperscaler | — | 高(但已充分定价) |
| module_integration | $AAOI、$COHR、$LITE | 光模块/收发器 | NVDA、交换机厂 | 多家 | 中,竞争较充分 |
| key_component | $SIVE(Sivers) | CPO 外置激光光源 / CW DFB laser | 模块厂、$MRVL/$JBL | 少数激光供应商 | 高(CPO 光源被点名为卡点候选) |
| key_component | $MRVL、$AVGO | CPO 定制硅/平台 | hyperscaler | 寡头 | 中高 |
| process_equipment | Riber(MBE 设备)、Shin-Etsu(pBN 坩埚) | 分子束外延设备 / 晶体生长耗材 | 衬底厂 | 极少数 | 高 |
| substrate_material | **$AXTI(AXT Inc.)**、住友 $SMTOY | **InP 磷化铟衬底** | 激光/光器件厂 | 物理替代极难(晶格匹配) | **极高,双寡头 ★卡点** |
| raw_material | 高纯铟(7N In)、磷 | 衬底原料 | 衬底厂 | — | 中国控 ~70%+ 供应链 `[示例]` ★地缘卡点 |

## 卡点候选(喂阶段 3 打分)
按 M1(最窄节点)+ H1(卡点测试),重点打分对象:
1. **$AXTI** — InP 衬底(substrate_material 层),"光子学的霍尔木兹海峡"。→ 见 `example-thesis-axti.md`
2. **$SIVE** — CPO 外置激光光源(key_component 层),早期高波动,小仓候选。
3. **高纯铟** — 原材料层的地缘卡点,作为 $AXTI 的二阶/导数信号(M4):铟价抛物线上涨 = 短缺领先指标。

> 注意红队预警(待阶段 4 验证):
> - $AXTI 的 D6/D7 可能因热度已部分定价(红队 L5)。
> - 铟价多为**中国本地 SMM 报价**,需区分全球到岸价(红队 L2),否则高估短缺。
