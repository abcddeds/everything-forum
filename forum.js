/* ==========================================================================
   EVERYTHING FORUM — PROFILES, CUSTOM SECTIONS, IMAGE UPLOAD & COPY LINK
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const BASE_CATEGORIES = {
        'all': { title: 'Feed Utama (Semua)', desc: 'Bikin post, tanya-jawab, upload gambar, salin link post, atau tulis diary privatemu.' },
        'trending': { title: 'Paling Ramai', desc: 'Post dengan suka dan balasan terbanyak.' },
        'ask-only': { title: 'Ask & Jawab', desc: 'Pertanyaan terbuka — bantu jawab atau ajukan pertanyaanmu.' },
        'matematika': { title: 'Matematika & Logika', desc: 'Aljabar, kalkulus, geometri, statistika, dan logika.' },
        'ipa-sains': { title: 'Sains (Fisika, Kimia, Biologi)', desc: 'Hukum alam, reaksi kimia, anatomi, dan sains.' },
        'bahasa-indo': { title: 'Bahasa Indonesia & Sastra', desc: 'EYD, puisi, cerpen, dan diskusi sastra.' },
        'bahasa-inggris': { title: 'Bahasa Inggris', desc: 'Grammar, vocabulary, idiom, dan latihan bahasa.' },
        'bahasa-asing': { title: 'Bahasa Jepang / Korea / Asing', desc: 'Kanji, Hangul, Mandarin, dan bahasa asing.' },
        'sejarah-ips': { title: 'Sejarah & Ilmu Sosial', desc: 'Sejarah dunia, geografi, dan sosiologi.' },
        'coding-it': { title: 'Pemrograman & IT', desc: 'HTML, CSS, JS, Python, web, dan IT.' },
        'anime-manga': { title: 'Anime, Manga & Manhwa', desc: 'Rekomendasi, episode baru, dan diskusi karakter.' },
        'game': { title: 'Video Game & RPG', desc: 'RPG, gacha, indie game, build, dan tips.' },
        'visual-novel': { title: 'Visual Novel & Light Novel', desc: 'Rute cerita, ending, soundtrack, dan VN/LN.' },
        'teori-lore': { title: 'Bedah Teori & Lore', desc: 'Teori cerita, timeline, dan analisis lore.' },
        'desain-char': { title: 'Desain Karakter (OC) & Lore', desc: 'Biodata OC, konsep kekuatan, dan worldbuilding.' },
        'art-ilustrasi': { title: 'Art, Sketsa & Fanart', desc: 'Pamer sketsa, ilustrasi, dan karya seni.' },
        'fanfic-cerita': { title: 'Fanfiction & Cerita Pendek', desc: 'Cerita pendek, AU, dan tulisan fiksi.' },
        'ekonomi-bisnis': { title: 'Ekonomi, Bisnis & Keuangan', desc: 'Ekonomi, keuangan, bisnis, dan tren pasar.' },
        'teknologi-gadget': { title: 'Gadget & Teknologi', desc: 'HP, PC, AI, dan teknologi.' },
        'ngoaib-curhat': { title: 'Ngoaib, Random & Curhat', desc: 'Cerita random, kejadian lucu/memalukan, dan curhat.' },
        'debat-opini': { title: 'Diskusi & Opini Bebas', desc: 'Opini, debat santai, dan obrolan bebas.' }
    };

    const DEFAULT_SECTIONS = [
        {
            id: 'sec_diary_sample',
            name: 'Diary Pribadi',
            privacy: 'private',
            ownerUsn: 'admin_everything',
            desc: 'Catatan harian privat khusus pemilik USN.'
        },
        {
            id: 'sec_rekomendasi_web',
            name: 'Kumpulan Link & Tools',
            privacy: 'public',
            ownerUsn: 'admin_everything',
            desc: 'Berbagi link situs bermanfaat, artikel, dan referensi.'
        }
    ];

    const DEFAULT_THREADS = [
        {
            id: 'thr_301',
            authorName: 'Raka Pratama',
            authorUsn: 'teori_konspirasi_vn',
            category: 'visual-novel',
            postType: 'ask',
            tag: 'Ask',
            title: 'Ask: Menurut kalian, rute cerita mana yang paling bikin susah move on?',
            content: 'Lagi cari cerita dengan konflik emosional kuat. Kalau boleh jawab, sebutkan judul atau jenis ceritanya dan alasan kenapa membekas.',
            linkUrl: 'https://vndb.org',
            imageUrl: '',
            createdAt: Date.now() - 1000 * 60 * 40,
            likes: ['admin_everything', 'wibu_kalkulus'],
            comments: [
                {
                    id: 'cmt_301',
                    authorName: 'Nadia Kusuma',
                    authorUsn: 'wibu_kalkulus',
                    text: 'Cerita dengan pilihan akhir yang menuntut pengorbanan emosional biasanya paling lama membekas.',
                    createdAt: Date.now() - 1000 * 60 * 20
                }
            ]
        },
        {
            id: 'thr_302',
            authorName: 'Dimas Ardiansyah',
            authorUsn: 'anak_ekonomi',
            category: 'ekonomi-bisnis',
            postType: 'post',
            tag: 'Ekonomi',
            title: 'Kenapa pengeluaran kecil harian sering bikin saldo bulanan cepat habis?',
            content: 'Karena frekuensinya tinggi. Jajan Rp4.000 tiap hari berarti Rp120.000 sebulan. Mencatat pengeluaran kecil membantu mengontrol arus kas.',
            linkUrl: 'https://www.investopedia.com',
            imageUrl: '',
            createdAt: Date.now() - 1000 * 60 * 150,
            likes: ['teori_konspirasi_vn'],
            comments: []
        }
    ];

    const STORAGE_KEYS = {
        USERS: 'everything_forum_users_v3',
        CURRENT_USER: 'everything_forum_current_user_v3',
        THREADS: 'everything_forum_threads_v3',
        SECTIONS: 'everything_forum_sections_v3'
    };

    let users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [
        { name: 'Admin Everything', usn: 'admin_everything', pass: '1234', bio: 'Member awal EVERYTHING' },
        { name: 'Raka Pratama', usn: 'teori_konspirasi_vn', pass: '1234', bio: 'Suka bedah lore & cerita' },
        { name: 'Nadia Kusuma', usn: 'wibu_kalkulus', pass: '1234', bio: 'Suka angka & fiksi' },
        { name: 'Dimas Ardiansyah', usn: 'anak_ekonomi', pass: '1234', bio: 'Bahas uang & ekonomi' }
    ];

    let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) || null;
    let threads = JSON.parse(localStorage.getItem(STORAGE_KEYS.THREADS)) || DEFAULT_THREADS;
    let customSections = JSON.parse(localStorage.getItem(STORAGE_KEYS.SECTIONS)) || DEFAULT_SECTIONS;

    let activeCategory = 'all';
    let activeTag = 'all';
    let searchQuery = '';
    let sortBy = 'newest';
    let activeThreadId = null;
    let uploadedImageDataUrl = '';
    let toastTimeout = null;

    function saveUsers() {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    function saveCurrentUser() {
        if (currentUser) {
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
        } else {
            localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        }
    }

    function saveThreads() {
        localStorage.setItem(STORAGE_KEYS.THREADS, JSON.stringify(threads));
        updateStats();
    }

    function saveSections() {
        localStorage.setItem(STORAGE_KEYS.SECTIONS, JSON.stringify(customSections));
    }

    // DOM Elements
    const authOverlay = document.getElementById('auth-overlay');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');
    const formLogin = document.getElementById('form-login');
    const formRegister = document.getElementById('form-register');
    const loginError = document.getElementById('login-error');
    const regError = document.getElementById('reg-error');

    const navAvatar = document.getElementById('nav-avatar');
    const navDisplayName = document.getElementById('nav-display-name');
    const navUsername = document.getElementById('nav-username');
    const quickAvatar = document.getElementById('quick-avatar');
    const sideAvatar = document.getElementById('side-avatar');
    const sideDisplayName = document.getElementById('side-display-name');
    const sideUsername = document.getElementById('side-username');
    const widgetAvatar = document.getElementById('widget-avatar');
    const widgetDisplayName = document.getElementById('widget-display-name');
    const widgetUsername = document.getElementById('widget-username');
    const widgetBio = document.getElementById('widget-bio');

    const profileTrigger = document.getElementById('user-profile-trigger');
    const profileDropdown = document.getElementById('profile-dropdown');
    const dropDisplayName = document.getElementById('drop-display-name');
    const dropUsername = document.getElementById('drop-username');
    const dropBio = document.getElementById('drop-bio');
    const btnEditProfile = document.getElementById('btn-edit-profile');
    const btnQuickEditProfile = document.getElementById('btn-quick-edit-profile');
    const btnWidgetEditProfile = document.getElementById('btn-widget-edit-profile');
    const btnLogout = document.getElementById('btn-logout');

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebarLeft = document.getElementById('sidebar-left');
    const sidebarBackdrop = document.getElementById('sidebar-backdrop');
    const mobileSearchInput = document.getElementById('mobile-search-input');
    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    const sortSelect = document.getElementById('sort-select');

    const customSectionsList = document.getElementById('custom-sections-list');
    const postCategorySelect = document.getElementById('post-category');
    const currentCatTitle = document.getElementById('current-category-title');
    const currentSectionPrivacy = document.getElementById('current-section-privacy');
    const currentCatDesc = document.getElementById('current-category-desc');
    const threadsContainer = document.getElementById('threads-container');

    const statTotalThreads = document.getElementById('stat-total-threads');
    const statTotalComments = document.getElementById('stat-total-comments');
    const statTotalUsers = document.getElementById('stat-total-users');

    const toastEl = document.getElementById('toast-notification');
    const toastMessage = document.getElementById('toast-message');

    // Section Modal
    const sectionModal = document.getElementById('section-modal');
    const btnOpenSectionModal = document.getElementById('btn-open-section-modal');
    const sidebarAddSection = document.getElementById('sidebar-add-section');
    const widgetCreateSectionBtn = document.getElementById('widget-create-section-btn');
    const closeSectionModal = document.getElementById('close-section-modal');
    const cancelSectionModal = document.getElementById('cancel-section-modal');
    const formCreateSection = document.getElementById('form-create-section');

    // Create Post Modal
    const createModal = document.getElementById('create-modal');
    const btnOpenCreate = document.getElementById('btn-open-create');
    const quickPostTrigger = document.getElementById('quick-post-trigger');
    const closeCreateModalBtn = document.getElementById('close-create-modal');
    const cancelCreateModalBtn = document.getElementById('cancel-create-modal');
    const formCreateThread = document.getElementById('form-create-thread');
    const postTypeSelect = document.getElementById('post-type');
    const postTagSelect = document.getElementById('post-tag');
    const postImageFile = document.getElementById('post-image-file');
    const postImageUrl = document.getElementById('post-image-url');
    const btnClearImage = document.getElementById('btn-clear-image');
    const imagePreviewWrapper = document.getElementById('image-preview-wrapper');
    const postImagePreview = document.getElementById('post-image-preview');

    // Detail Modal
    const detailModal = document.getElementById('thread-detail-modal');
    const closeDetailModalBtn = document.getElementById('close-detail-modal');
    const detailBadges = document.getElementById('detail-badges');
    const detailThreadContent = document.getElementById('detail-thread-content');
    const detailRepliesHeading = document.getElementById('detail-replies-heading');
    const detailCommentCount = document.getElementById('detail-comment-count');
    const formAddComment = document.getElementById('form-add-comment');
    const commentInput = document.getElementById('comment-input');
    const commentUserAvatar = document.getElementById('comment-user-avatar');
    const commentingAsName = document.getElementById('commenting-as-name');
    const commentingAsUsn = document.getElementById('commenting-as-usn');
    const commentsList = document.getElementById('comments-list');

    // Profile Modal
    const editProfileModal = document.getElementById('edit-profile-modal');
    const closeProfileModalBtn = document.getElementById('close-profile-modal');
    const cancelProfileModalBtn = document.getElementById('cancel-profile-modal');
    const formEditProfile = document.getElementById('form-edit-profile');
    const editNameInput = document.getElementById('edit-name-input');
    const editUsnInput = document.getElementById('edit-usn-input');
    const editBioInput = document.getElementById('edit-bio-input');

    // Helpers
    function escapeHTML(str) {
        if (!str) return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function isSafeHttpUrl(url) {
        if (!url) return false;
        return /^https?:\/\/.+/i.test(url.trim());
    }

    function isSafeImageSrc(src) {
        if (!src) return false;
        return /^https?:\/\/.+/i.test(src.trim()) || /^data:image\/(png|jpeg|jpg|gif|webp);base64,/i.test(src.trim());
    }

    function showToast(msg) {
        toastMessage.textContent = msg;
        toastEl.classList.remove('hidden');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toastEl.classList.add('hidden');
        }, 2400);
    }

    function copyTextToClipboard(text, successMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
        } else {
            fallbackCopy(text, successMsg);
        }
    }

    function fallbackCopy(text, successMsg) {
        const temp = document.createElement('textarea');
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(successMsg);
    }

    function buildThreadShareUrl(threadId) {
        const base = window.location.href.split('#')[0];
        return `${base}#post=${encodeURIComponent(threadId)}`;
    }

    function timeAgo(timestamp) {
        const seconds = Math.floor((Date.now() - timestamp) / 1000);
        if (seconds < 60) return 'Baru saja';
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes} menit lalu`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} jam lalu`;
        const days = Math.floor(hours / 24);
        if (days < 30) return `${days} hari lalu`;
        return new Date(timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
    }

    function getInitial(nameOrUsn) {
        return nameOrUsn ? nameOrUsn.trim().charAt(0).toUpperCase() : 'U';
    }

    function getVisibleCustomSections() {
        if (!currentUser) return [];
        return customSections.filter(sec => sec.privacy === 'public' || sec.ownerUsn === currentUser.usn);
    }

    function getCategoryInfo(catKey) {
        if (BASE_CATEGORIES[catKey]) {
            return { title: BASE_CATEGORIES[catKey].title, desc: BASE_CATEGORIES[catKey].desc, privacy: null };
        }
        const sec = customSections.find(s => s.id === catKey);
        if (sec) {
            return {
                title: sec.name,
                desc: sec.desc || (sec.privacy === 'private' ? 'Section pribadi khusus USN kamu.' : 'Section publik buatan member.'),
                privacy: sec.privacy
            };
        }
        return { title: 'Umum', desc: '', privacy: null };
    }

    function renderCustomSectionsUI() {
        const visibleSections = getVisibleCustomSections();

        if (visibleSections.length === 0) {
            customSectionsList.innerHTML = `
                <li style="padding: 6px 10px; font-size: 0.78rem; color: var(--text-muted);">
                    Belum ada section. Klik + untuk buat diary atau section publik.
                </li>
            `;
        } else {
            customSectionsList.innerHTML = visibleSections.map(sec => {
                const isPrivate = sec.privacy === 'private';
                const isActive = activeCategory === sec.id;
                return `
                    <li>
                        <button class="nav-item custom-sec-btn ${isActive ? 'active' : ''}" data-category="${escapeHTML(sec.id)}">
                            <span class="nav-item-left">
                                <i class="fa-solid ${isPrivate ? 'fa-lock' : 'fa-globe'}"></i>
                                <span>${escapeHTML(sec.name)}</span>
                            </span>
                            <span class="section-badge-mini ${isPrivate ? 'private' : 'public'}">
                                ${isPrivate ? 'Private' : 'Publik'}
                            </span>
                        </button>
                    </li>
                `;
            }).join('');

            document.querySelectorAll('.custom-sec-btn').forEach(btn => {
                btn.addEventListener('click', () => setActiveCategory(btn.dataset.category));
            });
        }

        const customOptionsHTML = visibleSections.length > 0
            ? `<optgroup label="Section Saya & Komunitas">
                ${visibleSections.map(s => `<option value="${escapeHTML(s.id)}">${escapeHTML(s.name)} (${s.privacy === 'private' ? 'Private' : 'Publik'})</option>`).join('')}
               </optgroup>`
            : '';

        postCategorySelect.innerHTML = `
            ${customOptionsHTML}
            <optgroup label="Pelajaran & Akademik">
                <option value="matematika">Matematika & Logika</option>
                <option value="ipa-sains">Sains (Fisika, Kimia, Bio)</option>
                <option value="bahasa-indo">Bahasa Indonesia & Sastra</option>
                <option value="bahasa-inggris">Bahasa Inggris</option>
                <option value="bahasa-asing">Bahasa Jepang / Korea / Asing</option>
                <option value="sejarah-ips">Sejarah & Ilmu Sosial</option>
                <option value="coding-it">Pemrograman & IT</option>
            </optgroup>
            <optgroup label="Fiksi, Wibu & Gamer">
                <option value="anime-manga">Anime, Manga & Manhwa</option>
                <option value="game">Video Game & RPG</option>
                <option value="visual-novel">Visual Novel & Light Novel</option>
                <option value="teori-lore">Bedah Teori & Lore</option>
            </optgroup>
            <optgroup label="Kreatif & Desain">
                <option value="desain-char">Desain Karakter (OC) & Lore</option>
                <option value="art-ilustrasi">Art, Sketsa & Fanart</option>
                <option value="fanfic-cerita">Fanfiction & Cerita Pendek</option>
            </optgroup>
            <optgroup label="Ekonomi & Dunia Nyata">
                <option value="ekonomi-bisnis">Ekonomi, Bisnis & Keuangan</option>
                <option value="teknologi-gadget">Gadget & Teknologi</option>
            </optgroup>
            <optgroup label="Zona Bebas">
                <option value="ngoaib-curhat" selected>Ngoaib, Random & Curhat</option>
                <option value="debat-opini">Diskusi & Opini Bebas</option>
            </optgroup>
        `;
    }

    // Auth & Profile
    function checkAuthUI() {
        if (currentUser) {
            authOverlay.classList.add('hidden');
            updateUserUI();
            renderCustomSectionsUI();
            setActiveCategory('all');
            updateStats();
            checkHashDeepLink();
        } else {
            authOverlay.classList.remove('hidden');
        }
    }

    function checkHashDeepLink() {
        const hash = window.location.hash || '';
        const match = hash.match(/#post=([^&]+)/);
        if (match && match[1]) {
            const targetId = decodeURIComponent(match[1]);
            if (threads.some(t => t.id === targetId)) {
                openThreadDetail(targetId);
            }
        }
    }

    function updateUserUI() {
        if (!currentUser) return;
        const displayName = currentUser.name || currentUser.usn;
        const initial = getInitial(displayName);

        navAvatar.textContent = initial;
        quickAvatar.textContent = initial;
        sideAvatar.textContent = initial;
        widgetAvatar.textContent = initial;
        commentUserAvatar.textContent = initial;

        navDisplayName.textContent = displayName;
        navUsername.textContent = `@${currentUser.usn}`;
        sideDisplayName.textContent = displayName;
        sideUsername.textContent = `@${currentUser.usn}`;
        widgetDisplayName.textContent = displayName;
        widgetUsername.textContent = `@${currentUser.usn}`;
        widgetBio.textContent = currentUser.bio || 'Member EVERYTHING';

        dropDisplayName.textContent = displayName;
        dropUsername.textContent = `@${currentUser.usn}`;
        dropBio.textContent = currentUser.bio || 'Member EVERYTHING';

        commentingAsName.textContent = displayName;
        commentingAsUsn.textContent = `@${currentUser.usn}`;
    }

    tabLogin.addEventListener('click', () => {
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
        formLogin.classList.remove('hidden');
        formRegister.classList.add('hidden');
        loginError.textContent = '';
    });

    tabRegister.addEventListener('click', () => {
        tabRegister.classList.add('active');
        tabLogin.classList.remove('active');
        formRegister.classList.remove('hidden');
        formLogin.classList.add('hidden');
        regError.textContent = '';
    });

    formRegister.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const cleanUsn = document.getElementById('reg-usn').value.trim().replace(/^@+/, '').replace(/\s+/g, '_');
        const bio = document.getElementById('reg-bio').value.trim();
        const pass = document.getElementById('reg-pass').value;

        if (!name || cleanUsn.length < 3) {
            regError.textContent = 'Isi nama dan USN minimal 3 karakter.';
            return;
        }
        if (users.some(u => u.usn.toLowerCase() === cleanUsn.toLowerCase())) {
            regError.textContent = `USN "@${cleanUsn}" sudah dipakai.`;
            return;
        }

        const newUser = { name, usn: cleanUsn, pass, bio: bio || 'Member EVERYTHING' };
        users.push(newUser);
        saveUsers();

        currentUser = { name: newUser.name, usn: newUser.usn, bio: newUser.bio };
        saveCurrentUser();
        formRegister.reset();
        checkAuthUI();
    });

    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawUsn = document.getElementById('login-usn').value.trim().replace(/^@+/, '');
        const pass = document.getElementById('login-pass').value;
        const found = users.find(u => u.usn.toLowerCase() === rawUsn.toLowerCase() && u.pass === pass);

        if (!found) {
            loginError.textContent = 'USN atau password salah. Buat akun baru jika belum punya.';
            return;
        }

        currentUser = { name: found.name || found.usn, usn: found.usn, bio: found.bio || '' };
        saveCurrentUser();
        formLogin.reset();
        checkAuthUI();
    });

    profileTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', () => profileDropdown.classList.add('hidden'));

    btnLogout.addEventListener('click', () => {
        currentUser = null;
        saveCurrentUser();
        profileDropdown.classList.add('hidden');
        checkAuthUI();
    });

    function openEditProfileModal() {
        if (!currentUser) return;
        closeSidebarMobile();
        profileDropdown.classList.add('hidden');
        editNameInput.value = currentUser.name || currentUser.usn;
        editUsnInput.value = currentUser.usn;
        editBioInput.value = currentUser.bio || '';
        editProfileModal.classList.remove('hidden');
    }

    btnEditProfile.addEventListener('click', openEditProfileModal);
    btnQuickEditProfile.addEventListener('click', openEditProfileModal);
    btnWidgetEditProfile.addEventListener('click', openEditProfileModal);
    closeProfileModalBtn.addEventListener('click', () => editProfileModal.classList.add('hidden'));
    cancelProfileModalBtn.addEventListener('click', () => editProfileModal.classList.add('hidden'));

    formEditProfile.addEventListener('submit', (e) => {
        e.preventDefault();
        const oldUsn = currentUser.usn;
        const newName = editNameInput.value.trim();
        const newUsn = editUsnInput.value.trim().replace(/^@+/, '').replace(/\s+/g, '_');
        const newBio = editBioInput.value.trim();

        if (!newName || newUsn.length < 3) return;
        if (newUsn.toLowerCase() !== oldUsn.toLowerCase() && users.some(u => u.usn.toLowerCase() === newUsn.toLowerCase())) {
            alert(`USN "@${newUsn}" sudah dipakai.`);
            return;
        }

        const userIdx = users.findIndex(u => u.usn === oldUsn);
        if (userIdx !== -1) {
            users[userIdx].name = newName;
            users[userIdx].usn = newUsn;
            users[userIdx].bio = newBio;
            saveUsers();
        }

        customSections.forEach(s => {
            if (s.ownerUsn === oldUsn) s.ownerUsn = newUsn;
        });
        saveSections();

        threads.forEach(t => {
            if (t.authorUsn === oldUsn) {
                t.authorUsn = newUsn;
                t.authorName = newName;
            }
            t.likes = t.likes.map(l => (l === oldUsn ? newUsn : l));
            t.comments.forEach(c => {
                if (c.authorUsn === oldUsn) {
                    c.authorUsn = newUsn;
                    c.authorName = newName;
                }
            });
        });

        currentUser = { name: newName, usn: newUsn, bio: newBio };
        saveCurrentUser();
        saveThreads();
        updateUserUI();
        renderCustomSectionsUI();
        renderThreads();
        editProfileModal.classList.add('hidden');
        showToast('Profil berhasil diperbarui!');
    });

    // Custom Sections
    function openSectionModal() {
        closeSidebarMobile();
        sectionModal.classList.remove('hidden');
        document.getElementById('section-name').focus();
    }

    function closeSectionModalFn() {
        sectionModal.classList.add('hidden');
    }

    btnOpenSectionModal.addEventListener('click', openSectionModal);
    sidebarAddSection.addEventListener('click', openSectionModal);
    widgetCreateSectionBtn.addEventListener('click', openSectionModal);
    closeSectionModal.addEventListener('click', closeSectionModalFn);
    cancelSectionModal.addEventListener('click', closeSectionModalFn);

    formCreateSection.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentUser) return;

        const name = document.getElementById('section-name').value.trim();
        const privacy = document.getElementById('section-privacy').value;
        const desc = document.getElementById('section-desc').value.trim();
        if (!name) return;

        const newSection = {
            id: 'sec_' + Date.now(),
            name,
            privacy,
            ownerUsn: currentUser.usn,
            desc
        };

        customSections.push(newSection);
        saveSections();
        formCreateSection.reset();
        closeSectionModalFn();
        renderCustomSectionsUI();
        setActiveCategory(newSection.id);
        showToast(privacy === 'private' ? 'Section private dibuat!' : 'Section publik dibuat!');
    });

    // Navigation & Mobile Drawer
    function openSidebarMobile() {
        sidebarLeft.classList.add('open');
        sidebarBackdrop.classList.remove('hidden');
    }

    function closeSidebarMobile() {
        sidebarLeft.classList.remove('open');
        sidebarBackdrop.classList.add('hidden');
    }

    mobileMenuBtn.addEventListener('click', openSidebarMobile);
    sidebarBackdrop.addEventListener('click', closeSidebarMobile);

    function setActiveCategory(catKey) {
        activeCategory = catKey;

        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === catKey);
        });

        const info = getCategoryInfo(catKey);
        currentCatTitle.textContent = info.title;
        currentCatDesc.textContent = info.desc;

        if (info.privacy) {
            currentSectionPrivacy.textContent = info.privacy === 'private' ? 'Private (Diary/Khusus Kamu)' : 'Publik';
            currentSectionPrivacy.className = `privacy-pill ${info.privacy}`;
            currentSectionPrivacy.classList.remove('hidden');
        } else {
            currentSectionPrivacy.classList.add('hidden');
        }

        if (catKey !== 'all' && catKey !== 'trending' && catKey !== 'ask-only') {
            const existsInSelect = Array.from(postCategorySelect.options).some(opt => opt.value === catKey);
            if (existsInSelect) postCategorySelect.value = catKey;
        }

        closeSidebarMobile();
        renderThreads();
    }

    document.querySelectorAll('.nav-item[data-category]').forEach(btn => {
        btn.addEventListener('click', () => setActiveCategory(btn.dataset.category));
    });

    document.querySelector('.logo').addEventListener('click', (e) => {
        e.preventDefault();
        setActiveCategory('all');
    });

    document.querySelectorAll('.bottom-nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.bottomAction;
            document.querySelectorAll('.bottom-nav-btn').forEach(b => b.classList.remove('active'));
            if (action === 'feed') {
                btn.classList.add('active');
                setActiveCategory('all');
            } else if (action === 'ask') {
                btn.classList.add('active');
                setActiveCategory('ask-only');
            } else if (action === 'post') {
                openCreateModal('post');
            } else if (action === 'section') {
                openSectionModal();
            } else if (action === 'profile') {
                openEditProfileModal();
            }
        });
    });

    // Tags, Search & Sort
    document.querySelectorAll('.tag-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('.tag-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeTag = pill.dataset.tag;
            renderThreads();
        });
    });

    document.querySelectorAll('.trend-badge').forEach(badge => {
        badge.addEventListener('click', () => {
            const keyword = badge.textContent.replace('#', '');
            searchInput.value = keyword;
            mobileSearchInput.value = keyword;
            searchQuery = keyword.toLowerCase();
            clearSearchBtn.classList.remove('hidden');
            renderThreads();
        });
    });

    function handleSearchInput(val) {
        searchQuery = val.trim().toLowerCase();
        clearSearchBtn.classList.toggle('hidden', searchQuery.length === 0);
        renderThreads();
    }

    searchInput.addEventListener('input', (e) => {
        mobileSearchInput.value = e.target.value;
        handleSearchInput(e.target.value);
    });

    mobileSearchInput.addEventListener('input', (e) => {
        searchInput.value = e.target.value;
        handleSearchInput(e.target.value);
    });

    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        mobileSearchInput.value = '';
        handleSearchInput('');
    });

    sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        renderThreads();
    });

    // Image Upload & Preview Helper
    function updateImagePreview(src) {
        if (isSafeImageSrc(src)) {
            postImagePreview.src = src;
            imagePreviewWrapper.classList.remove('hidden');
            btnClearImage.classList.remove('hidden');
        } else {
            postImagePreview.src = '';
            imagePreviewWrapper.classList.add('hidden');
            btnClearImage.classList.add('hidden');
        }
    }

    postImageFile.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (file.size > 2.5 * 1024 * 1024) {
            alert('Ukuran gambar maksimal 2.5 MB agar penyimpanan browser tetap ringan.');
            postImageFile.value = '';
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            uploadedImageDataUrl = reader.result;
            postImageUrl.value = '';
            updateImagePreview(uploadedImageDataUrl);
        };
        reader.readAsDataURL(file);
    });

    postImageUrl.addEventListener('input', () => {
        uploadedImageDataUrl = '';
        postImageFile.value = '';
        updateImagePreview(postImageUrl.value.trim());
    });

    btnClearImage.addEventListener('click', () => {
        uploadedImageDataUrl = '';
        postImageFile.value = '';
        postImageUrl.value = '';
        updateImagePreview('');
    });

    // Create Post
    function openCreateModal(defaultMode = 'post') {
        postTypeSelect.value = defaultMode;
        if (defaultMode === 'ask') {
            postTagSelect.value = 'Ask';
        }
        createModal.classList.remove('hidden');
        document.getElementById('post-title').focus();
    }

    function closeCreateModal() {
        createModal.classList.add('hidden');
    }

    btnOpenCreate.addEventListener('click', () => openCreateModal('post'));
    quickPostTrigger.addEventListener('click', () => openCreateModal('post'));
    closeCreateModalBtn.addEventListener('click', closeCreateModal);
    cancelCreateModalBtn.addEventListener('click', closeCreateModal);

    formCreateThread.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentUser) return;

        const postType = postTypeSelect.value;
        const tag = postTagSelect.value;
        const category = postCategorySelect.value;
        const title = document.getElementById('post-title').value.trim();
        const content = document.getElementById('post-content').value.trim();
        const linkUrl = document.getElementById('post-link').value.trim();
        const finalImage = uploadedImageDataUrl || postImageUrl.value.trim();

        if (!title || !content) return;

        const newThread = {
            id: 'thr_' + Date.now(),
            authorName: currentUser.name || currentUser.usn,
            authorUsn: currentUser.usn,
            category,
            postType,
            tag,
            title,
            content,
            linkUrl: isSafeHttpUrl(linkUrl) ? linkUrl : '',
            imageUrl: isSafeImageSrc(finalImage) ? finalImage : '',
            createdAt: Date.now(),
            likes: [],
            comments: []
        };

        threads.unshift(newThread);
        saveThreads();
        formCreateThread.reset();
        uploadedImageDataUrl = '';
        updateImagePreview('');
        closeCreateModal();
        setActiveCategory(category);
        showToast('Post berhasil dipublikasikan!');
    });

    // Stats & Feed Render
    function updateStats() {
        const visibleThreads = getPrivacyFilteredThreads();
        statTotalThreads.textContent = visibleThreads.length;
        statTotalComments.textContent = visibleThreads.reduce((acc, t) => acc + t.comments.length, 0);
        statTotalUsers.textContent = users.length;
    }

    function getPrivacyFilteredThreads() {
        const privateSectionIds = new Set(
            customSections.filter(s => s.privacy === 'private').map(s => s.id)
        );
        const ownPrivateSectionIds = new Set(
            customSections
                .filter(s => s.privacy === 'private' && currentUser && s.ownerUsn === currentUser.usn)
                .map(s => s.id)
        );

        return threads.filter(t => {
            if (!privateSectionIds.has(t.category)) return true;
            return ownPrivateSectionIds.has(t.category);
        });
    }

    function getFilteredThreads() {
        let result = getPrivacyFilteredThreads();

        if (activeCategory === 'ask-only') {
            result = result.filter(t => t.postType === 'ask' || t.tag.toLowerCase() === 'ask');
        } else if (activeCategory !== 'all' && activeCategory !== 'trending') {
            result = result.filter(t => t.category === activeCategory);
        }

        if (activeTag !== 'all') {
            result = result.filter(t => t.tag.toLowerCase() === activeTag.toLowerCase());
        }

        if (searchQuery) {
            result = result.filter(t =>
                t.title.toLowerCase().includes(searchQuery) ||
                t.content.toLowerCase().includes(searchQuery) ||
                t.authorUsn.toLowerCase().includes(searchQuery) ||
                (t.authorName && t.authorName.toLowerCase().includes(searchQuery)) ||
                t.tag.toLowerCase().includes(searchQuery)
            );
        }

        if (activeCategory === 'trending' || sortBy === 'popular') {
            result.sort((a, b) => b.likes.length - a.likes.length);
        } else if (sortBy === 'most-commented') {
            result.sort((a, b) => b.comments.length - a.comments.length);
        } else {
            result.sort((a, b) => b.createdAt - a.createdAt);
        }

        return result;
    }

    function renderThreads() {
        const filtered = getFilteredThreads();

        if (filtered.length === 0) {
            threadsContainer.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-feather"></i>
                    <p>Belum ada post di section ini. Klik <strong>Buat Post</strong> untuk mulai menulis!</p>
                </div>
            `;
            return;
        }

        threadsContainer.innerHTML = filtered.map(thread => {
            const isLiked = currentUser && thread.likes.includes(currentUser.usn);
            const isOwner = currentUser && thread.authorUsn === currentUser.usn;
            const isAsk = thread.postType === 'ask' || thread.tag.toLowerCase() === 'ask';
            const catInfo = getCategoryInfo(thread.category);
            const authorDisplay = thread.authorName || thread.authorUsn;

            const linkHTML = isSafeHttpUrl(thread.linkUrl)
                ? `<a href="${escapeHTML(thread.linkUrl)}" target="_blank" rel="noopener noreferrer" class="link-preview-card" onclick="event.stopPropagation()">
                     <i class="fa-solid fa-up-right-from-square"></i>
                     <span>${escapeHTML(thread.linkUrl)}</span>
                   </a>`
                : '';

            const imgHTML = isSafeImageSrc(thread.imageUrl)
                ? `<img src="${escapeHTML(thread.imageUrl)}" alt="Lampiran Gambar" class="thread-image-preview" onerror="this.style.display='none'">`
                : '';

            return `
                <article class="thread-card ${isAsk ? 'ask-card' : ''}" data-id="${thread.id}">
                    <div class="thread-meta-top">
                        <div class="thread-author-info">
                            <div class="avatar small">${getInitial(authorDisplay)}</div>
                            <div class="author-details">
                                <div class="author-name-line">
                                    <span class="author-display-name">${escapeHTML(authorDisplay)}</span>
                                    <span class="author-usn-handle">@${escapeHTML(thread.authorUsn)}</span>
                                </div>
                                <span class="thread-time">${timeAgo(thread.createdAt)}</span>
                            </div>
                        </div>
                        <div class="thread-badges">
                            ${isAsk ? `<span class="mode-badge ask"><i class="fa-solid fa-circle-question"></i> Ask</span>` : ''}
                            <span class="cat-badge">${escapeHTML(catInfo.title)}</span>
                            <span class="tag-badge">#${escapeHTML(thread.tag)}</span>
                        </div>
                    </div>

                    <h3 class="thread-title">${escapeHTML(thread.title)}</h3>
                    <p class="thread-excerpt">${escapeHTML(thread.content)}</p>
                    ${linkHTML}
                    ${imgHTML}

                    <div class="thread-footer">
                        <div class="thread-actions">
                            <button class="action-btn btn-like ${isLiked ? 'liked' : ''}" data-id="${thread.id}">
                                <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
                                <span>${thread.likes.length}</span>
                            </button>
                            <button class="action-btn btn-open-detail" data-id="${thread.id}">
                                <i class="fa-regular fa-comment-dots"></i>
                                <span>${thread.comments.length} ${isAsk ? 'Jawaban' : 'Komentar'}</span>
                            </button>
                            <button class="action-btn btn-copy-link" data-id="${thread.id}" title="Salin link post">
                                <i class="fa-solid fa-link"></i>
                                <span>Copy Link</span>
                            </button>
                        </div>
                        ${isOwner ? `
                            <button class="action-btn delete-thread-btn" data-id="${thread.id}" title="Hapus Post">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        ` : ''}
                    </div>
                </article>
            `;
        }).join('');

        attachThreadListeners();
    }

    function attachThreadListeners() {
        document.querySelectorAll('.thread-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.btn-like') || e.target.closest('.btn-copy-link') || e.target.closest('.delete-thread-btn')) return;
                openThreadDetail(card.dataset.id);
            });
        });

        document.querySelectorAll('.btn-like').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleLike(btn.dataset.id);
            });
        });

        document.querySelectorAll('.btn-copy-link').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                copyTextToClipboard(buildThreadShareUrl(btn.dataset.id), 'Link post berhasil disalin!');
            });
        });

        document.querySelectorAll('.delete-thread-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteThread(btn.dataset.id);
            });
        });
    }

    function toggleLike(threadId) {
        if (!currentUser) return;
        const thread = threads.find(t => t.id === threadId);
        if (!thread) return;

        const idx = thread.likes.indexOf(currentUser.usn);
        if (idx === -1) thread.likes.push(currentUser.usn);
        else thread.likes.splice(idx, 1);

        saveThreads();
        renderThreads();
        if (activeThreadId === threadId && !detailModal.classList.contains('hidden')) {
            renderThreadDetailContent(thread);
        }
    }

    function deleteThread(threadId) {
        if (!confirm('Hapus post ini beserta balasan di dalamnya?')) return;
        threads = threads.filter(t => t.id !== threadId);
        saveThreads();
        renderThreads();
        if (activeThreadId === threadId) {
            detailModal.classList.add('hidden');
            activeThreadId = null;
        }
        showToast('Post dihapus.');
    }

    // Detail & Comments
    function openThreadDetail(threadId) {
        const thread = threads.find(t => t.id === threadId);
        if (!thread) return;

        activeThreadId = threadId;
        const isAsk = thread.postType === 'ask' || thread.tag.toLowerCase() === 'ask';
        detailRepliesHeading.textContent = isAsk ? 'Jawaban' : 'Komentar';
        commentInput.placeholder = isAsk ? 'Tulis jawabanmu untuk pertanyaan ini...' : 'Tulis komentarmu di sini...';

        renderThreadDetailContent(thread);
        renderComments(thread);
        detailModal.classList.remove('hidden');
    }

    function renderThreadDetailContent(thread) {
        const isLiked = currentUser && thread.likes.includes(currentUser.usn);
        const isAsk = thread.postType === 'ask' || thread.tag.toLowerCase() === 'ask';
        const catInfo = getCategoryInfo(thread.category);
        const authorDisplay = thread.authorName || thread.authorUsn;

        detailBadges.innerHTML = `
            ${isAsk ? `<span class="mode-badge ask"><i class="fa-solid fa-circle-question"></i> Ask</span>` : ''}
            <span class="cat-badge">${escapeHTML(catInfo.title)}</span>
            <span class="tag-badge">#${escapeHTML(thread.tag)}</span>
        `;

        const linkHTML = isSafeHttpUrl(thread.linkUrl)
            ? `<a href="${escapeHTML(thread.linkUrl)}" target="_blank" rel="noopener noreferrer" class="detail-link-box">
                 <i class="fa-solid fa-up-right-from-square"></i>
                 <span>${escapeHTML(thread.linkUrl)}</span>
               </a>`
            : '';

        const imgHTML = isSafeImageSrc(thread.imageUrl)
            ? `<img src="${escapeHTML(thread.imageUrl)}" alt="Gambar Post" class="detail-image" onerror="this.style.display='none'">`
            : '';

        detailThreadContent.innerHTML = `
            <div class="thread-author-info">
                <div class="avatar">${getInitial(authorDisplay)}</div>
                <div class="author-details">
                    <div class="author-name-line">
                        <span class="author-display-name">${escapeHTML(authorDisplay)}</span>
                        <span class="author-usn-handle">@${escapeHTML(thread.authorUsn)}</span>
                    </div>
                    <span class="thread-time">${timeAgo(thread.createdAt)}</span>
                </div>
            </div>
            <h2 class="detail-title">${escapeHTML(thread.title)}</h2>
            <div class="detail-body-text">${escapeHTML(thread.content)}</div>
            ${linkHTML}
            ${imgHTML}
            <div class="thread-actions">
                <button class="action-btn ${isLiked ? 'liked' : ''}" id="detail-like-btn">
                    <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
                    <span>${thread.likes.length} Suka</span>
                </button>
                <button class="action-btn" id="detail-copy-link-btn">
                    <i class="fa-solid fa-link"></i>
                    <span>Copy Link Post</span>
                </button>
            </div>
        `;

        document.getElementById('detail-like-btn').addEventListener('click', () => toggleLike(thread.id));
        document.getElementById('detail-copy-link-btn').addEventListener('click', () => {
            copyTextToClipboard(buildThreadShareUrl(thread.id), 'Link post berhasil disalin!');
        });
    }

    function renderComments(thread) {
        detailCommentCount.textContent = thread.comments.length;

        if (thread.comments.length === 0) {
            commentsList.innerHTML = `
                <p style="color: var(--text-muted); font-size: 0.88rem; text-align: center; padding: 14px 0;">
                    Belum ada balasan. Jadilah yang pertama menulis!
                </p>
            `;
            return;
        }

        commentsList.innerHTML = thread.comments.map(cmt => {
            const cmtName = cmt.authorName || cmt.authorUsn;
            return `
                <div class="comment-item">
                    <div class="comment-header">
                        <div class="comment-author">
                            <div class="avatar small">${getInitial(cmtName)}</div>
                            <strong>${escapeHTML(cmtName)}</strong>
                            <span>@${escapeHTML(cmt.authorUsn)} • ${timeAgo(cmt.createdAt)}</span>
                        </div>
                    </div>
                    <p class="comment-text">${escapeHTML(cmt.text)}</p>
                </div>
            `;
        }).join('');
    }

    formAddComment.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!currentUser || !activeThreadId) return;

        const text = commentInput.value.trim();
        if (!text) return;

        const thread = threads.find(t => t.id === activeThreadId);
        if (!thread) return;

        thread.comments.push({
            id: 'cmt_' + Date.now(),
            authorName: currentUser.name || currentUser.usn,
            authorUsn: currentUser.usn,
            text,
            createdAt: Date.now()
        });

        saveThreads();
        commentInput.value = '';
        renderComments(thread);
        renderThreads();
    });

    closeDetailModalBtn.addEventListener('click', () => {
        detailModal.classList.add('hidden');
        activeThreadId = null;
    });

    [sectionModal, createModal, detailModal, editProfileModal].forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden');
                if (overlay === detailModal) activeThreadId = null;
            }
        });
    });

    checkAuthUI();
});

window.addEventListener('hashchange', () => {
    if (currentUser) {
        checkHashDeepLink();
    }
});