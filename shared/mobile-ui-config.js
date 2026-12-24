/*
  Cấu hình giao diện dùng chung cho từng trang.
  Nếu một trang có cấu trúc khác, thêm selector riêng tại file HTML đó
  bằng cách khai báo window.ONTAP11_MOBILE_UI trước mobile-ui.js.
*/
window.ONTAP11_MOBILE_UI = window.ONTAP11_MOBILE_UI || {
  breakpoint: 920,
  layoutSelector: ".quiz-layout",
  sidebarSelector: ".sidebar",
  submitSelector: "#btnSubmit",
  dockSelector: ".mobile-dock"
};
