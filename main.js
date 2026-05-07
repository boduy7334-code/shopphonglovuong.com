// 1. Hiệu ứng Sticky Header khi cuộn trang
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    // Nếu cuộn xuống quá 50px, thêm class 'sticky'
    header.classList.toggle("sticky", window.scrollY > 50);
});

// 2. Logic thêm sản phẩm vào giỏ hàng
let count = 0;
const cartButtons = document.querySelectorAll(".buy-btn");
const cartDisplay = document.querySelector(".cart-count");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {
        count++;
        cartDisplay.innerText = count;
        
        // Hiệu ứng thông báo nhỏ
        alert("Đã thêm sản phẩm vào giỏ hàng thành công!");
    });
});