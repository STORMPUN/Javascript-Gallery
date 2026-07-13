/**
 * BÀI TẬP LỚN: INTERACTIVE GALLERY (XỬ LÝ JAVASCRIPT)
 * Hỗ trợ đầy đủ các sự kiện Chuột (Mouse) và Bàn phím (Accessibility)
 */

// --- BƯỚC 8: Thêm trình nghe sự kiện onload cho cửa sổ trình duyệt ---
window.onload = function() {
    // Thông báo khi trang web đã tải toàn bộ cấu trúc DOM và tài nguyên thành công
    console.log("Trang web đã được tải xong hoàn toàn.");
    
    // Gọi hàm kích hoạt các tính năng Accessibility cho bộ sưu tập ảnh
    initializeGallery();
};

// --- BƯỚC 9: Hàm khởi tạo và thêm thuộc tính tabfocus động ---
function initializeGallery() {
    // Bước 9b: Sử dụng document.querySelectorAll để lấy mảng chứa cả 6 hình ảnh (thẻ img)
    // Giả định các thẻ ảnh của bạn có class chung là "preview"
    let images = document.querySelectorAll(".preview");
    
    // Bước 9b: Viết một vòng lặp for để lặp qua từng hình ảnh trong mảng
    for (let i = 0; i < images.length; i++) {
        
        // Bước 9a: Thêm thông báo console.log để đảm bảo vòng lặp và sự kiện hoạt động chính xác
        console.log("Đang cấu hình thuộc tính truy cập cho hình ảnh thứ " + (i + 1) + ": " + images[i].alt);
        
        // Bước 9c: Tự động thêm thuộc tính tabindex="0" bằng JS 
        // Việc này giúp người dùng có thể sử dụng phím TAB trên bàn phím để điều hướng qua các ảnh
        images[i].setAttribute("tabindex", "0");
    }
}

// --- BƯỚC 6 & 7: Hàm cập nhật nội dung khi Di chuột (mouseover) hoặc Nhấn Tab (onfocus) ---
function upDate(previewPic) {
    // In log kiểm tra xem phần tử nào đang kích hoạt sự kiện, và giá trị alt nhận vào là gì
    console.log("Sự kiện kích hoạt! Đang hiển thị ảnh: " + previewPic.alt);
    
    // Lấy phần tử div hiển thị ảnh lớn (thường có id là "image")
    let displayDiv = document.getElementById("image");
    
    // 1. Thay đổi URL ảnh nền (background-image) của div lớn bằng thuộc tính 'src' của ảnh nhỏ
    displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    
    // 2. Thay đổi nội dung chữ (innerHTML) của div lớn bằng thuộc tính 'alt' của ảnh nhỏ
    displayDiv.innerHTML = previewPic.alt;
}

// --- BƯỚC 6 & 7: Hàm khôi phục trạng thái ban đầu khi Rời chuột (mouseleave) hoặc Mất focus (onblur) ---
function unDo() {
    // In log để xác nhận sự kiện hoàn tác (mất focus hoặc rời chuột) được kích hoạt
    console.log("Sự kiện hoàn tác kích hoạt! Trả về trạng thái mặc định.");
    
    // Lấy phần tử div hiển thị ảnh lớn
    let displayDiv = document.getElementById("image");
    
    // 1. Xóa ảnh nền (đưa về trạng thái rỗng ban đầu)
    displayDiv.style.backgroundImage = "url('')";
    
    // 2. Đặt lại nội dung chữ mặc định ban đầu của khung hiển thị
    displayDiv.innerHTML = "Di chuột hoặc Tab vào một bức ảnh phía trên để hiển thị ở đây.";
}