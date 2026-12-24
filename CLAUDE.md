# CLAUDE.md

Hướng dẫn cho Claude Code khi làm việc trong repo này. Phần giới thiệu dự án cho người đọc ở `README.md`.

## Dự án

**BITEXEDU JOURNAL** là tạp chí trực tuyến để giáo viên viết và chia sẻ bài về máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học. Luôn dùng tên này trong nội dung mới; tên repo vẫn là BITEX-Journal.

- **Chưa có mã nguồn**, nên chưa có lệnh build, lint, test. Khi xong T2.01 thì ghi các lệnh đó vào tệp này.
- Kế hoạch đã duyệt 23/12/2026. Việc đang làm, đang chờ, đang kẹt: xem `ROADMAP.md`, không ghi lại ở đây.
- Ra mắt cuối tháng 4/2027, đủ 9 phân hệ.

## Cách làm việc với An Yênnn

- Người phụ trách sản phẩm là **An Yênnn**. Luôn xưng hô bằng tên này và trả lời bằng tiếng Việt.
- **Mọi kết luận phải có căn cứ.** Kiểm tra trước khi kết luận; nguồn không thống nhất thì ghi rõ chỗ lệch.
- **Không tự suy diễn.** Thông tin chưa rõ thì hỏi lại.
- **Tách phần đã chốt với phần đề xuất.** Trong tài liệu dùng nhãn `[Chốt]`, `[Đề xuất]`, `[Mở]`. Chỉ ghi `[Chốt]` khi An Yênnn đã trả lời hoặc duyệt, kèm ngày.
- Duyệt kế hoạch **không** có nghĩa là duyệt các điểm `[Đề xuất]` trong đặc tả (khoảng 140 điểm, duyệt theo lô ở T0.02).
- Tệp xuất bản docx, xlsx, pptx dùng font **Arial**.

## Tài liệu và thứ tự ưu tiên

Khi các tài liệu khác nhau, **theo `docs/de-xuat-tong-quan.html`**, rồi sửa tài liệu bị lệch.

| Cần biết | Mở tệp |
|---|---|
| Mọi quyết định đã chốt (mục 1), câu hỏi mở (mục 14) | `docs/de-xuat-tong-quan.html` (**nguồn sự thật**) |
| Hành vi từng chức năng, quyền, máy trạng thái, kiểm thử chấp nhận | `docs/dac-ta-he-thong.md` |
| Người dùng, mục đích, chỉ số (chỉ ghi hành vi, không ghi cách cài đặt) | `docs/intent.md` |
| Module, 49 bảng, API, phân quyền, rủi ro, A1–A8 | `ARCHITECTURE.md` |
| Cách cài đặt giao diện, máy chủ | `docs/phan-tich-frontend.md`, `docs/phan-tich-backend.md` |
| Giai đoạn, task `Tx.yy`, tiêu chí hoàn thành | `docs/Plan.md` |
| Trạng thái 88 task | `ROADMAP.md` (nơi duy nhất ghi trạng thái) |
| Điều khoản đăng ký, bản nháp | `docs/dieu-khoan-dang-ky-v1.md` |
| Cây chuyên đề, 34 tỉnh thành, chương trình GDPT 2018 | `References/` |

**Mã dùng trong tài liệu:** CD Cổng đọc, TK Tài khoản, ST Studio, CA Khối CASIO, PL Phân loại, DB Duyệt bài, TT Tương tác, AD Admin, TB Thông báo, QT quy tắc chung; M1–M29 câu hỏi của đặc tả; K1–K9 câu hỏi của kế hoạch; P1–P7 phát hiện của kế hoạch; A1–A8 quyết định kiến trúc. "Workspace" là ứng dụng React sau đăng nhập, "Staff" là Biên tập viên (BTV).

## Quy trình bắt buộc

**Khi làm một task**
1. Đọc tiêu chí hoàn thành ở `docs/Plan.md` mục 4 và mã chức năng tương ứng trong đặc tả.
2. Đổi task sang 🟨 trong `ROADMAP.md` và đẩy lên ngay, trước khi làm.
3. Xong, thiếu hay kẹt thì đổi sang 🟩, 🟪, 🟥, kèm bảng Tiến độ. Cách cập nhật ở mục 5 của `ROADMAP.md`.
4. Thêm, bỏ task hay đổi mốc ngày phải có An Yênnn duyệt; sửa `docs/Plan.md` trước, `ROADMAP.md` sau.

**Khi một quyết định được chốt hoặc thay đổi**
1. Sửa tài liệu đề xuất: mục 1, mục 14 và mọi mục liên quan.
2. Sửa đặc tả (cả mục 12 nếu là câu M). `grep` để tìm hết chỗ nhắc tới cùng khái niệm trong các tài liệu khác, gồm cả tệp này.
3. Nếu đổi mốc ngày, phân hệ, công nghệ hay cấu trúc thư mục thì sửa cả `README.md`.
4. Đăng lại artifact của tài liệu đề xuất.

**Artifact:** `docs/de-xuat-tong-quan.html` được đăng với slug `2bc3027c-cdc4-4275-bc03-9f21cd842633`. Sau mỗi lần sửa tệp, đăng lại bằng `publish_files` với `as: index.html`, `base_version` lấy từ `get_artifact`. Yêu cầu đến từ bình luận trên artifact thì trả lời trong đúng luồng bình luận đó.

**Git:** làm trên nhánh `claude/...`. Trước khi làm, chạy `git fetch origin && git merge --ff-only origin/main`. Mỗi lần cập nhật mở một PR mới vào `main` bằng `gh api`.

## Tệp cần cẩn thận

- `References/chuong-trinh-*.md`: An Yênnn cung cấp, **không sửa nội dung**. Bảng hay vỡ cột do chuyển từ PDF: chỉ trích từ phần "Nội dung cụ thể và yêu cầu cần đạt" của từng lớp, đừng tin bảng tổng quát đầu tệp.
- `References/danh-sach-34-tinh-thanh.md`: giữ nguyên tên và thứ tự.
- `References/danh-muc-chu-de-theo-mon-lop.md`: sửa danh mục thì cập nhật số đếm ở bảng tổng hợp đầu tệp và mục 5 của tài liệu đề xuất.
- `assets/brand/`: không chỉnh sửa logo.
- `docs/so-do-kien-truc.png` xuất từ tệp `.excalidraw` cùng tên: sửa sơ đồ thì xuất lại ảnh.
- `docs/de-xuat-tong-quan.html`: một tệp tự chứa, CSS và SVG nội tuyến, font Arial. Không tách tệp phụ.
- `Rules/van-hanh`: tệp rỗng của An Yênnn. Không xoá, không tự điền.

## Quyết định dễ làm sai

Đây là bản rút gọn, không phải danh sách đầy đủ. Trước khi thiết kế hay lập trình một phần, đọc mục tương ứng trong đặc tả.

### Phân loại (đặc tả 6.5)
- **Một cây duy nhất** Môn → Lớp → Nhóm → Chuyên đề, 281 mục lá (245 chủ đề theo lớp và 36 chuyên đề học tập lớp 10–12). Không có trường "Chủ đề" riêng.
- Vật lý không có tầng Nhóm. KHTN chỉ lớp 6–9, nhóm là 4 mạch. Tiểu học chỉ có Toán và Khác. Môn Khác do Admin tạo chuyên đề.
- Vật lý, Hóa học, Sinh học **chỉ** gắn THPT; bài THCS về các nội dung này chọn KHTN.
- Viết **"Vật lý"** ở mọi chỗ, kể cả tên chuyên đề ("Vật lý nhiệt"). Chỉ tệp chương trình gốc giữ "Vật lí".

### Tài khoản (đặc tả 5.1, 6.2)
- Hai trường tách riêng: **trạng thái tài khoản** (Hoạt động, Tạm khóa, Đã xoá) quyết định đăng nhập; **quyền viết bài** (Chưa xin, Chờ duyệt, Đã duyệt, Từ chối) quyết định gửi duyệt.
- **Giáo viên nhận tin** dùng ngay, không cần duyệt, không cần đồng ý điều khoản. **Giáo viên tác giả** phải đồng ý điều khoản và được Admin duyệt. Nâng lên tác giả trên chính tài khoản cũ.
- Chờ duyệt hoặc bị từ chối vẫn soạn nháp được. Bị từ chối thì sửa hồ sơ rồi gửi lại, không tạo tài khoản mới.
- Số điện thoại và email **không bao giờ** hiện công khai, không xác minh. Quên mật khẩu chỉ lấy lại qua email đã khai.
- Xoá tài khoản: chưa có bài xuất bản **và** chưa từng xin quyền viết bài thì xoá ngay; còn lại Admin xác nhận, giữ bài đã xuất bản kèm tên tác giả và ảnh trong bài.
- Điều khoản v1 không ghi việc chuyển bản quyền, không ghi "ảnh thuộc giáo viên".

### Bài viết và duyệt (đặc tả 5.2, 6.3, 6.6)
- Bài bị Admin gỡ là **"Đã gỡ"**; "Lưu trữ" chỉ dùng cho trang lưu trữ theo tháng.
- Từ chối là trạng thái cuối, chỉ chép được thành nháp mới. Khôi phục bài Đã gỡ giữ đường dẫn, không tính là bài mới.
- Sửa bài đã xuất bản phải duyệt lại; bản đang hiển thị giữ nguyên cho tới khi bản sửa được duyệt, kể cả khi bản sửa bị trả về hay từ chối.
- Chỉ rút bài được khi chưa có BTV mở xem. BTV, Admin được tự duyệt bài của mình, nhật ký ghi rõ.
- Quá hạn duyệt: quá 3 ngày làm việc, trừ thứ Bảy, Chủ nhật và ngày lễ Admin khai báo. Hạn lưu lúc gửi, **không tính lại** khi đổi số ngày hay khai báo thêm ngày lễ.
- Bốn thể loại dùng **ba** bố cục: CASIO và Ứng dụng phần mềm dùng chung 5 phần, không có phần giới thiệu phần mềm. Ô "Phần mềm" không bắt buộc.
- Hình minh họa là hình vẽ kiểu sách giáo khoa, có hai kiểu nét và lớp chú thích chỉnh được; không phải ảnh chụp.

### Tương tác, chỉ số, email (đặc tả 6.7, 7, 8)
- Bình luận không cần đăng nhập, hiện ngay, kiểm duyệt sau; trả lời một tầng.
- Bài đã gỡ: báo cáo mục tiêu **không trừ**, trang Cộng đồng **không tính**.
- Bài của BTV, Admin tính vào số bài; không tính vào bảng xếp hạng, số tác giả, giáo viên hoạt động, duyệt đúng hạn.
- 15.000 tài khoản gồm nhận tin và tác giả, không tính nhân viên BITEX, chỉ tính tài khoản chưa xoá.
- Năm học trên trang Cộng đồng: 01/8 đến 31/7. Giai đoạn đo mục tiêu: tháng 7–12/2027.
- Email tuần: sáng thứ Bảy từ 8 giờ; tuần không có bài mới phù hợp thì không gửi; đo **lượt bấm**, không đo tỉ lệ mở; cần `List-Unsubscribe` một lần bấm.
- Chỉ thông báo trong web và email. Không SMS, Zalo, thông báo đẩy.

### Giao diện (đề xuất mục 8–10, đặc tả 10.6)
- **Font web, kể cả bản In/PDF:** tiêu đề Noto Serif Display, thân bài Merriweather, giao diện và nhãn Plus Jakarta Sans.
- **Màu:** nhấn `#C8322A` (tối `#FF7A6E`), chữ `#1A1A1A`. Đỏ logo `#EE2E24` không dùng cho chữ cỡ thường; xanh logo `#0068B3`.
- **Màu môn:** Toán `#1E3A8A`, Vật lý `#6D28D9`, Hóa học `#A16207`, Sinh học `#15803D`, KHTN `#0E7490`, Khác `#4B5563`.
- Ra mắt chỉ có giao diện sáng. Studio dùng trên máy tính và máy tính bảng nằm ngang, **không soạn trên điện thoại**; Cổng đọc phải dùng tốt trên điện thoại.
- Không chặn sao chép bằng kỹ thuật; cuối bài có dòng nhắc bản quyền.

### Khối CASIO và máy giả lập (đặc tả 6.4, kế hoạch mục 2)
- Giả lập là sản phẩm riêng của BITEX: [fx-580VN X](https://bitex-calculator-beta.netlify.app/), [fx-880BTG PLUS](https://fx880btgplus.netlify.app/). **Không sửa trực tiếp mã giả lập.** Theo phương án C, tạp chí viết lệnh `keylog`, `screenshot` và sự kiện `keylog-changed` rồi gửi người giữ mã đưa vào.
- Kiểm tra 24/12/2026: cả hai máy mới có `hello`, `export`, `highlight` và chưa khai báo origin nào; máy 880 còn cấm nhúng khung (`X-Frame-Options: DENY`, `frame-ancestors 'none'`). Kiểm tra lại trước khi dựa vào ý này.
- Origin chưa khai báo thì `bridge.js` **im lặng, không báo lỗi**, nên lệnh `hello` phải có thời gian chờ.
- Trường `key` dùng tên phím của máy 580 cộng 8 tên riêng của máy 880 (`ok`, `back`, `settings`, `variable`, `function`, `catalog`, `page-up`, `page-down`). Chỉ ghi phím vật lý; SHIFT là một bước riêng.
- Hai máy đang xuất keylog khác định dạng, phải đổi về một định dạng (CA-07).
- "Bấm thử" tô thiếu phím thì báo người đọc, không âm thầm bỏ bước.
- Chuỗi phím vẽ từ bộ hình phím chép về máy chủ tạp chí, để vẫn hiện khi giả lập lỗi.

### Công nghệ (`ARCHITECTURE.md`, bản backend mục 3)
- Next.js cho Cổng đọc; React cho Studio, Biên tập, Admin; Go + Gin cho API và việc nền; PostgreSQL; Asynq + **Valkey** (không Redis) kèm bảng outbox; **SeaweedFS** (không MinIO); Cloudflare + Nginx; Docker Compose. Máy chủ của công ty, IT vận hành.
- Mọi quyền kiểm tra ở Go, không ở Next.js. Next.js chỉ gọi `/api/v1/public`.
- Mỗi bảng chỉ module chủ được ghi. Đổi trạng thái bài **chỉ** qua một hàm ở module Duyệt bài, cùng giao dịch với nhật ký và outbox.
- Ứng dụng di động là PWA; không React Native, không lên kho ứng dụng.
- Chỉ dùng thư viện miễn phí; kiểm tra giấy phép trước khi thêm. Grafana, Loki (AGPLv3) còn chờ IT.
