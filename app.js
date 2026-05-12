const STORAGE_KEY = "chooseHardDecisionSystem.v1";

const categories = [
  "核心法则",
  "Hard Strike Forces",
  "敌方识别",
  "三大战略",
  "Truth & Intel",
  "Reason & Strategy",
  "Decryption",
  "Engagement",
  "Playbook 索引技巧"
];

const commandWeights = {
  health: 1.2,
  freedom: 1.1,
  relationships: 1.0,
  spirituality: 0.9,
  purpose: 0.8
};

const baseTechniques = [
  t("easy-hard-paradox", "难易悖论", "Easy/Hard Paradox", "核心法则", 30, ["纪律", "懒惰", "每日选择"], "短期反复选择 Easy，长期更可能得到 Hard；短期选择 Hard，长期更可能获得 Easy。", ["当前选择", "短期诱惑", "长期代价"], "把眼前舒适和未来后果并排看清。"),
  t("four-rules", "四条交战规则", "Four Rules of Engagement", "核心法则", 52, ["模糊", "重大决策"], "把难易悖论当成概率优势，而不是一次成败的保证。", ["候选行动", "重复频率"], "判断你是在做庄家，还是在被 Easy 抽水。"),
  t("polarity", "极性规则", "Rule of Polarity", "核心法则", 53, ["纪律", "健康", "财富"], "问自己：我现在反复选择的东西，长期会不会给我它的反面？", ["短期选择", "长期反面"], "识别 Easy 的长期反噬。"),
  t("momentality", "当下性法则", "Law of Momentality", "核心法则", 79, ["专注", "成瘾", "每日选择"], "所有改变都发生在一个可被赢下的当下。", ["此刻诱因", "可赢动作"], "把宏大目标压缩成当下命令。"),
  t("eventuality", "后果性法则", "Law of Eventuality", "核心法则", 79, ["健康", "债务", "纪律"], "进入未来后果的皮肤，提前感受重复选择后的生活。", ["90 天后果", "10 年后果"], "让未来后果参与现在投票。"),
  t("pastuality", "过去性法则", "Law of Pastuality", "核心法则", 80, ["复盘", "低自信"], "检查过去经历、记忆或叙事是否正在扭曲当前选择。", ["过去事件", "当前解释"], "分离经验和自我破坏叙事。"),
  t("asymmetry-law", "不对称法则", "Law of Asymmetry", "核心法则", 80, ["机会", "财富", "新边疆"], "寻找下行可承受、上行巨大的选择。", ["上行", "下行", "恢复期"], "判断这是不是值得承受的 Hard。"),
  t("inevitability", "终局法则", "Law of Inevitability", "核心法则", 80, ["遗憾", "人生方向"], "用死亡、终局和不可逆时间过滤借口。", ["终局视角", "现在行动"], "消除 YOLO 式自我欺骗。"),

  t("absolute-responsibility", "绝对责任", "Absolute Responsibility", "Hard Strike Forces", 190, ["复盘", "关系", "事业"], "停止找替罪羊，把可控部分全部收回自己手里。", ["问题", "可控项", "下一步"], "从抱怨切到指挥权。"),
  t("episodic-courage", "片段勇气", "Episodic Courage", "Hard Strike Forces", 205, ["恐惧", "离职", "新边疆"], "识别只需一次爆发勇气就能开启新章节的动作。", ["害怕动作", "最小出击"], "把长期改变拆成一次冲锋。"),
  t("routine-discipline", "例行纪律", "Routine Discipline", "Hard Strike Forces", 230, ["健康", "专注", "技能"], "把重复的 Hard 变成固定流程，而不是每天重新谈判。", ["习惯", "触发器", "标准"], "建立可重复的 Power Flow。"),
  t("momentary-discomfort", "片刻不适", "Momentary Discomfort", "Hard Strike Forces", 245, ["不适", "纪律", "健康"], "给短暂痛苦贴上价格标签，确认它买来的长期 Easy。", ["不适", "收益"], "把痛苦变成入场费。"),

  t("culture-cartel", "文化卡特尔", "Culture Cartel", "敌方识别", 260, ["消费", "身份", "社交媒体"], "识别文化、广告和同侪如何把 Easy 包装成正常。", ["外部声音", "真实利益"], "看见你正在替谁的系统打工。"),
  t("chronic-expectosis", "慢性期待症", "Chronic Expectosis", "敌方识别", 275, ["压力", "失望"], "把幻想期待降回地面，按现实成本重新计划。", ["期待", "现实约束"], "减少被失望消耗的能量。"),
  t("cognitive-prisons", "认知监狱", "Cognitive Prisons", "敌方识别", 290, ["模糊", "成长", "身份"], "检查传统、方案、身份、才能等监狱是否限制了选择。", ["我以为不能做的事", "证据"], "找出被自己关住的出口。"),
  t("low-ground-luck", "低地运气", "Low Ground Luck", "敌方识别", 310, ["机会", "风险", "财富"], "区分靠希望赌博和用高地概率制造好运。", ["运气来源", "可控准备"], "把运气从幻想改成概率工程。"),

  t("backcasting", "反向规划", "Backcasting", "三大战略", 217, ["新边疆", "财富", "健康"], "从 10 年、5 年、1 年的身份和结果倒推本周行动。", ["未来身份", "里程碑", "本周动作"], "把愿望改造成 Planasy。"),
  t("kaizen-chess", "改善棋局", "Kaizen Chess", "三大战略", 223, ["每日选择", "纪律", "技能"], "每天让 Best You 净赢 Worst You，Power 多于 Treason。", ["今日 Power", "今日 Treason"], "用日胜负堆出长期胜势。"),
  t("life-as", "把人生当公司经营", "Life As", "三大战略", 215, ["财富", "关系", "健康", "事业"], "把自己当 You, Inc. 的 CEO，逐部门审视经营质量。", ["部门", "指标", "改进"], "用经营视角重排生活责任。"),

  t("due-diligence", "尽职调查", "Due Diligence", "Truth & Intel", 239, ["机会", "离职", "投资"], "在行动前收集事实，不带盲点进战场。", ["待验证事实", "资料来源"], "把猜测变成证据清单。"),
  t("details", "细节即死亡", "Death is in the Details", "Truth & Intel", 243, ["模糊", "商业机会"], "找出看似小但会毁掉决策的关键细节。", ["隐藏细节", "最坏影响"], "提前暴露致命小字。"),
  t("rumsfeld", "拉姆斯菲尔德矩阵", "Rumsfeld Matrix", "Truth & Intel", 247, ["模糊", "机会", "风险"], "把信息分成已知已知、已知未知、未知已知、未知未知。", ["事实", "问题", "外部访谈"], "生成侦察任务。"),
  t("canary", "金丝雀问题", "Canary Questions", "Truth & Intel", 250, ["招聘", "商业机会", "关系"], "用间接问题探测对方不愿直接暴露的真相。", ["不能直问的真相", "代理问题"], "用轻问题暴露重风险。"),
  t("genchi", "现地现物", "Genchi Genbutsu", "Truth & Intel", 252, ["机会", "搬家", "商业"], "亲自去现场、看实物、接触一线，不只听包装。", ["地点", "观察任务"], "让现实替销售话术作证。"),
  t("first-principles", "第一性原理", "First Principles", "Truth & Intel", 254, ["复杂问题", "事业", "项目"], "烧掉默认假设，只保留不可再拆的事实。", ["假设", "事实", "重建方案"], "从事实重建策略。"),
  t("divorce-defense", "1/2/3 离婚防御", "1/2/3 Divorce Defense", "Truth & Intel", 257, ["婚姻", "关系"], "在关系重大选择中把情绪、事实和后果分层检查。", ["关系事实", "风险", "后果"], "降低冲动性关系决策。"),
  t("truth-translations", "真相翻译", "Truth Translations", "Truth & Intel", 260, ["销售", "自欺", "文化"], "把漂亮话翻译成真实含义和真实激励。", ["原话", "真实含义"], "拆掉语言包装。"),
  t("hansei", "反省", "Hansei", "Truth & Intel", 267, ["复盘", "债务", "项目"], "诚实承认自己的过去角色，不用羞耻逃避学习。", ["失败", "我的责任", "修正"], "把错误变成资产。"),
  t("edgelording", "挑刺红队", "Pedantic Edgelording", "Truth & Intel", 269, ["商业机会", "信念", "投资"], "故意用严格反对者视角攻击自己的论点。", ["主张", "反证", "修正"], "减少自信过度。"),

  t("funk-buster", "低谷破除器", "Funk Buster", "Reason & Strategy", 271, ["抑郁", "压力", "视角"], "用感恩和可控行动打断情绪低谷。", ["当前低谷", "可感谢项", "动作"], "恢复行动能量。"),
  t("scire", "SCIRE 解题框架", "SCIRE Framework", "Reason & Strategy", 274, ["复杂问题", "债务", "项目"], "按 Situation、Causes、Impediments、Rules/Response、Execute 梳理战场。", ["局势", "原因", "障碍", "规则", "执行"], "形成可执行战术。"),
  t("razors", "思维剃刀", "Thinking Razors", "Reason & Strategy", 277, ["复杂度", "犹豫", "压力"], "用简洁判断规则快速砍掉噪音。", ["备选解释", "剃刀规则"], "更快得到方向性判断。"),
  t("demarco-razor", "DeMarco 剃刀", "DeMarco's Razor", "Reason & Strategy", 277, ["犹豫", "复杂度"], "偏向能增加长期 Power 的解释或行动。", ["候选行动"], "用长期权力过滤选择。"),
  t("business-box-razor", "盒装生意剃刀", "Business in a Box Razor", "Reason & Strategy", 277, ["商业机会"], "警惕被包装成现成财富的机会。", ["商业承诺", "真实机制"], "识别机会包装。"),
  t("tombstone-razor", "墓碑剃刀", "Tombstone Razor", "Reason & Strategy", 278, ["遗憾", "犹豫", "压力"], "问临终时这件事是否值得占据你的人生。", ["当前纠结", "终局评价"], "用终局缩小问题。"),
  t("metaphorical-lensing", "隐喻换镜", "Metaphorical Lensing", "Reason & Strategy", 280, ["视角", "模糊", "抑郁"], "换一种比喻理解问题，让新行动浮现。", ["旧比喻", "新比喻"], "改变问题的心理形状。"),
  t("buridan", "布里丹踢脚", "Buridan Butt-Kick", "Reason & Strategy", 282, ["犹豫", "拖延"], "当两个选项都可行时，用行动踢开僵局。", ["两个选项", "默认下一步"], "让停滞付出代价。"),
  t("stoic", "斯多葛交托", "Stoic Surrender", "Reason & Strategy", 285, ["压力", "恐惧", "模糊"], "区分可控与不可控，把注意力放回行动。", ["可控项", "不可控项"], "降低情绪噪音。"),
  t("silva", "睡眠解码", "Silva Codebreaker", "Reason & Strategy", 288, ["模糊", "创造", "问题"], "带着明确问题睡一晚，第二天记录新线索。", ["问题", "醒后线索"], "利用潜意识整理。"),
  t("futurecasting", "未来投射", "Futurecasting", "Reason & Strategy", 290, ["健康", "财富", "关系"], "把当前选择复制到未来，观察它会长成什么。", ["当前选择", "未来画面"], "让未来图像反推现在。"),

  t("pizza-test", "600 美元披萨测试", "$600 Pizza Test", "Decryption", 293, ["债务", "消费", "财富"], "把小消费的未来机会成本放大到真实代价。", ["消费", "复利机会"], "揭露隐形昂贵。"),
  t("expected-value", "期望值", "Expected Value", "Decryption", 295, ["机会", "投资", "新边疆"], "列出结果、概率和价值，计算长期平均回报。", ["结果", "概率", "价值"], "判断一个选择是否数学上值得下注。"),
  t("asymmetry-test", "不对称检测", "Is This Asymmetrical?", "Decryption", 300, ["机会", "风险", "离职"], "比较可承受下行与巨大上行。", ["上行", "下行", "恢复期"], "找出值得选择的 Hard。"),
  t("wadm", "加权平均决策矩阵", "Weighted Average Decision Matrix", "Decryption", 302, ["搬家", "离职", "婚姻", "商业"], "给因素加权，再给每个选项评分，算出更符合价值的选择。", ["选项", "因素", "权重", "评分"], "把感觉和价值数学化。"),
  t("bayesian", "贝叶斯思维", "Bayesian Thinking", "Decryption", 306, ["模糊", "信念", "机会"], "先看基础概率，再用新证据更新信心。", ["基础概率", "新证据"], "避免被个例故事误导。"),

  t("three-a", "3A 成长螺旋", "3A Growth Spiral", "Engagement", 309, ["解决问题", "技能", "财富"], "Act、Assess、Adjust，用小实验推进。", ["实验", "结果", "调整"], "把大问题实验化。"),
  t("monkey-first", "先打猴子", "Monkey First Strategy", "Engagement", 312, ["项目", "专注", "复杂问题"], "先解决最难、最不确定、最可能毁掉项目的部分。", ["关键难点", "验证动作"], "避免先做容易但无关的事。"),
  t("atomic-domino", "原子多米诺", "Atomic Domino Strategy", "Engagement", 314, ["时间", "专注", "问题"], "找到最小但会带动连锁改变的动作。", ["瓶颈", "第一块多米诺"], "用小动作撬动大变化。"),
  t("momentality-detox", "当下性排毒", "Momentality Detox", "Engagement", 317, ["专注", "健康", "关系"], "移除系统里的 Muda、Mura、Muri，减少诱发 Easy 的环境毒素。", ["浪费", "波动", "过载"], "让好选择更容易发生。"),

  ...playbookOnly()
];

const playbookIndex = [
  idx("Addictions 成瘾", ["big-ugly-funeral", "slow-the-moment", "eventuality", "talk-sense", "force-multiplier", "willpower-bootcamp", "gun-10m", "theaters-war", "wwjd", "regret-rehearsal", "identity-anchors", "standing-orders", "hack-kitchen", "ten-turns", "do-or-die", "identity-mantra"]),
  idx("Ambiguity 模糊", ["warp", "due-diligence", "details", "rumsfeld", "canary", "genchi", "first-principles", "truth-translations", "razors", "stoic", "silva", "asymmetry-test", "metaphorical-lensing", "wadm", "bayesian"]),
  idx("Business Opps 商业机会", ["eventuality", "juggling-zero", "force-multiplier", "warp", "stop-drop-roll", "regret-rehearsal", "then-what", "fick", "grounding", "due-diligence", "details", "canary", "genchi", "edgelording", "business-box-razor", "expected-value", "asymmetry-test", "wadm"]),
  idx("Complexity 复杂度", ["force-multiplier", "north-star", "razors", "scire", "demarco-razor", "wadm", "bayesian"]),
  idx("Courage 勇气", ["warp", "phone-booth", "wwjd", "regret-rehearsal", "then-what", "small-skirmishes", "pivot-point", "fick", "unlimited-resources", "do-or-die", "identity-mantra", "buridan", "stoic", "asymmetry-test"]),
  idx("Debt 债务", ["eventuality", "yodo", "talk-shadow", "war-game", "identity-anchors", "standing-orders", "smg", "maestro", "embrace-suck", "kaizen-chess", "hansei", "scire", "pizza-test", "gun-10m", "grounding", "attrition", "zero-based", "truth-translations"]),
  idx("Discipline 纪律", ["eventuality", "willpower-bootcamp", "theaters-war", "talk-shadow", "war-game", "identity-anchors", "standing-orders", "memory-alley", "smg", "hack-kitchen", "ten-turns", "trigger-strategy", "demosthenes", "embrace-suck", "do-or-die", "identity-mantra", "kaizen-chess"]),
  idx("Discomfort 不适", ["willpower-bootcamp", "gratitude-goggles", "ten-turns", "maestro", "pain-intel", "embrace-suck", "do-or-die", "life-as", "backcasting", "kaizen-chess", "buridan"]),
  idx("Fear 恐惧", ["north-star", "warp", "phone-booth", "wwjd", "regret-rehearsal", "then-what", "small-skirmishes", "pivot-point", "fick", "identity-mantra", "life-as", "backcasting", "kaizen-chess"]),
  idx("Financial Opps 财务机会", ["juggling-zero", "force-multiplier", "warp", "stop-drop-roll", "regret-rehearsal", "then-what", "due-diligence", "details", "canary", "genchi", "edgelording", "razors", "expected-value", "asymmetry-test", "wadm"]),
  idx("Focus 专注", ["willpower-bootcamp", "north-star", "gun-10m", "theaters-war", "hack-kitchen", "life-as", "backcasting", "kaizen-chess", "monkey-first", "atomic-domino", "momentality-detox"]),
  idx("Health 健康", ["eventuality", "willpower-bootcamp", "north-star", "talk-shadow", "war-game", "identity-anchors", "standing-orders", "memory-alley", "smg", "hack-kitchen", "ten-turns", "trigger-strategy", "embrace-suck", "do-or-die", "identity-mantra", "life-as", "backcasting", "kaizen-chess", "futurecasting", "momentality-detox"]),
  idx("Indecision 犹豫", ["willpower-bootcamp", "north-star", "phone-booth", "wwjd", "small-skirmishes", "regret-rehearsal", "buridan", "demarco-razor", "tombstone-razor"]),
  idx("Job Quitting 离职", ["eventuality", "juggling-zero", "force-multiplier", "warp", "stop-drop-roll", "phone-booth", "wwjd", "regret-rehearsal", "then-what", "fick", "luck-decks", "life-as", "backcasting", "kaizen-chess", "hansei", "edgelording", "expected-value", "asymmetry-test", "wadm"]),
  idx("Laziness 懒惰", ["eventuality", "willpower-bootcamp", "north-star", "talk-shadow", "war-game", "identity-anchors", "standing-orders", "memory-alley", "smg", "hack-kitchen", "ten-turns", "trigger-strategy", "embrace-suck", "do-or-die", "identity-mantra", "life-as", "backcasting", "kaizen-chess", "futurecasting", "momentality-detox"]),
  idx("Luck 运气", ["juggling-zero", "theaters-war", "luck-decks", "directional-probability", "poison-candy", "due-diligence", "rumsfeld", "canary", "hansei"]),
  idx("Marriage 婚姻", ["eventuality", "warp", "stop-drop-roll", "wwjd", "phone-booth", "then-what", "zero-based", "divorce-defense"]),
  idx("New Frontiers 新边疆", ["eventuality", "juggling-zero", "force-multiplier", "warp", "stop-drop-roll", "regret-rehearsal", "fick", "then-what", "grounding", "due-diligence", "details", "canary", "genchi", "edgelording", "razors", "expected-value", "asymmetry-test", "stoic", "wadm"]),
  idx("Problems 解决问题", ["first-principles", "scire", "silva", "wadm", "three-a", "monkey-first", "atomic-domino"]),
  idx("Wealth 财富", ["eventuality", "force-multiplier", "regret-rehearsal", "phone-booth", "wwjd", "smg", "maestro", "grounding", "life-as", "backcasting", "kaizen-chess", "futurecasting", "three-a"])
];

const glossaryCoreTerms = [
  g("选择难，活得易", "Choose Hard, Live Easy", "核心哲学", "短期主动承担 Hard，长期换取更 Easy 的生活。"),
  g("难易悖论", "Easy/Hard Paradox", "核心哲学", "短期 Easy 往往制造长期 Hard，短期 Hard 往往制造长期 Easy。"),
  g("影子战争", "Shadow War", "核心哲学", "每个当下与 Easy 诱惑之间的心理战。"),
  g("交战规则", "Rules of Engagement", "核心法则", "用来理解和利用 Easy/Hard 概率优势的规则。"),
  g("极性规则", "Rule of Polarity", "核心法则", "反复选择的短期体验，长期可能得到其反面。"),
  g("当下性法则", "Law of Momentality", "五大法则", "所有决定都发生在当下这一瞬间。"),
  g("后果性法则", "Law of Eventuality", "五大法则", "当下选择的后果会在未来被享受或承受。"),
  g("过去性法则", "Law of Pastuality", "五大法则", "过去经验和记忆会修饰当前决策力量。"),
  g("不对称法则", "Law of Asymmetry", "五大法则", "决策的巨大力量常藏在不对称的未来结果里。"),
  g("终局法则", "Law of Inevitability", "五大法则", "死亡和时间终点是所有选择的最终过滤器。"),
  g("决策雷达", "Decision Radar", "五大法则", "用五大法则扫描眼前选择的长期力量。"),
  g("战况报告", "SITREP / Situation Report", "诊断", "对当前人生和决策状态的诊断快照。"),
  g("指挥轴", "Axis of Command", "诊断", "用客观生活基础评分判断当前指挥等级。"),
  g("觉察轴", "Axis of Awareness", "诊断", "用 Morale Gap 判断心态重力偏乐观还是悲观。"),
  g("动量轴", "Axis of Momentum", "诊断", "用日常选择判断你在扩张还是失地。"),
  g("士气分", "Morale Score", "诊断", "你主观感觉自己生活如何。"),
  g("指挥分", "Command Score", "诊断", "健康、自由、关系、精神、使命按权重后的客观基础。"),
  g("士气差", "Morale Gap", "诊断", "Morale Score 减 Command Score。"),
  g("胜败指数", "Victory/Defeat Index", "每日战局", "每日 Power 和 Treason 选择的净分。"),
  g("力量选择", "Power Choice", "每日战局", "重复后让未来变好的选择。"),
  g("力量流", "Power Flow", "每日战局", "已成为默认正向流程的选择。"),
  g("叛变选择", "Treasonous Choice", "每日战局", "重复后背叛未来自己的选择。"),
  g("叛变流", "Treasonous Flow", "每日战局", "已成为默认负向流程的选择。"),
  g("中性流", "Neutral Flow", "每日战局", "对未来没有明显影响的选择。"),
  g("90 天战棋", "90-Day War Game", "每日战局", "把一个选择重复 90 天后观察人生方向。"),
  g("改善棋局", "Kaizen Chess", "战略", "每天让 Best You 净赢 Worst You。"),
  g("反向规划", "Backcasting", "战略", "从未来身份和结果倒推当前行动。"),
  g("人生即公司", "Life As / You, Inc.", "战略", "把自己当公司 CEO 管理各部门。"),
  g("绝对责任", "Absolute Responsibility", "四大打击力量", "拿回可控责任，停止把人生外包给借口。"),
  g("片段勇气", "Episodic Courage", "四大打击力量", "一次关键勇气开启新章节。"),
  g("例行纪律", "Routine Discipline", "四大打击力量", "持续重复 Hard，建立正向流程。"),
  g("片刻不适", "Momentary Discomfort", "四大打击力量", "用短暂不适购买长期 Easy。"),
  g("文化卡特尔", "Culture Cartel", "敌方识别", "把 Easy 包装成正常生活的外部系统。"),
  g("慢性期待症", "Chronic Expectosis", "敌方识别", "不接地气的期待持续制造挫败。"),
  g("认知监狱", "Cognitive Prisons", "敌方识别", "传统、身份、熟悉方案等限制选择的牢笼。"),
  g("低地运气", "Low Ground Luck", "敌方识别", "靠赌博和侥幸期待结果，而不是制造概率优势。"),
  g("尽职调查", "Due Diligence", "Truth & Intel", "行动前收集事实，不盲打。"),
  g("细节即死亡", "Death is in the Details", "Truth & Intel", "小细节可能决定重大决策的生死。"),
  g("拉姆斯菲尔德矩阵", "Rumsfeld Matrix", "Truth & Intel", "已知已知、已知未知、未知已知、未知未知。"),
  g("金丝雀问题", "Canary Questions", "Truth & Intel", "用间接问题探测隐藏真相。"),
  g("现地现物", "Genchi Genbutsu", "Truth & Intel", "亲自到现场看现实。"),
  g("第一性原理", "First Principles", "Truth & Intel", "拆到不可再拆的事实后重建判断。"),
  g("真相翻译", "Truth Translations", "Truth & Intel", "把漂亮话翻译成真实含义。"),
  g("反省", "Hansei", "Truth & Intel", "诚实拥有过去错误并提取教训。"),
  g("挑刺红队", "Pedantic Edgelording", "Truth & Intel", "严格攻击自己的观点以暴露漏洞。"),
  g("SCIRE 解题框架", "SCIRE Framework", "Reason & Strategy", "Situation、Causes、Impediments、Rules/Response、Execute。"),
  g("思维剃刀", "Thinking Razors", "Reason & Strategy", "用简洁规则快速砍掉噪音。"),
  g("隐喻换镜", "Metaphorical Lensing", "Reason & Strategy", "换一个隐喻看问题以产生新行动。"),
  g("布里丹踢脚", "Buridan Butt-Kick", "Reason & Strategy", "用行动打破两个可行选项之间的僵局。"),
  g("斯多葛交托", "Stoic Surrender", "Reason & Strategy", "分离可控与不可控，行动后交托结果。"),
  g("睡眠解码", "Silva Codebreaker", "Reason & Strategy", "带着问题入睡，让潜意识整理线索。"),
  g("未来投射", "Futurecasting", "Reason & Strategy", "把当前选择复制到未来观察结果。"),
  g("600 美元披萨测试", "$600 Pizza Test", "Decryption", "用机会成本揭露小消费的长期代价。"),
  g("期望值", "Expected Value", "Decryption", "结果乘概率后相加，判断长期平均回报。"),
  g("加权平均决策矩阵", "Weighted Average Decision Matrix / WADM", "Decryption", "给因素加权评分，把复杂偏好数学化。"),
  g("贝叶斯思维", "Bayesian Thinking", "Decryption", "从基础概率出发，用新证据更新信心。"),
  g("3A 成长螺旋", "3A Growth Spiral", "Engagement", "Act、Assess、Adjust，用实验推进。"),
  g("先打猴子", "Monkey First Strategy", "Engagement", "先处理最难、最不确定、最可能毁掉项目的部分。"),
  g("原子多米诺", "Atomic Domino Strategy", "Engagement", "找到最小但能引发连锁改变的动作。"),
  g("当下性排毒", "Momentality Detox", "Engagement", "清除浪费、波动、过载，让好选择更容易。")
];

const glossaryTerms = [
  ...glossaryCoreTerms,
  ...baseTechniques.map((tool) => g(tool.name, tool.englishName, tool.category, tool.prompt))
];

const diagnosticQuestions = [
  q("POLARITY", "这是否比替代方案更像 Hard Choice？", 25),
  q("WARP", "最坏情况是否能在一年内恢复？", 25),
  q("ZERO/DARE", "这个选择是否避免把零点风险放上桌？", 25),
  q("ASYMMETRY", "潜在上行是否明显大于下行？", 15),
  q("EPISODIC COURAGE", "它是否需要一次关键勇气来启动？", 15),
  q("ROUTINE DISCIPLINE", "它是否会要求稳定纪律？", 15),
  q("TEMPORARY DISCOMFORT", "它是否需要承受短暂不适？", 15),
  q("REGRET REHEARSAL", "它是否能减少未来后悔？", 15),
  q("COMFORT ZONE", "它是否拉伸舒适区？", 15),
  q("EXPECTED VALUE", "期望值是否优于替代方案？", 15),
  q("REALITY SIGNALS", "你是否有足够现实信号支持它？", 5),
  q("ZERO-BASE", "以今天掌握的信息，你仍会重新选择它吗？", 5),
  q("TRANSIENCE", "初始痛苦是否比替代方案更短暂？", 5),
  q("PERSISTENCE", "未来轻松或喜悦是否更持久？", 5),
  q("GRAVITY", "它是否摆脱传统或文化压力？", 5),
  q("PASTUALITY", "它是否不是由过去伤害叙事驱动？", 5),
  q("EVENTUALITY", "它是否服务于十年后的你？", 5),
  q("INEVITABILITY", "它是否能通过终局视角检验？", 5),
  q("PHONE BOOTH PERSONA", "你的最佳自我会这样做吗？", 5),
  q("RESPONSIBILITY", "它是否让你拿回责任而非外包责任？", 5),
  q("CULTURE CARTEL", "它是否避开文化、广告或同侪的诱导？", 5),
  q("GROUNDING", "你是否已按真实难度重新校准期待？", 5),
  q("SOLUTION PRISON", "它是否跳出熟悉但低效的方案？", 5),
  q("SACRED COW", "它是否没有保护某头神圣之牛？", 5),
  q("IDENTITY PRISON", "它是否挑战了限制你的旧身份？", 5),
  q("TALENT PRISON", "它是否迫使你学习新技能？", 5),
  q("BACKCASTING", "它是否吻合 5-10 年后的目标身份？", 5),
  q("MAIN CHARACTER", "它是否像主角会做的选择？", 5),
  q("KAIZEN CHESS", "它是否促进每日净改善？", 5),
  q("DUE DILIGENCE", "你是否已经暴露细节和未知？", 5),
  q("RUMSFELD", "你是否梳理了已知与未知矩阵？", 5),
  q("CANARY", "你是否设计了能探测隐藏真相的问题？", 5),
  q("FIRST PRINCIPLES", "它是否通过第一性原理审计？", 5),
  q("TRUTH TRANSLATION", "你是否翻译了漂亮话背后的真实含义？", 5),
  q("HANSEI", "它是否诚实吸收你的过去教训？", 5),
  q("EDGELOAD", "它是否经受过红队挑刺？", 5),
  q("RAZORS", "它是否通过简洁剃刀判断？", 5),
  q("STOIC SURRENDER", "它是否专注可控并接受不可控？", 5),
  q("SILVA CODE", "你是否至少带着问题睡过一晚？", 5),
  q("BURIDAN", "它是否打破了现状僵局？", 5),
  q("3A", "它是否能以行动、评估、调整推进？", 5),
  q("MONKEY FIRST", "你是否先处理最难的关键风险？", 5),
  q("ATOMIC DOMINO", "它是否找到了最小高杠杆动作？", 5),
  q("DETOX", "它是否减少浪费、波动或过载？", 5)
];

const defaultState = {
  sitrepProfile: { morale: 0, health: 0, freedom: 0, relationships: 0, spirituality: 0, purpose: 0 },
  dailyReports: [],
  majorDecisions: [],
  favorites: [],
  activeDecisionId: null
};

let state = loadState();

document.addEventListener("DOMContentLoaded", () => {
  bindNav();
  bindForms();
  populateFilters();
  renderAll();
});

function t(id, name, englishName, category, pageRef, useCases, prompt, inputs, outputs, relatedTools = []) {
  return { id, name, englishName, category, pageRef, useCases, prompt, inputs, outputs, relatedTools };
}

function g(chinese, english, category, note) {
  return { chinese, english, category, note };
}

function q(code, text, weight) {
  return { code, text, weight };
}

function idx(name, tools) {
  return { name, tools };
}

function playbookOnly() {
  const p = (id, name, englishName, pageRef, useCases, prompt, inputs = ["触发情境", "下一步"], outputs = "得到一个可立即执行的 Hard 动作。") =>
    t(id, name, englishName, "Playbook 索引技巧", pageRef, useCases, prompt, inputs, outputs);
  return [
    p("big-ugly-funeral", "盛大丑陋葬礼", "Big Ugly Funeral", 10, ["成瘾", "视角"], "把 Easy 的终局后果想象到足够具体，降低它的诱惑。"),
    p("slow-the-moment", "放慢当下", "Slow the Moment", 50, ["成瘾", "风险"], "在冲动和行动之间插入停顿，让指挥权回到清醒状态。"),
    p("talk-sense", "跟未来自己讲道理", "Talk Some Sense to Him", 68, ["成瘾", "风险"], "把未来受害的自己请到现在，替他发言。"),
    p("force-multiplier", "力量倍增器", "Force Multiplier", 79, ["机会", "复杂度", "财富"], "寻找一次选择能放大多个领域结果的位置。"),
    p("willpower-bootcamp", "意志力训练营", "Willpower Bootcamp", 99, ["纪律", "健康", "专注"], "用可控小困难训练不舒服也行动的能力。"),
    p("north-star", "北极星攻势", "North Star Offensive", 102, ["恐惧", "专注", "懒惰"], "用最重要的长期方向压过当下噪音。"),
    p("gun-10m", "枪与一千万问题", "The Gun + $10M Question", 104, ["专注", "成瘾", "时间"], "用极端激励测试自己是否真的不能行动。"),
    p("theaters-war", "三大战区", "Theaters of War", 107, ["专注", "成瘾", "纪律"], "把力量、情报和执行分配到正确战场。"),
    p("warp", "最坏情况 WARP 分析", "Worst Case WARP Analysis", 121, ["模糊", "恐惧", "机会"], "估计最坏情况、可恢复性和恢复时长。"),
    p("stop-drop-roll", "停、卧倒、翻滚", "Stop, Drop, and Roll", 122, ["风险", "离职", "婚姻"], "在情绪燃烧时先停止扩大战火，再处理现实。"),
    p("phone-booth", "电话亭人格", "Phone Booth Persona", 129, ["勇气", "离职", "婚姻"], "切换到最佳自我的角色，让他替你下令。"),
    p("wwjd", "榜样会怎么做", "WWJD", 129, ["勇气", "财富", "婚姻"], "用你尊敬的高标准人物校准选择。"),
    p("regret-rehearsal", "遗憾预演", "Regret Rehearsal", 130, ["勇气", "财富", "成瘾"], "提前排练没做 Hard Choice 后的遗憾。"),
    p("then-what", "然后呢", "Then What?", 131, ["风险", "商业", "婚姻"], "连续追问后果链，直到看到真实代价。"),
    p("small-skirmishes", "小规模交锋", "Small Skirmishes", 132, ["勇气", "技能"], "先打一场足够小但真实的战斗。"),
    p("pivot-point", "转向与瞄准", "Pivot and Point", 132, ["勇气", "恐惧"], "遇阻后转向，但继续瞄准核心目标。"),
    p("talk-shadow", "和阴影谈判", "Talk to the Shadow", 136, ["纪律", "债务", "懒惰"], "直接识别内在借口，并给它明确命令。"),
    p("war-game", "90 天战棋", "90 Day War Game", 137, ["每日选择", "债务", "健康"], "问重复 90 天后生活变好还是变坏。"),
    p("identity-anchors", "身份锚", "Identity Anchors", 138, ["纪律", "成瘾", "健康"], "把行动绑定到你要成为的人，而不是当前感受。"),
    p("standing-orders", "常备命令", "Standing Orders", 139, ["纪律", "成瘾"], "预先写下遇到触发器时必须执行的命令。"),
    p("memory-alley", "记忆小巷", "Memory Alley", 140, ["懒惰", "健康", "纪律"], "回顾过去选择带来的痛苦或胜利，更新当下动机。"),
    p("smg", "最小净收益", "Smallest Min Gain", 141, ["懒惰", "财富", "技能"], "找到小到无法拒绝、但净方向为正的动作。"),
    p("hack-kitchen", "改造厨房", "Hack the Kitchen", 142, ["健康", "专注", "成瘾"], "改变环境默认选项，让 Easy 更难发生。"),
    p("ten-turns", "十次转向", "Ten Turns", 143, ["纪律", "不适"], "连续做十次小转向，训练从冲动切回指挥。"),
    p("fick", "FICK", "FICK", 143, ["勇气", "机会", "离职"], "用快速、清晰、可执行的下一步打破犹豫。"),
    p("trigger-strategy", "触发器策略", "Trigger Strategy", 144, ["纪律", "健康"], "为高风险触发器预设替代动作。"),
    p("gratitude-goggles", "感恩护目镜", "Gratitude Goggles", 149, ["压力", "视角", "不适"], "主动寻找已有优势，减少匮乏感驱动的 Easy。"),
    p("maestro", "大师可视化", "Maestro Visualization", 150, ["债务", "财富", "不适"], "想象自己像大师一样指挥行动，提升执行质量。"),
    p("pain-intel", "痛苦即情报", "Pain is Intel", 150, ["不适", "健康"], "把痛苦当作信息，而不是停止命令。"),
    p("embrace-suck", "拥抱糟糕感", "Embrace the Suck", 151, ["纪律", "不适", "健康"], "承认过程难受，但仍把它视作通往 Easy 的路费。"),
    p("grounding", "落地类比", "Grounding Analogy", 166, ["期待", "机会"], "用现实类比校准幻想式期待。"),
    p("attrition", "消耗战原则", "Attrition Doctrine", 166, ["债务", "期待"], "接受进展靠持续消耗对手，而非一次胜利。"),
    p("unlimited-resources", "无限资源问题", "Unlimited Resources", 170, ["勇气", "债务"], "假设资源充足后观察真正阻碍是什么。"),
    p("do-or-die", "非做不可", "Do or Die", 170, ["纪律", "勇气"], "把关键行动从愿望升级为生存级命令。"),
    p("zero-based", "零基思考", "Zero-Based Thinking", 171, ["婚姻", "项目", "债务"], "问如果今天重新开始，还会不会选择它。"),
    p("identity-mantra", "身份宣言", "I am who I need to be", 172, ["纪律", "勇气", "懒惰"], "用目标身份的现在时语言稳定行动。"),
    p("demosthenes", "德摩斯梯尼训练", "Demosthenes", 175, ["技能", "纪律"], "设计刻意困难训练，逼出能力成长。"),
    p("yodo", "只死一次", "YODO", 74, ["债务", "风险"], "用终局只有一次过滤短期放纵。"),
    p("juggling-zero", "别抛零点炸弹", "Juggling a Zero / DARE", 78, ["机会", "运气", "离职"], "避免把可能归零的灾难风险拿来杂耍。"),
    p("luck-decks", "好运牌组/死亡牌组", "Luck's Fortune / Death Decks", 177, ["运气", "机会"], "判断当前行动是在增加好牌还是抽死亡牌。"),
    p("directional-probability", "方向性概率", "Directional Probability", 183, ["运气"], "不求确定，只求让概率方向变好。"),
    p("poison-candy", "毒糖策略", "Poison Candy Gambit", 185, ["运气", "风险"], "识别看起来甜、实则带毒的机会。")
  ];
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindNav() {
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".panel").forEach((panel) => panel.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
}

function bindForms() {
  document.getElementById("sitrepForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    Object.keys(defaultState.sitrepProfile).forEach((key) => {
      state.sitrepProfile[key] = clampNumber(data[key], 0, 10);
    });
    saveState();
    renderAll();
  });

  document.getElementById("dailyForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.dailyReports.unshift({
      id: crypto.randomUUID(),
      date: data.date || today(),
      choice: data.choice.trim(),
      field: data.field.trim() || "未分类",
      score: Number(data.score),
      consequence: data.consequence.trim()
    });
    event.currentTarget.reset();
    event.currentTarget.date.value = today();
    saveState();
    renderAll();
  });

  document.getElementById("decisionForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const decision = newDecision(data.title.trim(), data.action.trim());
    state.majorDecisions.unshift(decision);
    state.activeDecisionId = decision.id;
    event.currentTarget.reset();
    saveState();
    renderAll();
  });

  document.getElementById("toolSearch").addEventListener("input", renderTools);
  document.getElementById("categoryFilter").addEventListener("change", renderTools);
  document.getElementById("useCaseFilter").addEventListener("change", renderTools);
  document.getElementById("favoritesOnly").addEventListener("change", renderTools);

  document.getElementById("exportBtn").addEventListener("click", exportData);
  document.getElementById("importFile").addEventListener("change", importData);
  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("确定清空所有记录？技巧库不会消失，但你的本地记录会被删除。")) return;
    state = structuredClone(defaultState);
    saveState();
    renderAll();
  });

  document.querySelector("[name='date']").value = today();
}

function populateFilters() {
  const categoryFilter = document.getElementById("categoryFilter");
  categoryFilter.innerHTML = `<option value="">全部类别</option>${categories.map((item) => `<option>${item}</option>`).join("")}`;
  const allUseCases = [...new Set(baseTechniques.flatMap((tool) => tool.useCases).concat(playbookIndex.map((item) => item.name)))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  document.getElementById("useCaseFilter").innerHTML = `<option value="">全部场景</option>${allUseCases.map((item) => `<option>${escapeHtml(item)}</option>`).join("")}`;
  const glossaryCategories = [...new Set(glossaryTerms.map((item) => item.category))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  document.getElementById("glossaryCategoryFilter").innerHTML = `<option value="">全部类别</option>${glossaryCategories.map((item) => `<option>${escapeHtml(item)}</option>`).join("")}`;
  document.getElementById("glossarySearch").addEventListener("input", renderGlossary);
  document.getElementById("glossaryCategoryFilter").addEventListener("change", renderGlossary);
}

function renderAll() {
  renderSitrep();
  renderDaily();
  renderDecisions();
  renderTools();
  renderGlossary();
  renderDashboard();
}

function renderDashboard() {
  const sitrep = calculateSitrep();
  document.getElementById("dashCommand").textContent = sitrep.command.toFixed(2);
  document.getElementById("dashRank").textContent = sitrep.rank;
  document.getElementById("dashGap").textContent = signed(sitrep.gap);
  document.getElementById("dashGravity").textContent = sitrep.gap >= 0 ? "乐观重力" : "悲观重力";
  const todayScore = state.dailyReports.filter((r) => r.date === today()).reduce((sum, r) => sum + r.score, 0);
  document.getElementById("dashVd").textContent = todayScore;
  document.getElementById("dashVdLabel").textContent = todayScore > 0 ? "今日 Victory" : todayScore < 0 ? "今日 Defeat" : "今日中性";
  document.getElementById("dashToolCount").textContent = baseTechniques.length;

  const active = getActiveDecision();
  document.getElementById("activeDecisionBox").innerHTML = active
    ? `<strong>${escapeHtml(active.title)}</strong><p>${escapeHtml(active.action)}</p><span class="badge">${active.tools.length} 个技巧已加入</span>`
    : `<div class="empty">还没有当前重大决策。去“重大决策”中新建一个项目。</div>`;

  const todayRows = state.dailyReports.filter((r) => r.date === today()).slice(0, 5);
  document.getElementById("todayList").innerHTML = todayRows.length ? todayRows.map(renderDailyRecord).join("") : `<div class="empty">今日还没有战报。</div>`;
}

function renderSitrep() {
  const form = document.getElementById("sitrepForm");
  Object.entries(state.sitrepProfile).forEach(([key, value]) => {
    form.elements[key].value = value || "";
  });
  const s = calculateSitrep();
  document.getElementById("sitrepResult").innerHTML = `
    <div class="grid dashboard-grid">
      <div><span class="badge">Command Score</span><h2>${s.command.toFixed(2)}</h2></div>
      <div><span class="badge">${s.rank}</span><h2>${s.rankNote}</h2></div>
      <div><span class="badge">Morale Gap</span><h2>${signed(s.gap)}</h2></div>
      <div><span class="badge ${s.gap >= 0 ? "good" : "bad"}">${s.gap >= 0 ? "Optimistic" : "Pessimistic"}</span><h2>${s.gap >= 0 ? "轻重力" : "铁重力"}</h2></div>
    </div>
    <p>计算方式：五项客观基础按书中权重相乘后求平均；Morale Gap = Morale - Command Score。</p>
  `;
}

function calculateSitrep() {
  const p = state.sitrepProfile;
  const weighted = Object.keys(commandWeights).reduce((sum, key) => sum + (Number(p[key]) || 0) * commandWeights[key], 0);
  const command = weighted / 5;
  const morale = Number(p.morale) || 0;
  return { command, morale, gap: morale - command, ...rankFor(command) };
}

function rankFor(score) {
  if (score >= 9.5) return { rank: "Commander", rankNote: "指挥官" };
  if (score >= 9) return { rank: "General", rankNote: "将军" };
  if (score >= 8.5) return { rank: "Colonel", rankNote: "上校" };
  if (score >= 8) return { rank: "Lieutenant", rankNote: "中尉" };
  if (score >= 7) return { rank: "Sergeant", rankNote: "军士" };
  if (score >= 6) return { rank: "Soldier", rankNote: "士兵" };
  if (score >= 5) return { rank: "Conscript", rankNote: "征召兵" };
  if (score >= 3) return { rank: "Pawn", rankNote: "棋子" };
  if (score >= 2) return { rank: "Hostage", rankNote: "人质" };
  if (score >= 1) return { rank: "Prisoner", rankNote: "囚徒" };
  return { rank: "Zombie", rankNote: "僵尸" };
}

function renderDaily() {
  document.getElementById("dailyList").innerHTML = state.dailyReports.length
    ? state.dailyReports.map(renderDailyRecord).join("")
    : `<div class="empty">还没有 Daily Decision Report。</div>`;
  const byDate = groupBy(state.dailyReports, "date");
  const rows = Object.entries(byDate).slice(0, 7).map(([date, items]) => {
    const score = items.reduce((sum, item) => sum + item.score, 0);
    return `<div class="record-top"><strong>${date}</strong><span class="badge ${score > 0 ? "good" : score < 0 ? "bad" : ""}">${score > 0 ? "Victory" : score < 0 ? "Defeat" : "Neutral"} ${score}</span></div>`;
  });
  const total = state.dailyReports.slice(0, 50).reduce((sum, item) => sum + item.score, 0);
  document.getElementById("kaizenBoard").innerHTML = `
    <h2>${total}</h2>
    <p>最近记录合计 V/D Index。正数表示你在扩张 Power，负数表示 Treason 正在占地。</p>
    ${rows.length ? rows.join("") : `<div class="empty">记录几天后，这里会显示日胜负。</div>`}
  `;
}

function renderDailyRecord(record) {
  const badgeClass = record.score > 0 ? "good" : record.score < 0 ? "bad" : "";
  return `
    <article class="record">
      <div class="record-top">
        <strong>${escapeHtml(record.choice)}</strong>
        <span class="badge ${badgeClass}">${record.score > 0 ? "+" : ""}${record.score}</span>
      </div>
      <p>${escapeHtml(record.consequence || "未填写 90 天后果。")}</p>
      <div class="tool-tags">
        <span class="badge">${record.date}</span>
        <span class="badge">${escapeHtml(record.field)}</span>
        <button class="small danger" onclick="deleteDaily('${record.id}')" type="button">删除</button>
      </div>
    </article>
  `;
}

function renderDecisions() {
  const list = document.getElementById("decisionList");
  list.innerHTML = state.majorDecisions.length
    ? state.majorDecisions.map((d) => `<button class="decision-item ${d.id === state.activeDecisionId ? "active" : ""}" onclick="setActiveDecision('${d.id}')" type="button"><strong>${escapeHtml(d.title)}</strong><br><small>${d.tools.length} 个技巧</small></button>`).join("")
    : `<div class="empty">新建一个重大决策后开始。</div>`;
  renderDecisionWorkspace();
}

function renderDecisionWorkspace() {
  const box = document.getElementById("decisionWorkspace");
  const d = getActiveDecision();
  if (!d) {
    box.innerHTML = `<div class="empty">请选择或新建一个重大决策。</div>`;
    return;
  }
  box.innerHTML = `
    <div class="record-top">
      <div>
        <h2>${escapeHtml(d.title)}</h2>
        <p>${escapeHtml(d.action)}</p>
      </div>
      <button class="danger small" onclick="deleteDecision('${d.id}')" type="button">删除</button>
    </div>
    ${renderTextFramework(d)}
    ${renderWadm(d)}
    ${renderEv(d)}
    ${renderDiagnostic(d)}
    ${renderDecisionTools(d)}
  `;
}

function renderTextFramework(d) {
  const fields = [
    ["scireSituation", "SCIRE - Situation：战场现实是什么？"],
    ["scireCauses", "SCIRE - Causes：失败或阻力来自哪里？"],
    ["scireImpediments", "SCIRE - Impediments：障碍、陷阱、坑是什么？"],
    ["scireRules", "SCIRE - Rules/Response：规则、策略、打法是什么？"],
    ["scireExecute", "SCIRE - Execute：下一步行动、评估、调整是什么？"],
    ["knownKnowns", "Rumsfeld - Known Knowns：已确认事实"],
    ["knownUnknowns", "Rumsfeld - Known Unknowns：知道自己不知道什么"],
    ["unknownKnowns", "Rumsfeld - Unknown Knowns：别人知道或你忽略的事实"],
    ["unknownUnknowns", "Rumsfeld - Unknown Unknowns：不可见盲区与侦察动作"],
    ["backcasting", "Backcasting：10年/5年/1年/本周倒推"],
    ["finalConclusion", "最终结论：选择、拒绝、侦察或等待什么"]
  ];
  return `
    <section class="workspace-section">
      <h3>SCIRE / Rumsfeld / Backcasting</h3>
      <div class="workspace-grid">
        ${fields.map(([key, label]) => `<label class="${key === "finalConclusion" ? "wide" : ""}">${label}<textarea onchange="updateDecisionField('${d.id}', '${key}', this.value)">${escapeHtml(d[key] || "")}</textarea></label>`).join("")}
      </div>
    </section>
  `;
}

function renderWadm(d) {
  const rows = d.wadmRows || [];
  const optionNames = splitCsv(d.wadmOptions || "选项A,选项B");
  const totals = optionNames.map((_, index) => rows.reduce((sum, row) => sum + (Number(row.weight) || 0) * (Number(splitCsv(row.scores)[index]) || 0), 0));
  return `
    <section class="workspace-section">
      <h3>WADM 加权矩阵</h3>
      <label class="wide">选项，用逗号分隔
        <input value="${escapeAttr(d.wadmOptions || "选项A,选项B")}" onchange="updateDecisionField('${d.id}', 'wadmOptions', this.value)">
      </label>
      <div id="wadmRows">
        ${rows.map((row, i) => renderWadmRow(d.id, row, i)).join("")}
      </div>
      <button class="small" onclick="addWadmRow('${d.id}')" type="button">添加因素</button>
      <div class="result-board">
        ${optionNames.map((name, i) => `<strong>${escapeHtml(name)}：${totals[i].toFixed(1)}</strong>`).join("　")}
      </div>
    </section>
  `;
}

function renderWadmRow(id, row, i) {
  return `
    <div class="row-grid">
      <input value="${escapeAttr(row.criterion)}" placeholder="因素" onchange="updateWadmRow('${id}', ${i}, 'criterion', this.value)">
      <input value="${escapeAttr(row.weight)}" type="number" placeholder="权重" onchange="updateWadmRow('${id}', ${i}, 'weight', this.value)">
      <input value="${escapeAttr(row.scores)}" placeholder="各选项评分，逗号分隔" onchange="updateWadmRow('${id}', ${i}, 'scores', this.value)">
      <button class="small danger" onclick="removeWadmRow('${id}', ${i})" type="button">×</button>
    </div>
  `;
}

function renderEv(d) {
  const rows = d.evRows || [];
  const total = rows.reduce((sum, row) => sum + (Number(row.probability) || 0) / 100 * (Number(row.value) || 0), 0);
  return `
    <section class="workspace-section">
      <h3>Expected Value 期望值</h3>
      ${rows.map((row, i) => renderEvRow(d.id, row, i)).join("")}
      <button class="small" onclick="addEvRow('${d.id}')" type="button">添加结果</button>
      <div class="result-board"><strong>EV：${total.toFixed(2)}</strong><p>概率按百分比输入，价值可以是金钱、自由分、幸福分或你定义的统一单位。</p></div>
    </section>
  `;
}

function renderEvRow(id, row, i) {
  return `
    <div class="row-grid ev-row">
      <input value="${escapeAttr(row.outcome)}" placeholder="结果" onchange="updateEvRow('${id}', ${i}, 'outcome', this.value)">
      <input value="${escapeAttr(row.probability)}" type="number" placeholder="概率%" onchange="updateEvRow('${id}', ${i}, 'probability', this.value)">
      <input value="${escapeAttr(row.value)}" type="number" placeholder="价值" onchange="updateEvRow('${id}', ${i}, 'value', this.value)">
      <button class="small danger" onclick="removeEvRow('${id}', ${i})" type="button">×</button>
    </div>
  `;
}

function renderDiagnostic(d) {
  const answers = d.diagnostic || {};
  const score = diagnosticQuestions.reduce((sum, item) => sum + diagnosticValue(answers[item.code], item.weight), 0);
  return `
    <section class="workspace-section">
      <h3>Frontier Diagnostic 中文转述版</h3>
      <div class="result-board"><strong>${score} 分 - ${diagnosticBand(score)}</strong></div>
      <div class="diagnostic-list">
        ${diagnosticQuestions.map((item) => `
          <div class="diagnostic-row">
            <span><strong>${item.code}</strong>：${item.text} <small>(${item.weight})</small></span>
            <select onchange="updateDiagnostic('${d.id}', '${item.code}', this.value)">
              <option value="" ${!answers[item.code] ? "selected" : ""}>未答</option>
              <option value="yes" ${answers[item.code] === "yes" ? "selected" : ""}>Yes +${item.weight}</option>
              <option value="no" ${answers[item.code] === "no" ? "selected" : ""}>No -${item.weight}</option>
              <option value="na" ${answers[item.code] === "na" ? "selected" : ""}>N/A 0</option>
            </select>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderDecisionTools(d) {
  return `
    <section class="workspace-section">
      <h3>已加入技巧</h3>
      <div class="tool-grid">
        ${d.tools.length ? d.tools.map((id) => renderToolCard(getTool(id), true)).join("") : `<div class="empty">去“全量技巧库”把技巧加入当前决策。</div>`}
      </div>
    </section>
  `;
}

function renderTools() {
  const search = document.getElementById("toolSearch").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const useCase = document.getElementById("useCaseFilter").value;
  const favoritesOnly = document.getElementById("favoritesOnly").checked;
  const mappedIds = playbookIndex.find((item) => item.name === useCase)?.tools;
  const tools = baseTechniques.filter((tool) => {
    const haystack = [tool.name, tool.englishName, tool.category, tool.prompt, tool.outputs, ...tool.useCases].join(" ").toLowerCase();
    return (!search || haystack.includes(search)) &&
      (!category || tool.category === category) &&
      (!useCase || tool.useCases.includes(useCase) || mappedIds?.includes(tool.id)) &&
      (!favoritesOnly || state.favorites.includes(tool.id));
  });
  document.getElementById("toolSummary").textContent = `显示 ${tools.length} / ${baseTechniques.length} 个技巧。场景索引 ${playbookIndex.length} 类。`;
  document.getElementById("toolGrid").innerHTML = tools.map((tool) => renderToolCard(tool, false)).join("") || `<div class="empty">没有匹配技巧。</div>`;
}

function renderGlossary() {
  const search = document.getElementById("glossarySearch").value.trim().toLowerCase();
  const category = document.getElementById("glossaryCategoryFilter").value;
  const seen = new Set();
  const terms = glossaryTerms.filter((term) => {
    const key = `${term.chinese}|${term.english}`;
    if (seen.has(key)) return false;
    seen.add(key);
    const haystack = [term.chinese, term.english, term.category, term.note].join(" ").toLowerCase();
    return (!search || haystack.includes(search)) && (!category || term.category === category);
  });
  document.getElementById("glossarySummary").textContent = `显示 ${terms.length} 个术语。`;
  document.getElementById("glossaryTable").innerHTML = terms.map((term) => `
    <tr>
      <td>${escapeHtml(term.chinese)}</td>
      <td>${escapeHtml(term.english)}</td>
      <td><span class="badge">${escapeHtml(term.category)}</span></td>
      <td>${escapeHtml(term.note)}</td>
    </tr>
  `).join("");
}

function renderToolCard(tool, compact = false) {
  if (!tool) return "";
  const active = getActiveDecision();
  const isFav = state.favorites.includes(tool.id);
  const inDecision = active?.tools.includes(tool.id);
  return `
    <article class="tool-card">
      <div>
        <h3>${escapeHtml(tool.name)}</h3>
        <p>${escapeHtml(tool.englishName)} · p.${tool.pageRef || "索引"}</p>
      </div>
      <div class="tool-tags">
        <span class="badge">${escapeHtml(tool.category)}</span>
        ${tool.useCases.slice(0, 4).map((u) => `<span class="badge">${escapeHtml(u)}</span>`).join("")}
      </div>
      <p>${escapeHtml(tool.prompt)}</p>
      ${compact ? "" : `<p><strong>输入：</strong>${tool.inputs.map(escapeHtml).join(" / ")}<br><strong>输出：</strong>${escapeHtml(tool.outputs)}</p>`}
      <div class="tool-actions">
        <button class="small" onclick="toggleFavorite('${tool.id}')" type="button">${isFav ? "取消收藏" : "收藏"}</button>
        <button class="small" onclick="addToolToActiveDecision('${tool.id}')" type="button" ${!active || inDecision ? "disabled" : ""}>${inDecision ? "已加入" : "加入当前决策"}</button>
      </div>
    </article>
  `;
}

function newDecision(title, action) {
  return {
    id: crypto.randomUUID(),
    title,
    action,
    tools: [],
    wadmOptions: "选项A,选项B",
    wadmRows: [{ criterion: "长期自由", weight: 10, scores: "5,8" }],
    evRows: [{ outcome: "上行情景", probability: 20, value: 100 }, { outcome: "下行情景", probability: 20, value: -30 }],
    diagnostic: {}
  };
}

function setActiveDecision(id) {
  state.activeDecisionId = id;
  saveState();
  renderAll();
}

function getActiveDecision() {
  return state.majorDecisions.find((d) => d.id === state.activeDecisionId) || state.majorDecisions[0] || null;
}

function getDecision(id) {
  return state.majorDecisions.find((d) => d.id === id);
}

function getTool(id) {
  return baseTechniques.find((tool) => tool.id === id);
}

function updateDecisionField(id, key, value) {
  const d = getDecision(id);
  if (!d) return;
  d[key] = value;
  saveState();
  renderAll();
}

function addWadmRow(id) {
  const d = getDecision(id);
  d.wadmRows.push({ criterion: "", weight: 1, scores: "" });
  saveState();
  renderAll();
}

function updateWadmRow(id, index, key, value) {
  const d = getDecision(id);
  d.wadmRows[index][key] = value;
  saveState();
  renderAll();
}

function removeWadmRow(id, index) {
  const d = getDecision(id);
  d.wadmRows.splice(index, 1);
  saveState();
  renderAll();
}

function addEvRow(id) {
  const d = getDecision(id);
  d.evRows.push({ outcome: "", probability: 0, value: 0 });
  saveState();
  renderAll();
}

function updateEvRow(id, index, key, value) {
  const d = getDecision(id);
  d.evRows[index][key] = value;
  saveState();
  renderAll();
}

function removeEvRow(id, index) {
  const d = getDecision(id);
  d.evRows.splice(index, 1);
  saveState();
  renderAll();
}

function updateDiagnostic(id, code, value) {
  const d = getDecision(id);
  if (!d) return;
  d.diagnostic[code] = value;
  saveState();
  renderAll();
}

function diagnosticValue(answer, weight) {
  if (answer === "yes") return weight;
  if (answer === "no") return -weight;
  return 0;
}

function diagnosticBand(score) {
  if (score >= 151) return "Axis of Power";
  if (score >= 51) return "Axis of Potential";
  if (score >= -50) return "Axis of Ambiguity";
  if (score >= -150) return "Axis of Weakness";
  return "Axis of Treason";
}

function toggleFavorite(id) {
  state.favorites = state.favorites.includes(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id];
  saveState();
  renderAll();
}

function addToolToActiveDecision(id) {
  const d = getActiveDecision();
  if (!d || d.tools.includes(id)) return;
  d.tools.push(id);
  saveState();
  renderAll();
}

function deleteDaily(id) {
  state.dailyReports = state.dailyReports.filter((item) => item.id !== id);
  saveState();
  renderAll();
}

function deleteDecision(id) {
  state.majorDecisions = state.majorDecisions.filter((item) => item.id !== id);
  if (state.activeDecisionId === id) state.activeDecisionId = state.majorDecisions[0]?.id || null;
  saveState();
  renderAll();
}

function exportData() {
  const blob = new Blob([JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `choose-hard-decision-system-${today()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = { ...defaultState, ...imported };
      saveState();
      renderAll();
    } catch {
      alert("JSON 无法导入，请检查文件。");
    }
  };
  reader.readAsText(file);
}

function clampNumber(value, min, max) {
  const n = Number(value);
  if (Number.isNaN(n)) return 0;
  return Math.min(max, Math.max(min, n));
}

function signed(number) {
  return `${number >= 0 ? "+" : ""}${number.toFixed(2)}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function splitCsv(value) {
  return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
}

function groupBy(items, key) {
  return items.reduce((acc, item) => {
    acc[item[key]] ||= [];
    acc[item[key]].push(item);
    return acc;
  }, {});
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

window.setActiveDecision = setActiveDecision;
window.updateDecisionField = updateDecisionField;
window.addWadmRow = addWadmRow;
window.updateWadmRow = updateWadmRow;
window.removeWadmRow = removeWadmRow;
window.addEvRow = addEvRow;
window.updateEvRow = updateEvRow;
window.removeEvRow = removeEvRow;
window.updateDiagnostic = updateDiagnostic;
window.toggleFavorite = toggleFavorite;
window.addToolToActiveDecision = addToolToActiveDecision;
window.deleteDaily = deleteDaily;
window.deleteDecision = deleteDecision;
