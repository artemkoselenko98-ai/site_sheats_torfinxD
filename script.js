// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем анимацию к элементам
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.hero-text, .hero-browser, .game-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
});

// Анимация для кнопок
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-view').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    // Эффект волны при клике
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Анимация для game-item
document.querySelectorAll('.game-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
        this.style.boxShadow = '0 10px 30px rgba(138, 43, 226, 0.3)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
        this.style.boxShadow = 'none';
    });
});

// Анимация навбара при скролле
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.fa-bars');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            mobileMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
            }
        });
    }
});

// Анимация печатания для заголовка
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Запуск анимации печатания при загрузке
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-text h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Параллакс эффект для hero-section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    const heroContent = document.querySelector('.hero-content');
    
    if (heroSection && heroContent) {
        const speed = 0.5;
        heroContent.style.transform = `translateY(${scrolled * speed}px)`;
    }
});

// Анимация для навигационных ссылок
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.position = 'relative';
        this.style.paddingBottom = '2px';
        
        const underline = document.createElement('span');
        underline.style.position = 'absolute';
        underline.style.bottom = '0';
        underline.style.left = '0';
        underline.style.width = '0';
        underline.style.height = '2px';
        underline.style.background = 'linear-gradient(135deg, #8a2be2, #9370db)';
        underline.style.transition = 'width 0.3s ease';
        underline.classList.add('nav-underline');
        
        this.appendChild(underline);
        
        setTimeout(() => {
            underline.style.width = '100%';
        }, 10);
    });
    
    link.addEventListener('mouseleave', function() {
        const underline = this.querySelector('.nav-underline');
        if (underline) {
            underline.style.width = '0';
            setTimeout(() => {
                underline.remove();
            }, 300);
        }
    });
});

// Мобильное меню
const mobileMenuBtn = document.querySelector('.fa-bars');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
}

// Добавляем стили для ripple эффекта
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-links.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(10, 10, 10, 0.95);
        backdrop-filter: blur(10px);
        padding: 20px;
        border-top: 1px solid rgba(138, 43, 226, 0.3);
    }
    
    @media (max-width: 768px) {
        .nav-links {
            display: none;
        }
    }
`;

document.head.appendChild(style);

// Enhanced Search System
const searchInput = document.getElementById('searchInput');
const searchSuggestions = document.getElementById('searchSuggestions');
const gameCards = document.querySelectorAll('.game-card');

// Search suggestions data
const suggestions = [
    'Читы для Minecraft',
    'Ресурс-паки HD',
    'Aimbot',
    'Flight',
    'X-Ray',
    'Speed hack',
    'Shaders',
    'OptiFine',
    '3D модели',
    'KillAura'
];

// Initialize search functionality
if (searchInput && searchSuggestions) {
    let currentFocus = -1;

    searchInput.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        
        if (value.length > 0) {
            showSuggestions(value);
            filterGames(value);
        } else {
            hideSuggestions();
            resetGamesVisibility();
        }
    });

    searchInput.addEventListener('keydown', function(e) {
        const items = searchSuggestions.querySelectorAll('.suggestion-item');
        
        if (e.key === 'ArrowDown') {
            currentFocus++;
            addActive(items);
        } else if (e.key === 'ArrowUp') {
            currentFocus--;
            addActive(items);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (currentFocus > -1 && items[currentFocus]) {
                items[currentFocus].click();
            }
        } else if (e.key === 'Escape') {
            hideSuggestions();
        }
    });

    function showSuggestions(value) {
        searchSuggestions.innerHTML = '';
        searchSuggestions.classList.add('active');
        
        const filteredSuggestions = suggestions.filter(suggestion => 
            suggestion.toLowerCase().includes(value)
        ).slice(0, 5);
        
        filteredSuggestions.forEach((suggestion, index) => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.textContent = suggestion;
            item.addEventListener('click', () => {
                searchInput.value = suggestion;
                hideSuggestions();
                filterGames(suggestion);
            });
            searchSuggestions.appendChild(item);
        });
    }

    function hideSuggestions() {
        searchSuggestions.classList.remove('active');
        currentFocus = -1;
    }

    function addActive(items) {
        if (!items) return;
        removeActive(items);
        if (currentFocus >= items.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = items.length - 1;
        items[currentFocus].classList.add('active');
    }

    function removeActive(items) {
        items.forEach(item => item.classList.remove('active'));
    }
}

function filterGames(searchTerm) {
    const term = searchTerm.toLowerCase();
    
    gameCards.forEach(card => {
        const gameName = card.querySelector('h3').textContent.toLowerCase();
        const gameDescription = card.querySelector('p').textContent.toLowerCase();
        const features = Array.from(card.querySelectorAll('.feature')).map(f => f.textContent.toLowerCase());
        
        const matches = gameName.includes(term) || 
                       gameDescription.includes(term) || 
                       features.some(feature => feature.includes(term));
        
        if (matches) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

function resetGamesVisibility() {
    gameCards.forEach(card => {
        card.style.display = 'block';
        card.style.animation = 'fadeInUp 0.5s ease';
    });
}

// Enhanced Filter System
const categoryFilter = document.getElementById('categoryFilter');
const versionFilter = document.getElementById('versionFilter');
const sortFilter = document.getElementById('sortFilter');
const filterTags = document.querySelectorAll('.filter-tag');
const clearFiltersBtn = document.getElementById('clearFilters');

if (categoryFilter) {
    categoryFilter.addEventListener('change', applyFilters);
}

if (versionFilter) {
    versionFilter.addEventListener('change', applyFilters);
}

if (sortFilter) {
    sortFilter.addEventListener('change', applyFilters);
}

filterTags.forEach(tag => {
    tag.addEventListener('click', function() {
        this.classList.toggle('active');
        applyFilters();
    });
});

if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', clearAllFilters);
}

function applyFilters() {
    const category = categoryFilter ? categoryFilter.value : 'all';
    const version = versionFilter ? versionFilter.value : 'all';
    const sortBy = sortFilter ? sortFilter.value : 'popular';
    const activeTags = Array.from(filterTags).filter(tag => tag.classList.contains('active')).map(tag => tag.dataset.tag);
    
    // Filter by category, version, and tags
    gameCards.forEach(card => {
        const gameType = card.dataset.game;
        const categoryMatch = category === 'all' || gameType === category;
        
        // Filter by version
        const versionBadges = Array.from(card.querySelectorAll('.version-badge')).map(b => b.textContent);
        const versionMatch = version === 'all' || versionBadges.some(badge => badge.includes(version));
        
        // Filter by tags
        const features = Array.from(card.querySelectorAll('.feature')).map(f => f.textContent.toLowerCase());
        const tagMatch = activeTags.length === 0 || activeTags.some(tag => 
            features.some(feature => feature.toLowerCase().includes(tag.toLowerCase()))
        );
        
        if (categoryMatch && versionMatch && tagMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Sort visible cards
    sortGames(sortBy);
}

function sortGames(sortBy) {
    const visibleCards = Array.from(gameCards).filter(card => card.style.display !== 'none');
    const container = document.querySelector('.games-grid');
    
    visibleCards.sort((a, b) => {
        switch(sortBy) {
            case 'name':
                const nameA = a.querySelector('h3').textContent;
                const nameB = b.querySelector('h3').textContent;
                return nameA.localeCompare(nameB);
            case 'rating':
                const ratingA = parseFloat(a.querySelector('.rating-text').textContent);
                const ratingB = parseFloat(b.querySelector('.rating-text').textContent);
                return ratingB - ratingA;
            case 'newest':
                // For demo purposes, just reverse the order
                return -1;
            case 'popular':
            default:
                const downloadsA = parseInt(a.querySelector('.stat span').textContent.replace('k', '000'));
                const downloadsB = parseInt(b.querySelector('.stat span').textContent.replace('k', '000'));
                return downloadsB - downloadsA;
        }
    });
    
    // Re-append sorted cards
    visibleCards.forEach(card => container.appendChild(card));
}

function clearAllFilters() {
    if (categoryFilter) categoryFilter.value = 'all';
    if (versionFilter) versionFilter.value = 'all';
    if (sortFilter) sortFilter.value = 'popular';
    filterTags.forEach(tag => tag.classList.remove('active'));
    resetGamesVisibility();
}

// Favorite System
const favoriteButtons = document.querySelectorAll('.btn-favorite');

favoriteButtons.forEach(button => {
    button.addEventListener('click', function() {
        this.classList.toggle('active');
        const icon = this.querySelector('i');
        if (this.classList.contains('active')) {
            icon.className = 'fas fa-heart';
            showNotification('Добавлено в избранное', 'success');
        } else {
            icon.className = 'far fa-heart';
            showNotification('Удалено из избранного', 'info');
        }
    });
});

// Click outside to close suggestions
document.addEventListener('click', function(e) {
    if (searchInput && searchSuggestions && !searchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
        hideSuggestions();
    }
});

// Analytics tracking (simulation)
function trackEvent(action, category, label) {
    console.log('Analytics Event:', { action, category, label });
    
    // In real implementation, this would send to Google Analytics or similar
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Track interactions
document.querySelectorAll('.btn-game').forEach(button => {
    button.addEventListener('click', function() {
        const gameName = this.closest('.game-card').querySelector('h3').textContent;
        trackEvent('download', 'game', gameName);
    });
});

favoriteButtons.forEach(button => {
    button.addEventListener('click', function() {
        const gameName = this.closest('.game-card').querySelector('h3').textContent;
        const action = this.classList.contains('active') ? 'favorite_add' : 'favorite_remove';
        trackEvent(action, 'game', gameName);
    });
});

if (searchInput) {
    searchInput.addEventListener('input', function() {
        if (this.value.length > 2) {
            trackEvent('search', 'interaction', this.value);
        }
    });
}

// Heat map tracking (simulation)
document.addEventListener('click', function(e) {
    const x = e.clientX;
    const y = e.clientY;
    const element = e.target;
    const elementInfo = {
        tag: element.tagName,
        class: element.className,
        id: element.id
    };
    
    console.log('Click Heat Map:', { x, y, element: elementInfo });
});

// Performance monitoring
function logPerformance() {
    if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log('Page Load Time:', loadTime + 'ms');
        
        // Track performance metrics
        trackEvent('page_load', 'performance', loadTime);
    }
}

// Log performance when page loads
window.addEventListener('load', logPerformance);

// UX Enhancements - Tooltips and Hotkeys
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[title]');
    
    tooltipElements.forEach(element => {
        const title = element.getAttribute('title');
        element.removeAttribute('title');
        
        element.addEventListener('mouseenter', function(e) {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = title;
            document.body.appendChild(tooltip);
            
            const rect = element.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            setTimeout(() => tooltip.classList.add('show'), 10);
        });
        
        element.addEventListener('mouseleave', function() {
            const tooltip = document.querySelector('.tooltip');
            if (tooltip) {
                tooltip.classList.remove('show');
                setTimeout(() => tooltip.remove(), 300);
            }
        });
    });
}

// Hotkeys system
function initHotkeys() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
        
        // Escape to clear search
        if (e.key === 'Escape' && searchInput && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.blur();
            resetGamesVisibility();
            hideSuggestions();
        }
        
        // Ctrl/Cmd + / to show help
        if ((e.ctrlKey || e.metaKey) && e.key === '/') {
            e.preventDefault();
            showHelpModal();
        }
        
        // Number keys for quick filter
        if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT') {
            const tagIndex = parseInt(e.key) - 1;
            const tags = document.querySelectorAll('.filter-tag');
            if (tags[tagIndex]) {
                tags[tagIndex].click();
            }
        }
    });
}

// Help Modal
function showHelpModal() {
    const modal = document.createElement('div');
    modal.className = 'help-modal';
    modal.innerHTML = `
        <div class="help-overlay">
            <div class="help-content">
                <div class="help-header">
                    <h3>Горячие клавиши</h3>
                    <button class="help-close">&times;</button>
                </div>
                <div class="help-body">
                    <div class="shortcut-item">
                        <kbd>Ctrl</kbd> + <kbd>K</kbd>
                        <span>Фокус на поиске</span>
                    </div>
                    <div class="shortcut-item">
                        <kbd>Escape</kbd>
                        <span>Очистить поиск</span>
                    </div>
                    <div class="shortcut-item">
                        <kbd>Ctrl</kbd> + <kbd>/</kbd>
                        <span>Показать справку</span>
                    </div>
                    <div class="shortcut-item">
                        <kbd>1</kbd> - <kbd>6</kbd>
                        <span>Быстрый фильтр по тегам</span>
                    </div>
                    <div class="shortcut-item">
                        <kbd>↑</kbd> <kbd>↓</kbd>
                        <span>Навигация по подсказкам</span>
                    </div>
                    <div class="shortcut-item">
                        <kbd>Enter</kbd>
                        <span>Выбрать подсказку</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close handlers
    modal.querySelector('.help-close').addEventListener('click', () => modal.remove());
    modal.querySelector('.help-overlay').addEventListener('click', (e) => {
        if (e.target === modal.querySelector('.help-overlay')) {
            modal.remove();
        }
    });
    
    // Auto-close on escape
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            modal.remove();
            document.removeEventListener('keydown', escapeHandler);
        }
    };
    document.addEventListener('keydown', escapeHandler);
}

// Progress indicators for downloads
function showDownloadProgress(gameName) {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'download-progress';
    progressContainer.innerHTML = `
        <div class="progress-header">
            <span>Скачивание ${gameName}...</span>
            <button class="progress-close">&times;</button>
        </div>
        <div class="progress-bar">
            <div class="progress-fill"></div>
        </div>
        <div class="progress-text">0%</div>
    `;
    
    document.body.appendChild(progressContainer);
    
    let progress = 0;
    const progressFill = progressContainer.querySelector('.progress-fill');
    const progressText = progressContainer.querySelector('.progress-text');
    
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            setTimeout(() => {
                progressContainer.classList.add('complete');
                progressText.textContent = 'Завершено!';
                
                setTimeout(() => {
                    progressContainer.remove();
                }, 2000);
            }, 500);
        }
        
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '%';
    }, 200);
    
    // Close handler
    progressContainer.querySelector('.progress-close').addEventListener('click', () => {
        clearInterval(interval);
        progressContainer.remove();
    });
}

// Context menu for game cards
function initContextMenu() {
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        card.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            
            // Remove existing context menu
            const existingMenu = document.querySelector('.context-menu');
            if (existingMenu) existingMenu.remove();
            
            const gameName = card.querySelector('h3').textContent;
            const menu = document.createElement('div');
            menu.className = 'context-menu';
            menu.innerHTML = `
                <div class="context-item" data-action="copy">Копировать название</div>
                <div class="context-item" data-action="share">Поделиться</div>
                <div class="context-item" data-action="details">Подробнее</div>
                <div class="context-separator"></div>
                <div class="context-item" data-action="favorite">Добавить в избранное</div>
            `;
            
            menu.style.left = e.pageX + 'px';
            menu.style.top = e.pageY + 'px';
            
            document.body.appendChild(menu);
            
            // Handle menu clicks
            menu.addEventListener('click', function(e) {
                const action = e.target.dataset.action;
                if (action) {
                    handleContextMenuAction(action, gameName, card);
                    menu.remove();
                }
            });
            
            // Remove menu on click outside
            setTimeout(() => {
                document.addEventListener('click', function removeMenu() {
                    menu.remove();
                    document.removeEventListener('click', removeMenu);
                });
            }, 100);
        });
    });
}

function handleContextMenuAction(action, gameName, card) {
    switch(action) {
        case 'copy':
            navigator.clipboard.writeText(gameName);
            showNotification('Название скопировано', 'success');
            break;
        case 'share':
            if (navigator.share) {
                navigator.share({
                    title: gameName,
                    text: `Посмотри этот ${gameName} на Torfcheats!`,
                    url: window.location.href
                });
            } else {
                navigator.clipboard.writeText(window.location.href);
                showNotification('Ссылка скопирована', 'success');
            }
            break;
        case 'details':
            card.querySelector('.btn-game').click();
            break;
        case 'favorite':
            card.querySelector('.btn-favorite').click();
            break;
    }
}

// Notification System
class NotificationSystem {
    constructor() {
        this.container = null;
        this.notifications = [];
        this.maxNotifications = 5;
        this.init();
    }

    init() {
        this.container = document.createElement('div');
        this.container.className = 'notification-container';
        document.body.appendChild(this.container);
        
        this.addStyles();
    }

    addStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .notification-container {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10000;
                display: flex;
                flex-direction: column;
                gap: 10px;
                pointer-events: none;
            }

            .notification {
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 12px;
                padding: 16px;
                min-width: 300px;
                max-width: 400px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                pointer-events: all;
                transform: translateX(100%);
                opacity: 0;
                transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            }

            .notification.show {
                transform: translateX(0);
                opacity: 1;
            }

            .notification.hide {
                transform: translateX(100%);
                opacity: 0;
            }

            .notification-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 8px;
            }

            .notification-title {
                font-weight: 600;
                color: #ffffff;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .notification-close {
                background: none;
                border: none;
                color: #b8b8b8;
                cursor: pointer;
                font-size: 18px;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 4px;
                transition: all 0.2s ease;
            }

            .notification-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .notification-message {
                color: #b8b8b8;
                font-size: 14px;
                line-height: 1.4;
            }

            .notification.success {
                border-color: rgba(39, 201, 63, 0.3);
            }

            .notification.success .notification-title {
                color: #27c93f;
            }

            .notification.error {
                border-color: rgba(255, 59, 48, 0.3);
            }

            .notification.error .notification-title {
                color: #ff3b30;
            }

            .notification.warning {
                border-color: rgba(255, 149, 0, 0.3);
            }

            .notification.warning .notification-title {
                color: #ff9500;
            }

            .notification.info {
                border-color: rgba(0, 122, 255, 0.3);
            }

            .notification.info .notification-title {
                color: #007aff;
            }

            .notification-progress {
                height: 3px;
                background: rgba(138, 43, 226, 0.2);
                border-radius: 2px;
                margin-top: 12px;
                overflow: hidden;
            }

            .notification-progress-fill {
                height: 100%;
                background: linear-gradient(135deg, #8a2be2, #9370db);
                border-radius: 2px;
                width: 100%;
                transform-origin: left;
                animation: notification-progress 5s linear forwards;
            }

            @keyframes notification-progress {
                to {
                    transform: scaleX(0);
                }
            }

            .notification-actions {
                display: flex;
                gap: 8px;
                margin-top: 12px;
            }

            .notification-btn {
                padding: 6px 12px;
                border: none;
                border-radius: 6px;
                font-size: 12px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .notification-btn-primary {
                background: linear-gradient(135deg, #8a2be2, #9370db);
                color: white;
            }

            .notification-btn-primary:hover {
                transform: translateY(-1px);
                box-shadow: 0 4px 12px rgba(138, 43, 226, 0.3);
            }

            .notification-btn-secondary {
                background: rgba(138, 43, 226, 0.1);
                color: #8a2be2;
                border: 1px solid rgba(138, 43, 226, 0.3);
            }

            .notification-btn-secondary:hover {
                background: rgba(138, 43, 226, 0.2);
            }

            @media (max-width: 768px) {
                .notification-container {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                }

                .notification {
                    min-width: auto;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(styles);
    }

    show(message, type = 'info', title = null, duration = 5000, actions = []) {
        const id = Date.now();
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.dataset.id = id;

        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        const defaultTitles = {
            success: 'Успешно',
            error: 'Ошибка',
            warning: 'Предупреждение',
            info: 'Информация'
        };

        notification.innerHTML = `
            <div class="notification-header">
                <div class="notification-title">
                    <i class="${iconMap[type]}"></i>
                    ${title || defaultTitles[type]}
                </div>
                <button class="notification-close">&times;</button>
            </div>
            <div class="notification-message">${message}</div>
            ${duration > 0 ? '<div class="notification-progress"><div class="notification-progress-fill"></div></div>' : ''}
            ${actions.length > 0 ? `
                <div class="notification-actions">
                    ${actions.map(action => `
                        <button class="notification-btn ${action.primary ? 'notification-btn-primary' : 'notification-btn-secondary'}" 
                                data-action="${action.id}">
                            ${action.text}
                        </button>
                    `).join('')}
                </div>
            ` : ''}
        `;

        this.container.appendChild(notification);

        // Add to notifications array
        this.notifications.push({ id, element: notification });

        // Limit number of notifications
        if (this.notifications.length > this.maxNotifications) {
            const oldest = this.notifications.shift();
            this.hide(oldest.id);
        }

        // Show animation
        setTimeout(() => notification.classList.add('show'), 10);

        // Close button handler
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.hide(id);
        });

        // Action buttons handlers
        actions.forEach(action => {
            const btn = notification.querySelector(`[data-action="${action.id}"]`);
            if (btn && action.handler) {
                btn.addEventListener('click', () => {
                    action.handler();
                    this.hide(id);
                });
            }
        });

        // Auto-hide
        if (duration > 0) {
            setTimeout(() => this.hide(id), duration);
        }

        return id;
    }

    hide(id) {
        const notificationIndex = this.notifications.findIndex(n => n.id === id);
        if (notificationIndex === -1) return;

        const notification = this.notifications[notificationIndex];
        notification.element.classList.add('hide');

        setTimeout(() => {
            if (notification.element.parentNode) {
                notification.element.remove();
            }
            this.notifications.splice(notificationIndex, 1);
        }, 300);
    }

    clear() {
        this.notifications.forEach(notification => {
            this.hide(notification.id);
        });
    }

    // Convenience methods
    success(message, title = null, duration = 5000) {
        return this.show(message, 'success', title, duration);
    }

    error(message, title = null, duration = 5000) {
        return this.show(message, 'error', title, duration);
    }

    warning(message, title = null, duration = 5000) {
        return this.show(message, 'warning', title, duration);
    }

    info(message, title = null, duration = 5000) {
        return this.show(message, 'info', title, duration);
    }

    confirm(message, title = null, onConfirm = null, onCancel = null) {
        const actions = [
            { id: 'cancel', text: 'Отмена', handler: onCancel },
            { id: 'confirm', text: 'Подтвердить', primary: true, handler: onConfirm }
        ];
        return this.show(message, 'warning', title, 0, actions);
    }
}

// Video Player System
class VideoPlayer {
    constructor() {
        this.videos = {
            demo1: {
                title: 'Универсальные читы - Демонстрация',
                src: 'https://www.w3schools.com/html/mov_bbb.mp4',
                views: '1.2k',
                likes: 45,
                description: 'Полная демонстрация работы наших универсальных читов. Показаны все основные функции: Aimbot, Wallhack, ESP, TriggerBot и другие.'
            },
            demo2: {
                title: 'Моды и дополнения - Превью',
                src: 'https://www.w3schools.com/html/mov_bbb.mp4',
                views: '856',
                likes: 32,
                description: 'Обзор наших модов и дополнений для различных игр. Улучшенная графика, новые функции и оптимизация.'
            }
        };
        this.currentVideo = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addVideoStyles();
    }

    setupEventListeners() {
        // Play buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.play-btn')) {
                const videoPreview = e.target.closest('.video-preview');
                const videoId = videoPreview.dataset.video;
                this.playVideo(videoId);
            }
        });

        // Modal controls
        document.querySelector('.video-close')?.addEventListener('click', () => {
            this.closeVideo();
        });

        document.querySelector('.video-overlay')?.addEventListener('click', () => {
            this.closeVideo();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentVideo) {
                this.closeVideo();
            }
        });
    }

    playVideo(videoId) {
        const video = this.videos[videoId];
        if (!video) return;

        this.currentVideo = videoId;
        const modal = document.getElementById('videoModal');
        const player = document.getElementById('videoPlayer');
        
        // Update video info
        document.getElementById('videoTitle').textContent = video.title;
        document.getElementById('videoViews').textContent = video.views;
        document.getElementById('videoLikes').textContent = video.likes;
        document.getElementById('videoDescription').textContent = video.description;
        
        // Set video source
        player.src = video.src;
        
        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Play video
        player.play().catch(e => {
            console.log('Auto-play prevented:', e);
        });

        // Track video view
        this.trackVideoView(videoId);
    }

    closeVideo() {
        const modal = document.getElementById('videoModal');
        const player = document.getElementById('videoPlayer');
        
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Stop video
        player.pause();
        player.currentTime = 0;
        
        this.currentVideo = null;
    }

    trackVideoView(videoId) {
        // Increment view count
        if (this.videos[videoId]) {
            const currentViews = parseInt(this.videos[videoId].views);
            this.videos[videoId].views = this.formatNumber(currentViews + 1);
        }

        // Analytics tracking
        if (typeof trackEvent === 'function') {
            trackEvent('video_play', 'engagement', videoId);
        }
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    addVideoStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .video-preview {
                position: relative;
                cursor: pointer;
                overflow: hidden;
                border-radius: 10px;
            }

            .video-preview img {
                width: 100%;
                height: 200px;
                object-fit: cover;
                transition: transform 0.3s ease;
            }

            .video-preview:hover img {
                transform: scale(1.05);
            }

            .video-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            }

            .video-preview:hover .video-overlay {
                opacity: 1;
            }

            .play-btn {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: rgba(138, 43, 226, 0.9);
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
                margin-bottom: 10px;
            }

            .play-btn:hover {
                background: #8a2be2;
                transform: scale(1.1);
            }

            .video-duration {
                position: absolute;
                bottom: 10px;
                right: 10px;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 500;
            }

            .video-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: none;
                align-items: center;
                justify-content: center;
            }

            .video-modal.active {
                display: flex;
            }

            .video-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
            }

            .video-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                max-width: 900px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .video-header {
                padding: 20px;
                border-bottom: 1px solid rgba(138, 43, 226, 0.2);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .video-header h3 {
                color: white;
                margin: 0;
                font-size: 20px;
            }

            .video-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 40px;
                height: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .video-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .video-player {
                position: relative;
                padding-bottom: 56.25%; /* 16:9 aspect ratio */
                height: 0;
                overflow: hidden;
                background: #000;
            }

            .video-player video {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                object-fit: contain;
            }

            .video-info {
                padding: 20px;
            }

            .video-stats {
                display: flex;
                gap: 20px;
                margin-bottom: 15px;
            }

            .video-stat {
                color: #b8b8b8;
                font-size: 14px;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .video-description {
                color: #b8b8b8;
                line-height: 1.6;
            }

            @media (max-width: 768px) {
                .video-content {
                    margin: 20px;
                    width: calc(100% - 40px);
                }

                .video-header {
                    padding: 15px;
                }

                .video-header h3 {
                    font-size: 18px;
                }

                .video-info {
                    padding: 15px;
                }

                .video-stats {
                    flex-direction: column;
                    gap: 10px;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// API Integration System
class APIManager {
    constructor() {
        this.baseURL = 'https://api.torfcheats.com';
        this.endpoints = {
            updates: '/updates',
            cheats: '/cheats',
            versions: '/versions',
            stats: '/stats',
            notifications: '/notifications'
        };
        this.cache = new Map();
        this.init();
    }

    init() {
        this.setupAutoUpdate();
        this.checkForUpdates();
        this.setupNotificationSystem();
    }

    setupAutoUpdate() {
        // Check for updates every 30 minutes
        setInterval(() => {
            this.checkForUpdates();
        }, 30 * 60 * 1000);

        // Check for critical updates every 5 minutes
        setInterval(() => {
            this.checkCriticalUpdates();
        }, 5 * 60 * 1000);
    }

    async checkForUpdates() {
        try {
            const response = await this.fetchData('updates');
            const updates = response.updates || [];
            
            updates.forEach(update => {
                if (!this.isUpdateSeen(update.id)) {
                    this.showUpdateNotification(update);
                    this.markUpdateAsSeen(update.id);
                }
            });

            // Update version info
            this.updateVersionInfo(response.versions);
        } catch (error) {
            console.log('Update check failed:', error);
        }
    }

    async checkCriticalUpdates() {
        try {
            const response = await this.fetchData('updates', { type: 'critical' });
            const criticalUpdates = response.updates || [];
            
            criticalUpdates.forEach(update => {
                if (!this.isUpdateSeen(update.id)) {
                    this.showCriticalUpdateNotification(update);
                    this.markUpdateAsSeen(update.id);
                }
            });
        } catch (error) {
            console.log('Critical update check failed:', error);
        }
    }

    async fetchData(endpoint, params = {}) {
        const cacheKey = `${endpoint}_${JSON.stringify(params)}`;
        
        // Check cache first
        if (this.cache.has(cacheKey)) {
            const cached = this.cache.get(cacheKey);
            if (Date.now() - cached.timestamp < 5 * 60 * 1000) { // 5 minutes cache
                return cached.data;
            }
        }

        try {
            // Simulate API call (replace with actual API)
            const data = await this.simulateAPICall(endpoint, params);
            
            // Cache the result
            this.cache.set(cacheKey, {
                data,
                timestamp: Date.now()
            });

            return data;
        } catch (error) {
            throw new Error(`API Error: ${error.message}`);
        }
    }

    async simulateAPICall(endpoint, params) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));

        // Simulate different API responses
        switch (endpoint) {
            case 'updates':
                return {
                    updates: [
                        {
                            id: 'update_001',
                            type: 'feature',
                            title: 'Новая функция: Auto-Sprint',
                            description: 'Добавлен автоматический спринт для улучшения мобильности',
                            version: '2.5.0',
                            date: new Date().toISOString(),
                            priority: 'normal'
                        },
                        {
                            id: 'update_002',
                            type: 'bugfix',
                            title: 'Исправление критической ошибки',
                            description: 'Устранена проблема с падением клиента при использовании Wallhack',
                            version: '2.4.2',
                            date: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
                            priority: 'high'
                        }
                    ],
                    versions: {
                        current: '2.4.1',
                        latest: '2.5.0',
                        supported: 'Latest, Legacy, Beta'
                    }
                };

            case 'cheats':
                return {
                    cheats: [
                        {
                            id: 'universal_cheats',
                            name: 'Универсальные читы',
                            version: '2.5.0',
                            status: 'active',
                            lastUpdated: new Date().toISOString(),
                            features: ['Aimbot', 'Wallhack', 'ESP', 'Speed'],
                            compatibility: ['Latest', 'Legacy', 'Beta']
                        }
                    ]
                };

            case 'stats':
                return {
                    totalDownloads: 45678,
                    activeUsers: 1234,
                    uptime: '99.9%',
                    serverLoad: '45%'
                };

            default:
                return {};
        }
    }

    showUpdateNotification(update) {
        const actions = [
            { 
                id: 'details', 
                text: 'Подробнее', 
                primary: true, 
                handler: () => this.showUpdateDetails(update) 
            },
            { 
                id: 'dismiss', 
                text: 'Отклонить', 
                handler: () => {} 
            }
        ];

        const type = update.type === 'critical' ? 'error' : 
                   update.type === 'bugfix' ? 'warning' : 'info';

        notifications.show(
            update.description,
            type,
            update.title,
            10000,
            actions
        );
    }

    showCriticalUpdateNotification(update) {
        notifications.confirm(
            `Доступно критическое обновление: ${update.description}`,
            'Критическое обновление',
            () => this.downloadUpdate(update),
            () => {}
        );
    }

    showUpdateDetails(update) {
        const modal = document.createElement('div');
        modal.className = 'update-modal';
        modal.innerHTML = `
            <div class="update-overlay"></div>
            <div class="update-content">
                <div class="update-header">
                    <h3>${update.title}</h3>
                    <button class="update-close">&times;</button>
                </div>
                <div class="update-body">
                    <div class="update-info">
                        <div class="update-meta">
                            <span class="update-version">Версия ${update.version}</span>
                            <span class="update-date">${new Date(update.date).toLocaleDateString('ru-RU')}</span>
                            <span class="update-priority ${update.priority}">${this.getPriorityText(update.priority)}</span>
                        </div>
                        <p class="update-description">${update.description}</p>
                    </div>
                    <div class="update-changes">
                        <h4>Что нового:</h4>
                        <ul>
                            <li>Улучшена производительность на 15%</li>
                            <li>Добавлена поддержка Minecraft 1.20.4</li>
                            <li>Исправлены мелкие ошибки</li>
                            <li>Обновлен анти-детект</li>
                        </ul>
                    </div>
                </div>
                <div class="update-footer">
                    <button class="btn-secondary" id="cancelUpdateBtn">Отмена</button>
                    <button class="btn-primary" id="downloadUpdateBtn">Скачать обновление</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.update-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.update-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#cancelUpdateBtn').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#downloadUpdateBtn').addEventListener('click', () => {
            this.downloadUpdate(update);
            modal.remove();
        });
    }

    downloadUpdate(update) {
        notifications.info(`Начинается скачивание обновления ${update.version}...`, 'Обновление');
        showDownloadProgress(`Обновление ${update.version}`);
        
        // Simulate download
        setTimeout(() => {
            notifications.success('Обновление успешно установлено!', 'Успешно');
        }, 3000);
    }

    setupNotificationSystem() {
        // Check for server notifications
        setInterval(async () => {
            try {
                const response = await this.fetchData('notifications');
                const notifications = response.notifications || [];
                
                notifications.forEach(notification => {
                    if (!this.isNotificationSeen(notification.id)) {
                        this.showServerNotification(notification);
                        this.markNotificationAsSeen(notification.id);
                    }
                });
            } catch (error) {
                console.log('Notification check failed:', error);
            }
        }, 60 * 1000); // Check every minute
    }

    showServerNotification(notification) {
        notifications.show(
            notification.message,
            notification.type || 'info',
            notification.title,
            notification.duration || 5000
        );
    }

    isUpdateSeen(updateId) {
        const seenUpdates = JSON.parse(localStorage.getItem('seenUpdates') || '[]');
        return seenUpdates.includes(updateId);
    }

    markUpdateAsSeen(updateId) {
        const seenUpdates = JSON.parse(localStorage.getItem('seenUpdates') || '[]');
        seenUpdates.push(updateId);
        localStorage.setItem('seenUpdates', JSON.stringify(seenUpdates));
    }

    isNotificationSeen(notificationId) {
        const seenNotifications = JSON.parse(localStorage.getItem('seenNotifications') || '[]');
        return seenNotifications.includes(notificationId);
    }

    markNotificationAsSeen(notificationId) {
        const seenNotifications = JSON.parse(localStorage.getItem('seenNotifications') || '[]');
        seenNotifications.push(notificationId);
        localStorage.setItem('seenNotifications', JSON.stringify(seenNotifications));
    }

    updateVersionInfo(versions) {
        if (versions) {
            localStorage.setItem('appVersions', JSON.stringify(versions));
        }
    }

    getPriorityText(priority) {
        const priorities = {
            'low': 'Низкий',
            'normal': 'Обычный',
            'high': 'Высокий',
            'critical': 'Критический'
        };
        return priorities[priority] || 'Обычный';
    }

    // Public API methods
    async getCheatStatus(cheatId) {
        try {
            const response = await this.fetchData('cheats', { id: cheatId });
            return response.cheats?.find(cheat => cheat.id === cheatId) || null;
        } catch (error) {
            console.error('Failed to get cheat status:', error);
            return null;
        }
    }

    async getServerStats() {
        try {
            return await this.fetchData('stats');
        } catch (error) {
            console.error('Failed to get server stats:', error);
            return null;
        }
    }

    clearCache() {
        this.cache.clear();
        notifications.info('Кэш API очищен', 'Информация');
    }
}

// Security and Analytics System
class SecurityAnalytics {
    constructor() {
        this.sessionId = this.generateSessionId();
        this.analytics = {
            pageViews: 0,
            sessionStart: Date.now(),
            interactions: [],
            performance: {},
            security: {
                suspiciousActivity: [],
                loginAttempts: 0,
                failedLogins: 0
            }
        };
        this.init();
    }

    init() {
        this.setupSecurityMonitoring();
        this.setupAnalyticsTracking();
        this.setupPerformanceMonitoring();
        this.setupSecurityHeaders();
        this.detectBotActivity();
    }

    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    setupSecurityMonitoring() {
        // Monitor for suspicious activity
        document.addEventListener('click', (e) => {
            this.trackInteraction('click', e.target);
            this.detectSuspiciousClicks(e);
        });

        document.addEventListener('keydown', (e) => {
            this.detectKeyloggerActivity(e);
        });

        // Monitor form submissions
        document.addEventListener('submit', (e) => {
            this.validateFormSubmission(e);
        });

        // Rate limiting
        this.setupRateLimiting();
    }

    setupAnalyticsTracking() {
        // Track page views
        this.trackPageView();

        // Track user engagement
        this.trackUserEngagement();

        // Track errors
        window.addEventListener('error', (e) => {
            this.trackError(e);
        });

        // Track performance
        this.trackPerformance();
    }

    setupPerformanceMonitoring() {
        // Monitor page load performance
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            this.analytics.performance.pageLoadTime = loadTime;

            // Track slow loading
            if (loadTime > 3000) {
                this.trackSlowPageLoad(loadTime);
            }
        });

        // Monitor resource loading
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                if (entry.duration > 1000) {
                    this.trackSlowResource(entry);
                }
            });
        });

        observer.observe({ entryTypes: ['resource'] });
    }

    setupSecurityHeaders() {
        // Add security meta tags
        const securityMeta = document.createElement('meta');
        securityMeta.httpEquiv = 'Content-Security-Policy';
        securityMeta.content = "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; img-src 'self' data: https:; font-src 'self' https://cdnjs.cloudflare.com; connect-src 'self' https://api.torfcheats.com;";
        document.head.appendChild(securityMeta);

        // Add other security headers simulation
        this.addSecurityMeta('X-Frame-Options', 'DENY');
        this.addSecurityMeta('X-Content-Type-Options', 'nosniff');
        this.addSecurityMeta('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    addSecurityMeta(name, content) {
        const meta = document.createElement('meta');
        meta.httpEquiv = name;
        meta.content = content;
        document.head.appendChild(meta);
    }

    detectSuspiciousClicks(e) {
        const clickData = {
            timestamp: Date.now(),
            x: e.clientX,
            y: e.clientY,
            target: e.target.tagName,
            targetClass: e.target.className
        };

        // Detect rapid clicking
        const recentClicks = this.analytics.interactions.filter(
            interaction => interaction.type === 'click' && 
            Date.now() - interaction.timestamp < 100
        );

        if (recentClicks.length > 5) {
            this.reportSuspiciousActivity('rapid_clicking', clickData);
        }

        // Detect clicks outside viewport
        if (e.clientX < 0 || e.clientY < 0 || 
            e.clientX > window.innerWidth || e.clientY > window.innerHeight) {
            this.reportSuspiciousActivity('out_of_bounds_click', clickData);
        }
    }

    detectKeyloggerActivity(e) {
        // Detect suspicious key patterns
        const keyData = {
            timestamp: Date.now(),
            key: e.key,
            ctrlKey: e.ctrlKey,
            altKey: e.altKey,
            shiftKey: e.shiftKey
        };

        // Track rapid key presses
        const recentKeys = this.analytics.interactions.filter(
            interaction => interaction.type === 'keydown' && 
            Date.now() - interaction.timestamp < 50
        );

        if (recentKeys.length > 10) {
            this.reportSuspiciousActivity('rapid_typing', keyData);
        }

        // Detect suspicious key combinations
        if (e.ctrlKey && e.altKey) {
            this.reportSuspiciousActivity('suspicious_key_combo', keyData);
        }
    }

    validateFormSubmission(e) {
        const form = e.target;
        const formData = new FormData(form);
        
        // Check for suspicious input
        for (let [key, value] of formData.entries()) {
            if (this.containsSuspiciousContent(value)) {
                e.preventDefault();
                this.reportSuspiciousActivity('suspicious_form_input', {
                    form: form.id || 'unknown',
                    field: key,
                    value: value.substring(0, 100) // Log first 100 chars
                });
                notifications.error('Обнаружена подозрительная активность', 'Безопасность');
                return;
            }
        }

        // Rate limit form submissions
        const recentSubmissions = this.analytics.interactions.filter(
            interaction => interaction.type === 'submit' && 
            interaction.target === form &&
            Date.now() - interaction.timestamp < 5000
        );

        if (recentSubmissions.length > 3) {
            e.preventDefault();
            this.reportSuspiciousActivity('form_spam', {
                form: form.id || 'unknown'
            });
            notifications.error('Слишком много попыток отправки формы', 'Безопасность');
        }
    }

    containsSuspiciousContent(value) {
        const suspiciousPatterns = [
            /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
            /javascript:/gi,
            /on\w+\s*=/gi,
            /eval\s*\(/gi,
            /document\.(write|cookie)/gi,
            /window\.(location|open)/gi
        ];

        return suspiciousPatterns.some(pattern => pattern.test(value));
    }

    setupRateLimiting() {
        const rateLimits = {
            download: { max: 5, window: 60000 }, // 5 downloads per minute
            login: { max: 3, window: 300000 }, // 3 logins per 5 minutes
            api: { max: 100, window: 60000 } // 100 API calls per minute
        };

        // Store rate limit data
        this.rateLimitData = {};
    }

    checkRateLimit(action) {
        const now = Date.now();
        const limit = this.getRateLimit(action);
        
        if (!limit) return true;

        if (!this.rateLimitData[action]) {
            this.rateLimitData[action] = [];
        }

        // Clean old entries
        this.rateLimitData[action] = this.rateLimitData[action].filter(
            timestamp => now - timestamp < limit.window
        );

        // Check if limit exceeded
        if (this.rateLimitData[action].length >= limit.max) {
            this.reportSuspiciousActivity('rate_limit_exceeded', {
                action: action,
                attempts: this.rateLimitData[action].length
            });
            return false;
        }

        // Add current attempt
        this.rateLimitData[action].push(now);
        return true;
    }

    getRateLimit(action) {
        const limits = {
            'download': { max: 5, window: 60000 },
            'login': { max: 3, window: 300000 },
            'api': { max: 100, window: 60000 }
        };
        return limits[action];
    }

    detectBotActivity() {
        // Check for common bot indicators
        const botIndicators = {
            userAgent: navigator.userAgent.includes('bot') || 
                       navigator.userAgent.includes('crawler') ||
                       navigator.userAgent.includes('spider'),
            noMouseMovement: this.detectMouseMovement(),
            perfectTiming: this.detectPerfectTiming(),
            headlessBrowser: this.detectHeadlessBrowser()
        };

        const suspiciousIndicators = Object.entries(botIndicators)
            .filter(([key, value]) => value)
            .map(([key]) => key);

        if (suspiciousIndicators.length > 0) {
            this.reportSuspiciousActivity('bot_detected', {
                indicators: suspiciousIndicators,
                userAgent: navigator.userAgent
            });
        }
    }

    detectMouseMovement() {
        let hasMoved = false;
        const checkMovement = () => {
            hasMoved = true;
        };

        document.addEventListener('mousemove', checkMovement, { once: true });
        
        setTimeout(() => {
            if (!hasMoved) {
                this.reportSuspiciousActivity('no_mouse_movement', {
                    timeOnPage: Date.now() - this.analytics.sessionStart
                });
            }
        }, 10000);
    }

    detectPerfectTiming() {
        const interactions = [];
        
        document.addEventListener('click', (e) => {
            interactions.push(Date.now());
            
            if (interactions.length >= 3) {
                const intervals = [];
                for (let i = 1; i < interactions.length; i++) {
                    intervals.push(interactions[i] - interactions[i-1]);
                }
                
                const avgInterval = intervals.reduce((a, b) => a + b) / intervals.length;
                const variance = intervals.reduce((sum, interval) => {
                    return sum + Math.pow(interval - avgInterval, 2);
                }, 0) / intervals.length;
                
                // Perfect timing (low variance) might indicate bot
                if (variance < 100) {
                    this.reportSuspiciousActivity('perfect_timing', {
                        avgInterval: avgInterval,
                        variance: variance
                    });
                }
            }
        });
    }

    detectHeadlessBrowser() {
        const headlessIndicators = [
            !navigator.webdriver,
            !window.chrome,
            !navigator.plugins.length,
            !navigator.languages.length
        ];

        return headlessIndicators.every(indicator => indicator);
    }

    trackInteraction(type, target) {
        this.analytics.interactions.push({
            type: type,
            timestamp: Date.now(),
            target: {
                tag: target.tagName,
                id: target.id,
                class: target.className,
                text: target.textContent?.substring(0, 50)
            }
        });
    }

    trackPageView() {
        this.analytics.pageViews++;
        this.sendAnalytics('page_view', {
            url: window.location.href,
            title: document.title,
            referrer: document.referrer,
            userAgent: navigator.userAgent,
            timestamp: Date.now()
        });
    }

    trackUserEngagement() {
        let lastActivity = Date.now();
        
        const updateActivity = () => {
            lastActivity = Date.now();
        };

        document.addEventListener('click', updateActivity);
        document.addEventListener('scroll', updateActivity);
        document.addEventListener('keydown', updateActivity);

        // Check for inactivity every minute
        setInterval(() => {
            const inactiveTime = Date.now() - lastActivity;
            if (inactiveTime > 300000) { // 5 minutes
                this.sendAnalytics('user_inactive', {
                    inactiveTime: inactiveTime,
                    sessionId: this.sessionId
                });
            }
        }, 60000);
    }

    trackError(error) {
        this.sendAnalytics('error', {
            message: error.message,
            filename: error.filename,
            lineno: error.lineno,
            colno: error.colno,
            stack: error.stack,
            timestamp: Date.now()
        });
    }

    trackPerformance() {
        if ('performance' in window) {
            const navigation = performance.timing;
            const metrics = {
                dnsLookup: navigation.domainLookupEnd - navigation.domainLookupStart,
                tcpConnect: navigation.connectEnd - navigation.connectStart,
                serverResponse: navigation.responseEnd - navigation.requestStart,
                domLoad: navigation.domContentLoadedEventEnd - navigation.navigationStart,
                pageLoad: navigation.loadEventEnd - navigation.navigationStart
            };

            this.sendAnalytics('performance', metrics);
        }
    }

    trackSlowPageLoad(loadTime) {
        this.sendAnalytics('slow_page_load', {
            loadTime: loadTime,
            url: window.location.href,
            timestamp: Date.now()
        });
    }

    trackSlowResource(entry) {
        this.sendAnalytics('slow_resource', {
            name: entry.name,
            duration: entry.duration,
            size: entry.transferSize,
            timestamp: Date.now()
        });
    }

    reportSuspiciousActivity(type, data) {
        this.analytics.security.suspiciousActivity.push({
            type: type,
            data: data,
            timestamp: Date.now(),
            sessionId: this.sessionId
        });

        this.sendAnalytics('suspicious_activity', {
            type: type,
            data: data,
            sessionId: this.sessionId,
            timestamp: Date.now()
        });

        // Take protective measures
        this.takeProtectiveMeasures(type);
    }

    takeProtectiveMeasures(activityType) {
        switch (activityType) {
            case 'rapid_clicking':
            case 'form_spam':
                // Temporarily disable interactions
                document.body.style.pointerEvents = 'none';
                setTimeout(() => {
                    document.body.style.pointerEvents = '';
                }, 2000);
                break;

            case 'suspicious_form_input':
                // Clear form fields
                document.querySelectorAll('input, textarea').forEach(field => {
                    field.value = '';
                });
                break;

            case 'bot_detected':
                // Show CAPTCHA or block access
                this.showSecurityChallenge();
                break;
        }
    }

    showSecurityChallenge() {
        const challenge = document.createElement('div');
        challenge.className = 'security-challenge';
        challenge.innerHTML = `
            <div class="challenge-overlay"></div>
            <div class="challenge-content">
                <h3>Проверка безопасности</h3>
                <p>Подтвердите, что вы не робот</p>
                <div class="challenge-actions">
                    <button class="btn-primary" id="challengeVerify">Я человек</button>
                </div>
            </div>
        `;

        document.body.appendChild(challenge);

        document.getElementById('challengeVerify').addEventListener('click', () => {
            challenge.remove();
            this.sendAnalytics('security_challenge_passed', {
                sessionId: this.sessionId,
                timestamp: Date.now()
            });
        });
    }

    sendAnalytics(event, data) {
        // In production, this would send to your analytics server
        console.log('Analytics Event:', event, data);
        
        // Store in localStorage for demo
        const analyticsData = JSON.parse(localStorage.getItem('analyticsData') || '[]');
        analyticsData.push({
            event: event,
            data: data,
            sessionId: this.sessionId,
            timestamp: Date.now()
        });
        
        // Keep only last 100 events
        if (analyticsData.length > 100) {
            analyticsData.splice(0, analyticsData.length - 100);
        }
        
        localStorage.setItem('analyticsData', JSON.stringify(analyticsData));
    }

    // Public methods
    getAnalyticsData() {
        return {
            sessionId: this.sessionId,
            analytics: this.analytics,
            timestamp: Date.now()
        };
    }

    exportAnalytics() {
        const data = this.getAnalyticsData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics_${this.sessionId}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    clearAnalytics() {
        this.analytics = {
            pageViews: 0,
            sessionStart: Date.now(),
            interactions: [],
            performance: {},
            security: {
                suspiciousActivity: [],
                loginAttempts: 0,
                failedLogins: 0
            }
        };
        localStorage.removeItem('analyticsData');
        notifications.info('Аналитика очищена', 'Информация');
    }
}

// Gamification and Achievements System
class GamificationSystem {
    constructor() {
        this.userLevel = this.loadUserLevel();
        this.achievements = this.loadAchievements();
        this.points = this.loadPoints();
        this.badges = this.loadBadges();
        this.leaderboard = this.loadLeaderboard();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addGamificationStyles();
        this.updateUserInterface();
        this.checkAchievements();
    }

    setupEventListeners() {
        // Track user actions for points
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-game')) {
                this.addPoints('download', 10);
            }
            if (e.target.closest('.btn-favorite')) {
                this.addPoints('favorite', 5);
            }
            if (e.target.closest('.btn-review')) {
                this.addPoints('review', 15);
            }
        });

        // Achievement notifications
        document.addEventListener('achievementUnlocked', (e) => {
            this.showAchievementNotification(e.detail);
        });

        // Level up notifications
        document.addEventListener('levelUp', (e) => {
            this.showLevelUpNotification(e.detail);
        });
    }

    loadUserLevel() {
        const saved = localStorage.getItem('userLevel');
        return saved ? JSON.parse(saved) : {
            level: 1,
            experience: 0,
            experienceToNext: 100,
            totalExperience: 0
        };
    }

    loadAchievements() {
        const saved = localStorage.getItem('achievements');
        return saved ? JSON.parse(saved) : this.getDefaultAchievements();
    }

    getDefaultAchievements() {
        return [
            {
                id: 'first_download',
                title: 'Первое скачивание',
                description: 'Скачайте свой первый чит',
                icon: 'fa-download',
                points: 50,
                unlocked: false,
                category: 'downloads'
            },
            {
                id: 'power_user',
                title: 'Суперпользователь',
                description: 'Скачайте 10 читов',
                icon: 'fa-star',
                points: 100,
                unlocked: false,
                category: 'downloads',
                requirement: { downloads: 10 }
            },
            {
                id: 'reviewer',
                title: 'Критик',
                description: 'Оставьте 5 отзывов',
                icon: 'fa-comment',
                points: 75,
                unlocked: false,
                category: 'reviews',
                requirement: { reviews: 5 }
            },
            {
                id: 'social_butterfly',
                title: 'Социальная бабочка',
                description: 'Добавьте 20 читов в избранное',
                icon: 'fa-heart',
                points: 60,
                unlocked: false,
                category: 'social',
                requirement: { favorites: 20 }
            },
            {
                id: 'early_bird',
                title: 'Ранняя пташка',
                description: 'Зайдите на сайт 7 дней подряд',
                icon: 'fa-clock',
                points: 80,
                unlocked: false,
                category: 'engagement',
                requirement: { consecutive_days: 7 }
            },
            {
                id: 'explorer',
                title: 'Исследователь',
                description: 'Посетите все разделы сайта',
                icon: 'fa-compass',
                points: 90,
                unlocked: false,
                category: 'exploration',
                requirement: { sections_visited: 5 }
            },
            {
                id: 'master_reviewer',
                title: 'Мастер отзывов',
                description: 'Оставьте 25 отзывов',
                icon: 'fa-crown',
                points: 200,
                unlocked: false,
                category: 'reviews',
                requirement: { reviews: 25 }
            },
            {
                id: 'legend',
                title: 'Легенда',
                description: 'Достигните 50 уровня',
                icon: 'fa-trophy',
                points: 500,
                unlocked: false,
                category: 'levels',
                requirement: { level: 50 }
            }
        ];
    }

    loadPoints() {
        const saved = localStorage.getItem('userPoints');
        return saved ? parseInt(saved) : 0;
    }

    loadBadges() {
        const saved = localStorage.getItem('userBadges');
        return saved ? JSON.parse(saved) : [];
    }

    loadLeaderboard() {
        const saved = localStorage.getItem('leaderboard');
        return saved ? JSON.parse(saved) : this.generateMockLeaderboard();
    }

    generateMockLeaderboard() {
        const names = ['ProGamer', 'CheatMaster', 'EliteUser', 'SpeedRunner', 'NinjaPlayer'];
        return names.map((name, index) => ({
            rank: index + 1,
            name: name,
            level: Math.floor(Math.random() * 50) + 10,
            points: Math.floor(Math.random() * 10000) + 1000,
            badges: Math.floor(Math.random() * 5)
        }));
    }

    addPoints(action, amount) {
        this.points += amount;
        this.addExperience(amount * 2);
        this.updateUserStats(action);
        this.checkAchievements();
        this.saveData();
        
        // Show points notification
        this.showPointsNotification(action, amount);
    }

    addExperience(amount) {
        this.userLevel.experience += amount;
        this.userLevel.totalExperience += amount;

        // Check for level up
        while (this.userLevel.experience >= this.userLevel.experienceToNext) {
            this.levelUp();
        }

        this.updateUserInterface();
    }

    levelUp() {
        this.userLevel.experience -= this.userLevel.experienceToNext;
        this.userLevel.level++;
        this.userLevel.experienceToNext = this.calculateExperienceToNext(this.userLevel.level);
        
        // Award badge for milestone levels
        if (this.userLevel.level % 10 === 0) {
            this.awardBadge(`level_${this.userLevel.level}`, `Уровень ${this.userLevel.level}`);
        }

        // Dispatch level up event
        document.dispatchEvent(new CustomEvent('levelUp', {
            detail: { level: this.userLevel.level }
        }));

        notifications.success(`Поздравляем! Вы достигли ${this.userLevel.level} уровня!`, 'Новый уровень');
    }

    calculateExperienceToNext(level) {
        return Math.floor(100 * Math.pow(1.2, level - 1));
    }

    updateUserStats(action) {
        const stats = JSON.parse(localStorage.getItem('userStats') || '{}');
        
        switch (action) {
            case 'download':
                stats.downloads = (stats.downloads || 0) + 1;
                break;
            case 'favorite':
                stats.favorites = (stats.favorites || 0) + 1;
                break;
            case 'review':
                stats.reviews = (stats.reviews || 0) + 1;
                break;
        }

        localStorage.setItem('userStats', JSON.stringify(stats));
    }

    checkAchievements() {
        const stats = JSON.parse(localStorage.getItem('userStats') || '{}');
        const consecutiveDays = this.getConsecutiveDays();
        const sectionsVisited = this.getSectionsVisited();

        this.achievements.forEach(achievement => {
            if (!achievement.unlocked) {
                let unlocked = false;

                if (achievement.id === 'first_download' && stats.downloads >= 1) {
                    unlocked = true;
                } else if (achievement.id === 'power_user' && stats.downloads >= 10) {
                    unlocked = true;
                } else if (achievement.id === 'reviewer' && stats.reviews >= 5) {
                    unlocked = true;
                } else if (achievement.id === 'social_butterfly' && stats.favorites >= 20) {
                    unlocked = true;
                } else if (achievement.id === 'early_bird' && consecutiveDays >= 7) {
                    unlocked = true;
                } else if (achievement.id === 'explorer' && sectionsVisited >= 5) {
                    unlocked = true;
                } else if (achievement.id === 'master_reviewer' && stats.reviews >= 25) {
                    unlocked = true;
                } else if (achievement.id === 'legend' && this.userLevel.level >= 50) {
                    unlocked = true;
                }

                if (unlocked) {
                    this.unlockAchievement(achievement);
                }
            }
        });
    }

    unlockAchievement(achievement) {
        achievement.unlocked = true;
        this.addPoints('achievement', achievement.points);
        this.awardBadge(achievement.id, achievement.title);
        
        // Dispatch achievement unlocked event
        document.dispatchEvent(new CustomEvent('achievementUnlocked', {
            detail: achievement
        }));

        this.saveData();
    }

    awardBadge(id, title) {
        if (!this.badges.find(badge => badge.id === id)) {
            this.badges.push({
                id: id,
                title: title,
                date: new Date().toISOString()
            });
        }
    }

    getConsecutiveDays() {
        const visits = JSON.parse(localStorage.getItem('dailyVisits') || '[]');
        const today = new Date().toDateString();
        
        if (!visits.includes(today)) {
            visits.push(today);
            localStorage.setItem('dailyVisits', JSON.stringify(visits));
        }

        // Calculate consecutive days
        let consecutive = 0;
        const currentDate = new Date();
        
        for (let i = 0; i < 30; i++) {
            const date = new Date(currentDate);
            date.setDate(date.getDate() - i);
            
            if (visits.includes(date.toDateString())) {
                consecutive++;
            } else {
                break;
            }
        }

        return consecutive;
    }

    getSectionsVisited() {
        return JSON.parse(localStorage.getItem('sectionsVisited') || '[]').length;
    }

    showPointsNotification(action, amount) {
        const messages = {
            'download': 'Скачивание чита',
            'favorite': 'Добавление в избранное',
            'review': 'Оставление отзыва',
            'achievement': 'Разблокировка достижения'
        };

        notifications.info(`+${amount} очков за ${messages[action] || 'действие'}`, 'Очки опыта');
    }

    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-icon">
                    <i class="fas ${achievement.icon}"></i>
                </div>
                <div class="achievement-info">
                    <h4>Достижение разблокировано!</h4>
                    <p>${achievement.title}</p>
                    <span class="achievement-points">+${achievement.points} очков</span>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    showLevelUpNotification(levelData) {
        const notification = document.createElement('div');
        notification.className = 'level-up-notification';
        notification.innerHTML = `
            <div class="level-up-content">
                <div class="level-up-icon">
                    <i class="fas fa-level-up-alt"></i>
                </div>
                <div class="level-up-info">
                    <h4>Новый уровень!</h4>
                    <p>Вы достигли уровня ${levelData.level}</p>
                    <div class="level-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${(this.userLevel.experience / this.userLevel.experienceToNext) * 100}%"></div>
                        </div>
                        <span>${this.userLevel.experience} / ${this.userLevel.experienceToNext} XP</span>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 5000);
        }, 5000);
    }

    updateUserInterface() {
        // Update level display in profile
        const levelDisplay = document.querySelector('.user-level');
        if (levelDisplay) {
            levelDisplay.textContent = `Уровень ${this.userLevel.level}`;
        }

        // Update points display
        const pointsDisplay = document.querySelector('.user-points');
        if (pointsDisplay) {
            pointsDisplay.textContent = `${this.points} очков`;
        }

        // Update experience bar
        const expBar = document.querySelector('.experience-bar');
        if (expBar) {
            const fill = expBar.querySelector('.experience-fill');
            if (fill) {
                fill.style.width = `${(this.userLevel.experience / this.userLevel.experienceToNext) * 100}%`;
            }
        }
    }

    saveData() {
        localStorage.setItem('userLevel', JSON.stringify(this.userLevel));
        localStorage.setItem('achievements', JSON.stringify(this.achievements));
        localStorage.setItem('userPoints', this.points.toString());
        localStorage.setItem('userBadges', JSON.stringify(this.badges));
        localStorage.setItem('leaderboard', JSON.stringify(this.leaderboard));
    }

    // Public methods
    getAchievements() {
        return this.achievements;
    }

    getBadges() {
        return this.badges;
    }

    getLeaderboard() {
        // Update current user in leaderboard
        const userEntry = {
            rank: 0,
            name: 'Вы',
            level: this.userLevel.level,
            points: this.points,
            badges: this.badges.length
        };

        const allUsers = [...this.leaderboard, userEntry].sort((a, b) => b.points - a.points);
        
        // Update ranks
        allUsers.forEach((user, index) => {
            user.rank = index + 1;
        });

        return allUsers;
    }

    addGamificationStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .achievement-notification,
            .level-up-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                z-index: 10000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                max-width: 350px;
            }

            .achievement-notification.show,
            .level-up-notification.show {
                transform: translateX(0);
            }

            .achievement-content,
            .level-up-content {
                display: flex;
                align-items: center;
                gap: 15px;
            }

            .achievement-icon,
            .level-up-icon {
                font-size: 24px;
                width: 50px;
                height: 50px;
                background: rgba(255, 255, 255, 0.2);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .achievement-info h4,
            .level-up-info h4 {
                margin: 0 0 5px 0;
                font-size: 16px;
            }

            .achievement-info p,
            .level-up-info p {
                margin: 0 0 10px 0;
                font-size: 14px;
                opacity: 0.9;
            }

            .achievement-points {
                background: rgba(255, 255, 255, 0.2);
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 600;
            }

            .level-progress {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .progress-bar {
                flex: 1;
                height: 6px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 3px;
                overflow: hidden;
            }

            .progress-fill {
                height: 100%;
                background: rgba(255, 255, 255, 0.8);
                border-radius: 3px;
                transition: width 0.3s ease;
            }

            .level-progress span {
                font-size: 12px;
                font-weight: 600;
            }

            .user-stats {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 20px;
                margin-bottom: 20px;
            }

            .user-level-info {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
            }

            .user-level {
                font-size: 18px;
                font-weight: 600;
                color: #8a2be2;
            }

            .user-points {
                font-size: 16px;
                color: #ffc107;
            }

            .experience-bar {
                height: 8px;
                background: rgba(138, 43, 226, 0.2);
                border-radius: 4px;
                overflow: hidden;
            }

            .experience-fill {
                height: 100%;
                background: linear-gradient(90deg, #8a2be2, #9370db);
                border-radius: 4px;
                transition: width 0.3s ease;
            }

            .achievements-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                gap: 20px;
                margin-top: 20px;
            }

            .achievement-card {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 20px;
                text-align: center;
                transition: all 0.3s ease;
                position: relative;
                overflow: hidden;
            }

            .achievement-card.unlocked {
                border-color: #8a2be2;
                background: rgba(138, 43, 226, 0.1);
            }

            .achievement-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 30px rgba(138, 43, 226, 0.3);
            }

            .achievement-card.locked {
                opacity: 0.6;
                filter: grayscale(50%);
            }

            .achievement-icon-large {
                font-size: 36px;
                color: #8a2be2;
                margin-bottom: 15px;
            }

            .achievement-card.locked .achievement-icon-large {
                color: #666;
            }

            .achievement-title {
                color: white;
                font-size: 16px;
                font-weight: 600;
                margin-bottom: 10px;
            }

            .achievement-description {
                color: #b8b8b8;
                font-size: 14px;
                margin-bottom: 10px;
                line-height: 1.4;
            }

            .achievement-points {
                color: #ffc107;
                font-size: 14px;
                font-weight: 600;
            }

            .leaderboard-table {
                width: 100%;
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                overflow: hidden;
            }

            .leaderboard-table th,
            .leaderboard-table td {
                padding: 15px;
                text-align: left;
                border-bottom: 1px solid rgba(138, 43, 226, 0.1);
            }

            .leaderboard-table th {
                background: rgba(138, 43, 226, 0.1);
                color: #8a2be2;
                font-weight: 600;
            }

            .leaderboard-table tr:hover {
                background: rgba(138, 43, 226, 0.05);
            }

            .rank-badge {
                display: inline-block;
                width: 30px;
                height: 30px;
                border-radius: 50%;
                text-align: center;
                line-height: 30px;
                font-weight: 600;
                font-size: 14px;
            }

            .rank-1 { background: linear-gradient(135deg, #ffd700, #ffed4e); color: #333; }
            .rank-2 { background: linear-gradient(135deg, #c0c0c0, #e8e8e8); color: #333; }
            .rank-3 { background: linear-gradient(135deg, #cd7f32, #e4a853); color: #fff; }
            .rank-other { background: rgba(138, 43, 226, 0.2); color: #8a2be2; }

            .user-badges {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
                margin-top: 20px;
            }

            .badge {
                background: linear-gradient(135deg, #8a2be2, #9370db);
                color: white;
                padding: 8px 12px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .badge i {
                font-size: 10px;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Referral System
class ReferralSystem {
    constructor() {
        this.referralCode = this.generateReferralCode();
        this.referrals = this.loadReferrals();
        this.referralStats = this.loadReferralStats();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addReferralStyles();
        this.updateReferralUI();
    }

    setupEventListeners() {
        // Copy referral code
        document.addEventListener('click', (e) => {
            if (e.target.closest('.copy-referral-btn')) {
                this.copyReferralCode();
            }
            if (e.target.closest('.share-referral-btn')) {
                this.shareReferralLink();
            }
        });

        // Generate new code
        document.addEventListener('click', (e) => {
            if (e.target.closest('.generate-new-code-btn')) {
                this.generateNewCode();
            }
        });

        // Track referral visits
        this.trackReferralVisit();
    }

    generateReferralCode() {
        const saved = localStorage.getItem('referralCode');
        if (saved) return saved;
        
        const code = this.createRandomCode();
        localStorage.setItem('referralCode', code);
        return code;
    }

    createRandomCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    loadReferrals() {
        const saved = localStorage.getItem('referrals');
        return saved ? JSON.parse(saved) : [];
    }

    loadReferralStats() {
        const saved = localStorage.getItem('referralStats');
        return saved ? JSON.parse(saved) : {
            totalReferrals: 0,
            activeReferrals: 0,
            totalEarnings: 0,
            pendingEarnings: 0,
            level: 1,
            nextLevelThreshold: 5,
            bonusMultiplier: 1.0
        };
    }

    trackReferralVisit() {
        const urlParams = new URLSearchParams(window.location.search);
        const refCode = urlParams.get('ref');
        
        if (refCode && !this.hasVisitedWithReferral(refCode)) {
            this.recordReferralVisit(refCode);
            this.showReferralWelcomeModal(refCode);
        }
    }

    hasVisitedWithReferral(code) {
        const visited = JSON.parse(localStorage.getItem('visitedReferrals') || '[]');
        return visited.includes(code);
    }

    recordReferralVisit(code) {
        const visited = JSON.parse(localStorage.getItem('visitedReferrals') || '[]');
        visited.push(code);
        localStorage.setItem('visitedReferrals', JSON.stringify(visited));
        
        // Record referral for the referrer (in real app, this would be server-side)
        this.addReferralForCode(code);
    }

    addReferralForCode(code) {
        // Simulate adding referral for the referrer
        const referral = {
            id: Date.now(),
            code: code,
            date: new Date().toISOString(),
            status: 'pending', // pending, active, completed
            earnings: 0,
            level: 1
        };

        this.referrals.push(referral);
        this.updateReferralStats();
        this.saveData();
    }

    updateReferralStats() {
        this.referralStats.totalReferrals = this.referrals.length;
        this.referralStats.activeReferrals = this.referrals.filter(r => r.status === 'active').length;
        this.referralStats.totalEarnings = this.referrals.reduce((sum, r) => sum + r.earnings, 0);
        this.referralStats.pendingEarnings = this.referrals.filter(r => r.status === 'pending').length * 50;
        
        // Update level based on total referrals
        const newLevel = Math.floor(this.referralStats.totalReferrals / 5) + 1;
        if (newLevel > this.referralStats.level) {
            this.referralStats.level = newLevel;
            this.referralStats.bonusMultiplier = 1 + (newLevel - 1) * 0.2;
            this.showLevelUpNotification(newLevel);
        }
        
        this.updateReferralUI();
    }

    copyReferralCode() {
        const link = this.getReferralLink();
        navigator.clipboard.writeText(link).then(() => {
            notifications.success('Реферальная ссылка скопирована!', 'Успешно');
        });
    }

    shareReferralLink() {
        const link = this.getReferralLink();
        const text = `Присоединяйся к Torfcheats и получай лучшие читы! Используй мою реферальную ссылку: ${link}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Torfcheats - Универсальные читы',
                text: text,
                url: link
            });
        } else {
            navigator.clipboard.writeText(text).then(() => {
                notifications.success('Текст для поделки скопирован!', 'Успешно');
            });
        }
    }

    getReferralLink() {
        return `${window.location.origin}${window.location.pathname}?ref=${this.referralCode}`;
    }

    generateNewCode() {
        const newCode = this.createRandomCode();
        localStorage.setItem('referralCode', newCode);
        this.referralCode = newCode;
        this.updateReferralUI();
        notifications.success('Новый реферальный код сгенерирован!', 'Успешно');
    }

    showReferralWelcomeModal(refCode) {
        const modal = document.createElement('div');
        modal.className = 'referral-welcome-modal';
        modal.innerHTML = `
            <div class="referral-welcome-overlay"></div>
            <div class="referral-welcome-content">
                <div class="referral-welcome-header">
                    <h3>Добро пожаловать!</h3>
                    <button class="referral-welcome-close">&times;</button>
                </div>
                <div class="referral-welcome-body">
                    <div class="referral-welcome-icon">
                        <i class="fas fa-gift"></i>
                    </div>
                    <h4>Вы были приглашены!</h4>
                    <p>Спасибо, что присоединились к нам по приглашению. Вы получите бонусные очки при первом скачивании!</p>
                    <div class="referral-bonus">
                        <span class="bonus-amount">+100</span>
                        <span class="bonus-text">бонусных очков</span>
                    </div>
                </div>
                <div class="referral-welcome-footer">
                    <button class="btn-primary" id="referralWelcomeBtn">Понятно!</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.referral-welcome-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.referral-welcome-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#referralWelcomeBtn').addEventListener('click', () => {
            modal.remove();
            // Add bonus points
            if (typeof gamificationSystem !== 'undefined') {
                gamificationSystem.addPoints('referral_bonus', 100);
            }
        });
    }

    showLevelUpNotification(level) {
        notifications.success(`Поздравляем! Ваш реферальный уровень повышен до ${level}!`, 'Новый уровень');
    }

    updateReferralUI() {
        // Update referral code display
        const codeDisplay = document.querySelector('.referral-code-display');
        if (codeDisplay) {
            codeDisplay.textContent = this.referralCode;
        }

        // Update referral link display
        const linkDisplay = document.querySelector('.referral-link-display');
        if (linkDisplay) {
            linkDisplay.textContent = this.getReferralLink();
        }

        // Update stats
        const statsElements = {
            '.total-referrals': this.referralStats.totalReferrals,
            '.active-referrals': this.referralStats.activeReferrals,
            '.total-earnings': `${this.referralStats.totalEarnings}₽`,
            '.pending-earnings': `${this.referralStats.pendingEarnings}₽`,
            '.referral-level': this.referralStats.level,
            '.bonus-multiplier': `x${this.referralStats.bonusMultiplier.toFixed(1)}`
        };

        Object.entries(statsElements).forEach(([selector, value]) => {
            const element = document.querySelector(selector);
            if (element) {
                element.textContent = value;
            }
        });
    }

    getReferralData() {
        return {
            code: this.referralCode,
            link: this.getReferralLink(),
            referrals: this.referrals,
            stats: this.referralStats
        };
    }

    saveData() {
        localStorage.setItem('referrals', JSON.stringify(this.referrals));
        localStorage.setItem('referralStats', JSON.stringify(this.referralStats));
    }

    addReferralStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .referral-section {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 20px;
            }

            .referral-header {
                text-align: center;
                margin-bottom: 25px;
            }

            .referral-header h3 {
                color: #8a2be2;
                margin-bottom: 10px;
                font-size: 24px;
            }

            .referral-header p {
                color: #b8b8b8;
                font-size: 14px;
            }

            .referral-code-container {
                background: rgba(138, 43, 226, 0.1);
                border: 2px dashed rgba(138, 43, 226, 0.3);
                border-radius: 10px;
                padding: 20px;
                text-align: center;
                margin-bottom: 20px;
            }

            .referral-code-label {
                color: #b8b8b8;
                font-size: 14px;
                margin-bottom: 10px;
            }

            .referral-code-display {
                font-size: 28px;
                font-weight: 700;
                color: #8a2be2;
                letter-spacing: 3px;
                margin-bottom: 15px;
                font-family: 'Courier New', monospace;
            }

            .referral-link-display {
                font-size: 14px;
                color: #b8b8b8;
                word-break: break-all;
                margin-bottom: 15px;
                padding: 10px;
                background: rgba(0, 0, 0, 0.3);
                border-radius: 6px;
            }

            .referral-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
                flex-wrap: wrap;
            }

            .copy-referral-btn,
            .share-referral-btn,
            .generate-new-code-btn {
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 600;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .copy-referral-btn {
                background: #8a2be2;
                color: white;
            }

            .copy-referral-btn:hover {
                background: #7b2bc7;
            }

            .share-referral-btn {
                background: #28a745;
                color: white;
            }

            .share-referral-btn:hover {
                background: #218838;
            }

            .generate-new-code-btn {
                background: #6c757d;
                color: white;
            }

            .generate-new-code-btn:hover {
                background: #5a6268;
            }

            .referral-stats {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 15px;
                margin-top: 25px;
            }

            .stat-card {
                background: rgba(138, 43, 226, 0.05);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                text-align: center;
            }

            .stat-value {
                font-size: 24px;
                font-weight: 700;
                color: #8a2be2;
                margin-bottom: 5px;
            }

            .stat-label {
                color: #b8b8b8;
                font-size: 12px;
                text-transform: uppercase;
            }

            .referral-level-info {
                background: linear-gradient(135deg, rgba(138, 43, 226, 0.1), rgba(147, 112, 219, 0.1));
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 8px;
                padding: 15px;
                margin-top: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .level-info {
                color: white;
            }

            .level-number {
                font-size: 20px;
                font-weight: 700;
                color: #8a2be2;
            }

            .bonus-multiplier {
                background: rgba(255, 193, 7, 0.2);
                color: #ffc107;
                padding: 5px 10px;
                border-radius: 15px;
                font-weight: 600;
                font-size: 14px;
            }

            .referrals-list {
                margin-top: 25px;
            }

            .referrals-list h4 {
                color: white;
                margin-bottom: 15px;
            }

            .referral-item {
                background: rgba(20, 20, 20, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .referral-info {
                flex: 1;
            }

            .referral-date {
                color: #b8b8b8;
                font-size: 12px;
                margin-bottom: 5px;
            }

            .referral-status {
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 600;
            }

            .status-pending {
                background: rgba(255, 193, 7, 0.2);
                color: #ffc107;
            }

            .status-active {
                background: rgba(40, 167, 69, 0.2);
                color: #28a745;
            }

            .status-completed {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .referral-earnings {
                color: #28a745;
                font-weight: 600;
            }

            .referral-welcome-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .referral-welcome-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .referral-welcome-content {
                position: relative;
                background: linear-gradient(135deg, rgba(138, 43, 226, 0.95), rgba(147, 112, 219, 0.95));
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 400px;
                width: 90%;
                text-align: center;
                color: white;
            }

            .referral-welcome-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .referral-welcome-header h3 {
                margin: 0;
                font-size: 24px;
            }

            .referral-welcome-close {
                background: none;
                border: none;
                color: white;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .referral-welcome-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }

            .referral-welcome-icon {
                font-size: 48px;
                margin-bottom: 20px;
                color: rgba(255, 255, 255, 0.9);
            }

            .referral-welcome-body h4 {
                margin: 0 0 10px 0;
                font-size: 20px;
            }

            .referral-welcome-body p {
                margin: 0 0 20px 0;
                opacity: 0.9;
                line-height: 1.4;
            }

            .referral-bonus {
                background: rgba(255, 255, 255, 0.2);
                border-radius: 10px;
                padding: 15px;
                margin-bottom: 20px;
            }

            .bonus-amount {
                display: block;
                font-size: 32px;
                font-weight: 700;
                margin-bottom: 5px;
            }

            .bonus-text {
                font-size: 14px;
                opacity: 0.9;
            }

            @media (max-width: 768px) {
                .referral-stats {
                    grid-template-columns: 1fr 1fr;
                }

                .referral-actions {
                    flex-direction: column;
                }

                .referral-actions button {
                    width: 100%;
                }

                .referral-level-info {
                    flex-direction: column;
                    gap: 10px;
                    text-align: center;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Support Chat and Ticket System
class SupportSystem {
    constructor() {
        this.tickets = this.loadTickets();
        this.chatMessages = this.loadChatMessages();
        this.supportAgents = this.getSupportAgents();
        this.chatStatus = 'offline'; // online, offline, busy
        this.currentTicket = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addSupportStyles();
        this.simulateSupportAgent();
        this.updateChatStatus();
    }

    setupEventListeners() {
        // Support chat toggle
        document.addEventListener('click', (e) => {
            if (e.target.closest('.support-chat-toggle')) {
                this.toggleSupportChat();
            }
            if (e.target.closest('.support-ticket-btn')) {
                this.openTicketModal();
            }
            if (e.target.closest('.chat-send-btn')) {
                this.sendChatMessage();
            }
            if (e.target.closest('.create-ticket-btn')) {
                this.createTicket();
            }
        });

        // Chat input enter key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.target.classList.contains('chat-input')) {
                this.sendChatMessage();
            }
        });
    }

    loadTickets() {
        const saved = localStorage.getItem('supportTickets');
        return saved ? JSON.parse(saved) : [];
    }

    loadChatMessages() {
        const saved = localStorage.getItem('chatMessages');
        return saved ? JSON.parse(saved) : [];
    }

    getSupportAgents() {
        return [
            { id: 1, name: 'Alex Support', avatar: 'https://picsum.photos/seed/alex/40/40.jpg', status: 'online', specialty: 'Техническая поддержка' },
            { id: 2, name: 'Sarah Help', avatar: 'https://picsum.photos/seed/sarah/40/40.jpg', status: 'online', specialty: 'Общие вопросы' },
            { id: 3, name: 'Mike Assistant', avatar: 'https://picsum.photos/seed/mike/40/40.jpg', status: 'busy', specialty: 'Биллинг' }
        ];
    }

    simulateSupportAgent() {
        // Simulate agent responses
        setInterval(() => {
            if (this.chatMessages.length > 0 && Math.random() > 0.7) {
                const lastMessage = this.chatMessages[this.chatMessages.length - 1];
                if (lastMessage.sender === 'user') {
                    this.addAgentResponse();
                }
            }
        }, 15000); // Check every 15 seconds

        // Update agent status periodically
        setInterval(() => {
            this.updateAgentStatus();
        }, 30000); // Every 30 seconds
    }

    updateChatStatus() {
        const statuses = ['online', 'busy', 'offline'];
        const weights = [0.6, 0.3, 0.1]; // 60% online, 30% busy, 10% offline
        
        const random = Math.random();
        let cumulative = 0;
        
        for (let i = 0; i < statuses.length; i++) {
            cumulative += weights[i];
            if (random < cumulative) {
                this.chatStatus = statuses[i];
                break;
            }
        }

        this.updateChatUI();
    }

    updateAgentStatus() {
        this.supportAgents.forEach(agent => {
            const random = Math.random();
            if (random > 0.8) {
                const statuses = ['online', 'busy', 'offline'];
                agent.status = statuses[Math.floor(Math.random() * statuses.length)];
            }
        });
    }

    toggleSupportChat() {
        const chatWidget = document.querySelector('.support-chat-widget');
        if (chatWidget) {
            chatWidget.classList.toggle('open');
        } else {
            this.createSupportChatWidget();
        }
    }

    createSupportChatWidget() {
        const widget = document.createElement('div');
        widget.className = 'support-chat-widget';
        widget.innerHTML = `
            <div class="chat-header">
                <div class="chat-info">
                    <div class="chat-status-indicator ${this.chatStatus}"></div>
                    <span class="chat-title">Поддержка Torfcheats</span>
                </div>
                <div class="chat-actions">
                    <button class="chat-minimize-btn">−</button>
                    <button class="chat-close-btn">×</button>
                </div>
            </div>
            <div class="chat-body">
                <div class="chat-messages" id="chatMessages">
                    ${this.renderChatMessages()}
                </div>
                <div class="chat-typing-indicator" id="typingIndicator" style="display: none;">
                    <span>Агент печатает...</span>
                </div>
            </div>
            <div class="chat-footer">
                <div class="chat-input-container">
                    <input type="text" class="chat-input" placeholder="Напишите ваше сообщение..." id="chatInput">
                    <button class="chat-send-btn" id="chatSendBtn">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
                <div class="chat-options">
                    <button class="support-ticket-btn">Создать тикет</button>
                </div>
            </div>
        `;

        document.body.appendChild(widget);

        // Setup event listeners for widget
        widget.querySelector('.chat-close-btn').addEventListener('click', () => {
            widget.remove();
        });

        widget.querySelector('.chat-minimize-btn').addEventListener('click', () => {
            widget.classList.toggle('minimized');
        });

        // Scroll to bottom
        this.scrollToBottom();
    }

    renderChatMessages() {
        return this.chatMessages.map(msg => `
            <div class="chat-message ${msg.sender}">
                <div class="message-avatar">
                    <img src="${msg.avatar}" alt="${msg.senderName}">
                </div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">${msg.senderName}</span>
                        <span class="message-time">${this.formatTime(msg.timestamp)}</span>
                    </div>
                    <div class="message-text">${msg.text}</div>
                </div>
            </div>
        `).join('');
    }

    sendChatMessage() {
        const input = document.getElementById('chatInput');
        const text = input.value.trim();
        
        if (!text) return;

        const message = {
            id: Date.now(),
            sender: 'user',
            senderName: 'Вы',
            text: text,
            timestamp: new Date().toISOString(),
            avatar: 'https://picsum.photos/seed/user123/40/40.jpg'
        };

        this.chatMessages.push(message);
        this.saveChatMessages();
        
        input.value = '';
        this.renderNewMessage(message);
        this.scrollToBottom();

        // Show typing indicator
        this.showTypingIndicator();

        // Simulate agent response
        setTimeout(() => {
            this.hideTypingIndicator();
            this.addAgentResponse();
        }, 2000 + Math.random() * 3000);
    }

    addAgentResponse() {
        const availableAgents = this.supportAgents.filter(agent => agent.status === 'online');
        if (availableAgents.length === 0) return;

        const agent = availableAgents[Math.floor(Math.random() * availableAgents.length)];
        const responses = [
            'Здравствуйте! Чем я могу вам помочь?',
            'Спасибо за ваше обращение. Я изучаю ваш вопрос.',
            'Понял вашу проблему. Давайте разберемся вместе.',
            'Хорошо, я помогу вам с этим вопросом.',
            'Могу я узнать больше деталей о вашей проблеме?',
            'Пожалуйста, подождите немного, я проверю информацию.',
            'Я здесь, чтобы помочь вам. Опишите вашу проблему подробнее.'
        ];

        const message = {
            id: Date.now(),
            sender: 'agent',
            senderName: agent.name,
            text: responses[Math.floor(Math.random() * responses.length)],
            timestamp: new Date().toISOString(),
            avatar: agent.avatar
        };

        this.chatMessages.push(message);
        this.saveChatMessages();
        this.renderNewMessage(message);
        this.scrollToBottom();
    }

    renderNewMessage(message) {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;

        const messageElement = document.createElement('div');
        messageElement.className = `chat-message ${message.sender}`;
        messageElement.innerHTML = `
            <div class="message-avatar">
                <img src="${message.avatar}" alt="${message.senderName}">
            </div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">${message.senderName}</span>
                    <span class="message-time">${this.formatTime(message.timestamp)}</span>
                </div>
                <div class="message-text">${message.text}</div>
            </div>
        `;

        messagesContainer.appendChild(messageElement);
    }

    showTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.style.display = 'block';
            this.scrollToBottom();
        }
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.style.display = 'none';
        }
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatMessages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }

    openTicketModal() {
        const modal = document.createElement('div');
        modal.className = 'ticket-modal';
        modal.innerHTML = `
            <div class="ticket-overlay"></div>
            <div class="ticket-content">
                <div class="ticket-header">
                    <h3>Создать тикет поддержки</h3>
                    <button class="ticket-close">&times;</button>
                </div>
                <div class="ticket-body">
                    <form id="ticketForm">
                        <div class="form-group">
                            <label for="ticketSubject">Тема *</label>
                            <input type="text" id="ticketSubject" required placeholder="Опишите кратко вашу проблему">
                        </div>
                        <div class="form-group">
                            <label for="ticketCategory">Категория *</label>
                            <select id="ticketCategory" required>
                                <option value="">Выберите категорию</option>
                                <option value="technical">Техническая проблема</option>
                                <option value="billing">Биллинг и оплата</option>
                                <option value="account">Проблемы с аккаунтом</option>
                                <option value="cheats">Вопросы по читам</option>
                                <option value="other">Другое</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="ticketPriority">Приоритет</label>
                            <select id="ticketPriority">
                                <option value="low">Низкий</option>
                                <option value="medium" selected>Средний</option>
                                <option value="high">Высокий</option>
                                <option value="urgent">Срочный</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="ticketMessage">Описание проблемы *</label>
                            <textarea id="ticketMessage" rows="5" required placeholder="Подробно опишите вашу проблему..."></textarea>
                        </div>
                        <div class="form-group">
                            <label for="ticketAttachment">Прикрепить файл (опционально)</label>
                            <input type="file" id="ticketAttachment" accept="image/*,.txt,.log">
                        </div>
                    </form>
                </div>
                <div class="ticket-footer">
                    <button class="btn-secondary" id="cancelTicketBtn">Отмена</button>
                    <button class="btn-primary create-ticket-btn" id="createTicketBtn">Создать тикет</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.ticket-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.ticket-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#cancelTicketBtn').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#createTicketBtn').addEventListener('click', () => {
            this.createTicket();
        });
    }

    createTicket() {
        const form = document.getElementById('ticketForm');
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const ticket = {
            id: 'TKT-' + Date.now(),
            subject: document.getElementById('ticketSubject').value,
            category: document.getElementById('ticketCategory').value,
            priority: document.getElementById('ticketPriority').value,
            message: document.getElementById('ticketMessage').value,
            status: 'open', // open, in_progress, resolved, closed
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            replies: [],
            assignedAgent: null
        };

        this.tickets.push(ticket);
        this.saveTickets();

        // Close modal
        document.querySelector('.ticket-modal').remove();

        // Show success notification
        notifications.success(`Тикет ${ticket.id} создан успешно!`, 'Тикет создан');

        // Assign agent after delay
        setTimeout(() => {
            this.assignAgentToTicket(ticket.id);
        }, 2000);
    }

    assignAgentToTicket(ticketId) {
        const ticket = this.tickets.find(t => t.id === ticketId);
        if (!ticket) return;

        const availableAgents = this.supportAgents.filter(agent => agent.status === 'online');
        if (availableAgents.length > 0) {
            const agent = availableAgents[Math.floor(Math.random() * availableAgents.length)];
            ticket.assignedAgent = agent;
            ticket.status = 'in_progress';
            
            this.saveTickets();
            notifications.info(`Ваш тикет ${ticketId} назначен агенту ${agent.name}`, 'Тикет обновлен');
        }
    }

    updateChatUI() {
        const statusIndicator = document.querySelector('.chat-status-indicator');
        if (statusIndicator) {
            statusIndicator.className = `chat-status-indicator ${this.chatStatus}`;
        }
    }

    saveChatMessages() {
        localStorage.setItem('chatMessages', JSON.stringify(this.chatMessages));
    }

    saveTickets() {
        localStorage.setItem('supportTickets', JSON.stringify(this.tickets));
    }

    getTickets() {
        return this.tickets;
    }

    getTicketById(ticketId) {
        return this.tickets.find(t => t.id === ticketId);
    }

    addSupportStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .support-chat-toggle {
                position: fixed;
                bottom: 20px;
                right: 20px;
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #8a2be2, #9370db);
                border: none;
                border-radius: 50%;
                color: white;
                font-size: 24px;
                cursor: pointer;
                box-shadow: 0 4px 20px rgba(138, 43, 226, 0.4);
                transition: all 0.3s ease;
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .support-chat-toggle:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 30px rgba(138, 43, 226, 0.6);
            }

            .support-chat-widget {
                position: fixed;
                bottom: 90px;
                right: 20px;
                width: 350px;
                height: 500px;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                z-index: 9999;
                display: flex;
                flex-direction: column;
                transition: all 0.3s ease;
            }

            .support-chat-widget.minimized {
                height: 60px;
            }

            .support-chat-widget.minimized .chat-body,
            .support-chat-widget.minimized .chat-footer {
                display: none;
            }

            .chat-header {
                background: linear-gradient(135deg, #8a2be2, #9370db);
                color: white;
                padding: 15px;
                border-radius: 15px 15px 0 0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .chat-info {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .chat-status-indicator {
                width: 10px;
                height: 10px;
                border-radius: 50%;
                background: #ccc;
            }

            .chat-status-indicator.online {
                background: #28a745;
                box-shadow: 0 0 5px #28a745;
            }

            .chat-status-indicator.busy {
                background: #ffc107;
                box-shadow: 0 0 5px #ffc107;
            }

            .chat-status-indicator.offline {
                background: #dc3545;
            }

            .chat-title {
                font-weight: 600;
                font-size: 14px;
            }

            .chat-actions {
                display: flex;
                gap: 10px;
            }

            .chat-minimize-btn,
            .chat-close-btn {
                background: none;
                border: none;
                color: white;
                font-size: 16px;
                cursor: pointer;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background 0.3s ease;
            }

            .chat-minimize-btn:hover,
            .chat-close-btn:hover {
                background: rgba(255, 255, 255, 0.2);
            }

            .chat-body {
                flex: 1;
                padding: 15px;
                overflow-y: auto;
                display: flex;
                flex-direction: column;
            }

            .chat-messages {
                flex: 1;
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .chat-message {
                display: flex;
                gap: 10px;
                max-width: 80%;
            }

            .chat-message.user {
                align-self: flex-end;
                flex-direction: row-reverse;
            }

            .message-avatar img {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                object-fit: cover;
            }

            .message-content {
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 10px;
                padding: 10px;
            }

            .chat-message.user .message-content {
                background: rgba(138, 43, 226, 0.3);
            }

            .message-header {
                display: flex;
                justify-content: space-between;
                margin-bottom: 5px;
                font-size: 12px;
            }

            .message-sender {
                color: #8a2be2;
                font-weight: 600;
            }

            .message-time {
                color: #b8b8b8;
            }

            .message-text {
                color: white;
                font-size: 14px;
                line-height: 1.4;
            }

            .chat-typing-indicator {
                text-align: center;
                color: #b8b8b8;
                font-style: italic;
                font-size: 12px;
                padding: 5px;
            }

            .chat-footer {
                padding: 15px;
                border-top: 1px solid rgba(138, 43, 226, 0.2);
            }

            .chat-input-container {
                display: flex;
                gap: 10px;
                margin-bottom: 10px;
            }

            .chat-input {
                flex: 1;
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 20px;
                padding: 8px 15px;
                color: white;
                font-size: 14px;
            }

            .chat-input:focus {
                outline: none;
                border-color: #8a2be2;
            }

            .chat-send-btn {
                background: #8a2be2;
                border: none;
                border-radius: 50%;
                width: 36px;
                height: 36px;
                color: white;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.3s ease;
            }

            .chat-send-btn:hover {
                background: #7b2bc7;
            }

            .chat-options {
                text-align: center;
            }

            .support-ticket-btn {
                background: none;
                border: 1px solid #8a2be2;
                color: #8a2be2;
                padding: 5px 15px;
                border-radius: 15px;
                font-size: 12px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .support-ticket-btn:hover {
                background: rgba(138, 43, 226, 0.1);
            }

            .ticket-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .ticket-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .ticket-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 600px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .ticket-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .ticket-header h3 {
                color: white;
                margin: 0;
                font-size: 24px;
            }

            .ticket-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .ticket-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .form-group {
                margin-bottom: 20px;
            }

            .form-group label {
                display: block;
                color: white;
                margin-bottom: 8px;
                font-weight: 500;
            }

            .form-group input,
            .form-group select,
            .form-group textarea {
                width: 100%;
                padding: 12px;
                background: rgba(10, 10, 10, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 8px;
                color: white;
                font-family: inherit;
                font-size: 14px;
            }

            .form-group input:focus,
            .form-group select:focus,
            .form-group textarea:focus {
                outline: none;
                border-color: #8a2be2;
            }

            .ticket-footer {
                display: flex;
                gap: 15px;
                justify-content: flex-end;
                margin-top: 25px;
            }

            @media (max-width: 768px) {
                .support-chat-widget {
                    width: calc(100% - 40px);
                    right: 20px;
                    left: 20px;
                }

                .ticket-content {
                    margin: 20px;
                    width: calc(100% - 40px);
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Cheat Comparison System
class ComparisonSystem {
    constructor() {
        this.compareList = this.loadCompareList();
        this.cheatsData = this.getCheatsData();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addComparisonStyles();
        this.updateComparisonUI();
    }

    setupEventListeners() {
        // Add to comparison
        document.addEventListener('click', (e) => {
            if (e.target.closest('.compare-btn')) {
                const gameCard = e.target.closest('.game-card');
                const cheatId = gameCard.dataset.game;
                this.toggleCompare(cheatId);
            }
            if (e.target.closest('.view-comparison-btn')) {
                this.openComparisonModal();
            }
            if (e.target.closest('.clear-comparison-btn')) {
                this.clearComparison();
            }
            if (e.target.closest('.remove-from-comparison')) {
                const cheatId = e.target.closest('.remove-from-comparison').dataset.cheatId;
                this.removeFromComparison(cheatId);
            }
        });
    }

    loadCompareList() {
        const saved = localStorage.getItem('compareList');
        return saved ? JSON.parse(saved) : [];
    }

    getCheatsData() {
        return {
            cheats: {
                id: 'cheats',
                name: 'Универсальные читы',
                category: 'Универсальные читы',
                price: 'Бесплатно',
                rating: 4.5,
                downloads: 15678,
                features: {
                    'Aimbot': { present: true, quality: 'Отлично' },
                    'Wallhack': { present: true, quality: 'Отлично' },
                    'ESP': { present: true, quality: 'Отлично' },
                    'Speed': { present: true, quality: 'Хорошо' },
                    'TriggerBot': { present: true, quality: 'Отлично' },
                    'Radar': { present: true, quality: 'Хорошо' },
                    'NoRecoil': { present: true, quality: 'Отлично' },
                    'AutoSprint': { present: true, quality: 'Хорошо' }
                },
                compatibility: ['Latest', 'Legacy', 'Beta'],
                detection: 'Низкий',
                updates: 'Ежедневно',
                support: '24/7',
                performance: 'Высокий',
                ease_of_use: 'Легко'
            },
            mods: {
                id: 'mods',
                name: 'Моды и дополнения',
                category: 'Моды',
                price: 'Бесплатно',
                rating: 5.0,
                downloads: 12345,
                features: {
                    'HD текстуры': { present: true, quality: 'Отлично' },
                    'Улучшенная графика': { present: true, quality: 'Отлично' },
                    'Дополнительные функции': { present: true, quality: 'Хорошо' },
                    'Оптимизация': { present: true, quality: 'Отлично' },
                    'Кастомизация': { present: true, quality: 'Отлично' },
                    'Плагины': { present: true, quality: 'Хорошо' },
                    'Шейдеры': { present: true, quality: 'Отлично' },
                    '3D модели': { present: true, quality: 'Хорошо' }
                },
                compatibility: ['Latest', 'Legacy', 'Beta', 'Classic'],
                detection: 'Низкий',
                updates: 'Еженедельно',
                support: '24/7',
                performance: 'Средний',
                ease_of_use: 'Средне'
            }
        };
    }

    toggleCompare(cheatId) {
        const index = this.compareList.indexOf(cheatId);
        if (index > -1) {
            this.compareList.splice(index, 1);
            notifications.info('Удалено из сравнения', 'Сравнение');
        } else {
            if (this.compareList.length >= 3) {
                notifications.warning('Максимум 3 чита для сравнения', 'Лимит');
                return;
            }
            this.compareList.push(cheatId);
            notifications.success('Добавлено в сравнение', 'Сравнение');
        }
        
        this.saveCompareList();
        this.updateComparisonUI();
        this.updateCompareButtons();
    }

    removeFromComparison(cheatId) {
        const index = this.compareList.indexOf(cheatId);
        if (index > -1) {
            this.compareList.splice(index, 1);
            this.saveCompareList();
            this.updateComparisonUI();
            this.updateCompareButtons();
            this.refreshComparisonModal();
        }
    }

    clearComparison() {
        this.compareList = [];
        this.saveCompareList();
        this.updateComparisonUI();
        this.updateCompareButtons();
        
        const modal = document.querySelector('.comparison-modal');
        if (modal) {
            modal.remove();
        }
        
        notifications.info('Список сравнения очищен', 'Сравнение');
    }

    openComparisonModal() {
        if (this.compareList.length < 2) {
            notifications.warning('Добавьте минимум 2 чита для сравнения', 'Сравнение');
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'comparison-modal';
        modal.innerHTML = `
            <div class="comparison-overlay"></div>
            <div class="comparison-content">
                <div class="comparison-header">
                    <h3>Сравнение читов</h3>
                    <div class="comparison-actions">
                        <button class="clear-comparison-btn">Очистить</button>
                        <button class="comparison-close">&times;</button>
                    </div>
                </div>
                <div class="comparison-body">
                    ${this.renderComparisonTable()}
                </div>
                <div class="comparison-footer">
                    <button class="btn-primary" id="recommendationBtn">Получить рекомендацию</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.comparison-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.comparison-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.clear-comparison-btn').addEventListener('click', () => {
            this.clearComparison();
        });

        modal.querySelector('#recommendationBtn').addEventListener('click', () => {
            this.showRecommendation();
        });
    }

    renderComparisonTable() {
        const cheats = this.compareList.map(id => this.cheatsData[id]).filter(Boolean);
        if (cheats.length === 0) return '';

        const allFeatures = new Set();
        cheats.forEach(cheat => {
            Object.keys(cheat.features).forEach(feature => allFeatures.add(feature));
        });

        let tableHTML = `
            <div class="comparison-table-wrapper">
                <table class="comparison-table">
                    <thead>
                        <tr>
                            <th class="feature-column">Характеристика</th>
                            ${cheats.map(cheat => `
                                <th class="cheat-column">
                                    <div class="cheat-header">
                                        <h4>${cheat.name}</h4>
                                        <button class="remove-from-comparison" data-cheat-id="${cheat.id}">
                                            <i class="fas fa-times"></i>
                                        </button>
                                    </div>
                                </th>
                            `).join('')}
                        </tr>
                    </thead>
                    <tbody>
        `;

        // Basic info rows
        tableHTML += `
            <tr class="info-row">
                <td>Категория</td>
                ${cheats.map(cheat => `<td>${cheat.category}</td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Цена</td>
                ${cheats.map(cheat => `<td><span class="price">${cheat.price}</span></td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Рейтинг</td>
                ${cheats.map(cheat => `
                    <td>
                        <div class="rating-stars">
                            ${this.renderStars(cheat.rating)}
                            <span class="rating-text">${cheat.rating}</span>
                        </div>
                    </td>
                `).join('')}
            </tr>
            <tr class="info-row">
                <td>Скачивания</td>
                ${cheats.map(cheat => `<td>${this.formatNumber(cheat.downloads)}</td>`).join('')}
            </tr>
        `;

        // Features rows
        Array.from(allFeatures).forEach(feature => {
            tableHTML += `
                <tr class="feature-row">
                    <td>${feature}</td>
                    ${cheats.map(cheat => {
                        const featureData = cheat.features[feature];
                        if (featureData && featureData.present) {
                            return `<td><span class="feature-present quality-${featureData.quality.toLowerCase()}">${featureData.quality}</span></td>`;
                        } else {
                            return `<td><span class="feature-absent">—</span></td>`;
                        }
                    }).join('')}
                </tr>
            `;
        });

        // Additional characteristics
        tableHTML += `
            <tr class="info-row">
                <td>Совместимость</td>
                ${cheats.map(cheat => `<td>${cheat.compatibility.join(', ')}</td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Риск детекта</td>
                ${cheats.map(cheat => `<td><span class="detection-${cheat.detection.toLowerCase()}">${cheat.detection}</span></td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Обновления</td>
                ${cheats.map(cheat => `<td>${cheat.updates}</td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Поддержка</td>
                ${cheats.map(cheat => `<td>${cheat.support}</td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Производительность</td>
                ${cheats.map(cheat => `<td><span class="performance-${cheat.performance.toLowerCase()}">${cheat.performance}</span></td>`).join('')}
            </tr>
            <tr class="info-row">
                <td>Простота использования</td>
                ${cheats.map(cheat => `<td><span class="ease-${cheat.ease_of_use.toLowerCase()}">${cheat.ease_of_use}</span></td>`).join('')}
            </tr>
        `;

        tableHTML += `
                    </tbody>
                </table>
            </div>
        `;

        return tableHTML;
    }

    renderStars(rating) {
        let stars = '';
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars += '<i class="fas fa-star"></i>';
        }
        if (hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        for (let i = fullStars + (hasHalfStar ? 1 : 0); i < 5; i++) {
            stars += '<i class="far fa-star"></i>';
        }

        return stars;
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    showRecommendation() {
        const cheats = this.compareList.map(id => this.cheatsData[id]).filter(Boolean);
        if (cheats.length === 0) return;

        // Simple recommendation algorithm
        const scores = cheats.map(cheat => {
            let score = 0;
            
            // Rating weight (30%)
            score += cheat.rating * 30;
            
            // Features weight (40%)
            const featureCount = Object.values(cheat.features).filter(f => f.present).length;
            score += featureCount * 10;
            
            // Downloads weight (20%)
            score += Math.log(cheat.downloads) * 5;
            
            // Low detection bonus (10%)
            if (cheat.detection === 'Низкий') score += 10;
            
            return { cheat, score };
        });

        scores.sort((a, b) => b.score - a.score);
        const recommended = scores[0].cheat;

        const modal = document.createElement('div');
        modal.className = 'recommendation-modal';
        modal.innerHTML = `
            <div class="recommendation-overlay"></div>
            <div class="recommendation-content">
                <div class="recommendation-header">
                    <h3>Рекомендация</h3>
                    <button class="recommendation-close">&times;</button>
                </div>
                <div class="recommendation-body">
                    <div class="recommendation-result">
                        <div class="recommended-cheat">
                            <h4>${recommended.name}</h4>
                            <div class="recommendation-score">
                                <span class="score-label">Оценка:</span>
                                <span class="score-value">${Math.round(scores[0].score)}</span>
                            </div>
                            <div class="recommendation-reasons">
                                <h5>Почему рекомендуется:</h5>
                                <ul>
                                    <li>Высокий рейтинг: ${recommended.rating}/5</li>
                                    <li>Большое количество функций: ${Object.values(recommended.features).filter(f => f.present).length}</li>
                                    <li>Низкий риск детекта</li>
                                    <li>Популярность: ${this.formatNumber(recommended.downloads)} скачиваний</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="recommendation-footer">
                    <button class="btn-primary" id="downloadRecommended">Скачать рекомендованный</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.recommendation-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.recommendation-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#downloadRecommended').addEventListener('click', () => {
            modal.remove();
            notifications.success(`Начинается скачивание ${recommended.name}`, 'Скачивание');
        });
    }

    refreshComparisonModal() {
        const modal = document.querySelector('.comparison-modal');
        if (modal) {
            const tableBody = modal.querySelector('.comparison-body');
            if (tableBody) {
                tableBody.innerHTML = this.renderComparisonTable();
            }
        }
    }

    updateComparisonUI() {
        // Update comparison counter
        const counter = document.querySelector('.compare-counter');
        if (counter) {
            counter.textContent = this.compareList.length;
            counter.style.display = this.compareList.length > 0 ? 'block' : 'none';
        }

        // Update view comparison button
        const viewBtn = document.querySelector('.view-comparison-btn');
        if (viewBtn) {
            viewBtn.style.display = this.compareList.length >= 2 ? 'block' : 'none';
        }
    }

    updateCompareButtons() {
        document.querySelectorAll('.compare-btn').forEach(btn => {
            const gameCard = btn.closest('.game-card');
            const cheatId = gameCard.dataset.game;
            
            if (this.compareList.includes(cheatId)) {
                btn.classList.add('in-comparison');
                btn.innerHTML = '<i class="fas fa-check"></i> В сравнении';
                btn.title = 'Удалить из сравнения';
            } else {
                btn.classList.remove('in-comparison');
                btn.innerHTML = '<i class="fas fa-balance-scale"></i> Сравнить';
                btn.title = 'Добавить к сравнению';
            }
        });
    }

    saveCompareList() {
        localStorage.setItem('compareList', JSON.stringify(this.compareList));
    }

    addComparisonStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .compare-btn {
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.3);
                color: #8a2be2;
                padding: 8px 12px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 12px;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .compare-btn:hover {
                background: rgba(138, 43, 226, 0.2);
                transform: translateY(-2px);
            }

            .compare-btn.in-comparison {
                background: rgba(40, 167, 69, 0.2);
                border-color: rgba(40, 167, 69, 0.5);
                color: #28a745;
            }

            .compare-counter {
                position: absolute;
                top: -8px;
                right: -8px;
                background: #8a2be2;
                color: white;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                display: none;
                align-items: center;
                justify-content: center;
                font-size: 11px;
                font-weight: 600;
            }

            .view-comparison-btn {
                position: fixed;
                bottom: 90px;
                right: 20px;
                background: linear-gradient(135deg, #8a2be2, #9370db);
                border: none;
                color: white;
                padding: 12px 20px;
                border-radius: 25px;
                cursor: pointer;
                box-shadow: 0 4px 20px rgba(138, 43, 226, 0.4);
                transition: all 0.3s ease;
                display: none;
                align-items: center;
                gap: 8px;
                z-index: 9998;
            }

            .view-comparison-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 30px rgba(138, 43, 226, 0.6);
            }

            .comparison-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .comparison-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .comparison-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 90vw;
                max-height: 90vh;
                overflow: auto;
                width: 90%;
            }

            .comparison-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .comparison-header h3 {
                color: white;
                margin: 0;
                font-size: 24px;
            }

            .comparison-actions {
                display: flex;
                gap: 15px;
                align-items: center;
            }

            .clear-comparison-btn {
                background: rgba(220, 53, 69, 0.2);
                border: 1px solid rgba(220, 53, 69, 0.5);
                color: #dc3545;
                padding: 8px 15px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
            }

            .clear-comparison-btn:hover {
                background: rgba(220, 53, 69, 0.3);
            }

            .comparison-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .comparison-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .comparison-table-wrapper {
                overflow-x: auto;
                margin: 0 -30px;
                padding: 0 30px;
            }

            .comparison-table {
                width: 100%;
                border-collapse: collapse;
                background: rgba(10, 10, 10, 0.4);
                border-radius: 10px;
                overflow: hidden;
            }

            .comparison-table th,
            .comparison-table td {
                padding: 15px;
                text-align: left;
                border-bottom: 1px solid rgba(138, 43, 226, 0.1);
            }

            .comparison-table th {
                background: rgba(138, 43, 226, 0.1);
                color: #8a2be2;
                font-weight: 600;
                position: sticky;
                top: 0;
                z-index: 10;
            }

            .feature-column {
                min-width: 150px;
                font-weight: 600;
            }

            .cheat-column {
                min-width: 200px;
            }

            .cheat-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 10px;
            }

            .cheat-header h4 {
                margin: 0;
                color: white;
                font-size: 16px;
            }

            .remove-from-comparison {
                background: rgba(220, 53, 69, 0.2);
                border: none;
                color: #dc3545;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }

            .remove-from-comparison:hover {
                background: rgba(220, 53, 69, 0.4);
            }

            .info-row {
                background: rgba(20, 20, 20, 0.4);
            }

            .feature-row {
                background: rgba(30, 30, 30, 0.4);
            }

            .comparison-table tr:hover {
                background: rgba(138, 43, 226, 0.05);
            }

            .feature-present {
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 600;
            }

            .quality-отлично {
                background: rgba(40, 167, 69, 0.2);
                color: #28a745;
            }

            .quality-хорошо {
                background: rgba(255, 193, 7, 0.2);
                color: #ffc107;
            }

            .feature-absent {
                color: #666;
                font-size: 16px;
            }

            .price {
                color: #28a745;
                font-weight: 600;
            }

            .rating-stars {
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .rating-stars i {
                color: #ffc107;
                font-size: 12px;
            }

            .rating-text {
                color: #b8b8b8;
                font-size: 12px;
            }

            .detection-низкий {
                color: #28a745;
                font-weight: 600;
            }

            .detection-средний {
                color: #ffc107;
                font-weight: 600;
            }

            .detection-высокий {
                color: #dc3545;
                font-weight: 600;
            }

            .performance-высокий {
                color: #28a745;
                font-weight: 600;
            }

            .performance-средний {
                color: #ffc107;
                font-weight: 600;
            }

            .performance-низкий {
                color: #dc3545;
                font-weight: 600;
            }

            .ease-легко {
                color: #28a745;
                font-weight: 600;
            }

            .ease-средне {
                color: #ffc107;
                font-weight: 600;
            }

            .ease-сложно {
                color: #dc3545;
                font-weight: 600;
            }

            .comparison-footer {
                margin-top: 25px;
                text-align: center;
            }

            .recommendation-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10001;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .recommendation-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .recommendation-content {
                position: relative;
                background: linear-gradient(135deg, rgba(138, 43, 226, 0.95), rgba(147, 112, 219, 0.95));
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                color: white;
            }

            .recommendation-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .recommendation-header h3 {
                margin: 0;
                font-size: 24px;
            }

            .recommendation-close {
                background: none;
                border: none;
                color: rgba(255, 255, 255, 0.8);
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .recommendation-close:hover {
                background: rgba(255, 255, 255, 0.2);
            }

            .recommended-cheat h4 {
                margin: 0 0 15px 0;
                font-size: 20px;
            }

            .recommendation-score {
                margin-bottom: 20px;
                font-size: 18px;
            }

            .score-label {
                opacity: 0.8;
            }

            .score-value {
                font-weight: 700;
                font-size: 24px;
                margin-left: 10px;
            }

            .recommendation-reasons h5 {
                margin: 0 0 10px 0;
                font-size: 16px;
            }

            .recommendation-reasons ul {
                margin: 0;
                padding-left: 20px;
            }

            .recommendation-reasons li {
                margin-bottom: 5px;
                opacity: 0.9;
            }

            .recommendation-footer {
                margin-top: 25px;
                text-align: center;
            }

            @media (max-width: 768px) {
                .comparison-content {
                    padding: 20px;
                    width: 95%;
                }

                .comparison-table-wrapper {
                    margin: 0 -20px;
                    padding: 0 20px;
                }

                .comparison-table th,
                .comparison-table td {
                    padding: 10px;
                    font-size: 14px;
                }

                .cheat-header {
                    flex-direction: column;
                    gap: 5px;
                }

                .view-comparison-btn {
                    bottom: 90px;
                    right: 10px;
                    left: 10px;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Backup and Settings System
class BackupSystem {
    constructor() {
        this.backups = this.loadBackups();
        this.settings = this.loadSettings();
        this.currentConfig = this.loadCurrentConfig();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addBackupStyles();
        this.autoBackup();
        this.updateBackupUI();
    }

    setupEventListeners() {
        // Backup controls
        document.addEventListener('click', (e) => {
            if (e.target.closest('.create-backup-btn')) {
                this.createBackup();
            }
            if (e.target.closest('.restore-backup-btn')) {
                const backupId = e.target.closest('.restore-backup-btn').dataset.backupId;
                this.restoreBackup(backupId);
            }
            if (e.target.closest('.delete-backup-btn')) {
                const backupId = e.target.closest('.delete-backup-btn').dataset.backupId;
                this.deleteBackup(backupId);
            }
            if (e.target.closest('.export-backup-btn')) {
                const backupId = e.target.closest('.export-backup-btn').dataset.backupId;
                this.exportBackup(backupId);
            }
            if (e.target.closest('.import-backup-btn')) {
                this.importBackup();
            }
            if (e.target.closest('.sync-settings-btn')) {
                this.syncSettings();
            }
            if (e.target.closest('.reset-settings-btn')) {
                this.resetSettings();
            }
        });

        // Settings changes
        document.addEventListener('change', (e) => {
            if (e.target.closest('.settings-input')) {
                this.saveSettings();
            }
        });

        // Config changes
        document.addEventListener('input', (e) => {
            if (e.target.closest('.config-input')) {
                this.saveCurrentConfig();
            }
        });
    }

    loadBackups() {
        const saved = localStorage.getItem('configBackups');
        return saved ? JSON.parse(saved) : [];
    }

    loadSettings() {
        const saved = localStorage.getItem('userSettings');
        return saved ? JSON.parse(saved) : this.getDefaultSettings();
    }

    loadCurrentConfig() {
        const saved = localStorage.getItem('currentConfig');
        return saved ? JSON.parse(saved) : this.getDefaultConfig();
    }

    getDefaultSettings() {
        return {
            autoBackup: true,
            backupInterval: 24, // hours
            maxBackups: 10,
            syncOnStart: false,
            notifications: true,
            darkMode: true,
            language: 'ru',
            autoSave: true,
            exportFormat: 'json',
            compression: true
        };
    }

    getDefaultConfig() {
        return {
            aimbot: {
                enabled: true,
                smoothness: 50,
                fov: 90,
                bone: 'head'
            },
            wallhack: {
                enabled: true,
                boxEsp: true,
                nameEsp: true,
                healthEsp: true,
                distanceEsp: false
            },
            esp: {
                enabled: true,
                showEnemies: true,
                showAllies: false,
                showWeapons: true,
                maxDistance: 200
            },
            speed: {
                enabled: false,
                speedMultiplier: 1.5,
                autoSprint: true
            },
            triggerbot: {
                enabled: false,
                delay: 100,
                keybind: 'mouse5'
            },
            radar: {
                enabled: true,
                size: 200,
                position: 'bottom-right',
                transparency: 80
            },
            misc: {
                noRecoil: true,
                noSpread: false,
                antiAim: false,
                bhop: false
            }
        };
    }

    createBackup() {
        const backup = {
            id: 'backup_' + Date.now(),
            name: this.generateBackupName(),
            timestamp: new Date().toISOString(),
            config: JSON.parse(JSON.stringify(this.currentConfig)),
            settings: JSON.parse(JSON.stringify(this.settings)),
            version: '2.5.0',
            size: this.calculateBackupSize(),
            checksum: this.generateChecksum()
        };

        this.backups.unshift(backup);
        
        // Limit backups
        if (this.backups.length > this.settings.maxBackups) {
            this.backups = this.backups.slice(0, this.settings.maxBackups);
        }

        this.saveBackups();
        this.updateBackupUI();
        notifications.success(`Бэкап "${backup.name}" создан`, 'Резервное копирование');
    }

    generateBackupName() {
        const date = new Date();
        const options = { 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        };
        return `Бэкап ${date.toLocaleString('ru-RU', options)}`;
    }

    calculateBackupSize() {
        const data = JSON.stringify({ config: this.currentConfig, settings: this.settings });
        return new Blob([data]).size;
    }

    generateChecksum() {
        const data = JSON.stringify({ config: this.currentConfig, settings: this.settings });
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            const char = data.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString(16);
    }

    restoreBackup(backupId) {
        const backup = this.backups.find(b => b.id === backupId);
        if (!backup) return;

        // Verify checksum
        const currentChecksum = this.generateChecksum();
        if (backup.checksum !== currentChecksum) {
            notifications.warning('Проверка целостности не пройдена', 'Восстановление');
            return;
        }

        this.currentConfig = JSON.parse(JSON.stringify(backup.config));
        this.settings = JSON.parse(JSON.stringify(backup.settings));
        
        this.saveCurrentConfig();
        this.saveSettings();
        this.updateConfigUI();
        
        notifications.success(`Конфигурация "${backup.name}" восстановлена`, 'Восстановление');
    }

    deleteBackup(backupId) {
        const index = this.backups.findIndex(b => b.id === backupId);
        if (index > -1) {
            const backup = this.backups[index];
            this.backups.splice(index, 1);
            this.saveBackups();
            this.updateBackupUI();
            notifications.info(`Бэкап "${backup.name}" удален`, 'Резервное копирование');
        }
    }

    exportBackup(backupId) {
        const backup = this.backups.find(b => b.id === backupId);
        if (!backup) return;

        const data = {
            backup: backup,
            exportDate: new Date().toISOString(),
            exportedBy: 'Torfcheats Backup System'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${backup.name}.json`;
        a.click();
        URL.revokeObjectURL(url);

        notifications.success(`Бэкап "${backup.name}" экспортирован`, 'Экспорт');
    }

    importBackup() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    
                    if (!data.backup) {
                        throw new Error('Неверный формат бэкапа');
                    }

                    const backup = data.backup;
                    
                    // Verify backup integrity
                    const checksum = this.generateChecksum();
                    if (backup.checksum !== checksum) {
                        notifications.warning('Проверка целостности не пройдена', 'Импорт');
                        return;
                    }

                    // Add to backups
                    backup.id = 'imported_' + Date.now();
                    backup.name = `Импортирован: ${backup.name}`;
                    this.backups.unshift(backup);
                    
                    // Limit backups
                    if (this.backups.length > this.settings.maxBackups) {
                        this.backups = this.backups.slice(0, this.settings.maxBackups);
                    }

                    this.saveBackups();
                    this.updateBackupUI();
                    
                    notifications.success(`Бэкап "${backup.name}" импортирован`, 'Импорт');
                    
                } catch (error) {
                    notifications.error('Ошибка импорта бэкапа: ' + error.message, 'Импорт');
                }
            };
            
            reader.readAsText(file);
        };

        input.click();
    }

    syncSettings() {
        // Simulate cloud sync
        notifications.info('Синхронизация настроек...', 'Облако');
        
        setTimeout(() => {
            const syncData = {
                settings: this.settings,
                config: this.currentConfig,
                timestamp: new Date().toISOString(),
                deviceId: this.generateDeviceId()
            };

            // Simulate upload to cloud
            localStorage.setItem('cloudSync', JSON.stringify(syncData));
            
            notifications.success('Настройки синхронизированы с облаком', 'Облако');
        }, 2000);
    }

    resetSettings() {
        if (!confirm('Вы уверены, что хотите сбросить все настройки к значениям по умолчанию?')) {
            return;
        }

        this.settings = this.getDefaultSettings();
        this.currentConfig = this.getDefaultConfig();
        
        this.saveSettings();
        this.saveCurrentConfig();
        this.updateConfigUI();
        
        notifications.success('Настройки сброшены к значениям по умолчанию', 'Сброс');
    }

    autoBackup() {
        if (!this.settings.autoBackup) return;

        const lastBackup = localStorage.getItem('lastAutoBackup');
        const now = Date.now();
        const interval = this.settings.backupInterval * 60 * 60 * 1000; // Convert hours to ms

        if (!lastBackup || (now - parseInt(lastBackup)) > interval) {
            this.createBackup();
            localStorage.setItem('lastAutoBackup', now.toString());
        }

        // Schedule next auto backup
        setTimeout(() => this.autoBackup(), interval);
    }

    generateDeviceId() {
        let deviceId = localStorage.getItem('deviceId');
        if (!deviceId) {
            deviceId = 'device_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
            localStorage.setItem('deviceId', deviceId);
        }
        return deviceId;
    }

    updateConfigUI() {
        // Update config inputs
        Object.keys(this.currentConfig).forEach(section => {
            Object.keys(this.currentConfig[section]).forEach(key => {
                const input = document.querySelector(`[data-config="${section}.${key}"]`);
                if (input) {
                    if (input.type === 'checkbox') {
                        input.checked = this.currentConfig[section][key];
                    } else {
                        input.value = this.currentConfig[section][key];
                    }
                }
            });
        });
    }

    updateBackupUI() {
        // Update backup list
        const backupList = document.querySelector('.backup-list');
        if (backupList) {
            backupList.innerHTML = this.renderBackupList();
        }

        // Update backup count
        const backupCount = document.querySelector('.backup-count');
        if (backupCount) {
            backupCount.textContent = this.backups.length;
        }
    }

    renderBackupList() {
        if (this.backups.length === 0) {
            return '<p class="no-backups">Нет сохраненных бэкапов</p>';
        }

        return this.backups.map(backup => `
            <div class="backup-item" data-backup-id="${backup.id}">
                <div class="backup-info">
                    <h4 class="backup-name">${backup.name}</h4>
                    <div class="backup-meta">
                        <span class="backup-date">${this.formatDate(backup.timestamp)}</span>
                        <span class="backup-size">${this.formatFileSize(backup.size)}</span>
                        <span class="backup-version">v${backup.version}</span>
                    </div>
                </div>
                <div class="backup-actions">
                    <button class="restore-backup-btn" data-backup-id="${backup.id}" title="Восстановить">
                        <i class="fas fa-undo"></i>
                    </button>
                    <button class="export-backup-btn" data-backup-id="${backup.id}" title="Экспортировать">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="delete-backup-btn" data-backup-id="${backup.id}" title="Удалить">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    formatDate(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    saveBackups() {
        localStorage.setItem('configBackups', JSON.stringify(this.backups));
    }

    saveSettings() {
        localStorage.setItem('userSettings', JSON.stringify(this.settings));
    }

    saveCurrentConfig() {
        localStorage.setItem('currentConfig', JSON.stringify(this.currentConfig));
    }

    // Public methods
    getBackups() {
        return this.backups;
    }

    getSettings() {
        return this.settings;
    }

    getCurrentConfig() {
        return this.currentConfig;
    }

    addBackupStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .backup-section {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 20px;
            }

            .backup-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .backup-header h3 {
                color: #8a2be2;
                margin: 0;
                font-size: 20px;
            }

            .backup-actions-header {
                display: flex;
                gap: 10px;
            }

            .create-backup-btn,
            .import-backup-btn,
            .sync-settings-btn,
            .reset-settings-btn {
                padding: 8px 15px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .create-backup-btn {
                background: #8a2be2;
                color: white;
            }

            .create-backup-btn:hover {
                background: #7b2bc7;
            }

            .import-backup-btn {
                background: #28a745;
                color: white;
            }

            .import-backup-btn:hover {
                background: #218838;
            }

            .sync-settings-btn {
                background: #17a2b8;
                color: white;
            }

            .sync-settings-btn:hover {
                background: #138496;
            }

            .reset-settings-btn {
                background: #dc3545;
                color: white;
            }

            .reset-settings-btn:hover {
                background: #c82333;
            }

            .backup-stats {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 15px;
                margin-bottom: 20px;
            }

            .backup-stat {
                background: rgba(138, 43, 226, 0.05);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                text-align: center;
            }

            .backup-stat-value {
                font-size: 24px;
                font-weight: 700;
                color: #8a2be2;
                margin-bottom: 5px;
            }

            .backup-stat-label {
                color: #b8b8b8;
                font-size: 12px;
                text-transform: uppercase;
            }

            .backup-list {
                max-height: 400px;
                overflow-y: auto;
            }

            .backup-item {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                transition: all 0.3s ease;
            }

            .backup-item:hover {
                background: rgba(138, 43, 226, 0.05);
                transform: translateX(5px);
            }

            .backup-info h4 {
                color: white;
                margin: 0 0 8px 0;
                font-size: 16px;
            }

            .backup-meta {
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
            }

            .backup-meta span {
                color: #b8b8b8;
                font-size: 12px;
            }

            .backup-actions {
                display: flex;
                gap: 8px;
            }

            .restore-backup-btn,
            .export-backup-btn,
            .delete-backup-btn {
                background: none;
                border: 1px solid rgba(138, 43, 226, 0.3);
                color: #8a2be2;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }

            .restore-backup-btn:hover {
                background: rgba(40, 167, 69, 0.2);
                border-color: rgba(40, 167, 69, 0.5);
                color: #28a745;
            }

            .export-backup-btn:hover {
                background: rgba(23, 162, 184, 0.2);
                border-color: rgba(23, 162, 184, 0.5);
                color: #17a2b8;
            }

            .delete-backup-btn:hover {
                background: rgba(220, 53, 69, 0.2);
                border-color: rgba(220, 53, 69, 0.5);
                color: #dc3545;
            }

            .no-backups {
                text-align: center;
                color: #b8b8b8;
                padding: 40px;
                font-style: italic;
            }

            .settings-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                margin-top: 20px;
            }

            .settings-group {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 20px;
            }

            .settings-group h4 {
                color: #8a2be2;
                margin: 0 0 15px 0;
                font-size: 16px;
            }

            .setting-item {
                margin-bottom: 15px;
            }

            .setting-item:last-child {
                margin-bottom: 0;
            }

            .setting-item label {
                display: block;
                color: white;
                margin-bottom: 5px;
                font-size: 14px;
            }

            .setting-item input,
            .setting-item select {
                width: 100%;
                padding: 8px;
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 4px;
                color: white;
                font-size: 14px;
            }

            .setting-item input[type="checkbox"] {
                width: auto;
                margin-right: 8px;
            }

            .setting-item input:focus,
            .setting-item select:focus {
                outline: none;
                border-color: #8a2be2;
            }

            .config-section {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 20px;
            }

            .config-tabs {
                display: flex;
                gap: 5px;
                margin-bottom: 20px;
                border-bottom: 1px solid rgba(138, 43, 226, 0.2);
            }

            .config-tab {
                background: none;
                border: none;
                color: #b8b8b8;
                padding: 10px 20px;
                cursor: pointer;
                transition: all 0.3s ease;
                border-bottom: 2px solid transparent;
            }

            .config-tab.active {
                color: #8a2be2;
                border-bottom-color: #8a2be2;
            }

            .config-tab:hover {
                color: white;
            }

            .config-content {
                display: none;
            }

            .config-content.active {
                display: block;
            }

            .config-group {
                margin-bottom: 25px;
            }

            .config-group h4 {
                color: #8a2be2;
                margin: 0 0 15px 0;
                font-size: 18px;
            }

            .config-item {
                display: flex;
                align-items: center;
                margin-bottom: 15px;
                gap: 15px;
            }

            .config-item label {
                flex: 1;
                color: white;
                font-size: 14px;
            }

            .config-item input[type="checkbox"] {
                width: 20px;
                height: 20px;
            }

            .config-item input[type="range"] {
                flex: 2;
            }

            .config-item select {
                flex: 2;
                padding: 6px;
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 4px;
                color: white;
            }

            .config-item .range-value {
                min-width: 50px;
                text-align: center;
                color: #8a2be2;
                font-weight: 600;
            }

            @media (max-width: 768px) {
                .backup-header {
                    flex-direction: column;
                    gap: 15px;
                    align-items: stretch;
                }

                .backup-actions-header {
                    justify-content: center;
                }

                .backup-stats {
                    grid-template-columns: 1fr 1fr;
                }

                .backup-item {
                    flex-direction: column;
                    gap: 15px;
                    align-items: stretch;
                }

                .backup-actions {
                    justify-content: center;
                }

                .settings-grid {
                    grid-template-columns: 1fr;
                }

                .config-item {
                    flex-direction: column;
                    align-items: stretch;
                    gap: 10px;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Cheat Testing System
class TestingSystem {
    constructor() {
        this.testResults = this.loadTestResults();
        this.testConfigs = this.getTestConfigs();
        this.currentTest = null;
        this.testEnvironment = this.setupTestEnvironment();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addTestingStyles();
        this.updateTestingUI();
    }

    setupEventListeners() {
        // Test controls
        document.addEventListener('click', (e) => {
            if (e.target.closest('.start-test-btn')) {
                const testType = e.target.closest('.start-test-btn').dataset.testType;
                this.startTest(testType);
            }
            if (e.target.closest('.stop-test-btn')) {
                this.stopTest();
            }
            if (e.target.closest('.view-results-btn')) {
                const testId = e.target.closest('.view-results-btn').dataset.testId;
                this.viewTestResults(testId);
            }
            if (e.target.closest('.export-results-btn')) {
                const testId = e.target.closest('.export-results-btn').dataset.testId;
                this.exportTestResults(testId);
            }
            if (e.target.closest('.run-compatibility-test-btn')) {
                this.runCompatibilityTest();
            }
            if (e.target.closest('.run-performance-test-btn')) {
                this.runPerformanceTest();
            }
            if (e.target.closest('.run-security-test-btn')) {
                this.runSecurityTest();
            }
        });
    }

    loadTestResults() {
        const saved = localStorage.getItem('testResults');
        return saved ? JSON.parse(saved) : [];
    }

    getTestConfigs() {
        return {
            functionality: {
                name: 'Тест функциональности',
                duration: 300, // seconds
                tests: ['aimbot', 'wallhack', 'esp', 'speed', 'triggerbot'],
                description: 'Проверка основных функций читов'
            },
            performance: {
                name: 'Тест производительности',
                duration: 180,
                tests: ['fps', 'memory', 'cpu', 'latency'],
                description: 'Анализ влияния на производительность'
            },
            compatibility: {
                name: 'Тест совместимости',
                duration: 120,
                tests: ['game_versions', 'antivirus', 'drivers', 'os'],
                description: 'Проверка совместимости с системой'
            },
            security: {
                name: 'Тест безопасности',
                duration: 240,
                tests: ['detection', 'bans', 'reports', 'logs'],
                description: 'Анализ рисков обнаружения'
            },
            stress: {
                name: 'Стресс-тест',
                duration: 600,
                tests: ['long_session', 'multiple_features', 'high_load'],
                description: 'Проверка стабильности при нагрузке'
            }
        };
    }

    setupTestEnvironment() {
        return {
            systemInfo: this.getSystemInfo(),
            gameInfo: this.getGameInfo(),
            networkInfo: this.getNetworkInfo(),
            hardwareInfo: this.getHardwareInfo()
        };
    }

    getSystemInfo() {
        return {
            os: navigator.platform,
            browser: navigator.userAgent,
            language: navigator.language,
            cores: navigator.hardwareConcurrency || 4,
            memory: navigator.deviceMemory || 8,
            screenResolution: `${screen.width}x${screen.height}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        };
    }

    getGameInfo() {
        return {
            version: 'Latest',
            platform: 'PC',
            mode: 'Multiplayer',
            server: 'Official',
            region: 'EU'
        };
    }

    getNetworkInfo() {
        return {
            connection: navigator.connection ? navigator.connection.effectiveType : 'unknown',
            online: navigator.onLine,
            latency: 0, // Would need actual ping test
            bandwidth: navigator.connection ? navigator.connection.downlink : 0
        };
    }

    getHardwareInfo() {
        return {
            gpu: 'Unknown', // Would need WebGL detection
            ram: this.testEnvironment.systemInfo.memory + 'GB',
            cpu: 'Unknown',
            storage: 'SSD'
        };
    }

    startTest(testType) {
        if (this.currentTest) {
            notifications.warning('Тест уже выполняется', 'Тестирование');
            return;
        }

        const config = this.testConfigs[testType];
        if (!config) return;

        this.currentTest = {
            id: 'test_' + Date.now(),
            type: testType,
            name: config.name,
            startTime: new Date().toISOString(),
            endTime: null,
            status: 'running',
            progress: 0,
            results: {},
            environment: this.testEnvironment,
            config: config
        };

        notifications.info(`Начинается ${config.name}...`, 'Тестирование');
        this.runTestSimulation();
    }

    runTestSimulation() {
        if (!this.currentTest) return;

        const testDuration = this.currentTest.config.duration * 1000; // Convert to ms
        const updateInterval = 1000; // Update every second
        const progressStep = 100 / (testDuration / updateInterval);

        const testInterval = setInterval(() => {
            if (!this.currentTest) {
                clearInterval(testInterval);
                return;
            }

            this.currentTest.progress = Math.min(100, this.currentTest.progress + progressStep);
            this.updateTestProgress();

            // Simulate test results
            this.simulateTestResults();

            if (this.currentTest.progress >= 100) {
                clearInterval(testInterval);
                this.completeTest();
            }
        }, updateInterval);
    }

    simulateTestResults() {
        if (!this.currentTest) return;

        const testType = this.currentTest.type;
        const tests = this.currentTest.config.tests;

        tests.forEach(test => {
            if (!this.currentTest.results[test]) {
                this.currentTest.results[test] = {
                    status: 'running',
                    value: 0,
                    details: {}
                };
            }

            // Simulate different test types
            switch (testType) {
                case 'functionality':
                    this.simulateFunctionalityTest(test);
                    break;
                case 'performance':
                    this.simulatePerformanceTest(test);
                    break;
                case 'compatibility':
                    this.simulateCompatibilityTest(test);
                    break;
                case 'security':
                    this.simulateSecurityTest(test);
                    break;
                case 'stress':
                    this.simulateStressTest(test);
                    break;
            }
        });
    }

    simulateFunctionalityTest(test) {
        const result = this.currentTest.results[test];
        result.value = Math.random() * 100;
        result.status = result.value > 70 ? 'passed' : 'failed';
        result.details = {
            accuracy: Math.round(result.value),
            responseTime: Math.round(Math.random() * 50 + 10),
            reliability: Math.round(Math.random() * 30 + 70)
        };
    }

    simulatePerformanceTest(test) {
        const result = this.currentTest.results[test];
        const baseValues = {
            fps: 60,
            memory: 50,
            cpu: 30,
            latency: 20
        };
        
        result.value = baseValues[test] + (Math.random() - 0.5) * 20;
        result.status = result.value > baseValues[test] * 0.8 ? 'passed' : 'warning';
        result.details = {
            baseline: baseValues[test],
            current: Math.round(result.value),
            impact: Math.round(Math.abs(result.value - baseValues[test])),
            grade: this.getPerformanceGrade(result.value, baseValues[test])
        };
    }

    simulateCompatibilityTest(test) {
        const result = this.currentTest.results[test];
        result.value = Math.random() * 100;
        result.status = result.value > 60 ? 'passed' : 'failed';
        result.details = {
            compatible: result.status === 'passed',
            issues: result.status === 'failed' ? Math.floor(Math.random() * 3 + 1) : 0,
            warnings: Math.floor(Math.random() * 2),
            recommendations: this.getCompatibilityRecommendations(test)
        };
    }

    simulateSecurityTest(test) {
        const result = this.currentTest.results[test];
        result.value = Math.random() * 100;
        result.status = result.value > 80 ? 'safe' : result.value > 50 ? 'moderate' : 'risky';
        result.details = {
            riskLevel: result.status,
            detectionChance: Math.round(100 - result.value),
            banProbability: Math.round((100 - result.value) * 0.3),
            safetyScore: Math.round(result.value),
            recommendations: this.getSecurityRecommendations(result.value)
        };
    }

    simulateStressTest(test) {
        const result = this.currentTest.results[test];
        result.value = Math.random() * 100;
        result.status = result.value > 70 ? 'stable' : result.value > 40 ? 'unstable' : 'critical';
        result.details = {
            stability: result.status,
            crashes: result.status === 'critical' ? Math.floor(Math.random() * 3 + 1) : 0,
            memoryLeaks: Math.floor(Math.random() * 5),
            performance: Math.round(result.value),
            uptime: Math.round(Math.random() * 100)
        };
    }

    getPerformanceGrade(current, baseline) {
        const ratio = current / baseline;
        if (ratio > 0.9) return 'A';
        if (ratio > 0.8) return 'B';
        if (ratio > 0.7) return 'C';
        if (ratio > 0.6) return 'D';
        return 'F';
    }

    getCompatibilityRecommendations(test) {
        const recommendations = {
            game_versions: ['Обновите игру до последней версии', 'Проверьте совместимость патчей'],
            antivirus: ['Добавьте чит в исключения антивируса', 'Временно отключите защиту'],
            drivers: ['Обновите видеодрайверы', 'Проверьте совместимость DirectX'],
            os: ['Установите последние обновления Windows', 'Проверьте права администратора']
        };
        return recommendations[test] || [];
    }

    getSecurityRecommendations(score) {
        if (score > 80) return ['Используйте с осторожностью', 'Следите за обновлениями'];
        if (score > 50) return ['Ограничьте использование', 'Используйте на альтернативном аккаунте'];
        return ['Не рекомендуется использовать', 'Высокий риск бана'];
    }

    updateTestProgress() {
        const progressBar = document.querySelector('.test-progress-bar');
        const progressText = document.querySelector('.test-progress-text');
        const statusText = document.querySelector('.test-status-text');

        if (progressBar) {
            progressBar.style.width = `${this.currentTest.progress}%`;
        }
        if (progressText) {
            progressText.textContent = `${Math.round(this.currentTest.progress)}%`;
        }
        if (statusText && this.currentTest) {
            statusText.textContent = `Выполняется: ${this.currentTest.name}`;
        }
    }

    completeTest() {
        if (!this.currentTest) return;

        this.currentTest.endTime = new Date().toISOString();
        this.currentTest.status = 'completed';
        this.currentTest.overallScore = this.calculateOverallScore();

        this.testResults.unshift(this.currentTest);
        
        // Limit results
        if (this.testResults.length > 20) {
            this.testResults = this.testResults.slice(0, 20);
        }

        this.saveTestResults();
        this.updateTestingUI();

        notifications.success(`Тест "${this.currentTest.name}" завершен! Оценка: ${Math.round(this.currentTest.overallScore)}/100`, 'Тестирование');

        this.currentTest = null;
    }

    calculateOverallScore() {
        if (!this.currentTest) return 0;

        const results = Object.values(this.currentTest.results);
        const scores = results.map(result => {
            if (result.status === 'passed' || result.status === 'safe' || result.status === 'stable') return 100;
            if (result.status === 'warning' || result.status === 'moderate' || result.status === 'unstable') return 70;
            return 30;
        });

        return scores.reduce((sum, score) => sum + score, 0) / scores.length;
    }

    stopTest() {
        if (!this.currentTest) return;

        this.currentTest.endTime = new Date().toISOString();
        this.currentTest.status = 'stopped';
        this.currentTest.overallScore = this.calculateOverallScore();

        this.testResults.unshift(this.currentTest);
        this.saveTestResults();
        this.updateTestingUI();

        notifications.warning(`Тест "${this.currentTest.name}" остановлен`, 'Тестирование');

        this.currentTest = null;
    }

    viewTestResults(testId) {
        const test = this.testResults.find(t => t.id === testId);
        if (!test) return;

        const modal = document.createElement('div');
        modal.className = 'test-results-modal';
        modal.innerHTML = `
            <div class="test-results-overlay"></div>
            <div class="test-results-content">
                <div class="test-results-header">
                    <h3>Результаты теста: ${test.name}</h3>
                    <button class="test-results-close">&times;</button>
                </div>
                <div class="test-results-body">
                    ${this.renderTestResults(test)}
                </div>
                <div class="test-results-footer">
                    <button class="btn-secondary" id="closeResultsBtn">Закрыть</button>
                    <button class="btn-primary export-results-btn" data-test-id="${test.id}">Экспортировать</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.test-results-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.test-results-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#closeResultsBtn').addEventListener('click', () => {
            modal.remove();
        });
    }

    renderTestResults(test) {
        const duration = test.endTime ? 
            Math.round((new Date(test.endTime) - new Date(test.startTime)) / 1000) : 
            Math.round((Date.now() - new Date(test.startTime).getTime()) / 1000);

        let html = `
            <div class="test-summary">
                <div class="test-overview">
                    <div class="test-score">
                        <span class="score-value">${Math.round(test.overallScore || 0)}</span>
                        <span class="score-max">/100</span>
                    </div>
                    <div class="test-info">
                        <div class="test-status status-${test.status}">${this.getStatusText(test.status)}</div>
                        <div class="test-duration">Длительность: ${this.formatDuration(duration)}</div>
                        <div class="test-date">${this.formatDate(test.startTime)}</div>
                    </div>
                </div>
            </div>
            <div class="test-details">
                <h4>Детальные результаты:</h4>
                <div class="test-results-grid">
        `;

        Object.entries(test.results).forEach(([testName, result]) => {
            html += `
                <div class="test-result-item">
                    <div class="test-result-header">
                        <span class="test-name">${this.getTestName(testName)}</span>
                        <span class="test-status result-${result.status}">${this.getStatusText(result.status)}</span>
                    </div>
                    <div class="test-result-content">
                        <div class="test-value">${Math.round(result.value)}%</div>
                        <div class="test-details">
                            ${this.renderTestDetails(result.details)}
                        </div>
                    </div>
                </div>
            `;
        });

        html += `
                </div>
            </div>
            <div class="test-environment">
                <h4>Среда тестирования:</h4>
                <div class="env-info">
                    <div class="env-group">
                        <h5>Система:</h5>
                        <p>ОС: ${test.environment.systemInfo.os}</p>
                        <p>Браузер: ${test.environment.systemInfo.browser.split(' ')[0]}</p>
                        <p>Ядра: ${test.environment.systemInfo.cores}</p>
                        <p>Память: ${test.environment.systemInfo.memory}GB</p>
                    </div>
                    <div class="env-group">
                        <h5>Игра:</h5>
                        <p>Версия: ${test.environment.gameInfo.version}</p>
                        <p>Платформа: ${test.environment.gameInfo.platform}</p>
                        <p>Режим: ${test.environment.gameInfo.mode}</p>
                    </div>
                </div>
            </div>
        `;

        return html;
    }

    renderTestDetails(details) {
        let html = '<ul>';
        Object.entries(details).forEach(([key, value]) => {
            const label = this.getDetailLabel(key);
            html += `<li><strong>${label}:</strong> ${this.formatDetailValue(key, value)}</li>`;
        });
        html += '</ul>';
        return html;
    }

    getTestName(test) {
        const names = {
            aimbot: 'Aimbot',
            wallhack: 'Wallhack',
            esp: 'ESP',
            speed: 'Speed',
            triggerbot: 'TriggerBot',
            fps: 'FPS',
            memory: 'Память',
            cpu: 'CPU',
            latency: 'Задержка',
            game_versions: 'Версии игры',
            antivirus: 'Антивирус',
            drivers: 'Драйверы',
            os: 'ОС',
            detection: 'Детекция',
            bans: 'Баны',
            reports: 'Репорты',
            logs: 'Логи',
            long_session: 'Длительная сессия',
            multiple_features: 'Множественные функции',
            high_load: 'Высокая нагрузка'
        };
        return names[test] || test;
    }

    getDetailLabel(key) {
        const labels = {
            accuracy: 'Точность',
            responseTime: 'Время отклика',
            reliability: 'Надежность',
            baseline: 'Базовое значение',
            current: 'Текущее',
            impact: 'Влияние',
            grade: 'Оценка',
            compatible: 'Совместимость',
            issues: 'Проблемы',
            warnings: 'Предупреждения',
            recommendations: 'Рекомендации',
            riskLevel: 'Уровень риска',
            detectionChance: 'Шанс детекции',
            banProbability: 'Вероятность бана',
            safetyScore: 'Оценка безопасности',
            stability: 'Стабильность',
            crashes: 'Крэши',
            memoryLeaks: 'Утечки памяти',
            performance: 'Производительность',
            uptime: 'Время работы'
        };
        return labels[key] || key;
    }

    formatDetailValue(key, value) {
        if (Array.isArray(value)) {
            return value.map(v => `• ${v}`).join('<br>');
        }
        if (typeof value === 'boolean') {
            return value ? 'Да' : 'Нет';
        }
        if (key.includes('Time') || key.includes('latency')) {
            return `${value}мс`;
        }
        if (key.includes('memory')) {
            return `${value}MB`;
        }
        return value;
    }

    getStatusText(status) {
        const texts = {
            running: 'Выполняется',
            completed: 'Завершен',
            stopped: 'Остановлен',
            passed: 'Пройден',
            failed: 'Провален',
            warning: 'Предупреждение',
            safe: 'Безопасно',
            moderate: 'Умеренно',
            risky: 'Рискованно',
            stable: 'Стабильно',
            unstable: 'Нестабильно',
            critical: 'Критично'
        };
        return texts[status] || status;
    }

    formatDuration(seconds) {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        if (hours > 0) {
            return `${hours}ч ${minutes}м ${secs}с`;
        } else if (minutes > 0) {
            return `${minutes}м ${secs}с`;
        } else {
            return `${secs}с`;
        }
    }

    formatDate(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    exportTestResults(testId) {
        const test = this.testResults.find(t => t.id === testId);
        if (!test) return;

        const data = {
            test: test,
            exportDate: new Date().toISOString(),
            exportedBy: 'Torfcheats Testing System'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `test_results_${test.name}_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        notifications.success(`Результаты теста "${test.name}" экспортированы`, 'Экспорт');
    }

    runCompatibilityTest() {
        this.startTest('compatibility');
    }

    runPerformanceTest() {
        this.startTest('performance');
    }

    runSecurityTest() {
        this.startTest('security');
    }

    updateTestingUI() {
        // Update test results list
        const resultsList = document.querySelector('.test-results-list');
        if (resultsList) {
            resultsList.innerHTML = this.renderTestResultsList();
        }

        // Update test count
        const testCount = document.querySelector('.test-count');
        if (testCount) {
            testCount.textContent = this.testResults.length;
        }
    }

    renderTestResultsList() {
        if (this.testResults.length === 0) {
            return '<p class="no-tests">Нет выполненных тестов</p>';
        }

        return this.testResults.map(test => `
            <div class="test-result-item" data-test-id="${test.id}">
                <div class="test-result-info">
                    <h4 class="test-name">${test.name}</h4>
                    <div class="test-meta">
                        <span class="test-date">${this.formatDate(test.startTime)}</span>
                        <span class="test-score">${Math.round(test.overallScore || 0)}/100</span>
                        <span class="test-status status-${test.status}">${this.getStatusText(test.status)}</span>
                    </div>
                </div>
                <div class="test-result-actions">
                    <button class="view-results-btn" data-test-id="${test.id}" title="Просмотреть">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="export-results-btn" data-test-id="${test.id}" title="Экспортировать">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    saveTestResults() {
        localStorage.setItem('testResults', JSON.stringify(this.testResults));
    }

    // Public methods
    getTestResults() {
        return this.testResults;
    }

    getCurrentTest() {
        return this.currentTest;
    }

    addTestingStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .testing-section {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 20px;
            }

            .testing-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .testing-header h3 {
                color: #8a2be2;
                margin: 0;
                font-size: 20px;
            }

            .test-controls {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }

            .start-test-btn,
            .stop-test-btn,
            .run-compatibility-test-btn,
            .run-performance-test-btn,
            .run-security-test-btn {
                padding: 8px 15px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .start-test-btn {
                background: #28a745;
                color: white;
            }

            .start-test-btn:hover {
                background: #218838;
            }

            .stop-test-btn {
                background: #dc3545;
                color: white;
            }

            .stop-test-btn:hover {
                background: #c82333;
            }

            .run-compatibility-test-btn {
                background: #17a2b8;
                color: white;
            }

            .run-performance-test-btn {
                background: #ffc107;
                color: #212529;
            }

            .run-security-test-btn {
                background: #6f42c1;
                color: white;
            }

            .test-progress {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 8px;
                padding: 20px;
                margin-bottom: 20px;
                display: none;
            }

            .test-progress.active {
                display: block;
            }

            .test-progress-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
            }

            .test-status-text {
                color: #8a2be2;
                font-weight: 600;
            }

            .test-progress-text {
                color: #ffc107;
                font-weight: 600;
            }

            .test-progress-bar-container {
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 10px;
                height: 20px;
                overflow: hidden;
            }

            .test-progress-bar {
                height: 100%;
                background: linear-gradient(90deg, #8a2be2, #9370db);
                width: 0%;
                transition: width 0.3s ease;
            }

            .test-results-list {
                max-height: 400px;
                overflow-y: auto;
            }

            .test-result-item {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                transition: all 0.3s ease;
            }

            .test-result-item:hover {
                background: rgba(138, 43, 226, 0.05);
                transform: translateX(5px);
            }

            .test-result-info h4 {
                color: white;
                margin: 0 0 8px 0;
                font-size: 16px;
            }

            .test-meta {
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
            }

            .test-meta span {
                color: #b8b8b8;
                font-size: 12px;
            }

            .test-score {
                color: #8a2be2;
                font-weight: 600;
            }

            .test-status {
                padding: 2px 6px;
                border-radius: 10px;
                font-size: 10px;
                font-weight: 600;
                text-transform: uppercase;
            }

            .status-completed,
            .status-passed,
            .status-safe,
            .status-stable {
                background: rgba(40, 167, 69, 0.2);
                color: #28a745;
            }

            .status-running {
                background: rgba(255, 193, 7, 0.2);
                color: #ffc107;
            }

            .status-stopped,
            .status-failed,
            .status-risky,
            .status-critical {
                background: rgba(220, 53, 69, 0.2);
                color: #dc3545;
            }

            .status-warning,
            .status-moderate,
            .status-unstable {
                background: rgba(255, 193, 7, 0.2);
                color: #ffc107;
            }

            .test-result-actions {
                display: flex;
                gap: 8px;
            }

            .view-results-btn,
            .export-results-btn {
                background: none;
                border: 1px solid rgba(138, 43, 226, 0.3);
                color: #8a2be2;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }

            .view-results-btn:hover {
                background: rgba(138, 43, 226, 0.2);
            }

            .export-results-btn:hover {
                background: rgba(23, 162, 184, 0.2);
                border-color: rgba(23, 162, 184, 0.5);
                color: #17a2b8;
            }

            .no-tests {
                text-align: center;
                color: #b8b8b8;
                padding: 40px;
                font-style: italic;
            }

            .test-results-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .test-results-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .test-results-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 800px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .test-results-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .test-results-header h3 {
                color: white;
                margin: 0;
                font-size: 24px;
            }

            .test-results-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .test-results-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .test-summary {
                background: linear-gradient(135deg, rgba(138, 43, 226, 0.1), rgba(147, 112, 219, 0.1));
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 25px;
            }

            .test-overview {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 20px;
            }

            .test-score {
                text-align: center;
            }

            .score-value {
                display: block;
                font-size: 48px;
                font-weight: 700;
                color: #8a2be2;
                line-height: 1;
            }

            .score-max {
                font-size: 24px;
                color: #b8b8b8;
            }

            .test-info {
                flex: 1;
            }

            .test-details h4,
            .test-environment h4 {
                color: #8a2be2;
                margin: 0 0 15px 0;
                font-size: 18px;
            }

            .test-results-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 15px;
                margin-bottom: 25px;
            }

            .test-result-item {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
            }

            .test-result-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 10px;
            }

            .test-name {
                color: white;
                font-weight: 600;
            }

            .result-passed,
            .result-safe,
            .result-stable {
                color: #28a745;
            }

            .result-failed,
            .result-risky,
            .result-critical {
                color: #dc3545;
            }

            .result-warning,
            .result-moderate,
            .result-unstable {
                color: #ffc107;
            }

            .test-value {
                font-size: 24px;
                font-weight: 700;
                color: #8a2be2;
                margin-bottom: 10px;
            }

            .test-details ul {
                margin: 0;
                padding-left: 20px;
                color: #b8b8b8;
                font-size: 12px;
            }

            .test-details li {
                margin-bottom: 3px;
            }

            .env-info {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 20px;
            }

            .env-group h5 {
                color: #8a2be2;
                margin: 0 0 10px 0;
                font-size: 14px;
            }

            .env-group p {
                color: #b8b8b8;
                margin: 5px 0;
                font-size: 12px;
            }

            .test-results-footer {
                margin-top: 25px;
                display: flex;
                justify-content: flex-end;
                gap: 15px;
            }

            @media (max-width: 768px) {
                .testing-header {
                    flex-direction: column;
                    gap: 15px;
                    align-items: stretch;
                }

                .test-controls {
                    justify-content: center;
                }

                .test-overview {
                    flex-direction: column;
                    text-align: center;
                }

                .test-results-grid {
                    grid-template-columns: 1fr;
                }

                .env-info {
                    grid-template-columns: 1fr;
                }

                .test-results-content {
                    padding: 20px;
                    width: 95%;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Discord/Telegram Integration System
class SocialIntegration {
    constructor() {
        this.connections = this.loadConnections();
        this.notifications = this.loadNotificationSettings();
        this.webhooks = this.loadWebhooks();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addSocialStyles();
        this.updateSocialUI();
    }

    setupEventListeners() {
        // Social controls
        document.addEventListener('click', (e) => {
            if (e.target.closest('.connect-discord-btn')) {
                this.connectDiscord();
            }
            if (e.target.closest('.connect-telegram-btn')) {
                this.connectTelegram();
            }
            if (e.target.closest('.disconnect-social-btn')) {
                const platform = e.target.closest('.disconnect-social-btn').dataset.platform;
                this.disconnectSocial(platform);
            }
            if (e.target.closest('.test-notification-btn')) {
                const platform = e.target.closest('.test-notification-btn').dataset.platform;
                this.testNotification(platform);
            }
            if (e.target.closest('.share-achievement-btn')) {
                this.shareAchievement();
            }
            if (e.target.closest('.invite-friends-btn')) {
                this.inviteFriends();
            }
            if (e.target.closest('.sync-social-btn')) {
                this.syncSocialData();
            }
        });

        // Settings changes
        document.addEventListener('change', (e) => {
            if (e.target.closest('.social-notification-toggle')) {
                this.updateNotificationSettings();
            }
        });
    }

    loadConnections() {
        const saved = localStorage.getItem('socialConnections');
        return saved ? JSON.parse(saved) : {
            discord: {
                connected: false,
                username: '',
                userId: '',
                avatar: '',
                servers: [],
                lastSync: null
            },
            telegram: {
                connected: false,
                username: '',
                userId: '',
                chatId: '',
                lastSync: null
            }
        };
    }

    loadNotificationSettings() {
        const saved = localStorage.getItem('socialNotificationSettings');
        return saved ? JSON.parse(saved) : {
            discord: {
                achievements: true,
                levelUp: true,
                referrals: true,
                downloads: false,
                updates: true,
                maintenance: true
            },
            telegram: {
                achievements: true,
                levelUp: true,
                referrals: true,
                downloads: false,
                updates: true,
                maintenance: true
            }
        };
    }

    loadWebhooks() {
        const saved = localStorage.getItem('socialWebhooks');
        return saved ? JSON.parse(saved) : {
            discord: '',
            telegram: ''
        };
    }

    connectDiscord() {
        // Simulate Discord OAuth flow
        const modal = document.createElement('div');
        modal.className = 'discord-connect-modal';
        modal.innerHTML = `
            <div class="social-connect-overlay"></div>
            <div class="social-connect-content">
                <div class="social-connect-header">
                    <h3>Подключение Discord</h3>
                    <button class="social-connect-close">&times;</button>
                </div>
                <div class="social-connect-body">
                    <div class="discord-logo">
                        <i class="fab fa-discord"></i>
                    </div>
                    <p>Подключите ваш Discord аккаунт для получения уведомлений и доступа к эксклюзивным функциям</p>
                    <div class="connect-permissions">
                        <h4>Разрешения:</h4>
                        <ul>
                            <li><i class="fas fa-check"></i> Отправка уведомлений</li>
                            <li><i class="fas fa-check"></i> Доступ к профилю</li>
                            <li><i class="fas fa-check"></i> Участие в серверах</li>
                        </ul>
                    </div>
                    <div class="connect-actions">
                        <button class="btn-primary" id="authorizeDiscord">Авторизовать через Discord</button>
                        <button class="btn-secondary" id="cancelDiscord">Отмена</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.social-connect-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.social-connect-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#cancelDiscord').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#authorizeDiscord').addEventListener('click', () => {
            modal.remove();
            this.simulateDiscordAuth();
        });
    }

    simulateDiscordAuth() {
        notifications.info('Авторизация в Discord...', 'Социальные сети');

        setTimeout(() => {
            // Simulate successful auth
            this.connections.discord = {
                connected: true,
                username: 'User#' + Math.floor(Math.random() * 9999),
                userId: 'discord_' + Date.now(),
                avatar: `https://picsum.photos/seed/discord${Date.now()}/64/64.jpg`,
                servers: ['Torfcheats Community', 'Gaming Hub'],
                lastSync: new Date().toISOString()
            };

            this.saveConnections();
            this.updateSocialUI();
            
            notifications.success('Discord успешно подключен!', 'Социальные сети');
            
            // Send welcome notification
            this.sendSocialNotification('discord', 'welcome', {
                title: 'Добро пожаловать в Torfcheats!',
                message: 'Спасибо за подключение Discord. Теперь вы будете получать уведомления о важных событиях.',
                color: '#8a2be2'
            });
        }, 2000);
    }

    connectTelegram() {
        // Simulate Telegram bot connection
        const modal = document.createElement('div');
        modal.className = 'telegram-connect-modal';
        modal.innerHTML = `
            <div class="social-connect-overlay"></div>
            <div class="social-connect-content">
                <div class="social-connect-header">
                    <h3>Подключение Telegram</h3>
                    <button class="social-connect-close">&times;</button>
                </div>
                <div class="social-connect-body">
                    <div class="telegram-logo">
                        <i class="fab fa-telegram"></i>
                    </div>
                    <p>Подключите Telegram для получения уведомлений в реальном времени</p>
                    <div class="connect-steps">
                        <h4>Как подключить:</h4>
                        <ol>
                            <li>Найдите нашего бота <strong>@TorfcheatsBot</strong></li>
                            <li>Отправьте команду <code>/start</code></li>
                            <li>Нажмите кнопку "Подключить аккаунт"</li>
                            <li>Введите код: <strong>${this.generateTelegramCode()}</strong></li>
                        </ol>
                    </div>
                    <div class="connect-actions">
                        <button class="btn-primary" id="openTelegram">Открыть Telegram</button>
                        <button class="btn-secondary" id="cancelTelegram">Отмена</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.social-connect-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.social-connect-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#cancelTelegram').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#openTelegram').addEventListener('click', () => {
            modal.remove();
            this.simulateTelegramAuth();
        });
    }

    generateTelegramCode() {
        return Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    simulateTelegramAuth() {
        notifications.info('Подключение к Telegram...', 'Социальные сети');

        setTimeout(() => {
            // Simulate successful connection
            this.connections.telegram = {
                connected: true,
                username: '@user' + Math.floor(Math.random() * 9999),
                userId: 'telegram_' + Date.now(),
                chatId: 'chat_' + Math.random().toString(36).substring(2, 15),
                lastSync: new Date().toISOString()
            };

            this.saveConnections();
            this.updateSocialUI();
            
            notifications.success('Telegram успешно подключен!', 'Социальные сети');
            
            // Send welcome notification
            this.sendSocialNotification('telegram', 'welcome', {
                title: 'Добро пожаловать в Torfcheats!',
                message: 'Спасибо за подключение Telegram. Теперь вы будете получать уведомления о важных событиях.',
                emoji: '🎮'
            });
        }, 2000);
    }

    disconnectSocial(platform) {
        if (!confirm(`Вы уверены, что хотите отключить ${platform}?`)) {
            return;
        }

        this.connections[platform] = {
            connected: false,
            username: '',
            userId: '',
            avatar: '',
            servers: [],
            lastSync: null
        };

        if (platform === 'telegram') {
            this.connections.telegram.chatId = '';
        }

        this.saveConnections();
        this.updateSocialUI();
        
        notifications.info(`${platform} отключен`, 'Социальные сети');
    }

    testNotification(platform) {
        if (!this.connections[platform].connected) {
            notifications.warning(`Сначала подключите ${platform}`, 'Социальные сети');
            return;
        }

        const testData = {
            discord: {
                title: 'Тестовое уведомление',
                message: 'Это тестовое уведомление от Torfcheats',
                color: '#00ff00'
            },
            telegram: {
                title: 'Тестовое уведомление',
                message: 'Это тестовое уведомление от Torfcheats',
                emoji: '🔔'
            }
        };

        this.sendSocialNotification(platform, 'test', testData[platform]);
        notifications.success(`Тестовое уведомление отправлено в ${platform}`, 'Социальные сети');
    }

    shareAchievement() {
        if (!this.connections.discord.connected && !this.connections.telegram.connected) {
            notifications.warning('Сначала подключите социальную сеть', 'Социальные сети');
            return;
        }

        // Get latest achievement
        const achievements = JSON.parse(localStorage.getItem('achievements') || '[]');
        const latestAchievement = achievements[achievements.length - 1];

        if (!latestAchievement) {
            notifications.warning('Нет достижений для поделки', 'Социальные сети');
            return;
        }

        const shareData = {
            discord: {
                title: '🏆 Новое достижение!',
                message: `Я разблокировал достижение "${latestAchievement.name}" в Torfcheats!`,
                color: '#ffd700'
            },
            telegram: {
                title: '🏆 Новое достижение!',
                message: `Я разблокировал достижение "${latestAchievement.name}" в Torfcheats!`,
                emoji: '🏆'
            }
        };

        if (this.connections.discord.connected) {
            this.sendSocialNotification('discord', 'achievement', shareData.discord);
        }
        if (this.connections.telegram.connected) {
            this.sendSocialNotification('telegram', 'achievement', shareData.telegram);
        }

        notifications.success('Достижение поделено в социальных сетях', 'Социальные сети');
    }

    inviteFriends() {
        const referralCode = JSON.parse(localStorage.getItem('referralCode') || '"DEFAULT"');
        const inviteText = `Присоединяйся к Torfcheats! 🎮 Лучшие читы и моды. Используй мой реферальный код: ${referralCode}`;
        
        const modal = document.createElement('div');
        modal.className = 'invite-modal';
        modal.innerHTML = `
            <div class="social-connect-overlay"></div>
            <div class="social-connect-content">
                <div class="social-connect-header">
                    <h3>Пригласить друзей</h3>
                    <button class="social-connect-close">&times;</button>
                </div>
                <div class="social-connect-body">
                    <div class="invite-options">
                        <div class="invite-option">
                            <i class="fab fa-discord"></i>
                            <h4>Discord</h4>
                            <button class="btn-primary invite-discord-btn">Пригласить в Discord</button>
                        </div>
                        <div class="invite-option">
                            <i class="fab fa-telegram"></i>
                            <h4>Telegram</h4>
                            <button class="btn-primary invite-telegram-btn">Пригласить в Telegram</button>
                        </div>
                    </div>
                    <div class="invite-text">
                        <label>Текст приглашения:</label>
                        <textarea readonly>${inviteText}</textarea>
                        <button class="btn-secondary copy-invite-btn">Копировать текст</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.social-connect-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.social-connect-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.copy-invite-btn').addEventListener('click', () => {
            navigator.clipboard.writeText(inviteText);
            notifications.success('Текст приглашения скопирован', 'Социальные сети');
        });

        modal.querySelector('.invite-discord-btn').addEventListener('click', () => {
            if (this.connections.discord.connected) {
                this.sendSocialNotification('discord', 'invite', {
                    title: '🎮 Приглашение в Torfcheats',
                    message: inviteText,
                    color: '#8a2be2'
                });
                notifications.success('Приглашение отправлено в Discord', 'Социальные сети');
            } else {
                notifications.warning('Подключите Discord', 'Социальные сети');
            }
        });

        modal.querySelector('.invite-telegram-btn').addEventListener('click', () => {
            if (this.connections.telegram.connected) {
                this.sendSocialNotification('telegram', 'invite', {
                    title: '🎮 Приглашение в Torfcheats',
                    message: inviteText,
                    emoji: '🎮'
                });
                notifications.success('Приглашение отправлено в Telegram', 'Социальные сети');
            } else {
                notifications.warning('Подключите Telegram', 'Социальные сети');
            }
        });
    }

    syncSocialData() {
        notifications.info('Синхронизация данных...', 'Социальные сети');

        setTimeout(() => {
            // Simulate data sync
            const syncData = {
                level: JSON.parse(localStorage.getItem('userLevel') || '1'),
                points: JSON.parse(localStorage.getItem('userPoints') || '0'),
                achievements: JSON.parse(localStorage.getItem('achievements') || '[]'),
                referrals: JSON.parse(localStorage.getItem('referrals') || '[]')
            };

            // Update last sync time
            if (this.connections.discord.connected) {
                this.connections.discord.lastSync = new Date().toISOString();
            }
            if (this.connections.telegram.connected) {
                this.connections.telegram.lastSync = new Date().toISOString();
            }

            this.saveConnections();
            
            notifications.success('Данные синхронизированы', 'Социальные сети');
        }, 1500);
    }

    sendSocialNotification(platform, type, data) {
        // Simulate sending notification
        console.log(`Sending ${type} notification to ${platform}:`, data);

        // In real implementation, this would make actual API calls
        // For Discord: send webhook to Discord channel
        // For Telegram: send message via Telegram Bot API
        
        // Store notification for history
        const notification = {
            id: 'notif_' + Date.now(),
            platform: platform,
            type: type,
            data: data,
            timestamp: new Date().toISOString(),
            status: 'sent'
        };

        const history = JSON.parse(localStorage.getItem('socialNotificationHistory') || '[]');
        history.unshift(notification);
        
        // Limit history to 50 notifications
        if (history.length > 50) {
            history.splice(50);
        }
        
        localStorage.setItem('socialNotificationHistory', JSON.stringify(history));
    }

    // Public API for other systems to send notifications
    notifyAchievement(achievement) {
        const platforms = [];
        if (this.connections.discord.connected && this.notifications.discord.achievements) {
            platforms.push('discord');
        }
        if (this.connections.telegram.connected && this.notifications.telegram.achievements) {
            platforms.push('telegram');
        }

        platforms.forEach(platform => {
            const notificationData = {
                discord: {
                    title: '🏆 Новое достижение!',
                    message: `Разблокировано достижение "${achievement.name}"`,
                    description: achievement.description,
                    color: '#ffd700'
                },
                telegram: {
                    title: '🏆 Новое достижение!',
                    message: `Разблокировано достижение "${achievement.name}"\n${achievement.description}`,
                    emoji: '🏆'
                }
            };

            this.sendSocialNotification(platform, 'achievement', notificationData[platform]);
        });
    }

    notifyLevelUp(level) {
        const platforms = [];
        if (this.connections.discord.connected && this.notifications.discord.levelUp) {
            platforms.push('discord');
        }
        if (this.connections.telegram.connected && this.notifications.telegram.levelUp) {
            platforms.push('telegram');
        }

        platforms.forEach(platform => {
            const notificationData = {
                discord: {
                    title: '⬆️ Новый уровень!',
                    message: `Поздравляем! Вы достигли уровня ${level}`,
                    color: '#00ff00'
                },
                telegram: {
                    title: '⬆️ Новый уровень!',
                    message: `Поздравляем! Вы достигли уровня ${level}`,
                    emoji: '⬆️'
                }
            };

            this.sendSocialNotification(platform, 'levelup', notificationData[platform]);
        });
    }

    updateNotificationSettings() {
        // Update settings from UI
        const discordToggles = document.querySelectorAll('.discord-notification-toggle');
        const telegramToggles = document.querySelectorAll('.telegram-notification-toggle');

        discordToggles.forEach(toggle => {
            const setting = toggle.dataset.setting;
            this.notifications.discord[setting] = toggle.checked;
        });

        telegramToggles.forEach(toggle => {
            const setting = toggle.dataset.setting;
            this.notifications.telegram[setting] = toggle.checked;
        });

        this.saveNotificationSettings();
    }

    updateSocialUI() {
        // Update connection status
        const discordStatus = document.querySelector('.discord-status');
        const telegramStatus = document.querySelector('.telegram-status');

        if (discordStatus) {
            if (this.connections.discord.connected) {
                discordStatus.innerHTML = `
                    <div class="social-connected">
                        <img src="${this.connections.discord.avatar}" alt="Discord Avatar">
                        <span>${this.connections.discord.username}</span>
                        <button class="disconnect-social-btn" data-platform="discord">Отключить</button>
                    </div>
                `;
            } else {
                discordStatus.innerHTML = `
                    <div class="social-disconnected">
                        <i class="fab fa-discord"></i>
                        <span>Не подключен</span>
                        <button class="connect-discord-btn">Подключить</button>
                    </div>
                `;
            }
        }

        if (telegramStatus) {
            if (this.connections.telegram.connected) {
                telegramStatus.innerHTML = `
                    <div class="social-connected">
                        <i class="fab fa-telegram"></i>
                        <span>${this.connections.telegram.username}</span>
                        <button class="disconnect-social-btn" data-platform="telegram">Отключить</button>
                    </div>
                `;
            } else {
                telegramStatus.innerHTML = `
                    <div class="social-disconnected">
                        <i class="fab fa-telegram"></i>
                        <span>Не подключен</span>
                        <button class="connect-telegram-btn">Подключить</button>
                    </div>
                `;
            }
        }

        // Update notification toggles
        Object.keys(this.notifications.discord).forEach(setting => {
            const toggle = document.querySelector(`.discord-notification-toggle[data-setting="${setting}"]`);
            if (toggle) {
                toggle.checked = this.notifications.discord[setting];
                toggle.disabled = !this.connections.discord.connected;
            }
        });

        Object.keys(this.notifications.telegram).forEach(setting => {
            const toggle = document.querySelector(`.telegram-notification-toggle[data-setting="${setting}"]`);
            if (toggle) {
                toggle.checked = this.notifications.telegram[setting];
                toggle.disabled = !this.connections.telegram.connected;
            }
        });
    }

    saveConnections() {
        localStorage.setItem('socialConnections', JSON.stringify(this.connections));
    }

    saveNotificationSettings() {
        localStorage.setItem('socialNotificationSettings', JSON.stringify(this.notifications));
    }

    saveWebhooks() {
        localStorage.setItem('socialWebhooks', JSON.stringify(this.webhooks));
    }

    // Public methods
    getConnections() {
        return this.connections;
    }

    getNotificationSettings() {
        return this.notifications;
    }

    addSocialStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .social-section {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 20px;
            }

            .social-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .social-header h3 {
                color: #8a2be2;
                margin: 0;
                font-size: 20px;
            }

            .social-actions {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }

            .share-achievement-btn,
            .invite-friends-btn,
            .sync-social-btn {
                padding: 8px 15px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .share-achievement-btn {
                background: #ffd700;
                color: #212529;
            }

            .share-achievement-btn:hover {
                background: #ffed4e;
            }

            .invite-friends-btn {
                background: #28a745;
                color: white;
            }

            .invite-friends-btn:hover {
                background: #218838;
            }

            .sync-social-btn {
                background: #17a2b8;
                color: white;
            }

            .sync-social-btn:hover {
                background: #138496;
            }

            .social-platforms {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
                margin-bottom: 25px;
            }

            .social-platform {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 10px;
                padding: 20px;
            }

            .social-platform-header {
                display: flex;
                align-items: center;
                gap: 15px;
                margin-bottom: 20px;
            }

            .social-platform-header i {
                font-size: 32px;
                color: #8a2be2;
            }

            .social-platform-header h4 {
                color: white;
                margin: 0;
                font-size: 18px;
            }

            .social-connected {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px;
                background: rgba(40, 167, 69, 0.1);
                border: 1px solid rgba(40, 167, 69, 0.3);
                border-radius: 8px;
            }

            .social-connected img {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                object-fit: cover;
            }

            .social-connected span {
                color: #28a745;
                font-weight: 600;
                flex: 1;
            }

            .social-disconnected {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px;
                background: rgba(220, 53, 69, 0.1);
                border: 1px solid rgba(220, 53, 69, 0.3);
                border-radius: 8px;
            }

            .social-disconnected i {
                color: #dc3545;
            }

            .social-disconnected span {
                color: #dc3545;
                flex: 1;
            }

            .connect-discord-btn,
            .connect-telegram-btn,
            .disconnect-social-btn,
            .test-notification-btn {
                padding: 6px 12px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 12px;
                transition: all 0.3s ease;
            }

            .connect-discord-btn,
            .connect-telegram-btn {
                background: #8a2be2;
                color: white;
            }

            .connect-discord-btn:hover,
            .connect-telegram-btn:hover {
                background: #7b2bc7;
            }

            .disconnect-social-btn {
                background: #dc3545;
                color: white;
            }

            .disconnect-social-btn:hover {
                background: #c82333;
            }

            .test-notification-btn {
                background: #17a2b8;
                color: white;
            }

            .test-notification-btn:hover {
                background: #138496;
            }

            .notification-settings {
                margin-top: 20px;
            }

            .notification-settings h5 {
                color: #8a2be2;
                margin: 0 0 15px 0;
                font-size: 16px;
            }

            .notification-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 10px;
                padding: 10px;
                background: rgba(138, 43, 226, 0.05);
                border-radius: 6px;
            }

            .notification-item label {
                color: white;
                font-size: 14px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .social-notification-toggle {
                width: 20px;
                height: 20px;
                cursor: pointer;
            }

            .social-notification-toggle:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }

            .social-connect-modal,
            .invite-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .social-connect-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .social-connect-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                color: white;
            }

            .social-connect-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .social-connect-header h3 {
                margin: 0;
                font-size: 24px;
            }

            .social-connect-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .social-connect-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .discord-logo,
            .telegram-logo {
                text-align: center;
                margin-bottom: 20px;
            }

            .discord-logo i,
            .telegram-logo i {
                font-size: 64px;
                color: #8a2be2;
            }

            .connect-permissions,
            .connect-steps {
                background: rgba(138, 43, 226, 0.05);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                margin-bottom: 20px;
            }

            .connect-permissions h4,
            .connect-steps h4 {
                color: #8a2be2;
                margin: 0 0 10px 0;
                font-size: 16px;
            }

            .connect-permissions ul,
            .connect-steps ol {
                margin: 0;
                padding-left: 20px;
                color: #b8b8b8;
            }

            .connect-permissions li,
            .connect-steps li {
                margin-bottom: 5px;
            }

            .connect-permissions i {
                color: #28a745;
                margin-right: 8px;
            }

            .connect-steps code {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
                padding: 2px 6px;
                border-radius: 4px;
                font-family: monospace;
            }

            .connect-actions {
                display: flex;
                gap: 15px;
                justify-content: center;
            }

            .invite-options {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
                margin-bottom: 20px;
            }

            .invite-option {
                text-align: center;
                padding: 20px;
                background: rgba(138, 43, 226, 0.05);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
            }

            .invite-option i {
                font-size: 32px;
                color: #8a2be2;
                margin-bottom: 10px;
            }

            .invite-option h4 {
                color: white;
                margin: 0 0 15px 0;
            }

            .invite-text {
                margin-top: 20px;
            }

            .invite-text label {
                display: block;
                color: white;
                margin-bottom: 8px;
                font-size: 14px;
            }

            .invite-text textarea {
                width: 100%;
                height: 80px;
                padding: 10px;
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 6px;
                color: white;
                font-family: inherit;
                font-size: 14px;
                resize: vertical;
                margin-bottom: 10px;
            }

            .copy-invite-btn {
                width: 100%;
            }

            @media (max-width: 768px) {
                .social-platforms {
                    grid-template-columns: 1fr;
                }

                .social-actions {
                    justify-content: center;
                }

                .invite-options {
                    grid-template-columns: 1fr;
                }

                .connect-actions {
                    flex-direction: column;
                }

                .connect-actions button {
                    width: 100%;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Server Monitoring System
class ServerMonitor {
    constructor() {
        this.servers = this.loadServers();
        this.alerts = this.loadAlerts();
        this.settings = this.loadSettings();
        this.monitoringInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addMonitorStyles();
        this.startMonitoring();
        this.updateMonitorUI();
    }

    setupEventListeners() {
        // Monitor controls
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-server-btn')) {
                this.addServer();
            }
            if (e.target.closest('.refresh-server-btn')) {
                const serverId = e.target.closest('.refresh-server-btn').dataset.serverId;
                this.refreshServer(serverId);
            }
            if (e.target.closest('.delete-server-btn')) {
                const serverId = e.target.closest('.delete-server-btn').dataset.serverId;
                this.deleteServer(serverId);
            }
            if (e.target.closest('.toggle-monitoring-btn')) {
                this.toggleMonitoring();
            }
            if (e.target.closest('.clear-alerts-btn')) {
                this.clearAlerts();
            }
            if (e.target.closest('.export-monitor-data-btn')) {
                this.exportMonitorData();
            }
        });

        // Settings changes
        document.addEventListener('change', (e) => {
            if (e.target.closest('.monitor-setting-input')) {
                this.updateSettings();
            }
        });
    }

    loadServers() {
        const saved = localStorage.getItem('monitoredServers');
        return saved ? JSON.parse(saved) : this.getDefaultServers();
    }

    loadAlerts() {
        const saved = localStorage.getItem('serverAlerts');
        return saved ? JSON.parse(saved) : [];
    }

    loadSettings() {
        const saved = localStorage.getItem('monitorSettings');
        return saved ? JSON.parse(saved) : this.getDefaultSettings();
    }

    getDefaultServers() {
        return [
            {
                id: 'server_1',
                name: 'EU Main Server',
                location: 'Frankfurt, Germany',
                ip: '185.123.45.67',
                port: 25565,
                type: 'game',
                status: 'online',
                players: {
                    online: 245,
                    max: 500
                },
                performance: {
                    cpu: 45,
                    memory: 62,
                    disk: 78,
                    network: 23
                },
                uptime: 99.8,
                lastCheck: new Date().toISOString(),
                responseTime: 42
            },
            {
                id: 'server_2',
                name: 'US West Server',
                location: 'Los Angeles, USA',
                ip: '192.168.1.100',
                port: 25565,
                type: 'game',
                status: 'online',
                players: {
                    online: 189,
                    max: 400
                },
                performance: {
                    cpu: 38,
                    memory: 55,
                    disk: 71,
                    network: 31
                },
                uptime: 98.5,
                lastCheck: new Date().toISOString(),
                responseTime: 156
            },
            {
                id: 'server_3',
                name: 'API Gateway',
                location: 'Amsterdam, Netherlands',
                ip: '45.67.89.123',
                port: 443,
                type: 'api',
                status: 'online',
                players: null,
                performance: {
                    cpu: 22,
                    memory: 34,
                    disk: 45,
                    network: 67
                },
                uptime: 99.9,
                lastCheck: new Date().toISOString(),
                responseTime: 28
            },
            {
                id: 'server_4',
                name: 'Database Server',
                location: 'London, UK',
                ip: '10.0.0.50',
                port: 3306,
                type: 'database',
                status: 'warning',
                players: null,
                performance: {
                    cpu: 78,
                    memory: 82,
                    disk: 91,
                    network: 45
                },
                uptime: 95.2,
                lastCheck: new Date().toISOString(),
                responseTime: 89
            }
        ];
    }

    getDefaultSettings() {
        return {
            monitoringEnabled: true,
            checkInterval: 30, // seconds
            alertThreshold: {
                cpu: 80,
                memory: 85,
                disk: 90,
                responseTime: 200
            },
            notifications: {
                email: true,
                discord: true,
                telegram: false
            },
            autoRefresh: true,
            historyRetention: 7 // days
        };
    }

    startMonitoring() {
        if (!this.settings.monitoringEnabled) return;

        this.monitoringInterval = setInterval(() => {
            this.checkAllServers();
        }, this.settings.checkInterval * 1000);
    }

    stopMonitoring() {
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }
    }

    checkAllServers() {
        this.servers.forEach(server => {
            this.checkServer(server);
        });
        this.updateMonitorUI();
    }

    checkServer(server) {
        // Simulate server check
        const now = new Date();
        
        // Random performance fluctuations
        const cpuChange = (Math.random() - 0.5) * 10;
        const memoryChange = (Math.random() - 0.5) * 8;
        const networkChange = (Math.random() - 0.5) * 15;
        const responseChange = (Math.random() - 0.5) * 20;

        server.performance.cpu = Math.max(0, Math.min(100, server.performance.cpu + cpuChange));
        server.performance.memory = Math.max(0, Math.min(100, server.performance.memory + memoryChange));
        server.performance.network = Math.max(0, Math.min(100, server.performance.network + networkChange));
        server.responseTime = Math.max(10, server.responseTime + responseChange);

        // Update player count for game servers
        if (server.type === 'game' && server.players) {
            const playerChange = Math.floor((Math.random() - 0.5) * 20);
            server.players.online = Math.max(0, Math.min(server.players.max, server.players.online + playerChange));
        }

        // Determine status
        const oldStatus = server.status;
        server.status = this.determineServerStatus(server);
        server.lastCheck = now.toISOString();

        // Check for alerts
        this.checkAlerts(server, oldStatus);

        // Save server data
        this.saveServers();
    }

    determineServerStatus(server) {
        if (server.performance.cpu > this.settings.alertThreshold.cpu ||
            server.performance.memory > this.settings.alertThreshold.memory ||
            server.performance.disk > this.settings.alertThreshold.disk) {
            return 'critical';
        }

        if (server.performance.cpu > this.settings.alertThreshold.cpu * 0.8 ||
            server.performance.memory > this.settings.alertThreshold.memory * 0.8 ||
            server.responseTime > this.settings.alertThreshold.responseTime) {
            return 'warning';
        }

        return 'online';
    }

    checkAlerts(server, oldStatus) {
        // Status change alert
        if (oldStatus !== server.status) {
            this.createAlert('status_change', {
                serverId: server.id,
                serverName: server.name,
                oldStatus: oldStatus,
                newStatus: server.status,
                timestamp: new Date().toISOString()
            });
        }

        // Performance alerts
        if (server.performance.cpu > this.settings.alertThreshold.cpu) {
            this.createAlert('high_cpu', {
                serverId: server.id,
                serverName: server.name,
                value: server.performance.cpu,
                threshold: this.settings.alertThreshold.cpu,
                timestamp: new Date().toISOString()
            });
        }

        if (server.performance.memory > this.settings.alertThreshold.memory) {
            this.createAlert('high_memory', {
                serverId: server.id,
                serverName: server.name,
                value: server.performance.memory,
                threshold: this.settings.alertThreshold.memory,
                timestamp: new Date().toISOString()
            });
        }

        if (server.responseTime > this.settings.alertThreshold.responseTime) {
            this.createAlert('high_response_time', {
                serverId: server.id,
                serverName: server.name,
                value: server.responseTime,
                threshold: this.settings.alertThreshold.responseTime,
                timestamp: new Date().toISOString()
            });
        }
    }

    createAlert(type, data) {
        // Check if similar alert already exists
        const existingAlert = this.alerts.find(alert => 
            alert.type === type && 
            alert.serverId === data.serverId &&
            alert.resolved === false
        );

        if (existingAlert) return; // Don't duplicate alerts

        const alert = {
            id: 'alert_' + Date.now(),
            type: type,
            serverId: data.serverId,
            serverName: data.serverName,
            data: data,
            timestamp: data.timestamp,
            resolved: false,
            message: this.getAlertMessage(type, data)
        };

        this.alerts.unshift(alert);
        
        // Limit alerts
        if (this.alerts.length > 100) {
            this.alerts = this.alerts.slice(0, 100);
        }

        this.saveAlerts();
        this.updateAlertUI();

        // Show notification
        notifications.warning(alert.message, 'Мониторинг серверов');
    }

    getAlertMessage(type, data) {
        const messages = {
            status_change: `Статус сервера "${data.serverName}" изменился с "${data.oldStatus}" на "${data.newStatus}"`,
            high_cpu: `Высокая загрузка CPU на сервере "${data.serverName}": ${data.value}% (порог: ${data.threshold}%)`,
            high_memory: `Высокая загрузка памяти на сервере "${data.serverName}": ${data.value}% (порог: ${data.threshold}%)`,
            high_response_time: `Высокое время ответа на сервере "${data.serverName}": ${data.value}мс (порог: ${data.threshold}мс)`,
            server_down: `Сервер "${data.serverName}" недоступен`,
            disk_space: `Мало места на диске сервера "${data.serverName}": ${data.value}% (порог: ${data.threshold}%)`
        };

        return messages[type] || `Обнаружена проблема на сервере "${data.serverName}"`;
    }

    addServer() {
        const modal = document.createElement('div');
        modal.className = 'add-server-modal';
        modal.innerHTML = `
            <div class="server-monitor-overlay"></div>
            <div class="server-monitor-content">
                <div class="server-monitor-header">
                    <h3>Добавить сервер</h3>
                    <button class="server-monitor-close">&times;</button>
                </div>
                <div class="server-monitor-body">
                    <form id="addServerForm">
                        <div class="form-group">
                            <label for="serverName">Название сервера</label>
                            <input type="text" id="serverName" required>
                        </div>
                        <div class="form-group">
                            <label for="serverLocation">Локация</label>
                            <input type="text" id="serverLocation" placeholder="Город, Страна">
                        </div>
                        <div class="form-group">
                            <label for="serverIP">IP адрес</label>
                            <input type="text" id="serverIP" required pattern="^(?:[0-9]{1,3}\\.){3}[0-9]{1,3}$">
                        </div>
                        <div class="form-group">
                            <label for="serverPort">Порт</label>
                            <input type="number" id="serverPort" value="25565" min="1" max="65535">
                        </div>
                        <div class="form-group">
                            <label for="serverType">Тип сервера</label>
                            <select id="serverType">
                                <option value="game">Игровой сервер</option>
                                <option value="api">API сервер</option>
                                <option value="database">База данных</option>
                                <option value="web">Web сервер</option>
                                <option value="other">Другое</option>
                            </select>
                        </div>
                        <div class="form-actions">
                            <button type="submit" class="btn-primary">Добавить</button>
                            <button type="button" class="btn-secondary" id="cancelAddServer">Отмена</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.server-monitor-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.server-monitor-overlay').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#cancelAddServer').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('#addServerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            
            const newServer = {
                id: 'server_' + Date.now(),
                name: modal.querySelector('#serverName').value,
                location: modal.querySelector('#serverLocation').value,
                ip: modal.querySelector('#serverIP').value,
                port: parseInt(modal.querySelector('#serverPort').value),
                type: modal.querySelector('#serverType').value,
                status: 'checking',
                players: modal.querySelector('#serverType').value === 'game' ? { online: 0, max: 100 } : null,
                performance: {
                    cpu: 0,
                    memory: 0,
                    disk: 0,
                    network: 0
                },
                uptime: 0,
                lastCheck: new Date().toISOString(),
                responseTime: 0
            };

            this.servers.push(newServer);
            this.saveServers();
            this.updateMonitorUI();
            
            modal.remove();
            notifications.success(`Сервер "${newServer.name}" добавлен`, 'Мониторинг серверов');

            // Check server immediately
            setTimeout(() => this.checkServer(newServer), 1000);
        });
    }

    refreshServer(serverId) {
        const server = this.servers.find(s => s.id === serverId);
        if (!server) return;

        server.status = 'checking';
        this.updateMonitorUI();

        setTimeout(() => {
            this.checkServer(server);
            notifications.success(`Сервер "${server.name}" обновлен`, 'Мониторинг серверов');
        }, 1000);
    }

    deleteServer(serverId) {
        if (!confirm('Вы уверены, что хотите удалить этот сервер из мониторинга?')) {
            return;
        }

        const index = this.servers.findIndex(s => s.id === serverId);
        if (index > -1) {
            const server = this.servers[index];
            this.servers.splice(index, 1);
            this.saveServers();
            this.updateMonitorUI();
            
            notifications.info(`Сервер "${server.name}" удален`, 'Мониторинг серверов');
        }
    }

    toggleMonitoring() {
        this.settings.monitoringEnabled = !this.settings.monitoringEnabled;
        this.saveSettings();

        if (this.settings.monitoringEnabled) {
            this.startMonitoring();
            notifications.success('Мониторинг включен', 'Мониторинг серверов');
        } else {
            this.stopMonitoring();
            notifications.info('Мониторинг выключен', 'Мониторинг серверов');
        }

        this.updateMonitorUI();
    }

    clearAlerts() {
        if (!confirm('Вы уверены, что хотите удалить все оповещения?')) {
            return;
        }

        this.alerts = [];
        this.saveAlerts();
        this.updateAlertUI();
        
        notifications.info('Оповещения очищены', 'Мониторинг серверов');
    }

    exportMonitorData() {
        const data = {
            servers: this.servers,
            alerts: this.alerts,
            settings: this.settings,
            exportDate: new Date().toISOString(),
            exportedBy: 'Torfcheats Server Monitor'
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `server_monitor_data_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        notifications.success('Данные мониторинга экспортированы', 'Мониторинг серверов');
    }

    updateSettings() {
        // Update settings from UI
        const inputs = document.querySelectorAll('.monitor-setting-input');
        
        inputs.forEach(input => {
            const setting = input.dataset.setting;
            if (input.type === 'checkbox') {
                this.settings[setting] = input.checked;
            } else if (input.type === 'number') {
                this.settings[setting] = parseInt(input.value);
            } else {
                this.settings[setting] = input.value;
            }
        });

        // Update nested settings
        const thresholdInputs = document.querySelectorAll('.alert-threshold-input');
        thresholdInputs.forEach(input => {
            const metric = input.dataset.metric;
            this.settings.alertThreshold[metric] = parseInt(input.value);
        });

        const notificationInputs = document.querySelectorAll('.notification-setting-input');
        notificationInputs.forEach(input => {
            const platform = input.dataset.platform;
            this.settings.notifications[platform] = input.checked;
        });

        this.saveSettings();

        // Restart monitoring if interval changed
        if (this.settings.monitoringEnabled) {
            this.stopMonitoring();
            this.startMonitoring();
        }
    }

    updateMonitorUI() {
        // Update server list
        const serverList = document.querySelector('.server-list');
        if (serverList) {
            serverList.innerHTML = this.renderServerList();
        }

        // Update monitoring status
        const monitoringStatus = document.querySelector('.monitoring-status');
        if (monitoringStatus) {
            monitoringStatus.innerHTML = this.renderMonitoringStatus();
        }

        // Update alert list
        const alertList = document.querySelector('.alert-list');
        if (alertList) {
            alertList.innerHTML = this.renderAlertList();
        }

        // Update settings
        this.updateSettingsUI();
    }

    updateSettingsUI() {
        // Update monitoring toggle
        const monitoringToggle = document.querySelector('.monitoring-toggle');
        if (monitoringToggle) {
            monitoringToggle.checked = this.settings.monitoringEnabled;
        }

        // Update interval input
        const intervalInput = document.querySelector('.check-interval-input');
        if (intervalInput) {
            intervalInput.value = this.settings.checkInterval;
        }

        // Update threshold inputs
        Object.keys(this.settings.alertThreshold).forEach(metric => {
            const input = document.querySelector(`.alert-threshold-input[data-metric="${metric}"]`);
            if (input) {
                input.value = this.settings.alertThreshold[metric];
            }
        });

        // Update notification toggles
        Object.keys(this.settings.notifications).forEach(platform => {
            const toggle = document.querySelector(`.notification-setting-input[data-platform="${platform}"]`);
            if (toggle) {
                toggle.checked = this.settings.notifications[platform];
            }
        });
    }

    renderServerList() {
        if (this.servers.length === 0) {
            return '<p class="no-servers">Нет серверов для мониторинга</p>';
        }

        return this.servers.map(server => `
            <div class="server-item" data-server-id="${server.id}">
                <div class="server-header">
                    <div class="server-info">
                        <h4 class="server-name">${server.name}</h4>
                        <div class="server-meta">
                            <span class="server-location">${server.location}</span>
                            <span class="server-address">${server.ip}:${server.port}</span>
                            <span class="server-type">${this.getServerTypeLabel(server.type)}</span>
                        </div>
                    </div>
                    <div class="server-status">
                        <span class="status-indicator status-${server.status}"></span>
                        <span class="status-text">${this.getStatusText(server.status)}</span>
                    </div>
                </div>
                <div class="server-metrics">
                    ${server.players ? `
                        <div class="metric">
                            <span class="metric-label">Игроки</span>
                            <span class="metric-value">${server.players.online}/${server.players.max}</span>
                        </div>
                    ` : ''}
                    <div class="metric">
                        <span class="metric-label">CPU</span>
                        <span class="metric-value">${Math.round(server.performance.cpu)}%</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Память</span>
                        <span class="metric-value">${Math.round(server.performance.memory)}%</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Ответ</span>
                        <span class="metric-value">${server.responseTime}мс</span>
                    </div>
                    <div class="metric">
                        <span class="metric-label">Uptime</span>
                        <span class="metric-value">${server.uptime}%</span>
                    </div>
                </div>
                <div class="server-actions">
                    <button class="refresh-server-btn" data-server-id="${server.id}" title="Обновить">
                        <i class="fas fa-sync"></i>
                    </button>
                    <button class="delete-server-btn" data-server-id="${server.id}" title="Удалить">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    renderMonitoringStatus() {
        const status = this.settings.monitoringEnabled ? 'active' : 'inactive';
        const statusText = this.settings.monitoringEnabled ? 'Активен' : 'Неактивен';
        const serverCount = this.servers.length;
        const onlineCount = this.servers.filter(s => s.status === 'online').length;
        const alertCount = this.alerts.filter(a => !a.resolved).length;

        return `
            <div class="monitoring-overview">
                <div class="overview-item">
                    <span class="overview-label">Статус</span>
                    <span class="overview-value status-${status}">${statusText}</span>
                </div>
                <div class="overview-item">
                    <span class="overview-label">Серверы</span>
                    <span class="overview-value">${serverCount}</span>
                </div>
                <div class="overview-item">
                    <span class="overview-label">Онлайн</span>
                    <span class="overview-value">${onlineCount}</span>
                </div>
                <div class="overview-item">
                    <span class="overview-label">Оповещения</span>
                    <span class="overview-value ${alertCount > 0 ? 'has-alerts' : ''}">${alertCount}</span>
                </div>
            </div>
        `;
    }

    renderAlertList() {
        const unresolvedAlerts = this.alerts.filter(alert => !alert.resolved);
        
        if (unresolvedAlerts.length === 0) {
            return '<p class="no-alerts">Нет активных оповещений</p>';
        }

        return unresolvedAlerts.slice(0, 10).map(alert => `
            <div class="alert-item alert-${alert.type}">
                <div class="alert-header">
                    <span class="alert-server">${alert.serverName}</span>
                    <span class="alert-time">${this.formatAlertTime(alert.timestamp)}</span>
                </div>
                <div class="alert-message">${alert.message}</div>
            </div>
        `).join('');
    }

    getServerTypeLabel(type) {
        const labels = {
            game: 'Игровой',
            api: 'API',
            database: 'База данных',
            web: 'Web',
            other: 'Другое'
        };
        return labels[type] || type;
    }

    getStatusText(status) {
        const texts = {
            online: 'Онлайн',
            offline: 'Офлайн',
            warning: 'Предупреждение',
            critical: 'Критично',
            checking: 'Проверка...'
        };
        return texts[status] || status;
    }

    formatAlertTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) {
            return 'Только что';
        } else if (diff < 3600000) {
            return `${Math.floor(diff / 60000)} мин назад`;
        } else if (diff < 86400000) {
            return `${Math.floor(diff / 3600000)} ч назад`;
        } else {
            return date.toLocaleDateString('ru-RU');
        }
    }

    saveServers() {
        localStorage.setItem('monitoredServers', JSON.stringify(this.servers));
    }

    saveAlerts() {
        localStorage.setItem('serverAlerts', JSON.stringify(this.alerts));
    }

    saveSettings() {
        localStorage.setItem('monitorSettings', JSON.stringify(this.settings));
    }

    // Public methods
    getServers() {
        return this.servers;
    }

    getAlerts() {
        return this.alerts;
    }

    getSettings() {
        return this.settings;
    }

    addMonitorStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .monitor-section {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 20px;
            }

            .monitor-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .monitor-header h3 {
                color: #8a2be2;
                margin: 0;
                font-size: 20px;
            }

            .monitor-controls {
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }

            .add-server-btn,
            .toggle-monitoring-btn,
            .clear-alerts-btn,
            .export-monitor-data-btn {
                padding: 8px 15px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-size: 14px;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .add-server-btn {
                background: #28a745;
                color: white;
            }

            .add-server-btn:hover {
                background: #218838;
            }

            .toggle-monitoring-btn {
                background: #17a2b8;
                color: white;
            }

            .toggle-monitoring-btn:hover {
                background: #138496;
            }

            .clear-alerts-btn {
                background: #ffc107;
                color: #212529;
            }

            .clear-alerts-btn:hover {
                background: #e0a800;
            }

            .export-monitor-data-btn {
                background: #6f42c1;
                color: white;
            }

            .export-monitor-data-btn:hover {
                background: #5a32a3;
            }

            .monitoring-overview {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
                gap: 15px;
                margin-bottom: 25px;
            }

            .overview-item {
                background: rgba(138, 43, 226, 0.05);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                text-align: center;
            }

            .overview-label {
                display: block;
                color: #b8b8b8;
                font-size: 12px;
                text-transform: uppercase;
                margin-bottom: 5px;
            }

            .overview-value {
                display: block;
                color: white;
                font-size: 18px;
                font-weight: 600;
            }

            .overview-value.status-active {
                color: #28a745;
            }

            .overview-value.status-inactive {
                color: #dc3545;
            }

            .overview-value.has-alerts {
                color: #ffc107;
            }

            .server-list {
                max-height: 600px;
                overflow-y: auto;
                margin-bottom: 25px;
            }

            .server-item {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 15px;
                transition: all 0.3s ease;
            }

            .server-item:hover {
                background: rgba(138, 43, 226, 0.05);
                transform: translateY(-2px);
            }

            .server-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 15px;
            }

            .server-info h4 {
                color: white;
                margin: 0 0 8px 0;
                font-size: 18px;
            }

            .server-meta {
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
            }

            .server-meta span {
                color: #b8b8b8;
                font-size: 12px;
            }

            .server-status {
                display: flex;
                align-items: center;
                gap: 8px;
            }

            .status-indicator {
                width: 12px;
                height: 12px;
                border-radius: 50%;
                display: inline-block;
            }

            .status-indicator.status-online {
                background: #28a745;
                box-shadow: 0 0 8px rgba(40, 167, 69, 0.5);
            }

            .status-indicator.status-offline {
                background: #dc3545;
                box-shadow: 0 0 8px rgba(220, 53, 69, 0.5);
            }

            .status-indicator.status-warning {
                background: #ffc107;
                box-shadow: 0 0 8px rgba(255, 193, 7, 0.5);
            }

            .status-indicator.status-critical {
                background: #dc3545;
                box-shadow: 0 0 8px rgba(220, 53, 69, 0.5);
                animation: pulse 1s infinite;
            }

            .status-indicator.status-checking {
                background: #17a2b8;
                animation: spin 1s linear infinite;
            }

            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }

            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }

            .status-text {
                color: white;
                font-weight: 600;
            }

            .server-metrics {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
                gap: 15px;
                margin-bottom: 15px;
            }

            .metric {
                text-align: center;
            }

            .metric-label {
                display: block;
                color: #b8b8b8;
                font-size: 11px;
                text-transform: uppercase;
                margin-bottom: 3px;
            }

            .metric-value {
                display: block;
                color: #8a2be2;
                font-size: 16px;
                font-weight: 600;
            }

            .server-actions {
                display: flex;
                gap: 8px;
                justify-content: flex-end;
            }

            .refresh-server-btn,
            .delete-server-btn {
                background: none;
                border: 1px solid rgba(138, 43, 226, 0.3);
                color: #8a2be2;
                width: 32px;
                height: 32px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
            }

            .refresh-server-btn:hover {
                background: rgba(23, 162, 184, 0.2);
                border-color: rgba(23, 162, 184, 0.5);
                color: #17a2b8;
            }

            .delete-server-btn:hover {
                background: rgba(220, 53, 69, 0.2);
                border-color: rgba(220, 53, 69, 0.5);
                color: #dc3545;
            }

            .alert-section {
                margin-top: 25px;
            }

            .alert-section h4 {
                color: #8a2be2;
                margin: 0 0 15px 0;
                font-size: 18px;
            }

            .alert-list {
                max-height: 300px;
                overflow-y: auto;
            }

            .alert-item {
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 12px;
                margin-bottom: 10px;
                border-left: 4px solid #ffc107;
            }

            .alert-item.alert-high_cpu,
            .alert-item.alert-high_memory {
                border-left-color: #dc3545;
            }

            .alert-item.alert-status_change {
                border-left-color: #17a2b8;
            }

            .alert-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 5px;
            }

            .alert-server {
                color: #8a2be2;
                font-weight: 600;
            }

            .alert-time {
                color: #b8b8b8;
                font-size: 12px;
            }

            .alert-message {
                color: white;
                font-size: 14px;
            }

            .no-servers,
            .no-alerts {
                text-align: center;
                color: #b8b8b8;
                padding: 40px;
                font-style: italic;
            }

            .add-server-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .server-monitor-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .server-monitor-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                color: white;
            }

            .server-monitor-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .server-monitor-header h3 {
                margin: 0;
                font-size: 24px;
            }

            .server-monitor-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .server-monitor-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .form-group {
                margin-bottom: 15px;
            }

            .form-group label {
                display: block;
                color: white;
                margin-bottom: 5px;
                font-size: 14px;
            }

            .form-group input,
            .form-group select {
                width: 100%;
                padding: 10px;
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 6px;
                color: white;
                font-size: 14px;
            }

            .form-group input:focus,
            .form-group select:focus {
                outline: none;
                border-color: #8a2be2;
            }

            .form-actions {
                display: flex;
                gap: 15px;
                justify-content: flex-end;
                margin-top: 20px;
            }

            @media (max-width: 768px) {
                .monitor-header {
                    flex-direction: column;
                    gap: 15px;
                    align-items: stretch;
                }

                .monitor-controls {
                    justify-content: center;
                }

                .monitoring-overview {
                    grid-template-columns: repeat(2, 1fr);
                }

                .server-header {
                    flex-direction: column;
                    gap: 10px;
                    align-items: stretch;
                }

                .server-metrics {
                    grid-template-columns: repeat(2, 1fr);
                }

                .server-actions {
                    justify-content: center;
                }

                .form-actions {
                    flex-direction: column;
                }

                .form-actions button {
                    width: 100%;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize server monitor
const serverMonitor = new ServerMonitor();

// Initialize social integration
const socialIntegration = new SocialIntegration();

// Initialize testing system
const testingSystem = new TestingSystem();

// Initialize backup system
const backupSystem = new BackupSystem();

// Initialize comparison system
const comparisonSystem = new ComparisonSystem();

// Initialize support system
const supportSystem = new SupportSystem();

// Initialize referral system
const referralSystem = new ReferralSystem();

// Initialize gamification system
const gamificationSystem = new GamificationSystem();

// Initialize security and analytics
const securityAnalytics = new SecurityAnalytics();

// Initialize API manager
const apiManager = new APIManager();

// Initialize video player
const videoPlayer = new VideoPlayer();

// Review System
class ReviewSystem {
    constructor() {
        this.reviews = this.loadReviews();
        this.currentRating = 0;
        this.currentGame = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addReviewStyles();
    }

    setupEventListeners() {
        // Review buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-review')) {
                const card = e.target.closest('.game-card');
                const gameName = card.querySelector('h3').textContent;
                this.openReviewModal(gameName);
            }
        });

        // Star rating
        document.addEventListener('click', (e) => {
            if (e.target.matches('#starRating i')) {
                const rating = parseInt(e.target.dataset.rating);
                this.setRating(rating);
            }
        });

        // Star rating hover
        document.addEventListener('mouseover', (e) => {
            if (e.target.matches('#starRating i')) {
                const rating = parseInt(e.target.dataset.rating);
                this.previewRating(rating);
            }
        });

        document.addEventListener('mouseout', () => {
            this.previewRating(this.currentRating);
        });

        // Modal controls
        document.getElementById('cancelReviewBtn')?.addEventListener('click', () => {
            this.closeReviewModal();
        });

        document.getElementById('submitReviewBtn')?.addEventListener('click', () => {
            this.submitReview();
        });

        document.querySelector('.review-close')?.addEventListener('click', () => {
            this.closeReviewModal();
        });

        document.querySelector('.review-overlay')?.addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closeReviewModal();
            }
        });
    }

    loadReviews() {
        const stored = localStorage.getItem('gameReviews');
        return stored ? JSON.parse(stored) : this.generateDefaultReviews();
    }

    generateDefaultReviews() {
        return {
            'Minecraft Читы': [
                {
                    id: 1,
                    rating: 5,
                    title: 'Отличные читы!',
                    text: 'Работают стабильно, нет детекта. Рекомендую!',
                    tags: ['stable', 'features'],
                    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                    user: 'Player123'
                },
                {
                    id: 2,
                    rating: 4,
                    title: 'Хорошо, но можно лучше',
                    text: 'Функционал отличный, но иногда бывают лаги.',
                    tags: ['features'],
                    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
                    user: 'Gamer456'
                }
            ],
            'Ресурс-паки для Minecraft': [
                {
                    id: 3,
                    rating: 5,
                    title: 'Лучшие текстуры!',
                    text: 'Качество отличное, оптимизация хорошая.',
                    tags: ['performance', 'features'],
                    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                    user: 'Builder789'
                }
            ]
        };
    }

    saveReviews() {
        localStorage.setItem('gameReviews', JSON.stringify(this.reviews));
    }

    openReviewModal(gameName) {
        this.currentGame = gameName;
        const modal = document.getElementById('reviewModal');
        modal.classList.add('active');
        
        // Reset form
        this.setRating(0);
        document.getElementById('reviewTitle').value = '';
        document.getElementById('reviewText').value = '';
        document.querySelectorAll('.tag-option input').forEach(checkbox => {
            checkbox.checked = false;
        });
    }

    closeReviewModal() {
        const modal = document.getElementById('reviewModal');
        modal.classList.remove('active');
        this.currentGame = null;
        this.currentRating = 0;
    }

    setRating(rating) {
        this.currentRating = rating;
        this.updateStarDisplay(rating);
    }

    previewRating(rating) {
        this.updateStarDisplay(rating);
    }

    updateStarDisplay(rating) {
        const stars = document.querySelectorAll('#starRating i');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('far');
                star.classList.add('fas');
            } else {
                star.classList.remove('fas');
                star.classList.add('far');
            }
        });
    }

    submitReview() {
        const title = document.getElementById('reviewTitle').value.trim();
        const text = document.getElementById('reviewText').value.trim();
        const tags = Array.from(document.querySelectorAll('.tag-option input:checked'))
            .map(checkbox => checkbox.value);

        if (!title || !text || this.currentRating === 0) {
            notifications.error('Заполните все поля и поставьте оценку', 'Ошибка');
            return;
        }

        const review = {
            id: Date.now(),
            rating: this.currentRating,
            title,
            text,
            tags,
            date: new Date(),
            user: 'TorfinaxD'
        };

        if (!this.reviews[this.currentGame]) {
            this.reviews[this.currentGame] = [];
        }

        this.reviews[this.currentGame].unshift(review);
        this.saveReviews();
        
        this.closeReviewModal();
        notifications.success('Отзыв успешно отправлен!', 'Успешно');
        
        // Update rating display
        this.updateGameRating(this.currentGame);
    }

    updateGameRating(gameName) {
        const gameReviews = this.reviews[gameName] || [];
        if (gameReviews.length === 0) return;

        const avgRating = gameReviews.reduce((sum, review) => sum + review.rating, 0) / gameReviews.length;
        const ratingText = avgRating.toFixed(1) + ` (${gameReviews.length})`;

        // Update the rating display in the game card
        document.querySelectorAll('.game-card').forEach(card => {
            if (card.querySelector('h3').textContent === gameName) {
                const ratingElement = card.querySelector('.rating-text');
                if (ratingElement) {
                    ratingElement.textContent = ratingText;
                }
                
                // Update star display
                const stars = card.querySelectorAll('.stars i');
                const fullStars = Math.floor(avgRating);
                stars.forEach((star, index) => {
                    if (index < fullStars) {
                        star.classList.add('fas');
                        star.classList.remove('far');
                    } else {
                        star.classList.remove('fas');
                        star.classList.add('far');
                    }
                });
            }
        });
    }

    getGameReviews(gameName) {
        return this.reviews[gameName] || [];
    }

    getGameRating(gameName) {
        const reviews = this.getGameReviews(gameName);
        if (reviews.length === 0) return { rating: 0, count: 0 };
        
        const avgRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
        return { rating: avgRating, count: reviews.length };
    }

    addReviewStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .btn-review {
                background: rgba(255, 193, 7, 0.2);
                border: 1px solid rgba(255, 193, 7, 0.3);
                color: #ffc107;
                padding: 8px 12px;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 14px;
            }

            .btn-review:hover {
                background: rgba(255, 193, 7, 0.3);
                transform: translateY(-2px);
            }

            .game-reviews {
                margin-top: 15px;
                padding-top: 15px;
                border-top: 1px solid rgba(138, 43, 226, 0.2);
            }

            .reviews-summary {
                background: rgba(20, 20, 20, 0.4);
                border-radius: 8px;
                padding: 15px;
            }

            .rating-breakdown {
                display: flex;
                flex-direction: column;
                gap: 8px;
            }

            .rating-row {
                display: flex;
                align-items: center;
                gap: 10px;
                font-size: 12px;
            }

            .rating-label {
                color: #b8b8b8;
                width: 20px;
                text-align: center;
            }

            .rating-bar {
                flex: 1;
                height: 6px;
                background: rgba(138, 43, 226, 0.2);
                border-radius: 3px;
                overflow: hidden;
            }

            .rating-fill {
                height: 100%;
                background: linear-gradient(135deg, #8a2be2, #9370db);
                border-radius: 3px;
                transition: width 0.3s ease;
            }

            .rating-count {
                color: #b8b8b8;
                width: 40px;
                text-align: right;
            }

            .review-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: none;
                align-items: center;
                justify-content: center;
            }

            .review-modal.active {
                display: flex;
            }

            .review-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .review-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 600px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .review-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 25px;
            }

            .review-header h3 {
                color: white;
                margin: 0;
                font-size: 24px;
            }

            .review-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .review-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .review-body {
                margin-bottom: 25px;
            }

            .rating-input {
                margin-bottom: 20px;
            }

            .rating-input label {
                display: block;
                color: white;
                margin-bottom: 10px;
                font-weight: 500;
            }

            .star-rating {
                display: flex;
                gap: 5px;
            }

            .star-rating i {
                font-size: 24px;
                color: #ffc107;
                cursor: pointer;
                transition: all 0.2s ease;
            }

            .star-rating i:hover {
                transform: scale(1.1);
            }

            .review-form label {
                display: block;
                color: white;
                margin-bottom: 8px;
                font-weight: 500;
            }

            .review-form input,
            .review-form textarea {
                width: 100%;
                padding: 12px;
                background: rgba(10, 10, 10, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 8px;
                color: white;
                font-family: inherit;
                margin-bottom: 15px;
                resize: vertical;
            }

            .review-form input:focus,
            .review-form textarea:focus {
                outline: none;
                border-color: #8a2be2;
            }

            .review-tags {
                margin-bottom: 15px;
            }

            .tag-options {
                display: flex;
                flex-wrap: wrap;
                gap: 15px;
                margin-top: 10px;
            }

            .tag-option {
                display: flex;
                align-items: center;
                gap: 5px;
                color: #b8b8b8;
                cursor: pointer;
                font-size: 14px;
            }

            .tag-option input {
                width: auto;
                margin: 0;
            }

            .review-footer {
                display: flex;
                gap: 15px;
                justify-content: flex-end;
            }

            @media (max-width: 768px) {
                .review-content {
                    padding: 20px;
                    margin: 20px;
                }

                .tag-options {
                    flex-direction: column;
                    gap: 10px;
                }

                .review-footer {
                    flex-direction: column;
                }

                .review-footer button {
                    width: 100%;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize review system
const reviewSystem = new ReviewSystem();

// Initialize notification system
const notifications = new NotificationSystem();

// Replace existing showNotification function
function showNotification(message, type = 'info', title = null) {
    return notifications.show(message, type, title);
}

// Initialize all UX enhancements
document.addEventListener('DOMContentLoaded', () => {
    initTooltips();
    initHotkeys();
    initContextMenu();
    
    // Add styles for UX elements
    const uxStyles = document.createElement('style');
    uxStyles.textContent = `
        .tooltip {
            position: absolute;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 6px 12px;
            border-radius: 6px;
            font-size: 12px;
            pointer-events: none;
            z-index: 10000;
            opacity: 0;
            transform: translateY(-5px);
            transition: all 0.3s ease;
        }
        
        .tooltip.show {
            opacity: 1;
            transform: translateY(0);
        }
        
        .help-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .help-overlay {
            background: rgba(0, 0, 0, 0.8);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .help-content {
            background: rgba(20, 20, 20, 0.95);
            border: 1px solid rgba(138, 43, 226, 0.3);
            border-radius: 15px;
            padding: 30px;
            max-width: 500px;
            width: 90%;
        }
        
        .help-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .help-header h3 {
            color: #ffffff;
            margin: 0;
        }
        
        .help-close {
            background: none;
            border: none;
            color: #b8b8b8;
            font-size: 24px;
            cursor: pointer;
            transition: color 0.3s ease;
        }
        
        .help-close:hover {
            color: #8a2be2;
        }
        
        .shortcut-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px 0;
            border-bottom: 1px solid rgba(138, 43, 226, 0.1);
        }
        
        .shortcut-item:last-child {
            border-bottom: none;
        }
        
        kbd {
            background: rgba(138, 43, 226, 0.2);
            color: #8a2be2;
            padding: 4px 8px;
            border-radius: 4px;
            font-family: monospace;
            font-size: 12px;
            margin: 0 2px;
        }
        
        .download-progress {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: rgba(20, 20, 20, 0.95);
            border: 1px solid rgba(138, 43, 226, 0.3);
            border-radius: 10px;
            padding: 15px;
            min-width: 300px;
            z-index: 1000;
        }
        
        .progress-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }
        
        .progress-close {
            background: none;
            border: none;
            color: #b8b8b8;
            cursor: pointer;
            font-size: 18px;
        }
        
        .progress-bar {
            background: rgba(138, 43, 226, 0.2);
            height: 6px;
            border-radius: 3px;
            overflow: hidden;
            margin-bottom: 5px;
        }
        
        .progress-fill {
            background: linear-gradient(135deg, #8a2be2, #9370db);
            height: 100%;
            width: 0%;
            transition: width 0.3s ease;
        }
        
        .progress-text {
            color: #b8b8b8;
            font-size: 12px;
            text-align: center;
        }
        
        .download-progress.complete .progress-text {
            color: #27c93f;
        }
        
        .context-menu {
            position: fixed;
            background: rgba(20, 20, 20, 0.95);
            border: 1px solid rgba(138, 43, 226, 0.3);
            border-radius: 8px;
            padding: 8px 0;
            min-width: 150px;
            z-index: 1000;
        }
        
        .context-item {
            padding: 8px 16px;
            color: #b8b8b8;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .context-item:hover {
            background: rgba(138, 43, 226, 0.1);
            color: #ffffff;
        }
        
        .context-separator {
            height: 1px;
            background: rgba(138, 43, 226, 0.2);
            margin: 4px 0;
        }
    `;
    
    document.head.appendChild(uxStyles);
});

// Configuration Modal System
const configModal = document.getElementById('configModal');
const configBtn = document.getElementById('configBtn');
const configClose = document.getElementById('configClose');
const generateConfigBtn = document.getElementById('generateConfig');
const resetConfigBtn = document.getElementById('resetConfig');

if (configBtn) {
    configBtn.addEventListener('click', openConfigModal);
}

if (configClose) {
    configClose.addEventListener('click', closeConfigModal);
}

if (configModal) {
    configModal.addEventListener('click', function(e) {
        if (e.target === configModal || e.target.classList.contains('config-overlay')) {
            closeConfigModal();
        }
    });
}

if (generateConfigBtn) {
    generateConfigBtn.addEventListener('click', generateConfiguration);
}

if (resetConfigBtn) {
    resetConfigBtn.addEventListener('click', resetConfiguration);
}

function openConfigModal() {
    if (configModal) {
        configModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        playSound('toggle');
    }
}

function closeConfigModal() {
    if (configModal) {
        configModal.classList.remove('active');
        document.body.style.overflow = '';
        playSound('toggle');
    }
}

function generateConfiguration() {
    const version = document.querySelector('input[name="version"]:checked').value;
    const functions = [];
    
    // Collect enabled functions
    document.querySelectorAll('.function-toggle input[type="checkbox"]:checked').forEach(checkbox => {
        const functionItem = checkbox.closest('.function-item');
        const functionName = functionItem.querySelector('.function-name').textContent;
        const settings = {};
        
        // Get range values
        const rangeInput = functionItem.querySelector('input[type="range"]');
        if (rangeInput) {
            const label = rangeInput.closest('label').textContent.trim();
            const value = rangeInput.value;
            settings[label] = value;
        }
        
        functions.push({
            name: functionName,
            settings: settings
        });
    });
    
    // Get extra settings
    const extraSettings = [];
    document.querySelectorAll('.extra-settings input[type="checkbox"]:checked').forEach(checkbox => {
        extraSettings.push(checkbox.nextElementSibling.textContent.trim());
    });
    
    const config = {
        version: version,
        functions: functions,
        extraSettings: extraSettings,
        timestamp: new Date().toISOString()
    };
    
    console.log('Generated Configuration:', config);
    
    // Show success notification
    showNotification('Конфигурация сгенерирована!', 'success');
    
    // Simulate download
    setTimeout(() => {
        showDownloadProgress('Custom Configuration');
    }, 1000);
    
    // Track event
    trackEvent('config_generate', 'configuration', version);
    
    playSound('success');
}

function resetConfiguration() {
    // Reset all checkboxes
    document.querySelectorAll('.function-toggle input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Reset all range inputs
    document.querySelectorAll('.function-settings input[type="range"]').forEach(range => {
        range.value = range.defaultValue || range.min;
    });
    
    // Reset extra settings
    document.querySelectorAll('.extra-settings input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = false;
    });
    
    // Reset version selection
    const firstVersion = document.querySelector('input[name="version"]');
    if (firstVersion) {
        firstVersion.checked = true;
    }
    
    showNotification('Конфигурация сброшена', 'info');
    playSound('toggle');
}

// Config buttons on game cards
document.querySelectorAll('.btn-config').forEach(button => {
    button.addEventListener('click', function() {
        openConfigModal();
        const gameName = this.closest('.game-card').querySelector('h3').textContent;
        trackEvent('config_open', 'game', gameName);
    });
});

// Update download buttons to show progress
document.querySelectorAll('.btn-game').forEach(button => {
    button.addEventListener('click', function() {
        const gameName = this.closest('.game-card').querySelector('h3').textContent;
        showDownloadProgress(gameName);
        trackEvent('download', 'game', gameName);
    });
});

// FAQ аккордеон
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        const isActive = this.classList.contains('active');
        
        // Закрываем все остальные ответы
        faqQuestions.forEach(q => {
            q.classList.remove('active');
            q.nextElementSibling.classList.remove('active');
        });
        
        // Открываем/закрываем текущий ответ
        if (!isActive) {
            this.classList.add('active');
            answer.classList.add('active');
        }
    });
});

// Анимация счетчиков статистики
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Запуск анимации счетчиков при появлении в видимой области
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const text = entry.target.textContent;
            const number = parseInt(text.replace(/\D/g, ''));
            
            if (!isNaN(number)) {
                animateCounter(entry.target, number);
            }
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => statsObserver.observe(stat));

// Модальное окно для деталей игры
function createGameModal(gameData) {
    const modal = document.createElement('div');
    modal.className = 'game-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${gameData.name}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <img src="${gameData.image}" alt="${gameData.name}">
                    <div class="modal-info">
                        <p>${gameData.description}</p>
                        <div class="modal-features">
                            <h3>Функции:</h3>
                            <ul>
                                ${gameData.features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                        <button class="btn-primary btn-download">Скачать бесплатно</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Закрытие модального окна
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === modal.querySelector('.modal-overlay')) {
            modal.remove();
        }
    });
    
    return modal;
}

// Обработчики для кнопок "Подробнее"
document.querySelectorAll('.btn-game').forEach(button => {
    button.addEventListener('click', function() {
        const gameCard = this.closest('.game-card');
        const gameName = gameCard.querySelector('h3').textContent;
        const gameDescription = gameCard.querySelector('p').textContent;
        const gameFeatures = Array.from(gameCard.querySelectorAll('.feature')).map(f => f.textContent);
        const gameImage = gameCard.querySelector('img').src;
        
        const gameData = {
            name: gameName,
            description: gameDescription,
            features: gameFeatures,
            image: gameImage
        };
        
        createGameModal(gameData);
    });
});

// Добавляем стили для модального окна
const modalStyle = document.createElement('style');
modalStyle.textContent = `
    .game-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 2000;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .modal-overlay {
        background: rgba(0, 0, 0, 0.8);
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    }
    
    .modal-content {
        background: rgba(20, 20, 20, 0.95);
        border: 1px solid rgba(138, 43, 226, 0.3);
        border-radius: 15px;
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        animation: modalSlideIn 0.3s ease;
    }
    
    @keyframes modalSlideIn {
        from {
            opacity: 0;
            transform: translateY(-50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 25px;
        border-bottom: 1px solid rgba(138, 43, 226, 0.2);
    }
    
    .modal-header h2 {
        color: #ffffff;
        font-size: 24px;
    }
    
    .modal-close {
        background: none;
        border: none;
        color: #b8b8b8;
        font-size: 30px;
        cursor: pointer;
        transition: color 0.3s ease;
    }
    
    .modal-close:hover {
        color: #8a2be2;
    }
    
    .modal-body {
        padding: 25px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
    }
    
    .modal-body img {
        width: 100%;
        height: 250px;
        object-fit: cover;
        border-radius: 10px;
    }
    
    .modal-info h3 {
        color: #8a2be2;
        margin-bottom: 15px;
    }
    
    .modal-info ul {
        list-style: none;
        padding: 0;
    }
    
    .modal-info li {
        color: #b8b8b8;
        padding: 5px 0;
        position: relative;
        padding-left: 20px;
    }
    
    .modal-info li:before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #8a2be2;
    }
    
    .btn-download {
        width: 100%;
        padding: 15px;
        font-size: 18px;
    }
    
    @media (max-width: 768px) {
        .modal-body {
            grid-template-columns: 1fr;
        }
    }
`;

document.head.appendChild(modalStyle);

// Уведомления
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Стили для уведомлений
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        background: linear-gradient(135deg, #27c93f, #20bf6b);
    }
    
    .notification.error {
        background: linear-gradient(135deg, #ff5f56, #ff3b30);
    }
    
    .notification.info {
        background: linear-gradient(135deg, #8a2be2, #9370db);
    }
`;

document.head.appendChild(notificationStyle);

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
body.classList.toggle('light-theme', savedTheme === 'light');
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const isLight = body.classList.toggle('light-theme');
    const newTheme = isLight ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    playSound('toggle');
});

function updateThemeIcon(theme) {
    themeIcon.className = theme === 'light' ? 'fas fa-sun' : 'fas fa-moon';
}

// Animated Background
function createAnimatedBackground() {
    const bg = document.createElement('div');
    bg.className = 'animated-bg';
    document.body.appendChild(bg);
    
    for (let i = 0; i < 15; i++) {
        createParticle(bg);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (Math.random() * 20 + 20) + 's';
    
    container.appendChild(particle);
}

// Page Loader
function showPageLoader() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = '<div class="loader"></div>';
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
    }, 1000);
}

// Sound Effects
let soundEnabled = true;
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
    if (!soundEnabled) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
        case 'click':
            oscillator.frequency.value = 800;
            gainNode.gain.value = 0.1;
            break;
        case 'toggle':
            oscillator.frequency.value = 600;
            gainNode.gain.value = 0.05;
            break;
        case 'hover':
            oscillator.frequency.value = 1000;
            gainNode.gain.value = 0.03;
            break;
        case 'success':
            oscillator.frequency.value = 1200;
            gainNode.gain.value = 0.1;
            break;
    }
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Add sound toggle to navigation
function addSoundToggle() {
    const navIcons = document.querySelector('.nav-icons');
    const soundToggle = document.createElement('button');
    soundToggle.className = 'sound-toggle';
    soundToggle.innerHTML = '<i class="fas fa-volume-up"></i>';
    soundToggle.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundToggle.classList.toggle('muted', !soundEnabled);
        soundToggle.querySelector('i').className = soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
        playSound('toggle');
    });
    navIcons.appendChild(soundToggle);
}

// Enhanced hover effects with sound
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-game, .theme-toggle, .sound-toggle').forEach(element => {
    element.addEventListener('mouseenter', () => playSound('hover'));
    element.addEventListener('click', () => playSound('click'));
});

// Smooth scroll with sound
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            playSound('click');
        }
    });
});

// Enhanced notifications with sound
function showNotification(message, type = 'success') {
    playSound(type === 'success' ? 'success' : 'click');
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Parallax mouse effect
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    document.querySelectorAll('.game-card').forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;
        const angleX = (e.clientY - cardY) * 0.01;
        const angleY = (e.clientX - cardX) * -0.01;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateZ(10px)`;
    });
});

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    createAnimatedBackground();
    showPageLoader();
    addSoundToggle();
    
    // Load sound preference
    soundEnabled = localStorage.getItem('soundEnabled') !== 'false';
});

// Page visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.querySelectorAll('.particle').forEach(particle => {
            particle.style.animationPlayState = 'paused';
        });
    } else {
        // Resume animations when tab becomes visible
        document.querySelectorAll('.particle').forEach(particle => {
            particle.style.animationPlayState = 'running';
        });
    }
});

// Enhanced Download System
class DownloadManager {
    constructor() {
        this.downloads = this.loadDownloads();
        this.downloadQueue = [];
        this.isDownloading = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addDownloadStyles();
        this.updateDownloadUI();
    }

    setupEventListeners() {
        // Download buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-game')) {
                const card = e.target.closest('.game-card');
                const gameName = card.querySelector('h3').textContent;
                this.startDownload(gameName, card);
            }
            if (e.target.closest('.view-downloads-btn')) {
                this.showDownloadHistory();
            }
            if (e.target.closest('.clear-downloads-btn')) {
                this.clearDownloadHistory();
            }
        });
    }

    loadDownloads() {
        const saved = localStorage.getItem('downloadHistory');
        return saved ? JSON.parse(saved) : [];
    }

    startDownload(gameName, card) {
        // Check if already downloading
        if (this.isDownloading) {
            notifications.warning('Скачивание уже выполняется', 'Загрузка');
            return;
        }

        // Check if already downloaded
        const existingDownload = this.downloads.find(d => d.gameName === gameName);
        if (existingDownload && existingDownload.status === 'completed') {
            if (confirm('Этот чит уже был скачан. Скачать снова?')) {
                this.performDownload(gameName, card);
            }
            return;
        }

        this.performDownload(gameName, card);
    }

    performDownload(gameName, card) {
        this.isDownloading = true;
        
        // Create download progress
        const downloadId = 'download_' + Date.now();
        const download = {
            id: downloadId,
            gameName: gameName,
            fileName: this.generateFileName(gameName),
            fileSize: this.generateFileSize(),
            progress: 0,
            status: 'downloading',
            startTime: new Date().toISOString(),
            endTime: null,
            speed: 0
        };

        this.downloads.unshift(download);
        this.saveDownloads();
        this.updateDownloadUI();

        // Show download modal
        this.showDownloadModal(download);

        // Simulate download progress
        this.simulateDownload(download, card);
    }

    generateFileName(gameName) {
        const names = {
            'Универсальные читы': 'torfcheats_universal_v2.4.1.exe',
            'Моды и дополнения': 'torfcheats_mods_v3.1.0.zip',
            'Cheatline 1.21.8': 'Cheatline_1.21.8_Fabric.zip.7z'
        };
        return names[gameName] || `torfcheats_${gameName.toLowerCase().replace(/\s+/g, '_')}.exe`;
    }

    generateFileSize() {
        return Math.floor(Math.random() * 50000000) + 10000000; // 10-60 MB
    }

    getDownloadUrl(fileName) {
        // Возвращаем прямой путь к файлу для скачивания
        // Используем относительный путь от корня сайта
        return `./downloads/${fileName}`;
    }

    getFileType(fileName) {
        if (fileName.includes('.exe')) return 'Исполняемый файл';
        if (fileName.includes('.zip')) return 'ZIP архив';
        if (fileName.includes('.7z')) return '7Z архив';
        return 'Файл';
    }

    createRealDownload(download) {
        console.log('🔄 Создание ссылки для скачивания:', download.fileName);
        console.log('📁 Путь к файлу:', this.getDownloadUrl(download.fileName));
        
        // Создаем реальную ссылку для скачивания
        const downloadLink = document.createElement('a');
        downloadLink.href = this.getDownloadUrl(download.fileName);
        downloadLink.download = download.fileName;
        downloadLink.id = `forceDownload_${download.id}`;
        downloadLink.style.display = 'none';
        document.body.appendChild(downloadLink);
        
        console.log('✅ Ссылка создана:', downloadLink);
        
        // Добавляем информацию о файле
        const fileInfo = `
📁 Файл сохранен в папке: downloads/
📄 Имя файла: ${download.fileName}
📏 Размер: ${this.formatFileSize(download.fileSize)}
📅 Дата скачивания: ${this.formatDate(download.startTime)}
📋 Тип файла: ${this.getFileType(download.fileName)}

🔗 Прямой путь: ${this.getDownloadUrl(download.fileName)}

📖 Инструкция:
1. Перейдите в папку downloads/
2. Распакуйте архив (если это .zip или .7z)
3. Запустите исполняемый файл (.exe)
4. Следуйте инструкциям программы

⚠️ Важно: Используйте на свой страх и риск!
        `;
        
        console.log('=== TORFCHEATS DOWNLOAD INFO ===');
        console.log(fileInfo);
        console.log('==============================');
        
        // Показываем уведомление с информацией
        notifications.info(`Файл ${download.fileName} готов! Проверьте консоль (F12) для инструкций.`, 'Скачивание завершено');
        
        return downloadLink;
    }

    simulateDownload(download, card) {
        const button = card.querySelector('.btn-game');
        const originalText = button.textContent;
        
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Скачивание...';
        button.disabled = true;

        let progress = 0;
        const interval = setInterval(() => {
            // Random progress increment
            const increment = Math.random() * 15 + 5;
            progress = Math.min(100, progress + increment);
            
            download.progress = Math.round(progress);
            download.speed = Math.floor(Math.random() * 2000000) + 500000; // 0.5-2.5 MB/s
            
            this.updateDownloadProgress(download);
            
            if (progress >= 100) {
                clearInterval(interval);
                this.completeDownload(download, button, originalText);
            }
        }, 500);
    }

    updateDownloadProgress(download) {
        // Update modal
        const progressBar = document.querySelector(`#progress-${download.id}`);
        const progressText = document.querySelector(`#progress-text-${download.id}`);
        const speedText = document.querySelector(`#speed-${download.id}`);
        
        if (progressBar) {
            progressBar.style.width = download.progress + '%';
        }
        if (progressText) {
            progressText.textContent = download.progress + '%';
        }
        if (speedText) {
            speedText.textContent = this.formatSpeed(download.speed);
        }
    }

    completeDownload(download, button, originalText) {
        download.status = 'completed';
        download.endTime = new Date().toISOString();
        download.progress = 100;
        
        this.isDownloading = false;
        this.saveDownloads();
        this.updateDownloadUI();
        
        // Update button
        button.innerHTML = '<i class="fas fa-check"></i> Скачано';
        button.classList.add('downloaded');
        button.disabled = false;
        
        // Create real download link
        const downloadLink = this.createRealDownload(download);
        
        // Check if file exists before attempting download
        const fileUrl = this.getDownloadUrl(download.fileName);
        console.log('🔍 Проверка файла:', fileUrl);
        
        // Try to access the file
        fetch(fileUrl, { method: 'HEAD' })
            .then(response => {
                console.log('✅ Файл найден, статус:', response.status);
                
                // Show success notification
                notifications.success(`Читы "${download.gameName}" успешно скачаны!`, 'Загрузка завершена');
                
                // Update modal
                const modal = document.querySelector('.download-modal');
                if (modal) {
                    const status = modal.querySelector('.download-status');
                    status.innerHTML = `
                        <i class="fas fa-check-circle" style="color: #28a745; font-size: 48px;"></i>
                        <h3>Загрузка завершена!</h3>
                        <p>Файл: ${download.fileName}</p>
                        <p>Размер: ${this.formatFileSize(download.fileSize)}</p>
                        <p>Тип: ${this.getFileType(download.fileName)}</p>
                        
                        <div style="margin-top: 20px; padding: 15px; background: rgba(138, 43, 226, 0.1); border-radius: 8px;">
                            <h4>📁 Как скачать файл:</h4>
                            <ol style="text-align: left; margin: 10px 0;">
                                <li><strong>Способ 1:</strong> Нажмите кнопку "Скачать сейчас" ниже</li>
                                <li><strong>Способ 2:</strong> Откройте папку проекта и найдите файл в <code>downloads/</code></li>
                                <li><strong>Способ 3:</strong> Скопируйте путь файла и вставьте в проводник</li>
                            </ol>
                            <p><strong>📂 Путь к файлу:</strong></p>
                            <code style="background: #f0f0f0; padding: 5px; border-radius: 3px; display: block; margin: 10px 0;">C:\\Users\\user\\CascadeProjects\\my-website\\downloads\\${download.fileName}</code>
                        </div>
                        
                        <div style="margin-top: 15px;">
                            <button class="btn-primary" onclick="this.closest('.download-modal').remove()">Закрыть</button>
                            <button class="btn-success" onclick="window.open('${this.getDownloadUrl(download.fileName)}', '_blank')">Открыть файл</button>
                            <button class="btn-info" onclick="navigator.clipboard.writeText('C:\\\\Users\\\\user\\\\CascadeProjects\\\\my-website\\\\downloads\\\\${download.fileName}').then(() => alert('Путь скопирован!'))">Копировать путь</button>
                        </div>
                    `;
                }
                
                // Add to download history
                this.addToHistory(download);
                
                // Play success sound
                playSound('success');
                
                // Auto-click download after 1 second
                setTimeout(() => {
                    downloadLink.click();
                    document.body.removeChild(downloadLink);
                }, 1000);
            })
            .catch(error => {
                console.error('❌ Ошибка доступа к файлу:', error);
                notifications.error(`Файл ${download.fileName} не найден!`, 'Ошибка скачивания');
                
                // Update modal with error
                const modal = document.querySelector('.download-modal');
                if (modal) {
                    const status = modal.querySelector('.download-status');
                    status.innerHTML = `
                        <i class="fas fa-exclamation-triangle" style="color: #dc3545; font-size: 48px;"></i>
                        <h3>Ошибка!</h3>
                        <p>Файл ${download.fileName} не найден на сервере</p>
                        <p>Проверьте, что файл находится в папке downloads/</p>
                        <button class="btn-primary" onclick="this.closest('.download-modal').remove()">Закрыть</button>
                    `;
                }
            });
    }

    showDownloadModal(download) {
        const modal = document.createElement('div');
        modal.className = 'download-modal';
        modal.innerHTML = `
            <div class="download-overlay"></div>
            <div class="download-content">
                <div class="download-header">
                    <h3>Скачивание: ${download.gameName}</h3>
                    <button class="download-close">&times;</button>
                </div>
                <div class="download-body">
                    <div class="download-info">
                        <div class="file-info">
                            <i class="fas fa-file-download"></i>
                            <div class="file-details">
                                <div class="file-name">${download.fileName}</div>
                                <div class="file-size">${this.formatFileSize(download.fileSize)}</div>
                            </div>
                        </div>
                        <div class="download-status">
                            <div class="progress-container">
                                <div class="progress-bar">
                                    <div class="progress-fill" id="progress-${download.id}" style="width: 0%"></div>
                                </div>
                                <div class="progress-text" id="progress-text-${download.id}">0%</div>
                            </div>
                            <div class="download-stats">
                                <span class="download-speed" id="speed-${download.id}">0 KB/s</span>
                                <span class="download-time">Осталось: вычисляется...</span>
                            </div>
                        </div>
                    </div>
                    <div class="download-actions">
                        <button class="btn-secondary pause-download-btn">
                            <i class="fas fa-pause"></i> Пауза
                        </button>
                        <button class="btn-danger cancel-download-btn">
                            <i class="fas fa-times"></i> Отмена
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.download-close').addEventListener('click', () => {
            if (download.status === 'downloading') {
                if (!confirm('Загрузка еще не завершена. Вы уверены, что хотите закрыть?')) {
                    return;
                }
            }
            modal.remove();
        });

        modal.querySelector('.download-overlay').addEventListener('click', () => {
            if (download.status === 'downloading') {
                if (!confirm('Загрузка еще не завершена. Вы уверены, что хотите закрыть?')) {
                    return;
                }
            }
            modal.remove();
        });

        modal.querySelector('.pause-download-btn').addEventListener('click', () => {
            notifications.info('Пауза временно недоступна', 'Загрузка');
        });

        modal.querySelector('.cancel-download-btn').addEventListener('click', () => {
            if (confirm('Отменить загрузку?')) {
                this.cancelDownload(download);
                modal.remove();
            }
        });
    }

    cancelDownload(download) {
        download.status = 'cancelled';
        download.endTime = new Date().toISOString();
        
        this.isDownloading = false;
        this.saveDownloads();
        this.updateDownloadUI();
        
        notifications.warning('Загрузка отменена', 'Загрузка');
        
        // Reset button
        const button = document.querySelector('.btn-game');
        if (button) {
            button.innerHTML = 'Скачать бесплатно';
            button.classList.remove('downloaded');
            button.disabled = false;
        }
    }

    showDownloadHistory() {
        const modal = document.createElement('div');
        modal.className = 'download-history-modal';
        modal.innerHTML = `
            <div class="download-history-overlay"></div>
            <div class="download-history-content">
                <div class="download-history-header">
                    <h3>История загрузок</h3>
                    <button class="download-history-close">&times;</button>
                </div>
                <div class="download-history-body">
                    <div class="history-stats">
                        <div class="stat-item">
                            <span class="stat-label">Всего загрузок:</span>
                            <span class="stat-value">${this.downloads.length}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Завершено:</span>
                            <span class="stat-value">${this.downloads.filter(d => d.status === 'completed').length}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Общий размер:</span>
                            <span class="stat-value">${this.formatFileSize(this.downloads.reduce((sum, d) => sum + (d.fileSize || 0), 0))}</span>
                        </div>
                    </div>
                    <div class="history-list">
                        ${this.renderDownloadHistory()}
                    </div>
                </div>
                <div class="download-history-footer">
                    <button class="btn-secondary clear-downloads-btn">Очистить историю</button>
                    <button class="btn-primary" onclick="this.closest('.download-history-modal').remove()">Закрыть</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Setup event listeners
        modal.querySelector('.download-history-close').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.download-history-overlay').addEventListener('click', () => {
            modal.remove();
        });
    }

    renderDownloadHistory() {
        if (this.downloads.length === 0) {
            return '<p class="no-downloads">Нет загруженных файлов</p>';
        }

        return this.downloads.slice(0, 10).map(download => `
            <div class="history-item">
                <div class="history-info">
                    <div class="history-name">${download.gameName}</div>
                    <div class="history-details">
                        <span class="history-file">${download.fileName}</span>
                        <span class="history-size">${this.formatFileSize(download.fileSize)}</span>
                        <span class="history-date">${this.formatDate(download.startTime)}</span>
                    </div>
                </div>
                <div class="history-status">
                    <span class="status-badge status-${download.status}">
                        ${this.getStatusText(download.status)}
                    </span>
                </div>
            </div>
        `).join('');
    }

    clearDownloadHistory() {
        if (!confirm('Вы уверены, что хотите очистить историю загрузок?')) {
            return;
        }

        this.downloads = [];
        this.saveDownloads();
        this.updateDownloadUI();
        
        notifications.success('История загрузок очищена', 'Загрузка');
        
        // Close modal if open
        const modal = document.querySelector('.download-history-modal');
        if (modal) {
            modal.remove();
        }
    }

    addToHistory(download) {
        // Add to recent downloads (limit to 5)
        const recent = JSON.parse(localStorage.getItem('recentDownloads') || '[]');
        recent.unshift({
            gameName: download.gameName,
            fileName: download.fileName,
            timestamp: download.startTime
        });
        
        if (recent.length > 5) {
            recent.splice(5);
        }
        
        localStorage.setItem('recentDownloads', JSON.stringify(recent));
    }

    updateDownloadUI() {
        // Update download count in navigation
        const downloadCount = document.querySelector('.download-count');
        if (downloadCount) {
            const activeDownloads = this.downloads.filter(d => d.status === 'downloading').length;
            downloadCount.textContent = activeDownloads;
            downloadCount.style.display = activeDownloads > 0 ? 'block' : 'none';
        }
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    formatSpeed(bytesPerSecond) {
        return this.formatFileSize(bytesPerSecond) + '/s';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU') + ' ' + date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }

    getStatusText(status) {
        const texts = {
            downloading: 'Скачивается',
            completed: 'Завершено',
            cancelled: 'Отменено',
            failed: 'Ошибка'
        };
        return texts[status] || status;
    }

    saveDownloads() {
        localStorage.setItem('downloadHistory', JSON.stringify(this.downloads));
    }

    addDownloadStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .download-modal,
            .download-history-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .download-overlay,
            .download-history-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
            }

            .download-content,
            .download-history-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                padding: 30px;
                max-width: 500px;
                width: 90%;
                color: white;
            }

            .download-header,
            .download-history-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
            }

            .download-header h3,
            .download-history-header h3 {
                margin: 0;
                font-size: 24px;
            }

            .download-close,
            .download-history-close {
                background: none;
                border: none;
                color: #b8b8b8;
                font-size: 24px;
                cursor: pointer;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: all 0.3s ease;
            }

            .download-close:hover,
            .download-history-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .download-info {
                display: flex;
                align-items: center;
                gap: 20px;
                margin-bottom: 20px;
            }

            .file-info {
                display: flex;
                align-items: center;
                gap: 15px;
                flex: 1;
            }

            .file-info i {
                font-size: 48px;
                color: #8a2be2;
            }

            .file-details {
                flex: 1;
            }

            .file-name {
                font-weight: 600;
                margin-bottom: 5px;
                word-break: break-all;
            }

            .file-size {
                color: #b8b8b8;
                font-size: 14px;
            }

            .download-status {
                flex: 1;
            }

            .progress-container {
                margin-bottom: 10px;
            }

            .progress-bar {
                width: 100%;
                height: 8px;
                background: rgba(138, 43, 226, 0.2);
                border-radius: 4px;
                overflow: hidden;
            }

            .progress-fill {
                height: 100%;
                background: linear-gradient(90deg, #8a2be2, #6a1b9a);
                border-radius: 4px;
                transition: width 0.3s ease;
            }

            .progress-text {
                text-align: center;
                font-weight: 600;
                color: #8a2be2;
                margin-bottom: 10px;
            }

            .download-stats {
                display: flex;
                justify-content: space-between;
                font-size: 14px;
                color: #b8b8b8;
            }

            .download-actions {
                display: flex;
                gap: 10px;
                justify-content: center;
            }

            .download-history-content {
                max-width: 700px;
                max-height: 80vh;
                overflow-y: auto;
            }

            .history-stats {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 15px;
                margin-bottom: 20px;
            }

            .stat-item {
                background: rgba(138, 43, 226, 0.05);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                padding: 15px;
                text-align: center;
            }

            .stat-label {
                display: block;
                color: #b8b8b8;
                font-size: 12px;
                text-transform: uppercase;
                margin-bottom: 5px;
            }

            .stat-value {
                display: block;
                color: #8a2be2;
                font-size: 20px;
                font-weight: 600;
            }

            .history-list {
                max-height: 400px;
                overflow-y: auto;
            }

            .history-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 15px;
                background: rgba(10, 10, 10, 0.4);
                border: 1px solid rgba(138, 43, 226, 0.1);
                border-radius: 8px;
                margin-bottom: 10px;
            }

            .history-info {
                flex: 1;
            }

            .history-name {
                font-weight: 600;
                margin-bottom: 5px;
            }

            .history-details {
                display: flex;
                gap: 15px;
                font-size: 12px;
                color: #b8b8b8;
            }

            .status-badge {
                padding: 4px 8px;
                border-radius: 4px;
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
            }

            .status-badge.status-completed {
                background: rgba(40, 167, 69, 0.2);
                color: #28a745;
            }

            .status-badge.status-downloading {
                background: rgba(23, 162, 184, 0.2);
                color: #17a2b8;
            }

            .status-badge.status-cancelled {
                background: rgba(220, 53, 69, 0.2);
                color: #dc3545;
            }

            .no-downloads {
                text-align: center;
                color: #b8b8b8;
                padding: 40px;
                font-style: italic;
            }

            .download-history-footer {
                display: flex;
                gap: 15px;
                justify-content: flex-end;
                margin-top: 20px;
            }

            .btn-game.downloaded {
                background: #28a745;
                color: white;
            }

            .btn-success {
                background: #28a745;
                color: white;
            }

            .btn-success:hover {
                background: #218838;
            }

            .btn-info {
                background: #17a2b8;
                color: white;
            }

            .btn-info:hover {
                background: #138496;
            }

            .download-count {
                position: absolute;
                top: -8px;
                right: -8px;
                background: #dc3545;
                color: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                display: none;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: 600;
            }

            @media (max-width: 768px) {
                .download-info {
                    flex-direction: column;
                    gap: 15px;
                }

                .history-stats {
                    grid-template-columns: 1fr;
                }

                .history-item {
                    flex-direction: column;
                    gap: 10px;
                    align-items: stretch;
                }

                .download-actions {
                    flex-direction: column;
                }

                .download-actions button {
                    width: 100%;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize download manager
const downloadManager = new DownloadManager();

// Пример использования уведомлений
document.querySelectorAll('.btn-game').forEach(button => {
    button.addEventListener('click', function(e) {
        // Handled by DownloadManager
    });
});
