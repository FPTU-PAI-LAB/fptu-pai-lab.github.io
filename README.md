# FPTU Physical AI Lab

Official website of FPTU Physical AI Lab (PAI Lab), FPT University, Vietnam.

## Xem thử và đăng trang

- Chạy `python -m http.server 8000` trong thư mục chứa index.html và mở http://localhost:8000/ hoặc dùng Live Server trong VS Code. Trang đọc members.json qua HTTP.
- Đưa mã lên nhánh main. Trong Settings → Pages chọn Deploy from a branch → main → / (root).
- Địa chỉ dự kiến https://fptu-pai-lab.github.io/ sau khi GitHub Pages triển khai thành công.

## Quản lý thành viên

Trang chỉ hiển thị thông tin. Chủ website chỉnh trực tiếp members.json và đặt ảnh công khai trong assets/portraits. Ví dụ trường "photo" có giá trị "assets/portraits/dinh-cuong-hoang.jpg". Danh bạ gồm Lab Leaders và Students. Chỉ thêm sinh viên khi có ảnh chân dung. Thứ tự trong mỗi nhóm theo thứ tự của members.json.

Kiểm tra trang qua Live Server trước khi đẩy lên main. Chỉ cấp quyền ghi kho mã cho chủ website. Không đưa hồ sơ cá nhân, giấy tờ hoặc CV gốc vào repo.

## Nội dung

- index.html hiển thị một tin nổi bật trong khối figure.latest. Khi thay tin, cập nhật ảnh, ngày, tiêu đề và cả hai liên kết tới đúng ID trong news.html.
- news.html chứa toàn bộ tin. Thêm bài mới ở đầu danh sách với ID riêng. videos.html chứa các video YouTube.
- Khi thay menu, cập nhật cả ba tệp HTML. navigation.js xử lý menu điện thoại và chuyển hướng các liên kết cũ.
- people.js đọc members.json và hiển thị danh bạ theo nhóm.
- assets/mark.svg là logo đề xuất. papers.js chứa danh sách bài báo theo năm và liên kết DOI.
- Hồ sơ ban đầu dựa trên CV tháng 7/2026, [trang cá nhân](https://hoangcuongbk80.github.io/) và [luận án](https://oru.diva-portal.org/smash/get/diva2%3A1605796/FULLTEXT01.pdf). Hai sơ đồ human2robot do lab cung cấp. Kiểm tra quyền công bố ảnh trước khi đưa lên repo công khai. Không đưa CV gốc vào repo.

