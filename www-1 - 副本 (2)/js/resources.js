// 学习资料页面专属JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initCategoryTabs();
    initResourceSearch();
    initDifficultyFilter();
    initStudyGroups();
    initFAQ();
    initDownloadTracking();
});

// 分类标签切换
function initCategoryTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const resourceSections = document.querySelectorAll('.resource-section');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetCategory = this.getAttribute('data-category');
            
            // 更新活动标签
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应分类
            resourceSections.forEach(section => {
                if (targetCategory === 'all' || section.getAttribute('data-category') === targetCategory) {
                    section.style.display = 'block';
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        section.style.opacity = '1';
                        section.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(-20px)';
                    setTimeout(() => {
                        section.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// 资源搜索功能
function initResourceSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '搜索学习资源...';
    searchInput.className = 'resource-search';
    
    const searchContainer = document.querySelector('.category-tabs');
    if (searchContainer) {
        searchContainer.appendChild(searchInput);
    }
    
    // 添加搜索样式
    const searchStyle = document.createElement('style');
    searchStyle.textContent = `
        .resource-search {
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            padding: var(--spacing-sm) var(--spacing-lg);
            border-radius: 25px;
            font-family: 'Orbitron', monospace;
            font-size: 0.9rem;
            width: 200px;
            transition: all 0.3s ease;
        }
        
        .resource-search:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
        }
        
        @media (max-width: 768px) {
            .resource-search {
                width: 100%;
                max-width: 300px;
                margin-top: var(--spacing-sm);
            }
        }
    `;
    document.head.appendChild(searchStyle);
    
    // 搜索功能
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const resourceItems = document.querySelectorAll('.resource-item');
        
        resourceItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            const tags = item.getAttribute('data-tags')?.toLowerCase() || '';
            
            if (title.includes(searchTerm) || description.includes(searchTerm) || tags.includes(searchTerm)) {
                item.style.display = 'block';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
}

// 难度筛选
function initDifficultyFilter() {
    const difficultyFilter = document.createElement('div');
    difficultyFilter.className = 'difficulty-filter';
    difficultyFilter.innerHTML = `
        <label>难度筛选：</label>
        <select class="difficulty-select">
            <option value="all">全部</option>
            <option value="初级">初级</option>
            <option value="中级">中级</option>
            <option value="高级">高级</option>
        </select>
    `;
    
    const searchContainer = document.querySelector('.category-tabs');
    if (searchContainer) {
        searchContainer.appendChild(difficultyFilter);
    }
    
    // 添加筛选样式
    const filterStyle = document.createElement('style');
    filterStyle.textContent = `
        .difficulty-filter {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
            margin-left: var(--spacing-md);
        }
        
        .difficulty-filter label {
            color: var(--text-secondary);
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .difficulty-select {
            background: var(--bg-card);
            border: 1px solid var(--border-color);
            color: var(--text-primary);
            padding: var(--spacing-sm) var(--spacing-md);
            border-radius: 20px;
            font-family: 'Orbitron', monospace;
            font-size: 0.9rem;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .difficulty-select:focus {
            outline: none;
            border-color: var(--primary-color);
        }
        
        @media (max-width: 768px) {
            .difficulty-filter {
                flex-direction: column;
                align-items: flex-start;
                margin-left: 0;
                margin-top: var(--spacing-sm);
            }
        }
    `;
    document.head.appendChild(filterStyle);
    
    // 筛选功能
    const select = difficultyFilter.querySelector('.difficulty-select');
    select.addEventListener('change', function() {
        const selectedDifficulty = this.value;
        const resourceItems = document.querySelectorAll('.resource-item');
        
        resourceItems.forEach(item => {
            const difficulty = item.querySelector('.difficulty').getAttribute('data-level');
            
            if (selectedDifficulty === 'all' || difficulty === selectedDifficulty) {
                item.style.display = 'block';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
}

// 学习小组功能
function initStudyGroups() {
    const joinButtons = document.querySelectorAll('.join-btn');
    
    joinButtons.forEach(button => {
        button.addEventListener('click', function() {
            const groupName = this.closest('.group-card').querySelector('h3').textContent;
            const modal = createJoinModal(groupName);
            document.body.appendChild(modal);
        });
    });
    
    function createJoinModal(groupName) {
        const modal = document.createElement('div');
        modal.className = 'join-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h3>加入 ${groupName}</h3>
                <form class="join-form">
                    <div class="form-group">
                        <label>姓名：</label>
                        <input type="text" name="name" required>
                    </div>
                    <div class="form-group">
                        <label>学号：</label>
                        <input type="text" name="studentId" required>
                    </div>
                    <div class="form-group">
                        <label>邮箱：</label>
                        <input type="email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label>基础水平：</label>
                        <select name="level" required>
                            <option value="">请选择</option>
                            <option value="beginner">初学者</option>
                            <option value="intermediate">中级</option>
                            <option value="advanced">高级</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>备注：</label>
                        <textarea name="notes" rows="3"></textarea>
                    </div>
                    <button type="submit" class="submit-btn">提交申请</button>
                </form>
            </div>
        `;
        
        // 添加模态框样式
        const modalStyle = document.createElement('style');
        modalStyle.textContent = `
            .join-modal {
                display: none;
                position: fixed;
                z-index: 1000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.8);
                animation: fadeIn 0.3s ease;
            }
            
            .modal-content {
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--bg-card);
                border: 1px solid var(--border-color);
                border-radius: 12px;
                padding: 30px;
                max-width: 400px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
            }
            
            .modal-close {
                position: absolute;
                top: 15px;
                right: 20px;
                font-size: 24px;
                cursor: pointer;
                color: var(--text-secondary);
            }
            
            .join-form {
                display: flex;
                flex-direction: column;
                gap: var(--spacing-md);
            }
            
            .form-group {
                display: flex;
                flex-direction: column;
                gap: var(--spacing-xs);
            }
            
            .form-group label {
                color: var(--text-primary);
                font-weight: 500;
                font-size: 0.9rem;
            }
            
            .form-group input,
            .form-group select,
            .form-group textarea {
                background: var(--bg-primary);
                border: 1px solid var(--border-color);
                color: var(--text-primary);
                padding: var(--spacing-sm);
                border-radius: 8px;
                font-family: inherit;
            }
            
            .form-group input:focus,
            .form-group select:focus,
            .form-group textarea:focus {
                outline: none;
                border-color: var(--primary-color);
            }
            
            .submit-btn {
                background: var(--gradient-primary);
                color: white;
                border: none;
                padding: var(--spacing-sm) var(--spacing-lg);
                border-radius: 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                font-weight: 500;
            }
            
            .submit-btn:hover {
                transform: translateY(-2px);
                box-shadow: var(--shadow-sm);
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(modalStyle);
        
        // 显示模态框
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // 绑定事件
        modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
        modal.addEventListener('click', function(e) {
            if (e.target === modal) closeModal(modal);
        });
        
        // 表单提交
        const form = modal.querySelector('.join-form');
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 模拟提交
            const submitBtn = this.querySelector('.submit-btn');
            submitBtn.textContent = '提交中...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('申请已提交！我们会尽快联系你。');
                closeModal(modal);
            }, 1500);
        });
        
        return modal;
    }
    
    function closeModal(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        modal.remove();
    }
}

// FAQ功能
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // 关闭所有其他项
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // 切换当前项
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// 下载追踪
function initDownloadTracking() {
    const downloadButtons = document.querySelectorAll('.download-btn');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const resourceName = this.closest('.resource-item').querySelector('h3').textContent;
            const downloadCount = this.querySelector('.downloads') || this.nextElementSibling;
            
            // 模拟下载
            this.textContent = '下载中...';
            this.disabled = true;
            
            setTimeout(() => {
                // 更新下载次数
                if (downloadCount && downloadCount.classList.contains('downloads')) {
                    let count = parseInt(downloadCount.textContent.match(/\d+/)[0]);
                    downloadCount.textContent = `${count + 1} 次下载`;
                }
                
                // 恢复按钮
                this.textContent = '下载资源';
                this.disabled = false;
                
                // 模拟下载文件
                const link = document.createElement('a');
                link.href = this.getAttribute('data-url') || '#';
                link.download = true;
                link.style.display = 'none';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }, 1000);
        });
    });
}

// 学习路径进度追踪
function initLearningPathProgress() {
    const pathCards = document.querySelectorAll('.path-card');
    
    pathCards.forEach(card => {
        const levels = card.querySelectorAll('.level');
        levels.forEach((level, index) => {
            level.addEventListener('click', function() {
                // 模拟标记完成
                const badge = this.querySelector('.level-badge');
                if (badge.style.background === 'rgb(0, 255, 0)') {
                    badge.style.background = 'var(--gradient-primary)';
                    badge.textContent = (index + 1).toString();
                } else {
                    badge.style.background = '#00ff00';
                    badge.textContent = '✓';
                }
            });
        });
    });
}

// 初始化学习路径
setTimeout(initLearningPathProgress, 1000);