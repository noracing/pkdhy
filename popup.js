/*==============================
POPUP BANNER & BOOKING FORM MANAGEMENT (KHÔNG BỊ GIẬT TRANG)
==============================*/

document.addEventListener("DOMContentLoaded", () => {
    const popupOverlay = document.getElementById("popupOverlay");
    const closePopupBtn = document.getElementById("closePopup");
    const openPopupButtons = document.querySelectorAll(".open-popup");

    // Hàm mở popup
    const openPopup = () => {
        if (popupOverlay) {
            popupOverlay.style.display = "flex";
            // KHÔNG dùng document.body.style.overflow = "hidden" nữa để tránh mất thanh cuộn gây giật menu
        }
    };

    // Hàm đóng popup
    const closePopup = () => {
        if (popupOverlay) {
            popupOverlay.style.display = "none";
        }
    };


    // Gắn sự kiện đóng popup khi bấm vào nút X
    if (closePopupBtn) {
        closePopupBtn.addEventListener("click", (e) => {
            e.preventDefault();
            closePopup();
        });
    }

    // Đóng popup khi bấm vào vùng trống bên ngoài hộp Form
    if (popupOverlay) {
        popupOverlay.addEventListener("click", (e) => {
            if (e.target === popupOverlay) {
                closePopup();
            }
        });
    }

    // Cho phép đóng nhanh bằng cách bấm phím ESC
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && popupOverlay && popupOverlay.style.display === "flex") {
            closePopup();
        }
    });
});
/*======================================
XỬ LÝ HIỆU ỨNG CUỘN TRANG CHO NAVBAR
======================================*/
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".header");

    const handleScroll = () => {
        // Nếu cuộn xuống quá 50px thì thêm class 'scrolled', ngược lại thì xóa đi
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };

    // Chạy kiểm tra ngay khi vừa tải trang (đề phòng người dùng reload ở giữa trang)
    handleScroll();

    // Lắng nghe sự kiện cuộn chuột của người dùng
    window.addEventListener("scroll", handleScroll);
});
/*======================================
POPUP GIỚI THIỆU BÁC SĨ
======================================*/

document.addEventListener("DOMContentLoaded", () => {

    // Mở popup
    document.querySelectorAll(".doctor-image").forEach(img => {

        img.style.cursor = "pointer";

        img.addEventListener("click", function () {

            const id = this.dataset.popup;

            const popup = document.getElementById(id);

            if (popup) {

                popup.style.display = "flex";

            }

        });

    });

    // Đóng popup
    document.querySelectorAll(".doctor-close").forEach(btn => {

        btn.addEventListener("click", function () {

            this.closest(".doctor-popup").style.display = "none";

        });

    });

    // Click nền để đóng
    document.querySelectorAll(".doctor-popup").forEach(pop => {

        pop.addEventListener("click", function (e) {

            if (e.target === this) {

                this.style.display = "none";

            }

        });

    });

    // ESC để đóng
    document.addEventListener("keydown", function (e) {

        if (e.key === "Escape") {

            document.querySelectorAll(".doctor-popup").forEach(pop => {

                pop.style.display = "none";

            });

        }

    });

});

/*======================================
XỬ LÝ GỬI FORM BOOKING (LẤY THEO VỊ TRÍ INPUT)
======================================*/
document.addEventListener("DOMContentLoaded", () => {
    const URL = "https://script.google.com/macros/s/AKfycbyZ0Ewm4s-bavIWcN5I1YDuE880IW_j0jw5fxxG2BYb3ouGVeksfJsqe7ggTx5N9bewyQ/exec";
    
    document.querySelectorAll(".booking-form").forEach(form => {
        form.addEventListener("submit", e => {
            e.preventDefault();
            
            // Lấy tất cả ô nhập liệu trong form
            const inputs = form.querySelectorAll("input, select, textarea");
            
            // Lấy theo thứ tự xuất hiện trong HTML:
            // inputs[0]: Tên, inputs[1]: SĐT, inputs[2]: Vaccine, inputs[3]: Ngày, inputs[4]: Ghi chú
            const data = {
                name: inputs[0]?.value || "",
                phone: inputs[1]?.value || "",
                vaccine: form.querySelector("select")?.value || inputs[2]?.value || "",
                date: inputs[3]?.value || "",
                note: inputs[4]?.value || ""
            };

            // Phản hồi ngay lập tức
            alert("Đăng ký thành công! Chúng tôi sẽ liên hệ sớm nhất.");
            form.reset();
            
            const popupOverlay = document.getElementById("popupOverlay");
            if (popupOverlay) popupOverlay.style.display = "none";

            // Gửi dữ liệu ngầm
            fetch(URL, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(data)
            }).catch(err => console.error("Lỗi gửi ngầm:", err));
        });
    });
});
const data = {
    name: inputs[0]?.value || "",
    phone: inputs[1]?.value || "",
    vaccine: form.querySelector("select[name='vaccine']")?.value || "", // Dùng querySelector theo name
    date: inputs[3]?.value || "",
    note: inputs[4]?.value || ""
};
