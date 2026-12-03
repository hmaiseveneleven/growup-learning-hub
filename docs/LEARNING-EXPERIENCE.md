# GrowUp — cập nhật trải nghiệm học

## Sửa lỗi đăng nhập demo

Đã sửa lỗi trang tổng quan tham chiếu cố định khóa `communication`, vốn không nằm trong bộ khóa ISP của demo. API đăng nhập thành công nhưng render trang chủ lỗi, trước đây bị bắt chung như lỗi xác thực rồi đưa về form đăng nhập. Nút hành trình nay lấy trạng thái từ lộ trình được giao; đăng nhập từ `#login` chuyển về `#home`, lỗi render không còn tự xóa phiên đăng nhập. `test-demo-login.cjs` kiểm thử handler submit, cookie, initApp và render trang chủ cho Admin/cả ba học viên từ hai route bằng HTTP thật và DOM mô phỏng. Nếu tab đang mở bản cũ, tải lại bằng Ctrl+F5 tại http://localhost:3001.

## Đã có và phần thay đổi

Đã đọc README, ISP-HANDOVER, ISP-UPDATE-18, ISP-GROUPS cùng code frontend/backend/test liên quan trước khi triển khai. Giữ công nghệ HTML/CSS/JavaScript thuần, Node.js, SQLite, font/màu sắc GrowUp và dữ liệu hiện có.

| Chức năng | Có sẵn | Hoàn thiện lần này |
|---|---|---|
| Sắp xếp | Backend kiểm tra hoán vị và chấm phần trăm vị trí đúng; UI dùng dropdown | Danh sách thẻ, kéo bằng pointer cho chuột/cảm ứng, nút lên/xuống dùng được bằng bàn phím; lưu thứ tự đang làm theo người/lượt giao/bài; báo số vị trí đúng và cho nộp lại |
| Thẻ khóa học | Thẻ, màu và SVG minh họa trong code | Ảnh bìa tỷ lệ 16:9, fallback nội bộ khi thiếu/lỗi, mô tả ảnh; thẻ flex cùng chiều cao theo hàng, nút ở đáy; catalog của học viên lấy đúng từng khóa trong các lộ trình được giao |
| Ảnh/giới thiệu biên soạn | Mô tả, mục tiêu, thời lượng đã có trong trình soạn | Admin tải PNG/JPEG/WebP tối đa 2 MB và sửa alt; lưu file trên máy chủ, URL vào nháp/khóa qua cơ chế lưu hiện có; không tạo thời lượng/mục tiêu khi dữ liệu thiếu |
| Nhiều lộ trình | Lượt giao đã tách theo người + lộ trình; chống trùng | Kiểm thử lại bằng hai lộ trình dùng chung nội dung, vẫn giữ tiến độ/hạn độc lập; khi khóa xuất hiện ở nhiều lộ trình, mở đúng lượt giao hoặc cho chọn lộ trình |
| Nhiều khóa | Nội dung snapshot theo lượt giao, điều kiện bài trước đã có | Trang tổng quan lộ trình, tiến độ/tổng khóa hoàn thành, trạng thái từng khóa; màn giới thiệu riêng và bắt đầu/tiếp tục/xem lại; backend kiểm tra khóa trước khi access/complete/submit/lưu thứ tự |
| Tiến độ | Từ danh sách bài bắt buộc đã hoàn thành | Mốc hành trình, tick/khóa/chặng hiện tại, lời động viên từ số liệu thật, chuyển động khi % đổi; tôn trọng reduced motion |
| Thông báo | Đã có bản ghi khi giao bài và đạt danh hiệu | API riêng theo tài khoản, click đọc từng dòng, nền xanh/chấm đỏ cho chưa đọc, nền trắng cho đã đọc, chuông đếm, mới nhất trước, giờ Việt Nam, đích lộ trình/thành tích khi có; thông báo hoàn thành từ sự kiện hoàn thành thật |
| Danh hiệu | Khởi đầu, Thực chiến, Bền bỉ; ledger/award chống lặp | Popup từ chính thông báo danh hiệu đã đạt, lưu xác nhận đã hiển thị; người quay lại vẫn nhận thông báo, popup đã xem không lặp sau reload/login |

Không thêm hệ thống điểm, EXP, thông báo hay tiến độ song song. Điểm câu sắp xếp vẫn là `round(số vị trí đúng / tổng bước * 100)`; không cộng vì tốc độ. Tiến độ lộ trình vẫn là số **bài bắt buộc** đã hoàn thành / tổng bài bắt buộc. Công thức được tập trung trong `server/services/journey.cjs`, không đổi ý nghĩa dữ liệu hay mẫu số. Hệ thống EXP và chống trao lại theo khóa/hoạt động vẫn dùng ledger cũ, kể cả khi nội dung xuất hiện ở hai lộ trình.

## Cấu trúc source

```text
index.html
server.cjs                       # entry CLI ổn định, gọi server/index.cjs
src/
  assets/images/course-default.svg
  assets/styles/base.css         # style.css cũ
  assets/styles/journey.css      # các quy tắc giao diện mới
  components/ordering.js         # hoán vị, pointer, bàn phím, lưu thứ tự
  features/
    learning/isp-experience.js    # lớp tương tác/biên soạn cũ
    learning/covers.js           # ảnh bìa và biên soạn ảnh
    pathways/isp-ui.js           # giao diện ISP cũ
    pathways/journey.js          # tổng quan, giới thiệu, khóa/chặng/catalog
    users/isp-groups-ui.js        # giao nhóm và dashboard đã bổ sung trước
    notifications/notifications.js
  pages/app.js                   # bundle prototype cũ
  utils/format.js                # định dạng ngày giờ Việt Nam
server/
  index.cjs                      # HTTP/API, session, SQLite, AI hiện hữu
  static.cjs                     # danh sách file công khai, alias đường dẫn cũ
  services/
    isp.cjs, answers.cjs, auth.cjs, isp-demo.cjs, isp-groups.cjs
    journey.cjs, notifications.cjs, covers.cjs
scripts/check.cjs                 # syntax check đệ quy
scripts/demo.cjs                  # demo riêng, khởi tạo chỉ khi DB demo trống
seed-isp.cjs                      # CLI cũ, import được cập nhật
test-*.cjs                       # giữ entry test cũ và bổ sung test journey
data/                            # giữ nguyên vị trí, không đưa lên Git
docs/
```

Đã di chuyển `app.js`, `style.css`, ba script ISP/UI và các service backend khỏi root; cập nhật index, import, lệnh check, seed CLI và test. Backend giữ các endpoint cũ; URL asset cũ có redirect tương thích. Danh sách public tường minh sửa cả lỗi script nhóm trước đây chưa được static server cho phép tải. Không công khai thư mục server hoặc data. Ảnh tải lên phục vụ qua `/media/covers/<uuid>.<type>` được kiểm tra tên và định dạng.

Phần tách bên trong `pages/app.js` và router/SQLite trong `server/index.cjs` được giữ có kiểm soát: prototype dùng nhiều biến/hàm toàn cục và thứ tự override, tách toàn bộ ngay sẽ tăng rủi ro làm hỏng biên soạn/AI. Không tạo thư mục hooks/store/layout rỗng hoặc đổi framework để đủ hình thức. Các feature mới đã có file riêng và toàn bộ script được kiểm thử theo đúng thứ tự index.

## Dữ liệu tương thích và lưu bền vững

- Không seed, đặt lại mật khẩu hoặc sửa tiến độ tài khoản thật. SQLite thực vẫn mặc định `data/growup.sqlite`; `DATABASE_FILE` và `.env` vẫn dùng như trước. JSON gốc không bị ghi đè.
- Thêm trường tùy chọn trong JSON state hiện có: `assignment.lastLessons`, `lastLessonId`, `orderDrafts`; `notification.kind`, `assignmentId`, `badgeId`, `readAt`, `popupSeenAt`. Dữ liệu cũ thiếu trường vẫn đọc được. Không đổi schema SQLite hoặc ID các bản ghi cũ.
- Thông báo cũ không có `readAt` được coi là chưa đọc. Thông báo danh hiệu cũ được nhận diện bằng tên danh hiệu khớp bản ghi thật; không suy diễn thành tích mới. Không tạo lại thông báo hoàn thành cho lịch sử cũ.
- Popup xác nhận đã hiển thị được ghi riêng với đã đọc; chỉ mở trang không đánh dấu thông báo đã đọc. Popup xuất hiện sau khi lưu xác nhận thành công, tránh lặp sai sau reload; nếu đóng tab đúng lúc lưu thành công nhưng trước khi modal vẽ thì thông báo/thành tích vẫn còn, popup có thể không xuất hiện lại.
- Ảnh tải lên mặc định `data/covers/`; sao lưu cả thư mục này cùng SQLite. Có thể đặt `COVERS_DIRECTORY` để dùng thư mục riêng; demo/test đã tách ảnh riêng. Ảnh upload chưa được gắn vào nháp, hoặc ảnh cũ được thay, có thể còn trong thư mục; chưa bổ sung dọn ảnh tự động để tránh xóa ảnh đang được snapshot tham chiếu.
- Nháp thứ tự tự lưu khi đổi thứ tự; nếu mạng lỗi, UI báo chưa lưu và vẫn giữ thứ tự trong phiên. Đóng ngay khi request chưa hoàn tất có thể mất thay đổi cuối; `keepalive` hỗ trợ gửi khi rời trang. Nộp bài luôn kiểm tra và lưu hoán vị thật ở backend.
- Màn giới thiệu dùng tên, mô tả, goal, minutes có thật trong snapshot. Không có mục tiêu/thời lượng thì ẩn mục tương ứng. Ảnh có thể dùng metadata của khóa hiện tại làm fallback mà không đổi bài học/điểm trong snapshot đã giao.

## Danh hiệu và giả định

Giữ đúng ba danh hiệu sẵn có, mỗi loại một lần cho mỗi tài khoản:

| Danh hiệu | Điều kiện hiện có |
|---|---|
| Khởi đầu | Hoàn thành hoạt động đầu tiên, bài chấm tự động phải đạt |
| Thực chiến | Hoàn thành đạt một hoạt động tình huống |
| Bền bỉ | Có ba khóa học khác nhau được ghi nhận hoàn thành trong ledger |

Không thêm danh hiệu chuỗi ngày, dậy sớm, tốc độ, thảo luận hoặc hỗ trợ người khác vì chưa có dữ liệu/quy tắc đủ rõ. Không thêm ngưỡng demo mới cho điểm/EXP/danh hiệu. Các ngưỡng điểm và EXP tiếp tục lấy cấu hình ISP hiện có; không phải quy định đào tạo chính thức của trường.

## Kiểm thử đã chạy

`npm.cmd run check` và `npm.cmd test` đều đạt. Không có bước build hoặc dependency mới. Các nhóm kiểm thử:

1. Hồi quy hiện có: phân quyền, seed an toàn trong DB tạm, 18 bài và các dạng câu hỏi, quiz fail/pass, tiến độ/EXP/danh hiệu/chứng nhận, logout/session, form đăng nhập, preview, giao nhóm VÀ/HOẶC và dashboard.
2. `test-journey.cjs`: HTTP server thật + SQLite tạm; đăng nhập Admin/học viên, hai lộ trình độc lập, ba khóa tuần tự, gọi thẳng API khóa sau bị từ chối, ordering thiếu/trùng bị từ chối, nộp sai 0 điểm rồi nộp đúng, lưu nháp thứ tự/kết quả, ba danh hiệu thật không lặp, đọc chỉ một thông báo và không đọc được của người khác, xác nhận popup, giữ read/seen sau login/restart; upload/đọc/giữ cover URL sau restart; mọi JS/CSS/SVG trong index tải được; server/data vẫn bị chặn.
3. `test-journey-ui.cjs`: tải tất cả script production theo đúng index trong VM; tổng quan ba khóa, màn giới thiệu/catalog, hoán vị bằng handler pointer và nút, không thiếu/trùng bước, khôi phục draft, markup read/unread, giờ Việt Nam, popup ghi nhận đúng một lần. Kiểm tra có CSS cho responsive/reduced motion/thẻ flex. Đây là mô phỏng DOM, không phải browser.
4. `scripts/demo.cjs --prepare-only`: đã tạo demo riêng hợp lệ, gồm ba khóa và hai lộ trình/người, tiến độ/danh hiệu được tạo qua chính `isp.action` với đáp án mẫu, không gán phần trăm hiển thị giả. Chạy lại không seed đè state demo.

**Chưa QA trực quan:** công cụ trả inventory apps/browsers rỗng. Chưa trực tiếp kéo bằng chuột/cảm ứng trên trình duyệt, chưa chụp desktop/mobile, chưa xác nhận hình học thẻ, mức độ mượt animation hoặc tải ảnh qua thao tác chọn file UI thật. HTTP, handler, markup và CSS test không thay thế các kiểm tra đó. Không có lỗi test còn mở; QA trực quan là phần còn cần thực hiện.

## Chạy ứng dụng và tự kiểm tra

Ứng dụng dữ liệu hiện có: cài Node.js 22.13+, chạy `npm.cmd start`, mở http://localhost:3000. Nếu dùng `.env`, chạy `node --env-file=.env server.cjs`. Không chạy seed cho dữ liệu thật để thử tính năng.

Demo riêng: `npm.cmd run demo`, mở http://localhost:3001. Có thể đặt `DEMO_PORT` nếu cổng bận. Demo dùng `data/demo-journey.sqlite`, ảnh trong `data/demo-covers/`, email chỉ ghi log test. Tất cả tài khoản demo dùng mật khẩu **`GrowUp-Demo-2026!`**, chỉ áp dụng database demo:

- `admin@demo.invalid`: Admin.
- `learner1@demo.invalid`: chưa bắt đầu, hai lộ trình.
- `learner2@demo.invalid`: đã học hai bài đầu của lộ trình thứ nhất, lộ trình thứ hai chưa bắt đầu.
- `learner3@demo.invalid`: hoàn thành lộ trình thứ nhất với ba danh hiệu thật, lộ trình thứ hai chưa bắt đầu.

Trạng thái trên là lúc khởi tạo lần đầu. Chạy lại giữ các thao tác đã làm trong demo.

1. Đăng nhập learner1, mở **Lộ trình được giao**, chọn lộ trình → kiểm tra ba khóa, khóa 2/3 bị khóa; mở giới thiệu khóa 1 → Bắt đầu học. Học xong khóa trước mới mở khóa sau. Quay lại lộ trình thứ hai để kiểm tra tiến độ độc lập.
2. Với câu **Sắp xếp quy trình xác minh** ở khóa 2, kéo tay nắm hoặc dùng nút ↑/↓, nộp sai rồi đổi thứ tự nộp lại; rời bài và quay lại hoặc reload để kiểm tra draft. Tab tới các nút để thao tác bằng bàn phím. Trong demo, learner2 vẫn cần hoàn thành các bài còn lại khóa 1 trước khi mở khóa 2.
3. Mở **Kho khóa học**, thử tìm tên/lọc; kiểm tra các card có ảnh/default, tiêu đề dài và nút ở đáy. Thu nhỏ cửa sổ hoặc dùng thiết bị thật để kiểm tra responsive. Khi khó kéo trên điện thoại, dùng ↑/↓.
4. Admin vào trình soạn khóa → bước nguồn/khung → tải ảnh bìa, nhập alt, lưu nháp/xuất bản. Mô tả và mục tiêu vẫn chỉnh ở Khung khóa học. Muốn thay nội dung trong lộ trình chưa giao, dùng cơ chế cập nhật nội dung lộ trình hiện có; lượt đã giao giữ snapshot bài cũ.
5. Đăng nhập learner3 lần đầu để thấy popup danh hiệu thật; đóng và reload, popup đã xem không hiện lại. Mở **Thông báo**, kiểm tra chuông/chấm đỏ, chỉ click một dòng rồi đăng nhập lại; các thông báo khác vẫn chưa đọc. Mục **Thành tích** dùng cùng dữ liệu đã có.
6. Admin mở **Báo cáo học tập**, kiểm tra tổng hoàn thành/được giao và chi tiết từng học viên; dừng rồi chạy lại demo để kiểm tra dữ liệu vẫn còn.

Các điểm cần QA tiếp: kéo thả cảm ứng thực, layout laptop/điện thoại, trải nghiệm focus sau thao tác, reduced motion và animation thực. Phần tách sâu các hàm toàn cục của prototype là bước tổ chức source tiếp theo, không cần đổi công nghệ.
