export const meta = {
  name: 'chokepoint-pipeline',
  description: '供应链卡点分析引擎:输入行业→锚点→拆链→打分→对抗红队→估值→出建仓论文',
  whenToUse: '想对一个行业做完整的供应链卡点扫描,并行拆链+并行红队,产出结构化论文与提前预判触发器时',
  phases: [
    { title: 'Anchor', detail: '锁定近乎确定的需求锚点' },
    { title: 'Map', detail: '逆向拆出分层供应链节点' },
    { title: 'Score', detail: '每个节点过 7 维评分卡 + kill 标准(并行)' },
    { title: 'RedTeam', detail: '对短名单做 5 视角对抗红队(并行)' },
    { title: 'Value', detail: '对存活节点做三档估值' },
    { title: 'Synthesize', detail: '产出结构化论文 + 触发器' },
  ],
}

// 用法:Workflow({ scriptPath: '.../chokepoint-pipeline.js', args: { industry: 'AI 数据中心光互连', topK: 4 } })
// 方法论细节见仓库 methodology/*.md;agent 可用 Read 工具读取以获取完整 rubric。
const INDUSTRY = (args && args.industry) || 'AI 数据中心光互连(co-packaged optics)'
const TOPK = (args && args.topK) || 4
const DISCIPLINE = '纪律:每个判断挂可核实来源(标 Tier T0-T3),取不到的标 [未取证] 不得编造。不预测价格,不给仓位/杠杆建议。'

// ---------- schemas ----------
const ANCHOR_SCHEMA = {
  type: 'object', required: ['anchors'],
  properties: { anchors: { type: 'array', items: {
    type: 'object', required: ['driver', 'magnitude', 'certainty'],
    properties: {
      driver: { type: 'string' }, magnitude: { type: 'string' },
      certainty: { type: 'string', enum: ['高', '中', '低'] },
      sources: { type: 'array', items: { type: 'string' } },
    } } } },
}
const NODES_SCHEMA = {
  type: 'object', required: ['nodes'],
  properties: { nodes: { type: 'array', items: {
    type: 'object', required: ['layer', 'name', 'supplies'],
    properties: {
      layer: { type: 'string' }, name: { type: 'string' }, ticker: { type: 'string' },
      supplies: { type: 'string' }, customers: { type: 'array', items: { type: 'string' } },
      substitutes: { type: 'string' },
    } } } },
}
const SCORE_SCHEMA = {
  type: 'object', required: ['name', 'killed', 'weighted_total', 'conviction', 'dims'],
  properties: {
    name: { type: 'string' }, ticker: { type: 'string' },
    killed: { type: 'boolean' }, kill_reason: { type: 'string' },
    dims: { type: 'object', description: 'D1..D7 各 {value 0-5, evidence}' },
    weighted_total: { type: 'number' }, conviction: { type: 'string', enum: ['High', 'Medium', 'Low'] },
  },
}
const LENS_SCHEMA = {
  type: 'object', required: ['refuted', 'severity'],
  properties: {
    refuted: { type: 'boolean' }, severity: { type: 'integer', minimum: 0, maximum: 3 },
    killer_finding: { type: 'string' }, evidence: { type: 'string' },
  },
}
const VALUE_SCHEMA = {
  type: 'object', required: ['current_mc', 'bull', 'base', 'bear', 'asymmetry_ratio'],
  properties: {
    current_mc: { type: 'string' }, bull: { type: 'string' }, base: { type: 'string' }, bear: { type: 'string' },
    asymmetry_ratio: { type: 'string' }, capital_structure_discount: { type: 'string' },
  },
}
const THESIS_SCHEMA = {
  type: 'object', required: ['id', 'chokepoint_logic', 'conviction', 'catalysts', 'invalidation', 'markdown'],
  properties: {
    id: { type: 'string' }, chokepoint_logic: { type: 'string' }, conviction: { type: 'string' },
    catalysts: { type: 'array', items: { type: 'object' } },
    invalidation: { type: 'array', items: { type: 'object' } },
    markdown: { type: 'string', description: '完整论文 markdown,可直接写入 knowledge-base/theses/' },
  },
}

const LENSES = [
  { key: 'technical-replaceability', q: '试图证明这个"卡点"可被替代材料/工艺/架构绕过,或被大客户自研/design-out。' },
  { key: 'competition-reality', q: '试图证明它不是真垄断:找被忽略的竞争者(尤其中国/小厂/in-house),核实份额口径是否被夸大。' },
  { key: 'demand-durability', q: '试图证明锚点需求是假的/一次性/在透支(double ordering、库存泡沫、周期顶部、效率提升吃掉需求)。' },
  { key: 'financials-dilution', q: '试图证明就算逻辑对股东也赚不到:营收质量、客户集中、ATM/SBC 稀释、现金跑道。' },
  { key: 'already-priced-in', q: '试图证明这是共识、已被定价、信息不对称已消失,剩余非对称性很小。' },
]

// ---------- 阶段 1:Anchor ----------
phase('Anchor')
log(`行业:${INDUSTRY} — 锁定需求锚点`)
const anchorRes = await agent(
  `你是供应链卡点引擎的"需求锚点"阶段。行业:「${INDUSTRY}」。\n` +
  `用 WebSearch/WebFetch 找出 1-3 个"几乎确定会发生"的需求驱动并量化(见 data/adapters/demand-anchor.md)。\n` +
  `确定性分级:已签 capex/已建产能=高;公司 roadmap/指引=中;仅分析师预测=低。\n${DISCIPLINE}`,
  { label: 'anchor', phase: 'Anchor', schema: ANCHOR_SCHEMA }
)
const anchors = (anchorRes && anchorRes.anchors) || []

// ---------- 阶段 2:Map ----------
phase('Map')
const anchorText = anchors.map(a => `${a.driver}(${a.magnitude},确定性${a.certainty})`).join('; ')
const mapRes = await agent(
  `你是"逆向拆链"阶段。行业:「${INDUSTRY}」。需求锚点:${anchorText || '(上一阶段未取到,先自行用公开信息锚定)'}。\n` +
  `从成品自底向上逐层拆到原材料/工艺设备(见 data/adapters/supply-chain-map.md),列出 8-16 个节点。\n` +
  `层级取值:finished_good/module_integration/key_component/process_equipment/substrate_material/raw_material。\n` +
  `重点找"看起来最窄"的环节。${DISCIPLINE}`,
  { label: 'map', phase: 'Map', schema: NODES_SCHEMA }
)
const nodes = (mapRes && mapRes.nodes) || []
log(`拆出 ${nodes.length} 个节点,进入打分`)

// ---------- 阶段 3:Score(并行,barrier 以便排序取 TopK) ----------
phase('Score')
const scored = (await parallel(nodes.map(n => () =>
  agent(
    `你是"卡点打分"阶段。节点:${JSON.stringify(n)}。\n` +
    `先过 3 条 kill 标准(任一触发 killed=true):K1 营收没增长 / K2 不是真垄断(竞争充分) / K3 没卡到关键位(可绕过)。\n` +
    `未被 kill 的,按 7 维各 0-5 打分并加权(见 methodology/scoring-rubric.md):\n` +
    `D1 不可替代性×3, D2 集中度×3, D3 关键性×3, D4 需求确定性×2, D5 营收拐点×2, D6 价格价值差×2, D7 催化剂临近×1(满分80)。\n` +
    `用 WebSearch/WebFetch 取证,每维 evidence 带来源。${DISCIPLINE}`,
    { label: `score:${n.name}`, phase: 'Score', schema: SCORE_SCHEMA }
  ).then(s => ({ ...s, _node: n }))
))).filter(Boolean)

const survivors = scored.filter(s => !s.killed)
const shortlist = survivors.sort((a, b) => (b.weighted_total || 0) - (a.weighted_total || 0)).slice(0, TOPK)
const dropped = nodes.length - shortlist.length
log(`打分完成:${survivors.length} 个存活,取前 ${shortlist.length} 进红队(淘汰/未入选 ${dropped} 个)`)

// ---------- 阶段 4-6:RedTeam → Value → Synthesize(pipeline,逐候选独立流过) ----------
const theses = await pipeline(
  shortlist,
  // 阶段 4:5 视角并行对抗,多数证伪即淘汰
  async (cand) => {
    const votes = (await parallel(LENSES.map(L => () =>
      agent(
        `你是对抗红队视角【${L.key}】。默认立场:这个论文是错的,你的任务是推翻它。证据不足时倾向 refuted=true。\n` +
        `候选:${cand.name}（${cand.ticker || '未上市/无代码'}）。任务:${L.q}\n` +
        `用 WebSearch/WebFetch 找反证。${DISCIPLINE}`,
        { label: `redteam:${cand.name}:${L.key}`, phase: 'RedTeam', schema: LENS_SCHEMA }
      )
    ))).filter(Boolean)
    const refuteCount = votes.filter(v => v.refuted).length
    const survived = refuteCount < 3
    return { cand, votes, refuteCount, survived }
  },
  // 阶段 5:估值(仅对存活者)
  async (rt) => {
    if (!rt.survived) return { ...rt, valuation: null }
    const val = await agent(
      `你是"估值"阶段。候选:${rt.cand.name}（${rt.cand.ticker || ''}）。\n` +
      `用真实财报(data/adapters/financials.md)做三档情景:TAM×份额×取价→营收→倍数→目标市值,对比当前市值算非对称比。\n` +
      `记录数据截止日。叠加资本结构折扣(ATM/SBC/现金跑道)。${DISCIPLINE}`,
      { label: `value:${rt.cand.name}`, phase: 'Value', schema: VALUE_SCHEMA }
    )
    return { ...rt, valuation: val }
  },
  // 阶段 6:出稿 + 触发器(仅对存活者)
  async (rt) => {
    if (!rt.survived) {
      log(`✗ ${rt.cand.name} 被红队淘汰(${rt.refuteCount}/5 证伪)`)
      return null
    }
    const lensSummary = rt.votes.map((v, i) => `${LENSES[i].key}:${v.refuted ? '证伪' : '通过'}(${v.killer_finding || ''})`).join(' | ')
    return await agent(
      `你是"出稿"阶段。把以下材料合成一篇结构化建仓论文(对齐 schemas/thesis.schema.json)。\n` +
      `节点+评分:${JSON.stringify(rt.cand)}\n红队:${lensSummary}\n估值:${JSON.stringify(rt.valuation)}\n` +
      `必须含:卡点逻辑一句话、评分明细、红队最脆弱假设、估值三档、catalysts(何时何事验证+预期差)、` +
      `invalidation(出现什么即证伪,对齐 watch-trigger.schema.json)、信念度、免责声明。\n` +
      `markdown 字段输出可直接落盘的完整论文。${DISCIPLINE}`,
      { label: `thesis:${rt.cand.name}`, phase: 'Synthesize', schema: THESIS_SCHEMA }
    )
  }
)

const final = (theses || []).filter(Boolean)
log(`完成:产出 ${final.length} 篇论文。请将每篇 markdown 写入 knowledge-base/theses/,并在 track-record.md 登记触发器。`)
return { industry: INDUSTRY, anchors, nodes_scanned: nodes.length, shortlist: shortlist.map(s => s.name), theses: final }
