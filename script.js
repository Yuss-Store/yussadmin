const BACKEND_DOMAIN = 'https://xyurabckend.vercel.app';

const URL = BACKEND_DOMAIN + '/api/balance';
const Ya = 'sb_publishable_CPc6Un3PW8bCZf2exiamkg_KVtZD8N8';

const SUPA_URL = 'https://cdlakczwzpdoifutsqaw.supabase.co';
const SUPA_KEY = 'sb_publishable_CPc6Un3PW8bCZf2exiamkg_KVtZD8N8';

const DB_NAME = 'YussXyAdminDB';
const DB_VERSION = 2;
const STORE_TOPUP = 'topup_history';
const STORE_PROFIT = 'profit_history';

let currentUser = null;
let allUsers = [];
let allBanned = [];
let allTransaksi = [];
let passVisible = false;
let pinShown = false;
let profitType = 'pemasukan';
let saldoAction = 'add';
let currentUserView = 'detail';
let confirmCallback = null;
let formCallback = null;
let lastTopupPhone = '';
let lastReceiptData = null;

document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    setupClock();
    setupNavigation();
    setupSearch();
    setupSaldoForm();
    setupProfitForm();
    setupTransaksi();
    setupSettings();
    setupUserActions();
    setupModals();
    setupInstallButton();

    if (typeof initRedeemAdmin === 'function') {
        initRedeemAdmin();
    }

    loadDashboard();
    loadRecentActivity();
    loadProfitSummary();
    loadProfitList();
});



const FBK_URL = 'https://jpzeirjjuewlvbqjlkty.supabase.co';
const FBK_KEY = 'sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V';
const FBK_ADMIN_KEY = 'GANTI_KUNCI_ADMIN';
const FBK_PAGE = 15;


const FBK_LABEL = {
  whatsapp: 'WhatsApp',
  tiktok: 'TikTok',
  instagram: 'Instagram',
  youtube: 'YouTube',
  telegram: 'Telegram',
  facebook: 'Facebook',
  anak_jb: 'Beli dari anak JB',
  lainnya: 'Tidak ada di daftar'
};

const FBK_COLOR = {
  whatsapp: '#25d366',
  tiktok: '#0f172a',
  instagram: '#e1306c',
  youtube: '#ef4444',
  telegram: '#3b82f6',
  facebook: '#2563eb',
  anak_jb: '#f59e0b',
  lainnya: '#6b7280'
};

const FBK_STOP = new Set(['yang', 'dan', 'untuk', 'dengan', 'ini', 'itu', 'dari', 'pada', 'agar', 'juga', 'atau', 'karena', 'saya', 'kamu', 'aku', 'anda', 'tidak', 'bisa', 'lebih', 'sudah', 'belum', 'lagi', 'kalau', 'jika', 'akan', 'ada', 'buat', 'bikin', 'tolong', 'mohon', 'banget', 'sangat', 'sekali', 'saja', 'aja', 'dong', 'nih', 'sih', 'deh', 'kan', 'para', 'oleh', 'dalam', 'serta', 'sehingga', 'supaya', 'biar', 'harus', 'perlu', 'mau', 'ingin', 'kali', 'gak', 'ngga', 'nggak', 'jadi', 'tapi', 'tetapi', 'namun', 'masih', 'banyak', 'semua', 'setiap', 'aplikasi', 'yussxy', 'store', 'mungkin', 'seperti', 'karna', 'dapat', 'bagus', 'tambahin', 'lebih']);

let fbkAll = [];
let fbkShown = FBK_PAGE;
let fbkBusy = false;


/* ============================================
   TEMA
   ============================================ */
function initTheme() {
    var saved = localStorage.getItem('admin_theme') || 'light';
    applyTheme(saved);
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('theme-dark');
        var icon = document.getElementById('themeIcon');
        if (icon) icon.className = 'ri-sun-line';
    } else {
        document.body.classList.remove('theme-dark');
        var icon = document.getElementById('themeIcon');
        if (icon) icon.className = 'ri-moon-line';
    }

    document.querySelectorAll('.theme-option').forEach(function(btn) {
        btn.classList.toggle('active', btn.dataset.theme === theme);
    });

    localStorage.setItem('admin_theme', theme);
}

function toggleTheme() {
    var current = localStorage.getItem('admin_theme') || 'light';
    var next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    showToast(next === 'dark' ? 'Tema Dark aktif' : 'Tema Light aktif');
}

function setupThemeButtons() {
    var btn = document.getElementById('themeBtn');
    if (btn) btn.addEventListener('click', toggleTheme);

    document.querySelectorAll('.theme-option').forEach(function(opt) {
        opt.addEventListener('click', function() {
            applyTheme(this.dataset.theme);
            showToast('Tema diganti');
        });
    });
}

/* ============================================
   JAM
   ============================================ */
function setupClock() {
    function update() {
        var now = new Date();
        var jam = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
        var tgl = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
        var t = document.getElementById('clockTime');
        var d = document.getElementById('clockDate');
        if (t) t.textContent = jam;
        if (d) d.textContent = tgl;
    }
    update();
    setInterval(update, 30000);

    var hour = new Date().getHours();
    var greeting = 'Selamat Malam';
    if (hour < 11) greeting = 'Selamat Pagi';
    else if (hour < 15) greeting = 'Selamat Siang';
    else if (hour < 18) greeting = 'Selamat Sore';
    var el = document.getElementById('heroGreeting');
    if (el) el.textContent = greeting;
}

/* ============================================
   NAVIGASI TAB
   ============================================ */
function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var tab = this.dataset.tab;
            if (tab === 'more') {
                openMoreMenu();
                return;
            }
            switchTab(tab);
        });
    });

    document.querySelectorAll('.more-menu-item').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var tab = this.dataset.tab;
            closeMoreMenu();
            setTimeout(function() { switchTab(tab); }, 200);
        });
    });

    document.querySelectorAll('.quick-menu-item').forEach(function(btn) {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });

    var closeBtn = document.getElementById('closeMoreMenu');
    if (closeBtn) closeBtn.addEventListener('click', closeMoreMenu);

    var menu = document.getElementById('moreMenu');
    if (menu) {
        menu.addEventListener('click', function(e) {
            if (e.target === menu) closeMoreMenu();
        });
    }
}








function switchTab(tab) {
    document.querySelectorAll('.nav-btn').forEach(function(b) { b.classList.remove('active'); });
    document.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });

    var btn = document.querySelector('.nav-btn[data-tab="' + tab + '"]');
    if (btn) btn.classList.add('active');

    var content = document.getElementById('tab-' + tab);
    if (content) content.classList.add('active');

    if (tab === 'transaksi') loadAllTransaksi();
        if (tab === 'feedback') loadFeedbackAdmin();
    if (tab === 'stats') {
        loadStats();
        loadTopSpenders();
        loadTopUsers();
    }
    if (tab === 'redeem' && typeof loadRedeemCodes === 'function') {
        loadRedeemCodes();
    }
    if (tab === 'stat-setting') {
        muatStatGridAdmin();
    }
    if (tab === 'atur-status') {
    muatDaftarStatusProduk();
}

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMoreMenu() {
    var menu = document.getElementById('moreMenu');
    if (menu) menu.classList.add('active');
}

function closeMoreMenu() {
    var menu = document.getElementById('moreMenu');
    if (menu) menu.classList.remove('active');
}

/* ============================================
   INDEXEDDB
   ============================================ */
function openDB() {
    return new Promise(function(resolve, reject) {
        var req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function(e) {
            var db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_TOPUP)) {
                var s1 = db.createObjectStore(STORE_TOPUP, { keyPath: 'id' });
                s1.createIndex('created_at', 'created_at', { unique: false });
            }
            if (!db.objectStoreNames.contains(STORE_PROFIT)) {
                var s2 = db.createObjectStore(STORE_PROFIT, { keyPath: 'id' });
                s2.createIndex('created_at', 'created_at', { unique: false });
            }
        };
        req.onsuccess = function(e) { resolve(e.target.result); };
        req.onerror = function(e) { reject(e.target.error); };
    });
}

function dbPut(store, record) {
    return new Promise(function(resolve, reject) {
        openDB().then(function(db) {
            var tx = db.transaction([store], 'readwrite');
            var req = tx.objectStore(store).put(record);
            req.onsuccess = function() { resolve(); };
            req.onerror = function(e) { reject(e.target.error); };
        }).catch(reject);
    });
}

function dbGetAll(store) {
    return new Promise(function(resolve, reject) {
        openDB().then(function(db) {
            var tx = db.transaction([store], 'readonly');
            var req = tx.objectStore(store).getAll();
            req.onsuccess = function() { resolve(req.result || []); };
            req.onerror = function(e) { reject(e.target.error); };
        }).catch(reject);
    });
}

function dbClear(store) {
    return new Promise(function(resolve, reject) {
        openDB().then(function(db) {
            var tx = db.transaction([store], 'readwrite');
            var req = tx.objectStore(store).clear();
            req.onsuccess = function() { resolve(); };
            req.onerror = function(e) { reject(e.target.error); };
        }).catch(reject);
    });
}

/* ============================================
   CARI USER
   ============================================ */
function setupSearch() {
    var input = document.getElementById('userSearchInput');
    var btn = document.getElementById('userSearchBtn');

    if (btn) btn.addEventListener('click', searchUser);
    if (input) {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchUser();
        });
    }

    document.querySelectorAll('.tabs-mini-btn').forEach(function(b) {
        b.addEventListener('click', function() {
            var view = this.dataset.view;
            switchUserView(view);
        });
    });
}

function switchUserView(view) {
    currentUserView = view;

    document.querySelectorAll('.tabs-mini-btn').forEach(function(b) {
        b.classList.toggle('active', b.dataset.view === view);
    });

    document.querySelectorAll('.user-view').forEach(function(v) {
        v.style.display = 'none';
    });

    var target = document.getElementById('view-' + view);
    if (target) target.style.display = 'block';

    if (view === 'list') loadAllUsers();
    if (view === 'banned') loadBannedUsers();
        if (view === 'gate') loadGateList();
}

async function searchUser() {
    var query = document.getElementById('userSearchInput').value.trim();
    if (!query) {
        showToast('Masukkan username atau HP', true);
        return;
    }

    showLoading('Mencari user...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': Ya
            },
            body: JSON.stringify({
                action: 'admin_get_user',
                username: query
            })
        });

        var data = await res.json();

        if (!data.success || !data.data) {
            var res2 = await fetch(URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': Ya
                },
                body: JSON.stringify({
                    action: 'admin_get_user',
                    phone: query
                })
            });
            data = await res2.json();
        }

        hideLoading();

        if (!data.success || !data.data) {
            showToast('User tidak ditemukan', true);
            document.getElementById('userProfileCard').style.display = 'none';
            document.getElementById('userEmptyState').style.display = 'block';
            return;
        }

        var user = data.data;
        user._password = await fetchPassword(user.username);

        currentUser = user;
        renderUserProfile(user);
        document.getElementById('userProfileCard').style.display = 'block';
        document.getElementById('userEmptyState').style.display = 'none';
        document.getElementById('userHistoryCard').style.display = 'none';

    } catch(e) {
        hideLoading();
        console.error(e);
        showToast('Gagal koneksi ke server', true);
    }
}

async function fetchPassword(username) {
    try {
        var url = SUPA_URL + '/rest/v1/user_balance?select=password&username=eq.' + encodeURIComponent(username.toLowerCase()) + '&limit=1';
        var res = await fetch(url, {
            headers: {
                'apikey': SUPA_KEY,
                'Authorization': 'Bearer ' + SUPA_KEY
            }
        });

        if (!res.ok) return '-';

        var data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
            return data[0].password || '-';
        }
        return '-';
    } catch(e) {
        return '-';
    }
}

function renderUserProfile(user) {
    var username = user.username || '-';
    var initial = username.charAt(0).toUpperCase();

        var avatarEl = document.getElementById('profileAvatar');
    var avatarUrl = user.avatar || user.avatar_url || '';
    avatarEl.textContent = initial;
    if (avatarUrl) {
        var avatarImg = document.createElement('img');
        avatarImg.alt = username;
        avatarImg.onerror = function() {
            avatarEl.textContent = initial;
        };
        avatarImg.src = avatarUrl;
        avatarEl.textContent = '';
        avatarEl.appendChild(avatarImg);
    }
    document.getElementById('profileUsername').textContent = username;
    document.getElementById('profilePhone').textContent = user.phone || '-';
    document.getElementById('profileRole').textContent = user.role || 'user';

    var trxList = Array.isArray(user.trx_id) ? user.trx_id : [];
    var totalKeluar = hitungTotalKeluar(trxList);

    document.getElementById('profileBalance').textContent = 'Rp ' + (user.balance || 0).toLocaleString('id-ID');
    document.getElementById('profileSpent').textContent = 'Rp ' + totalKeluar.toLocaleString('id-ID');

    document.getElementById('detailUsername').textContent = username;
    document.getElementById('detailPhone').textContent = user.phone || '-';
        document.getElementById('detailEmail').textContent = user.email || '-';
    document.getElementById('detailRole').textContent = user.role || 'user';
    document.getElementById('detailDevice').textContent = user.device_id || '-';

    var passEl = document.getElementById('detailPassword');
    if (passEl) {
        passEl.textContent = '••••••••';
        passEl.dataset.password = user._password || '-';
        passEl.classList.remove('show');
        passVisible = false;
        var toggleBtn = document.getElementById('togglePasswordBtn');
        if (toggleBtn) toggleBtn.innerHTML = '<i class="ri-eye-line"></i>';
    }

    var pinEl = document.getElementById('detailPin');
    if (pinEl) {
        pinEl.textContent = '••••••';
        pinEl.dataset.pin = user.pin || 'Tidak ada PIN';
        pinEl.classList.remove('show');
        pinShown = false;
        var pinBtn = document.getElementById('togglePinBtn');
        if (pinBtn) pinBtn.innerHTML = '<i class="ri-eye-line"></i>';
    }


    var pinStatusEl = document.getElementById('detailPinStatus');
    if (pinStatusEl) {
        if (!user.pin) {
            pinStatusEl.textContent = 'Belum ada PIN';
            pinStatusEl.style.color = 'var(--text-dim)';
        } else if (user.is_pin_active === true) {
            pinStatusEl.textContent = 'Aktif';
            pinStatusEl.style.color = 'var(--success)';
        } else {
            pinStatusEl.textContent = 'Tidak Aktif';
            pinStatusEl.style.color = 'var(--danger)';
        }
    }


    if (user.created_at) {
        var d = new Date(user.created_at);
        document.getElementById('detailJoin').textContent = d.toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric'
        });
    } else {
        document.getElementById('detailJoin').textContent = '-';
    }

    document.getElementById('detailTrxCount').textContent = trxList.length + 'x';
    document.getElementById('detailLoginCount').textContent = (user.login_count || 0) + 'x';

    if (user.last_login) {
        var d2 = new Date(user.last_login);
        document.getElementById('detailLastLogin').textContent = d2.toLocaleDateString('id-ID', {
            day: 'numeric', month: 'short', year: 'numeric'
        }) + ' ' + d2.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    } else {
                document.getElementById('detailLastLogin').textContent = '-';
    }

    renderUserIps(user);
}

function renderUserIps(user) {
    var lastIpEl = document.getElementById('detailLastIp');
    var listEl = document.getElementById('detailIpList');
    var countEl = document.getElementById('detailIpCount');
    if (!lastIpEl || !listEl) return;

    var ips = Array.isArray(user.ips) ? user.ips : [];
    lastIpEl.textContent = user.last_ip || '-';
    if (countEl) countEl.textContent = '(' + ips.length + ')';

    if (ips.length === 0) {
        listEl.innerHTML = '<div style="font-size:11px;font-weight:700;color:var(--text-dim);">Belum ada IP tercatat</div>';
        return;
    }

    listEl.innerHTML = ips.map(function(r) {
        var t = new Date(r.last_seen).toLocaleString('id-ID', {
            day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
        });
        var isLast = r.ip === user.last_ip;
        return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border:2px solid var(--border-color);border-radius:8px;margin-bottom:6px;">' +
            '<div style="min-width:0;">' +
                '<div class="mono" style="font-size:12px;font-weight:800;word-break:break-all;">' + escapeHtml(r.ip) + (isLast ? ' • terakhir' : '') + '</div>' +
                '<div style="font-size:10px;font-weight:700;color:var(--text-dim);">' + escapeHtml(t) + '</div>' +
            '</div>' +
            '<div style="font-size:11px;font-weight:900;flex-shrink:0;">' + Number(r.hits || 0) + 'x</div>' +
        '</div>';
    }).join('');
}
function hitungTotalKeluar(trxList) {
    var total = 0;
    if (!Array.isArray(trxList)) return 0;
    trxList.forEach(function(t) {
        if (!t) return;
        var type = t.type || '';
        if (type === 'deposit' || type === 'transfer_in') return;
        total += t.amount || 0;
    });
    return total;
}

function togglePassword() {
    var el = document.getElementById('detailPassword');
    var btn = document.getElementById('togglePasswordBtn');
    if (!el) return;

    if (passVisible) {
        el.textContent = '••••••••';
        el.classList.remove('show');
        passVisible = false;
        if (btn) btn.innerHTML = '<i class="ri-eye-line"></i>';
    } else {
        el.textContent = el.dataset.password || '-';
        el.classList.add('show');
        passVisible = true;
        if (btn) btn.innerHTML = '<i class="ri-eye-off-line"></i>';
    }
}


function togglePin() {
    var el = document.getElementById('detailPin');
    var btn = document.getElementById('togglePinBtn');
    if (!el) return;

    if (pinShown) {
        el.textContent = '••••••';
        el.classList.remove('show');
        pinShown = false;
        if (btn) btn.innerHTML = '<i class="ri-eye-line"></i>';
    } else {
        el.textContent = el.dataset.pin || 'Tidak ada PIN';
        el.classList.add('show');
        pinShown = true;
        if (btn) btn.innerHTML = '<i class="ri-eye-off-line"></i>';
    }
}

/* ============================================
   USER ACTIONS
   ============================================ */
function setupUserActions() {
        setupGateBan();
    var toggle = document.getElementById('togglePasswordBtn');
    if (toggle) toggle.addEventListener('click', togglePassword);

    var togglePinBtn = document.getElementById('togglePinBtn');
    if (togglePinBtn) togglePinBtn.addEventListener('click', togglePin);

    document.getElementById('userAddSaldoBtn').addEventListener('click', function() {
        if (!currentUser) return;
        switchTab('saldo');
        document.getElementById('saldoUsername').value = currentUser.username;
        document.querySelector('.type-btn[data-action="add"]').click();
    });

    document.getElementById('userSubSaldoBtn').addEventListener('click', function() {
        if (!currentUser) return;
        switchTab('saldo');
        document.getElementById('saldoUsername').value = currentUser.username;
        document.querySelector('.type-btn[data-action="sub"]').click();
    });

    document.getElementById('userSetSaldoBtn').addEventListener('click', function() {
        if (!currentUser) return;
        switchTab('saldo');
        document.getElementById('saldoUsername').value = currentUser.username;
        document.querySelector('.type-btn[data-action="set"]').click();
    });

    document.getElementById('userEditProfileBtn').addEventListener('click', showEditProfileModal);
    document.getElementById('userResetDeviceBtn').addEventListener('click', confirmResetDevice);
    document.getElementById('userForceLogoutBtn').addEventListener('click', confirmForceLogout);
    document.getElementById('userHistoryBtn').addEventListener('click', viewUserHistory);
    document.getElementById('userClearTrxBtn').addEventListener('click', confirmClearTrx);
    document.getElementById('userBanBtn').addEventListener('click', showBanModal);
    document.getElementById('closeUserHistoryBtn').addEventListener('click', function() {
        document.getElementById('userHistoryCard').style.display = 'none';
    });
}

function showEditProfileModal() {
    if (!currentUser) return;
    showFormModal('Edit Profile', [
        { id: 'edit_username', label: 'Username Baru', value: currentUser.username, icon: 'ri-user-line' },
        { id: 'edit_phone', label: 'Nomor HP', value: currentUser.phone || '', icon: 'ri-phone-line' },
        { id: 'edit_password', label: 'Password Baru (opsional)', value: '', icon: 'ri-lock-line', type: 'password' }
    ], function(values) {
        var newUsername = values.edit_username.trim();
        var newPhone = values.edit_phone.trim();
        var newPassword = values.edit_password.trim();

        if (!newUsername) {
            showToast('Username tidak boleh kosong', true);
            return;
        }

        var body = {
            action: 'update_profile',
            username: currentUser.username
        };

        if (newUsername !== currentUser.username) body.new_username = newUsername;
        if (newPhone && newPhone !== currentUser.phone) body.phone = newPhone;
        if (newPassword) {
            body.password = currentUser._password || '';
            body.new_password = newPassword;
        }

        if (Object.keys(body).length === 2) {
            showToast('Tidak ada yang diubah', true);
            return;
        }

        showLoading('Menyimpan...');
        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify(body)
        })
        .then(function(r) { return r.json(); })
        .then(function(d) {
            hideLoading();
            if (d.success) {
                showToast('Profile berhasil diupdate');
                closeFormModal();
                if (newUsername !== currentUser.username) {
                    searchUserByQuery(newUsername);
                } else {
                    searchUserByQuery(currentUser.username);
                }
            } else {
                showToast(d.message || 'Gagal update profile', true);
            }
        })
        .catch(function(e) {
            hideLoading();
            showToast('Gagal koneksi', true);
        });
    });
}

function searchUserByQuery(query) {
    document.getElementById('userSearchInput').value = query;
    searchUser();
}

function confirmResetDevice() {
    if (!currentUser) return;

    showConfirmModal('Reset Device ID', [
        { label: 'User', value: currentUser.username },
        { label: 'Device ID Lama', value: currentUser.device_id || '-' },
        { label: 'Device ID Baru', value: 'Generated', danger: false }
    ], function() {
        var newDeviceId = generateDeviceId();
        showLoading('Reset device...');
        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'update_device_id',
                username: currentUser.username,
                device_id: newDeviceId
            })
        })
        .then(function(r) { return r.json(); })
        .then(function(d) {
            hideLoading();
            if (d.success) {
                showToast('Device ID direset');
                closeConfirmModal();
                searchUserByQuery(currentUser.username);
            } else {
                showToast(d.message || 'Gagal reset device', true);
            }
        })
        .catch(function() { hideLoading(); showToast('Gagal koneksi', true); });
    });
}

function confirmForceLogout() {
    if (!currentUser) return;

    showConfirmModal('Force Logout', [
        { label: 'User', value: currentUser.username },
        { label: 'Aksi', value: 'Logout dari semua perangkat', danger: true }
    ], function() {
        showLoading('Memproses...');
        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'force_logout',
                username: currentUser.username
            })
        })
        .then(function(r) { return r.json(); })
        .then(function(d) {
            hideLoading();
            if (d.success) {
                showToast('User berhasil di-logout');
                closeConfirmModal();
            } else {
                showToast(d.message || 'Gagal force logout', true);
            }
        })
        .catch(function() { hideLoading(); showToast('Gagal koneksi', true); });
    });
}

function confirmClearTrx() {
    if (!currentUser) return;

    var trxCount = Array.isArray(currentUser.trx_id) ? currentUser.trx_id.length : 0;

    showConfirmModal('Hapus Riwayat', [
        { label: 'User', value: currentUser.username },
        { label: 'Jumlah Riwayat', value: trxCount + ' transaksi', danger: true },
        { label: 'Peringatan', value: 'Tidak bisa dibatalkan!', danger: true }
    ], function() {
        showLoading('Menghapus...');
        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'clear_transactions',
                username: currentUser.username
            })
        })
        .then(function(r) { return r.json(); })
        .then(function(d) {
            hideLoading();
            if (d.success) {
                showToast('Riwayat dihapus');
                closeConfirmModal();
                searchUserByQuery(currentUser.username);
            } else {
                showToast(d.message || 'Gagal hapus riwayat', true);
            }
        })
        .catch(function() { hideLoading(); showToast('Gagal koneksi', true); });
    });
}

function showBanModal() {
    if (!currentUser) return;

    showFormModal('Ban User', [
        { id: 'ban_reason', label: 'Alasan Ban', value: '', icon: 'ri-forbid-2-line', placeholder: 'Contoh: Melanggar aturan' }
    ], function(values) {
        var reason = values.ban_reason.trim() || 'Melanggar aturan';

        showConfirmModal('Konfirmasi Ban', [
            { label: 'User', value: currentUser.username },
            { label: 'Alasan', value: reason, danger: true }
        ], function() {
            showLoading('Ban user...');
            fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
                body: JSON.stringify({
                    action: 'ban',
                    identifier: currentUser.username,
                    type: 'username',
                    reason: reason
                })
            })
            .then(function(r) { return r.json(); })
            .then(function(d) {
                hideLoading();
                if (d.success) {
                    showToast('User diblokir');
                    closeConfirmModal();
                    closeFormModal();
                    loadBannedUsers();
                } else {
                    showToast(d.message || 'Gagal ban', true);
                }
            })
            .catch(function() { hideLoading(); showToast('Gagal koneksi', true); });
        });
    });
}

function generateDeviceId() {
    var chars = 'ABCDEF0123456789';
    var result = '';
    for (var i = 0; i < 16; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

/* ============================================
   RIWAYAT TRANSAKSI USER
   ============================================ */
async function viewUserHistory() {
    if (!currentUser) return;

    showLoading('Memuat riwayat...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'get_transactions',
                username: currentUser.username
            })
        });
        var data = await res.json();
        hideLoading();

        var transactions = [];
        if (data.success && data.data && data.data.transactions) {
            transactions = data.data.transactions;
        }

        transactions.sort(function(a, b) { return new Date(b.created_at) - new Date(a.created_at); });

        renderUserHistory(transactions);
        document.getElementById('userHistoryCard').style.display = 'block';

    } catch(e) {
        hideLoading();
        showToast('Gagal memuat riwayat', true);
    }
}

function renderUserHistory(transactions) {
    var list = document.getElementById('userHistoryList');
    var summary = document.getElementById('userHistorySummary');

    if (transactions.length === 0) {
        list.innerHTML = '<div class="riwayat-empty"><i class="ri-inbox-line"></i><p>Belum ada transaksi</p></div>';
        summary.innerHTML = '';
        return;
    }

    var totalIn = 0;
    var totalOut = 0;

    list.innerHTML = transactions.map(function(t) {
        var type = t.type || '';
        var isDeposit = type === 'deposit' || type === 'transfer_in';
        if (isDeposit) totalIn += t.amount || 0;
        else totalOut += t.amount || 0;

        var date = new Date(t.created_at);
        var tgl = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        var jam = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

        var bg = isDeposit ? '#dcfce7' : '#fee2e2';
        var color = isDeposit ? '#10b981' : '#ec4899';
        var sign = isDeposit ? '+' : '-';

        return '<div class="user-history-item" style="background:' + bg + ';">' +
            '<div class="user-history-left">' +
                '<div class="user-history-name">' + (t.product_name || type || 'Transaksi') + '</div>' +
                '<div class="user-history-date">' + tgl + ' - ' + jam + '</div>' +
            '</div>' +
            '<div class="user-history-amount" style="color:' + color + ';">' +
                sign + ' Rp ' + (t.amount || 0).toLocaleString('id-ID') +
            '</div>' +
        '</div>';
    }).join('');

    summary.innerHTML = '<div class="summary-row"><span>Total Masuk</span><span style="color:#34d399;">+ Rp ' + totalIn.toLocaleString('id-ID') + '</span></div>' +
        '<div class="summary-row"><span>Total Keluar</span><span style="color:#f472b6;">- Rp ' + totalOut.toLocaleString('id-ID') + '</span></div>' +
        '<div class="summary-row"><span>Jumlah Transaksi</span><span>' + transactions.length + 'x</span></div>';
}

/* ============================================
   SEMUA USER
   ============================================ */
async function loadAllUsers() {
    var container = document.getElementById('userListContainer');
    if (!container) return;

    showLoading('Memuat semua user...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_all_users' })
        });
        var data = await res.json();
        hideLoading();

        if (data.success && data.users) {
            allUsers = data.users;
            document.getElementById('totalUserCount').textContent = allUsers.length;
            renderUserList(allUsers);
        } else {
            container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal memuat</p></div>';
        }
    } catch(e) {
        hideLoading();
        container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal koneksi</p></div>';
    }
}

function renderUserList(users) {
    var container = document.getElementById('userListContainer');
    if (!container) return;

    if (users.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="ri-user-line"></i><p>Belum ada user</p></div>';
        return;
    }

    container.innerHTML = users.map(function(u) {
        var username = u.username || u.phone || 'Anonymous';
        var initial = username.charAt(0).toUpperCase();
        var color = getColorFromName(username);

        return '<div class="user-list-item" onclick="openUserFromList(\'' + username + '\')">' +
            '<div class="user-list-avatar" style="background:' + color + ';">' + initial + '</div>' +
            '<div class="user-list-info">' +
                '<div class="user-list-name">' + username + '</div>' +
                '<div class="user-list-sub">' + (u.phone || '-') + '</div>' +
            '</div>' +
            '<div class="user-list-balance">Rp ' + (u.balance || 0).toLocaleString('id-ID') + '</div>' +
        '</div>';
    }).join('');
}

function openUserFromList(username) {
    switchUserView('detail');
    document.getElementById('userSearchInput').value = username;
    searchUser();
}

function getColorFromName(name) {
    var colors = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#f97316', '#a855f7'];
    var hash = 0;
    for (var i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
}

/* ============================================
   BANNED USERS
   ============================================ */
async function loadBannedUsers() {
    var container = document.getElementById('bannedListContainer');
    if (!container) return;

    showLoading('Memuat banned...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_banned_list' })
        });
        var data = await res.json();
        hideLoading();

        if (data.success && data.data) {
            allBanned = data.data;
            document.getElementById('totalBannedCount').textContent = allBanned.length;
            renderBannedList(allBanned);
        } else {
            container.innerHTML = '<div class="empty-state"><i class="ri-forbid-2-line"></i><p>Tidak ada user banned</p></div>';
        }
    } catch(e) {
        hideLoading();
        container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal koneksi</p></div>';
    }
}

function renderBannedList(users) {
    var container = document.getElementById('bannedListContainer');
    if (!container) return;

    if (users.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="ri-forbid-2-line"></i><p>Tidak ada user banned</p><span>Semua user bersih</span></div>';
        return;
    }

    container.innerHTML = users.map(function(u) {
        var username = u.username || u.phone || 'Anonymous';
        var banDate = u.banned_at ? new Date(u.banned_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-';

        return '<div class="banned-item">' +
            '<div class="banned-item-header">' +
                '<div class="banned-icon"><i class="ri-forbid-2-line"></i></div>' +
                '<div class="banned-info">' +
                    '<div class="banned-name">' + username + '</div>' +
                    '<div class="banned-reason">' + (u.ban_reason || 'Tidak ada alasan') + '</div>' +
                    '<div class="banned-date">Di-ban: ' + banDate + '</div>' +
                '</div>' +
            '</div>' +
            '<button class="banned-unban-btn" onclick="unbanUser(\'' + username + '\')">' +
                '<i class="ri-check-line"></i> Unban' +
            '</button>' +
        '</div>';
    }).join('');
}






function gateFormatMenit(m) {
    var d = Math.floor(m / 1440);
    var h = Math.floor((m % 1440) / 60);
    var mm = m % 60;
    var parts = [];
    if (d) parts.push(d + ' hari');
    if (h) parts.push(h + ' jam');
    if (mm) parts.push(mm + ' menit');
    return parts.join(' ');
}

function gateFormatSisa(expiresAt) {
    if (!expiresAt) return 'Permanen';
    var ms = new Date(expiresAt).getTime() - Date.now();
    if (ms <= 0) return 'Berakhir';
    return gateFormatMenit(Math.ceil(ms / 60000)) + ' lagi';
}

function gateDurasiMenit() {
    var unit = document.getElementById('gateUnit').value;
    if (unit === 'perm') return null;
    var val = parseInt(document.getElementById('gateValue').value, 10);
    if (!val || val < 1) return NaN;
    var mult = unit === 'min' ? 1 : (unit === 'hour' ? 60 : 1440);
    return val * mult;
}

function gateUpdateType() {
    var isIp = document.getElementById('gateType').value === 'ip';
    document.getElementById('gateTargetLabel').textContent = isIp ? 'Alamat IP' : 'Username';
    document.getElementById('gateTarget').placeholder = isIp ? 'Contoh: 114.122.10.5' : 'Contoh: xyura3';
    var grp = document.getElementById('gateIpBanGroup');
    if (grp) grp.style.display = isIp ? 'none' : 'block';
}

function gateUpdateUnit() {
    var perm = document.getElementById('gateUnit').value === 'perm';
    document.getElementById('gateValueGroup').style.display = perm ? 'none' : 'block';
}




function renderGateList(rows) {
    var container = document.getElementById('gateListContainer');
    document.getElementById('gateActiveCount').textContent = rows.length;

    if (rows.length === 0) {
        container.innerHTML = '<div class="empty-state"><i class="ri-shield-check-line"></i><p>Tidak ada ban aktif</p></div>';
        return;
    }

    container.innerHTML = rows.map(function(r) {
        var isIp = r.target_type === 'ip';
        return '<div class="banned-item">' +
            '<div class="banned-item-header">' +
                '<div class="banned-icon"><i class="' + (isIp ? 'ri-global-line' : 'ri-user-forbid-line') + '"></i></div>' +
                '<div class="banned-info">' +
                    '<div class="banned-name">' + escapeHtml(r.target) + '</div>' +
                   '<div class="banned-reason">' + escapeHtml((isIp ? (r.source_id ? 'IP turunan' : 'IP') : (r.ip_ban ? 'Username + IP' : 'Username')) + ' • ' + gateFormatSisa(r.expires_at)) + '</div>' +
                    '<div class="banned-date">' + escapeHtml(r.reason || 'Tidak ada alasan') + '</div>' +
                '</div>' +
            '</div>' +
            '<button class="banned-unban-btn" data-id="' + Number(r.id) + '">Cabut</button>' +
        '</div>';
    }).join('');
}






function renderGateLookup(rows) {
    var out = document.getElementById('gateLookupResult');

    if (rows.length === 0) {
        out.innerHTML = '<div class="empty-state"><i class="ri-search-line"></i><p>Data IP tidak ditemukan</p></div>';
        return;
    }

    out.innerHTML = rows.map(function(r) {
        return '<div class="banned-item">' +
            '<div class="banned-item-header">' +
                '<div class="banned-icon"><i class="ri-global-line"></i></div>' +
                '<div class="banned-info">' +
                    '<div class="banned-name">' + escapeHtml(r.username) + '</div>' +
                    '<div class="banned-reason">' + escapeHtml(r.ip) + '</div>' +
                    '<div class="banned-date">' + escapeHtml('Terakhir ' + new Date(r.last_seen).toLocaleString('id-ID') + ' • ' + r.hits + 'x') + '</div>' +
                '</div>' +
            '</div>' +
            '<button class="banned-unban-btn gate-pick-btn" data-ip="' + escapeHtml(r.ip) + '">Pilih IP</button>' +
        '</div>';
    }).join('');
}

function setupGateBan() {
    var typeEl = document.getElementById('gateType');
    var unitEl = document.getElementById('gateUnit');
    if (typeEl) typeEl.addEventListener('change', gateUpdateType);
    if (unitEl) unitEl.addEventListener('change', gateUpdateUnit);

    var submit = document.getElementById('gateSubmitBtn');
    if (submit) submit.addEventListener('click', submitGateBan);

    var refresh = document.getElementById('gateRefreshBtn');
    if (refresh) refresh.addEventListener('click', loadGateList);

    var lookupBtn = document.getElementById('gateLookupBtn');
    if (lookupBtn) lookupBtn.addEventListener('click', gateLookup);

    var lookupInput = document.getElementById('gateLookupInput');
    if (lookupInput) {
        lookupInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') gateLookup();
        });
    }

    var list = document.getElementById('gateListContainer');
    if (list) {
        list.addEventListener('click', function(e) {
            var btn = e.target.closest('.banned-unban-btn');
            if (btn) cabutGateBan(Number(btn.dataset.id));
        });
    }

    var result = document.getElementById('gateLookupResult');
    if (result) {
        result.addEventListener('click', function(e) {
            var btn = e.target.closest('.gate-pick-btn');
            if (!btn) return;
            typeEl.value = 'ip';
            gateUpdateType();
            document.getElementById('gateTarget').value = btn.dataset.ip;
            document.getElementById('gateTarget').scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
}



function gateAdminKey() {
    return 'tanpa-kunci';
}

async function gateCall(action, extra) {
    var key = gateAdminKey();
    if (!key) throw new Error('Kunci admin kosong');
    var payload = Object.assign({ action: action, admin_key: key }, extra || {});
    var res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
        body: JSON.stringify(payload)
    });
    var data = await res.json();
    if (res.status === 401) localStorage.removeItem('admin_access_key');
    return data;
}

function gateMsg(d) {
    return (d && d.message) ? d.message : 'Gagal memproses';
}

function submitGateBan() {
    var type = document.getElementById('gateType').value;
    var target = document.getElementById('gateTarget').value.trim();
    var reason = document.getElementById('gateReason').value.trim();
    var ipBanEl = document.getElementById('gateIpBan');
    var ipBan = type === 'username' && !!(ipBanEl && ipBanEl.checked);
    var minutes = gateDurasiMenit();

    if (!target) {
        showToast('Isi target ban', true);
        return;
    }
    if (type === 'ip' && !/^[0-9a-fA-F:.]{3,45}$/.test(target)) {
        showToast('Format IP tidak valid', true);
        return;
    }
    if (Number.isNaN(minutes)) {
        showToast('Isi lama ban', true);
        return;
    }
    if (minutes !== null && minutes > 43200) {
        showToast('Maksimal 30 hari', true);
        return;
    }

    var rows = [
        { label: 'Jenis', value: type === 'ip' ? 'IP' : 'Username' },
        { label: 'Target', value: escapeHtml(target) },
        { label: 'Durasi', value: minutes === null ? 'Permanen' : gateFormatMenit(minutes), danger: true }
    ];
    if (type === 'username') rows.push({ label: 'Ban IP juga', value: ipBan ? 'Ya' : 'Tidak', danger: ipBan });

    showConfirmModal('Konfirmasi Ban', rows, function() {
        showLoading('Menerapkan ban...');
        gateCall('access_admin_ban', {
            type: type,
            target: target,
            minutes: minutes,
            reason: reason || null,
            ip_ban: ipBan
        }).then(function(d) {
            hideLoading();
            if (d && d.success) {
                showToast(ipBan ? 'Ban diterapkan, ' + (d.ips_saved || 0) + ' IP ikut diblokir' : 'Ban diterapkan');
                closeConfirmModal();
                document.getElementById('gateTarget').value = '';
                document.getElementById('gateReason').value = '';
                if (ipBanEl) ipBanEl.checked = false;
                loadGateList();
            } else {
                showToast(gateMsg(d), true);
            }
        }).catch(function() {
            hideLoading();
            showToast('Gagal koneksi', true);
        });
    });
}

async function loadGateList() {
    var container = document.getElementById('gateListContainer');
    if (!container) return;
    container.innerHTML = '<div class="empty-state"><i class="ri-loader-4-line spin"></i><p>Memuat...</p></div>';

    try {
        var d = await gateCall('access_admin_list');
        if (!d || !d.success) {
            container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>' + escapeHtml(gateMsg(d)) + '</p></div>';
            return;
        }
        renderGateList(d.data || []);
    } catch (e) {
        container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal koneksi</p></div>';
    }
}

function cabutGateBan(id) {
    showConfirmModal('Cabut Ban', [
        { label: 'Aksi', value: 'Buka blokir ini beserta IP turunannya' }
    ], function() {
        showLoading('Mencabut ban...');
        gateCall('access_admin_unban', { id: id }).then(function(d) {
            hideLoading();
            if (d && d.success) {
                showToast('Ban dicabut');
                closeConfirmModal();
                loadGateList();
            } else {
                showToast(gateMsg(d), true);
            }
        }).catch(function() {
            hideLoading();
            showToast('Gagal koneksi', true);
        });
    });
}

async function gateLookup() {
    var q = document.getElementById('gateLookupInput').value.trim();
    var out = document.getElementById('gateLookupResult');
    if (!q) {
        showToast('Isi username atau IP', true);
        return;
    }

    out.innerHTML = '<div class="empty-state"><i class="ri-loader-4-line spin"></i><p>Mencari...</p></div>';

    try {
        var d = await gateCall('access_admin_ips', { target: q });
        if (!d || !d.success) {
            out.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>' + escapeHtml(gateMsg(d)) + '</p></div>';
            return;
        }
        renderGateLookup(d.data || []);
    } catch (e) {
        out.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal koneksi</p></div>';
    }
}

function unbanUser(username) {
    showConfirmModal('Unban User', [
        { label: 'User', value: username },
        { label: 'Aksi', value: 'Buka blokir user' }
    ], function() {
        showLoading('Unban...');
        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'unban',
                identifier: username,
                type: 'username'
            })
        })
        .then(function(r) { return r.json(); })
        .then(function(d) {
            hideLoading();
            if (d.success) {
                showToast('User di-unban');
                closeConfirmModal();
                loadBannedUsers();
            } else {
                showToast(d.message || 'Gagal unban', true);
            }
        })
        .catch(function() { hideLoading(); showToast('Gagal koneksi', true); });
    });
}

/* ============================================
   FORM SALDO
   ============================================ */
function setupSaldoForm() {
    document.querySelectorAll('.type-btn[data-action]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.type-btn[data-action]').forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
            saldoAction = this.dataset.action;
        });
    });

    document.querySelectorAll('.quick-amt-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.getElementById('saldoAmount').value = this.dataset.amount;
            document.querySelectorAll('.quick-amt-btn').forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    document.getElementById('saldoSubmitBtn').addEventListener('click', submitSaldo);
}

async function submitSaldo() {
    var username = document.getElementById('saldoUsername').value.trim();
    var amount = parseInt(document.getElementById('saldoAmount').value) || 0;
    var note = document.getElementById('saldoNote').value.trim() || '-';

    if (!username) {
        showToast('Masukkan username', true);
        return;
    }
    if (amount < 0 || (saldoAction !== 'set' && amount < 1)) {
        showToast('Masukkan jumlah yang valid', true);
        return;
    }
    if (saldoAction === 'set' && amount < 0) {
        showToast('Jumlah tidak boleh negatif', true);
        return;
    }

    showLoading('Mencari user...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'search_user',
                query: username
            })
        });
        var data = await res.json();
        hideLoading();

        if (!data.success || !data.data) {
            showToast('User tidak ditemukan', true);
            return;
        }

        var user = data.data;
        var oldBalance = user.balance || 0;
        var newBalance = oldBalance;

        if (saldoAction === 'add') newBalance = oldBalance + amount;
        else if (saldoAction === 'sub') newBalance = Math.max(0, oldBalance - amount);
        else if (saldoAction === 'set') newBalance = amount;

        var actionLabel = saldoAction === 'add' ? 'Tambah Saldo' :
                          saldoAction === 'sub' ? 'Kurangi Saldo' : 'Set Saldo';

        showConfirmModal(actionLabel, [
            { label: 'User', value: user.username },
            { label: 'Saldo Lama', value: 'Rp ' + oldBalance.toLocaleString('id-ID') },
            { label: saldoAction === 'sub' ? 'Dikurangi' : (saldoAction === 'set' ? 'Set Ke' : 'Ditambah'), value: 'Rp ' + amount.toLocaleString('id-ID'), amount: true },
            { label: 'Saldo Akhir', value: 'Rp ' + newBalance.toLocaleString('id-ID'), amount: true },
            { label: 'Catatan', value: note }
        ], function() {
            executeSaldo(user, oldBalance, newBalance, amount, note, saldoAction);
        });

    } catch(e) {
        hideLoading();
        showToast('Gagal koneksi', true);
    }
}

async function executeSaldo(user, oldBalance, newBalance, amount, note, action) {
    closeConfirmModal();
    showLoading('Memproses...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: action,
                username: user.username,
                amount: amount
            })
        });

        var data = await res.json();

        if (!data.success) {
            hideLoading();
            showToast(data.message || 'Gagal proses saldo', true);
            return;
        }

        var trxId = 'ADM' + Date.now().toString().slice(-10);
        var createdAt = new Date().toISOString();

        var historyRecord = {
            id: trxId,
            username: user.username,
            amount: amount,
            note: note,
            action: action,
            old_balance: oldBalance,
            new_balance: newBalance,
            created_at: createdAt
        };

        try { await dbPut(STORE_TOPUP, historyRecord); } catch(e) {}

        if (action === 'add') {
            var profitRecord = {
                id: 'PRF' + Date.now().toString().slice(-10),
                type: 'pemasukan',
                kategori: 'Top Up ' + user.username,
                amount: amount,
                note: note,
                created_at: createdAt
            };
            try { await dbPut(STORE_PROFIT, profitRecord); } catch(e) {}
        }

        fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({
                action: 'add_transaction',
                username: user.username,
                trx_id: {
                    id: trxId,
                    product_name: action === 'add' ? 'Top Up Saldo' : (action === 'sub' ? 'Kurangi Saldo' : 'Set Saldo'),
                    type: 'deposit',
                    amount: amount,
                    method: 'admin_manual',
                    admin_action: action,
                    note: note,
                    status: 'success',
                    created_at: createdAt
                }
            })
        }).catch(function() {});

        hideLoading();

        var actionText = action === 'add' ? 'ditambahkan' : (action === 'sub' ? 'dikurangi' : 'diset');

        document.getElementById('successDetail').innerHTML =
            '<div class="success-row"><span class="label">User</span><span class="value">' + user.username + '</span></div>' +
            '<div class="success-row"><span class="label">Aksi</span><span class="value">' + actionLabelFull(action) + '</span></div>' +
            '<div class="success-row"><span class="label">Saldo Akhir</span><span class="value">Rp ' + newBalance.toLocaleString('id-ID') + '</span></div>' +
            '<div class="success-row"><span class="label">TRX ID</span><span class="value">' + trxId + '</span></div>';

        lastReceiptData = {
            username: user.username,
            amount: amount,
            oldBalance: oldBalance,
            newBalance: newBalance,
            note: note,
            action: action,
            trxId: trxId
        };
        lastTopupPhone = user.phone || '';

        document.getElementById('receiptText').textContent = generateReceipt(lastReceiptData);
        document.getElementById('receiptBox').style.display = action === 'add' ? 'block' : 'none';
        document.getElementById('receiptActions').style.display = action === 'add' ? 'grid' : 'none';

        document.getElementById('successModal').classList.add('active');
        if (action === 'add' && window.kirimNotifSaldo) window.kirimNotifSaldo(user, amount, newBalance, createdAt);

        document.getElementById('saldoUsername').value = '';
        document.getElementById('saldoAmount').value = '';
        document.getElementById('saldoNote').value = '';
        document.querySelectorAll('.quick-amt-btn').forEach(function(b) { b.classList.remove('active'); });

        loadDashboard();
        loadRecentActivity();
        loadProfitSummary();
        loadProfitList();

    } catch(e) {
        hideLoading();
        showToast('Gagal koneksi', true);
    }
}

function actionLabelFull(action) {
    if (action === 'add') return 'Tambah Saldo';
    if (action === 'sub') return 'Kurangi Saldo';
    if (action === 'set') return 'Set Saldo';
    return 'Proses';
}

function generateReceipt(data) {
    var now = new Date();
    var tgl = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    var jam = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    var msg = 'Halo Kak 👋\n\n';
    msg += 'Saldo YussXy Store kamu sudah masuk ✅\n\n';
    msg += '📋 DETAIL TOP UP\n';
    msg += '━━━━━━━━━━━━━━━━━━\n';
    msg += 'Username   : ' + data.username + '\n';
    msg += 'Ditambah   : Rp ' + data.amount.toLocaleString('id-ID') + '\n';
    msg += 'Saldo Awal : Rp ' + data.oldBalance.toLocaleString('id-ID') + '\n';
    msg += 'Saldo Akhir: Rp ' + data.newBalance.toLocaleString('id-ID') + '\n';
    if (data.note && data.note !== '-') {
        msg += 'Catatan    : ' + data.note + '\n';
    }
    msg += '━━━━━━━━━━━━━━━━━━\n';
    msg += 'TRX ID     : ' + data.trxId + '\n';
    msg += 'Tanggal    : ' + tgl + '\n';
    msg += 'Jam        : ' + jam + '\n';
    msg += '━━━━━━━━━━━━━━━━━━\n\n';
    msg += 'Terima kasih sudah top up di YussXy Store 🙏\n';
    msg += 'Saldo bisa langsung dipakai untuk pembelian.';

    return msg;
}

function copyReceipt() {
    var text = document.getElementById('receiptText').textContent;
    if (!text) return;

    navigator.clipboard.writeText(text).then(function() {
        showToast('Struk disalin');
    }).catch(function() {
        var ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast('Struk disalin');
        } catch(e) {
            showToast('Gagal menyalin', true);
        }
        document.body.removeChild(ta);
    });
}

function sendReceiptToWA() {
    var text = document.getElementById('receiptText').textContent;
    if (!text) return;

    var phone = lastTopupPhone || '';
    phone = phone.replace(/\D/g, '');

    if (phone && !phone.startsWith('62') && phone.startsWith('0')) {
        phone = '62' + phone.substring(1);
    }

    var waUrl = phone
        ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text)
        : 'https://wa.me/?text=' + encodeURIComponent(text);

    window.open(waUrl, '_blank');
}

/* ============================================
   PROFIT
   ============================================ */
function setupProfitForm() {
    document.querySelectorAll('.type-selector .type-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.type-selector .type-btn').forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
            profitType = this.dataset.type;
        });
    });

    document.querySelectorAll('.quick-profit-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.getElementById('profitAmount').value = this.dataset.amount;
            document.querySelectorAll('.quick-profit-btn').forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    document.getElementById('submitProfitBtn').addEventListener('click', saveProfit);
    document.getElementById('clearProfit').addEventListener('click', clearProfitHistory);
    document.getElementById('filterProfitType').addEventListener('change', filterProfit);
}

async function saveProfit() {
    var kategori = document.getElementById('profitKategori').value.trim();
    var amount = parseInt(document.getElementById('profitAmount').value) || 0;
    var note = document.getElementById('profitNote').value.trim() || '-';

    if (!kategori) {
        showToast('Masukkan kategori', true);
        return;
    }
    if (amount < 1) {
        showToast('Masukkan jumlah', true);
        return;
    }

    var record = {
        id: 'PRF' + Date.now().toString().slice(-10),
        type: profitType,
        kategori: kategori,
        amount: amount,
        note: note,
        created_at: new Date().toISOString()
    };

    try {
        await dbPut(STORE_PROFIT, record);
        showToast('Catatan disimpan');
        document.getElementById('profitKategori').value = '';
        document.getElementById('profitAmount').value = '';
        document.getElementById('profitNote').value = '';
        document.querySelectorAll('.quick-profit-btn').forEach(function(b) { b.classList.remove('active'); });
        loadProfitList();
        loadProfitSummary();
    } catch(e) {
        showToast('Gagal menyimpan', true);
    }
}

async function loadProfitList() {
    var records = [];
    try { records = await dbGetAll(STORE_PROFIT); } catch(e) {}
    records.sort(function(a, b) { return new Date(b.created_at) - new Date(a.created_at); });

    var list = document.getElementById('profitList');
    var count = document.getElementById('profitCount');
    if (!list) return;

    if (count) count.textContent = records.length;

    if (records.length === 0) {
        list.innerHTML = '<div class="riwayat-empty"><i class="ri-inbox-line"></i><p>Belum ada catatan</p></div>';
        return;
    }

    list.innerHTML = records.map(function(t) {
        var date = new Date(t.created_at);
        var tgl = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        var jam = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        var isIn = t.type === 'pemasukan';
        var sign = isIn ? '+' : '-';
        var color = isIn ? 'var(--success)' : 'var(--danger)';
        var icon = isIn ? 'ri-arrow-down-line' : 'ri-arrow-up-line';

        return '<div class="riwayat-item">' +
            '<div class="riwayat-icon" style="background:' + color + ';"><i class="' + icon + '"></i></div>' +
            '<div class="riwayat-info">' +
                '<div class="riwayat-user">' + t.kategori + '</div>' +
                '<div class="riwayat-nominal" style="color:' + color + ';">' + sign + ' Rp ' + (t.amount || 0).toLocaleString('id-ID') + '</div>' +
                '<div class="riwayat-date">' + tgl + ' - ' + jam + (t.note !== '-' ? ' - ' + t.note : '') + '</div>' +
            '</div>' +
        '</div>';
    }).join('');
}

function filterProfit() {
    var type = document.getElementById('filterProfitType').value;
    dbGetAll(STORE_PROFIT).then(function(records) {
        var filtered = type === 'all' ? records : records.filter(function(r) { return r.type === type; });
        filtered.sort(function(a, b) { return new Date(b.created_at) - new Date(a.created_at); });

        var list = document.getElementById('profitList');
        var count = document.getElementById('profitCount');
        if (count) count.textContent = filtered.length;

        if (filtered.length === 0) {
            list.innerHTML = '<div class="riwayat-empty"><i class="ri-inbox-line"></i><p>Tidak ada data</p></div>';
            return;
        }

        list.innerHTML = filtered.map(function(t) {
            var date = new Date(t.created_at);
            var tgl = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
            var isIn = t.type === 'pemasukan';
            var color = isIn ? 'var(--success)' : 'var(--danger)';

            return '<div class="riwayat-item">' +
                '<div class="riwayat-icon" style="background:' + color + ';"><i class="ri-arrow-up-line"></i></div>' +
                '<div class="riwayat-info">' +
                    '<div class="riwayat-user">' + t.kategori + '</div>' +
                    '<div class="riwayat-nominal" style="color:' + color + ';">' + (isIn ? '+' : '-') + ' Rp ' + (t.amount || 0).toLocaleString('id-ID') + '</div>' +
                    '<div class="riwayat-date">' + tgl + '</div>' +
                '</div>' +
            '</div>';
        }).join('');
    });
}

async function clearProfitHistory() {
    if (!confirm('Hapus semua catatan profit?')) return;
    try {
        await dbClear(STORE_PROFIT);
        showToast('Catatan dihapus');
        loadProfitList();
        loadProfitSummary();
    } catch(e) {
        showToast('Gagal menghapus', true);
    }
}

async function loadProfitSummary() {
    var records = [];
    try { records = await dbGetAll(STORE_PROFIT); } catch(e) {}

    var masuk = 0;
    var keluar = 0;
    records.forEach(function(t) {
        if (t.type === 'pemasukan') masuk += t.amount || 0;
        else keluar += t.amount || 0;
    });

    var bersih = masuk - keluar;

    var el1 = document.getElementById('profitPemasukan');
    var el2 = document.getElementById('profitPengeluaran');
    var el3 = document.getElementById('profitBersih');
    if (el1) el1.textContent = 'Rp ' + masuk.toLocaleString('id-ID');
    if (el2) el2.textContent = 'Rp ' + keluar.toLocaleString('id-ID');
    if (el3) el3.textContent = 'Rp ' + bersih.toLocaleString('id-ID');
}

/* ============================================
   DASHBOARD & RECENT
   ============================================ */
async function loadDashboard() {
    var records = [];
    try { records = await dbGetAll(STORE_TOPUP); } catch(e) {}

    var now = new Date();
    var todayStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');

    var totalSaldo = 0;
    var todayCount = 0;
    var lastRecord = null;

    records.forEach(function(t) {
        totalSaldo += t.amount || 0;
        if (t.created_at) {
            var d = new Date(t.created_at);
            var dStr = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            if (dStr === todayStr) todayCount++;
        }
        if (!lastRecord || new Date(t.created_at) > new Date(lastRecord.created_at)) {
            lastRecord = t;
        }
    });

    var el1 = document.getElementById('dashTotalMasuk');
    var el2 = document.getElementById('dashTotalAdd');
    var el3 = document.getElementById('dashHariIni');
    var el4 = document.getElementById('dashTerakhir');

    if (el1) el1.textContent = 'Rp ' + totalSaldo.toLocaleString('id-ID');
    if (el2) el2.textContent = records.length + 'x';
    if (el3) el3.textContent = todayCount + 'x';
    if (el4) {
        if (lastRecord) {
            var d2 = new Date(lastRecord.created_at);
            el4.textContent = d2.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        } else {
            el4.textContent = '-';
        }
    }
}

async function loadRecentActivity() {
    var list = document.getElementById('recentList');
    if (!list) return;

    var records = [];
    try { records = await dbGetAll(STORE_TOPUP); } catch(e) {}

    records.sort(function(a, b) { return new Date(b.created_at) - new Date(a.created_at); });
    var recent = records.slice(0, 5);

    if (recent.length === 0) {
        list.innerHTML = '<div class="recent-empty"><i class="ri-inbox-line"></i><p>Belum ada aktivitas</p></div>';
        return;
    }

    list.innerHTML = recent.map(function(t) {
        var initial = (t.username || 'U').charAt(0).toUpperCase();
        var d = new Date(t.created_at);
        var tgl = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
        var jam = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        var action = t.action || 'add';
        var color = action === 'add' ? 'var(--success)' : (action === 'sub' ? 'var(--danger)' : 'var(--blue)');
        var sign = action === 'add' ? '+' : (action === 'sub' ? '-' : '=');

        return '<div class="recent-item">' +
            '<div class="recent-avatar">' + initial + '</div>' +
            '<div class="recent-info">' +
                '<div class="recent-username">@' + t.username + '</div>' +
                '<div class="recent-time">' + tgl + ' - ' + jam + '</div>' +
            '</div>' +
            '<div class="recent-amount" style="color:' + color + ';">' + sign + ' Rp ' + (t.amount || 0).toLocaleString('id-ID') + '</div>' +
        '</div>';
    }).join('');
}

/* ============================================
   TRANSAKSI
   ============================================ */
function setupTransaksi() {
    var filter = document.getElementById('filterTrxInput');
    var refresh = document.getElementById('refreshTrxBtn');

    if (filter) filter.addEventListener('input', filterTransaksi);
    if (refresh) refresh.addEventListener('click', loadAllTransaksi);
}

async function loadAllTransaksi() {
    var list = document.getElementById('transaksiList');
    if (!list) return;

    showLoading('Memuat transaksi...');

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_recent_activity' })
        });
        var data = await res.json();
        hideLoading();

        if (data.success && data.data) {
            allTransaksi = data.data;
            document.getElementById('totalTransaksiAll').textContent = allTransaksi.length;
            document.getElementById('transaksiCount').textContent = allTransaksi.length;
            renderTransaksi(allTransaksi);
        } else {
            list.innerHTML = '<div class="riwayat-empty"><i class="ri-inbox-line"></i><p>Belum ada transaksi</p></div>';
        }
    } catch(e) {
        hideLoading();
        list.innerHTML = '<div class="riwayat-empty"><i class="ri-error-warning-line"></i><p>Gagal koneksi</p></div>';
    }
}

function renderTransaksi(data) {
    var list = document.getElementById('transaksiList');
    if (!list) return;

    if (data.length === 0) {
        list.innerHTML = '<div class="riwayat-empty"><i class="ri-inbox-line"></i><p>Tidak ada transaksi</p></div>';
        return;
    }

    list.innerHTML = data.slice(0, 100).map(function(t) {
        var date = new Date(t.created_at);
        var tgl = date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        var jam = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
        var isIn = t.type === 'deposit' || t.type === 'transfer_in';
        var color = isIn ? 'var(--success)' : 'var(--danger)';
        var sign = isIn ? '+' : '-';

        return '<div class="riwayat-item">' +
            '<div class="riwayat-icon" style="background:' + color + ';"><i class="ri-exchange-line"></i></div>' +
            '<div class="riwayat-info">' +
                '<div class="riwayat-user">@' + (t.username || '-') + '</div>' +
                '<div class="riwayat-nominal" style="color:' + color + ';">' + sign + ' Rp ' + (t.amount || 0).toLocaleString('id-ID') + '</div>' +
                '<div class="riwayat-date">' + (t.product_name || t.type || 'Trx') + ' - ' + tgl + ' ' + jam + '</div>' +
            '</div>' +
        '</div>';
    }).join('');
}

function filterTransaksi() {
    var q = document.getElementById('filterTrxInput').value.trim().toLowerCase();
    if (!q) {
        renderTransaksi(allTransaksi);
        document.getElementById('transaksiCount').textContent = allTransaksi.length;
        return;
    }

    var filtered = allTransaksi.filter(function(t) {
        return (t.username || '').toLowerCase().includes(q) ||
               (t.id || '').toLowerCase().includes(q) ||
               (t.product_name || '').toLowerCase().includes(q);
    });

    renderTransaksi(filtered);
    document.getElementById('transaksiCount').textContent = filtered.length;
}

/* ============================================
   STATISTIK
   ============================================ */
async function loadStats() {
    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_total_users' })
        });
        var data = await res.json();

        if (data.success) {
            document.getElementById('statsTotalUser').textContent = data.total_users || 0;
        }
    } catch(e) {}

    try {
        var res2 = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_all_users' })
        });
        var d2 = await res2.json();

        if (d2.success && d2.users) {
            var totalSaldo = 0;
            var totalTrx = 0;
            var banned = 0;

            d2.users.forEach(function(u) {
                totalSaldo += u.balance || 0;
                if (Array.isArray(u.trx_id)) totalTrx += u.trx_id.length;
                if (u.is_banned) banned++;
            });

            document.getElementById('statsTotalSaldo').textContent = 'Rp ' + totalSaldo.toLocaleString('id-ID');
            document.getElementById('statsTotalTrx').textContent = totalTrx;
            document.getElementById('statsTotalBanned').textContent = banned;
        }
    } catch(e) {}
}

async function loadTopSpenders() {
    var container = document.getElementById('topSpendersList');
    if (!container) return;

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_top_spenders', limit: 10 })
        });
        var data = await res.json();

        if (data.success && data.data) {
            renderRankList(container, data.data, 'spent');
        } else {
            container.innerHTML = '<div class="empty-state"><i class="ri-trophy-line"></i><p>Belum ada data</p></div>';
        }
    } catch(e) {
        container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal memuat</p></div>';
    }
}

async function loadTopUsers() {
    var container = document.getElementById('topUsersList');
    if (!container) return;

    try {
        var res = await fetch(URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
            body: JSON.stringify({ action: 'get_top_users_by_transaction' })
        });
        var data = await res.json();

        if (data.success && data.data) {
            renderRankList(container, data.data, 'trx');
        } else {
            container.innerHTML = '<div class="empty-state"><i class="ri-fire-line"></i><p>Belum ada data</p></div>';
        }
    } catch(e) {
        container.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>Gagal memuat</p></div>';
    }
}

function renderRankList(container, users, mode) {
    container.innerHTML = users.map(function(u, i) {
        var rankClass = i === 0 ? 'gold' : (i === 1 ? 'silver' : (i === 2 ? 'bronze' : 'normal'));
        var name = u.username || 'Anonymous';
        var sub, value;

        if (mode === 'spent') {
            sub = (u.total_transactions || 0) + 'x pembelian';
            value = 'Rp ' + (u.total_spent || 0).toLocaleString('id-ID');
        } else {
            sub = (u.phone || '-');
            value = (u.total_transactions || 0) + 'x';
        }

        return '<div class="rank-item">' +
            '<div class="rank-number ' + rankClass + '">' + (i + 1) + '</div>' +
            '<div class="rank-info">' +
                '<div class="rank-name">' + name + '</div>' +
                '<div class="rank-sub">' + sub + '</div>' +
            '</div>' +
            '<div class="rank-value">' + value + '</div>' +
        '</div>';
    }).join('');
}

/* ============================================
   PENGATURAN
   ============================================ */
function setupSettings() {
    setupThemeButtons();

    var infoBackend = document.getElementById('infoBackend');
    if (infoBackend) infoBackend.textContent = 'Vercel + Supabase';

    var uptime = document.getElementById('infoUptime');
    if (uptime) {
        var start = Date.now();
        setInterval(function() {
            var diff = Math.floor((Date.now() - start) / 1000);
            var h = Math.floor(diff / 3600);
            var m = Math.floor((diff % 3600) / 60);
            var s = diff % 60;
            uptime.textContent = h + 'j ' + m + 'm ' + s + 's';
        }, 1000);
    }

    var resetBtn = document.getElementById('resetPanelBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            showConfirmModal('Reset Panel', [
                { label: 'Peringatan', value: 'Semua data lokal akan dihapus', danger: true },
                { label: 'Data yang dihapus', value: 'Riwayat top up + Profit', danger: true }
            ], async function() {
                try {
                    await dbClear(STORE_TOPUP);
                    await dbClear(STORE_PROFIT);
                    closeConfirmModal();
                    showToast('Semua data lokal dihapus');
                    loadDashboard();
                    loadRecentActivity();
                    loadProfitList();
                    loadProfitSummary();
                } catch(e) {
                    showToast('Gagal reset', true);
                }
            });
        });
    }
}

/* ============================================
   MODAL HELPER
   ============================================ */
function setupModals() {
    document.getElementById('cancelConfirm').addEventListener('click', closeConfirmModal);
    document.getElementById('okConfirm').addEventListener('click', function() {
        if (confirmCallback) confirmCallback();
    });

    var cm = document.getElementById('confirmModal');
    if (cm) {
        cm.addEventListener('click', function(e) {
            if (e.target === cm) closeConfirmModal();
        });
    }

    document.getElementById('cancelFormBtn').addEventListener('click', closeFormModal);
    document.getElementById('saveFormBtn').addEventListener('click', function() {
        if (formCallback) {
            var values = {};
            document.querySelectorAll('#formModalBody input').forEach(function(inp) {
                values[inp.id] = inp.value;
            });
            formCallback(values);
        }
    });

    var fm = document.getElementById('formModal');
    if (fm) {
        fm.addEventListener('click', function(e) {
            if (e.target === fm) closeFormModal();
        });
    }

    document.getElementById('closeSuccess').addEventListener('click', function() {
        document.getElementById('successModal').classList.remove('active');
    });

    document.getElementById('copyReceiptBtn').addEventListener('click', copyReceipt);
    document.getElementById('sendWaBtn').addEventListener('click', sendReceiptToWA);
}

function showConfirmModal(title, rows, callback) {
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmDetail').innerHTML = rows.map(function(r) {
        var cls = r.danger ? 'value danger' : (r.amount ? 'value amount' : 'value');
        return '<div class="confirm-row">' +
            '<span class="label">' + r.label + '</span>' +
            '<span class="' + cls + '">' + r.value + '</span>' +
        '</div>';
    }).join('');

    confirmCallback = callback;
    document.getElementById('confirmModal').classList.add('active');
}

function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('active');
    confirmCallback = null;
}

function showFormModal(title, fields, callback) {
    document.getElementById('formModalTitle').textContent = title;

    document.getElementById('formModalBody').innerHTML = fields.map(function(f) {
        return '<div class="input-group">' +
            '<label><i class="' + (f.icon || 'ri-edit-line') + '"></i> ' + f.label + '</label>' +
            '<div class="input-wrapper">' +
                '<input type="' + (f.type || 'text') + '" id="' + f.id + '" value="' + (f.value || '') + '" placeholder="' + (f.placeholder || '') + '">' +
            '</div>' +
        '</div>';
    }).join('');

    formCallback = callback;
    document.getElementById('formModal').classList.add('active');
}

function closeFormModal() {
    document.getElementById('formModal').classList.remove('active');
    formCallback = null;
}

/* ============================================
   LOADING & TOAST
   ============================================ */
function showLoading(text) {
    var el = document.getElementById('loadingText');
    if (el) el.textContent = text || 'Memproses...';
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

function showToast(message, isError) {
    var toast = document.createElement('div');
    var bg = isError ? '#ec4899' : '#10b981';
    toast.style.cssText = 'position:fixed;bottom:120px;left:50%;transform:translateX(-50%);background:' + bg + ';color:#fff;padding:10px 18px;border:2px solid #1e1b4b;box-shadow:3px 3px 0px #1e1b4b;font-weight:900;font-size:11px;text-transform:uppercase;letter-spacing:0.5px;z-index:99999;max-width:90%;text-align:center;border-radius:10px;';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() {
        toast.style.transition = 'all 0.3s';
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(function() { toast.remove(); }, 300);
    }, 2200);
}












/* ============================================
   PWA INSTALL
   ============================================ */
let deferredPrompt = null;

function setupInstallButton() {
    var installBtn = document.getElementById('installBtn');
    var settingsInstallBtn = document.getElementById('settingsInstallBtn');

    window.addEventListener('beforeinstallprompt', function(e) {
        e.preventDefault();
        deferredPrompt = e;
        showInstallBtn();
    });

    if (installBtn) {
        installBtn.addEventListener('click', doInstall);
    }

    if (settingsInstallBtn) {
        settingsInstallBtn.addEventListener('click', doInstall);
    }

    window.addEventListener('appinstalled', function() {
        hideInstallBtn();
        deferredPrompt = null;
        showToast('Aplikasi berhasil di-install');
    });

    setTimeout(function() {
        if (deferredPrompt && !isStandalone()) showInstallBtn();
    }, 2000);
}

async function doInstall() {
    if (!deferredPrompt) {
        showToast('Buka menu browser, pilih "Install App" atau "Tambahkan ke Layar Utama"', true);
        return;
    }
    deferredPrompt.prompt();
    var choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
        showToast('Aplikasi sedang di-install');
    } else {
        showToast('Install dibatalkan', true);
    }
    deferredPrompt = null;
    hideInstallBtn();
}

function showInstallBtn() {
    var btn = document.getElementById('installBtn');
    if (!btn) return;
    if (isStandalone()) return;
    btn.style.display = 'flex';
}

function hideInstallBtn() {
    var btn = document.getElementById('installBtn');
    if (!btn) return;
    btn.style.display = 'none';
}

function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.navigator.standalone === true;
}





async function muatStatGridAdmin() {
  try {
    const res = await fetch('https://jpzeirjjuewlvbqjlkty.supabase.co/rest/v1/stats_grid?select=*', {
      headers: {
        'apikey': 'sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
        'Authorization': 'Bearer sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V'
      }
    });
    if (!res.ok) return;
    const data = await res.json();
    
    data.forEach(item => {
      if (item.id === 'total_user') {
        document.getElementById('statLabelTotalInput').value = item.label || '';
        document.getElementById('statValueTotalInput').value = item.value || '';
      } else if (item.id === 'top_user') {
        document.getElementById('statLabelTopUserInput').value = item.label || '';
        document.getElementById('statValueTopUserInput').value = item.value || '';
        document.getElementById('statSubTopUserInput').value = item.sub || '';
      } else if (item.id === 'top_pembelian') {
        document.getElementById('statLabelTopPembelianInput').value = item.label || '';
        document.getElementById('statValueTopPembelianInput').value = item.value || '';
        document.getElementById('statSubTopPembelianInput').value = item.sub || '';
      }
    });
  } catch (e) {}
}

async function simpanStatGrid(btn) {
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="ri-loader-4-line spin"></i> Menyimpan...';
  }

  const updates = [
    { id: 'total_user', label: document.getElementById('statLabelTotalInput').value, value: document.getElementById('statValueTotalInput').value, sub: '' },
    { id: 'top_user', label: document.getElementById('statLabelTopUserInput').value, value: document.getElementById('statValueTopUserInput').value, sub: document.getElementById('statSubTopUserInput').value },
    { id: 'top_pembelian', label: document.getElementById('statLabelTopPembelianInput').value, value: document.getElementById('statValueTopPembelianInput').value, sub: document.getElementById('statSubTopPembelianInput').value }
  ];

  try {
    for (const item of updates) {
      await fetch(`https://jpzeirjjuewlvbqjlkty.supabase.co/rest/v1/stats_grid?id=eq.${item.id}`, {
        method: 'PATCH',
        headers: {
          'apikey': 'sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
          'Authorization': 'Bearer sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          label: item.label,
          value: item.value,
          sub: item.sub,
          updated_at: new Date().toISOString()
        })
      });
    }
    alert('Berhasil menyimpan perubahan statistik!');
  } catch (err) {
    alert('Gagal menyimpan: ' + err.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="ri-save-line"></i> Simpan Perubahan';
    }
  }
}






document.addEventListener('DOMContentLoaded', () => {
  const statForm = document.getElementById('tab-stat-setting');
  if (statForm) {
    muatStatGridAdmin();
  }
});








async function simpanStatusProdukBaru(btn) {
  const id = document.getElementById('adminProdukId').value.trim();
  const status = document.getElementById('adminProdukStatus').value;

  if (!id) {
    alert('ID Produk wajib diisi!');
    return;
  }

  const originalHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<i class="ri-loader-4-line spin"></i> Menyimpan...';

  try {
    const res = await fetch('https://jpzeirjjuewlvbqjlkty.supabase.co/rest/v1/atur_status_produk', {
      method: 'POST',
      headers: {
        'apikey': 'sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
        'Authorization': 'Bearer sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates'
      },
      body: JSON.stringify({
        id: id,
        status: status,
        updated_at: new Date().toISOString()
      })
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(err);
    }

    alert('Status produk berhasil diperbarui!');

    document.getElementById('adminProdukId').value = '';

    await muatDaftarStatusProduk();
  } catch (e) {
    alert('Gagal menyimpan: ' + e.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = originalHtml;
  }
}



function escapeHtml(s) {
  if (s == null) return '';

  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}


async function muatDaftarStatusProduk() {
  const container = document.getElementById('daftarStatusProduk');
  if (!container) return;

  container.innerHTML = '<div class="info-loading">Memuat data status...</div>';

  const headers = {
    apikey: 'sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
    Authorization: 'Bearer sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V',
    'Cache-Control': 'no-cache'
  };

  try {
    const [statusRes, produkRes] = await Promise.all([
      fetch('https://jpzeirjjuewlvbqjlkty.supabase.co/rest/v1/atur_status_produk?select=id,status,updated_at&order=updated_at.desc', { headers, cache: 'no-store' }),
      fetch('https://jpzeirjjuewlvbqjlkty.supabase.co/rest/v1/products?select=id,nama', { headers, cache: 'no-store' })
    ]);

    if (!statusRes.ok) throw new Error('Gagal mengambil daftar status');

    const statuses = await statusRes.json();
    const products = produkRes.ok ? await produkRes.json() : [];

    const namaLokal = {
      local_nokos: 'Nokos',
      local_premium_steele: 'Aplikasi Premium',
      local_suntik: 'Suntik Sosmed Otomatis',
      '15': 'Jasa Bug WhatsApp',
      '16': 'Panel Pterodactyl'
    };

    const statusLabel = {
      ready: 'Ready / Tersedia',
      habis: 'Habis / Sold Out',
      maintenance: 'Maintenance',
      coming_soon: 'Segera Hadir'
    };

    if (!statuses.length) {
      container.innerHTML = '<div class="status-produk-empty">Belum ada produk yang diatur statusnya.</div>';
      return;
    }

    container.innerHTML = '<div class="status-produk-list">' + statuses.map(item => {
      const produk = products.find(p => String(p.id) === String(item.id));
      const nama = namaLokal[String(item.id)] || produk?.nama || 'Produk tidak ditemukan';
      const label = statusLabel[item.status] || item.status;
      const tanggal = item.updated_at
        ? new Date(item.updated_at).toLocaleString('id-ID')
        : '-';

      return `
        <div class="status-produk-item">
          <div class="status-produk-info">
            <div class="status-produk-id">${escapeHtml(nama)}</div>
            <div class="status-produk-date">ID: ${escapeHtml(item.id)}</div>
            <div class="status-produk-label">${escapeHtml(label)}</div>
            <div class="status-produk-date">Diperbarui: ${escapeHtml(tanggal)}</div>
          </div>
          <button class="status-produk-edit" type="button"
            data-edit-status="${escapeHtml(item.id)}"
            data-status="${escapeHtml(item.status)}">
            <i class="ri-edit-line"></i> Ubah
          </button>
        </div>
      `;
    }).join('') + '</div>';

  } catch (e) {
    container.innerHTML = '<div class="status-produk-empty">Gagal memuat data: ' + escapeHtml(e.message) + '</div>';
  }
}




document.addEventListener('click', function(e) {
  const btn = e.target.closest('[data-edit-status]');
  if (!btn) return;

  const id = btn.getAttribute('data-edit-status');
  const status = btn.getAttribute('data-status');

  document.getElementById('adminProdukId').value = id;
  document.getElementById('adminProdukStatus').value = status;

  document.getElementById('adminProdukId').scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
});







async function fbkFetch() {
  const res = await fetch(FBK_URL + '/rest/v1/rpc/admin_feedback_list', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: FBK_KEY },
    body: JSON.stringify({ p_key: FBK_ADMIN_KEY })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data && data.message ? data.message : 'Gagal memuat');
  if (!data || data.ok !== true) throw new Error('Kunci admin salah');
  return Array.isArray(data.data) ? data.data : [];
}



async function loadFeedbackAdmin() {
  if (fbkBusy) return;
  fbkBusy = true;
  const list = document.getElementById('fbkList');
  list.innerHTML = '<div class="empty-state"><i class="ri-loader-4-line spin"></i><p>Memuat...</p></div>';
  try {
        fbkAll = await fbkFetch();
    fbkRenderAll();
  } catch (e) {
    list.innerHTML = '<div class="empty-state"><i class="ri-error-warning-line"></i><p>' + escapeHtml(e.message || 'Gagal memuat') + '</p></div>';
  } finally {
    fbkBusy = false;
  }
}

function fbkNames() {
  return new Set(fbkAll.map(function (r) { return String(r.username || '').toLowerCase(); }).filter(Boolean));
}

function fbkCountBy(key) {
  const map = {};
  fbkAll.forEach(function (r) {
    map[r[key]] = (map[r[key]] || 0) + 1;
  });
  return map;
}

function fbkAvgOf(rows) {
  if (!rows.length) return 0;
  return rows.reduce(function (a, r) { return a + (r.rating || 0); }, 0) / rows.length;
}

function fbkPercent(n, total) {
  return total ? Math.round((n / total) * 100) : 0;
}

function fbkDateText(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ' • ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

function fbkRenderAll() {
  const total = fbkAll.length;
  const names = fbkNames();
  document.getElementById('fbkTotal').textContent = total;
  document.getElementById('fbkAvg').textContent = total ? fbkAvgOf(fbkAll).toFixed(1) + ' / 5' : '0';
  document.getElementById('fbkUsers').textContent = names.size;

  
    const weekAgo = Date.now() - 7 * 86400000;
  document.getElementById('fbkWeek').textContent = fbkAll.filter(function (r) {
    return new Date(r.created_at).getTime() >= weekAgo;
  }).length;

  fbkRenderInsight();
  fbkRenderStars();
  fbkRenderSources();
  fbkRenderTrend();
  fbkRenderWords();
  fbkShown = FBK_PAGE;
  fbkRenderList();
}

function fbkRenderInsight() {
  const box = document.getElementById('fbkInsight');
  const total = fbkAll.length;
  if (!total) {
    box.innerHTML = '<div class="fbk-insight-item"><i class="ri-information-line"></i><span>Belum ada feedback masuk.</span></div>';
    return;
  }

  const items = [];
  const bySource = fbkCountBy('sumber');
  const sourceKeys = Object.keys(bySource).sort(function (a, b) { return bySource[b] - bySource[a]; });
  const topSource = sourceKeys[0];
  items.push(['ri-share-forward-line', 'Sumber terbanyak adalah <b>' + escapeHtml(FBK_LABEL[topSource] || topSource) + '</b> dengan ' + bySource[topSource] + ' orang (' + fbkPercent(bySource[topSource], total) + '%).']);

  const happy = fbkAll.filter(function (r) { return r.rating >= 4; }).length;
  const unhappy = fbkAll.filter(function (r) { return r.rating <= 2; }).length;
  items.push(['ri-emotion-happy-line', '<b>' + fbkPercent(happy, total) + '%</b> user puas (4-5 bintang), <b>' + fbkPercent(unhappy, total) + '%</b> tidak puas (1-2 bintang).']);

  const bestSource = sourceKeys
    .filter(function (k) { return bySource[k] >= 2; })
    .map(function (k) {
      return { k: k, avg: fbkAvgOf(fbkAll.filter(function (r) { return r.sumber === k; })) };
    })
    .sort(function (a, b) { return b.avg - a.avg; })[0];
  if (bestSource) {
    items.push(['ri-medal-line', 'User dari <b>' + escapeHtml(FBK_LABEL[bestSource.k] || bestSource.k) + '</b> memberi rating tertinggi, rata-rata <b>' + bestSource.avg.toFixed(1) + '</b> bintang.']);
  }

  const now = Date.now();
  const day = 86400000;
  const thisWeek = fbkAll.filter(function (r) { return now - new Date(r.created_at).getTime() <= 7 * day; });
  const lastWeek = fbkAll.filter(function (r) {
    const age = now - new Date(r.created_at).getTime();
    return age > 7 * day && age <= 14 * day;
  });
  if (thisWeek.length && lastWeek.length) {
    const diff = fbkAvgOf(thisWeek) - fbkAvgOf(lastWeek);
    const arah = diff > 0.05 ? 'naik' : diff < -0.05 ? 'turun' : 'stabil';
    items.push(['ri-line-chart-line', 'Rating minggu ini <b>' + arah + '</b> (' + fbkAvgOf(thisWeek).toFixed(1) + ' dibanding ' + fbkAvgOf(lastWeek).toFixed(1) + ' minggu lalu).']);
  } else {
    items.push(['ri-calendar-line', '<b>' + thisWeek.length + '</b> feedback masuk dalam 7 hari terakhir.']);
  }

  const avgLen = Math.round(fbkAll.reduce(function (a, r) { return a + String(r.saran || '').length; }, 0) / total);
  items.push(['ri-text', 'Rata-rata panjang saran <b>' + avgLen + '</b> karakter.']);

  const lowest = fbkAll.filter(function (r) { return r.rating <= 2; });
  if (lowest.length) {
    items.push(['ri-alert-line', '<b>' + lowest.length + '</b> feedback bintang rendah perlu dibaca lebih dulu, gunakan filter 1 atau 2 bintang di bawah.']);
  }

  box.innerHTML = items.map(function (it) {
    return '<div class="fbk-insight-item"><i class="' + it[0] + '"></i><span>' + it[1] + '</span></div>';
  }).join('');
}

function fbkBarRow(labelHtml, count, total, color) {
  const pct = fbkPercent(count, total);
  return '<div class="fbk-bar-row"><div class="fbk-bar-label">' + labelHtml + '</div><div class="fbk-bar-track"><div class="fbk-bar-fill" data-w="' + pct + '" style="background:' + color + ';"></div></div><div class="fbk-bar-val">' + count + ' • ' + pct + '%</div></div>';
}

function fbkAnimateBars(root) {
  requestAnimationFrame(function () {
    root.querySelectorAll('.fbk-bar-fill').forEach(function (el) {
      el.style.width = el.getAttribute('data-w') + '%';
    });
  });
}

function fbkRenderStars() {
  const box = document.getElementById('fbkStars');
  const total = fbkAll.length;
  const by = fbkCountBy('rating');
  const colors = { 5: '#10b981', 4: '#34d399', 3: '#fbbf24', 2: '#f472b6', 1: '#ec4899' };
  let html = '';
  for (let s = 5; s >= 1; s--) {
    html += fbkBarRow(s + ' <i class="ri-star-fill"></i>', by[s] || 0, total, colors[s]);
  }
  box.innerHTML = html;
  fbkAnimateBars(box);
}

function fbkRenderSources() {
  const box = document.getElementById('fbkSources');
  const total = fbkAll.length;
  const by = fbkCountBy('sumber');
  const keys = Object.keys(FBK_LABEL).sort(function (a, b) { return (by[b] || 0) - (by[a] || 0); });
  box.innerHTML = keys.map(function (k) {
    return fbkBarRow(escapeHtml(FBK_LABEL[k]), by[k] || 0, total, FBK_COLOR[k]);
  }).join('');
  fbkAnimateBars(box);
}

function fbkRenderTrend() {
  const box = document.getElementById('fbkTrend');
  const days = [];
  const map = {};
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    days.push({ key: key, label: d.getDate() });
    map[key] = 0;
  }
  fbkAll.forEach(function (r) {
    const d = new Date(r.created_at);
    const key = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (key in map) map[key]++;
  });
  const max = Math.max.apply(null, days.map(function (d) { return map[d.key]; }).concat([1]));
  box.innerHTML = '<div class="fbk-trend">' + days.map(function (d) {
    const n = map[d.key];
    const h = Math.round((n / max) * 70);
    return '<div class="fbk-trend-col"><span class="fbk-trend-num">' + (n || '') + '</span><div class="fbk-trend-bar" style="height:' + (n ? h : 3) + 'px;"></div><span class="fbk-trend-day">' + d.label + '</span></div>';
  }).join('') + '</div>';
}

function fbkRenderWords() {
  const box = document.getElementById('fbkWords');
  const map = {};
  fbkAll.forEach(function (r) {
    const seen = new Set();
    String(r.saran || '').toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).forEach(function (w) {
      if (w.length < 4 || FBK_STOP.has(w) || /^\d+$/.test(w) || seen.has(w)) return;
      seen.add(w);
      map[w] = (map[w] || 0) + 1;
    });
  });
  const top = Object.keys(map).sort(function (a, b) { return map[b] - map[a]; }).slice(0, 14);
  if (!top.length) {
    box.innerHTML = '<div class="fbk-insight-item"><i class="ri-information-line"></i><span>Belum ada data.</span></div>';
    return;
  }
  box.innerHTML = '<div class="fbk-words">' + top.map(function (w) {
    return '<span class="fbk-word">' + escapeHtml(w) + '<em>' + map[w] + '</em></span>';
  }).join('') + '</div>';
}

function fbkFiltered() {
  const q = document.getElementById('fbkSearch').value.trim().toLowerCase();
  const rt = document.getElementById('fbkFilterRating').value;
  const sm = document.getElementById('fbkFilterSumber').value;
  return fbkAll.filter(function (r) {
    if (rt && String(r.rating) !== rt) return false;
    if (sm && r.sumber !== sm) return false;
    if (q && String(r.username || '').toLowerCase().indexOf(q) === -1 && String(r.saran || '').toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
}

function fbkItemHtml(r) {
  const name = r.username || 'Tanpa username';
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    stars += '<i class="' + (i <= r.rating ? 'ri-star-fill on' : 'ri-star-fill') + '"></i>';
  }
  return '<div class="fbk-item r' + r.rating + '">' +
    '<div class="fbk-item-head">' +
      '<div class="fbk-avatar">' + escapeHtml(name.charAt(0).toUpperCase()) + '</div>' +
      '<div class="fbk-item-who"><span class="fbk-item-name">' + escapeHtml(name) + '</span><span class="fbk-item-date">' + escapeHtml(fbkDateText(r.created_at)) + '</span></div>' +
      '<div class="fbk-item-stars">' + stars + '</div>' +
    '</div>' +
    '<span class="fbk-badge" style="background:' + (FBK_COLOR[r.sumber] || '#6b7280') + ';">' + escapeHtml(FBK_LABEL[r.sumber] || r.sumber) + '</span>' +
    '<div class="fbk-text">' + escapeHtml(r.saran) + '</div>' +
  '</div>';
}

function fbkRenderList() {
  const list = document.getElementById('fbkList');
  const more = document.getElementById('fbkMore');
  const rows = fbkFiltered();
  document.getElementById('fbkCount').textContent = rows.length;

  if (!rows.length) {
    list.innerHTML = '<div class="empty-state"><i class="ri-chat-off-line"></i><p>Tidak ada feedback</p></div>';
    more.style.display = 'none';
    return;
  }

  list.innerHTML = rows.slice(0, fbkShown).map(fbkItemHtml).join('');
  more.style.display = rows.length > fbkShown ? 'block' : 'none';
}

document.getElementById('fbkSearch').addEventListener('input', function () {
  fbkShown = FBK_PAGE;
  fbkRenderList();
});

document.getElementById('fbkFilterRating').addEventListener('change', function () {
  fbkShown = FBK_PAGE;
  fbkRenderList();
});

document.getElementById('fbkFilterSumber').addEventListener('change', function () {
  fbkShown = FBK_PAGE;
  fbkRenderList();
});

document.getElementById('fbkRefreshBtn').addEventListener('click', loadFeedbackAdmin);

document.getElementById('fbkMore').addEventListener('click', function () {
  fbkShown += FBK_PAGE;
  fbkRenderList();
});

document.getElementById('fbkList').addEventListener('click', function (e) {
  const text = e.target.closest('.fbk-text');
  if (text) text.parentElement.classList.toggle('open');
});
