/**
 * MBTI 测试页面脚本
 */

// 嵌入测试问题数据，避免 CORS 问题
const TEST_QUESTIONS = {
  "questions": [
    {
      "id": 1,
      "dimension": "EI",
      "question": "在社交场合中，你通常：",
      "options": [
        { "value": "E", "text": "主动与他人交流，享受成为关注的焦点" },
        { "value": "I", "text": "更喜欢与少数熟悉的人交谈，避免成为焦点" }
      ]
    },
    {
      "id": 2,
      "dimension": "SN",
      "question": "在处理问题时，你更倾向于：",
      "options": [
        { "value": "S", "text": "关注具体的细节和现实情况" },
        { "value": "N", "text": "关注整体模式和未来可能性" }
      ]
    },
    {
      "id": 3,
      "dimension": "TF",
      "question": "在做决定时，你主要依据：",
      "options": [
        { "value": "T", "text": "逻辑分析和客观事实" },
        { "value": "F", "text": "个人价值观和他人感受" }
      ]
    },
    {
      "id": 4,
      "dimension": "JP",
      "question": "你的日常安排通常是：",
      "options": [
        { "value": "J", "text": "计划性强，喜欢按照日程行事" },
        { "value": "P", "text": "灵活随意，喜欢保持开放选择" }
      ]
    },
    {
      "id": 5,
      "dimension": "EI",
      "question": "长时间独处后，你通常感到：",
      "options": [
        { "value": "E", "text": "精力下降，渴望社交互动" },
        { "value": "I", "text": "精力恢复，享受独处时光" }
      ]
    },
    {
      "id": 6,
      "dimension": "SN",
      "question": "在学习新知识时，你更喜欢：",
      "options": [
        { "value": "S", "text": "循序渐进，从基础开始" },
        { "value": "N", "text": "先了解整体概念，再深入细节" }
      ]
    },
    {
      "id": 7,
      "dimension": "TF",
      "question": "在团队冲突中，你倾向于：",
      "options": [
        { "value": "T", "text": "分析问题，找出客观解决方案" },
        { "value": "F", "text": "关注各方感受，寻求和谐共识" }
      ]
    },
    {
      "id": 8,
      "dimension": "JP",
      "question": "面对截止日期，你通常：",
      "options": [
        { "value": "J", "text": "提前规划并按计划完成" },
        { "value": "P", "text": "在压力下高效完成" }
      ]
    },
    {
      "id": 9,
      "dimension": "EI",
      "question": "在聚会中，你更愿意：",
      "options": [
        { "value": "E", "text": "认识新朋友，扩大社交圈" },
        { "value": "I", "text": "与熟悉的朋友深入交谈" }
      ]
    },
    {
      "id": 10,
      "dimension": "SN",
      "question": "你更重视：",
      "options": [
        { "value": "S", "text": "实际经验和传统做法" },
        { "value": "N", "text": "创新理念和未来趋势" }
      ]
    },
    {
      "id": 11,
      "dimension": "TF",
      "question": "在给他人反馈时，你倾向于：",
      "options": [
        { "value": "T", "text": "直接指出问题和改进建议" },
        { "value": "F", "text": "委婉表达，先肯定优点" }
      ]
    },
    {
      "id": 12,
      "dimension": "JP",
      "question": "你的工作环境偏好：",
      "options": [
        { "value": "J", "text": "井井有条，一切都各归其位" },
        { "value": "P", "text": "灵活开放，允许即兴发挥" }
      ]
    },
    {
      "id": 13,
      "dimension": "EI",
      "question": "在会议中，你通常：",
      "options": [
        { "value": "E", "text": "积极参与讨论，表达自己的观点" },
        { "value": "I", "text": "先倾听思考，再选择性地发言" }
      ]
    },
    {
      "id": 14,
      "dimension": "SN",
      "question": "你更擅长：",
      "options": [
        { "value": "S", "text": "处理具体细节和实际操作" },
        { "value": "N", "text": "发现模式和理论抽象" }
      ]
    },
    {
      "id": 15,
      "dimension": "TF",
      "question": "在做重要决定时，你更考虑：",
      "options": [
        { "value": "T", "text": "决定是否合理和有效" },
        { "value": "F", "text": "决定对他人有何影响" }
      ]
    },
    {
      "id": 16,
      "dimension": "JP",
      "question": "你的周末计划通常是：",
      "options": [
        { "value": "J", "text": "提前安排好活动和时间" },
        { "value": "P", "text": "看情况决定，保持灵活" }
      ]
    },
    {
      "id": 17,
      "dimension": "EI",
      "question": "在工作中，你偏好：",
      "options": [
        { "value": "E", "text": "团队合作，频繁交流" },
        { "value": "I", "text": "独立工作，专注思考" }
      ]
    },
    {
      "id": 18,
      "dimension": "SN",
      "question": "你更感兴趣的是：",
      "options": [
        { "value": "S", "text": "眼前的现实和具体事实" },
        { "value": "N", "text": "未来的可能性和抽象概念" }
      ]
    },
    {
      "id": 19,
      "dimension": "TF",
      "question": "面对他人的困境，你首先：",
      "options": [
        { "value": "T", "text": "分析问题原因和解决方案" },
        { "value": "F", "text": "表达同情和情感支持" }
      ]
    },
    {
      "id": 20,
      "dimension": "JP",
      "question": "你对待计划的态度是：",
      "options": [
        { "value": "J", "text": "喜欢制定计划并严格执行" },
        { "value": "P", "text": "计划只是参考，允许变化" }
      ]
    },
    {
      "id": 21,
      "dimension": "EI",
      "question": "在陌生环境中，你倾向于：",
      "options": [
        { "value": "E", "text": "主动破冰，建立联系" },
        { "value": "I", "text": "观察环境，谨慎行动" }
      ]
    },
    {
      "id": 22,
      "dimension": "SN",
      "question": "你更信任：",
      "options": [
        { "value": "S", "text": "经过验证的经验和数据" },
        { "value": "N", "text": "直觉判断和理论推演" }
      ]
    },
    {
      "id": 23,
      "dimension": "TF",
      "question": "在评价他人时，你更看重：",
      "options": [
        { "value": "T", "text": "能力和表现" },
        { "value": "F", "text": "品格和意图" }
      ]
    },
    {
      "id": 24,
      "dimension": "JP",
      "question": "面对多个任务时，你倾向于：",
      "options": [
        { "value": "J", "text": "按计划顺序逐一完成" },
        { "value": "P", "text": "根据情况灵活调整优先级" }
      ]
    },
    {
      "id": 25,
      "dimension": "EI",
      "question": "你的朋友圈通常是：",
      "options": [
        { "value": "E", "text": "广泛多样，经常结识新朋友" },
        { "value": "I", "text": "精简稳定，重视深层关系" }
      ]
    },
    {
      "id": 26,
      "dimension": "SN",
      "question": "在创意工作中，你偏好：",
      "options": [
        { "value": "S", "text": "基于现实的改进和优化" },
        { "value": "N", "text": "突破传统的创新和颠覆" }
      ]
    },
    {
      "id": 27,
      "dimension": "TF",
      "question": "面对批评时，你倾向于：",
      "options": [
        { "value": "T", "text": "分析批评内容，判断其合理性" },
        { "value": "F", "text": "关注批评方式和情感影响" }
      ]
    },
    {
      "id": 28,
      "dimension": "JP",
      "question": "你的决策风格是：",
      "options": [
        { "value": "J", "text": "快速决断，不喜欢拖延" },
        { "value": "P", "text": "收集信息，保持选择开放" }
      ]
    },
    {
      "id": 29,
      "dimension": "EI",
      "question": "在团队中，你更适合：",
      "options": [
        { "value": "E", "text": "协调沟通的角色" },
        { "value": "I", "text": "专业分析的角色" }
      ]
    },
    {
      "id": 30,
      "dimension": "SN",
      "question": "你更擅长记忆：",
      "options": [
        { "value": "S", "text": "具体的事实和细节" },
        { "value": "N", "text": "概念和整体印象" }
      ]
    },
    {
      "id": 31,
      "dimension": "TF",
      "question": "在人际交往中，你更重视：",
      "options": [
        { "value": "T", "text": "坦诚直接，避免误解" },
        { "value": "F", "text": "体贴周到，维护关系" }
      ]
    },
    {
      "id": 32,
      "dimension": "JP",
      "question": "面对变化时，你通常：",
      "options": [
        { "value": "J", "text": "希望提前通知，有时间适应" },
        { "value": "P", "text": "喜欢新鲜感，能够即兴应对" }
      ]
    },
    {
      "id": 33,
      "dimension": "EI",
      "question": "在公共场合发言时，你感到：",
      "options": [
        { "value": "E", "text": "自信从容，享受演讲" },
        { "value": "I", "text": "需要充分准备，感到压力" }
      ]
    },
    {
      "id": 34,
      "dimension": "SN",
      "question": "你更感兴趣的内容是：",
      "options": [
        { "value": "S", "text": "实用技巧和具体案例" },
        { "value": "N", "text": "理论框架和抽象思考" }
      ]
    },
    {
      "id": 35,
      "dimension": "TF",
      "question": "在团队合作中，你更看重：",
      "options": [
        { "value": "T", "text": "效率和结果" },
        { "value": "F", "text": "团队和谐与情感" }
      ]
    },
    {
      "id": 36,
      "dimension": "JP",
      "question": "你的思维方式是：",
      "options": [
        { "value": "J", "text": "结构化，喜欢条理清晰" },
        { "value": "P", "text": "联想式，跳跃性思维" }
      ]
    },
    {
      "id": 37,
      "dimension": "EI",
      "question": "在社交网络中，你倾向于：",
      "options": [
        { "value": "E", "text": "频繁互动，分享生活" },
        { "value": "I", "text": "精选分享，保持私密" }
      ]
    },
    {
      "id": 38,
      "dimension": "SN",
      "question": "面对复杂问题时，你首先：",
      "options": [
        { "value": "S", "text": "分析具体数据和现状" },
        { "value": "N", "text": "寻找底层模式和原理" }
      ]
    },
    {
      "id": 39,
      "dimension": "TF",
      "question": "在领导岗位上，你更倾向于：",
      "options": [
        { "value": "T", "text": "明确标准，严格考核" },
        { "value": "F", "text": "人文关怀，激励成长" }
      ]
    },
    {
      "id": 40,
      "dimension": "JP",
      "question": "你的生活态度是：",
      "options": [
        { "value": "J", "text": "目标导向，追求成就感" },
        { "value": "P", "text": "体验导向，享受过程" }
      ]
    },
    {
      "id": 41,
      "dimension": "EI",
      "question": "在学习新技能时，你偏好：",
      "options": [
        { "value": "E", "text": "与他人互动学习" },
        { "value": "I", "text": "独自研究和练习" }
      ]
    },
    {
      "id": 42,
      "dimension": "SN",
      "question": "你更相信：",
      "options": [
        { "value": "S", "text": "确凿的证据和过往经验" },
        { "value": "N", "text": "灵感和前瞻性判断" }
      ]
    },
    {
      "id": 43,
      "dimension": "TF",
      "question": "面对道德困境，你依据：",
      "options": [
        { "value": "T", "text": "普遍原则和逻辑推理" },
        { "value": "F", "text": "情感直觉和人际关系" }
      ]
    },
    {
      "id": 44,
      "dimension": "JP",
      "question": "你的工作节奏是：",
      "options": [
        { "value": "J", "text": "稳定持续，按时完成" },
        { "value": "P", "text": "起伏波动，冲刺完成" }
      ]
    },
    {
      "id": 45,
      "dimension": "EI",
      "question": "在休息时间，你更喜欢：",
      "options": [
        { "value": "E", "text": "与他人聚会和活动" },
        { "value": "I", "text": "独处放松和充电" }
      ]
    },
    {
      "id": 46,
      "dimension": "SN",
      "question": "你更擅长：",
      "options": [
        { "value": "S", "text": "务实执行和落地实施" },
        { "value": "N", "text": "概念设计和战略规划" }
      ]
    },
    {
      "id": 47,
      "dimension": "TF",
      "question": "在亲密关系中，你更重视：",
      "options": [
        { "value": "T", "text": "理性沟通和问题解决" },
        { "value": "F", "text": "情感连接和相互理解" }
      ]
    },
    {
      "id": 48,
      "dimension": "JP",
      "question": "面对不确定性时，你倾向于：",
      "options": [
        { "value": "J", "text": "感到不安，希望尽快确定" },
        { "value": "P", "text": "保持开放，等待更多信息" }
      ]
    },
    {
      "id": 49,
      "dimension": "EI",
      "question": "在网络交流中，你倾向于：",
      "options": [
        { "value": "E", "text": "频繁发言，主动联系" },
        { "value": "I", "text": "精选发言，被动回复" }
      ]
    },
    {
      "id": 50,
      "dimension": "SN",
      "question": "你更关注：",
      "options": [
        { "value": "S", "text": "当下现实和实际效用" },
        { "value": "N", "text": "长远愿景和潜在价值" }
      ]
    },
    {
      "id": 51,
      "dimension": "TF",
      "question": "在表达观点时，你更注重：",
      "options": [
        { "value": "T", "text": "准确性和逻辑性" },
        { "value": "F", "text": "表达方式和情感共鸣" }
      ]
    },
    {
      "id": 52,
      "dimension": "JP",
      "question": "你的决策偏好是：",
      "options": [
        { "value": "J", "text": "尽早决定，减少不确定性" },
        { "value": "P", "text": "延迟决定，保留灵活性" }
      ]
    },
    {
      "id": 53,
      "dimension": "EI",
      "question": "在公共活动中，你倾向于：",
      "options": [
        { "value": "E", "text": "参与组织和协调工作" },
        { "value": "I", "text": "承担具体执行或支持角色" }
      ]
    },
    {
      "id": 54,
      "dimension": "SN",
      "question": "阅读时，你更注意：",
      "options": [
        { "value": "S", "text": "具体信息和细节描述" },
        { "value": "N", "text": "主题思想和深层含义" }
      ]
    },
    {
      "id": 55,
      "dimension": "TF",
      "question": "在解决冲突时，你更倾向于：",
      "options": [
        { "value": "T", "text": "对事不对人，理性分析" },
        { "value": "F", "text": "先处理情绪，再解决问题" }
      ]
    },
    {
      "id": 56,
      "dimension": "JP",
      "question": "你的学习方式是：",
      "options": [
        { "value": "J", "text": "系统化学习，按部就班" },
        { "value": "P", "text": "探索式学习，跳跃式进展" }
      ]
    },
    {
      "id": 57,
      "dimension": "EI",
      "question": "在陌生城市，你会：",
      "options": [
        { "value": "E", "text": "向当地人咨询和交流" },
        { "value": "I", "text": "自己探索和观察" }
      ]
    },
    {
      "id": 58,
      "dimension": "SN",
      "question": "你更擅长：",
      "options": [
        { "value": "S", "text": "处理日常事务和实际问题" },
        { "value": "N", "text": "应对挑战和创新突破" }
      ]
    },
    {
      "id": 59,
      "dimension": "TF",
      "question": "在评价自己时，你更关注：",
      "options": [
        { "value": "T", "text": "能力和成就" },
        { "value": "F", "text": "品格和成长" }
      ]
    },
    {
      "id": 60,
      "dimension": "JP",
      "question": "你的生活哲学是：",
      "options": [
        { "value": "J", "text": "规划人生，按部就班实现目标" },
        { "value": "P", "text": "拥抱机遇，随遇而安体验人生" }
      ]
    }
  ]
};

class MBTITest {
    constructor() {
        this.questions = TEST_QUESTIONS.questions;
        this.currentQuestion = 0;
        this.answers = {};
        this.totalQuestions = this.questions.length;

        // DOM 元素
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.questionScreen = document.getElementById('question-screen');
        this.loadingScreen = document.getElementById('loading-screen');

        this.questionContent = document.getElementById('question-content');
        this.optionsContainer = document.getElementById('options-container');
        this.progressFill = document.getElementById('progress-fill');
        this.currentQuestionEl = document.getElementById('current-question');
        this.totalQuestionsEl = document.getElementById('total-questions');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.startTestBtn = document.getElementById('start-test-btn');

        this.init();
    }

    init() {
        // 设置总题目数
        if (this.totalQuestionsEl) {
            this.totalQuestionsEl.textContent = this.totalQuestions;
        }

        // 绑定事件
        this.bindEvents();

        // 加载之前保存的进度
        this.loadProgress();
    }

    bindEvents() {
        // 开始测试按钮
        this.startTestBtn?.addEventListener('click', () => this.startTest());

        // 上一题按钮
        this.prevBtn?.addEventListener('click', () => this.previousQuestion());

        // 下一题按钮
        this.nextBtn?.addEventListener('click', () => this.nextQuestion());
    }

    startTest() {
        // 如果有保存的进度，询问是否继续
        const savedAnswers = this.getSavedAnswers();
        if (savedAnswers && Object.keys(savedAnswers).length > 0) {
            const shouldContinue = confirm('检测到之前的测试进度，是否继续？\n\n点击"确定"继续上次测试，点击"取消"开始新测试。');
            if (shouldContinue) {
                this.answers = savedAnswers;
                this.currentQuestion = Object.keys(this.answers).length;
            } else {
                this.answers = {};
                this.currentQuestion = 0;
            }
        }

        this.showScreen('question');
        this.showQuestion();
    }

    showQuestion() {
        if (this.currentQuestion >= this.totalQuestions) {
            this.finishTest();
            return;
        }

        const question = this.questions[this.currentQuestion];

        // 更新进度
        this.updateProgress();

        // 显示问题内容
        this.questionContent.innerHTML = `
            <div class="question-number">问题 ${this.currentQuestion + 1}</div>
            <div class="question-text">${question.question}</div>
        `;

        // 显示选项
        this.optionsContainer.innerHTML = question.options.map((option, index) => `
            <div class="option-card" data-index="${index}" data-value="${option.value}">
                <div class="option-radio"></div>
                <div class="option-text">${option.text}</div>
            </div>
        `).join('');

        // 绑定选项点击事件
        const optionCards = this.optionsContainer.querySelectorAll('.option-card');
        optionCards.forEach(card => {
            card.addEventListener('click', () => this.selectOption(card));
        });

        // 恢复已选择的答案
        if (this.answers[this.currentQuestion]) {
            const selectedValue = this.answers[this.currentQuestion].value;
            const selectedCard = this.optionsContainer.querySelector(`[data-value="${selectedValue}"]`);
            if (selectedCard) {
                selectedCard.classList.add('selected');
                this.nextBtn.disabled = false;
            }
        }

        // 更新按钮状态
        this.prevBtn.disabled = this.currentQuestion === 0;
        this.nextBtn.disabled = !this.answers[this.currentQuestion];
        this.nextBtn.textContent = this.currentQuestion === this.totalQuestions - 1 ? '查看结果' : '下一题';
    }

    selectOption(card) {
        // 移除其他选项的选中状态
        const allCards = this.optionsContainer.querySelectorAll('.option-card');
        allCards.forEach(c => c.classList.remove('selected'));

        // 添加选中状态
        card.classList.add('selected');

        // 保存答案
        const question = this.questions[this.currentQuestion];
        const selectedValue = card.dataset.value;

        this.answers[this.currentQuestion] = {
            dimension: question.dimension,
            value: selectedValue,
            certainty: 1
        };

        // 保存进度
        this.saveProgress();

        // 启用下一题按钮
        this.nextBtn.disabled = false;
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.showQuestion();
        }
    }

    nextQuestion() {
        if (this.currentQuestion < this.totalQuestions - 1) {
            this.currentQuestion++;
            this.showQuestion();
        } else {
            this.finishTest();
        }
    }

    updateProgress() {
        const progress = ((this.currentQuestion + 1) / this.totalQuestions) * 100;
        this.progressFill.style.width = progress + '%';
        this.currentQuestionEl.textContent = this.currentQuestion + 1;
    }

    finishTest() {
        // 显示加载屏幕
        this.showScreen('loading');

        // 计算结果
        const result = this.calculateResult();

        // 清除保存的进度
        this.clearProgress();

        // 跳转到结果页面
        setTimeout(() => {
            window.location.href = `result.html?result=${result}`;
        }, 1500);
    }

    calculateResult() {
        const scores = {
            E: 0, I: 0,
            S: 0, N: 0,
            T: 0, F: 0,
            J: 0, P: 0
        };

        // 累计各维度得分
        Object.values(this.answers).forEach(answer => {
            const dimension = answer.dimension;
            const value = answer.value;

            if (dimension === 'EI') {
                if (value === 'E') scores.E++; else scores.I++;
            } else if (dimension === 'SN') {
                if (value === 'S') scores.S++; else scores.N++;
            } else if (dimension === 'TF') {
                if (value === 'T') scores.T++; else scores.F++;
            } else if (dimension === 'JP') {
                if (value === 'J') scores.J++; else scores.P++;
            }
        });

        // 确定每个维度的结果
        const type = [
            scores.E >= scores.I ? 'E' : 'I',
            scores.S >= scores.N ? 'S' : 'N',
            scores.T >= scores.F ? 'T' : 'F',
            scores.J >= scores.P ? 'J' : 'P'
        ].join('');

        // 计算动摇/坚决 (A/T)
        let certainty = 0;
        Object.values(this.answers).forEach(answer => {
            certainty += answer.certainty || 1;
        });
        const avgCertainty = certainty / Object.keys(this.answers).length;

        // 如果确定性较低，则为 T (动摇)
        const variant = avgCertainty < 0.7 ? 'T' : 'A';

        return type + '-' + variant;
    }

    showScreen(screenName) {
        this.welcomeScreen?.classList.remove('active');
        this.questionScreen?.classList.remove('active');
        this.loadingScreen?.classList.remove('active');

        switch (screenName) {
            case 'welcome':
                this.welcomeScreen?.classList.add('active');
                break;
            case 'question':
                this.questionScreen?.classList.add('active');
                break;
            case 'loading':
                this.loadingScreen?.classList.add('active');
                break;
        }
    }

    saveProgress() {
        try {
            localStorage.setItem('mbti_test_answers', JSON.stringify(this.answers));
            localStorage.setItem('mbti_test_current', this.currentQuestion.toString());
        } catch (e) {
            console.warn('保存进度失败:', e);
        }
    }

    loadProgress() {
        try {
            const savedAnswers = localStorage.getItem('mbti_test_answers');
            const savedCurrent = localStorage.getItem('mbti_test_current');

            if (savedAnswers) {
                this.answers = JSON.parse(savedAnswers);
            }
            if (savedCurrent) {
                this.currentQuestion = parseInt(savedCurrent, 10);
            }
        } catch (e) {
            console.warn('加载进度失败:', e);
        }
    }

    getSavedAnswers() {
        try {
            const saved = localStorage.getItem('mbti_test_answers');
            return saved ? JSON.parse(saved) : null;
        } catch (e) {
            return null;
        }
    }

    clearProgress() {
        try {
            localStorage.removeItem('mbti_test_answers');
            localStorage.removeItem('mbti_test_current');
        } catch (e) {
            console.warn('清除进度失败:', e);
        }
    }

    showError(message) {
        alert(message);
    }
}

// 初始化测试
document.addEventListener('DOMContentLoaded', () => {
    new MBTITest();
});
