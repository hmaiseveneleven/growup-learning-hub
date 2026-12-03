# Giao lộ trình và theo dõi tiến độ

Sau bản cập nhật tiếp theo, `isp.cjs` và `isp-groups.cjs` nằm trong `server/services/`; giao diện nhóm nằm trong `src/features/users/isp-groups-ui.js`. Các lệnh chạy/test và endpoint trong tài liệu này được giữ nguyên. Xem [cấu trúc hiện hành](LEARNING-EXPERIENCE.md).

## Đối chiếu source ban đầu

Đã đọc README, ISP-HANDOVER, ISP-UPDATE-18 và backend/giao diện/test ISP trước khi sửa. Backend có hồ sơ nhân sự (campus, department, title, joinDate), lộ trình có phiên bản nội dung riêng trong từng lượt giao, chống giao trùng theo người + lộ trình, hoạt động học/điểm/timeline, phân quyền và SQLite lưu state. Các chức năng này có triển khai thực và được kiểm thử qua API; không chỉ là dữ liệu hiển thị mẫu.

Giao thủ công và quy tắc tự động đã có giao diện/API, nhưng chưa có giao một lần theo nhiều nhóm HOẶC, cảnh báo người đã được giao và hồ sơ thiếu dữ liệu. Báo cáo cũ có danh sách/filter/timeline, thiếu tìm kiếm, tổng lộ trình theo người, thanh tiến độ và chi tiết điểm/lộ trình trong cùng cửa sổ. Mẫu ISP-DATA-SCHOOL-18 là dữ liệu mẫu có bài học, đáp án và lượt giao thực, không phải dashboard trạng thái giả.

## Đã bổ sung

- Giao một lần: điều kiện trong nhóm VÀ, giữa các nhóm HOẶC; cơ sở, phòng ban, vị trí, khoảng thâm niên tháng. Không có ngày vào làm hợp lệ thì không khớp tiêu chí thâm niên, kể cả tối đa 0 tháng. Thâm niên dùng cùng quy ước tháng trung bình 2.629.800.000 ms đang có trong backend.
- API `POST /api/isp/admin/group-preview` và `group-assign`, chỉ Admin. Preview trả người phù hợp duy nhất, số đã giao, số sẽ giao và người thiếu dữ liệu không khớp nhóm nào. Commit tính lại trên dữ liệu hiện tại, loại trùng và chỉ thêm lượt giao mới; không đổi hạn/nội dung/tiến độ lượt cũ. Người đã giao vẫn hiển thị trong preview. Đổi điều kiện trên giao diện yêu cầu xem trước lại.
- Bắt buộc chọn lộ trình đã xuất bản, ít nhất một điều kiện mỗi nhóm, hạn chung là ngày hợp lệ khi giao. Không khớp hoặc tất cả đã giao thì báo rõ và không ghi thêm lượt giao. Giới hạn 30 nhóm cho mỗi yêu cầu.
- Dashboard mỗi dòng là một người + lộ trình, có cơ sở/phòng ban, tổng hoàn thành/được giao của người đó, thanh tiến độ, trạng thái học, hạn và cờ quá hạn. Tìm tên/email không phân biệt hoa thường, kết hợp lọc cơ sở, phòng ban, lộ trình, trạng thái hoặc quá hạn.
- Chi tiết học viên: mọi lộ trình được giao, hạn/thời gian bắt đầu/hoàn thành thực tế, điểm đã lưu, timeline thực. Thiếu dữ liệu thì thông báo chưa ghi nhận; không tạo điểm/timeline giả.

## Công thức và lưu trữ

`isp.cjs:summary()` là nơi tập trung công thức: số hoạt động **bắt buộc** có ID trong `done` / tổng số hoạt động bắt buộc, làm tròn phần trăm. Bài tùy chọn không làm tăng mẫu số. Mẫu 18 bài có 17 bài bắt buộc: 1 bài hoàn thành = 6%, 17 bài = 100%. Lộ trình không có hoạt động bắt buộc hiện trả 0% và không tự hoàn thành, theo hành vi backend sẵn có.

`learningStatus` là Chưa bắt đầu / Đang học / Đã hoàn thành, dựa trên `startedAt`, `done`, `completedAt`. `overdue` chỉ đúng nếu chưa hoàn thành và qua 23:59:59 múi giờ Việt Nam của ngày hạn. Giữ trường `status` cũ để tương thích các chức năng hiện hữu. Hoàn thành muộn giữ nguyên hạn và `completedAt`, không còn cờ quá hạn. Tổng theo người lấy tất cả lượt giao được phép xem, không thay đổi khi lọc bảng.

Tận dụng server tuần tự hóa yêu cầu và SQLite hiện có; không tạo database mới cho ứng dụng, không chuyển cấu trúc hay seed lại dữ liệu thật. Luồng thông báo/email sẵn có của thao tác giao vẫn được gọi như trước; không mở rộng các chức năng này.

## File thay đổi

- `isp.cjs`: tích hợp API nhóm, tách trạng thái học/cờ quá hạn; kiểm tra và loại trùng danh sách giao thủ công trước khi ghi.
- `isp-groups.cjs`: kiểm tra dữ liệu và lọc/giao một lần theo nhóm.
- `isp-groups-ui.js`: form nhóm, preview/xác nhận, dashboard và chi tiết học viên.
- `index.html`: tải giao diện mới sau các script ISP hiện có.
- `package.json`: thêm syntax check và test mới.
- `test-groups.cjs`, `test-groups-ui.cjs`: API/SQLite và logic/template giao diện.
- `README.md`, `docs/ISP-GROUPS.md`: hướng dẫn và báo cáo.

## Dữ liệu và kết quả kiểm thử

`test-groups.cjs` tạo SQLite tạm riêng trong thư mục hệ thống, gồm `groups-0@test.invalid` (Admin), `groups-1` đến `groups-4@test.invalid` (học viên). Có cơ sở Phạm Hùng và Trương Công Định; một người thiếu hồ sơ; ba nhóm có người khớp trùng. Mật khẩu ngẫu nhiên trong mỗi lần chạy, không in ra hoặc thay mật khẩu tài khoản thật. Không thể dùng các tài khoản này đăng nhập database ứng dụng thật.

Kiểm thử qua HTTP server thật: đăng nhập Admin/học viên; VÀ/HOẶC, loại trùng, hồ sơ thiếu, lộ trình/nhóm/hạn không hợp lệ, không có người khớp, đã giao thì giữ hạn cũ; học viên thấy lượt giao; access/complete/submit theo bài ISP mẫu, tiến độ 6% và 100%, các trạng thái chưa bắt đầu/đang học/hoàn thành; quá hạn và hoàn thành sau hạn; tổng hoàn thành 1/2 lộ trình; dừng và khởi động server lại vẫn giữ toàn bộ snapshot SQLite. Các thao tác học ghi điểm và lịch sử bằng backend hiện có.

Kiểm thử template/logic giao diện: form nhóm, escape hồ sơ, thanh tiến độ, tổng theo người, tìm email không phân biệt hoa thường, lọc kết hợp, lọc quá hạn loại người đã hoàn thành, chi tiết có thời gian thật và thông báo khi chưa có điểm/timeline. Đây không phải kiểm thử click trên trình duyệt.

Đã chạy đạt `npm.cmd run check`, `npm.cmd test` (bao gồm test ISP/backend, mẫu 18 bài, UI hiện có, form đăng nhập và hai test mới). Không seed hay cập nhật dữ liệu thật để giả lập trạng thái học.

## Chạy và thử bằng tài khoản ứng dụng hiện có

1. Cài Node.js 22.13+, chạy `npm.cmd start` hoặc `node server.cjs`, mở http://localhost:3000. Nếu dùng `.env`, chạy `node --env-file=.env server.cjs`.
2. Đăng nhập Admin hiện có. Trong Đào tạo nội bộ ISP, kiểm tra hồ sơ nhân sự đã có cơ sở/phòng ban/vị trí/ngày vào làm. Có thể sửa bằng chức năng hồ sơ đã có; việc sửa vẫn dùng quy tắc tự động hiện hữu nếu đã cấu hình.
3. Trong Giao lộ trình theo nhóm nhân sự, chọn lộ trình xuất bản, hạn chung; chọn Phạm Hùng VÀ Giáo viên, thêm nhóm HOẶC Trương Công Định VÀ Giáo viên. Chỉ chọn giá trị có thật trong hồ sơ. Xem trước; kiểm tra cột/nhãn đã giao và phần hồ sơ thiếu trước khi xác nhận. Nếu mẫu ISP đã giao cho toàn bộ người phù hợp, hệ thống giữ nguyên các lượt cũ; dùng test tạm để kiểm tra giao mới mà không sửa tiến độ thật.
4. Đăng nhập học viên, mở Lộ trình được giao, bắt đầu bài và xác nhận đọc/nộp bài. Đăng nhập lại Admin, mở Báo cáo học tập để tìm/lọc và bấm tên hoặc Xem chi tiết.
5. Có thể chạy `node test-groups.cjs` và `node test-groups-ui.cjs` để tái hiện toàn bộ dữ liệu thử mà không tác động database thật.

## Giới hạn và phần tiếp theo

Chưa kiểm thử trực quan trên trình duyệt do môi trường không có trình duyệt điều khiển được; chưa xác nhận bố cục desktop/mobile hoặc thao tác click UI thật. Chỉ kiểm thử giao diện bằng template/logic và backend bằng HTTP. Các nhóm chỉ dùng cho lần giao, chưa lưu thành nhóm có tên hoặc quy tắc giao tự động mới. Danh sách được tính lại lúc xác nhận nên có thể thay đổi nếu hồ sơ được sửa sau preview; người đã được giao trong thời gian đó được bỏ qua an toàn. Chưa mở rộng email, thông báo, chứng nhận, EXP, dạng câu hỏi hay tự động giao nhân sự mới. Không thay đổi lịch sử cũ để suy diễn các mốc chưa được ghi nhận.
