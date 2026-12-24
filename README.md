# FPTU Physical AI Lab

Official website of FPTU Physical AI Lab (PAI Lab), FPT University, Vietnam.

## Xem thử và đăng trang

- Chạy `python -m http.server 8000` trong thư mục chứa index.html và mở http://localhost:8000/ hoặc dùng Live Server trong VS Code. Trang đọc members.json qua HTTP.
- Đưa mã lên nhánh main. Trong Settings → Pages chọn Deploy from a branch → main → / (root). Bật Issues và Actions nếu chưa bật.
- Địa chỉ dự kiến https://fptu-pai-lab.github.io/ sau khi GitHub Pages triển khai thành công.

## Cập nhật thành viên

Gửi https://fptu-pai-lab.github.io/#update cho thành viên mới. Với thành viên hiện có, sao chép liên kết Update profile trên thẻ của họ. Ví dụ https://fptu-pai-lab.github.io/#update/dinh-cuong-hoang

1. Thành viên chọn đúng hồ sơ hoặc New profile, điền thông tin bằng tiếng Anh, chọn Lab Leaders, Researchers, Current Students hoặc Alumni. Khi tốt nghiệp, giữ nguyên hồ sơ và đổi nhóm.
2. Nếu thêm hoặc thay ảnh, chọn JPG, PNG hoặc WebP tối đa 5 MB, xem trước, chọn Copy photo & open GitHub to attach it. Dán ảnh vào cuối nội dung Issue bên dưới khối JSON (Ctrl+V hoặc Cmd+V). Nếu không dán được, kéo tệp portrait.png đã tải từ biểu mẫu vào Issue hoặc dùng nút đính kèm của GitHub. Nếu đã gửi thiếu ảnh, mở Issue cũ, chọn Edit ở nội dung đầu tiên để bổ sung ảnh và lưu lại. Đợi tải xong, kiểm tra ảnh rồi gửi Issue. Ảnh đã tải lên repo công khai có thể được truy cập ngay. Remove photo chỉ bỏ ảnh khỏi hồ sơ sau khi duyệt, không xóa tệp trên GitHub. Nếu không đổi ảnh, chọn Continue to GitHub, đăng nhập và gửi Issue. Nội dung Issue có thể công khai ngay. Chỉ nhập dữ liệu được phép đăng. Nếu trình duyệt làm mất nội dung khi đăng nhập, quay lại biểu mẫu và gửi lại.
3. Quản trị viên xác minh người gửi, vai trò, ID và liên kết. Sao chép phần JSON trong Issue, không kèm dấu bao khối mã. Trong Actions → Review member profile → Run workflow, chọn main, dán JSON. Khi photoAction là replace, kiểm tra ảnh, sao chép URL gốc dạng https://github.com/user-attachments/assets/… từ nội dung Markdown của Issue vào ô photo. Không dùng URL chuyển hướng tạm thời. Để trống ô photo khi giữ hoặc gỡ ảnh. Chạy workflow.
4. Mở liên kết trong Summary, kiểm tra thay đổi trong members.json, tạo pull request, merge rồi đóng Issue. Nếu có xung đột, đối chiếu với hồ sơ mới nhất. Workflow cần quyền ghi nội dung để tạo nhánh. Có thể sửa members.json trực tiếp qua pull request nếu tổ chức tắt Actions hoặc hai người trùng tên.
5. ID phải duy nhất, giữ ổn định để liên kết cũ còn dùng được. Người có link chỉ gửi đề xuất, không có quyền tự ghi lên website.

## Nội dung

- index.html chứa dự án, công bố chọn lọc và liên hệ. Thay ảnh dự án trong assets, giữ nguyên chữ hoa của .PNG.
- people.js hiển thị danh bạ và tạo yêu cầu GitHub. Khi chuyển repo, thay URL đích trong tệp này.
- assets/mark.svg là logo đề xuất. papers.js chứa dữ liệu công bố, bộ lọc và mã xuất BibTeX.
- Hồ sơ ban đầu dựa trên CV tháng 7/2026, [trang cá nhân](https://hoangcuongbk80.github.io/) và [luận án](https://oru.diva-portal.org/smash/get/diva2%3A1605796/FULLTEXT01.pdf). Hai sơ đồ human2robot do lab cung cấp. Kiểm tra quyền công bố ảnh trước khi đưa lên repo công khai. Không đưa CV gốc vào repo.

