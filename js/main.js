/**
 * MBTI 人格测试网站 - 主脚本文件
 */

// 全局配置
const CONFIG = {
    // 动画速度（毫秒）
    animationDuration: 1000,
    // 数字滚动间隔（毫秒）
    counterInterval: 50
};

// 工具函数
const Utils = {
    // 数字动画
    animateNumber(element, target, duration = CONFIG.animationDuration) {
        const start = 0;
        const increment = target / (duration / CONFIG.counterInterval);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = this.formatNumber(target);
                clearInterval(timer);
            } else {
                element.textContent = this.formatNumber(Math.floor(current));
            }
        }, CONFIG.counterInterval);
    },

    // 格式化数字
    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    },

    // 获取随机数
    random(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // 本地存储
    saveToLocalStorage(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.warn('LocalStorage not available:', e);
        }
    },

    // 从本地存储读取
    getFromLocalStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.warn('LocalStorage not available:', e);
            return null;
        }
    },

    // 防抖函数
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// 导航栏功能
const Navigation = {
    init() {
        this.mobileToggle = document.querySelector('.nav-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navbar = document.querySelector('.navbar');

        this.bindEvents();
        this.handleScroll();
    },

    bindEvents() {
        // 移动端菜单切换
        if (this.mobileToggle) {
            this.mobileToggle.addEventListener('click', () => this.toggleMobileMenu());
        }

        // 滚动效果
        window.addEventListener('scroll', Utils.debounce(() => this.handleScroll(), 100));

        // 点击外部关闭菜单
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar') && this.navMenu?.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });
    },

    toggleMobileMenu() {
        this.navMenu?.classList.toggle('active');
    },

    closeMobileMenu() {
        this.navMenu?.classList.remove('active');
    },

    handleScroll() {
        const scrolled = window.scrollY > 50;
        this.navbar?.classList.toggle('scrolled', scrolled);
    }
};

// 统计数据功能
const Stats = {
    init() {
        this.todayElement = document.getElementById('stat-today');
        this.totalElement = document.getElementById('stat-total');

        if (this.todayElement && this.totalElement) {
            this.animateStats();
        }
    },

    animateStats() {
        // 使用 Intersection Observer 确保元素可见时才开始动画
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startAnimation();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(this.todayElement.parentElement);
    },

    startAnimation() {
        // 模拟数据（实际应用中从 API 获取）
        const todayCount = Utils.random(5000, 10000);
        const totalCount = 1550000000 + Utils.random(0, 100000);

        Utils.animateNumber(this.todayElement, todayCount);
        Utils.animateNumber(this.totalElement, totalCount);
    }
};

// 人格类型数据加载
const PersonalityTypes = {
    data: null,

    async load() {
        if (this.data) return this.data;

        try {
            const response = await fetch('/data/personality-types.json');
            this.data = await response.json();
            return this.data;
        } catch (error) {
            console.error('Failed to load personality types:', error);
            return null;
        }
    },

    getByCode(code) {
        if (!this.data) return null;

        for (const group of Object.values(this.data.types)) {
            if (group.types[code]) {
                return group.types[code];
            }
        }
        return null;
    },

    getAll() {
        return this.data?.types || null;
    }
};

// 测试功能
const PersonalityTest = {
    questions: [],
    answers: {},

    async init() {
        this.loadQuestions();
    },

    async loadQuestions() {
        // 从数据文件加载问题
        try {
            const response = await fetch('/data/test-questions.json');
            const data = await response.json();
            this.questions = data.questions;
        } catch (error) {
            console.error('Failed to load test questions:', error);
        }
    },

    setAnswer(questionId, answer) {
        this.answers[questionId] = answer;
    },

    calculateResult() {
        // 计算每个维度的得分
        const scores = {
            E: 0, I: 0,
            S: 0, N: 0,
            T: 0, F: 0,
            J: 0, P: 0
        };

        // 根据答案累计得分
        Object.values(this.answers).forEach(answer => {
            const dimension = answer.dimension;
            const value = answer.value;

            if (dimension === 'EI') {
                if (value === 'E') scores.E++;
                else scores.I++;
            } else if (dimension === 'SN') {
                if (value === 'S') scores.S++;
                else scores.N++;
            } else if (dimension === 'TF') {
                if (value === 'T') scores.T++;
                else scores.F++;
            } else if (dimension === 'JP') {
                if (value === 'J') scores.J++;
                else scores.P++;
            }
        });

        // 确定每个维度的结果
        const type = [
            scores.E >= scores.I ? 'E' : 'I',
            scores.S >= scores.N ? 'S' : 'N',
            scores.T >= scores.F ? 'T' : 'F',
            scores.J >= scores.P ? 'J' : 'P'
        ].join('');

        // 计算动摇/坚决（A/T）
        const variance = this.calculateVariance();
        const variant = variance > 0.3 ? 'T' : 'A';

        return type + '-' + variant;
    },

    calculateVariance() {
        // 计算答案的一致性
        const values = Object.values(this.answers).map(a => a.certainty);
        if (values.length === 0) return 0;

        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;

        return variance;
    },

    saveProgress() {
        Utils.saveToLocalStorage('mbti_test_answers', this.answers);
    },

    loadProgress() {
        const saved = Utils.getFromLocalStorage('mbti_test_answers');
        if (saved) {
            this.answers = saved;
        }
    },

    clearProgress() {
        this.answers = {};
        Utils.saveToLocalStorage('mbti_test_answers', {});
    }
};

// 页面初始化
const App = {
    init() {
        // 等待 DOM 加载完成
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initModules());
        } else {
            this.initModules();
        }
    },

    initModules() {
        Navigation.init();
        Stats.init();

        // 根据当前页面初始化相应模块
        const pageType = this.getPageType();
        switch (pageType) {
            case 'test':
                PersonalityTest.init();
                break;
            case 'types':
                PersonalityTypes.load();
                break;
            case 'result':
                this.initResultPage();
                break;
        }
    },

    getPageType() {
        const path = window.location.pathname;
        if (path.includes('/test.html')) return 'test';
        if (path.includes('/types/')) return 'type-detail';
        if (path.includes('/types.html')) return 'types';
        if (path.includes('/result.html')) return 'result';
        return 'home';
    },

    async initResultPage() {
        // 从 URL 参数获取结果
        const urlParams = new URLSearchParams(window.location.search);
        const result = urlParams.get('result');

        if (result) {
            const typeData = await PersonalityTypes.load();
            const personality = PersonalityTypes.getByCode(result.substring(0, 4));

            if (personality) {
                this.displayResult(result, personality);
            }
        }
    },

    displayResult(code, personality) {
        // 显示结果页面内容
        // 这将在后续实现
    }
};

// 启动应用
App.init();
