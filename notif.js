(function () {
  var PUSH_URL = BACKEND_DOMAIN + '/api/push';
  var API_KEY = 're_2gaL8wJZ_A4k6qTQrDhyT4YEtKuSeLPVQ';
  var confirmAllUntil = 0;

  function $(id) {
    return document.getElementById(id);
  }

  function field(id, label, icon, placeholder, type) {
    return '<div class="input-group">' +
      '<label><i class="' + icon + '"></i> ' + label + '</label>' +
      '<div class="input-wrapper"><input type="' + (type || 'text') + '" id="' + id + '" placeholder="' + placeholder + '" autocomplete="off"></div>' +
      '</div>';
  }

  function button(id, icon, text) {
    return '<button type="button" class="submit-btn" id="' + id + '" style="margin-top:8px;"><i class="' + icon + '"></i><span>' + text + '</span></button>';
  }

  function show(text, color) {
    var box = $('notifResult');
    box.style.display = 'block';
    box.style.color = color || 'inherit';
    box.textContent = text;
  }

  function setStatus(text, color) {
    var el = $('notifStatus');
    el.textContent = text;
    el.style.color = color || 'var(--text-dim)';
  }

  async function findUser(username) {
    var res = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': Ya },
      body: JSON.stringify({ action: 'admin_get_user', username: username })
    });
    var result = await res.json();
    if (!result.success || !result.data || !result.data.id) throw new Error('User tidak ditemukan');
    return result.data;
  }

  async function callPush(payload) {
    var res = await fetch(PUSH_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': API_KEY },
      body: JSON.stringify(payload)
    });
    var result = await res.json();
    if (!res.ok || !result.success) throw new Error(result.message || 'Gagal (' + res.status + ')');
    return result;
  }

  async function targetUser() {
    var username = $('notifUsername').value.trim();
    if (!username) throw new Error('Isi username dulu');
    var user = await findUser(username);
    $('notifId').textContent = user.id;
    return user;
  }

  async function checkStatus() {
    try {
      setStatus('Mengecek...');
      var user = await targetUser();
      var result = await callPush({ action: 'status', user_id: user.id });
      if (result.total > 0) setStatus('Aktif (' + result.total + ' perangkat)', 'var(--success)');
      else setStatus('Belum aktif', 'var(--danger)');
    } catch (e) {
      setStatus(e.message, 'var(--danger)');
    }
  }

  async function send() {
    var btn = $('notifSend');
    var all = $('notifAll').checked;
    try {
      var title = $('notifTitle').value.trim();
      var body = $('notifBody').value.trim();
      if (!title || !body) throw new Error('Judul dan pesan wajib diisi');

      if (all && Date.now() > confirmAllUntil) {
        confirmAllUntil = Date.now() + 5000;
        show('Ketuk Kirim sekali lagi untuk mengirim ke SEMUA user', 'var(--danger)');
        return;
      }
      confirmAllUntil = 0;
      btn.disabled = true;
      show('Mengirim...');

      var payload = { action: 'send', title: title, body: body };
      var image = $('notifImage').value.trim();
      var link = $('notifLink').value.trim();
      if (image) payload.image = image;
      if (link) payload.url = link;

      if (all) payload.all = true;
      else payload.user_id = (await targetUser()).id;

      var result = await callPush(payload);
      var note = result.total === 0 ? 'Target belum mengaktifkan notifikasi' : result.sent > 0 ? 'Notifikasi terkirim' : 'Semua pengiriman gagal';
      show(note + '\n\n' + JSON.stringify(result, null, 2), result.sent > 0 ? 'var(--success)' : 'var(--danger)');
    } catch (e) {
      show(e.message, 'var(--danger)');
    } finally {
      btn.disabled = false;
    }
  }

  function addIdRow() {
    var username = $('detailUsername');
    if (!username || $('detailUserId')) return;
    var row = document.createElement('div');
    row.className = 'profile-detail-row';
    row.innerHTML = '<span class="detail-label"><i class="ri-hashtag"></i> User ID</span>' +
      '<span class="detail-value mono" id="detailUserId" style="word-break:break-all;">-</span>' +
      '<button type="button" class="toggle-pass-btn" id="copyUserIdBtn"><i class="ri-file-copy-line"></i></button>';
    username.closest('.profile-detail-row').after(row);
    $('copyUserIdBtn').addEventListener('click', function () {
      navigator.clipboard.writeText($('detailUserId').textContent).then(function () {
        showToast('ID disalin');
      });
    });
  }

  function addCard() {
    var view = $('view-detail');
    if (!view || $('notifCard')) return;
    var card = document.createElement('div');
    card.className = 'form-card';
    card.id = 'notifCard';
    card.style.marginTop = '14px';
    card.innerHTML =
      '<div class="form-title-small"><i class="ri-notification-3-line"></i><span>Kirim Notifikasi</span></div>' +
      field('notifUsername', 'Username', 'ri-user-line', 'Contoh: widya') +
      '<div style="font-size:12px;margin-bottom:8px;word-break:break-all;">ID: <span id="notifId">-</span><br>Status notif: <strong id="notifStatus">-</strong></div>' +
      button('notifCheck', 'ri-search-line', 'Cek Status Notif') +
      '<div style="height:14px;"></div>' +
      field('notifTitle', 'Judul', 'ri-text', 'Judul notifikasi') +
      field('notifBody', 'Pesan', 'ri-chat-1-line', 'Isi pesan') +
      field('notifImage', 'URL Foto (opsional)', 'ri-image-line', 'https://...') +
      field('notifLink', 'URL Tujuan (opsional)', 'ri-link', 'https://...') +
      '<label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" id="notifAll" style="width:auto;"><span>Kirim ke semua user</span></label>' +
      button('notifSend', 'ri-send-plane-line', 'Kirim Notif') +
      '<pre id="notifResult" style="display:none;margin-top:10px;white-space:pre-wrap;word-break:break-all;font-size:12px;"></pre>';
    view.appendChild(card);
    $('notifCheck').addEventListener('click', checkStatus);
    $('notifSend').addEventListener('click', send);
    $('notifUsername').addEventListener('input', function () {
      $('notifId').textContent = '-';
      setStatus('-');
    });
  }

  function hookProfile() {
    var original = window.renderUserProfile;
    if (!original) return;
    window.renderUserProfile = function (user) {
      original.apply(this, arguments);
      $('detailUserId').textContent = user.id || '-';
      $('notifUsername').value = user.username || '';
      $('notifId').textContent = user.id || '-';
      setStatus('-');
      $('notifResult').style.display = 'none';
      checkStatus();
    };
  }

  function scrollMenu() {
    var menu = document.querySelector('.quick-menu-grid');
    if (!menu) return;
    menu.addEventListener('wheel', function (e) {
      if (menu.scrollWidth <= menu.clientWidth || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      menu.scrollLeft += e.deltaY;
    }, { passive: false });
  }

  var SALDO_IMAGES = [
    'https://files.catbox.moe/5g702j.jpg',
    'https://files.catbox.moe/1c1ax0.jpg',
    'https://files.catbox.moe/ftawaf.jpg'
  ];

  window.kirimNotifSaldo = async function (user, amount, balance, createdAt) {
    try {
      var rupiah = function (n) {
        return 'Rp ' + Number(n).toLocaleString('id-ID');
      };
      var time = new Date(createdAt);
      var tanggal = time.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' });
      var jam = time.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });
      var id = user.id || (await findUser(user.username)).id;

      var result = await callPush({
        action: 'send',
        user_id: id,
        title: 'Penambahan Saldo ' + rupiah(amount) + ' Berhasil',
        body: 'Saldo sebesar ' + rupiah(amount) + ' telah berhasil ditambahkan ke akun ' + user.username +
          ' pada ' + tanggal + ' pukul ' + jam + ' WIB.',
        image: SALDO_IMAGES[Math.floor(Math.random() * SALDO_IMAGES.length)]
      });

      if (result.total === 0) showToast('Saldo masuk, user belum aktifkan notif', true);
      else if (result.sent > 0) showToast('Notif saldo terkirim');
      else showToast('Saldo masuk, notif gagal terkirim', true);
    } catch (e) {
      showToast('Saldo masuk, notif gagal: ' + e.message, true);
    }
  };

  addIdRow();
  addCard();
  hookProfile();
  scrollMenu();
})();
