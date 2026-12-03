# GrowUp Learning Hub

## Bản cập nhật trải nghiệm học và cấu trúc source

Frontend hiện nằm trong `src/`, backend trong `server/`; giữ JavaScript thuần, Node.js và SQLite. Đã bổ sung câu sắp xếp bằng kéo thả/nút lên xuống, ảnh bìa, giới thiệu từng khóa, hành trình nhiều khóa, thông báo đã đọc và popup danh hiệu từ sự kiện thật. Xem [báo cáo và hướng dẫn kiểm tra](docs/LEARNING-EXPERIENCE.md).

Chạy ứng dụng hiện có: `npm.cmd start`. Chạy demo **tách riêng dữ liệu thật**: `npm.cmd run demo`, mở http://localhost:3001. Tài khoản demo, cách thử và giới hạn QA được ghi trong báo cáo. `npm.cmd run check` và `npm.cmd test` kiểm tra cả source sau khi di chuyển. Các phần tài liệu prototype bên dưới là thông tin lịch sử; cấu trúc và hành vi hiện hành xem báo cáo mới.

## Giao lộ trình theo nhóm và theo dõi tiến độ

Admin mở **Đào tạo nội bộ ISP → Giao lộ trình theo nhóm nhân sự** để chọn lộ trình, hạn chung và các nhóm lọc VÀ/HOẶC, xem trước rồi xác nhận giao. Mở **Báo cáo học tập** để tìm kiếm, lọc và xem chi tiết học viên. Xem [hướng dẫn và kết quả kiểm thử](docs/ISP-GROUPS.md).

Đã bổ sung đào tạo nội bộ ISP trên backend hiện có. Xem [hướng dẫn và bàn giao ISP](docs/ISP-HANDOVER.md) để chạy, phân bổ lộ trình, cấu hình SQLite/email và kiểm tra. Yêu cầu Node.js 22.13+; `npm test` chạy kiểm tra backend và template.

﻿## Mẫu ISP 18 bài

Lộ trình `ISP-DATA-SCHOOL-18`: 3 khóa, 6 module, 18 bài; 133 phút, 17 bài bắt buộc và 1 tự luận tùy chọn. Xem [bàn giao cập nhật](docs/ISP-UPDATE-18.md) để biết tài khoản, cách đăng nhập, seed lại, cấu hình và kết quả kiểm tra.

Dừng server, chạy `.\node.exe seed-isp.cjs` để seed lại; sau đó `.\node.exe server.cjs`. Admin có thể seed từ trang ISP khi server đang chạy. `npm test` kiểm tra backend và logic/template; chưa có QA trực quan vì công cụ browser/Windows không khả dụng.

## Tài liệu prototype trước khi bổ sung ISP

Internal learning hub prototype using plain HTML/CSS/JavaScript and a local Node.js server. No npm dependencies are required.

## Run in Windows / VS Code

1. Install Node.js 22.13 or newer.
2. Open this folder in VS Code.
3. From the integrated PowerShell terminal run `npm.cmd start` (or `node server.cjs`).
4. Open http://localhost:3000. Stop the server with Ctrl+C.
5. Check syntax with `npm.cmd run check`.

If port 3000 is occupied: `$env:PORT=3001; node server.cjs`, then open http://localhost:3001. Set a long random `SESSION_SECRET` before sharing the local server. `.env.example` documents variables; Node's built-in server does not load `.env` automatically. To enable course authoring with AI, set `OPENAI_API_KEY` in the server environment and optionally `OPENAI_MODEL` (default `gpt-6-astra`). The key stays on the server. AI requests send the Admin-provided source text and course context to OpenAI. Leave the key unset to disable AI; manual authoring continues to work.

Register the first account. While it is the only account, visit **Hướng dẫn & hỗ trợ → Thiết lập admin đầu tiên**. Later registrations receive the learner role. Admins can manage roles. Passwords use salted scrypt hashes and the session is an HTTP-only cookie.

## Course authoring

The admin flow has five steps: **Nguồn nội dung → Khung khóa học → Soạn bài → Kiểm tra & thiết lập → Phát hành**. Manual drafting is available. With an API key configured, AI proposes a structured outline first; the Admin reviews it, then AI generates one activity per stage. Stage failures can be retried independently. Drafts autosave to the local server, and new AI output is kept as a reviewable proposal when a stage changes during generation.

The editor offers reading, HTTPS video, single/multiple choice, scenario choice, open practice, and pre/post assessment activities. Preview mode does not save learner progress or EXP. Publishing and assignment are separate choices in the final step. Publish happens immediately; scheduled publishing is not offered.

AI uses the Responses API with JSON Schema structured output and server-side validation. Requests are limited to 12 per admin per hour. AI output remains a draft and requires Admin review. The source is treated as reference data, not instructions; unsupported company rules, numbers, or requirements should be flagged as assumptions. Only TXT extraction works in the browser. PDF, DOCX, PPTX and OCR are not supported. Classification, ordering, graph branching and resource allocation templates are not exposed because their authoring and learner execution flows are not implemented yet.

When editing a published course, the published version remains available while a new draft is edited. Republishing stores the old version and sends new starts to the latest version. A learner with progress on an earlier version continues on that version. An assigned learner who has not started uses the latest published version. Historical scores and EXP remain associated with their earlier version.

## Data and security scope

User data and drafts are stored in `data/app.json`, which the static server blocks from direct URL access. Back up this file privately. Demo courses are embedded in `app.js` and remain separate from learner progress. Learner API writes are limited to their own progress, attempts, submissions, and questions. Admin endpoints check the server-side role.

The existing course scoring and EXP award calculations still run in browser code, while the server stores learner state by account. This is a local prototype, not a production assessment service. Assignment targeting, retry rules, stage gates, branching simulations, and broader report aggregation need more implementation. The server binds to `127.0.0.1`; do not expose it publicly without production storage, TLS, rate limiting, backups, and security review.
