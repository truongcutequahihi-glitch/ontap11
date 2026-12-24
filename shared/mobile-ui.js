/* ONTAP11 SHARED MOBILE UI
   Tự nhận diện cấu trúc trang môn học phổ biến và tích hợp sidebar vào thanh ngang.
   Không thay đổi đáp án, dữ liệu câu hỏi hoặc thuật toán chấm điểm.
*/
(function () {
  "use strict";

  const config = window.ONTAP11_MOBILE_UI || {};
  const breakpoint = Number(config.breakpoint || 920);
  const layoutSelector = config.layoutSelector || ".quiz-layout";
  const sidebarSelector = config.sidebarSelector || ".sidebar";
  const submitSelector = config.submitSelector || "#btnSubmit";
  const dockSelector = config.dockSelector || ".mobile-dock";

  function init() {
    const layout = document.querySelector(layoutSelector);
    const sidebar = layout && layout.querySelector(sidebarSelector);

    // Trang không có bảng điều hướng câu hỏi: không can thiệp.
    if (!layout || !sidebar) return;

    // Trang đã có hệ thống điều hướng điện thoại riêng (#btnMobileDockNav)
    // thì không khởi tạo thêm giao diện trùng lặp.
    if (document.querySelector("#btnMobileDockNav")) return;

    document.body.classList.add("shared-mobile-ui");

    let backdrop = document.querySelector(".shared-mobile-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "shared-mobile-backdrop";
      backdrop.setAttribute("aria-hidden", "true");
      document.body.appendChild(backdrop);
    }

    let dock = document.querySelector(dockSelector);
    let navButton = document.querySelector(".shared-mobile-nav-button");

    // Nếu trang đã có mobile dock, chỉ bổ sung nút Bảng câu vào thanh ngang.
    if (dock) {
      const buttonGroup = dock.querySelector(".mobile-dock-btns") || dock;
      if (!navButton) {
        navButton = document.createElement("button");
        navButton.type = "button";
        navButton.className = "shared-mobile-nav-button";
        navButton.textContent = "☷ Bảng câu";
        buttonGroup.insertBefore(navButton, buttonGroup.firstChild);
      }
    } else {
      // Trang chưa có dock: tạo thanh ngang dưới cùng và tích hợp nút mở bảng câu + nộp bài.
      dock = document.createElement("div");
      dock.className = "shared-mobile-dock";
      dock.innerHTML = '<button type="button" class="shared-mobile-nav-button">☷ Bảng câu</button>';
      document.body.appendChild(dock);
      navButton = dock.querySelector(".shared-mobile-nav-button");
    }

    function isMobile() {
      return window.matchMedia("(max-width: " + breakpoint + "px)").matches;
    }

    function openNav() {
      if (!isMobile()) return;
      document.body.classList.add("shared-nav-open");
      navButton.setAttribute("aria-expanded", "true");
      sidebar.setAttribute("aria-hidden", "false");
    }

    function closeNav() {
      document.body.classList.remove("shared-nav-open");
      navButton.setAttribute("aria-expanded", "false");
      sidebar.setAttribute("aria-hidden", isMobile() ? "true" : "false");
    }

    navButton.addEventListener("click", function () {
      if (document.body.classList.contains("shared-nav-open")) closeNav();
      else openNav();
    });

    backdrop.addEventListener("click", closeNav);

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });

    // Chọn câu trong bảng điều hướng thì tự đóng bảng trên điện thoại.
    sidebar.addEventListener("click", function (event) {
      const target = event.target.closest("button, a, [role='button']");
      if (target && target.closest(".nav-grid")) {
        window.setTimeout(closeNav, 80);
      }
    });

    // Tránh giữ trạng thái mở khi xoay ngang hoặc chuyển sang desktop.
    const media = window.matchMedia("(max-width: " + breakpoint + "px)");
    function onViewportChange() {
      if (!isMobile()) closeNav();
    }
    if (media.addEventListener) media.addEventListener("change", onViewportChange);
    else if (media.addListener) media.addListener(onViewportChange);

    window.addEventListener("orientationchange", function () {
      window.setTimeout(onViewportChange, 150);
    });

    // Nếu có nút nộp bài sẵn, thêm nút gọi nhanh ngay trên thanh ngang.
    const submitButton = document.querySelector(submitSelector);
    if (dock.classList.contains("shared-mobile-dock") && submitButton) {
      const submitProxy = document.createElement("button");
      submitProxy.type = "button";
      submitProxy.className = "shared-mobile-nav-button shared-mobile-submit-button";
      submitProxy.textContent = "✓ Nộp bài";
      submitProxy.addEventListener("click", function () {
        submitButton.click();
      });
      dock.appendChild(submitProxy);
    }

    closeNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
