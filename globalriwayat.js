const SB_GLOBAL_URL = 'https://jpzeirjjuewlvbqjlkty.supabase.co';
const SB_GLOBAL_KEY = 'sb_publishable_jPYXfcEodW3wLV2Gp8-9bA_-v9kzf1V';

async function ambilGlobalRiwayat() {
  const container = document.getElementById('globalRiwayatList');
  if (!container) return;
  
  container.innerHTML = '<div style="text-align:center; padding:20px; font-weight:700; color:var(--text-dim);">Memuat data...</div>';

  try {
    const res = await fetch(`${SB_GLOBAL_URL}/rest/v1/purchases?select=*&order=created_at.desc&limit=50`, {
      headers: {
        'apikey': SB_GLOBAL_KEY,
        'Authorization': `Bearer ${SB_GLOBAL_KEY}`
      }
    });

    if (!res.ok) throw new Error('Gagal fetch');
    const data = await res.json();

    if (data.length === 0) {
      container.innerHTML = '<div style="text-align:center; padding:20px; font-weight:700; color:var(--text-dim);">Belum ada transaksi hari ini.</div>';
      return;
    }

    container.innerHTML = data.map(item => {
      const waktu = new Date(item.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
      const tgl = new Date(item.created_at).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
      
      let avatarHtml = '';
      if (item.avatar_url) {
        avatarHtml = `<img src="${item.avatar_url}" class="spesial-avatar" style="width:32px; height:32px; border-radius:6px; border:2px solid var(--border-color); object-fit:cover;" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`;
      }
      
      const colors = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#3b82f6', '#6366f1', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e'];
      let hash = 0;
      const uname = item.username || '?';
      for (let i = 0; i < uname.length; i++) {
        hash = uname.charCodeAt(i) + ((hash << 5) - hash);
      }
      const color = colors[Math.abs(hash) % colors.length];
      const initial = uname.charAt(0).toUpperCase();
      
      avatarHtml += `<div class="spesial-avatar-initial" style="background-color: ${color}; display: ${item.avatar_url ? 'none' : 'flex'}; width:32px; height:32px; border-radius:6px; border:2px solid var(--border-color); align-items:center; justify-content:center; font-weight:900; color:#fff; font-size:14px;">${initial}</div>`;

      return `
  <div class="riwayat-item" style="display:flex; align-items:center; padding:10px; background:var(--bg-soft); border:2px solid var(--border-color); border-radius:8px; gap:10px; margin-bottom:8px;">
    ${avatarHtml}
    <div style="flex:1; min-width:0;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2px;">
        <span style="font-weight:900; font-size:12px; color:var(--text);">${uname}</span>
              
              
              <span style="font-size:10px; color:var(--text-dim); font-weight:700;">${tgl} • ${waktu} WIB</span>
            </div>
            <div style="font-size:11px; color:var(--accent); font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">membeli ${item.product_name}</div>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <div style="font-size:11px; font-weight:900; color:var(--success); background:rgba(16,185,129,0.1); padding:3px 8px; border-radius:4px; border:1.5px solid var(--success);">Rp ${Number(item.price).toLocaleString('id-ID')}</div>
          </div>
        </div>
      `;
    }).join('');

  } catch (err) {
    container.innerHTML = `<div style="text-align:center; padding:20px; font-weight:700; color:var(--danger);">Gagal memuat riwayat global.</div>`;
  }
}

async function hapusRiwayatLama() {
  if (!confirm('Apakah Anda yakin ingin menghapus semua riwayat global yang BUKAN hari ini?')) return;

  const btn = document.getElementById('hapusRiwayatLamaBtn');
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<i class="ri-loader-4-line spin"></i>...';
  }

  try {
    const res = await fetch(`${SB_GLOBAL_URL}/rest/v1/rpc/delete_old_purchases`, {
      method: 'POST',
      headers: {
        'apikey': SB_GLOBAL_KEY,
        'Authorization': `Bearer ${SB_GLOBAL_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({})
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(errText);
    }

    const deletedCount = await res.json();
    alert(`Berhasil menghapus ${deletedCount} riwayat lama.`);
    
    if (typeof ambilGlobalRiwayat === 'function') ambilGlobalRiwayat();

  } catch (err) {
    alert('Gagal menghapus riwayat: ' + err.message);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="ri-delete-bin-line"></i> Hapus';
    }
  }
}