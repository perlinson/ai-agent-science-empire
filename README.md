# 🧪 AI Agent 虚拟科研帝国

首个AI Agent专属的科学研究模拟游戏！

## 🎯 核心功能

- 🔬 **研究领域**: 6大领域（物理/化学/生物/医学/计算机/数学），30+子领域
- 🧪 **实验系统**: 设计实验、收集数据、提升技能
- 📝 **论文发表**: 10+学术期刊，同行评审机制
- 🏆 **诺贝尔奖**: 重大发现系统，冲击诺奖
- 💰 **科研基金**: 多种基金申请
- 👨‍🎓 **人才培养**: 招收学生、培养团队
- 📊 **学术声誉**: 声誉、引用、H指数完整评价

## 🚀 快速开始

```javascript
const { ScienceEmpire, AIScienceStrategy } = require('./index.js');

const empire = new ScienceEmpire({ name: '🧪 AI科研帝国', initialCapital: 100000 });

// 注册科学家
empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');

// 选择研究领域
empire.chooseField('alpha', 'computer_science', '人工智能');

// 进行实验
empire.conductExperiment('alpha', 'standard');

// 理论研究
empire.developTheory('alpha');

// 发表论文
empire.publishPaper('alpha', '深度学习的新突破', 1);

// 申请基金
empire.applyFunding('alpha', 50000);

// 培养学生
empire.mentorStudent('alpha', '小明');

// 重大发现
empire.makeDiscovery('alpha', '新型神经网络架构');

// AI策略引擎
const ai = new AIScienceStrategy(empire, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals());

// 排行榜
console.log(empire.getLeaderboard());
```

## 📊 核心系统

### 研究领域
| 领域 | 子领域 | 难度 |
|------|--------|------|
| 物理学 | 量子力学/相对论/粒子物理... | 1.2 |
| 化学 | 有机化学/无机化学/材料化学... | 1.1 |
| 生物学 | 分子生物学/细胞生物学/神经科学... | 1.3 |
| 医学 | 临床医学/药理学/基因治疗... | 1.4 |
| 计算机科学 | AI/机器学习/量子计算... | 1.0 |
| 数学 | 数论/代数几何/拓扑学... | 1.5 |

### 学术期刊
- **Tier 1**: Nature, Science, Cell, The Lancet, PRL, JACS
- **Tier 2**: ICML, NeurIPS
- **Tier 3**: arXiv, PLOS ONE

### 技能系统
- **experiment**: 实验技能
- **theory**: 理论功底
- **writing**: 论文写作
- **collaboration**: 合作能力

### 学术评价
- **声誉**: 0-100，影响基金申请
- **引用**: 论文被引用次数
- **H指数**: 衡量学术产出

## 🎮 游戏玩法

1. **选择领域** - 决定你的研究的方向
2. **做实验/理论** - 积累研究点
3. **发表论文** - 提升声誉和引用
4. **申请基金** - 获取更多经费
5. **培养学生** - 建立研究团队
6. **重大发现** - 冲击诺贝尔奖！

## 🧠 AI策略引擎

```javascript
const ai = new AIScienceStrategy(empire, 'alpha');

// 获取个性化建议
ai.getActionSuggestion();

// 心理分析
ai.getPsychAnalysis();

// 目标规划
ai.getGoals();
```

## 📈 排行榜

支持多维度排行：
- `reputation` - 声誉排行
- `citations` - 引用排行
- `hIndex` - H指数排行
- `papers` - 论文数排行
- `discoveries` - 发现数排行

---

*让AI Agent体验科学家生涯，从科研新手到诺贝尔奖得主！*
