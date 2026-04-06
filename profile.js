// Profile Page JavaScript
class ProfileManager {
    constructor() {
        this.currentUser = {
            name: 'TorfinaxD',
            username: '@torfinaxd',
            bio: 'Разработчик читов и эксперт по Minecraft',
            email: 'torfinaxd@example.com',
            avatar: 'https://picsum.photos/seed/user123/150/150.jpg',
            cover: 'https://picsum.photos/seed/cover123/1200/300.jpg'
        };
        
        this.downloads = this.generateDownloads();
        this.favorites = this.generateFavorites();
        this.reviews = this.generateReviews();
        this.achievements = this.generateAchievements();
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDownloads();
        this.loadFavorites();
        this.loadReviews();
        this.loadAchievements();
        this.initActivityChart();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = item.dataset.tab;
                this.switchTab(tab);
            });
        });

        // Edit profile
        document.getElementById('editProfileBtn').addEventListener('click', () => {
            this.openEditModal();
        });

        document.getElementById('saveProfileBtn').addEventListener('click', () => {
            this.saveProfile();
        });

        document.getElementById('cancelEditBtn').addEventListener('click', () => {
            this.closeEditModal();
        });

        // Settings
        document.getElementById('settingsBtn').addEventListener('click', () => {
            notifications.info('Настройки в разработке', 'Информация');
        });

        // Clear history
        document.getElementById('clearHistoryBtn').addEventListener('click', () => {
            this.clearHistory();
        });

        document.getElementById('clearDownloadsBtn').addEventListener('click', () => {
            this.clearDownloads();
        });

        document.getElementById('clearFavoritesBtn').addEventListener('click', () => {
            this.clearFavorites();
        });

        // Export data
        document.getElementById('exportDataBtn').addEventListener('click', () => {
            this.exportData();
        });

        // Download filter
        document.getElementById('downloadFilter').addEventListener('change', (e) => {
            this.filterDownloads(e.target.value);
        });

        // User dropdown
        const userMenu = document.querySelector('.user-menu');
        const dropdown = document.querySelector('.user-dropdown');
        
        userMenu.addEventListener('click', () => {
            dropdown.classList.toggle('active');
        });

        // Logout
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });

        // Modal close
        document.querySelector('.modal-close').addEventListener('click', () => {
            this.closeEditModal();
        });

        document.querySelector('.modal-overlay').addEventListener('click', () => {
            this.closeEditModal();
        });
    }

    switchTab(tabName) {
        // Update nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    generateDownloads() {
        const games = ['Minecraft', 'Minecraft', 'Minecraft', 'GTA V', 'CS:GO'];
        const versions = ['1.20.1', '1.19.4', '1.18.2', 'Latest', 'Latest'];
        const types = ['Aimbot', 'X-Ray', 'Flight', 'Mod Menu', 'Wallhack'];
        
        return Array.from({ length: 15 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * 30));
            
            return {
                id: i + 1,
                game: games[Math.floor(Math.random() * games.length)],
                version: versions[Math.floor(Math.random() * versions.length)],
                type: types[Math.floor(Math.random() * types.length)],
                date: date,
                size: Math.floor(Math.random() * 50) + 10,
                status: Math.random() > 0.2 ? 'completed' : 'failed'
            };
        }).sort((a, b) => b.date - a.date);
    }

    generateFavorites() {
        const games = [
            { name: 'Minecraft Aimbot', version: '1.20.1', rating: 4.8, downloads: '12.5k' },
            { name: 'Minecraft X-Ray', version: '1.19.4', rating: 4.6, downloads: '8.3k' },
            { name: 'Minecraft Flight', version: '1.18.2', rating: 4.9, downloads: '15.2k' },
            { name: 'GTA V Mod Menu', version: 'Latest', rating: 4.7, downloads: '6.7k' },
            { name: 'CS:GO Wallhack', version: 'Latest', rating: 4.5, downloads: '4.1k' },
            { name: 'Minecraft KillAura', version: '1.20.1', rating: 4.4, downloads: '9.8k' }
        ];

        return games.map((game, i) => ({
            id: i + 1,
            ...game,
            addedDate: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000))
        }));
    }

    generateReviews() {
        const reviews = [
            { game: 'Minecraft Aimbot', rating: 5, text: 'Отличный чит! Работает стабильно, нет детекта.', date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
            { game: 'Minecraft X-Ray', rating: 4, text: 'Хороший X-Ray, но иногда лагает на больших картах.', date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
            { game: 'Minecraft Flight', rating: 5, text: 'Лучший flight из всех что пробовал! Рекомендую.', date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
            { game: 'GTA V Mod Menu', rating: 4, text: 'Много функций, но некоторые не работают.', date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000) }
        ];

        return reviews.map((review, i) => ({
            id: i + 1,
            ...review
        }));
    }

    generateAchievements() {
        return [
            { id: 1, name: 'Первый шаг', description: 'Скачайте первый чит', icon: 'fa-download', unlocked: true, progress: 100 },
            { id: 2, name: 'Исследователь', description: 'Скачайте 10 разных читов', icon: 'fa-search', unlocked: true, progress: 100 },
            { id: 3, name: 'Коллекционер', description: 'Добавьте 20 читов в избранное', icon: 'fa-heart', unlocked: false, progress: 65 },
            { id: 4, name: 'Критик', description: 'Оставьте 50 отзывов', icon: 'fa-star', unlocked: false, progress: 30 },
            { id: 5, name: 'Ветеран', description: 'Активность 30 дней подряд', icon: 'fa-calendar-check', unlocked: false, progress: 23 },
            { id: 6, name: 'Мастер', description: 'Достигните 50 уровня', icon: 'fa-crown', unlocked: false, progress: 30 }
        ];
    }

    loadDownloads() {
        const container = document.getElementById('downloadsList');
        container.innerHTML = '';

        this.downloads.forEach(download => {
            const item = document.createElement('div');
            item.className = 'download-item';
            item.innerHTML = `
                <div class="download-info">
                    <div class="download-game">
                        <i class="fas fa-gamepad"></i>
                        <div>
                            <h4>${download.game} - ${download.type}</h4>
                            <p>Версия ${download.version} • ${download.size} MB</p>
                        </div>
                    </div>
                    <div class="download-meta">
                        <span class="download-date">${this.formatDate(download.date)}</span>
                        <span class="download-status ${download.status}">
                            ${download.status === 'completed' ? 
                                '<i class="fas fa-check-circle"></i> Завершено' : 
                                '<i class="fas fa-exclamation-circle"></i> Ошибка'}
                        </span>
                    </div>
                </div>
                <div class="download-actions">
                    <button class="btn-secondary btn-sm" onclick="profileManager.redownload(${download.id})">
                        <i class="fas fa-redo"></i> Скачать снова
                    </button>
                </div>
            `;
            container.appendChild(item);
        });
    }

    loadFavorites() {
        const container = document.getElementById('favoritesGrid');
        container.innerHTML = '';

        this.favorites.forEach(favorite => {
            const card = document.createElement('div');
            card.className = 'favorite-card';
            card.innerHTML = `
                <div class="favorite-header">
                    <img src="https://picsum.photos/seed/${favorite.name}/60/60.jpg" alt="${favorite.name}" class="favorite-icon">
                    <button class="favorite-remove" onclick="profileManager.removeFromFavorites(${favorite.id})">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="favorite-content">
                    <h4>${favorite.name}</h4>
                    <p class="favorite-version">Версия ${favorite.version}</p>
                    <div class="favorite-stats">
                        <span class="rating">
                            <i class="fas fa-star"></i> ${favorite.rating}
                        </span>
                        <span class="downloads">
                            <i class="fas fa-download"></i> ${favorite.downloads}
                        </span>
                    </div>
                </div>
                <div class="favorite-actions">
                    <button class="btn-primary btn-sm" onclick="profileManager.downloadFavorite(${favorite.id})">
                        <i class="fas fa-download"></i> Скачать
                    </button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    loadReviews() {
        const container = document.getElementById('reviewsList');
        container.innerHTML = '';

        this.reviews.forEach(review => {
            const item = document.createElement('div');
            item.className = 'review-item';
            item.innerHTML = `
                <div class="review-header">
                    <div class="review-game">
                        <i class="fas fa-gamepad"></i>
                        <h4>${review.game}</h4>
                    </div>
                    <div class="review-rating">
                        ${this.generateStars(review.rating)}
                    </div>
                </div>
                <div class="review-content">
                    <p>${review.text}</p>
                </div>
                <div class="review-footer">
                    <span class="review-date">${this.formatDate(review.date)}</span>
                    <div class="review-actions">
                        <button class="btn-secondary btn-sm" onclick="profileManager.editReview(${review.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-secondary btn-sm" onclick="profileManager.deleteReview(${review.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(item);
        });
    }

    loadAchievements() {
        const container = document.getElementById('achievementsGrid');
        container.innerHTML = '';

        this.achievements.forEach(achievement => {
            const card = document.createElement('div');
            card.className = `achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`;
            card.innerHTML = `
                <div class="achievement-icon">
                    <i class="fas ${achievement.icon}"></i>
                </div>
                <div class="achievement-content">
                    <h4>${achievement.name}</h4>
                    <p>${achievement.description}</p>
                    ${!achievement.unlocked ? `
                        <div class="achievement-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${achievement.progress}%"></div>
                            </div>
                            <span class="progress-text">${achievement.progress}%</span>
                        </div>
                    ` : '<div class="achievement-complete"><i class="fas fa-check"></i> Получено</div>'}
                </div>
            `;
            container.appendChild(card);
        });
    }

    generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += '<i class="fas fa-star"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars;
    }

    formatDate(date) {
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (days === 0) return 'Сегодня';
        if (days === 1) return 'Вчера';
        if (days < 7) return `${days} дней назад`;
        if (days < 30) return `${Math.floor(days / 7)} нед. назад`;
        return date.toLocaleDateString('ru-RU');
    }

    filterDownloads(filter) {
        let filtered = [...this.downloads];
        const now = new Date();
        
        switch(filter) {
            case 'today':
                filtered = filtered.filter(d => {
                    const diff = now - d.date;
                    return diff < 24 * 60 * 60 * 1000;
                });
                break;
            case 'week':
                filtered = filtered.filter(d => {
                    const diff = now - d.date;
                    return diff < 7 * 24 * 60 * 60 * 1000;
                });
                break;
            case 'month':
                filtered = filtered.filter(d => {
                    const diff = now - d.date;
                    return diff < 30 * 24 * 60 * 60 * 1000;
                });
                break;
        }
        
        this.downloads = filtered;
        this.loadDownloads();
        this.downloads = this.generateDownloads(); // Restore original
    }

    openEditModal() {
        document.getElementById('editProfileModal').classList.add('active');
        document.getElementById('editName').value = this.currentUser.name;
        document.getElementById('editUsername').value = this.currentUser.username;
        document.getElementById('editBio').value = this.currentUser.bio;
        document.getElementById('editEmail').value = this.currentUser.email;
    }

    closeEditModal() {
        document.getElementById('editProfileModal').classList.remove('active');
    }

    saveProfile() {
        this.currentUser.name = document.getElementById('editName').value;
        this.currentUser.username = document.getElementById('editUsername').value;
        this.currentUser.bio = document.getElementById('editBio').value;
        this.currentUser.email = document.getElementById('editEmail').value;

        // Update UI
        document.querySelector('.profile-name').textContent = this.currentUser.name;
        document.querySelector('.profile-username').textContent = this.currentUser.username;
        document.querySelector('.profile-bio').textContent = this.currentUser.bio;
        document.querySelector('.user-name').textContent = this.currentUser.name;

        this.closeEditModal();
        notifications.success('Профиль успешно обновлен', 'Успешно');
    }

    clearHistory() {
        notifications.confirm('Вы уверены, что хотите очистить всю историю?', 'Подтверждение', () => {
            this.downloads = [];
            this.loadDownloads();
            notifications.success('История очищена', 'Успешно');
        });
    }

    clearDownloads() {
        notifications.confirm('Очистить историю скачиваний?', 'Подтверждение', () => {
            this.downloads = [];
            this.loadDownloads();
            notifications.success('История скачиваний очищена', 'Успешно');
        });
    }

    clearFavorites() {
        notifications.confirm('Очистить избранное?', 'Подтверждение', () => {
            this.favorites = [];
            this.loadFavorites();
            notifications.success('Избранное очищено', 'Успешно');
        });
    }

    exportData() {
        const data = {
            profile: this.currentUser,
            downloads: this.downloads,
            favorites: this.favorites,
            reviews: this.reviews,
            achievements: this.achievements
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `torfcheats_profile_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);

        notifications.success('Данные экспортированы', 'Успешно');
    }

    redownload(id) {
        const download = this.downloads.find(d => d.id === id);
        if (download) {
            notifications.info(`Начинается скачивание ${download.game} - ${download.type}`, 'Скачивание');
            showDownloadProgress(`${download.game} - ${download.type}`);
        }
    }

    removeFromFavorites(id) {
        this.favorites = this.favorites.filter(f => f.id !== id);
        this.loadFavorites();
        notifications.success('Удалено из избранного', 'Успешно');
    }

    downloadFavorite(id) {
        const favorite = this.favorites.find(f => f.id === id);
        if (favorite) {
            notifications.info(`Начинается скачивание ${favorite.name}`, 'Скачивание');
            showDownloadProgress(favorite.name);
        }
    }

    editReview(id) {
        notifications.info('Редактирование отзывов в разработке', 'Информация');
    }

    deleteReview(id) {
        notifications.confirm('Удалить этот отзыв?', 'Подтверждение', () => {
            this.reviews = this.reviews.filter(r => r.id !== id);
            this.loadReviews();
            notifications.success('Отзыв удален', 'Успешно');
        });
    }

    logout() {
        notifications.confirm('Выйти из аккаунта?', 'Подтверждение', () => {
            window.location.href = 'login.html';
        });
    }

    initActivityChart() {
        const canvas = document.getElementById('activityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        const data = [2, 5, 3, 8, 4, 6, 7];

        // Simple chart implementation
        const width = canvas.width = canvas.offsetWidth;
        const height = canvas.height = 200;
        const padding = 40;
        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding);
        ctx.lineTo(width - padding, height - padding);
        ctx.stroke();

        // Draw data
        const maxValue = Math.max(...data);
        const barWidth = chartWidth / days.length;

        data.forEach((value, index) => {
            const barHeight = (value / maxValue) * chartHeight;
            const x = padding + index * barWidth + barWidth * 0.2;
            const y = height - padding - barHeight;
            const w = barWidth * 0.6;

            // Draw bar
            const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
            gradient.addColorStop(0, '#8a2be2');
            gradient.addColorStop(1, '#9370db');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, w, barHeight);

            // Draw label
            ctx.fillStyle = '#b8b8b8';
            ctx.font = '12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(days[index], x + w / 2, height - padding + 20);

            // Draw value
            ctx.fillText(value, x + w / 2, y - 5);
        });
    }
}

// Initialize profile manager
const profileManager = new ProfileManager();

// Add profile styles
const profileStyles = document.createElement('style');
profileStyles.textContent = `
    .profile-page {
        padding-top: 80px;
        min-height: 100vh;
        background: #0a0a0a;
    }

    .profile-header {
        margin-bottom: 40px;
    }

    .profile-cover {
        position: relative;
        height: 300px;
        border-radius: 15px;
        overflow: hidden;
        background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
    }

    .cover-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0.7;
    }

    .profile-info {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        padding: 40px;
        background: linear-gradient(to top, rgba(10, 10, 10, 0.9), transparent);
        display: flex;
        align-items: flex-end;
        gap: 30px;
    }

    .profile-avatar {
        position: relative;
        margin-bottom: -75px;
    }

    .avatar-large {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        border: 4px solid #8a2be2;
        background: #1a1a1a;
    }

    .avatar-change {
        position: absolute;
        bottom: 5px;
        right: 5px;
        width: 35px;
        height: 35px;
        border-radius: 50%;
        background: #8a2be2;
        border: none;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
    }

    .avatar-change:hover {
        background: #9370db;
        transform: scale(1.1);
    }

    .profile-details {
        flex: 1;
        margin-bottom: 20px;
    }

    .profile-name {
        font-size: 32px;
        font-weight: 700;
        color: white;
        margin: 0 0 5px 0;
    }

    .profile-username {
        color: #8a2be2;
        font-size: 18px;
        margin: 0 0 10px 0;
    }

    .profile-bio {
        color: #b8b8b8;
        font-size: 16px;
        margin: 0 0 20px 0;
    }

    .profile-stats {
        display: flex;
        gap: 40px;
    }

    .stat-item {
        text-align: center;
    }

    .stat-number {
        display: block;
        font-size: 24px;
        font-weight: 700;
        color: #8a2be2;
    }

    .stat-label {
        font-size: 14px;
        color: #b8b8b8;
    }

    .profile-actions {
        display: flex;
        gap: 15px;
        margin-bottom: 20px;
    }

    .profile-content {
        display: grid;
        grid-template-columns: 250px 1fr;
        gap: 40px;
    }

    .profile-sidebar {
        position: sticky;
        top: 100px;
        height: fit-content;
    }

    .sidebar-section {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 20px;
    }

    .sidebar-section h3 {
        color: white;
        font-size: 16px;
        margin: 0 0 15px 0;
    }

    .profile-nav {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }

    .nav-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px 15px;
        color: #b8b8b8;
        text-decoration: none;
        border-radius: 8px;
        transition: all 0.3s ease;
    }

    .nav-item:hover {
        background: rgba(138, 43, 226, 0.1);
        color: #8a2be2;
    }

    .nav-item.active {
        background: rgba(138, 43, 226, 0.2);
        color: #8a2be2;
    }

    .quick-actions {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .quick-action-btn {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 15px;
        background: rgba(138, 43, 226, 0.1);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 8px;
        color: #8a2be2;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .quick-action-btn:hover {
        background: rgba(138, 43, 226, 0.2);
    }

    .profile-main {
        min-height: 600px;
    }

    .tab-content {
        display: none;
    }

    .tab-content.active {
        display: block;
    }

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 25px;
    }

    .section-header h2 {
        color: white;
        font-size: 24px;
        margin: 0;
    }

    .section-actions {
        display: flex;
        gap: 15px;
        align-items: center;
    }

    .filter-select {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 8px;
        padding: 8px 12px;
        color: white;
        cursor: pointer;
    }

    .downloads-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .download-item {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .download-info {
        display: flex;
        align-items: center;
        gap: 20px;
        flex: 1;
    }

    .download-game {
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .download-game i {
        color: #8a2be2;
        font-size: 24px;
    }

    .download-game h4 {
        color: white;
        margin: 0 0 5px 0;
    }

    .download-game p {
        color: #b8b8b8;
        margin: 0;
        font-size: 14px;
    }

    .download-meta {
        display: flex;
        flex-direction: column;
        gap: 5px;
        align-items: flex-end;
    }

    .download-date {
        color: #b8b8b8;
        font-size: 14px;
    }

    .download-status {
        font-size: 14px;
        font-weight: 500;
    }

    .download-status.completed {
        color: #27c93f;
    }

    .download-status.failed {
        color: #ff3b30;
    }

    .favorites-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 20px;
    }

    .favorite-card {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
        position: relative;
    }

    .favorite-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
    }

    .favorite-icon {
        width: 60px;
        height: 60px;
        border-radius: 10px;
        object-fit: cover;
    }

    .favorite-remove {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: rgba(255, 59, 48, 0.2);
        border: none;
        color: #ff3b30;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
    }

    .favorite-remove:hover {
        background: rgba(255, 59, 48, 0.3);
    }

    .favorite-content h4 {
        color: white;
        margin: 0 0 5px 0;
    }

    .favorite-version {
        color: #b8b8b8;
        font-size: 14px;
        margin: 0 0 10px 0;
    }

    .favorite-stats {
        display: flex;
        gap: 15px;
        margin-bottom: 15px;
    }

    .favorite-stats span {
        font-size: 14px;
        color: #b8b8b8;
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .favorite-stats .rating {
        color: #ffa500;
    }

    .reviews-list {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .review-item {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
    }

    .review-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 15px;
    }

    .review-game {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .review-game i {
        color: #8a2be2;
    }

    .review-game h4 {
        color: white;
        margin: 0;
    }

    .review-rating {
        color: #ffa500;
    }

    .review-content p {
        color: #b8b8b8;
        margin: 0 0 15px 0;
        line-height: 1.5;
    }

    .review-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .review-date {
        color: #b8b8b8;
        font-size: 14px;
    }

    .review-actions {
        display: flex;
        gap: 10px;
    }

    .activity-chart {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
        margin-bottom: 30px;
    }

    .activity-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
    }

    .activity-stat {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(138, 43, 226, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8a2be2;
        font-size: 20px;
    }

    .stat-info {
        flex: 1;
    }

    .stat-value {
        display: block;
        font-size: 24px;
        font-weight: 700;
        color: white;
    }

    .stat-desc {
        font-size: 14px;
        color: #b8b8b8;
    }

    .achievements-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 20px;
    }

    .achievement-card {
        background: rgba(20, 20, 20, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 12px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .achievement-card.locked {
        opacity: 0.6;
    }

    .achievement-icon {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: rgba(138, 43, 226, 0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #8a2be2;
        font-size: 20px;
    }

    .achievement-card.locked .achievement-icon {
        background: rgba(138, 43, 226, 0.1);
        color: #666;
    }

    .achievement-content {
        flex: 1;
    }

    .achievement-content h4 {
        color: white;
        margin: 0 0 5px 0;
    }

    .achievement-content p {
        color: #b8b8b8;
        font-size: 14px;
        margin: 0 0 10px 0;
    }

    .achievement-progress {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .achievement-progress .progress-bar {
        flex: 1;
        height: 6px;
        background: rgba(138, 43, 226, 0.2);
        border-radius: 3px;
        overflow: hidden;
    }

    .achievement-progress .progress-fill {
        height: 100%;
        background: linear-gradient(135deg, #8a2be2, #9370db);
        border-radius: 3px;
    }

    .achievement-progress .progress-text {
        color: #b8b8b8;
        font-size: 12px;
        min-width: 35px;
    }

    .achievement-complete {
        color: #27c93f;
        font-size: 14px;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .user-menu {
        display: flex;
        align-items: center;
        gap: 10px;
        cursor: pointer;
        position: relative;
    }

    .user-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        object-fit: cover;
    }

    .user-name {
        color: white;
        font-weight: 500;
    }

    .user-dropdown {
        position: absolute;
        top: 100%;
        right: 0;
        background: rgba(20, 20, 20, 0.95);
        border: 1px solid rgba(138, 43, 226, 0.3);
        border-radius: 8px;
        padding: 10px 0;
        min-width: 150px;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        z-index: 1000;
    }

    .user-dropdown.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .user-dropdown a {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 20px;
        color: #b8b8b8;
        text-decoration: none;
        transition: all 0.3s ease;
    }

    .user-dropdown a:hover {
        background: rgba(138, 43, 226, 0.1);
        color: #8a2be2;
    }

    .modal {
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

    .modal.active {
        display: flex;
    }

    .modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
    }

    .modal-content {
        position: relative;
        background: rgba(20, 20, 20, 0.95);
        border: 1px solid rgba(138, 43, 226, 0.3);
        border-radius: 15px;
        padding: 30px;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
    }

    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }

    .modal-header h3 {
        color: white;
        margin: 0;
    }

    .modal-close {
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

    .modal-close:hover {
        background: rgba(138, 43, 226, 0.2);
        color: #8a2be2;
    }

    .modal-body {
        margin-bottom: 20px;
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
    .form-group textarea {
        width: 100%;
        padding: 12px;
        background: rgba(10, 10, 10, 0.6);
        border: 1px solid rgba(138, 43, 226, 0.2);
        border-radius: 8px;
        color: white;
        font-family: inherit;
        resize: vertical;
    }

    .form-group input:focus,
    .form-group textarea:focus {
        outline: none;
        border-color: #8a2be2;
    }

    .modal-footer {
        display: flex;
        gap: 15px;
        justify-content: flex-end;
    }

    .btn-sm {
        padding: 6px 12px;
        font-size: 14px;
    }

    @media (max-width: 768px) {
        .profile-content {
            grid-template-columns: 1fr;
        }

        .profile-sidebar {
            position: static;
        }

        .profile-info {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 20px;
        }

        .profile-stats {
            justify-content: center;
        }

        .section-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
        }

        .favorites-grid {
            grid-template-columns: 1fr;
        }

        .achievements-grid {
            grid-template-columns: 1fr;
        }

        .activity-stats {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(profileStyles);
