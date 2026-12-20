/* Số lần làm + điểm cao nhất của từng đề.
 * Lưu trên Google Sheet (tab exam_stats) qua Apps Script; có bản lưu tạm trên trình duyệt làm dự phòng. */
window.BT_Stats = (function () {
  const url = () => (window.APP_CONFIG && APP_CONFIG.LEADERBOARD_URL) || '';
  const name = () => (window.Common && Common.getName && Common.getName()) || '';
  const key = () => 'bt_stats:' + name();

  function get() { try { return JSON.parse(localStorage.getItem(key()) || '{}'); } catch (e) { return {}; } }

  function record(examId, mode, score) {
    const all = get();
    const s = all[examId] || { examCount: 0, best: 0, studyCount: 0 };
    if (mode === 'exam') { s.examCount++; s.best = Math.max(s.best, score || 0); } else { s.studyCount++; }
    all[examId] = s;
    try { localStorage.setItem(key(), JSON.stringify(all)); } catch (e) { }

    if (url() && name()) {
      fetch(url(), {
        method: 'POST', mode: 'no-cors', keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'examLog', name: name(), examId, mode, score })
      }).catch(() => { });
    }
  }

  // Lấy thống kê từ server (ưu tiên), lỗi thì dùng bản trên trình duyệt
  async function load() {
    const local = get();
    if (!url() || !name()) return local;
    try {
      const res = await fetch(url() + '?action=myStats&name=' + encodeURIComponent(name()));
      const data = await res.json();
      if (data.ok) return Object.assign({}, local, data.stats);
    } catch (e) { }
    return local;
  }

  return { get, record, load };
})();
