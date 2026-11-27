# GrowUp ISP · Bàn giao mẫu 18 bài

## Database đã cấu hình

Đã chỉnh trực tiếp project, giữ bố cục và component GrowUp. Seed chạy hai lần trên database hiện tại, vẫn đúng 5 tài khoản và 3 lượt giao, không trùng. Ba lượt giao mới có tiến độ 0%; lịch sử cũ được giữ.

**Mã lộ trình: `ISP-DATA-SCHOOL-18`** — **Tư duy dữ liệu cho giáo viên – Thực hành trong trường học**. Đã xuất bản, 3 khóa, 6 module, 18 bài, 133 phút. Có 17 bài bắt buộc và 1 tự luận tùy chọn. Hạn mẫu 14 ngày; ba lượt giao hiện tại có hạn **10/12/2026**. Seed lại giữ hạn cũ.

| Email | Vai trò | Đăng nhập |
|---|---|---|
| maitran.31231022920@st.ueh.edu.vn | Học viên | Liên kết thiết lập mật khẩu riêng |
| trhogmai07@gmail.com | Học viên | Giữ mật khẩu hiện có |
| intern.hethong@ispschools.edu.vn | Học viên | Liên kết thiết lập mật khẩu riêng |
| lyhalong79@gmail.com | Quản lý | Liên kết thiết lập mật khẩu riêng |
| mai409279@gmail.com | Admin | Giữ mật khẩu hiện có |

Project dùng email/mật khẩu nội bộ, không dùng Google Sign-In. Liên kết cho ba tài khoản mới nằm trong **`data/isp-setup-links.json`**. Mở đúng liên kết để tự chọn mật khẩu từ 10 ký tự, rồi đăng nhập bằng email. Không có mật khẩu dùng chung. Liên kết dùng một lần, hết hạn 72 giờ; file bị chặn qua HTTP và bỏ qua trong Git.

Admin đang đăng nhập có thể cấp liên kết mới trong **Đào tạo nội bộ ISP → Dữ liệu mẫu và thiết lập đăng nhập**. Cấp liên kết không thay mật khẩu hiện có; hoàn tất thiết lập mới đổi mật khẩu và thu hồi phiên cũ.

Cả ba học viên có quản lý phụ trách **lyhalong79@gmail.com**. Backend giới hạn Quản lý ở đúng học viên có `managerEmail` này, gồm báo cáo, timeline, bài làm và thành tích. Không có quyền sửa nội dung, giao bài, chấm tự luận hay đổi vai trò.

## Ba khóa và 18 bài

Tất cả bảng, học sinh và số liệu đều giả. Mỗi module có lý thuyết/ví dụ, thực hành và kiểm tra/tình huống.

| Khóa / module | Bài | Loại |
|---|---|---|
| ISP-DATA-01 · Đọc dữ liệu lớp học / 1.1 | 01. Dữ liệu gốc, chỉ số và nhận định | Bài đọc + bảng |
| 1.1 | 02. Tính tỷ lệ chuyên cần ngày đầu | Điền ngắn |
| 1.1 | 03. Chọn mẫu số đúng | Một đáp án |
| 1.2 | 04. Ô trống khác với vắng học | Bài đọc + ví dụ |
| 1.2 | 05. Những dòng cần kiểm tra | Nhiều đáp án + CSV |
| 1.2 | 06. Đúng hay sai: tỷ lệ đủ tuần | Đúng/sai |
| ISP-DATA-02 · Kiểm tra chất lượng dữ liệu / 2.1 | 07. Dòng trùng, giá trị trống và ngày | Bài đọc + bảng lỗi |
| 2.1 | 08. Ghép vấn đề với cách xử lý | Ghép cặp |
| 2.1 | 09. Phân loại lỗi ngày | Một đáp án |
| 2.2 | 10. Sổ tay và hệ thống chưa khớp | Bài đọc + bảng đối chiếu |
| 2.2 | 11. Sắp xếp quy trình xác minh | Sắp xếp |
| 2.2 | 12. Tình huống: hai nguồn lệch nhau | Tình huống |
| ISP-DATA-03 · Ra quyết định từ dữ liệu / 3.1 | 13. Xu hướng, quan sát và giả thuyết | Bài đọc + bảng tuần |
| 3.1 | 14. Tính tỷ lệ tuần thứ hai | Điền ngắn |
| 3.1 | 15. Chọn kết luận được dữ liệu hỗ trợ | Nhiều đáp án |
| 3.2 | 16. Từ quan sát đến kế hoạch kiểm chứng | Bài đọc + ví dụ đề xuất |
| 3.2 | 17. Viết đề xuất ngắn (tùy chọn) | Tự luận, chờ Admin chấm |
| 3.2 | 18. Tổng kết: quyết định có trách nhiệm | Tổng kết tự chấm |

ID bài: `ISP-DATA-SCHOOL-18-01` đến `-18`; ID khóa: `ISP-DATA-SCHOOL-18-C1`, `-C2`, `-C3`.

Đủ tám dạng câu hỏi trong soạn bài, xem trước, chơi thử và làm bài: một đáp án, nhiều đáp án, đúng/sai, điền ngắn, ghép cặp, sắp xếp, tình huống và tự luận. Ghép cặp/sắp xếp tính phần trăm vị trí đúng; một/nhiều đáp án chấm đúng toàn bộ đáp án. Điền ngắn chuẩn hóa khoảng trắng, hoa/thường, dấu phẩy thập phân. Câu tự chấm có đáp án và giải thích ở backend; không trả đáp án cho học viên. Tự luận có rubric 100 điểm, lưu từng lần nộp và chờ Admin chấm.

## Sử dụng qua giao diện

1. Admin soạn/sửa khóa trong **Quản trị đào tạo**. Bước **Soạn bài** có các dạng câu hỏi, rubric, bảng dữ liệu và CSV. Preview/chơi thử không gọi API học và không ghi kết quả.
2. **Đào tạo nội bộ ISP** quản lý lộ trình, giới thiệu, điểm đạt, hạn, phân bổ thủ công hoặc quy tắc. Có xem trước người khớp. Muốn cập nhật nội dung từ khóa vừa sửa, chọn **Cập nhật nội dung từ phiên bản khóa đã xuất bản mới nhất** khi sửa lộ trình.
3. Học viên vào **Lộ trình được giao** hoặc **Tiếp tục học**. Giới thiệu đọc được ngay; mỗi bài khóa có lý do. Đọc/video/tài liệu cần xác nhận hoàn thành, quiz cần đạt ngưỡng. Truy cập chỉ ghi timeline. CSV tải qua API có xác thực.
4. Admin chấm bài 17 trong **Bài tự luận chờ chấm** của trang ISP. Tự luận tùy chọn không chặn chứng nhận.
5. Admin/Quản lý mở **Báo cáo học tập → Timeline**; backend đã lọc phạm vi. Học viên xem huy hiệu, lịch sử EXP và chứng nhận trong **Thành tích của tôi**.

**Đăng xuất** có ở vùng tài khoản và menu mobile. Backend thu hồi phiên, kể cả phát lại cookie cũ. Giao diện xóa dữ liệu học, bản soạn và trạng thái tài khoản; Back/route Admin khi chưa đăng nhập hiện màn hình đăng nhập. Các tab cùng ứng dụng nhận tín hiệu đăng xuất.

Modal dùng vỏ bo góc **17px**, `overflow:hidden`; nội dung cuộn trong `.modal-scroll`. Nút đóng nằm ngoài vùng cuộn, có vùng bấm 38px. Vỏ giới hạn chiều cao theo viewport; nội dung dài vẫn có bài cuối trong vùng cuộn.

## EXP và chứng nhận

- Đọc/video/tài liệu: +10; đạt quiz/tình huống lần đầu: +20; hoàn thành khóa: +50; hoàn thành lộ trình: +100. Quiz không nhận thêm +10.
- Hoàn thành 17 bài bắt buộc: **6 × 10 + 11 × 20 + 3 × 50 + 100 = 530 EXP**. Tự luận chấm đạt thêm 20, thành 550 EXP; chưa tính EXP cũ.
- Khởi đầu: hoạt động đầu tiên; Thực chiến: đạt tình huống đầu tiên; Bền bỉ: ba khóa khác nhau. Mỗi danh hiệu chỉ một lần.
- Mỗi tài khoản/sự kiện/ID nội dung chỉ thưởng một lần; mỗi lượt giao chỉ một chứng nhận. Nộp lại/tải lại không nhân thưởng.
- Mặc định điểm đạt 70%, hạn 14 ngày, level 0/100/250/500 EXP. Admin chỉnh trong cấu hình ISP; từng hoạt động có thể có ngưỡng riêng. Lượt giao cũ giữ bản nội dung và điều kiện đã giao.
- Chứng nhận tải HTML độc lập, có mã và ngày; dùng In / lưu PDF trong trình duyệt. Chưa phải PDF máy chủ ký số.

## Chạy và seed lại

Yêu cầu Node.js 22.13+ có `node:sqlite`; `node.exe` đi kèm là 26.13.1. Không cần cài dependency mới.

```powershell
# Dừng server bằng Ctrl+C trước khi seed offline.
$env:MAIL_MODE='test'
.\node.exe seed-isp.cjs
.\node.exe server.cjs
```

Mở http://localhost:3000. Khi server đang chạy, dùng nút **Tạo / cập nhật mẫu 18 bài** của Admin để seed qua API, không chạy CLI đồng thời. Seed tra email và ID ổn định; giữ mật khẩu, lịch sử, EXP, lượt giao, hạn và nội dung đã sửa. CLI giữ link mật khẩu còn hiệu lực; cấp lại cho tài khoản chưa có mật khẩu khi link hết hạn/đã được thay.

| Biến | Cấu hình |
|---|---|
| PORT / HOST | 3000 / 127.0.0.1 mặc định |
| SESSION_SECRET | Chuỗi ngẫu nhiên dài khi hosting |
| DATABASE_FILE | `data/growup.sqlite` mặc định |
| APP_URL | URL dùng tạo link CLI; mặc định http://localhost:3000 |
| MAIL_MODE | `test` chỉ ghi nhật ký, kể cả có webhook |
| MAIL_WEBHOOK_URL / MAIL_WEBHOOK_TOKEN | Adapter email nhận POST JSON / Bearer token nếu cần |
| HR_EMAIL | CC HR bên cạnh quản lý khi nhắc quá hạn |
| REMINDER_INTERVAL_MS | Nhắc hạn mỗi 3600000 ms mặc định |

SQLite bật WAL, lưu riêng dữ liệu từng tài khoản. Bản thử chạy một tiến trình/một máy chủ, không nhiều worker/replica. Lần đầu nhập `data/app.json`; file JSON gốc không bị seed ghi đè. Dùng volume bền vững và SQLite backup khi hosting. `.env` không tự nạp: đặt biến trong môi trường hoặc dùng `node --env-file=.env server.cjs`. AI hiện có dùng `OPENAI_API_KEY` / `OPENAI_MODEL`; đào tạo không cần AI.

## Email thực tế và kiểm tra

**Chỉ kiểm tra bằng nhật ký; chưa gửi qua dịch vụ mail thật.** Ba email giao bài trên database hiện tại có trạng thái `test`.

Nhắc hạn gửi To học viên, CC **lyhalong79@gmail.com** và HR nếu cấu hình. Tác vụ chạy hàng giờ hoặc theo nút Admin; mỗi lượt giao quá hạn chỉ một bản nhắc. Không webhook/`MAIL_MODE=test`: trạng thái `test`. Chế độ thật có webhook: `pending` → `sent`/`failed`; adapter phải chống gửi lặp theo `Idempotency-Key`. Worker gửi kiểm tra mỗi 30 giây.

Admin có nút **Gửi email [TEST] cho quản lý**. Chỉ khi chủ động bấm mới tạo thư có nhãn `[TEST]`. Chưa cấu hình/chế độ test thì ghi nhật ký; chế độ thật có dịch vụ sẽ xếp hàng gửi tới quản lý.

```powershell
.\node.exe test-isp.cjs
.\node.exe test-school.cjs
.\node.exe test-ui.cjs
# Hoặc npm.cmd test
```

Đã qua kiểm tra backend: seed hai lần; ba học viên/18 bài; liên kết mật khẩu cá nhân dùng một lần; logout thu hồi cookie; quyền Admin/Quản lý/học viên; quản lý không thấy người ngoài phạm vi; đọc +10; trượt quiz không thưởng và khóa bài sau; đạt quiz tổng 30; đủ tám dạng câu; ba khóa/ba danh hiệu/một chứng nhận; 530 EXP; tự luận chờ chấm và nhận thêm 20 khi đạt; gửi lặp không trùng; CSV; nhắc hạn đúng To/CC/HR và không trùng; email `[TEST]` đúng người nhận.

Kiểm tra template/logic giao diện đã qua: soạn/làm bài các dạng câu; menu Quản lý; điểm truy cập đăng xuất; xóa dữ liệu và chặn render Admin khi chưa đăng nhập; preview có bài cuối và không đổi dữ liệu học. Báo cáo lưu tại **`data/isp-test-results.json`**, ghi rõ dùng SQLite tạm riêng; không hoàn thành hộ hoặc thay mật khẩu thật của các học viên trên database hiện tại.

**Chưa QA trực quan qua trình duyệt**: Browser Use trả browser/app rỗng; Computer Use báo `Computer Use native pipe is unavailable ... (os error 2)`. Chưa có ảnh desktop/mobile và chưa thể xác nhận bằng thao tác UI thật việc bo góc, cuộn cuối, đổi tài khoản và responsive. Kiểm tra template/CSS không thay thế kiểm tra trực quan; đây là phần còn chờ một trình duyệt điều khiển được.
