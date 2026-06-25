/**
 * 人格类型页面脚本
 */

class TypesFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.typeCards = document.querySelectorAll('.type-card');

        this.init();
    }

    init() {
        // 绑定筛选按钮事件
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => this.filterTypes(btn));
        });
    }

    filterTypes(activeBtn) {
        // 更新按钮状态
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');

        // 获取筛选组
        const group = activeBtn.dataset.group;

        // 筛选类型卡片
        this.typeCards.forEach(card => {
            const cardGroup = card.dataset.group;

            if (group === 'all' || cardGroup === group) {
                card.classList.remove('hidden');
                card.classList.add('fade-in');
            } else {
                card.classList.add('hidden');
                card.classList.remove('fade-in');
            }
        });

        // 移除动画类
        setTimeout(() => {
            this.typeCards.forEach(card => {
                card.classList.remove('fade-in');
            });
        }, 300);
    }
}

// 初始化筛选功能
document.addEventListener('DOMContentLoaded', () => {
    new TypesFilter();
});
