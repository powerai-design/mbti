/**
 * MBTI 结果页面脚本
 */

// 嵌入人格类型数据，避免 CORS 问题
const PERSONALITY_TYPES = {
  "types": {
    "analysts": {
      "name": "分析师",
      "color": "blue",
      "description": "富有想象力和战略性的思考者",
      "types": {
        "intj": {
          "code": "INTJ",
          "name": "建筑师",
          "englishName": "Architect",
          "variants": ["INTJ-A", "INTJ-T"],
          "description": "富有想象力和战略性的思考者，对一切事物都有 plan。",
          "strengths": ["战略思维", "高度专注", "独立自主", "理性分析"],
          "weaknesses": ["过度批判", "缺乏社交技巧", "完美主义"],
          "relationships": "在寻找智力相当且能理解他们复杂思想的伴侣",
          "careers": ["软件架构师", "科学家", "投资分析师", "大学教授"],
          "famousPeople": ["埃隆·马斯克", "艾萨克·牛顿", "尼古拉·特斯拉"]
        },
        "intp": {
          "code": "INTP",
          "name": "逻辑学家",
          "englishName": "Logician",
          "variants": ["INTP-A", "INTP-T"],
          "description": "具有创新精神的发明家，对知识有永不满足的渴望。",
          "strengths": ["逻辑分析", "创造性思维", "好奇心强", "开放包容"],
          "weaknesses": ["拖延症", "情感疏离", "缺乏耐心"],
          "relationships": "需要能够理解他们抽象思维和尊重独立性的伴侣",
          "careers": ["研究员", "程序员", "哲学家", "数学家"],
          "famousPeople": ["阿尔伯特·爱因斯坦", "查尔斯·达尔文", "勒内·笛卡尔"]
        },
        "entj": {
          "code": "ENTJ",
          "name": "指挥官",
          "englishName": "Commander",
          "variants": ["ENTJ-A", "ENTJ-T"],
          "description": "大胆、富有想象力和意志坚强的领导者，总能找到办法——或者创造办法。",
          "strengths": ["领导力强", "战略规划", "高效执行", "自信果断"],
          "weaknesses": ["过于强势", "缺乏耐心", "忽视情感"],
          "relationships": "在寻找能够支持和尊重他们事业的有能力伴侣",
          "careers": ["CEO", "管理咨询", "律师", "政治家"],
          "famousPeople": ["史蒂夫·乔布斯", "玛格丽特·撒切尔", "温斯顿·丘吉尔"]
        },
        "entp": {
          "code": "ENTP",
          "name": "辩论家",
          "englishName": "Debater",
          "variants": ["ENTP-A", "ENTP-T"],
          "description": "聪明好奇的思考者，无法抗拒智力挑战。",
          "strengths": ["思维敏捷", "创新思维", "善于辩论", "适应力强"],
          "weaknesses": ["注意力分散", "争议性强", "缺乏后续跟进"],
          "relationships": "需要能够跟上他们思维速度并参与智力讨论的伴侣",
          "careers": ["创业者", "咨询顾问", "记者", "辩论教练"],
          "famousPeople": ["马克·吐温", "本杰明·富兰克林", "汤姆·汉克斯"]
        }
      }
    },
    "diplomats": {
      "name": "外交家",
      "color": "purple",
      "description": "温柔而理想主义的守护者",
      "types": {
        "infj": {
          "code": "INFJ",
          "name": "提倡者",
          "englishName": "Advocate",
          "variants": ["INFJ-A", "INFJ-T"],
          "description": "安静而神秘，却非常鼓舞人心、孜孜不倦的理想主义者。",
          "strengths": ["富有洞察力", "同理心强", "有原则", "利他主义"],
          "weaknesses": ["过于敏感", "完美主义", "容易倦怠"],
          "relationships": "寻找深层次的灵魂连接，重视精神契合",
          "careers": ["心理咨询师", "作家", "非营利组织", "人力资源"],
          "famousPeople": ["甘地", "马丁·路德·金", "纳尔逊·曼德拉"]
        },
        "infp": {
          "code": "INFP",
          "name": "调停者",
          "englishName": "Mediator",
          "variants": ["INFP-A", "INFP-T"],
          "description": "诗意、善良和利他的人，总是热心于帮助公益事业。",
          "strengths": ["富有创造力", "真诚善良", "开放包容", "理想主义"],
          "weaknesses": ["过于理想化", "难以应对批评", "自我批评"],
          "relationships": "在寻找能够理解和欣赏他们真实内心世界的伴侣",
          "careers": ["艺术家", "作家", "心理咨询师", "社会工作者"],
          "famousPeople": ["莎士比亚", "J.R.R.托尔金", "约翰·列侬"]
        },
        "enfj": {
          "code": "ENFJ",
          "name": "主人公",
          "englishName": "Protagonist",
          "variants": ["ENFJ-A", "ENFJ-T"],
          "description": "充满魅力和鼓舞人心的领导者，能够迷住听众。",
          "strengths": ["魅力十足", "同理心强", "领导力", "组织能力"],
          "weaknesses": ["过度理想化", "缺乏自我关注", "过于敏感"],
          "relationships": "重视和谐关系，寻求能够共同成长的伴侣",
          "careers": ["教师", "人力资源", "非营利组织领导", "公关"],
          "famousPeople": ["奥普拉", "巴拉克·奥巴马", "玛雅·安杰洛"]
        },
        "enfp": {
          "code": "ENFP",
          "name": "竞选者",
          "englishName": "Campaigner",
          "variants": ["ENFP-A", "ENFP-T"],
          "description": "热情、有创造力和善于社交的自由精神，总是能找到微笑的理由。",
          "strengths": ["热情洋溢", "创造力强", "善于社交", "乐观积极"],
          "weaknesses": ["注意力分散", "难以专注", "过度思考"],
          "relationships": "在寻找能够分享情感和探索生活的伴侣",
          "careers": ["记者", "活动家", "创意总监", "心理咨询师"],
          "famousPeople": ["罗宾·威廉姆斯", "威尔·史密斯", "艾伦·德杰尼勒斯"]
        }
      }
    },
    "sentinels": {
      "name": "守护者",
      "color": "yellow",
      "description": "务实可靠的社会支柱",
      "types": {
        "istj": {
          "code": "ISTJ",
          "name": "物流师",
          "englishName": "Logistician",
          "variants": ["ISTJ-A", "ISTJ-T"],
          "description": "务实和实事求是的人，其可靠性不容置疑。",
          "strengths": ["诚实守信", "务实", "责任感强", "注重细节"],
          "weaknesses": ["固执己见", "缺乏灵活性", "社交冷漠"],
          "relationships": "重视稳定和承诺，寻找可靠的长期伴侣",
          "careers": ["会计师", "律师", "工程师", "公务员"],
          "famousPeople": ["乔治·华盛顿", "沃伦·巴菲特", "安格拉·默克尔"]
        },
        "isfj": {
          "code": "ISFJ",
          "name": "守卫者",
          "englishName": "Defender",
          "variants": ["ISFJ-A", "ISFJ-T"],
          "description": "非常专注和热情的保护者，随时准备捍卫所爱的人。",
          "strengths": ["支持性强", "可靠守信", "观察敏锐", "务实"],
          "weaknesses": ["过度谦逊", "难以拒绝", "过于敏感"],
          "relationships": "忠诚的伴侣，重视传统和稳定的家庭生活",
          "careers": ["护士", "教师", "社工", "行政人员"],
          "famousPeople": ["特蕾莎修女", "金·卡戴珊", "罗莎·帕克斯"]
        },
        "estj": {
          "code": "ESTJ",
          "name": "总经理",
          "englishName": "Executive",
          "variants": ["ESTJ-A", "ESTJ-T"],
          "description": "出色的管理者，在管理事物或人方面无人能及。",
          "strengths": ["组织能力强", "注重效率", "诚实直接", "自律"],
          "weaknesses": ["固执", "缺乏灵活性", "过于社会规范化"],
          "relationships": "重视传统角色，寻求稳定和有秩序的关系",
          "careers": ["公司高管", "军官", "法官", "项目经理"],
          "famousPeople": ["哈里·杜鲁门", "索尼娅·索托马约尔", "赫曼·凯恩"]
        },
        "esfj": {
          "code": "ESFJ",
          "name": "执政官",
          "englishName": "Consul",
          "variants": ["ESFJ-A", "ESFJ-T"],
          "description": "极其关心他人、善于社交和受欢迎的人，总是热心助人。",
          "strengths": ["社交能力强", "乐于助人", "责任感强", "忠诚"],
          "weaknesses": ["过分在意他人看法", "难以接受批评", "过于无私"],
          "relationships": "重视和谐关系，是关怀体贴的伴侣",
          "careers": ["教师", "公关", "事件策划", "医疗保健"],
          "famousPeople": ["泰勒·斯威夫特", "比尔·克林顿", "惠特尼·休斯顿"]
        }
      }
    },
    "explorers": {
      "name": "探险家",
      "color": "green",
      "description": "灵活大胆的实验家",
      "types": {
        "istp": {
          "code": "ISTP",
          "name": "鉴赏家",
          "englishName": "Virtuoso",
          "variants": ["ISTP-A", "ISTP-T"],
          "description": "大胆而务实的实验家，精通各种工具的使用。",
          "strengths": ["动手能力强", "适应力强", "理性分析", "问题解决"],
          "weaknesses": ["情感疏离", "缺乏承诺", "易冒险"],
          "relationships": "需要个人空间，寻找能尊重他们独立性的伴侣",
          "careers": ["工程师", "技工", "飞行员", "运动员"],
          "famousPeople": ["汤姆·克鲁斯", "布鲁斯·李", "老虎伍兹"]
        },
        "isfp": {
          "code": "ISFP",
          "name": "探险者",
          "englishName": "Adventurer",
          "variants": ["ISFP-A", "ISFP-T"],
          "description": "灵活迷人的艺术家，随时准备探索和体验新事物。",
          "strengths": ["富有创造力", "艺术天赋", "开放包容", "温和友善"],
          "weaknesses": ["缺乏长期规划", "过于敏感", "难以表达想法"],
          "relationships": "在寻找能够理解和欣赏他们艺术天分的伴侣",
          "careers": ["艺术家", "设计师", "时尚", "摄影师"],
          "famousPeople": ["迈克尔·杰克逊", "鲍勃·迪伦", "约翰尼·德普"]
        },
        "estp": {
          "code": "ESTP",
          "name": "企业家",
          "englishName": "Entrepreneur",
          "variants": ["ESTP-A", "ESTP-T"],
          "description": "聪明、精力充沛和非常敏锐的人，真正享受边缘生活。",
          "strengths": ["大胆", "精力充沛", "洞察力强", "务实"],
          "weaknesses": ["冲动", "缺乏耐心", "易冒险"],
          "relationships": "寻找能够一起冒险、享受生活的伴侣",
          "careers": ["销售", "企业家", "运动员", "股票交易员"],
          "famousPeople": ["唐纳德·特朗普", "麦当娜", "埃迪·墨菲"]
        },
        "esfp": {
          "code": "ESFP",
          "name": "表演者",
          "englishName": "Entertainer",
          "variants": ["ESFP-A", "ESFP-T"],
          "description": "自发、精力充沛和热情的人——在他们身边生活从不无聊。",
          "strengths": ["充满活力", "善于表演", "乐观", "善于社交"],
          "weaknesses": ["缺乏长远规划", "容易厌倦", "过于敏感"],
          "relationships": "在寻找能够一起享受生活、有乐趣的伴侣",
          "careers": ["演员", "模特", "活动策划", "销售"],
          "famousPeople": ["玛丽莲·梦露", "猫王", "贾斯汀·汀布莱克"]
        }
      }
    }
  }
};

class MBTIResult {
    constructor() {
        this.personalityData = PERSONALITY_TYPES;
        this.result = null;

        // DOM 元素
        this.loadingEl = document.getElementById('result-loading');
        this.contentEl = document.getElementById('result-content');

        this.typeCodeEl = document.getElementById('type-code');
        this.typeNameEl = document.getElementById('type-name');
        this.typeEnglishEl = document.getElementById('type-english');
        this.groupBadgeEl = document.getElementById('group-badge');

        this.descriptionEl = document.getElementById('type-description');
        this.dimensionsEl = document.getElementById('dimensions-analysis');
        this.strengthsListEl = document.getElementById('strengths-list');
        this.weaknessesListEl = document.getElementById('weaknesses-list');
        this.relationshipsTextEl = document.getElementById('relationships-text');
        this.careersListEl = document.getElementById('careers-list');
        this.famousPeopleEl = document.getElementById('famous-people');

        this.shareBtn = document.getElementById('share-btn');
        this.shareModal = document.getElementById('share-modal');
        this.shareUrlInput = document.getElementById('share-url');
        this.copyBtn = document.getElementById('copy-btn');
        this.modalClose = document.querySelector('.modal-close');

        this.init();
    }

    init() {
        // 从 URL 参数获取结果
        const urlParams = new URLSearchParams(window.location.search);
        this.result = urlParams.get('result');

        if (!this.result) {
            this.showError('未找到测试结果，请重新进行测试。');
            return;
        }

        // 显示结果
        this.displayResult();

        // 绑定事件
        this.bindEvents();
    }

    displayResult() {
        const typeCode = this.result.substring(0, 4);
        const personality = this.getPersonalityByCode(typeCode);

        if (!personality) {
            this.showError('未找到该人格类型的数据。');
            return;
        }

        // 隐藏加载状态，显示内容
        this.loadingEl.style.display = 'none';
        this.contentEl.style.display = 'block';

        // 基本信息
        this.typeCodeEl.textContent = this.result;
        this.typeNameEl.textContent = personality.name;
        this.typeEnglishEl.textContent = personality.englishName;

        // 设置群体徽章
        const groupInfo = this.getGroupInfo(typeCode);
        this.groupBadgeEl.textContent = groupInfo.emoji + ' ' + groupInfo.name;

        // 类型描述
        this.descriptionEl.textContent = personality.description;

        // 维度分析
        this.displayDimensions(typeCode);

        // 优势与弱点
        this.displayTraits(personality);

        // 关系建议
        this.relationshipsTextEl.textContent = personality.relationships;

        // 职业建议
        this.displayCareers(personality);

        // 知名人物
        this.displayFamousPeople(personality);
    }

    getPersonalityByCode(code) {
        if (!this.personalityData) return null;

        const codeLower = code.toLowerCase();

        for (const group of Object.values(this.personalityData.types)) {
            if (group.types[codeLower]) {
                return group.types[codeLower];
            }
        }

        return null;
    }

    getGroupInfo(typeCode) {
        const firstChar = typeCode.charAt(0);
        const thirdChar = typeCode.charAt(2);

        // 根据 MBTI 类型确定群体
        if (firstChar === 'I') {
            if (thirdChar === 'T') {
                return { name: '分析师', emoji: '🔵', color: 'blue' };
            } else {
                return { name: '外交家', emoji: '🟣', color: 'purple' };
            }
        } else {
            if (thirdChar === 'T') {
                return { name: '守护者', emoji: '🟡', color: 'yellow' };
            } else {
                return { name: '探险家', emoji: '🟢', color: 'green' };
            }
        }
    }

    displayDimensions(typeCode) {
        const dimensions = [
            { left: 'E', right: 'I', label: '外向 vs 内向' },
            { left: 'S', right: 'N', label: '实感 vs 直觉' },
            { left: 'T', right: 'F', label: '思考 vs 情感' },
            { left: 'J', right: 'P', label: '判断 vs 感知' }
        ];

        // 生成随机百分比（实际应用中应从测试数据计算）
        const percentages = [
            this.getRandomPercentage(),
            this.getRandomPercentage(),
            this.getRandomPercentage(),
            this.getRandomPercentage()
        ];

        this.dimensionsEl.innerHTML = dimensions.map((dim, index) => {
            const leftValue = typeCode[index];
            const rightValue = dim.left === leftValue ? dim.right : dim.left;
            const percentage = percentages[index];
            const isLeft = leftValue === dim.left;

            return `
                <div class="dimension-bar">
                    <div class="dimension-header">
                        <span class="dimension-label">${dim.label}</span>
                        <span class="dimension-percentage">${percentage}%</span>
                    </div>
                    <div class="bar-container">
                        <div class="bar-fill" style="width: ${percentage}%"></div>
                        <span class="bar-label-left">${dim.left}</span>
                        <span class="bar-label-right">${dim.right}</span>
                    </div>
                </div>
            `;
        }).join('');
    }

    getRandomPercentage() {
        // 生成 55-95 之间的随机百分比
        return Math.floor(Math.random() * 40) + 55;
    }

    displayTraits(personality) {
        // 优势
        this.strengthsListEl.innerHTML = personality.strengths
            ? personality.strengths.map(s => `<li>${s}</li>`).join('')
            : '<li>暂无数据</li>';

        // 弱点
        this.weaknessesListEl.innerHTML = personality.weaknesses
            ? personality.weaknesses.map(w => `<li>${w}</li>`).join('')
            : '<li>暂无数据</li>';
    }

    displayCareers(personality) {
        this.careersListEl.innerHTML = personality.careers
            ? personality.careers.map(c => `<span class="career-tag">${c}</span>`).join('')
            : '<span class="career-tag">暂无数据</span>';
    }

    displayFamousPeople(personality) {
        this.famousPeopleEl.innerHTML = personality.famousPeople
            ? personality.famousPeople.map(f => `<span class="famous-person">${f}</span>`).join('')
            : '<span class="famous-person">暂无数据</span>';
    }

    bindEvents() {
        // 分享按钮
        this.shareBtn?.addEventListener('click', () => this.openShareModal());

        // 关闭弹窗
        this.modalClose?.addEventListener('click', () => this.closeShareModal());

        // 复制链接
        this.copyBtn?.addEventListener('click', () => this.copyShareLink());

        // 点击弹窗外部关闭
        this.shareModal?.addEventListener('click', (e) => {
            if (e.target === this.shareModal) {
                this.closeShareModal();
            }
        });
    }

    openShareModal() {
        const shareUrl = window.location.href;
        this.shareUrlInput.value = shareUrl;
        this.shareModal.style.display = 'flex';
    }

    closeShareModal() {
        this.shareModal.style.display = 'none';
    }

    copyShareLink() {
        this.shareUrlInput.select();
        document.execCommand('copy');

        this.copyBtn.textContent = '已复制!';
        setTimeout(() => {
            this.copyBtn.textContent = '复制';
        }, 2000);
    }

    showError(message) {
        this.loadingEl.innerHTML = `
            <div style="text-align: center; padding: var(--spacing-3xl);">
                <div style="font-size: var(--font-size-3xl); margin-bottom: var(--spacing-md);">⚠️</div>
                <h2>${message}</h2>
                <a href="../index.html" class="btn btn-primary" style="margin-top: var(--spacing-lg);">返回首页</a>
            </div>
        `;
    }
}

// 初始化结果页面
document.addEventListener('DOMContentLoaded', () => {
    new MBTIResult();
});
