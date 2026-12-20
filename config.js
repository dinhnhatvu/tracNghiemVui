/* ============================================================
 * CẤU HÌNH CHUNG
 * ============================================================ */
window.APP_CONFIG = {
  // Dán link "Web app" của Google Apps Script vào đây (xem hướng dẫn trong apps_script.gs).
  // Để trống ('') = tắt bảng xếp hạng, web vẫn chạy bình thường.
  LEADERBOARD_URL:
    "https://script.google.com/macros/s/AKfycbyS6K60DpI_UWgto04KMP-iRznnuueKpbF1N4XFRBZ-syOH_7Ys_hZUk6rQL6-ZKki1/exec",

  // Độ dài tối đa của tên sau khi chuẩn hóa
  NAME_MAX_LENGTH: 30,

  // true  = bỏ luôn dấu tiếng Việt ("Nguyễn Văn A" -> "nguyenvana"), tránh trùng tên do gõ dấu khác nhau
  // false = giữ dấu ("nguyễnvăna")
  STRIP_DIACRITICS: false,

  RESULT_MESSAGES: [
    {
      min: 10,
      text: "Bạn đã rất cố gắng, chúc bạn thi tốt. Mùa đông đến rồi nhớ giữ gìn sức khỏe nha!",
    },
    { min: 9, text: "Chuc mung thang lon 🎉" },
    { min: 8, text: "Chưa tài đâu!" },
    { min: 6.5, text: "Khá tốt, cố thêm chút nữa là trên trung bình!" },
    { min: 5, text: "Làm tốt lắm, đã được trung bình!" },
    { min: 0, text: "Chúc mừng bạn, bạn rất ngoo! 🎉" },
  ],
};
