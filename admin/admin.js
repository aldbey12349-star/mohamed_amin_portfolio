// ==========================================
// Admin Panel - Main JavaScript File (GitHub Integrated)
// ==========================================

let adminData = JSON.parse(JSON.stringify(config));
let ghConfig = JSON.parse(localStorage.getItem('ghConfig')) || { token: '', repo: '' };

document.addEventListener('DOMContentLoaded', () => {
    initializeUI();
    loadPortfolioItems();
    loadCategories();
    loadServices();
    loadSoftware();
    setupEventListeners();
    fillGitHubSettings();
});

function initializeUI() {
    const categorySelects = document.querySelectorAll('#portfolio-category');
    categorySelects.forEach(select => {
        select.innerHTML = '<option value="">اختر القسم</option>';
        adminData.portfolio.categories.forEach(cat => {
            if (cat !== 'الكل') {
                const option = document.createElement('option');
                option.value = cat;
                option.textContent = cat;
                select.appendChild(option);
            }
        });
    });
}

function fillGitHubSettings() {
    if (document.getElementById('gh-token')) document.getElementById('gh-token').value = ghConfig.token;
    if (document.getElementById('gh-repo')) document.getElementById('gh-repo').value = ghConfig.repo;
}

function setupEventListeners() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchSection(btn.dataset.section);
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active', 'bg-cyan-500/10', 'text-cyan-400'));
            btn.classList.add('active', 'bg-cyan-500/10', 'text-cyan-400');
        });
    });

    document.getElementById('add-portfolio-form')?.addEventListener('submit', addPortfolioItem);
    document.getElementById('add-category-form')?.addEventListener('submit', addCategory);
    document.getElementById('github-settings-form')?.addEventListener('submit', saveGitHubSettings);
    document.getElementById('save-all-btn')?.addEventListener('click', syncWithGitHub);
    document.getElementById('export-json-btn')?.addEventListener('click', exportJSON);
}

function switchSection(sectionName) {
    document.querySelectorAll('.section-content').forEach(s => s.classList.add('hidden'));
    document.getElementById(`${sectionName}-section`)?.classList.remove('hidden');
}

// Portfolio Functions
function loadPortfolioItems() {
    const list = document.getElementById('portfolio-list');
    if (!list) return;
    list.innerHTML = '';
    adminData.portfolio.items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'portfolio-card';
        card.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <div>
                    <div class="text-cyan-400 font-bold">${item.title}</div>
                    <div class="text-xs text-gray-500">${item.category}</div>
                </div>
                <button class="text-red-500 hover:text-red-400" onclick="deletePortfolioItem(${index})"><i class="fas fa-trash"></i></button>
            </div>
            <div class="text-xs text-gray-400 truncate">${item.url}</div>
        `;
        list.appendChild(card);
    });
}

function addPortfolioItem(e) {
    e.preventDefault();
    const newItem = {
        title: document.getElementById('portfolio-title').value,
        category: document.getElementById('portfolio-category').value,
        type: document.getElementById('portfolio-type').value,
        url: document.getElementById('portfolio-url').value,
        thumb: document.getElementById('portfolio-thumb').value
    };
    adminData.portfolio.items.unshift(newItem);
    loadPortfolioItems();
    e.target.reset();
    showToast('تمت الإضافة للوحة التحكم (اضغط حفظ للنشر)');
}

function deletePortfolioItem(index) {
    if (confirm('حذف هذا العمل؟')) {
        adminData.portfolio.items.splice(index, 1);
        loadPortfolioItems();
        showToast('تم الحذف من لوحة التحكم');
    }
}

// Category Functions
function loadCategories() {
    const list = document.getElementById('categories-list');
    if (!list) return;
    list.innerHTML = '';
    adminData.portfolio.categories.forEach(cat => {
        if (cat === 'الكل') return;
        const div = document.createElement('div');
        div.className = 'bg-white/5 p-4 rounded-lg flex justify-between items-center';
        div.innerHTML = `<span>${cat}</span><button onclick="deleteCategory('${cat}')" class="text-red-500"><i class="fas fa-times"></i></button>`;
        list.appendChild(div);
    });
}

function addCategory(e) {
    e.preventDefault();
    const name = document.getElementById('category-name').value.trim();
    if (name && !adminData.portfolio.categories.includes(name)) {
        adminData.portfolio.categories.push(name);
        loadCategories();
        initializeUI();
        e.target.reset();
    }
}

function deleteCategory(name) {
    adminData.portfolio.categories = adminData.portfolio.categories.filter(c => c !== name);
    loadCategories();
    initializeUI();
}

// Software and Services load (Minimal for now)
function loadServices() {}
function loadSoftware() {}

// GitHub Sync
function saveGitHubSettings(e) {
    e.preventDefault();
    ghConfig.token = document.getElementById('gh-token').value;
    ghConfig.repo = document.getElementById('gh-repo').value;
    localStorage.setItem('ghConfig', JSON.stringify(ghConfig));
    showToast('تم حفظ الإعدادات');
}

async function syncWithGitHub() {
    if (!ghConfig.token || !ghConfig.repo) {
        showToast('يرجى ضبط إعدادات GitHub أولاً', 'error');
        switchSection('github');
        return;
    }

    showToast('جاري المزامنة مع GitHub...', 'info');
    const btn = document.getElementById('save-all-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner animate-spin"></i> جاري النشر...';

    const path = 'js/config.js';
    const content = `const config = ${JSON.stringify(adminData, null, 4)};`;
    const message = 'Update portfolio via Admin Panel';
    
    try {
        const getUrl = `https://api.github.com/repos/${ghConfig.repo}/contents/${path}`;
        const response = await fetch(getUrl, {
            headers: { 'Authorization': `token ${ghConfig.token}` }
        });
        
        if (!response.ok) throw new Error('فشل الوصول للملف. تأكد من Token واسم المستودع.');
        const fileData = await response.json();
        const sha = fileData.sha;

        const updateResponse = await fetch(getUrl, {
            method: 'PUT',
            headers: {
                'Authorization': `token ${ghConfig.token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message,
                content: btoa(unescape(encodeURIComponent(content))),
                sha: sha
            })
        });

        if (updateResponse.ok) {
            showToast('تم التحديث والنشر بنجاح! انتظر دقيقة لتظهر النتائج.');
        } else {
            throw new Error('فشل تحديث الملف على GitHub.');
        }
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> حفظ ونشر على GitHub';
    }
}

function exportJSON() {
    const code = `const config = ${JSON.stringify(adminData, null, 4)};`;
    const blob = new Blob([code], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'config.js';
    a.click();
    showToast('تم تحميل ملف config.js');
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `fixed bottom-8 left-8 px-6 py-3 rounded-lg font-bold z-[100] ${type === 'error' ? 'bg-red-500 text-white' : (type === 'info' ? 'bg-blue-500 text-white' : 'bg-green-500 text-black')}`;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 4000);
}
