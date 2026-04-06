// Blog Page JavaScript
class BlogManager {
    constructor() {
        this.posts = this.generatePosts();
        this.currentCategory = 'all';
        this.postsPerPage = 6;
        this.currentPage = 1;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadPosts();
        this.addBlogStyles();
    }

    setupEventListeners() {
        // Category buttons
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                this.filterByCategory(category);
            });
        });

        // Load more button
        document.getElementById('loadMoreBtn').addEventListener('click', () => {
            this.loadMorePosts();
        });

        // Newsletter form
        document.getElementById('newsletterForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.subscribeNewsletter();
        });

        // Article modal
        document.addEventListener('click', (e) => {
            if (e.target.closest('.read-more')) {
                e.preventDefault();
                const postCard = e.target.closest('.post-card');
                this.openArticle(postCard);
            }
        });

        document.querySelector('.article-close').addEventListener('click', () => {
            this.closeArticle();
        });

        document.querySelector('.article-overlay').addEventListener('click', () => {
            this.closeArticle();
        });

        // Popular posts
        document.querySelectorAll('.popular-post').forEach(post => {
            post.addEventListener('click', () => {
                this.openPopularPost(post);
            });
        });
    }

    generatePosts() {
        const categories = ['news', 'tutorials', 'reviews', 'guides'];
        const titles = [
            'Новые функции в наших читах',
            'Как избежать бана на серверах',
            'Обзор лучших универсальных читов',
            'Настройка Wallhack для максимальной эффективности',
            'Топ 5 серверов для использования читов',
            'Безопасное использование Speed мода',
            'Aimbot: полное руководство',
            'Оптимизация читов для слабых ПК',
            'Обновление анти-чит систем',
            'Секретные функции наших читов',
            'Анализ анти-чит систем',
            'Как выбрать подходящий чит',
            'Обновление модов и дополнений',
            'Туториал по установке читов',
            'Читы для разных игр: что нужно знать'
        ];

        const excerpts = [
            'В этом обновлении мы добавили несколько новых функций, которые значительно улучшат ваш игровой опыт...',
            'Изучите лучшие практики безопасного использования читов на популярных серверах...',
            'Подробный обзор самых эффективных универсальных читов для различных игр...',
            'Узнайте, как правильно настроить Wallhack для поиска врагов и объектов...',
            'Список серверов, где можно использовать читы без риска блокировки...',
            'Пошаговая инструкция по настройке и использованию Speed мода...',
            'Все что нужно знать о Aimbot: от базовых настроек до продвинутых техник...',
            'Оптимизируйте работу читов для плавной игры даже на слабом оборудовании...',
            'Анализ последних изменений в анти-чит системах и их влияние на читы...',
            'Откройте для себя скрытые возможности наших читов...',
            'Подробный анализ работы современных анти-чит систем и способов обхода...',
            'Руководство по выбору оптимального чита под ваши нужды...',
            'Обновление коллекции модов и дополнений с улучшенной графикой...',
            'Пошаговая инструкция по установке и настройке читов...',
            'Основные принципы использования читов в разных игровых режимах...'
        ];

        return Array.from({ length: 15 }, (_, i) => ({
            id: i + 1,
            title: titles[i],
            excerpt: excerpts[i],
            category: categories[Math.floor(Math.random() * categories.length)],
            date: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
            author: 'TorfinaxD',
            readTime: Math.floor(Math.random() * 10) + 3,
            image: `https://picsum.photos/seed/post${i + 1}/400/250.jpg`,
            featured: i === 0,
            views: Math.floor(Math.random() * 5000) + 500,
            likes: Math.floor(Math.random() * 200) + 20,
            tags: this.generateTags()
        }));
    }

    generateTags() {
        const allTags = ['Универсальные читы', 'Aimbot', 'Wallhack', 'ESP', 'Speed', 'Безопасность', 'Настройки', 'Обновления', 'PvP', 'Моды'];
        const numTags = Math.floor(Math.random() * 3) + 2;
        const tags = [];
        
        for (let i = 0; i < numTags; i++) {
            const tag = allTags[Math.floor(Math.random() * allTags.length)];
            if (!tags.includes(tag)) {
                tags.push(tag);
            }
        }
        
        return tags;
    }

    filterByCategory(category) {
        this.currentCategory = category;
        this.currentPage = 1;
        
        // Update active button
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        this.loadPosts();
    }

    loadPosts() {
        const container = document.getElementById('postsGrid');
        container.innerHTML = '';
        
        let filteredPosts = this.posts;
        if (this.currentCategory !== 'all') {
            filteredPosts = this.posts.filter(post => post.category === this.currentCategory);
        }
        
        const postsToShow = filteredPosts.slice(0, this.currentPage * this.postsPerPage);
        
        postsToShow.forEach(post => {
            const postCard = this.createPostCard(post);
            container.appendChild(postCard);
        });
        
        // Hide load more button if all posts are shown
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (postsToShow.length >= filteredPosts.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }

    loadMorePosts() {
        this.currentPage++;
        this.loadPosts();
    }

    createPostCard(post) {
        const card = document.createElement('article');
        card.className = 'post-card';
        card.innerHTML = `
            <div class="post-image">
                <img src="${post.image}" alt="${post.title}">
                <div class="post-overlay">
                    <span class="post-category">${this.getCategoryName(post.category)}</span>
                </div>
            </div>
            <div class="post-content">
                <div class="post-meta">
                    <span class="post-date">${this.formatDate(post.date)}</span>
                    <span class="post-author">${post.author}</span>
                    <span class="post-read-time">${post.readTime} мин чтения</span>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-tags">
                    ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="post-stats">
                    <span class="post-stat">
                        <i class="fas fa-eye"></i> ${this.formatNumber(post.views)}
                    </span>
                    <span class="post-stat">
                        <i class="fas fa-heart"></i> ${this.formatNumber(post.likes)}
                    </span>
                </div>
                <a href="#" class="read-more">Читать далее <i class="fas fa-arrow-right"></i></a>
            </div>
        `;
        return card;
    }

    openArticle(postCard) {
        const modal = document.getElementById('articleModal');
        const articleBody = document.getElementById('articleBody');
        
        // Extract post data
        const title = postCard.querySelector('.post-title').textContent;
        const excerpt = postCard.querySelector('.post-excerpt').textContent;
        const image = postCard.querySelector('.post-image img').src;
        const date = postCard.querySelector('.post-date').textContent;
        const author = postCard.querySelector('.post-author').textContent;
        const readTime = postCard.querySelector('.post-read-time').textContent;
        const tags = Array.from(postCard.querySelectorAll('.tag')).map(tag => tag.textContent);
        
        // Generate full article content
        articleBody.innerHTML = `
            <article class="full-article">
                <header class="article-header-content">
                    <img src="${image}" alt="${title}" class="article-hero-image">
                    <div class="article-meta">
                        <span class="article-date">${date}</span>
                        <span class="article-author">${author}</span>
                        <span class="article-read-time">${readTime}</span>
                    </div>
                    <h1 class="article-title">${title}</h1>
                    <div class="article-tags">
                        ${tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </header>
                
                <div class="article-content-body">
                    <p>${excerpt}</p>
                    
                    <h2>Введение</h2>
                    <p>В этой статье мы подробно рассмотрим все аспекты использования современных универсальных читов для различных игр. Мы расскажем о лучших практиках, настройках и мерах предосторожности, которые помогут вам получить максимальную отдачу от игрового процесса.</p>
                    
                    <h2>Основные функции</h2>
                    <p>Наши читы включают в себя широкий спектр функций, каждая из которых тщательно протестирована и оптимизирована для стабильной работы. Вот основные из них:</p>
                    
                    <ul>
                        <li><strong>Aimbot</strong> - автоматическое наведение на цели с настройкой точности и плавности</li>
                        <li><strong>Wallhack</strong> - просмотр врагов сквозь препятствия</li>
                        <li><strong>Speed</strong> - увеличение скорости движения и бега</li>
                        <li><strong>ESP</strong> - отображение информации о игроках через стены</li>
                        <li><strong>TriggerBot</strong> - автоматическая стрельба при наведении на цель</li>
                    </ul>
                    
                    <h2>Настройка и установка</h2>
                    <p>Процесс установки наших универсальных читов максимально прост и не требует специальных знаний. Следуйте этим шагам:</p>
                    
                    <ol>
                        <li>Скачайте последнюю версию с нашего сайта</li>
                        <li>Отключите антивирус (ложное срабатывание)</li>
                        <li>Запустите установщик и следуйте инструкциям</li>
                        <li>Настройте читы под свои нужды в конфигураторе</li>
                        <li>Запустите игру и наслаждайтесь!</li>
                    </ol>
                    
                    <h2>Безопасность</h2>
                    <p>Мы уделяем особое внимание безопасности наших пользователей. Все читы проходят регулярные обновления для обхода новых анти-чит систем. Однако рекомендуем соблюдать следующие меры предосторожности:</p>
                    
                    <ul>
                        <li>Не используйте слишком очевидные настройки на публичных серверах</li>
                        <li>Регулярно обновляйте читы до последней версии</li>
                        <li>Избегайте использования на серверах с строгой модерацией</li>
                        <li>Не делитесь своими настройками с другими игроками</li>
                    </ul>
                    
                    <h2>Заключение</h2>
                    <p>Наши универсальные читы - это надежный инструмент для улучшения игрового опыта в различных играх. С правильными настройками и мерами предосторожности вы сможете наслаждаться всеми преимуществами без риска блокировки. Помните, что ответственное использование читов - ключ к успешной и безопасной игре.</p>
                    
                    <div class="article-footer">
                        <div class="article-author-info">
                            <img src="https://picsum.photos/seed/author/50/50.jpg" alt="${author}" class="author-avatar">
                            <div class="author-details">
                                <h4>${author}</h4>
                                <p>Эксперт по универсальным читам и разработчик ПО</p>
                            </div>
                        </div>
                        <div class="article-actions">
                            <button class="btn-secondary" onclick="blogManager.shareArticle()">
                                <i class="fas fa-share"></i> Поделиться
                            </button>
                            <button class="btn-primary" onclick="blogManager.likeArticle()">
                                <i class="fas fa-heart"></i> Нравится
                            </button>
                        </div>
                    </div>
                </div>
            </article>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeArticle() {
        const modal = document.getElementById('articleModal');
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    openPopularPost(popularPost) {
        // Create a temporary post card from popular post data
        const title = popularPost.querySelector('h4').textContent;
        const date = popularPost.querySelector('.popular-post-date').textContent;
        const image = popularPost.querySelector('img').src;
        
        const tempCard = document.createElement('div');
        tempCard.className = 'post-card';
        tempCard.innerHTML = `
            <div class="post-content">
                <h3 class="post-title">${title}</h3>
                <div class="post-meta">
                    <span class="post-date">${date}</span>
                </div>
            </div>
        `;
        
        this.openArticle(tempCard);
    }

    shareArticle() {
        if (navigator.share) {
            navigator.share({
                title: 'Статья из блога Torfcheats',
                text: 'Интересная статья о читах для Minecraft',
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            notifications.success('Ссылка скопирована в буфер обмена', 'Успешно');
        }
    }

    likeArticle() {
        notifications.success('Статья добавлена в избранное', 'Успешно');
    }

    subscribeNewsletter() {
        const email = document.querySelector('#newsletterForm input[type="email"]').value;
        
        // Simulate subscription
        notifications.success(`Вы успешно подписались на новости с email ${email}`, 'Успешно');
        
        // Clear form
        document.getElementById('newsletterForm').reset();
        
        // Save to localStorage
        const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
        }
    }

    getCategoryName(category) {
        const names = {
            'news': 'Новости',
            'tutorials': 'Туториалы',
            'reviews': 'Обзоры',
            'guides': 'Гайды'
        };
        return names[category] || category;
    }

    formatDate(date) {
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        return date.toLocaleDateString('ru-RU', options);
    }

    formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    addBlogStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
            .blog-section {
                padding-top: 100px;
                min-height: 100vh;
                background: #0a0a0a;
            }

            .blog-header {
                text-align: center;
                margin-bottom: 50px;
            }

            .blog-header h1 {
                font-size: 48px;
                font-weight: 700;
                color: white;
                margin-bottom: 15px;
                background: linear-gradient(135deg, #8a2be2, #9370db);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }

            .blog-header p {
                font-size: 18px;
                color: #b8b8b8;
                margin-bottom: 30px;
            }

            .blog-categories {
                display: flex;
                justify-content: center;
                gap: 15px;
                flex-wrap: wrap;
            }

            .category-btn {
                padding: 10px 20px;
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 25px;
                color: #b8b8b8;
                cursor: pointer;
                transition: all 0.3s ease;
                font-size: 14px;
                font-weight: 500;
            }

            .category-btn:hover {
                background: rgba(138, 43, 226, 0.1);
                border-color: rgba(138, 43, 226, 0.4);
                color: #8a2be2;
            }

            .category-btn.active {
                background: linear-gradient(135deg, #8a2be2, #9370db);
                border-color: #8a2be2;
                color: white;
            }

            .blog-content {
                display: grid;
                grid-template-columns: 1fr 300px;
                gap: 40px;
            }

            .featured-post {
                margin-bottom: 50px;
            }

            .post-card {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 15px;
                overflow: hidden;
                transition: all 0.3s ease;
                margin-bottom: 30px;
            }

            .post-card:hover {
                transform: translateY(-5px);
                box-shadow: 0 15px 40px rgba(138, 43, 226, 0.2);
                border-color: rgba(138, 43, 226, 0.4);
            }

            .post-card.featured {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 30px;
                padding: 30px;
            }

            .post-image {
                position: relative;
                overflow: hidden;
            }

            .post-card.featured .post-image {
                border-radius: 10px;
                overflow: hidden;
            }

            .post-image img {
                width: 100%;
                height: 250px;
                object-fit: cover;
                transition: transform 0.3s ease;
            }

            .post-card:hover .post-image img {
                transform: scale(1.05);
            }

            .post-overlay {
                position: absolute;
                top: 15px;
                left: 15px;
                display: flex;
                gap: 10px;
            }

            .post-category {
                background: rgba(138, 43, 226, 0.9);
                color: white;
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 12px;
                font-weight: 500;
            }

            .post-featured {
                background: linear-gradient(135deg, #ff6b6b, #ff8e53);
                color: white;
                padding: 5px 12px;
                border-radius: 15px;
                font-size: 12px;
                font-weight: 500;
            }

            .post-content {
                padding: 25px;
            }

            .post-card.featured .post-content {
                padding: 0;
            }

            .post-meta {
                display: flex;
                gap: 15px;
                margin-bottom: 15px;
                font-size: 14px;
                color: #b8b8b8;
            }

            .post-title {
                color: white;
                font-size: 20px;
                font-weight: 600;
                margin-bottom: 15px;
                line-height: 1.3;
            }

            .post-card.featured .post-title {
                font-size: 24px;
            }

            .post-excerpt {
                color: #b8b8b8;
                line-height: 1.6;
                margin-bottom: 20px;
            }

            .post-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin-bottom: 20px;
            }

            .tag {
                background: rgba(138, 43, 226, 0.1);
                color: #8a2be2;
                padding: 4px 10px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 500;
            }

            .post-stats {
                display: flex;
                gap: 20px;
                margin-bottom: 20px;
            }

            .post-stat {
                color: #b8b8b8;
                font-size: 14px;
                display: flex;
                align-items: center;
                gap: 5px;
            }

            .read-more {
                color: #8a2be2;
                text-decoration: none;
                font-weight: 500;
                display: inline-flex;
                align-items: center;
                gap: 5px;
                transition: all 0.3s ease;
            }

            .read-more:hover {
                color: #9370db;
                transform: translateX(5px);
            }

            .load-more-container {
                text-align: center;
                margin-top: 50px;
            }

            .blog-sidebar {
                position: sticky;
                top: 100px;
                height: fit-content;
            }

            .sidebar-widget {
                background: rgba(20, 20, 20, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 12px;
                padding: 25px;
                margin-bottom: 25px;
            }

            .sidebar-widget h3 {
                color: white;
                font-size: 18px;
                margin-bottom: 20px;
            }

            .popular-posts {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }

            .popular-post {
                display: flex;
                gap: 15px;
                cursor: pointer;
                transition: all 0.3s ease;
                padding: 10px;
                border-radius: 8px;
            }

            .popular-post:hover {
                background: rgba(138, 43, 226, 0.1);
            }

            .popular-post img {
                width: 60px;
                height: 60px;
                border-radius: 8px;
                object-fit: cover;
            }

            .popular-post-content h4 {
                color: white;
                font-size: 14px;
                margin: 0 0 5px 0;
                line-height: 1.3;
            }

            .popular-post-date {
                color: #b8b8b8;
                font-size: 12px;
            }

            .category-list {
                display: flex;
                flex-direction: column;
                gap: 12px;
            }

            .category-item {
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: #b8b8b8;
                text-decoration: none;
                padding: 8px 0;
                border-bottom: 1px solid rgba(138, 43, 226, 0.1);
                transition: all 0.3s ease;
            }

            .category-item:hover {
                color: #8a2be2;
            }

            .category-count {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
                padding: 2px 8px;
                border-radius: 10px;
                font-size: 12px;
            }

            .tag-cloud {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
            }

            .tag-cloud-item {
                background: rgba(138, 43, 226, 0.1);
                color: #8a2be2;
                padding: 6px 12px;
                border-radius: 15px;
                font-size: 13px;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .tag-cloud-item:hover {
                background: rgba(138, 43, 226, 0.2);
                transform: translateY(-2px);
            }

            .newsletter-widget {
                background: linear-gradient(135deg, rgba(138, 43, 226, 0.1), rgba(147, 112, 219, 0.1));
                border: 1px solid rgba(138, 43, 226, 0.3);
            }

            .newsletter-widget p {
                color: #b8b8b8;
                margin-bottom: 20px;
                font-size: 14px;
            }

            .newsletter-form {
                display: flex;
                flex-direction: column;
                gap: 10px;
            }

            .newsletter-form input {
                padding: 12px;
                background: rgba(10, 10, 10, 0.6);
                border: 1px solid rgba(138, 43, 226, 0.2);
                border-radius: 8px;
                color: white;
                font-size: 14px;
            }

            .newsletter-form input:focus {
                outline: none;
                border-color: #8a2be2;
            }

            .article-modal {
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

            .article-modal.active {
                display: flex;
            }

            .article-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
            }

            .article-content {
                position: relative;
                background: rgba(20, 20, 20, 0.95);
                border: 1px solid rgba(138, 43, 226, 0.3);
                border-radius: 15px;
                max-width: 900px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
            }

            .article-header {
                position: sticky;
                top: 0;
                background: rgba(20, 20, 20, 0.95);
                border-bottom: 1px solid rgba(138, 43, 226, 0.2);
                padding: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                z-index: 10;
            }

            .article-close {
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

            .article-close:hover {
                background: rgba(138, 43, 226, 0.2);
                color: #8a2be2;
            }

            .article-actions {
                display: flex;
                gap: 10px;
            }

            .article-action {
                background: rgba(138, 43, 226, 0.1);
                border: 1px solid rgba(138, 43, 226, 0.2);
                color: #8a2be2;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .article-action:hover {
                background: rgba(138, 43, 226, 0.2);
            }

            .article-body {
                padding: 0;
            }

            .full-article {
                padding: 30px;
            }

            .article-header-content {
                margin-bottom: 30px;
            }

            .article-hero-image {
                width: 100%;
                height: 400px;
                object-fit: cover;
                border-radius: 10px;
                margin-bottom: 20px;
            }

            .article-meta {
                display: flex;
                gap: 20px;
                margin-bottom: 20px;
                color: #b8b8b8;
                font-size: 14px;
            }

            .article-title {
                color: white;
                font-size: 32px;
                font-weight: 700;
                margin-bottom: 20px;
                line-height: 1.2;
            }

            .article-content-body {
                color: #b8b8b8;
                line-height: 1.8;
                font-size: 16px;
            }

            .article-content-body h2 {
                color: white;
                font-size: 24px;
                margin: 30px 0 15px 0;
            }

            .article-content-body h3 {
                color: white;
                font-size: 20px;
                margin: 25px 0 12px 0;
            }

            .article-content-body p {
                margin-bottom: 20px;
            }

            .article-content-body ul,
            .article-content-body ol {
                margin: 20px 0;
                padding-left: 30px;
            }

            .article-content-body li {
                margin-bottom: 10px;
                color: #b8b8b8;
            }

            .article-content-body strong {
                color: white;
            }

            .article-footer {
                margin-top: 40px;
                padding-top: 30px;
                border-top: 1px solid rgba(138, 43, 226, 0.2);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .article-author-info {
                display: flex;
                gap: 15px;
                align-items: center;
            }

            .author-avatar {
                width: 50px;
                height: 50px;
                border-radius: 50%;
                object-fit: cover;
            }

            .author-details h4 {
                color: white;
                margin: 0 0 5px 0;
            }

            .author-details p {
                color: #b8b8b8;
                margin: 0;
                font-size: 14px;
            }

            .article-actions {
                display: flex;
                gap: 15px;
            }

            @media (max-width: 1024px) {
                .blog-content {
                    grid-template-columns: 1fr;
                }

                .blog-sidebar {
                    position: static;
                }

                .post-card.featured {
                    grid-template-columns: 1fr;
                }
            }

            @media (max-width: 768px) {
                .blog-header h1 {
                    font-size: 32px;
                }

                .blog-categories {
                    gap: 10px;
                }

                .category-btn {
                    padding: 8px 15px;
                    font-size: 13px;
                }

                .post-content {
                    padding: 20px;
                }

                .article-title {
                    font-size: 24px;
                }

                .article-footer {
                    flex-direction: column;
                    gap: 20px;
                }

                .article-actions {
                    width: 100%;
                    justify-content: center;
                }
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize blog manager
const blogManager = new BlogManager();
