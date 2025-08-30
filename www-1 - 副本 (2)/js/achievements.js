// 竞赛荣誉页面专属JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initAchievementFilters();
    initAchievementGallery();
    initTimelineAnimation();
    initAwardCounter();
});

// 竞赛筛选功能
function initAchievementFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const achievementItems = document.querySelectorAll('.achievement-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // 更新活动按钮
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // 筛选项目
            achievementItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// 成就展示画廊
function initAchievementGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.createElement('div');
    modal.className = 'achievement-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <img class="modal-image" src="" alt="">
            <div class="modal-info">
                <h3 class="modal-title"></h3>
                <p class="modal-description"></p>
                <span class="modal-date"></span>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // 添加模态框样式
    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
        .achievement-modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.9);
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--bg-card);
            border-radius: 12px;
            padding: 30px;
            max-width: 600px;
            width: 90%;
            text-align: center;
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 30px;
            cursor: pointer;
            color: var(--text-secondary);
        }
        
        .modal-image {
            width: 100%;
            height: auto;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        
        .modal-title {
            font-family: 'Orbitron', monospace;
            color: var(--primary-color);
            margin-bottom: 10px;
        }
        
        .modal-description {
            color: var(--text-secondary);
            margin-bottom: 15px;
        }
        
        .modal-date {
            color: var(--accent-color);
            font-weight: 500;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(modalStyle);
    
    // 绑定点击事件
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h4').textContent;
            const description = this.querySelector('p').textContent;
            const date = this.querySelector('.achievement-date').textContent;
            
            modal.querySelector('.modal-image').src = img.src;
            modal.querySelector('.modal-title').textContent = title;
            modal.querySelector('.modal-description').textContent = description;
            modal.querySelector('.modal-date').textContent = date;
            
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });
    
    // 关闭模态框
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeModal();
    });
    
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// 时间线动画
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    timelineItems.forEach(item => observer.observe(item));
    
    // 添加时间线样式
    const timelineStyle = document.createElement('style');
    timelineStyle.textContent = `
        .timeline-item {
            opacity: 0;
            transform: translateX(-50px);
            transition: all 0.6s ease;
        }
        
        .timeline-item.animate {
            opacity: 1;
            transform: translateX(0);
        }
        
        .timeline-item:nth-child(even).animate {
            transform: translateX(0);
        }
    `;
    document.head.appendChild(timelineStyle);
}

// 奖项计数器
function initAwardCounter() {
    const awardCounters = document.querySelectorAll('.award-counter');
    
    const observerOptions = {
        threshold: 0.7
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const suffix = counter.getAttribute('data-suffix') || '';
                
                animateAwardCounter(counter, target, suffix);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    awardCounters.forEach(counter => observer.observe(counter));
    
    function animateAwardCounter(element, target, suffix) {
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 50));
        const duration = 2000;
        const stepTime = duration / Math.ceil(target / increment);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = current + suffix;
        }, stepTime);
    }
}

// 竞赛数据可视化
function initCompetitionChart() {
    // 检查是否引入Chart.js
    if (typeof Chart === 'undefined') return;
    
    const ctx = document.getElementById('competitionChart');
    if (!ctx) return;
    
    const chartData = {
        labels: ['2021', '2022', '2023', '2024'],
        datasets: [{
            label: 'ACM-ICPC',
            data: [5, 8, 12, 15],
            backgroundColor: 'rgba(0, 212, 255, 0.8)',
            borderColor: 'rgba(0, 212, 255, 1)',
            borderWidth: 2
        }, {
            label: '蓝桥杯',
            data: [8, 12, 18, 22],
            backgroundColor: 'rgba(255, 190, 11, 0.8)',
            borderColor: 'rgba(255, 190, 11, 1)',
            borderWidth: 2
        }, {
            label: '互联网+',
            data: [3, 6, 9, 11],
            backgroundColor: 'rgba(255, 0, 110, 0.8)',
            borderColor: 'rgba(255, 0, 110, 1)',
            borderWidth: 2
        }]
    };
    
    new Chart(ctx, {
        type: 'line',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#ffffff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#ffffff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    });
}

// 名人堂轮播
function initHallOfFameCarousel() {
    const carousel = document.querySelector('.fame-carousel');
    const items = document.querySelectorAll('.fame-item');
    
    if (!carousel || items.length === 0) return;
    
    let currentIndex = 0;
    const totalItems = items.length;
    
    function showSlide(index) {
        items.forEach(item => item.style.display = 'none');
        items[index].style.display = 'block';
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        showSlide(currentIndex);
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        showSlide(currentIndex);
    }
    
    // 创建导航按钮
    const prevBtn = document.createElement('button');
    const nextBtn = document.createElement('button');
    
    prevBtn.innerHTML = '‹';
    nextBtn.innerHTML = '›';
    
    prevBtn.className = 'carousel-btn carousel-prev';
    nextBtn.className = 'carousel-btn carousel-next';
    
    carousel.appendChild(prevBtn);
    carousel.appendChild(nextBtn);
    
    // 添加样式
    const carouselStyle = document.createElement('style');
    carouselStyle.textContent = `
        .fame-carousel {
            position: relative;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .carousel-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(0, 212, 255, 0.8);
            color: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
            transition: all 0.3s ease;
            z-index: 10;
        }
        
        .carousel-btn:hover {
            background: rgba(0, 212, 255, 1);
            transform: translateY(-50%) scale(1.1);
        }
        
        .carousel-prev {
            left: -50px;
        }
        
        .carousel-next {
            right: -50px;
        }
        
        @media (max-width: 768px) {
            .carousel-prev {
                left: 10px;
            }
            .carousel-next {
                right: 10px;
            }
        }
    `;
    document.head.appendChild(carouselStyle);
    
    // 绑定事件
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // 自动轮播
    setInterval(nextSlide, 5000);
    
    // 初始显示
    showSlide(0);
}

// 初始化图表和轮播
setTimeout(() => {
    initCompetitionChart();
    initHallOfFameCarousel();
}, 1000);