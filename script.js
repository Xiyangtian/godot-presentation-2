// 课件系统核心功能
class CoursePlayer {
    constructor() {
        this.currentLesson = 1;
        this.currentPage = 1;
        this.currentStep = 0;
        this.stepContents = [];
        this.isStepMode = false;
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateUI();
        this.parseCurrentPageContent();
    }

    // 绑定事件
    bindEvents() {
        // 导航链接点击事件
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const lesson = parseInt(link.dataset.lesson);
                this.navigateToLesson(lesson);
            });
        });

        // 控制按钮事件
        document.getElementById('prev-btn').addEventListener('click', () => {
            this.previousPage();
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            this.nextPage();
        });

        // 键盘事件
        document.addEventListener('keydown', (e) => {
            this.handleKeyboard(e);
        });

        // 页面加载完成后的初始化
        window.addEventListener('load', () => {
            this.parseCurrentPageContent();
        });
    }

    // 键盘事件处理
    handleKeyboard(e) {
        switch(e.key) {
            case 'ArrowRight':
            case 'PageDown':
                e.preventDefault();
                this.nextPage();
                break;
            case 'ArrowLeft':
            case 'PageUp':
                e.preventDefault();
                this.previousPage();
                break;
            case ' ':
                e.preventDefault();
                this.handleSpaceKey();
                break;
            case 'Home':
                e.preventDefault();
                this.goToFirstPage();
                break;
            case 'End':
                e.preventDefault();
                this.goToLastPage();
                break;
        }
    }

    // 处理空格键
    handleSpaceKey() {
        console.log(`空格键按下 - 逐条模式: ${this.isStepMode}, 当前步骤: ${this.currentStep + 1} / ${this.stepContents.length}`);
        if (this.isStepMode && this.currentStep < this.stepContents.length - 1) {
            const hasNext = this.showNextStep();
            if (!hasNext) {
                // 如果已经是最后一步，则转到下一页
                setTimeout(() => {
                    this.nextPage();
                }, 500); // 延迟500ms再转页，让用户看到最后一步
            }
        } else {
            this.nextPage();
        }
    }

    // 解析当前页面内容
    parseCurrentPageContent() {
        const currentPageElement = this.getCurrentPageElement();
        if (!currentPageElement) return;

        const displayType = currentPageElement.dataset.displayType;
        this.isStepMode = displayType === '逐条';
        this.currentStep = 0;

        if (this.isStepMode) {
            // 查找逐步显示的内容
            this.stepContents = currentPageElement.querySelectorAll('.step-content');
            
            console.log(`逐条模式: 找到 ${this.stepContents.length} 个步骤`);
            console.log(`当前页面类型: ${displayType}`);
            
            if (this.stepContents.length > 0) {
                // 初始化时只显示第一个，其他的保持隐藏
                this.stepContents.forEach((content, index) => {
                    if (index === 0) {
                        content.classList.add('visible');
                        content.classList.remove('hidden');
                    }
                    // 保持其他内容隐藏，但不移除visible类（因为我们不隐藏之前的内容）
                });
            }
        } else {
            console.log(`一次性模式: ${displayType}`);
        }
    }

    // 显示下一步内容
    showNextStep() {
        console.log(`显示下一步: 当前步骤 ${this.currentStep + 1} / ${this.stepContents.length}`);
        if (this.currentStep < this.stepContents.length - 1) {
            // 不隐藏当前步骤，直接显示下一步骤
            this.currentStep++;
            this.stepContents[this.currentStep].classList.add('visible');
            this.stepContents[this.currentStep].classList.remove('hidden');
            
            console.log(`显示步骤 ${this.currentStep + 1}: ${this.stepContents[this.currentStep].textContent}`);
            
            return true; // 表示还有下一步
        }
        console.log('已经是最后一步');
        return false; // 表示已经是最后一步
    }

    // 导航到指定课程
    navigateToLesson(lessonNumber) {
        // 隐藏当前课程
        const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
        if (currentLessonElement) {
            currentLessonElement.classList.remove('active');
        }

        // 更新导航状态
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-lesson="${lessonNumber}"]`).classList.add('active');

        // 显示新课程
        this.currentLesson = lessonNumber;
        this.currentPage = 1;
        this.currentStep = 0;

        const newLessonElement = document.getElementById(`lesson${lessonNumber}`);
        if (newLessonElement) {
            newLessonElement.classList.add('active');
            
            // 显示第一页
            const pages = newLessonElement.querySelectorAll('.page');
            pages.forEach(page => page.classList.remove('active'));
            if (pages.length > 0) {
                pages[0].classList.add('active');
            }
        }

        this.updateUI();
        this.parseCurrentPageContent();
    }

    // 下一页
    nextPage() {
        const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
        const pages = currentLessonElement.querySelectorAll('.page');
        
        if (this.currentPage < pages.length) {
            // 隐藏当前页
            pages[this.currentPage - 1].classList.remove('active');
            
            // 显示下一页
            this.currentPage++;
            pages[this.currentPage - 1].classList.add('active');
            
            this.updateUI();
            this.parseCurrentPageContent();
        }
    }

    // 上一页
    previousPage() {
        if (this.currentPage > 1) {
            const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
            const pages = currentLessonElement.querySelectorAll('.page');
            
            // 隐藏当前页
            pages[this.currentPage - 1].classList.remove('active');
            
            // 显示上一页
            this.currentPage--;
            pages[this.currentPage - 1].classList.add('active');
            
            this.updateUI();
            this.parseCurrentPageContent();
        }
    }

    // 跳转到第一页
    goToFirstPage() {
        const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
        const pages = currentLessonElement.querySelectorAll('.page');
        
        if (pages.length > 0) {
            pages[this.currentPage - 1].classList.remove('active');
            this.currentPage = 1;
            pages[0].classList.add('active');
            
            this.updateUI();
            this.parseCurrentPageContent();
        }
    }

    // 跳转到最后页
    goToLastPage() {
        const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
        const pages = currentLessonElement.querySelectorAll('.page');
        
        if (pages.length > 0) {
            pages[this.currentPage - 1].classList.remove('active');
            this.currentPage = pages.length;
            pages[pages.length - 1].classList.add('active');
            
            this.updateUI();
            this.parseCurrentPageContent();
        }
    }

    // 获取当前页面元素
    getCurrentPageElement() {
        const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
        if (!currentLessonElement) return null;
        
        const pages = currentLessonElement.querySelectorAll('.page');
        return pages[this.currentPage - 1] || null;
    }

    // 更新UI状态
    updateUI() {
        // 更新课程标题
        const lessonTitles = {
            1: 'L1. Godot 4.4 课程介绍',
            2: 'L2. CharacterBody3D节点与脚本编程复习',
            3: 'L3. 预留课程3',
            4: 'L4. 预留课程4',
            5: 'L5. 预留课程5'
        };
        
        document.getElementById('current-lesson').textContent = lessonTitles[this.currentLesson];
        
        // 更新页面计数
        const currentLessonElement = document.getElementById(`lesson${this.currentLesson}`);
        const pages = currentLessonElement.querySelectorAll('.page');
        document.getElementById('current-page').textContent = `${this.currentPage} / ${pages.length}`;
        
        // 更新按钮状态
        document.getElementById('prev-btn').disabled = this.currentPage === 1;
        document.getElementById('next-btn').disabled = this.currentPage === pages.length;
    }

    // 添加内容到指定课程（用于动态添加内容）
    addContentToLesson(lessonNumber, pageNumber, content, displayType = '一次性') {
        const lessonElement = document.getElementById(`lesson${lessonNumber}`);
        if (!lessonElement) return false;
        
        let pageElement = lessonElement.querySelector(`[data-page="${pageNumber}"]`);
        if (!pageElement) {
            // 创建新页面
            pageElement = document.createElement('div');
            pageElement.className = 'page';
            pageElement.dataset.page = pageNumber;
            lessonElement.appendChild(pageElement);
        }
        
        if (displayType === '逐条') {
            // 将内容包装为逐步显示的元素
            const stepContent = document.createElement('div');
            stepContent.className = 'step-content';
            stepContent.innerHTML = content;
            pageElement.appendChild(stepContent);
        } else {
            pageElement.innerHTML += content;
        }
        
        return true;
    }
}

// 初始化课件系统
document.addEventListener('DOMContentLoaded', () => {
    window.coursePlayer = new CoursePlayer();
});

// 导出功能（可选）
function exportToPDF() {
    window.print();
}

// 全屏功能（可选）
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}