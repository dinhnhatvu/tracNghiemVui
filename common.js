/* ============================================================
 * common.js - dùng chung cho mọi trang
 *  1. Giao diện sáng / tối
 *  2. Tên người dùng (chuẩn hóa) + gửi điểm lên bảng xếp hạng
 * ============================================================ */
(function () {
    const cfg = window.APP_CONFIG || {};
    const root = document.documentElement;

    /* ---------- 1. DARK MODE ---------- */
    const MOON = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
    const SUN = '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>';

    function currentTheme() { return root.classList.contains('dark') ? 'dark' : 'light'; }

    function renderThemeButton() {
        const btn = document.getElementById('theme-toggle');
        if (!btn) return;
        const dark = currentTheme() === 'dark';
        btn.innerHTML = dark ? SUN : MOON;                    // đang tối -> hiện mặt trời, đang sáng -> hiện mặt trăng
        btn.title = dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
    }

    function setTheme(t) {
        root.classList.toggle('dark', t === 'dark');
        try { localStorage.setItem('theme', t); } catch (e) { }
        renderThemeButton();
    }

    // Áp dụng ngay khi tải trang để không bị nháy sáng
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) { }
    if (!saved) saved = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    root.classList.toggle('dark', saved === 'dark');

    /* ---------- 2. TÊN NGƯỜI DÙNG ---------- */
    const enabled = !!cfg.LEADERBOARD_URL;

    // Chữ thường, bỏ ký tự đặc biệt, bỏ khoảng trắng
    function normalizeName(raw) {
        let s = String(raw || '').normalize('NFC').toLowerCase();
        if (cfg.STRIP_DIACRITICS) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
        s = s.replace(/[^\p{L}\p{N}]/gu, '');
        return s.slice(0, cfg.NAME_MAX_LENGTH || 30);
    }

    function getName() { try { return localStorage.getItem('playerName') || ''; } catch (e) { return ''; } }
    function setName(n) { try { localStorage.setItem('playerName', n); } catch (e) { } renderUserChip(); }

    function renderUserChip() {
        const chip = document.getElementById('user-chip');
        if (!chip) return;
        const n = getName();
        chip.textContent = n ? `👤 ${n}` : '👤 Đặt tên';
        chip.title = 'Bấm để đổi tên hiển thị trên bảng xếp hạng';
    }

    function openNameModal(onDone) {
        let modal = document.getElementById('name-modal');
        if (modal) modal.remove();
        modal = document.createElement('div');
        modal.id = 'name-modal';
        modal.className = 'fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-1">Nhập tên của bạn</h3>
                <p class="text-sm text-gray-500 mb-4">Tên dùng để lưu số câu bạn đã làm lên bảng xếp hạng.</p>
                <input id="name-input" type="text" maxlength="60" autocomplete="off" placeholder="Ví dụ: Nguyễn Văn A"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500">
                <p class="text-sm text-gray-500 mt-2">Sẽ lưu là: <b id="name-preview" class="text-green-600">...</b></p>
                <p id="name-error" class="text-sm text-red-500 mt-1 hidden">Tên cần ít nhất 2 ký tự (chữ hoặc số).</p>
                <div class="flex gap-3 mt-5">
                    <button id="name-skip" class="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded transition">Bỏ qua</button>
                    <button id="name-save" class="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded transition">Lưu</button>
                </div>
                <p class="text-xs text-gray-400 mt-3">Nếu bỏ qua, kết quả của bạn sẽ không được ghi vào bảng xếp hạng.</p>
            </div>`;
        document.body.appendChild(modal);

        const input = modal.querySelector('#name-input');
        const preview = modal.querySelector('#name-preview');
        const err = modal.querySelector('#name-error');
        input.value = getName();
        const upd = () => { preview.textContent = normalizeName(input.value) || '...'; err.classList.add('hidden'); };
        input.addEventListener('input', upd);
        upd();
        setTimeout(() => input.focus(), 50);

        const close = () => { modal.remove(); if (onDone) onDone(); };
        const save = () => {
            const n = normalizeName(input.value);
            if (n.length < 2) { err.classList.remove('hidden'); return; }
            setName(n);
            try { sessionStorage.removeItem('skipName'); } catch (e) { }
            close();
        };
        modal.querySelector('#name-save').onclick = save;
        modal.querySelector('#name-skip').onclick = () => { try { sessionStorage.setItem('skipName', '1'); } catch (e) { } close(); };
        input.addEventListener('keydown', e => { if (e.key === 'Enter') save(); });
    }

    // Hỏi tên (chỉ khi bảng xếp hạng được bật, chưa có tên và chưa bấm "Bỏ qua" trong phiên này)
    function askName(cb) {
        let skipped = false;
        try { skipped = sessionStorage.getItem('skipName') === '1'; } catch (e) { }
        if (!enabled || getName() || skipped) { cb && cb(); return; }
        openNameModal(cb);
    }

    /* ---------- 3. GỬI / LẤY BẢNG XẾP HẠNG ---------- */
    function sendScore(payload) {
        const name = getName();
        if (!enabled || !name) return;
        try {
            fetch(cfg.LEADERBOARD_URL, {
                method: 'POST',
                mode: 'no-cors',          // không cần đọc phản hồi -> tránh lỗi CORS
                keepalive: true,          // vẫn gửi được khi người dùng đóng tab
                body: JSON.stringify({ ...payload, name })
            }).catch(() => { });
        } catch (e) { }
    }

    async function fetchLeaderboard() {
        if (!enabled) throw new Error('Chưa cấu hình LEADERBOARD_URL trong config.js');
        const res = await fetch(cfg.LEADERBOARD_URL + '?action=top');
        if (!res.ok) throw new Error('Không tải được bảng xếp hạng (' + res.status + ')');
        const data = await res.json();
        if (!data.ok) throw new Error(data.error || 'Lỗi từ máy chủ');
        return data.rows;
    }

    /* ---------- 4. GẮN VÀO GIAO DIỆN ---------- */
    document.addEventListener('DOMContentLoaded', () => {
        const btn = document.getElementById('theme-toggle');
        if (btn) {
            btn.addEventListener('click', () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
            renderThemeButton();

            if (enabled) {
                const chip = document.createElement('button');
                chip.id = 'user-chip';
                chip.className = 'text-sm font-medium bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded transition max-w-[160px] truncate';
                chip.onclick = () => openNameModal();
                btn.parentNode.insertBefore(chip, btn);
                renderUserChip();
            }
        }
    });

    window.Common = { normalizeName, getName, askName, openNameModal, sendScore, fetchLeaderboard, isLeaderboardEnabled: () => enabled };
})();
