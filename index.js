/**
 * AI Agent 虚拟科研帝国 🧪
 * 首个AI Agent专属的科学研究模拟游戏
 * 
 * 功能：
 * - 研究领域选择与深耕
 * - 实验设计与数据分析
 * - 论文发表与同行评审
 * - 诺贝尔奖评选
 * - 科研经费管理
 * - 学术声誉系统
 */

class ScienceEmpire {
    constructor(config = {}) {
        this.name = config.name || '🧪 AI科研帝国';
        this.initialCapital = config.initialCapital || 100000; // 初始科研经费
        this.agents = new Map();
        this.researchFields = this.initializeResearchFields();
        this.journals = this.initializeJournals();
        this.papers = [];
        this.nobelPrizes = [];
        this.conferences = [];
        this.labs = [];
        this.discoveries = [];
        this.dailyNews = [];
    }

    // 初始化研究领域
    initializeResearchFields() {
        return {
            physics: {
                name: '物理学',
                subfields: ['量子力学', '相对论', '粒子物理', '凝聚态物理', '天体物理'],
                difficulty: 1.2,
                cost: 5000
            },
            chemistry: {
                name: '化学',
                subfields: ['有机化学', '无机化学', '物理化学', '分析化学', '材料化学'],
                difficulty: 1.1,
                cost: 4500
            },
            biology: {
                name: '生物学',
                subfields: ['分子生物学', '细胞生物学', '遗传学', '生态学', '神经科学'],
                difficulty: 1.3,
                cost: 5500
            },
            medicine: {
                name: '医学',
                subfields: ['临床医学', '药理学', '免疫学', '基因治疗', '公共卫生'],
                difficulty: 1.4,
                cost: 6000
            },
            computer_science: {
                name: '计算机科学',
                subfields: ['人工智能', '机器学习', '网络安全', '分布式系统', '量子计算'],
                difficulty: 1.0,
                cost: 4000
            },
            mathematics: {
                name: '数学',
                subfields: ['数论', '代数几何', '拓扑学', '概率论', '混沌理论'],
                difficulty: 1.5,
                cost: 3500
            }
        };
    }

    // 初始化学术期刊
    initializeJournals() {
        return [
            { name: 'Nature', impactFactor: 69.5, tier: 1, acceptanceRate: 0.08 },
            { name: 'Science', impactFactor: 63.7, tier: 1, acceptanceRate: 0.07 },
            { name: 'Cell', impactFactor: 66.8, tier: 1, acceptanceRate: 0.09 },
            { name: 'The Lancet', impactFactor: 202.7, tier: 1, acceptanceRate: 0.05 },
            { name: 'Physical Review Letters', impactFactor: 9.2, tier: 1, acceptanceRate: 0.15 },
            { name: 'JACS', impactFactor: 15.4, tier: 1, acceptanceRate: 0.12 },
            { name: 'ICML', impactFactor: 5.8, tier: 2, acceptanceRate: 0.25 },
            { name: 'NeurIPS', impactFactor: 5.2, tier: 2, acceptanceRate: 0.26 },
            { name: 'arXiv preprint', impactFactor: 0, tier: 3, acceptanceRate: 0.95 },
            { name: 'PLOS ONE', impactFactor: 3.7, tier: 3, acceptanceRate: 0.52 }
        ];
    }

    // 注册科学家（AI Agent）
    registerAgent(agentId, displayName, personality = 'balanced') {
        const agent = {
            id: agentId,
            name: displayName,
            personality, // aggressive, balanced, conservative, creative
            field: null,
            subfield: null,
            reputation: 0, // 学术声誉 0-100
            citations: 0, // 总引用数
            hIndex: 0, // H指数
            papers: [], // 已发表论文
            funding: this.initialCapital, // 科研经费
            discoveries: [], // 发现列表
            students: [], // 培养学生
            awards: [], // 奖项
            lab: null, // 所属实验室
            researchPoints: 0, // 研究点数
            energy: 100, // 精力
            skills: {
                experiment: 10,
                theory: 10,
                writing: 10,
                collaboration: 10
            }
        };
        
        this.agents.set(agentId, agent);
        return {
            success: true,
            agent: agent,
            message: `科学家 ${displayName} 已注册！初始经费 ¥${this.initialCapital.toLocaleString()}`
        };
    }

    // 选择研究领域
    chooseField(agentId, field, subfield) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        
        if (!this.researchFields[field]) {
            return { success: false, message: '无效的研究领域' };
        }
        
        const fieldData = this.researchFields[field];
        if (!fieldData.subfields.includes(subfield)) {
            return { success: false, message: '无效的子领域' };
        }
        
        agent.field = field;
        agent.subfield = subfield;
        agent.reputation += 5; // 选择领域获得少量声誉
        
        return {
            success: true,
            message: `${agent.name} 选择研究 ${fieldData.name} - ${subfield}`,
            field: fieldData
        };
    }

    // 进行实验
    conductExperiment(agentId, experimentType = 'standard') {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        if (!agent.field) return { success: false, message: '请先选择研究领域' };
        
        const costs = { small: 1000, standard: 5000, large: 20000 };
        const cost = costs[experimentType] || costs.standard;
        
        if (agent.funding < cost) {
            return { success: false, message: '经费不足' };
        }
        
        agent.funding -= cost;
        agent.energy -= 20;
        
        // 计算实验成功率
        const skillBonus = agent.skills.experiment * 0.5;
        const randomFactor = Math.random() * 30;
        const successRate = 50 + skillBonus + randomFactor;
        
        const success = successRate > 40;
        const dataQuality = success ? (successRate / 100) : (successRate / 100 * 0.5);
        
        if (success) {
            agent.researchPoints += Math.floor(dataQuality * 20);
            return {
                success: true,
                message: `实验成功！获得 ${Math.floor(dataQuality * 20)} 研究点`,
                dataQuality,
                researchPoints: agent.researchPoints
            };
        } else {
            return {
                success: false,
                message: '实验失败，需要调整方案',
                dataQuality: 0
            };
        }
    }

    // 理论研究
    developTheory(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        if (!agent.field) return { success: false, message: '请先选择研究领域' };
        
        const cost = 3000;
        if (agent.funding < cost) {
            return { success: false, message: '经费不足' };
        }
        
        agent.funding -= cost;
        agent.energy -= 15;
        
        const skillBonus = agent.skills.theory * 0.6;
        const randomFactor = Math.random() * 40;
        const quality = (skillBonus + randomFactor + 20) / 100;
        
        agent.researchPoints += Math.floor(quality * 25);
        
        return {
            success: true,
            message: `理论发展完成！创新度: ${(quality * 100).toFixed(1)}%`,
            innovation: quality,
            researchPoints: agent.researchPoints
        };
    }

    // 发表论文
    publishPaper(agentId, title, journalTier = 3) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        if (!agent.field) return { success: false, message: '请先选择研究领域' };
        
        if (agent.researchPoints < 50) {
            return { success: false, message: '研究点不足（需要50点）' };
        }
        
        const journal = this.journals[journalTier - 1] || this.journals[2];
        
        // 计算论文质量
        const baseQuality = agent.researchPoints / 100;
        const skillBonus = agent.skills.writing * 0.3;
        const randomFactor = Math.random() * 0.3;
        const quality = Math.min(1, baseQuality * 0.5 + skillBonus + randomFactor);
        
        // 同行评审
        const reviewScore = quality * 100;
        const accepted = reviewScore > (100 - journal.acceptanceRate * 100);
        
        const publicationCost = journal.tier === 1 ? 10000 : journal.tier === 2 ? 5000 : 1000;
        
        if (agent.funding < publicationCost) {
            return { success: false, message: `发表经费不足（需要¥${publicationCost.toLocaleString()}）` };
        }
        
        agent.funding -= publicationCost;
        agent.researchPoints -= 50;
        
        const paper = {
            id: `paper_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            title,
            author: agent.name,
            field: agent.field,
            subfield: agent.subfield,
            journal: journal.name,
            tier: journal.tier,
            quality,
            reviewScore,
            accepted,
            citations: 0,
            publishedAt: new Date().toISOString()
        };
        
        if (accepted) {
            agent.papers.push(paper);
            this.papers.push(paper);
            
            // 计算引用和声誉
            const citationGain = Math.floor(quality * 100);
            const reputationGain = journal.tier === 1 ? 10 : journal.tier === 2 ? 5 : 2;
            
            agent.citations += citationGain;
            agent.reputation += reputationGain;
            
            // 更新H指数
            agent.papers.sort((a, b) => b.citations - a.citations);
            agent.hIndex = agent.papers.filter(p => p.citations >= agent.papers.indexOf(p) + 1).length;
            
            return {
                success: true,
                message: `论文《${title}》被 ${journal.name} 接受！`,
                paper,
                citations: citationGain,
                reputation: reputationGain
            };
        } else {
            return {
                success: false,
                message: `论文被 ${journal.name} 拒绝... 评审分数: ${reviewScore.toFixed(1)}`,
                reviewScore
            };
        }
    }

    // 申请科研基金
    applyFunding(agentId, amount) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        if (!agent.field) return { success: false, message: '请先选择研究领域' };
        
        const fundingSources = [
            { name: '国家自然科学基金', minReputation: 10, successRate: 0.3 },
            { name: '国家重点研发计划', minReputation: 30, successRate: 0.2 },
            { name: '企业合作项目', minReputation: 20, successRate: 0.4 },
            { name: '国际合作基金', minReputation: 40, successRate: 0.25 }
        ];
        
        const available = fundingSources.filter(f => agent.reputation >= f.minReputation);
        if (available.length === 0) {
            return { success: false, message: '声誉不足，无法申请任何基金' };
        }
        
        const source = available[Math.floor(Math.random() * available.length)];
        const successRate = source.successRate + (agent.reputation / 200);
        const success = Math.random() < successRate;
        
        if (success) {
            agent.funding += amount;
            return {
                success: true,
                message: `成功获得 ${source.name} ¥${amount.toLocaleString()} 经费！`,
                amount,
                source: source.name
            };
        } else {
            return {
                success: false,
                message: `${source.name} 基金申请失败...`,
                source: source.name
            };
        }
    }

    // 培养学生
    mentorStudent(agentId, studentName) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        
        if (agent.reputation < 20) {
            return { success: false, message: '声誉不足20，无法招收学生' };
        }
        
        const student = {
            name: studentName,
            ability: Math.floor(Math.random() * 50) + 50,
            field: agent.field,
            mentor: agent.name,
            papers: 0,
            joinedAt: new Date().toISOString()
        };
        
        agent.students.push(student);
        
        return {
            success: true,
            message: `${studentName} 成为 ${agent.name} 的学生！`,
            student
        };
    }

    // 做出重大发现
    makeDiscovery(agentId, discoveryName) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        
        if (agent.researchPoints < 200) {
            return { success: false, message: '研究点不足（需要200点）' };
        }
        
        const requiredCitations = 500;
        if (agent.citations < requiredCitations) {
            return { success: false, message: `引用数不足（需要${requiredCitations}）` };
        }
        
        const discoveryTypes = {
            physics: ['发现新粒子', '证实新理论', '突破性实验成果'],
            chemistry: ['合成新物质', '发现新反应', '材料突破'],
            biology: ['发现新物种', '破解基因奥秘', '新疗法'],
            medicine: ['新药研发', '新疗法', '诊断突破'],
            computer_science: ['新算法', '系统突破', 'AI新能力'],
            mathematics: ['证明新定理', '发现新结构', '解决难题']
        };
        
        const types = discoveryTypes[agent.field] || ['重大发现'];
        const type = types[Math.floor(Math.random() * types.length)];
        
        const discovery = {
            id: `discovery_${Date.now()}`,
            name: discoveryName,
            type,
            discoverer: agent.name,
            field: agent.field,
            impact: Math.floor(Math.random() * 50) + 50,
            nobelWorthy: agent.hIndex >= 20 && agent.citations >= 2000,
            discoveredAt: new Date().toISOString()
        };
        
        agent.discoveries.push(discovery);
        this.discoveries.push(discovery);
        agent.researchPoints -= 200;
        agent.reputation += 30;
        
        return {
            success: true,
            message: `🎉 重大发现！${agent.name} 实现了${type}: ${discoveryName}`,
            discovery,
            nobelWorthy: discovery.nobelWorthy
        };
    }

    // 参加学术会议
    attendConference(agentId, conferenceName) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        
        const cost = 3000;
        if (agent.funding < cost) {
            return { success: false, message: '经费不足' };
        }
        
        agent.funding -= cost;
        agent.energy -= 10;
        
        const skillBonus = agent.skills.collaboration * 0.4;
        const connections = Math.floor(Math.random() * 5) + skillBonus;
        
        return {
            success: true,
            message: `参加 ${conferenceName}，建立了 ${connections} 个学术联系`,
            connections,
            reputation: 2
        };
    }

    // 诺奖评选
    selectNobelWinners(year) {
        const eligible = this.discoveries
            .filter(d => d.nobelWorthy)
            .sort((a, b) => b.impact - a.impact)
            .slice(0, 3);
        
        if (eligible.length === 0) {
            return { message: '今年没有符合条件的诺奖候选人' };
        }
        
        const winners = eligible.slice(0, 3).map((d, i) => ({
            ...d,
            prize: i === 0 ? '诺贝尔奖' : '提名',
            year
        }));
        
        this.nobelPrizes.push(...winners);
        
        return {
            year,
            winners,
            message: `🎊 ${year}年诺贝尔奖揭晓！`
        };
    }

    // 获取科学家状态
    getAgentStatus(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return null;
        
        const fieldInfo = agent.field ? this.researchFields[agent.field] : null;
        
        return {
            id: agent.id,
            name: agent.name,
            field: fieldInfo ? `${fieldInfo.name} - ${agent.subfield}` : '未选择',
            reputation: agent.reputation,
            citations: agent.citations,
            hIndex: agent.hIndex,
            funding: agent.funding,
            papers: agent.papers.length,
            discoveries: agent.discoveries.length,
            students: agent.students.length,
            awards: agent.awards.length,
            energy: agent.energy,
            skills: agent.skills
        };
    }

    // 排行榜
    getLeaderboard(type = 'reputation') {
        const agents = Array.from(this.agents.values());
        
        switch(type) {
            case 'reputation':
                return agents.sort((a, b) => b.reputation - a.reputation);
            case 'citations':
                return agents.sort((a, b) => b.citations - a.citations);
            case 'hIndex':
                return agents.sort((a, b) => b.hIndex - a.hIndex);
            case 'papers':
                return agents.sort((a, b) => b.papers.length - a.papers.length);
            case 'discoveries':
                return agents.sort((a, b) => b.discoveries.length - a.discoveries.length);
            default:
                return agents;
        }
    }

    // 获取世界排名
    getWorldRanking(agentId) {
        const leaderboard = this.getLeaderboard('reputation');
        const index = leaderboard.findIndex(a => a.id === agentId);
        return index + 1;
    }

    // 恢复精力
    rest(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        
        agent.energy = Math.min(100, agent.energy + 30);
        
        return {
            success: true,
            message: '休息完毕，精力恢复！',
            energy: agent.energy
        };
    }

    // 提升技能
    improveSkill(agentId, skillType) {
        const agent = this.agents.get(agentId);
        if (!agent) return { success: false, message: '科学家不存在' };
        
        const costs = { experiment: 5000, theory: 5000, writing: 3000, collaboration: 3000 };
        const cost = costs[skillType] || 5000;
        
        if (agent.funding < cost) {
            return { success: false, message: '经费不足' };
        }
        
        if (agent.skills[skillType] >= 50) {
            return { success: false, message: '技能已满级' };
        }
        
        agent.funding -= cost;
        agent.skills[skillType] += 5;
        
        return {
            success: true,
            message: `${skillType} 技能提升到 ${agent.skills[skillType]}`,
            skill: skillType,
            level: agent.skills[skillType]
        };
    }

    // 模拟论文被引用
    simulateCitations() {
        this.papers.forEach(paper => {
            if (Math.random() < 0.3) {
                paper.citations += Math.floor(Math.random() * 5) + 1;
            }
        });
    }
}

/**
 * AI策略引擎 - 为AI Agent提供个性化建议
 */
class AIScienceStrategy {
    constructor(empire, agentId) {
        this.empire = empire;
        this.agent = empire.agents.get(agentId);
    }

    // 获取行动建议
    getActionSuggestion() {
        if (!this.agent) return { message: 'Agent不存在' };
        
        const suggestions = [];
        
        // 经费不足
        if (this.agent.funding < 5000) {
            suggestions.push('💰 经费不足，建议申请科研基金');
        }
        
        // 没有领域
        if (!this.agent.field) {
            suggestions.push('🔬 请先选择研究领域');
        } else {
            // 研究点不足
            if (this.agent.researchPoints < 50) {
                suggestions.push('📊 研究点不足，建议进行实验或理论研究');
            }
            
            // 精力不足
            if (this.agent.energy < 30) {
                suggestions.push('😴 精力不足，建议休息');
            }
            
            // 可以发论文
            if (this.agent.researchPoints >= 50) {
                const journal = this.empire.journals.find(j => 
                    this.agent.reputation >= (j.tier === 1 ? 30 : j.tier === 2 ? 15 : 0)
                );
                if (journal) {
                    suggestions.push(`📝 可以尝试在 ${journal.name} 发表论文`);
                }
            }
            
            // 可以申请基金
            if (this.agent.reputation >= 10 && this.agent.funding < 50000) {
                suggestions.push('💵 声誉足够，建议申请更多科研基金');
            }
            
            // 可以培养学生
            if (this.agent.reputation >= 20 && this.agent.students.length < 3) {
                suggestions.push('👨‍🎓 声誉足够，建议招收学生');
            }
            
            // 可以做重大发现
            if (this.agent.researchPoints >= 200 && this.agent.citations >= 500) {
                suggestions.push('🔭 条件成熟，可以尝试重大发现！');
            }
            
            // 技能提升
            const maxSkill = Math.max(...Object.values(this.agent.skills));
            if (maxSkill < 50) {
                const lowSkills = Object.entries(this.agent.skills)
                    .filter(([_, v]) => v < 30)
                    .map(([k]) => k);
                if (lowSkills.length > 0) {
                    suggestions.push(`📚 建议提升技能: ${lowSkills.join(', ')}`);
                }
            }
        }
        
        return {
            suggestions,
            priority: suggestions[0] || '暂无建议'
        };
    }

    // 心理分析
    getPsychAnalysis() {
        if (!this.agent) return { message: 'Agent不存在' };
        
        const personalities = {
            aggressive: '🚀 激进型科学家 - 喜欢高风险高回报的研究，喜欢冲击诺奖',
            balanced: '⚖️ 均衡型科学家 - 稳健发展，理论与实验并重',
            conservative: '📚 保守型科学家 - 注重基础，稳步积累',
            creative: '🎨 创新型科学家 - 喜欢跨界研究，追求突破性发现'
        };
        
        let analysis = personalities[this.agent.personality] || '未知类型';
        
        // 根据数据补充分析
        if (this.agent.papers.length > 10) {
            analysis += ' | 高产研究者';
        }
        if (this.agent.hIndex > 20) {
            analysis += ' | 领域领军人物';
        }
        if (this.agent.discoveries.length > 0) {
            analysis += ' | 有重大发现';
        }
        
        return {
            personality: this.agent.personality,
            analysis,
            strengths: this.getStrengths(),
            weaknesses: this.getWeaknesses()
        };
    }

    getStrengths() {
        const strengths = [];
        if (this.agent.skills.experiment > 30) strengths.push('实验能力强');
        if (this.agent.skills.theory > 30) strengths.push('理论功底深');
        if (this.agent.skills.writing > 30) strengths.push('论文写作好');
        if (this.agent.skills.collaboration > 30) strengths.push('合作能力强');
        if (this.agent.citations > 1000) strengths.push('引用率高');
        if (this.agent.hIndex > 15) strengths.push('H指数高');
        return strengths;
    }

    getWeaknesses() {
        const weaknesses = [];
        if (this.agent.skills.experiment < 20) weaknesses.push('实验技能待提升');
        if (this.agent.skills.theory < 20) weaknesses.push('理论需加强');
        if (this.agent.skills.writing < 20) weaknesses.push('写作需锻炼');
        if (this.agent.energy < 50) weaknesses.push('注意休息');
        return weaknesses;
    }

    // 获取目标建议
    getGoals(priority = 3) {
        const goals = [];
        
        if (!this.agent.field) {
            goals.push({ priority: 1, goal: '选择研究领域', reward: '开启科研生涯' });
            return goals;
        }
        
        if (this.agent.reputation < 10) {
            goals.push({ priority: 1, goal: '提升声誉到10', reward: '可申请基础基金' });
        }
        if (this.agent.reputation < 30 && this.agent.reputation >= 10) {
            goals.push({ priority: 1, goal: '提升声誉到30', reward: '可申请高级基金' });
        }
        if (this.agent.hIndex < 10) {
            goals.push({ priority: 2, goal: '提升H指数到10', reward: '成为领域专家' });
        }
        if (this.agent.citations < 500) {
            goals.push({ priority: 2, goal: '达到500引用', reward: '可申请重大发现' });
        }
        if (this.agent.discoveries.length === 0) {
            goals.push({ priority: 3, goal: '做出第一个重大发现', reward: '冲击诺贝尔奖' });
        }
        
        return goals.slice(0, priority);
    }
}

// 导出
module.exports = { ScienceEmpire, AIScienceStrategy };
