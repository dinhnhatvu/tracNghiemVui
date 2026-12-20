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
    { min: 9, text: "Chúc mừng thắng lớn! 🎉" },
    { min: 8, text: "Giỏi lắm, gần tuyệt đối rồi! 👏" },
    { min: 6.5, text: "Khá tốt, cố thêm chút nữa nhé! 👍" },
    { min: 5, text: "Qua rồi! Xem lại các câu sai để chắc hơn nhé." },
    { min: 0, text: "Đừng nản, xem lại giải thích rồi làm lại nhé! 💪" },
  ],
};
