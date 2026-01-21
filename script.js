// Dữ liệu chi tiết cho từng môn học
const subjectDetails = {
    toan: {
        title: "Lộ Trình Toán Học Chuyên Sâu",
        items: [
            "Lấy lại gốc kiến thức hổng trong vòng 15 ngày.",
            "Phương pháp giải trắc nghiệm siêu tốc bằng máy tính Casio.",
            "Hệ thống bài tập vận dụng cao từ các đề thi chuyên.",
            "Tặng kèm bộ 50 đề thi thử có lời giải chi tiết."
        ]
    },
    van: {
        title: "Kỹ Năng Ngữ Văn Nghệ Thuật",
        items: [
            "Cách lập dàn ý 5 phút cho mọi đề văn Nghị luận xã hội.",
            "Bộ từ vựng đắt giá giúp nâng tầm bài viết cảm thụ.",
            "Kỹ thuật phân tích tác phẩm theo sơ đồ tư duy Mindmap.",
            "Chữa bài trực tiếp 1:1 từ các giáo viên giỏi Văn."
        ]
    },
    anh: {
        title: "Chinh Phục Tiếng Anh Toàn Diện",
        items: [
            "Nắm vững 12 thì cơ bản qua câu chuyện vui nhộn.",
            "Mẹo nhận biết từ vựng và ngữ pháp trong đề thi THPT.",
            "Luyện nghe và phản xạ theo phương pháp Shadowing.",
            "Kho từ vựng 3000 từ thông dụng nhất theo chủ đề."
        ]
    }
};

// Hàm mở cửa sổ chi tiết
function openSubject(id) {
    const modal = document.getElementById('subjectModal');
    const container = document.getElementById('modalData');
    const data = subjectDetails[id];

    let listHtml = data.items.map(item => `<li>${item}</li>`).join('');
    
    container.innerHTML = `
        <h2>${data.title}</h2>
        <ul>${listHtml}</ul>
        <button style="margin-top:25px; width:100%; padding:15px; background:#3498db; color:white; border:none; border-radius:12px; font-weight:bold; cursor:pointer;" onclick="closeSubject()">Tôi đã hiểu</button>
    `;
    
    modal.style.display = 'block';
}

// Hàm đóng cửa sổ
function closeSubject() {
    document.getElementById('subjectModal').style.display = 'none';
}

// Đóng khi click ra ngoài vùng trắng
window.onclick = function(event) {
    const modal = document.getElementById('subjectModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
function order(packageName) {
    alert(`[Hệ thống tư vấn]\nBạn đã chọn: Gói ${packageName}\n\nVui lòng để lại số điện thoại trong hộp thoại tiếp theo, chuyên viên của Education_Web sẽ gọi lại tư vấn lộ trình chi tiết cho bạn ngay lập tức!`);
    prompt("Nhập số điện thoại của bạn:");
    alert("Cảm ơn bạn! Yêu cầu đã được ghi nhận thành công.");
}

// Hiệu ứng cuộn mượt mà
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});