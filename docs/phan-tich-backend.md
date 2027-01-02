# BITEXEDU JOURNAL – Đề xuất backend

Ngày 16/12/2026, cập nhật 23/12/2026 theo các quyết định 21–23/12/2026 (giáo viên nhận tin, 15.000 tài khoản, email tuần, M9–M26, K1–K9, tên môn "Vật lý") · Người nhận: An Yênnn · Bản để xem lại

Tài liệu này đề xuất phần máy chủ (backend) của BITEXEDU JOURNAL: chia mô-đun, dữ liệu, quy tắc nghiệp vụ, API, bảo mật và vận hành. Nguồn sự thật vẫn là `docs/de-xuat-tong-quan.html`. Nếu hai tài liệu khác nhau, theo tài liệu đề xuất. Chức năng chi tiết (mã CD, TK, ST, CA, PL, DB, TT, AD, TB, QT) nằm ở `docs/dac-ta-he-thong.md` (gọi tắt "đặc tả"); tài liệu này chỉ nói máy chủ làm các chức năng đó **bằng cách nào**. Giai đoạn và task nằm ở `docs/Plan.md`.

**Quy ước ghi nguồn**
- **[Chốt]**: An Yênnn đã trả lời hoặc đã duyệt (trích từ tài liệu đề xuất hoặc `docs/intent.md`).
- **[Đề xuất]**: Claude đề xuất, chờ An Yênnn duyệt.
- **[Phát hiện]**: Claude tự kiểm tra và tìm thấy; ghi rõ cách kiểm tra.
- **[Hỏi]**: cần An Yênnn trả lời, xem mục 13.

**Căn cứ**
- `docs/de-xuat-tong-quan.html` (mục 1–14), `docs/intent.md`, `docs/phan-tich-frontend.md`.
- `docs/dac-ta-he-thong.md` (21/12/2026, chốt M9–M26 ngày 22/12/2026) và `docs/Plan.md` (An Yênnn duyệt 23/12/2026; K1–K9 trả lời 22/12/2026).
- `References/danh-muc-chu-de-theo-mon-lop.md` (cây chuyên đề, 281 mục lá) và `References/danh-sach-34-tinh-thanh.md` (34 tỉnh thành, An Yênnn cung cấp 22/12/2026).
- Giấy phép thư viện tra trên registry.npmjs.org ngày 16/12/2026 (mục 3.3).
- Chạy thử PostgreSQL 16 trong môi trường làm việc ngày 16/12/2026 và 23/12/2026 để kiểm tra tìm kiếm tiếng Việt (mục 8).

Repo hiện **chưa có mã**. Bộ công nghệ đã chốt một phần ngày 16/12/2026 và 22/12/2026 (mục 3.1); phần còn là **[Đề xuất]** ghi rõ ở từng chỗ. Phần dữ liệu và quy tắc nghiệp vụ không phụ thuộc công nghệ.

**Những gì đổi trong lần cập nhật 23/12/2026**
- Quy mô: ngoài khoảng 30 tác giả ban đầu, nay có thêm mục tiêu **tối thiểu 15.000 tài khoản giáo viên đến hết 2027**, phần lớn là giáo viên nhận tin, cộng email tóm tắt hằng tuần (mục 1, 5.4, 12).
- Tài khoản tách hai trường trạng thái (mục 5.1); thêm đăng ký nhận tin, nâng lên tác giả, môn và lớp quan tâm (mục 4.1, 6).
- Đưa 18 câu M9–M26 vào máy trạng thái, dữ liệu và chỉ số (mục 4, 5, 9), thay cho khối "Cập nhật" đặt tạm trước đây.
- Sửa mục 6 theo phát hiện P5 của kế hoạch: Cổng đọc (Next.js) phải gọi API đọc công khai của Go, không gọi thẳng hàm.
- Khối CASIO: thêm các phát hiện P1–P4 ngày 22/12/2026 và 8 tên phím 880 (mục 7).
- Tìm kiếm: phát hiện mới về "lí" và "lý" sau khi chốt tên môn "Vật lý" (mục 8).
- Mục 14 dẫn sang `docs/Plan.md`.
- **Chưa cập nhật** số ước lượng RAM và dung lượng cho 15.000 tài khoản (mục 3.4e, 12.2): theo kế hoạch (M8, T0.08), phần này làm sau khi IT trả lời M6, M7. Mục 12.2 chỉ ghi các yếu tố sẽ thay đổi.

---

## 1. Kết luận ngắn

- **Một ứng dụng duy nhất, chia mô-đun bên trong** (modular monolith), chạy trên một máy, một cơ sở dữ liệu PostgreSQL. Quy mô **[Chốt]**: khoảng 30 tác giả ban đầu, khoảng 120 bài sau 6 tháng, tối thiểu 15.000 tài khoản giáo viên đến hết 2027, 3–5 Biên tập viên, IT công ty vận hành. 15.000 dòng tài khoản vẫn là dữ liệu nhỏ với PostgreSQL; phần tải mới thật sự là **email tuần** (mục 5.4). Tách thành nhiều dịch vụ không giải quyết việc đó mà chỉ tăng việc vận hành.
- **Không cần máy tìm kiếm riêng.** PostgreSQL đảm nhận tìm kiếm tiếng Việt có dấu và không dấu (đã chạy thử, mục 8).
- **Bộ công nghệ** (chốt một phần 16/12/2026 và 22/12/2026, mục 3.1): Go + Gin cho API và việc nền, Next.js cho toàn bộ Cổng đọc, React cho Studio, Biên tập và Admin, PostgreSQL, Asynq + Valkey kèm bảng outbox, SeaweedFS, Cloudflare + Nginx, Docker, Prometheus + Grafana + Loki. Ứng dụng di động là PWA. Còn là đề xuất: hoãn Tempo, tự viết bộ làm sạch SVG.
- **Sáu điểm nghiệp vụ khó nhất ở backend:**
  1. Bài đã xuất bản được sửa thì phải duyệt lại, trong lúc chờ bản cũ vẫn hiển thị → tách **bài** và **phiên bản bài** (mục 4.2).
  2. Góp ý của Biên tập viên bám theo từng khối, không lệch khi giáo viên sửa → gắn góp ý vào mã khối cố định (mục 4.2).
  3. Bình luận, thích, đếm lượt đọc của khách không đăng nhập → dựa vào mã thiết bị, mà mã này giả mạo được; cần thêm lớp giới hạn theo IP (mục 9, 11).
  4. Đếm 5 chỉ số thành công đúng định nghĩa đã duyệt, gồm 15.000 tài khoản và duyệt đúng hạn (mục 9).
  5. Không bao giờ để lộ số điện thoại và email ra trang công khai → tách hẳn kiểu dữ liệu công khai và nội bộ (mục 11).
  6. **Email tuần cho khoảng 15.000 người** vào hộp thư đến, không bị coi là thư rác, có nút hủy một lần bấm, đếm được lượt bấm vào bài, dừng giữa chừng rồi chạy tiếp không gửi trùng (mục 5.4). Có gửi được miễn phí hay không còn chờ IT (M7).
- **Các câu hỏi đã chốt:** câu 1–15 (16/12/2026, mục 13), giáo viên nhận tin và tách hai trường trạng thái (21/12/2026), M9–M26 và K1–K9 (22/12/2026), tên môn "Vật lý" (23/12/2026). Danh sách 34 tỉnh đã có (22/12/2026). Câu 16, 17 ở mục 13 đã chốt 23/12/2026. Còn chờ: điều khoản (liên hệ, ngày hiệu lực), IT (M6, M7), nơi đặt hai máy giả lập (M27).

---

## 2. Backend phải làm gì cho từng phân hệ

| # | Phân hệ | Việc của máy chủ | Mã đặc tả |
|---|---|---|---|
| 1 | Cổng đọc | API đọc công khai cho Next.js dựng sẵn HTML trang bài, môn, lớp, chuyên đề, tác giả; thẻ xem trước khi chia sẻ; tìm kiếm; lưu trữ theo tháng; bài nổi bật được ghim; Cộng đồng tác giả (3 con số, bảng xếp hạng); trang "Bài đã được gỡ" | CD-01 – CD-10 |
| 2 | Tài khoản | Hai nhánh đăng ký (nhận tin không duyệt; tác giả đồng ý điều khoản, chờ duyệt), nâng lên tác giả, hai trường trạng thái, môn và lớp quan tâm, đăng nhập, phiên, quên và đổi mật khẩu, xoá tài khoản hai cách | TK-01 – TK-11 |
| 3 | Studio | Lưu nháp tự động, kiểm tra nội dung theo lược đồ, điều kiện gửi duyệt, rút bài, xoá bài chưa xuất bản, chép bài bị từ chối, tải ảnh và video, kho ảnh bìa, thư viện hình minh họa | ST-01 – ST-15 |
| 4 | Khối CASIO | Lưu keylog dạng JSON đúng định dạng CA-07, nhận ảnh LCD, phục vụ bộ hình phím đã chép về, thống kê phím 880 chưa có trong `KEYMAP` | CA-01 – CA-08 |
| 5 | Phân loại | Cây chuyên đề 281 mục lá, ràng buộc PL-R1 – PL-R9 ở máy chủ, thể loại, thẻ, 34 tỉnh; Admin quản lý | PL-01 – PL-03 |
| 6 | Duyệt bài | Máy trạng thái bài, phiên bản, dấu "đang được xem", góp ý theo khối, so sánh bản sửa, tự duyệt, gỡ và khôi phục, hạn duyệt lưu lúc gửi | DB-01 – DB-08 |
| 7 | Tương tác | Bình luận và trả lời một tầng, nhãn do hệ thống gắn, ba lớp kiểm duyệt, báo cáo, thích theo thiết bị, lưu bài và gộp khi đăng nhập, lượt đọc, chặn thiết bị hoặc IP | TT-01 – TT-08 |
| 8 | Admin Dashboard | Ba hàng chờ, người dùng và vai trò, danh mục, kho ảnh, thư viện hình, báo cáo (BTV xem một phần), xuất Excel (Arial), nhật ký, cài đặt, ngày nghỉ lễ, từ cấm, phiên bản điều khoản | AD-01 – AD-12 |
| 9 | Thông báo | Thông báo trong web, email qua outbox và hàng đợi, email tóm tắt buổi sáng cho nhân viên, **email tuần** cho người nhận tin | TB-01 – TB-11 |

---|---|---|---|
| 1 | Cổng đọc | Dựng sẵn HTML trang bài, trang môn, lớp, chuyên đề, tác giả (SSR); thẻ xem trước khi chia sẻ Facebook, Zalo; tìm kiếm; lưu trữ theo tháng; thống kê và xếp hạng Cộng đồng tác giả | [Chốt] mục 2, 8; SSR là [Đề xuất] ở bản frontend |
| 2 | Tài khoản | Đăng ký (số điện thoại duy nhất, email bắt buộc, đồng ý điều khoản có phiên bản), đăng nhập, phiên, đổi mật khẩu, trạng thái tài khoản | [Chốt] mục 4 |
| 3 | Studio | Lưu nháp tự động, kiểm tra nội dung bài theo lược đồ, kiểm tra điều kiện gửi duyệt, tải ảnh và video, kho ảnh bìa, thư viện hình minh họa | [Chốt] mục 4 |
| 4 | Khối CASIO | Lưu keylog dạng JSON, nhận ảnh màn hình LCD, phục vụ bộ hình phím đã chép về, thống kê phím 880 chưa có trong `KEYMAP` | [Chốt] mục 6 |
| 5 | Phân loại | Cây chuyên đề 281 mục lá, ràng buộc môn – lớp – cấp học, thể loại, thẻ tự do; Admin quản lý | [Chốt] mục 5 |
| 6 | Duyệt bài | Máy trạng thái bài, phiên bản, góp ý theo khối, so sánh bản sửa, nhật ký đổi trạng thái | [Chốt] mục 4 |
| 7 | Tương tác | Bình luận của khách, ba lớp kiểm duyệt, báo cáo, thích theo thiết bị, lưu bài cho tài khoản, chặn thiết bị hoặc IP | [Chốt] mục 11 |
| 8 | Admin Dashboard | Ba hàng chờ, quản lý người dùng và danh mục, báo cáo có lọc, xuất Excel (Arial), nhật ký thao tác | [Chốt] mục 8, 12 |
| 9 | Thông báo | Thông báo trong web, gửi email qua hàng đợi, thử lại khi lỗi | [Chốt] mục 1, 2 |

---

## 3. Kiến trúc và công nghệ

Ngày 16/12/2026, An Yênnn đưa ra bộ công nghệ: PostgreSQL, Redis, Cloudflare + Nginx (chỉ mở 1 cổng), MinIO, Docker, Go + Gin, React (Admin), Next.js (Landing), React Native hoặc Flutter (Mobile), Electron (Desktop), Prometheus + Grafana + Loki + Tempo, Go + Asynq (việc nền). Mục này đánh giá từng thành phần và đưa ra đề xuất mới. Bộ công nghệ đã **chốt một phần** (mục 3.1); các câu hỏi và câu trả lời ở mục 3.6.

Bản trước của mục này đề xuất TypeScript (Node.js) cho backend. Đề xuất đó được thay bằng đề xuất ở mục 3.5; lý do ở mục 3.3.

### 3.1 Kết luận ngắn

**Đã chốt ngày 16/12/2026** (trả lời mục 3.6):
- Hệ thống chạy trên **máy chủ của công ty**, IT vận hành (giữ quyết định cũ; con số VPS 220 nghìn đồng/tháng không dùng).
- **Có ứng dụng di động khi ra mắt**, làm dưới dạng **ứng dụng web cài được (PWA)**, không đưa lên kho ứng dụng, không dùng React Native hay Flutter. Phạm vi: đọc bài, tìm kiếm, lưu bài; Bài của tôi và đọc góp ý. Không có thông báo đẩy. Desktop làm sau ra mắt (mục 3.7).
- Lưu trữ tệp: **SeaweedFS** thay MinIO.
- Hàng đợi: **Asynq + Valkey**, kèm bảng outbox.
- Giấy phép AGPLv3 (Grafana, Loki): **chưa biết, hỏi IT**; tạm thiết kế theo Grafana, Loki.

**Chốt 22/12/2026** (câu K9 của kế hoạch): Next.js phục vụ toàn bộ Cổng đọc; React chứa Studio, Biên tập và Admin.

**Còn là đề xuất:** hoãn Tempo; tự viết bộ làm sạch SVG (mục 3.5); các thư viện Go ở bảng mục 3.5.

**Còn chờ:** IT trả lời cấu hình máy chủ, giấy phép AGPLv3 (M6) và khả năng gửi khoảng 15.000 email mỗi tuần (M7). Câu M7 có thể làm đổi dòng "Gửi email" ở bảng mục 3.5 (mục 5.4).

Phần dưới đây là đánh giá ban đầu ngày 16/12/2026, giữ lại làm căn cứ. Chỗ nào đã được quyết định khác thì ghi kèm.

- **Giữ:** PostgreSQL, Docker, Go + Gin, Next.js, React, Prometheus + Grafana + Loki, Cloudflare + Nginx. Các lựa chọn này phù hợp, giấy phép miễn phí, cộng đồng lớn.
- **Đổi:**
  1. **MinIO → SeaweedFS** (hoặc lưu thẳng trên đĩa). **[Phát hiện]** Kho mã MinIO bản cộng đồng ghi "THIS REPOSITORY IS NO LONGER MAINTAINED", chỉ phát hành mã nguồn, không còn bản dựng sẵn; lần cập nhật mã cuối là 12/02/2026. Dùng phần mềm lưu trữ không còn được vá lỗi bảo mật cho tệp của giáo viên là rủi ro.
  2. **Redis → Valkey** (bản tách từ Redis, giấy phép BSD-3, cùng giao thức). **[Phát hiện]** Redis từ bản 8 chuyển sang ba giấy phép RSALv2, SSPLv1 hoặc AGPLv3. Tôi đã chạy thử Asynq trên Valkey 9.2.2: hoạt động đúng (mục 3.4).
  3. **Next.js phải phục vụ toàn bộ Cổng đọc**, không chỉ trang giới thiệu (landing). Trang bài, trang môn, lớp, chuyên đề, tác giả mới là các trang cần Google và Facebook, Zalo đọc được.
- **Hoãn:** Mobile (React Native hoặc Flutter), Desktop (Electron) và Tempo. *Đã quyết 16/12/2026:* Mobile làm bằng PWA ngay khi ra mắt, không dùng React Native, Flutter; Desktop sau ra mắt; Tempo vẫn là đề xuất hoãn.
- **Cần làm thêm vì đổi sang Go:** hàng đợi Asynq nằm ngoài PostgreSQL, nên phải thêm bảng "hộp thư đi" (outbox) để không mất thông báo khi đổi trạng thái bài (mục 3.4). Một số việc trước đây dùng thư viện Node.js phải tìm thư viện Go tương đương; làm sạch SVG chưa có thư viện Go tốt (mục 3.5).
- **Mâu thuẫn đã làm rõ:** chạy trên máy chủ của công ty (câu A).

### 3.2 Vì sao vẫn là một ứng dụng chia mô-đun

| Tiêu chí | Một ứng dụng chia mô-đun | Nhiều dịch vụ |
|---|---|---|
| Quy mô 30 giáo viên, khoảng 120 bài sau 6 tháng | Thừa sức | Thừa rất nhiều |
| Vận hành trên một máy | Một tiến trình API, một tiến trình việc nền | Nhiều tiến trình, cần điều phối |
| Đổi trạng thái bài kèm ghi nhật ký, gửi thông báo | Một giao dịch cơ sở dữ liệu | Phải xử lý lệch giữa các dịch vụ |
| Mở rộng sau này | Mô-đun đã tách ranh giới, có thể tách ra khi cần | Sẵn |

Bộ công nghệ mới vẫn giữ được cách này: **một chương trình Go** chia mô-đun theo 11 phân hệ (thêm Lịch, Diễn đàn ngày 28/12/2026), chạy ở hai chế độ (API và việc nền) từ cùng một mã nguồn.

### 3.3 Đánh giá từng thành phần

Giấy phép đọc trực tiếp từ tệp LICENSE trên GitHub; phiên bản và ngày phát hành tra trên proxy.golang.org, ngày 16/12/2026.

| Thành phần | Đánh giá | Kết luận |
|---|---|---|
| **PostgreSQL** | Trùng với đề xuất trước. Đã chạy thử tìm kiếm tiếng Việt có dấu và không dấu (mục 8) | **Giữ** |
| **Redis** (bộ nhớ đệm) | Lý do An Yênnn đưa ra là "tránh nghẽn khi dữ liệu lớn". Ở quy mô hiện tại (khoảng 120 bài sau 6 tháng; 15.000 tài khoản cũng chỉ là bảng nhỏ với PostgreSQL), PostgreSQL trả lời các truy vấn trong vài mili giây; bộ nhớ đệm chưa cần cho tốc độ, và Cloudflare đã đệm sẵn trang công khai. Bộ nhớ đệm còn thêm rủi ro hiển thị số liệu cũ, trong khi bảng xếp hạng phải "cập nhật ngay khi một bài được duyệt" **[Chốt]**. Tuy vậy, **Asynq bắt buộc phải có Redis**, nên Redis vẫn cần. Giấy phép: Redis 8 trở đi dùng RSALv2, SSPLv1 hoặc AGPLv3; Redis 7.2 trở về trước là BSD-3 | **Giữ vai trò, đổi sang Valkey** (BSD-3). Dùng cho: hàng đợi Asynq, giới hạn tần suất (bình luận, đăng nhập), phiên đăng nhập nếu cần. Chỉ đệm dữ liệu khi đo thấy chậm |
| **Cloudflare + Nginx** | Hợp lý: Cloudflare chặn tấn công, che địa chỉ máy chủ, đệm trang công khai; Nginx là cổng duy nhất vào các dịch vụ bên trong. Các điểm phải làm đúng nêu ở mục 3.4 | **Giữ** |
| **MinIO** | **[Phát hiện]** README kho mã ghi "THIS REPOSITORY IS NO LONGER MAINTAINED", gợi ý chuyển sang bản AIStor (bản miễn phí có giấy phép riêng, tôi chưa đọc được điều khoản vì môi trường không truy cập được min.io). Bản cộng đồng "chỉ phát hành mã nguồn". Lần cập nhật mã cuối: 12/02/2026. Giấy phép AGPLv3 | **Đổi.** Xem phương án ở mục 3.5 |
| **Docker** | Đóng gói mỗi thành phần một khối, IT dễ dựng lại máy. Hợp với yêu cầu sao lưu và khôi phục | **Giữ**, dùng Docker Compose |
| **Go + Gin** | Gin 1.12.0 (28/02/2026), MIT. Go biên dịch ra một tệp chạy, tốn ít bộ nhớ, rất hợp chạy trong Docker trên máy nhỏ. Ở quy mô này tốc độ không phải điểm quyết định; lợi ích thật là ít tốn RAM và dễ vận hành. Cái giá: backend (Go) và frontend (TypeScript) khác ngôn ngữ, nên mất lý do "dùng chung mã" ở bản trước. Cách bù ở mục 3.4 | **Giữ** |
| **React** (Admin) | Hợp cho khu vực sau đăng nhập. Đề xuất đặt cả **Studio, Biên tập và Admin** vào cùng ứng dụng React này, vì cả ba đều cần đăng nhập, không cần Google tìm thấy | **Giữ, mở rộng phạm vi** |
| **Next.js** (Landing) | Cần cho SEO và thẻ xem trước khi chia sẻ, nhưng phải phục vụ **toàn bộ Cổng đọc**. Next.js chạy trên Node.js, tức là hệ thống vẫn có một tiến trình Node.js. Theo hiểu biết của tôi, Next.js và React Server Components đã có lỗi bảo mật nghiêm trọng (CVE-2025-29927 vượt qua middleware, tháng 3/2025; CVE-2025-55182 chạy mã từ xa, tháng 12/2025), nên phải cập nhật thường xuyên và **không** dựa vào Next.js để kiểm tra quyền | **Giữ, mở rộng phạm vi**; mọi kiểm tra quyền nằm ở Go |
| **React Native / Flutter** (đã thay bằng PWA, xem 3.7) | Cổng đọc đã chốt phải dùng tốt trên điện thoại, còn Studio đã chốt không soạn trên điện thoại. (Lúc đánh giá, ứng dụng di động chưa nằm trong phạm vi ra mắt; ngày 16/12/2026 An Yênnn chọn có PWA khi ra mắt.) Nếu làm, cần lưu ý khối CASIO: giả lập chỉ trả lời trang có tên miền nằm trong danh sách được phép (`bitex-export-origins`); ứng dụng nạp nội dung cục bộ sẽ không có tên miền hợp lệ | **Không dùng.** Mobile làm bằng PWA **[Chốt]** |
| **Electron** | Chưa rõ mục đích. Lưu ý giống trên: Electron nạp tệp cục bộ thì giả lập không trả lời | **Sau ra mắt** **[Chốt]** |
| **Prometheus, Grafana, Loki** | Prometheus: Apache-2.0. Grafana, Loki: AGPLv3. Theo hiểu biết của tôi, chạy nội bộ không sửa mã thì không phát sinh nghĩa vụ công bố mã; nếu công ty có quy định riêng về AGPL thì cần hỏi IT. Bộ này tốn RAM đáng kể so với máy nhỏ (mục 3.4) | **Giữ**, cấu hình gọn |
| **Tempo** (theo dõi lời gọi) | AGPLv3. Hữu ích khi có nhiều dịch vụ gọi nhau. Hệ thống này chỉ có một API Go và một Next.js, nên giá trị thấp so với RAM bỏ ra | **Hoãn** đến khi cần |
| **Go + Asynq** | Asynq 0.26.0 (03/02/2026), MIT. README tự ghi trạng thái "phát triển vừa phải, ít thay đổi phá vỡ", chưa có bản 1.0. **[Phát hiện]** Chạy thử đạt trên Valkey (mục 3.4) | **Giữ**, kèm bảng outbox |

### 3.4 Những điểm phải làm đúng khi dùng bộ công nghệ này

**a. Chạy thử Asynq trên Valkey [Phát hiện]**

Tôi biên dịch Valkey 9.2.2 từ mã nguồn trên GitHub và viết một chương trình Go dùng Asynq 0.26.0:
- Xếp 20 việc gửi email, 1 việc nén ảnh cố ý lỗi 2 lần, 1 việc hẹn giờ sau 2 giây, 2 việc trùng mã.
- Kết quả: xử lý đủ 23 việc; việc lỗi được thử lại đến khi xong; việc trùng mã bị từ chối ("task ID conflicts with another task").
- Lần chạy đầu chỉ được 22 việc sau 8 giây, vì Asynq mặc định **5 giây** mới quét việc hẹn giờ và việc chờ thử lại một lần. Chạy lại với 20 giây thì đủ 23. Con số 5 giây chỉnh được, và không ảnh hưởng việc gửi email.
- Chức năng chặn trùng mã dùng được cho email tóm tắt buổi sáng: mỗi ngày một mã, chạy lại cũng không gửi hai lần.

**b. Bảng "hộp thư đi" (outbox) để không mất việc nền**

Mục 5 yêu cầu: đổi trạng thái bài, ghi nhật ký và xếp thông báo trong **cùng một giao dịch**. Với Asynq, hàng đợi nằm ở Valkey, không nằm trong PostgreSQL, nên không gói chung vào một giao dịch được. Nếu ghi PostgreSQL xong mà chưa kịp xếp việc vào Valkey thì giáo viên không nhận được email báo kết quả duyệt.

Cách làm **[Đề xuất]**: trong cùng giao dịch, ghi thêm một dòng vào bảng `outbox` của PostgreSQL. Một vòng lặp nhỏ đọc bảng này, xếp việc sang Asynq rồi đánh dấu đã gửi. Mã việc trong Asynq đặt bằng mã dòng outbox, nên gửi lặp cũng không thành hai việc.

Phương án khác: dùng **River** (Go, hàng đợi nằm trong PostgreSQL, giấy phép MPL-2.0, bản 0.51.2 ngày 09/11/2026) thay Asynq. Khi đó không cần outbox, và có thể bỏ hẳn Valkey nếu không cần giới hạn tần suất bằng Valkey. Tôi nêu để An Yênnn cân nhắc (mục 3.6, câu D), không thay quyết định đã đưa ra.

**c. Bù cho việc backend và frontend khác ngôn ngữ**

| Việc | Bản trước (TypeScript) | Với Go + Next.js |
|---|---|---|
| Lược đồ nội dung bài | Một lược đồ dùng chung | Viết lược đồ một lần bằng **JSON Schema**. Go kiểm tra bằng `santhosh-tekuri/jsonschema` (Apache-2.0); TypeScript sinh kiểu từ cùng tệp |
| Dựng HTML trang bài | Máy chủ Node.js dựng | **Next.js** dựng từ JSON do Go trả về, dùng chung bộ hiển thị khối với Studio và hàng chờ duyệt (một gói React dùng chung). Ba nơi vẫn hiển thị giống hệt nhau |
| Kiểm tra công thức LaTeX | KaTeX chạy ở máy chủ | Go không chạy được KaTeX. Studio kiểm tra khi xem trước; Next.js dựng với KaTeX ở chế độ mặc định (không tin lệnh nguy hiểm như liên kết `javascript:`) |
| Vẽ chuỗi phím CASIO | Mã chung | Nằm trong gói hiển thị khối của React |

Như vậy lý do "dùng chung mã" ở bản trước vẫn được giữ, chỉ chuyển từ backend sang frontend.

**d. Cloudflare và Nginx**

- Tường lửa máy chủ chỉ mở cổng 443, và chỉ nhận kết nối từ dải địa chỉ của Cloudflare. Thêm xác thực hai chiều giữa Cloudflare và Nginx (authenticated origin pulls) để không ai gọi thẳng vào máy chủ.
- Nginx lấy IP thật của người đọc từ tiêu đề `CF-Connecting-IP`. Nếu không, mọi bình luận đều mang IP của Cloudflare, và giới hạn "3 bình luận / 5 phút" **[Chốt]** chặn nhầm tất cả mọi người.
- **"Chỉ mở 1 cổng"**: IT vẫn cần đường vào để quản trị (SSH). Theo hiểu biết của tôi, có hai cách không phải mở thêm cổng ra Internet: Cloudflare Tunnel (máy chủ tự kết nối ra Cloudflare, không mở cổng vào nào) hoặc mạng riêng ảo (VPN). Cần IT chọn.
- Grafana, bảng quản trị lưu trữ, PostgreSQL, Valkey **không** mở ra ngoài; chỉ truy cập qua đường quản trị ở trên.
- Trang công khai được Cloudflare đệm. Khi một bài được duyệt hoặc gỡ, máy chủ gọi Cloudflare xoá đệm của các trang liên quan, để đáp ứng "cập nhật ngay" **[Chốt]**. Người đã đăng nhập luôn đi thẳng, không qua đệm. **[Chốt]** 24/12/2026: lệnh xoá đệm đi qua outbox để lỗi thì tự thử lại, xoá cả đệm của Next.js (trước) và Cloudflare (sau), và đặt hạn đệm ngắn để sót thì tự hết.
- **Cần kiểm tra trước khi chốt** (tôi chưa xác minh được vì môi trường không truy cập được trang Cloudflare): theo hiểu biết của tôi, gói miễn phí giới hạn mỗi lần tải lên 100MB (đủ cho video 20MB **[Chốt]**), và điều khoản dịch vụ của Cloudflare hạn chế dùng CDN gói thường để phục vụ chủ yếu là video. Lượng video của tạp chí nhỏ, nhưng IT nên đọc lại điều khoản hiện hành.
- Cloudflare Turnstile (mã kiểm tra miễn phí) có thể thay ALTCHA, vì dữ liệu đã đi qua Cloudflare. ALTCHA có thư viện Go chính thức (`altcha-lib-go`, MIT, bản 1.0.0 ngày 14/12/2025) nếu muốn tự chạy.

**e. Ước lượng RAM [Đề xuất, chưa đo]**

Các con số dưới đây là ước lượng theo cấu hình gọn thường gặp, **chưa đo** trên máy thật, và tính cho khoảng 30 giáo viên. **Chưa tính 15.000 tài khoản và email tuần**: theo kế hoạch (M8, T0.08), cập nhật sau khi IT trả lời M6, M7; số đo thật lấy từ thử tải T6.03. Các yếu tố sẽ thay đổi ghi ở mục 12.2.

| Thành phần | RAM khi chạy bình thường |
|---|---|
| PostgreSQL | 300–500MB |
| Valkey | 50–100MB |
| API Go + việc nền Go | 100–200MB; tăng thêm khi nén ảnh lớn |
| Next.js | 200–400MB |
| Lưu trữ tệp (SeaweedFS) | 100–300MB |
| Nginx | dưới 50MB |
| Prometheus + Grafana + Loki + bộ thu nhật ký | 500MB–1GB |
| **Cộng** | **khoảng 1,4–2,6GB** |
| Tempo (nếu bật) | thêm 200–400MB |

Kết luận: cần máy **tối thiểu 4GB RAM**. Máy 2GB sẽ phải bỏ bớt phần quan sát hệ thống. Đã chốt chạy trên máy chủ công ty; cần IT cho biết cấu hình (mục 12.4).

### 3.5 Bộ công nghệ đề xuất mới [Đề xuất]

```
Người đọc, giáo viên, BTV, Admin
        │ HTTPS
        ▼
Cloudflare (chặn tấn công, đệm trang công khai)
        │ cổng 443, chỉ nhận từ Cloudflare
        ▼
Nginx (cổng duy nhất)
  ├─ /            → Next.js: Cổng đọc (dựng sẵn HTML)
  ├─ /studio, /admin → React: Studio, Biên tập, Admin
  ├─ /api, /e     → Go + Gin: API, đường dẫn trong email; chia mô-đun theo 11 phân hệ
  └─ /tep         → Lưu trữ tệp (SeaweedFS, chuẩn S3)
                         │
   Go (chế độ việc nền, Asynq) ◄── Valkey ◄── bảng outbox
        │                              trong PostgreSQL
        ▼
PostgreSQL · SMTP của IT · Prometheus + Grafana + Loki (chỉ mạng nội bộ)
```

Máy giả lập **không** đi qua máy chủ tạp chí: trình duyệt nhúng thẳng từ netlify.app và trao đổi qua `postMessage` **[Chốt]**. Máy chủ chỉ nhận kết quả (keylog JSON, ảnh PNG) khi giáo viên bấm Chèn.

| Vai trò | Đề xuất | Giấy phép **[Phát hiện]** | Ghi chú |
|---|---|---|---|
| Cổng vào | Cloudflare (gói miễn phí) + Nginx | Nginx: BSD-2 | Như mục 3.4d |
| Cổng đọc | Next.js | MIT | Toàn bộ trang công khai, dựng sẵn HTML |
| Ứng dụng di động | PWA trên Next.js và React **[Chốt]** | | Không lên kho ứng dụng (mục 3.7) |
| Studio, Biên tập, Admin | React (một ứng dụng sau đăng nhập) | MIT | Dùng chung gói hiển thị khối với Next.js |
| API và việc nền | Go + Gin 1.12.0 | MIT | Một mã nguồn, hai chế độ chạy |
| Truy cập PostgreSQL | `pgx` v5.13.0 + `sqlc` | MIT | Viết SQL thuần, `sqlc` sinh mã Go có kiểm tra kiểu |
| Đổi cấu trúc cơ sở dữ liệu | `golang-migrate` v4.20.1 | MIT | Tệp migration đánh số |
| Cơ sở dữ liệu | PostgreSQL 16 trở lên | PostgreSQL License | |
| Hàng đợi | Asynq 0.26.0 + Valkey 9 | MIT; Valkey BSD-3 | Kèm bảng outbox (mục 3.4b) |
| Lưu trữ tệp | **SeaweedFS** (chuẩn S3) | Apache-2.0 | Còn được phát triển (bản ghi mã mới nhất 16/12/2026). Mã Go gọi qua chuẩn S3, nên đổi nơi lưu sau này không phải sửa mã |
| Ảnh | `govips` v2.20.0 (dùng thư viện libvips) | govips: MIT; libvips: LGPL-2.1 | Thư viện chuẩn của Go không có bộ mã hoá WebP, nên cần libvips. Tệp chạy Go phải kèm libvips trong ảnh Docker |
| Băm mật khẩu | `golang.org/x/crypto/argon2` (Argon2id) | BSD-3 | Thư viện mở rộng chính thức của Go |
| Kiểm tra nội dung bài | `santhosh-tekuri/jsonschema` v6.0.3 | Apache-2.0 | Kiểm tra theo JSON Schema dùng chung với frontend |
| Làm sạch SVG | Tự viết bộ lọc theo danh sách thẻ cho phép | | **Chưa có thư viện Go chuyên cho SVG.** `bluemonday` (BSD-3) là bộ lọc HTML, bản cuối 04/07/2024. Đề xuất: chỉ Admin được đưa SVG vào thư viện; SVG giáo viên đề xuất phải qua bộ lọc tự viết có kiểm thử, rồi Admin duyệt |
| Chống máy gửi tự động | Cloudflare Turnstile, hoặc `altcha-lib-go` | ALTCHA: MIT | Mục 3.4d |
| Gửi email | Thư viện SMTP của Go, qua SMTP do IT cung cấp | BSD-3 | Phải tự thêm tiêu đề `List-Unsubscribe` và `List-Unsubscribe-Post` cho email tuần (mục 5.4). Nếu IT không gửi được khoảng 15.000 thư/tuần thì phải dùng dịch vụ ngoài (M7) |
| Xuất Excel | `excelize` v2.11.1, font Arial | BSD-3 | **[Chốt]** font Arial |
| Đóng gói | Docker Compose | Apache-2.0 | |
| Quan sát hệ thống | Prometheus + Grafana + Loki | Apache-2.0; AGPLv3 | Cảnh báo qua email; Tempo để sau |

**Phương án lưu trữ tệp khác:** lưu thẳng trên đĩa, Nginx phục vụ trực tiếp. Với khoảng 5GB tệp trong 6 tháng đầu (mục 12.2), cách này đơn giản nhất và ít tốn RAM nhất. Vì mã Go chỉ gọi qua một lớp lưu trữ chung, có thể bắt đầu bằng đĩa rồi chuyển sang SeaweedFS khi cần mà không sửa nghiệp vụ. Tôi xếp SeaweedFS lên trước vì An Yênnn đã muốn dùng chuẩn S3.

### 3.6 Câu hỏi về công nghệ và câu trả lời

| # | Câu hỏi | Trả lời của An Yênnn (16/12/2026) |
|---|---|---|
| A | Chạy trên VPS khoảng 220 nghìn đồng/tháng hay máy chủ công ty? | **Máy chủ công ty**, IT vận hành. Cần IT cho biết cấu hình (tối thiểu 4GB RAM, mục 3.4e) và chỗ đặt sao lưu |
| B | Mobile, Desktop có trong phạm vi ra mắt không? | **Có Mobile**, dạng ứng dụng web cài được (PWA), không lên kho ứng dụng. Phạm vi: đọc bài, tìm kiếm, lưu bài; Bài của tôi, đọc góp ý. Không thông báo đẩy. Desktop sau ra mắt |
| C | Thay MinIO bằng gì? | **SeaweedFS** |
| D | Asynq + Valkey hay River? | **Asynq + Valkey**, kèm bảng outbox |
| E | Quy định về AGPLv3? | **Chưa biết, hỏi IT** (còn chờ) |

### 3.7 Ứng dụng di động dạng web cài được (PWA) [Đề xuất cách làm]

**Vì sao không dùng React Native:** An Yênnn quyết định không đưa ứng dụng lên kho. Theo hiểu biết của tôi, iPhone gần như không cài được ứng dụng React Native nếu không qua App Store, còn Android chỉ cài được tệp APK tải tay kèm cảnh báo "nguồn không xác định". PWA chạy trên cả hai, miễn phí, và dùng lại chính Next.js nên không phải viết bộ hiển thị khối lần nữa.

Cách làm đề xuất:
- Một PWA cho cả tên miền: Cổng đọc (Next.js) và các màn hình Bài của tôi, đọc góp ý (ứng dụng React) có giao diện cho điện thoại, đúng quyết định đã chốt về điện thoại.
- Có tệp mô tả ứng dụng (manifest) và biểu tượng. **Chốt 16/12/2026:** biểu tượng dùng logo BITEX EDU. Biểu tượng thu nhỏ từ logo gốc 1080 × 1080 (`assets/brand/bitexedu-logo-goc.png`), không chỉnh sửa logo. Đề xuất của Claude: logo có nền trong suốt, mà iPhone tô đen phần trong suốt của biểu tượng, nên đặt logo nguyên vẹn lên nền trắng; bản biểu tượng dạng "maskable" của Android chừa lề quanh logo để khi máy cắt tròn không mất chữ.
- Bộ nhớ đệm ngoại tuyến (service worker) chỉ giữ khung giao diện và tệp tĩnh; **không** lưu dữ liệu cá nhân (Bài của tôi, góp ý), để máy dùng chung không lộ thông tin. Không làm đọc bài khi mất mạng ở bản ra mắt.
- Android (Chrome) tự hiện lời mời cài. iPhone không tự mời: người dùng mở bằng Safari, bấm Chia sẻ → "Thêm vào MH chính". Cần một trang hướng dẫn ngắn.
- "Bấm thử" CASIO vẫn chạy trong PWA, vì PWA chính là trang web cùng tên miền `bitexedujournal.com` (chốt 22/12/2026, chưa đăng ký) đã khai báo với giả lập. Cần thử trên điện thoại thật khi có tên miền (T5.13, T6.06).
- Backend không phải làm thêm API riêng cho ứng dụng.

---

## 4. Mô hình dữ liệu [Đề xuất]

### 4.1 Danh sách bảng chính

Tên bảng, tên cột là **[Đề xuất]**. Trường nào do nghiệp vụ bắt buộc thì đặc tả mục 4 ghi nguồn.

| Nhóm | Bảng | Nội dung chính |
|---|---|---|
| Tài khoản | `users` | Số điện thoại (duy nhất sau chuẩn hoá), email, mật khẩu đã băm, họ tên, vai trò, `account_status` (Hoạt động, Tạm khóa, Đã xoá), `author_status` (Chưa xin, Chờ duyệt, Đã duyệt, Từ chối), lý do từ chối gần nhất, `registered_at`, `is_pilot` (tài khoản thí điểm) |
| | `author_profiles` | Hồ sơ tác giả: trường, tỉnh, khối dạy, môn. Chỉ có khi đăng ký tác giả hoặc nâng lên tác giả. Cấp học **không lưu riêng**, tính từ khối dạy (mục 5.1) |
| | `user_interests` | Môn và lớp quan tâm cho email tuần, chọn từ danh mục của tạp chí (nút Môn và Lớp trong `taxonomy_nodes`) |
| | `email_preferences` | Có nhận email tuần không; thời điểm và cách tắt (bấm "Hủy đăng ký" ở hòm thư, hay tự tắt trong hồ sơ) |
| | `terms_versions`, `terms_acceptances`, `terms_notices` | Phiên bản điều khoản; lần đồng ý (chỉ khi đăng ký tác giả hoặc nâng lên tác giả); lần gửi thông báo phiên bản mới |
| | `sessions`, `login_attempts`, `password_resets` | Phiên đăng nhập, lần đăng nhập sai, mã đặt lại mật khẩu (chỉ lưu bản băm) |
| | `account_events` | Mọi lần đổi hai trường trạng thái và mọi lần sửa hồ sơ: ai, lúc nào, lý do |
| | `account_deletion_requests` | Đề nghị xoá cần Admin xác nhận: Chờ xác nhận, Đã xác nhận, Đã huỷ, Bị từ chối (kèm lý do) |
| | `internal_devices` | Mã thiết bị nhân viên đã đăng nhập, để bỏ qua khi đếm lượt đọc |
| Danh mục | `provinces` | 34 đơn vị hành chính cấp tỉnh, nạp từ `References/danh-sach-34-tinh-thanh.md`, giữ tên và thứ tự **[Chốt]** |
| | `taxonomy_nodes` | Cây Môn → Lớp → Nhóm → Chuyên đề |
| | `genres`, `tags` | 4 thể loại, thẻ tự do |
| | `illustration_topics` | Chủ đề hình minh họa, ban đầu 8 chủ đề, bổ sung sau **[Chốt]** 24/12/2026 |
| | `holidays`, `banned_words` | Ngày nghỉ lễ, từ cấm (Admin khai báo) |
| Bài viết | `articles` | Một dòng cho mỗi bài: tác giả, mã số, trạng thái, con trỏ tới bản đang hiển thị và bản đang soạn, lần xuất bản đầu, gỡ và khôi phục, ghim nổi bật, dấu "đang được xem" (mục 4.2) |
| | `article_revisions` | Mỗi phiên bản: tiêu đề, sa-pô, phân loại, ảnh bìa, ô Phần mềm, nội dung JSON, **bản chụp tác giả** lúc xuất bản |
| | `revision_topics`, `revision_grades`, `revision_tags` | Chuyên đề, lớp, thẻ của từng phiên bản |
| | `review_submissions` | Mỗi lần gửi duyệt: phiên bản, thời điểm gửi, **hạn duyệt tính lúc gửi** và số ngày đã dùng, kết quả, thời điểm có kết quả, cờ rút về, cờ bài của nhân viên. Dùng cho hàng chờ quá hạn và chỉ số duyệt đúng hạn (mục 9.1) |
| | `review_events` | Nhật ký đổi trạng thái bài: người, thời điểm, nhận xét, cờ tự duyệt, cờ rút bài **[Chốt]** |
| | `review_comments` | Góp ý của Biên tập viên, gắn vào mã khối |
| Tệp | `media` | Ảnh, video, ảnh LCD: chủ sở hữu, bài dùng, đường dẫn, cỡ, loại, các bản thu nhỏ |
| | `cover_library` | Ảnh trong kho chung: nhãn môn, chuyên đề, nguồn, quyền sử dụng |
| | `illustrations`, `illustration_variants` | Hình minh họa: chủ đề hình, từ khóa, kiểu nét và kiểu màu, nguồn, giấy phép, tác giả, trạng thái duyệt |
| Tương tác | `comments` | Bình luận và trả lời: bài, `parent_id` (chỉ một tầng), tài khoản (nếu đã đăng nhập), nhãn do hệ thống gắn, tên hiển thị, email khách, nội dung, mã thiết bị, IP đã băm, trạng thái |
| | `comment_reports`, `comment_actions` | Báo cáo theo mã Q1–Q5; thao tác kiểm duyệt |
| | `device_blocks` | Thiết bị hoặc IP bị chặn, thời hạn |
| | `article_likes`, `saved_articles` | Thích theo thiết bị; lưu bài cho tài khoản |
| Số liệu | `article_views`, `reader_events` | Lượt đọc theo thiết bị và ngày, lượt "Bấm thử", thời gian đọc |
| | `share_links` **[Đề xuất]** 29/12/2026 | Tài khoản, loại, bài hoặc sự kiện, lúc chia sẻ lần đầu; duy nhất theo (tài khoản, bài hoặc sự kiện). Cột `public_id` (duy nhất) thêm vào `users` |
| | `share_visits` **[Đề xuất]** 29/12/2026 | Người truy cập từ đường dẫn: duy nhất theo (`share_link_id`, mã thiết bị), bỏ qua người chia sẻ và nhân viên |
| | `ambassador_scores` **[Đề xuất]** 29/12/2026 | Điểm theo (tài khoản, tháng): bốn thành phần và tổng. Việc nền tính lại tháng hiện tại mỗi giờ từ dữ liệu gốc, nên bài bị gỡ, bình luận bị ẩn tự trừ điểm; tháng đã qua thì khóa. Trang chủ đọc bảng này, không tính lúc mở trang |
| Thông báo | `notifications`, `outbox` | Thông báo trong web; hộp thư đi của mọi việc nền (mục 3.4b) |
| | `email_messages` | Mỗi email đã xếp gửi: người nhận, mẫu thư, trạng thái, số lần thử, lỗi trả về |
| | `digest_runs`, `digest_deliveries`, `digest_clicks` | Email tuần: mỗi đợt gửi (mốc "bài mới" từ lần gửi trước), mỗi người nhận trong đợt, mỗi lượt bấm vào bài (mục 5.4) |
| Quản trị | `audit_log`, `settings` | Nhật ký thao tác quản trị; các tham số Admin chỉnh được (đặc tả mục 9) |
| | `monthly_counters` | Bộ đếm theo tháng không nhận ra được người, ví dụ số tài khoản đã xoá (mục 9.1) **[Chốt]** 24/12/2026 |

**Bảng có chủ** **[Chốt]** 24/12/2026: mỗi bảng có một mô-đun chủ, chỉ mô-đun chủ được ghi; mô-đun khác gọi hàm của mô-đun chủ. Cổng đọc và báo cáo được đọc bảng của mô-đun khác. Danh sách chủ bảng ở `ARCHITECTURE.md` mục 2.3.

### 4.2 Bài viết và phiên bản: lời giải cho "sửa bài đã xuất bản"

Yêu cầu **[Chốt]**: bài đã xuất bản mà được sửa thì phải duyệt lại; trong lúc chờ, bản cũ vẫn hiển thị.

Cách lưu đề xuất:

```
articles
  id, author_id, slug, status,
  published_revision_id   → bản người đọc đang thấy (rỗng nếu chưa từng xuất bản)
  working_revision_id     → bản giáo viên đang sửa hoặc đang chờ duyệt
  first_published_at      → lần xuất bản đầu tiên, dùng để đếm "bài mới trong tháng"
  removed_at, removed_by, removed_reason     → khi Admin gỡ (Đã gỡ)
  restored_at, restored_by, restored_reason  → khi Admin khôi phục
  pinned_at, pinned_by    → bài nổi bật trên trang chủ
  viewing_by, viewing_at  → dấu "đang được xem" của BTV
  copied_from_article_id  → bài chép từ bài bị từ chối (ST-15)

article_revisions
  id, article_id, number, state, lock_version,
  title (≤ 120), sapo (≤ 300), level, subject, genre,
  exam_types              → loại đề, chỉ với thể loại Đề và lời giải (PL-04, chốt 27/12/2026)
  cover_media_id, cover_crop, software_name, software_version,
  content (JSONB), content_text (chữ thuần để tìm kiếm),
  author_name, author_school, author_province  → bản chụp lúc xuất bản
  created_at, submitted_at, decided_at, decided_by
```

- Khi giáo viên bấm sửa một bài đã xuất bản, hệ thống chép bản đang hiển thị thành một phiên bản mới. Người đọc vẫn thấy `published_revision_id` cho đến khi bản mới được duyệt.
- Khi duyệt, chỉ cần đổi con trỏ `published_revision_id` trong một giao dịch. Không có lúc nào trang bài trống.
- Bản cũ được giữ lại, nên Biên tập viên so sánh được bản sửa với bản đang hiển thị, và Admin xem được lịch sử phiên bản **[Chốt]** mục 2.
- **Đếm số bài**: "Bản sửa của bài cũ không tính là bài mới" **[Chốt]** → đếm theo `first_published_at`, không đếm theo số lần duyệt. Khôi phục bài Đã gỡ giữ nguyên `first_published_at` **[Chốt]** 22/12/2026, nên cũng không thành bài mới.
- **Bản chụp tác giả** **[Chốt]** 22/12/2026: lúc một phiên bản được xuất bản, máy chủ chép họ tên, trường, tỉnh hiện tại của tác giả vào phiên bản đó, trong cùng giao dịch duyệt. Trang bài đọc bản chụp; trang tác giả đọc hồ sơ hiện tại. Nhờ vậy xoá tài khoản không phải chép thêm gì: bài đã có sẵn tên, trường, tỉnh "như lúc xuất bản" (điều khoản Điều 8.3).
- **Bản sửa bị trả về hay từ chối** **[Chốt]** 22/12/2026: chỉ đổi trạng thái của phiên bản đang soạn; `published_revision_id` không đổi. Bản sửa bị từ chối thì đóng lại, `working_revision_id` về rỗng; muốn sửa nữa thì tạo bản sửa mới từ bản đang hiển thị.

**Góp ý theo khối.** Mỗi khối trong nội dung JSON có một mã cố định (`block_id`) do trình soạn thảo tạo và máy chủ kiểm tra là không trùng. Góp ý lưu `revision_id` và `block_id`. Khi giáo viên sửa, khối giữ nguyên mã nên góp ý vẫn bám đúng chỗ. Khối bị xoá thì góp ý chuyển sang nhóm "Khối đã xoá" để Biên tập viên vẫn đọc được.

**Lưu nháp tự động an toàn.** Studio lưu sau khoảng 2 giây ngừng gõ (bản frontend). Nếu giáo viên mở bài ở hai thẻ trình duyệt, bản lưu sau sẽ đè bản trước. Đề xuất: mỗi lần lưu gửi kèm `lock_version`; máy chủ thấy lệch thì từ chối và Studio báo "Bài đang được sửa ở nơi khác".

### 4.3 Nội dung bài lưu dạng JSON có lược đồ

Nội dung là cây khối ProseMirror (bản frontend đề xuất). Máy chủ **không tin** dữ liệu trình duyệt gửi lên, mà kiểm tra lại theo lược đồ trước khi lưu:

| Khối | Dữ liệu lưu | Máy chủ kiểm tra |
|---|---|---|
| Đoạn văn, tiêu đề, bảng, hộp ghi nhớ | Chữ và định dạng | Chỉ các định dạng cho phép; liên kết chỉ `http`, `https` |
| Công thức | Mã LaTeX | Dựng thử bằng KaTeX, lỗi thì báo; không cho lệnh KaTeX nguy hiểm (`\href` tới `javascript:`) |
| Khối CASIO | Đời máy, keylog, ảnh LCD, chú thích, kết quả | Xem mục 7 |
| Ảnh, video | Mã tệp trong `media` | Tệp phải thuộc bài này hoặc thuộc kho chung |
| Hình minh họa | Mã hình, kiểu nét hoặc màu, lớp chú thích (tọa độ tương đối 0–1) | Hình phải đã được duyệt; tọa độ trong khoảng 0–1 |
| YouTube | Mã video | Chỉ nhận đường dẫn YouTube, lưu mã video chứ không lưu mã nhúng |

Mọi chữ được chuẩn hoá Unicode dạng NFC khi lưu (mục 8 giải thích vì sao).

### 4.4 Cây chuyên đề

```
taxonomy_nodes
  id, parent_id, kind (subject | grade | group | topic),
  subject, grade, code (x.y với chuyên đề học tập), name,
  sort_order, is_active, source (gdpt2018 | admin)
```

- Nạp ban đầu bằng một tệp kịch bản đọc `References/danh-muc-chu-de-theo-mon-lop.md`. Kịch bản phải tự đếm và dừng nếu không ra đúng 281 mục lá, gồm 245 chủ đề và 36 chuyên đề học tập, theo bảng tổng hợp đầu tệp (T2.10). Cùng kịch bản nạp `References/danh-sach-34-tinh-thanh.md`, dừng nếu không đúng 34 dòng.
- Tên môn và tên chuyên đề dùng **"Vật lý"** **[Chốt]** 23/12/2026, đúng như danh mục đã sửa (ví dụ "Vật lý nhiệt"); kịch bản lấy tên từ danh mục, không lấy từ tệp chương trình gốc (vẫn ghi "Vật lí"). Tìm kiếm phải coi "lí" và "lý" là một (mục 8).
- Các quy tắc riêng **[Chốt]** được kiểm tra ở máy chủ khi gửi duyệt, không chỉ ở giao diện:
  - Vật lý: chuyên đề nằm thẳng dưới lớp, không có nút `group`.
  - KHTN: chỉ lớp 6–9, nhóm là 1 trong 4 mạch.
  - Tiểu học chỉ có Toán và Khác.
  - Vật lý, Hóa học, Sinh học **chỉ** gắn THPT (lớp 10–12) **[Chốt]** 16/12/2026; máy chủ từ chối cấp học khác.
  - Môn Khác: nút do Admin tạo (`source = admin`).
  - Chuyên đề chọn cho bài phải thuộc đúng môn và một trong các lớp đã chọn.
  - Thể loại Đề và lời giải: cần ít nhất một **loại đề** thay cho chuyên đề **[Chốt]** 27/12/2026 (bảy loại, quy tắc theo lớp ở đặc tả PL-04). **[Đề xuất]** Máy chủ kiểm tra cả quy tắc theo lớp.
- **Admin không xoá được chuyên đề đang có bài dùng**, chỉ ẩn (`is_active = false`). Lý do: xoá sẽ làm bài cũ mất phân loại và hỏng đường dẫn trang chuyên đề.
- Các nút Môn và Lớp được tạo sẵn, nên trang môn, trang lớp, trang chuyên đề dùng chung một cách truy vấn.

### 4.5 Ảnh và quyền sở hữu

Quy tắc **[Chốt]**: ảnh giáo viên tự tải lên thuộc giáo viên, chỉ dùng cho bài đó, cho đến khi Admin đưa vào kho chung; việc này không cần giáo viên đồng ý; ảnh đã vào kho chung thì mọi thành viên dùng được.

```
media
  id, owner_id, article_id (rỗng nếu thuộc kho chung),
  kind (image | video | lcd | illustration-proposal),
  scope (article | library), original_path, variants (JSON),
  mime, bytes, width, height, sha256, created_at
```

- Máy chủ kiểm tra: ảnh có `scope = article` chỉ được chèn vào đúng `article_id` của nó.
- Admin "đưa vào kho chung" là đổi `scope` sang `library`, thêm dòng trong `cover_library` (nhãn môn, chuyên đề, nguồn, quyền sử dụng), và ghi `audit_log`.
- `sha256` giúp phát hiện ảnh trùng khi đưa vào kho, và đếm "ảnh nào đang được nhiều bài dùng" **[Chốt]** mục 4.

---

## 5. Máy trạng thái và quy tắc máy chủ phải giữ

Bảng chuyển trạng thái đầy đủ nằm ở đặc tả mục 5. Mục này nói máy chủ giữ các bảng đó bằng cách nào, và ghi rõ chỗ nào là **[Đề xuất]** của bản backend.

Mọi lần đổi trạng thái chỉ đi qua một hàm duy nhất của mô-đun. Hàm này kiểm tra quyền, kiểm tra trạng thái hiện tại, ghi nhật ký và ghi việc cần làm (thông báo, email) vào bảng `outbox` trong cùng một giao dịch; việc nền đọc bảng này để xếp sang Asynq (mục 3.4b). Nhờ vậy không có đường nào đổi trạng thái mà thiếu nhật ký **[Chốt]**.

### 5.1 Tài khoản

**Hai trường trạng thái** **[Chốt]** 21/12/2026. Giáo viên nhận tin dùng ngay không cần duyệt, rồi nâng lên tác giả trên chính tài khoản đó, nên một trường không đủ:
- `users.account_status`: Hoạt động, Tạm khóa, Đã xoá. Quyết định có đăng nhập được không.
- `users.author_status`: Chưa xin, Chờ duyệt, Đã duyệt, Từ chối. Quyết định có gửi bài duyệt được không.

**Trạng thái tài khoản**

| Từ | Sang | Ai | Máy chủ làm gì |
|---|---|---|---|
| (mới) | Hoạt động | Giáo viên | Đăng ký nhánh nhận tin hoặc nhánh tác giả hợp lệ. Số điện thoại chưa dùng sau chuẩn hoá |
| Hoạt động | Tạm khóa | Admin | Huỷ mọi phiên ngay. **[Đề xuất]** Bắt buộc lý do |
| Tạm khóa | Hoạt động | Admin | |
| Hoạt động | Đã xoá | Giáo viên | Chỉ khi chưa có bài nào từng xuất bản **và** `author_status` vẫn là Chưa xin; đã nhập lại mật khẩu. Xoá ngay **[Chốt]** 22/12/2026 |
| Hoạt động, Tạm khóa | Đã xoá | Admin | Xác nhận đề nghị xoá (`account_deletion_requests`), hoặc xoá tài khoản tạm khóa sau khi xác minh qua thông tin liên hệ ở điều khoản |

**Quyền viết bài**

| Từ | Sang | Ai | Máy chủ làm gì |
|---|---|---|---|
| (mới) | Chưa xin | Giáo viên | Đăng ký nhánh nhận tin; không có dòng `terms_acceptances` |
| (mới), Chưa xin | Chờ duyệt | Giáo viên | Hồ sơ tác giả đủ; đã đánh dấu đồng ý điều khoản bản hiện hành → ghi `terms_acceptances`. Vào hàng chờ tài khoản; thông báo Admin |
| Chờ duyệt | Đã duyệt | Admin | Thông báo trong web và email |
| Chờ duyệt | Từ chối | Admin | Bắt buộc lý do; thông báo trong web và email |
| Từ chối | Chờ duyệt | Giáo viên | Sửa hồ sơ rồi gửi lại; không tạo tài khoản mới; lịch sử từ chối giữ trong `account_events` **[Chốt]** 16/12/2026 |

**Quy tắc máy chủ**
- **Ai tạo được bài:** tài khoản Hoạt động có `author_status` khác Chưa xin, và BTV, Admin. **Ai gửi duyệt được:** `author_status` Đã duyệt, hoặc BTV, Admin. Chờ duyệt và Từ chối vẫn soạn nháp được **[Chốt]**.
- **Cấp học** **[Chốt]** 22/12/2026: không có ô nhập. Máy chủ tính từ khối dạy (1–5 Tiểu học, 6–9 THCS, 10–12 THPT), dùng cho bộ lọc trang Cộng đồng, không trả ra trang công khai. **[Đề xuất]** Tính khi đọc (không lưu cột riêng), để không bao giờ lệch với khối dạy.
- **Sửa hồ sơ** **[Chốt]** 22/12/2026: có hiệu lực ngay; ghi `account_events`; hàng chờ tài khoản của Admin có dòng "đã sửa hồ sơ" để xem sau. Bài đã xuất bản không đổi vì đọc bản chụp (mục 4.2).
- **Phiên:** **[Đề xuất]** phiên lưu trong cơ sở dữ liệu (cookie phiên), không dùng JWT, vì tạm khóa phải có hiệu lực ngay.
- **Quên mật khẩu** **[Chốt]** 16/12/2026: chỉ qua đường dẫn gửi tới email đã khai. Cách làm **[Đề xuất]**:
  - Nhập số điện thoại; trang luôn báo cùng một câu "Nếu số này đã đăng ký, đường dẫn đã được gửi tới email của tài khoản".
  - Đường dẫn dùng một lần, hết hạn sau 30 phút; chỉ lưu bản băm của mã.
  - Đặt lại xong thì huỷ mọi phiên cũ và gửi email "mật khẩu vừa được đổi".
  - Tối đa 3 yêu cầu mỗi giờ cho một số.
  - Email khai sai thì không tự lấy lại được tài khoản; form đăng ký bắt nhập email hai lần.
- **Tạm khóa** **[Chốt]**: bài đã xuất bản vẫn hiển thị; không có trên bảng xếp hạng, không tính vào số tác giả; trang tác giả vẫn mở, không ghi bị khóa (22/12/2026). **[Đề xuất]** Không nhận email tuần.
- **Điều khoản phiên bản mới** **[Chốt]** 16/12/2026: chỉ thông báo trong web và qua email cho giáo viên tác giả (người đã có `terms_acceptances`); giáo viên nhận tin không nhận. Tiếp tục dùng là đồng ý. **[Đề xuất]** `terms_notices` ghi thời điểm gửi cho từng người làm căn cứ.

**Xoá tài khoản.** Có hai đường **[Chốt]** 22/12/2026 (câu M12, phương án B):
- **Xoá ngay:** tài khoản chưa có bài nào từng xuất bản và chưa từng xin quyền viết bài (phần lớn là giáo viên nhận tin). Máy chủ kiểm tra cả hai điều kiện trong cùng giao dịch xoá, rồi xoá toàn bộ dữ liệu của tài khoản. Không qua Admin.
- **Qua Admin:** các tài khoản khác. Đề nghị vào hàng chờ tài khoản; giáo viên huỷ được khi Admin chưa xác nhận; Admin xác nhận hoặc từ chối kèm lý do.
- Khi Admin xác nhận **[Chốt]** 16/12/2026: bài đã xuất bản giữ nguyên, kèm bản chụp tên, trường, tỉnh; ảnh tự tải lên nằm trong bài đã xuất bản (kể cả ảnh bìa) giữ, vẫn `scope = article`; ảnh đã vào kho chung giữ; trang tác giả giữ, cùng ảnh tác giả (chốt 27/12/2026), kèm dòng "Tác giả không còn hoạt động trên tạp chí"; nháp, bài bị từ chối, bài chờ duyệt, cần chỉnh sửa, ảnh không nằm trong bài đã xuất bản (trừ ảnh tác giả) bị xoá. **[Đề xuất]** Không xoá dòng `users` mà chuyển `account_status` sang Đã xoá, xoá trắng số điện thoại, email, mật khẩu, huỷ phiên; số điện thoại được giải phóng. Bài đã xuất bản đang có bản sửa thì chỉ xoá bản sửa. `review_events` của bài bị xoá chỉ giữ dòng "bài đã xoá theo tài khoản", không giữ nội dung. Việc xoá chạy trong một giao dịch và ghi `audit_log`.
- Hệ quả cho số liệu **[Chốt]** 23/12/2026 (câu 16): chỉ số 15.000 và con số trên trang Cộng đồng chỉ đếm tài khoản chưa xoá, nên xoá ngay toàn bộ dữ liệu không làm sai chỉ số và không phải giữ dòng ẩn danh nào.

### 5.2 Bài viết

Trạng thái: Nháp, Chờ duyệt, Cần chỉnh sửa, Từ chối, Đã xuất bản, Đã gỡ. Bảng đầy đủ ở đặc tả mục 5.2. Hàm đổi trạng thái bài nằm ở mô-đun Duyệt bài; Studio chỉ ghi con trỏ bản đang soạn **[Chốt]** 24/12/2026.

| Từ | Sang | Ai | Máy chủ làm gì |
|---|---|---|---|
| (mới) | Nháp | Tác giả có quyền tạo bài (mục 5.1) | Tạo bài và phiên bản 1 |
| Nháp, Cần chỉnh sửa | Chờ duyệt | Tác giả | Kiểm tra quyền gửi và điều kiện gửi duyệt (dưới bảng); tạo dòng `review_submissions` kèm hạn duyệt |
| Chờ duyệt | Nháp (rút bài) | Tác giả | Chỉ khi không có dấu "đang được xem" còn hiệu lực **[Chốt]**; lần gửi đánh dấu rút về |
| Chờ duyệt | Đã xuất bản | BTV, Admin (kể cả bài của chính mình **[Chốt]**) | Đặt `published_revision_id`, ghi `first_published_at` nếu là lần đầu, chụp thông tin tác giả, xoá đệm Cloudflare các trang liên quan |
| Chờ duyệt | Cần chỉnh sửa | BTV, Admin | **[Đề xuất]** Có ít nhất một góp ý hoặc nhận xét |
| Chờ duyệt | Từ chối | BTV, Admin | Bắt buộc lý do. Bài chưa từng xuất bản: trạng thái cuối, không gửi lại được **[Chốt]** 22/12/2026 |
| Đã xuất bản | (có bản sửa) | Tác giả | Chép bản đang hiển thị thành phiên bản mới; bản cũ vẫn hiển thị |
| Đã xuất bản | Đã gỡ | Admin | **[Đề xuất]** Bắt buộc lý do; trang bài trả mã 410; xoá đệm |
| Đã gỡ | Đã xuất bản | Admin | Bắt buộc lý do **[Chốt]** 22/12/2026; giữ đường dẫn và `first_published_at` |
| Nháp, Cần chỉnh sửa, Từ chối (chưa từng xuất bản) | (xoá) | Tác giả | **[Chốt]** 22/12/2026. Xoá bài và ảnh chỉ thuộc bài đó; `review_events` giữ dòng "tác giả xoá bài" |
| Từ chối | (chép thành bài mới) | Tác giả | Tạo bài Nháp mới cùng nội dung và phân loại, ghi `copied_from_article_id`; bài cũ giữ Từ chối **[Chốt]** 22/12/2026 |

**Điều kiện gửi duyệt** **[Chốt]**: tiêu đề (tối đa 120 ký tự), sa-pô (tối đa 300 ký tự), cấp học, lớp, môn, ít nhất một chuyên đề, thể loại, ảnh bìa; phân loại đúng PL-R1 – PL-R9. Ô Phần mềm không bắt buộc và chỉ nhận khi thể loại là Ứng dụng phần mềm.

- **[Đề xuất]** Đếm ký tự theo ký tự người đọc nhìn thấy (grapheme), sau khi chuẩn hoá NFC. Nếu đếm theo đơn vị mã của JavaScript, chữ tiếng Việt gõ ở dạng tổ hợp (NFD) sẽ bị tính dài hơn thực tế.
- **Dấu "đang được xem"** **[Đề xuất]**: khi BTV mở bài trong hàng chờ, máy chủ ghi `viewing_by`, `viewing_at`. Dấu hết hiệu lực sau 30 phút không thao tác (tham số Admin chỉnh), hoặc khi BTV đóng bài mà chưa quyết định. Lệnh rút và lệnh mở bài khóa cùng một dòng `articles` (`SELECT … FOR UPDATE`), nên chỉ một trong hai thành công (T4.02). Dấu này cũng báo cho BTV khác để không duyệt trùng.
- **Tự duyệt** **[Chốt]**: bài của BTV, Admin vẫn qua Chờ duyệt (**[Đề xuất]**, để kiểm tra đủ điều kiện); `review_events` có cờ `self_approved`; báo cáo số bài theo từng BTV tách riêng số bài tự duyệt.
- **Quá hạn duyệt** **[Chốt]**: Chờ duyệt quá N ngày làm việc (mặc định 3, Admin chỉnh), không tính thứ Bảy, Chủ nhật và ngày trong `holidays`, theo giờ Việt Nam. **Hạn được tính và lưu vào `review_submissions` lúc gửi** **[Chốt]** 22/12/2026, nên Admin đổi N chỉ áp dụng cho lần gửi sau; hàng chờ và báo cáo dùng cùng một hạn. Admin khai báo ngày lễ sau khi bài đã gửi cũng **không tính lại** hạn đã lưu, kể cả lần gửi chưa có kết quả **[Chốt]** 23/12/2026 (câu 17). Như vậy hạn chỉ phụ thuộc lịch ngày lễ có trong `holidays` tại lúc gửi. Hệ quả: một bài gửi ngay trước ngày nghỉ bù công bố muộn có thể bị đánh dấu quá hạn và tính là trễ; muốn tránh thì Admin khai báo ngày lễ sớm. **[Đề xuất]** Màn hình Cài đặt ngày lễ ghi rõ câu này khi Admin thêm một ngày nằm trong hạn của bài đang chờ.
- **Đã gỡ** **[Chốt]** 22/12/2026: tác giả thấy bài và lý do gỡ trong Bài của tôi, không tự sửa hay gửi lại.

### 5.3 Bình luận

| Trạng thái | Người đọc thấy | Do đâu |
|---|---|---|
| Hiển thị | Có | Mặc định: hiện ngay **[Chốt]** |
| Bị giữ lại | Không | Lớp 1 tự động: từ 2 liên kết trở lên, có số điện thoại, trùng nội dung, có từ cấm **[Chốt]** |
| Tự ẩn do báo cáo | Không | Đủ 3 báo cáo từ 3 thiết bị khác nhau **[Chốt]** |
| Tác giả ẩn tạm | Không | Tác giả bài ẩn; chuyển lên hàng chờ Biên tập viên **[Chốt]** |
| Đã ẩn, Đã xoá | Không | Biên tập viên quyết định, ghi mã quy tắc Q1–Q5 **[Chốt]** |

Thang xử lý **[Chốt]**: lần 1 ẩn và nhắc, lần 2 chặn 7 ngày, lần 3 chặn vĩnh viễn. Máy chủ đếm số lần vi phạm theo thiết bị trong `comment_actions` và gợi ý mức chặn cho Biên tập viên.

**[Đề xuất]** Mọi con số (3 bình luận / 5 phút, 2.000 ký tự, 3 báo cáo) lưu trong bảng `settings`, vì tài liệu đề xuất ghi "Admin vẫn chỉnh được sau này" **[Chốt]** mục 11.

**Bổ sung 22/12/2026 [Chốt]**
- **Trả lời một tầng:** `parent_id` chỉ trỏ tới bình luận gốc; máy chủ từ chối trả lời vào một trả lời. Trả lời đi qua cùng giới hạn tần suất, độ dài và ba lớp kiểm duyệt.
- **Nhãn:** máy chủ gắn theo tài khoản lúc lưu: Tác giả (tác giả của chính bài), Biên tập viên (BTV và Admin), Giáo viên (mọi giáo viên khác đã đăng nhập); khách không có nhãn. Trình duyệt gửi lên nhãn nào cũng bỏ qua, nên không giả được nhãn. Tên hiển thị điền sẵn họ tên, sửa được.
- **Thông báo cho tác giả:** bình luận hoặc trả lời mới ở trạng thái Hiển thị trên bài của mình → thông báo trong web, không email. **[Đề xuất]** Bình luận bị giữ lại thì chưa báo, chỉ báo khi BTV cho hiện; gộp nhiều bình luận của cùng một bài thành một thông báo chưa đọc, để bài nhiều bình luận không làm ngập danh sách.

### 5.4 Thông báo và email

**Ma trận sự kiện** theo đặc tả mục 7.1 (TB-01 – TB-11). Mọi email đi qua `outbox` → Asynq → `email_messages`; mỗi việc có mã duy nhất nên chạy lại không gửi trùng (đã thử chức năng chặn trùng mã, mục 3.4a).

**Email tóm tắt buổi sáng cho nhân viên** (TB-06) **[Chốt]** 16/12/2026: mỗi sáng ngày làm việc gửi BTV, Admin danh sách việc còn tồn, kể cả bài quá hạn. **[Đề xuất]** Gửi lúc 7 giờ giờ Việt Nam; không có việc tồn thì không gửi; mã việc theo ngày nên chạy lại không gửi hai lần; không gửi thứ Bảy, Chủ nhật, ngày lễ.

**Email tuần cho người nhận tin** (TB-07). Các điểm **[Chốt]** 21–22/12/2026: gửi sáng thứ Bảy từ 8 giờ, rải trong vài giờ, Admin chỉnh được ngày giờ; "bài mới" là bài xuất bản lần đầu từ lần gửi trước; tuần không có bài phù hợp thì không gửi; thư có đường dẫn mở từng bài và đường dẫn đổi môn, lớp, không có đường dẫn hủy trong thân thư; hòm thư tự hiện nút hủy nhờ tiêu đề `List-Unsubscribe` một lần bấm; đo bằng lượt bấm vào bài, không đo tỉ lệ mở; nhân viên mặc định không nhận.

Cách làm **[Đề xuất]**:
1. **Mở đợt gửi.** Việc nền tạo một dòng `digest_runs` với mốc `from` = thời điểm bắt đầu của đợt trước, `to` = thời điểm bắt đầu đợt này. Bài mới là bài có `first_published_at` trong khoảng đó và đang Đã xuất bản. Lấy mốc theo đợt trước chứ không theo "7 ngày", để Admin đổi lịch không làm sót hay trùng bài **[Chốt]**.
2. **Chọn người nhận.** Tài khoản Hoạt động, bật nhận email tuần, có ít nhất một môn và một lớp quan tâm. **[Đề xuất]** Bỏ tài khoản Tạm khóa, Đã xoá, đã bấm hủy. Bài khớp khi cùng môn và có ít nhất một lớp nằm trong các lớp đã chọn. Ai không có bài khớp thì không có thư.
3. **Ghi trước, gửi sau.** Mỗi người nhận có một dòng `digest_deliveries` (khóa duy nhất: đợt, người nhận) được ghi **trước khi** xếp việc gửi. Ngay trước khi gửi, dòng chuyển sang "đang gửi"; gửi xong thì chuyển "đã gửi". Khi chạy tiếp, việc nền chỉ gửi dòng còn "chờ gửi"; dòng kẹt ở "đang gửi" (chưa rõ kết quả) thì bỏ qua **[Chốt]** 24/12/2026. Nhờ vậy không ai nhận hai thư (tiêu chí T5.06); đổi lại, người ở dòng bị kẹt có thể lỡ thư của tuần đó.
4. **Gửi rải.** Asynq xếp việc với tốc độ giới hạn theo hạn mức IT cho biết (M7). Ví dụ phép tính: 15.000 thư trong 4 giờ là khoảng 63 thư mỗi phút. Con số thật phụ thuộc hạn mức SMTP. Email đặt lại mật khẩu và kết quả duyệt đi hàng đợi ưu tiên riêng, không phải chờ sau email tuần **[Chốt]** 24/12/2026.
5. **Đường dẫn trong thư.** Mỗi đường dẫn bài có dạng `/e/c/{mã}` (mã ký bằng khóa bí mật, chứa đợt, người nhận, bài). Máy chủ ghi một dòng `digest_clicks` rồi chuyển hướng 302 tới trang bài. Đường dẫn đổi môn, lớp `/e/quan-tam/{mã}` mở được không cần đăng nhập (TK-09) **[Đề xuất]**: mã ký, hết hạn sau 30 ngày, chỉ đổi được môn, lớp quan tâm, không xem được thông tin khác.
6. **Hủy một lần bấm.** Thư có `List-Unsubscribe: <https://bitexedujournal.com/e/huy/{mã}>` và `List-Unsubscribe-Post: List-Unsubscribe=One-Click` (chuẩn RFC 8058, theo hiểu biết của tôi đây là dạng Gmail đòi với người gửi số lượng lớn). Khi hòm thư gọi `POST` tới đường dẫn đó, máy chủ tắt email tuần của người nhận, không hỏi thêm, không cần đăng nhập. `GET` tới cùng đường dẫn không được tự tắt, vì một số bộ quét thư tự mở đường dẫn.
7. **Xác thực tên miền gửi thư:** SPF, DKIM, DMARC cho `bitexedujournal.com`, thử vào hộp thư đến Gmail và Outlook trước khi chọn cách gửi (T2.13). Thư bị trả lại do địa chỉ không tồn tại thì **[Đề xuất]** sau 3 lần liên tiếp tự tắt email tuần của địa chỉ đó, vì gửi mãi vào địa chỉ hỏng làm giảm uy tín tên miền.

**Chưa kiểm chứng được:** quy định của Google về người gửi số lượng lớn (khoảng 5.000 thư/ngày tới Gmail, bắt buộc hủy một lần bấm) tôi ghi theo hiểu biết và theo đặc tả; môi trường làm việc không mở được trang của Google để đọc bản hiện hành. Cần đọc lại khi làm T2.13.

---

## 6. API chính [Đề xuất]

Dạng REST, dữ liệu JSON, tiền tố `/api/v1`. Mọi kiểm tra quyền nằm ở Go (QT-14).

**Sửa 23/12/2026 (phát hiện P5 của kế hoạch):** bản 16/12/2026 ghi Cổng đọc "gọi thẳng hàm của mô-đun, không cần đi qua HTTP". Câu đó viết cho phương án cũ (backend TypeScript dựng trang). Với Go + Next.js, Next.js là tiến trình riêng nên phải gọi **API đọc công khai** của Go qua mạng nội bộ (`/api/v1/public/...`). API này chỉ trả kiểu `PublicAuthor` và bài Đã xuất bản (mục 11), có phép quét tự động số điện thoại, email mỗi lần đẩy mã (T4.06).

| Nhóm | Đường dẫn tiêu biểu | Ai gọi |
|---|---|---|
| Trang công khai (Next.js dựng) | `/bai/{slug}`, `/mon/{mon}`, `/lop/{lop}`, `/chuyen-de/{id}`, `/tac-gia/{id}`, `/cong-dong`, `/tim-kiem?q=`, `/luu-tru/{nam}/{thang}`, `/bai-da-luu` | Mọi người |
| API đọc công khai | `GET /api/v1/public/articles/{id}`, `/public/home` (bài ghim, bài mới, đọc nhiều tuần này, 3 con số Cộng đồng), `/public/listing?subject=&grade=&topic=&genre=&exam=`, `/public/authors/{id}`, `/public/community?period=&subject=&level=&province=`, `/public/search?q=`, `/public/archive/{nam}/{thang}`, `/public/taxonomy`; thêm **[Chốt]** 24/12/2026: `/public/articles/{id}/comments`, `/public/provinces`, `/public/terms/current` | Next.js |
| Tài khoản | `POST /api/v1/auth/register` (trường `kind`: nhận tin hoặc tác giả), `/login`, `/logout`, `/password-reset/request`, `/password-reset/confirm`; `GET/PUT /api/v1/me`, `PUT /me/password`, `PUT /me/interests`, `POST /me/author-application` (nâng lên tác giả hoặc gửi lại sau từ chối), `POST /me/delete` (xoá ngay hoặc tạo đề nghị, tuỳ điều kiện ở mục 5.1), `DELETE /me/delete-request` (huỷ đề nghị) | Giáo viên |
| Studio | `POST /api/v1/articles`, `PUT /articles/{id}/draft` (kèm `lock_version`), `POST /articles/{id}/submit`, `/withdraw`, `/revise` (tạo bản sửa), `/copy` (chép bài bị từ chối), `DELETE /articles/{id}` (bài chưa từng xuất bản), `GET /articles/mine?status=`; thêm **[Chốt]** 24/12/2026: `GET /articles/{id}` (mở bài của mình kèm góp ý), `DELETE /articles/{id}/revision` (bỏ bản sửa đang soạn) | Tác giả |
| Tệp | `POST /api/v1/media` (ảnh, video), `POST /api/v1/media/lcd` (ảnh màn hình giả lập) | Tác giả |
| Kho | `GET /api/v1/covers?subject=&topic=`, `GET /api/v1/illustrations?q=&group=`, `POST /api/v1/illustrations/proposals` | Tác giả |
| Duyệt | `GET /api/v1/review/queue`, `POST /review/{article}/open`, `/close`, `GET /review/{rev}/diff`, `POST /review/{rev}/comments`, `POST /review/{rev}/decision`, `GET /review/{article}/history` | BTV, Admin |
| Tương tác | `POST /api/v1/articles/{id}/comments` (có `parent_id` khi trả lời), `/comments/{id}/report`, `/comments/{id}/author-hide`, `/articles/{id}/like`, `/views`, `/events`; `GET/POST/DELETE /api/v1/me/saved`, `POST /me/saved/merge` (gộp danh sách trên trình duyệt khi đăng nhập) | Mọi người; phần `/me` cần đăng nhập |
| Email | `GET /e/c/{mã}` (đếm lượt bấm rồi chuyển tới bài), `GET/POST /e/quan-tam/{mã}` (đổi môn, lớp), `POST /e/huy/{mã}` (hủy một lần bấm) | Người nhận thư, không cần đăng nhập |
| Admin | `/api/v1/admin/accounts` (hàng chờ tài khoản, đề nghị xoá, dòng "đã sửa hồ sơ"), `/users`, `/taxonomy`, `/covers`, `/illustrations`, `/articles/{id}/remove`, `/articles/{id}/restore`, `/articles/{id}/pin`, `/comments`, `/blocks`, `/reports`, `/reports/export.xlsx`, `/audit`, `/settings`, `/holidays`, `/banned-words`, `/terms` | Admin; BTV một phần (đặc tả mục 2.2, 8.3) |
| Thông báo | `GET /api/v1/notifications`, `POST /notifications/read` | Người đã đăng nhập |

**Đường dẫn bài [Đề xuất]:** `/bai/{mã-số}-{tiêu-đề-không-dấu}`, ví dụ `/bai/128-tim-dinh-parabol-nhanh-bang-chuc-nang-table`. Máy chủ tìm bài theo mã số; phần chữ sai thì chuyển hướng 301 sang đường dẫn đúng. Lý do: chia sẻ đường dẫn là cách dùng lại **duy nhất** được phép **[Chốt]**, nên đường dẫn đã chia sẻ không được hỏng khi tác giả đổi tiêu đề.

**Thẻ xem trước khi chia sẻ:** trang bài có thẻ Open Graph (tiêu đề, sa-pô, ảnh bìa). Máy chủ tạo thêm một bản ảnh bìa 1200 × 630 cho thẻ này, vì Facebook và Zalo hiển thị ảnh xem trước theo tỉ lệ gần 1,91:1, khác khung bìa 16:9.

---

## 7. Khối CASIO phía máy chủ

**Đã chốt:** keylog lưu dạng JSON; bộ hình phím chép về máy chủ tạp chí; tạp chí dùng hai kho giả lập riêng của An Yênnn, lệnh mới viết thẳng trong đó (28/12/2026, thay phương án C); định dạng keylog theo đặc tả CA-07.

**Phát hiện ngày 22/12/2026 ảnh hưởng tới máy chủ** (kế hoạch mục 2):
- **P2.** Hai máy đang xuất JSON khác định dạng: máy 580 dùng `calculator`, `mode`, `modifier` và tên phím 580; máy 880 dùng `model`, `shift`, `app` và tên phím 880. Lệnh `keylog` mới sẽ đổi cả hai về định dạng CA-07, nên **máy chủ chỉ nhận định dạng CA-07** và từ chối định dạng cũ, không tự chuyển đổi.
- **P4.** Số phím `highlight` trả về đếm cả SHIFT tự thêm (tên `asin` cho ra 2 phím). Keylog phải ghi **phím vật lý**, SHIFT là một bước riêng. **[Đề xuất]** Danh sách tên hợp lệ ở máy chủ (dưới đây) chỉ gồm tên phím vật lý, nên tên ghép kiểu `asin` bị từ chối khi lưu và phép so số phím ở "Bấm thử" luôn đúng.
- **P1.** Bản máy 880 gốc cấm nhúng khung (`X-Frame-Options: DENY`, `frame-ancestors 'none'`). Bản trong kho của An Yênnn tự mở cho đúng tên miền khai báo lúc đóng gói (`BITEX_EXPORT_ORIGINS`). Phía tạp chí chỉ cần CSP của tạp chí cho phép khung từ hai tên miền giả lập (mục 11).

**[Đề xuất] Dữ liệu một khối CASIO trong nội dung bài**

```json
{
  "type": "casio",
  "block_id": "b-7f3a",
  "model": "fx-580VN X",
  "run": 1,
  "step_no": 1,
  "groups": [{ "name": "Mở Table", "from": 1, "to": 2 }],
  "keys": [{ "step": 1, "key": "menu", "label": "MENU", "mode": "", "modifier": "", "lcd_media_id": null }],
  "exported_at": "2027-03-02T09:15:00+07:00",
  "lcd_media_id": 4812,
  "caption": "Lập bảng giá trị",
  "result": "x = 2, f(x) = −1",
  "keymap_snapshot": "2027-03"
}
```

Các trường thêm để đáp ứng giao diện chốt 27/12/2026 (tên trường là **[Đề xuất]**): `run` là lượt, `step_no` là số bước trong lượt (bấm thử bước 2 trở đi dẫn từ bước 1 cùng lượt); `groups` là nhóm phím có tên việc; `lcd_media_id` trong từng phím là ảnh sau phím đó, để trống khi bài chỉ có ảnh kết quả.

Máy chủ kiểm tra khi lưu:
- `model` thuộc một trong hai đời máy.
- Mỗi `key` chỉ gồm chữ thường, số và dấu gạch ngang. Đây là điều kiện lệnh `highlight` của cả hai máy đang dùng **[Phát hiện]** ở bản frontend, khi đọc `bridge.js`. 8 tên phím 880 đã chốt (`ok`, `back`, `settings`, `variable`, `function`, `catalog`, `page-up`, `page-down`) cũng đúng điều kiện này.
- **[Đề xuất]** `key` phải thuộc bộ tên dùng chung: bộ tên phím của fx-580VN X cộng 8 tên phím 880 ở trên **[Chốt]** 22–23/12/2026. Máy chủ giữ bộ tên này thành một danh sách có phiên bản, đi cùng bộ hình phím. Tên lạ bị từ chối khi lưu, vì tên lạ thì không vẽ được hình phím và "Bấm thử" cũng không tô được.
- Giới hạn số bước trong một khối (ví dụ 500) để tránh dữ liệu bất thường.
- `lcd_media_id` phải là ảnh LCD thuộc bài này.

**Ảnh màn hình LCD.** Lệnh `screenshot` trả về `dataUrl` PNG **[Chốt]** ở đặc tả. Studio tải ảnh này lên `POST /api/v1/media/lcd`. Máy chủ kiểm tra đúng PNG, giới hạn kích thước, lưu thành tệp riêng, không để chuỗi base64 nằm trong nội dung bài.

**Bộ hình phím.** Chép về thư mục tĩnh có số phiên bản, ví dụ `/static/keycaps/580vnx/2027-03/`. Khi giả lập đổi hình phím thì chép thêm bộ mới, không ghi đè bộ cũ, để bài cũ vẫn hiển thị đúng như lúc được duyệt.

**Phím 880 chưa có trong `KEYMAP`** **[Chốt]** 16/12/2026: tìm và bổ sung các phím còn thiếu. Ngày 22/12/2026 tìm ra 8 phím ở trên (P3); ngày 28/12/2026 đã thêm vào kho `880btgplus`, `KEYMAP` có 64 tên và phủ đủ 48 phím. **[Đề xuất]** Máy chủ lưu bản sao danh sách tên trong `KEYMAP` của bản giả lập đang chạy (64 tên). Báo cáo CA-08 "Phím dùng trong bài máy 880 nhưng chưa có trong `KEYMAP`", kèm số bài dùng, vẫn có ích để phát hiện khi giả lập đổi `KEYMAP` mà tạp chí chưa biết. CA-08 nằm trong danh sách có thể hoãn sau ra mắt (kế hoạch mục 7).

**Tìm kiếm theo phím.** `content_text` của bài có thêm nhãn phím (ví dụ "MENU 8 ALPHA"), nên người đọc tìm được bài theo thao tác phím. Điều này khớp với lý do lưu keylog dạng JSON trong tài liệu đề xuất: "chữ sắc nét, tìm kiếm được".

---

## 8. Tìm kiếm tiếng Việt có dấu và không dấu

Yêu cầu **[Chốt]** mục 13: "Tìm kiếm tiếng Việt có dấu và không dấu."

**[Phát hiện]** Tôi chạy thử trên PostgreSQL 16 (có sẵn trong môi trường làm việc) với hai phần mở rộng có kèm theo PostgreSQL là `unaccent` và `pg_trgm`. Kết quả ngày 16/12/2026 (chuỗi thử viết "Vật lí" vì lúc đó chưa chốt tên môn):

| Phép thử | Kết quả |
|---|---|
| `unaccent('Đường tròn, Hoá học, Vật lí, Đỉnh parabol')` | `Duong tron, Hoa hoc, Vat li, Dinh parabol` (bỏ được cả chữ đ) |
| Gõ "dinh parabol" tìm trong "Tìm đỉnh parabol nhanh bằng chức năng Table" | Khớp |
| "Hoá học" (dấu kiểu cũ) và "Hóa học" (dấu kiểu mới) sau khi bỏ dấu | Bằng nhau |
| Độ giống (`pg_trgm`) giữa "hệ phương trình bậc nhất ba ẩn" và "he phuong trinh bac nhat" (gõ thiếu) | 0,86 |
| Chữ "Hoá" gõ dạng tổ hợp (NFD) so với dạng dựng sẵn (NFC) | **Không bằng nhau** |

Kết luận:
- PostgreSQL đủ cho tìm kiếm tiếng Việt ở quy mô này, **không cần** cài thêm máy tìm kiếm riêng.
- Tìm theo cả hai cột: chữ đã bỏ dấu (người đọc gõ không dấu) và chữ giữ dấu (ưu tiên kết quả đúng dấu lên trước).
- **Phải chuẩn hoá NFC mọi chữ khi lưu.** Chữ dán từ Word hoặc gõ bằng một số bộ gõ có thể ở dạng tổ hợp. Không chuẩn hoá thì tìm "Hoá" có dấu sẽ trượt, đếm ký tự sai, và kiểm tra trùng số điện thoại, thẻ, tên trường cũng sai.
- Tìm theo các trường: tiêu đề (trọng số cao nhất), sa-pô, tên chuyên đề, thẻ, tên tác giả, nội dung, nhãn phím CASIO. Gõ sai nhẹ thì dùng `pg_trgm` để gợi ý.

**[Phát hiện] "lí" và "lý" sau khi chốt tên "Vật lý" (chạy thử 23/12/2026, PostgreSQL 16)**

Tạp chí ghi "Vật lý" **[Chốt]** 23/12/2026, còn chương trình gốc viết "Vật lí", và chính danh mục vẫn giữ "Định lí côsin", "Định lí sin" ở môn Toán. Người đọc có thể gõ một trong hai cách. Bỏ dấu không làm hai cách viết này thành một, vì khác nhau ở chữ cái chứ không ở dấu:

| Phép thử | Kết quả |
|---|---|
| `unaccent('Vật lý nhiệt')`, `unaccent('Vật lí nhiệt')` | `Vat ly nhiet`, `Vat li nhiet`: **khác nhau** |
| Gõ "vat li" tìm trong "Vật lý nhiệt" (so khớp chuỗi sau khi bỏ dấu) | **Không khớp** |
| Độ giống `pg_trgm` giữa "Vật lý nhiệt" (bỏ dấu) và "vat li nhiet" | 0,73 |
| Độ giống từ `word_similarity('vat li', 'Vat ly trong mot so nganh nghe')` | 0,71 |

Như vậy người gõ "vat li" chỉ tìm được bài qua phần gợi ý gõ sai, không qua phép khớp chính. **[Đề xuất]** Khi tạo cột chữ tìm kiếm và khi đọc từ khóa, sau khi bỏ dấu, đổi âm tiết gồm **đúng một phụ âm đầu và "y"** (`ly`, `ky`, `my`, `hy`, `ty`, `sy`…) thành "i" (chỉ trong cột tìm kiếm, không đổi chữ hiển thị). Như vậy "Vật lý", "Vật lí", "vat ly", "vat li" cho cùng một kết quả; "định lý" cũng tìm được "Định lí côsin". Tôi chạy thử quy tắc này trên 12 từ mẫu: "vat ly", "dinh ly", "ky thuat", "hy vong", "ty le" được đổi; "tay", "may tinh", "quy luat", "thuy luc", "giay" giữ nguyên vì "y" không đứng ngay sau một phụ âm đầu. Hệ quả nhỏ: "Mỹ" và "mì" thành cùng một chữ trong cột tìm kiếm. Trước khi dùng phải chạy thử trên tên 281 chuyên đề và bộ bài mẫu (T4.10).

---

## 9. Đếm lượt đọc và năm chỉ số thành công

### 9.1 Định nghĩa đã duyệt [Chốt] và cách tính [Đề xuất]

Định nghĩa và mức mục tiêu ở đặc tả mục 8.1. Mức mục tiêu tính cho tháng 7–12/2027 **[Chốt]**; tháng 6/2027 (sau ra mắt cuối tháng 5) chỉ ghi số thực.

| Chỉ số | Định nghĩa đã duyệt | Cách máy chủ tính |
|---|---|---|
| Giáo viên đăng ký | Tài khoản giáo viên (nhận tin và tác giả) đăng ký từ khi ra mắt, cộng tài khoản thí điểm trước ra mắt; không tính nhân viên BITEX. Mục tiêu 15.000 đến hết 31/12/2027 | Đếm `users` vai trò Giáo viên, `account_status` khác Đã xoá, theo `registered_at`, gồm `is_pilot`. Chỉ tính tài khoản chưa xoá (Hoạt động, Tạm khóa) **[Chốt]** 23/12/2026. **[Đề xuất]** Báo cáo ghi thêm số tài khoản đã xoá trong kỳ (một bộ đếm theo tháng, không nhận ra được người) |
| Giáo viên hoạt động | Giáo viên tác giả có ít nhất 1 bài xuất bản lần đầu trong tháng; không tính BTV, Admin **[Chốt]** 22/12/2026 | Đếm số tác giả khác nhau có `first_published_at` trong tháng, lọc vai trò Giáo viên |
| Số bài xuất bản | Bài xuất bản lần đầu trong tháng; bản sửa không tính; bài về sau bị gỡ **vẫn tính**; gồm bài của BTV, Admin, báo cáo tách riêng | Đếm `articles.first_published_at` trong tháng; bài thí điểm tính theo tháng xuất bản **[Chốt]** 22/12/2026 |
| Lượt đọc | Lượt mở trang bài, không tính tác giả và nhân viên; mỗi thiết bị 1 lượt cho mỗi bài trong một ngày. Mục tiêu: trung bình ≥ 150 lượt/bài trong 30 ngày đầu (tháng 1–3), ≥ 5.000 lượt/tháng (tháng thứ 6) | Bảng `article_views` khóa duy nhất (bài, thiết bị, ngày). "30 ngày đầu" tính từ `first_published_at` của từng bài |
| Duyệt đúng hạn | Bài có kết quả duyệt trong N ngày làm việc kể từ khi gửi; mục tiêu ≥ 90% số lần gửi mỗi tháng | Từ `review_submissions`: mẫu số là lần gửi trong tháng có kết quả hoặc đã quá hạn, bỏ lần rút về và bài của nhân viên; tử số là lần có kết quả trước hạn đã lưu lúc gửi **[Chốt]** 22/12/2026. Lần gửi cuối tháng chưa có kết quả, chưa hết hạn thì tháng đó chốt số sau |

- **Múi giờ:** mọi mốc "tháng", "ngày", "năm học" tính theo giờ Việt Nam (Asia/Ho_Chi_Minh). Nếu để giờ UTC, lượt đọc từ 0 giờ đến 7 giờ sáng sẽ bị tính sang ngày hôm trước (kiểm thử ở T5.07).
- **Bài bị gỡ** **[Chốt]** 16/12/2026: báo cáo mục tiêu **không trừ** bài về sau bị gỡ; khôi phục cũng không cộng thêm. Trang Cộng đồng không tính bài đã gỡ, nên hai nơi có thể lệch nhau. **[Đề xuất]** Báo cáo ghi thêm dòng "trong đó đã gỡ: N bài".
- **Lượt bấm từ email tuần** (`digest_clicks`) là số đo riêng của email **[Chốt]** 22/12/2026; lượt mở trang sau khi bấm vẫn đếm vào lượt đọc theo cách thường, không cộng hai lần.
- **Hạn duyệt khi có ngày lễ khai báo muộn** **[Chốt]** 23/12/2026: giữ hạn đã lưu lúc gửi, không tính lại (câu 17, mục 5.2).

### 9.2 Cách ghi lượt đọc

- Trang bài dựng sẵn ở máy chủ và có thể được lưu đệm, nên **không đếm lúc dựng trang**. Trang gửi một tín hiệu nhỏ `POST /api/v1/views` sau khi trang mở được vài giây. Cách này tự loại phần lớn máy quét (bot) vì chúng không chạy JavaScript.
- Tín hiệu gửi kèm mã thiết bị ngẫu nhiên lưu trong trình duyệt (bản frontend đề xuất).
- **Không tính tác giả và nhân viên:** máy chủ bỏ qua lượt đọc khi người xem đang đăng nhập là tác giả bài, Biên tập viên hoặc Admin.
  - **Giới hạn cần biết:** nhân viên BITEX đọc bài khi **chưa đăng nhập** thì máy chủ không phân biệt được. Có thể giảm sai số bằng cách khi nhân viên đăng nhập trên một thiết bị, đánh dấu mã thiết bị đó là "nội bộ" và bỏ qua cả về sau.
- Cùng tín hiệu đó ghi thêm thời gian đọc (gửi lúc rời trang) và lượt bấm "Bấm thử", phục vụ nhóm chỉ số Người đọc ở mục 12.
- **Người truy cập từ đường dẫn chia sẻ [Đề xuất]** (đặc tả TK-12, QT-30): trang đọc `gt` trên địa chỉ rồi gửi kèm tín hiệu này; trang sự kiện Lịch gửi tín hiệu riêng. Máy chủ kiểm tra ID có thật trước khi ghi. Cloudflare và Nginx **bỏ `gt` khỏi khóa đệm**, nếu không mỗi người chia sẻ sẽ tạo một bản đệm riêng cho cùng một trang.

### 9.3 Trang Cộng đồng tác giả

**Bốn con số** (CD-07; ba số đầu **[Chốt]** 21–22/12/2026, số bài Diễn đàn An Yênnn yêu cầu 02/01/2027):
- Số tác giả: `author_status` Đã duyệt, `account_status` Hoạt động, vai trò Giáo viên.
- Số bài viết tạp chí: bài Đã xuất bản (không gồm Đã gỡ), kể cả bài của tác giả tạm khóa, đã xoá và bài của nhân viên.
- Số giáo viên đã đăng ký: nhận tin và tác giả, không tính nhân viên, chỉ tính tài khoản chưa xoá (Hoạt động, Tạm khóa) **[Chốt]** 23/12/2026.
- Số bài trao đổi Diễn đàn: bài đang hiện, không gồm chờ duyệt, từ chối, đã gỡ **[Đề xuất]**.

Bảng xếp hạng chỉ có tác giả, vài chục người, nên tính trực tiếp bằng truy vấn và lưu đệm ngắn, xoá đệm khi có bài được duyệt hoặc gỡ. Con số tổng giáo viên đăng ký (tới 15.000 dòng) đếm bằng một truy vấn `count` có chỉ mục, vẫn nhanh. Cách này đáp ứng "cập nhật ngay khi một bài được duyệt xuất bản" **[Chốt]**.

Xếp hạng khi bằng số bài: "ai đạt số đó sớm hơn đứng trước" (còn ở mức **đề xuất** trong tài liệu gốc). Máy chủ tính được bằng thời điểm xuất bản của bài thứ N của mỗi người.

Bộ lọc thời gian có hai mốc: toàn thời gian và tháng này, theo giờ Việt Nam **[Chốt]** 28/12/2026 (bỏ mốc "năm học này" đã chốt 16/12/2026). Bộ lọc cấp học dùng cấp học tính từ khối dạy (mục 5.1). Bảng xếp hạng chỉ gồm giáo viên tác giả đang hoạt động; tạm khóa, đã xoá, BTV, Admin không có mặt **[Chốt]** 22/12/2026.

---

## 10. Tệp: ảnh, video, hình minh họa

| Loại | Giới hạn | Máy chủ xử lý |
|---|---|---|
| Ảnh bìa | Tối thiểu 1600 × 900 (đề xuất trong tài liệu gốc) | Cắt theo vùng giáo viên chọn, tạo các cỡ cho điện thoại và máy tính, bản WebP, bản 1200 × 630 cho chia sẻ |
| Ảnh trong bài | [Đề xuất] tối đa 10MB mỗi ảnh khi tải lên | Nén, tạo nhiều cỡ **[Chốt]**, xoá EXIF |
| Video | Tối đa 20MB, không chuyển mã **[Chốt]** | Kiểm tra định dạng theo nội dung tệp; [Đề xuất] chỉ nhận MP4 (H.264) và WebM để mọi trình duyệt phát được |
| Ảnh LCD | PNG | Kiểm tra PNG, giới hạn kích thước |
| Hình minh họa SVG | Do Admin đưa vào hoặc giáo viên đề xuất | Làm sạch SVG (bỏ mã chạy, liên kết ngoài) trước khi lưu |

- Nén ảnh chạy ở việc nền, nên giáo viên không phải chờ lâu khi tải lên.
- Tệp tải lên được phục vụ từ một đường dẫn riêng, có tiêu đề HTTP chặn trình duyệt chạy tệp như trang web. Đây là chặn tấn công qua tệp tải lên, không phải chặn sao chép.
- Tệp không còn bài nào dùng (giáo viên xoá ảnh khỏi bài) được việc nền dọn sau 30 ngày. Tệp thuộc bài đã từng xuất bản thì giữ lại, vì phiên bản cũ vẫn trỏ tới.

**Video tải lên trực tiếp:** máy chủ phải hỗ trợ tải theo đoạn (HTTP Range) để người đọc tua được video. Nginx và Caddy đều làm sẵn khi phục vụ tệp tĩnh.

---

## 11. Bảo mật và dữ liệu cá nhân

**Các yêu cầu đã chốt** (mục 13 tài liệu đề xuất): HTTPS bắt buộc, mật khẩu mã hóa, giới hạn số lần đăng nhập sai, phân quyền theo vai trò, nhật ký thao tác quản trị. Số điện thoại và email **không bao giờ** hiển thị công khai (QT-05).

**[Đề xuất] Cách làm**

1. **Tách kiểu dữ liệu công khai và nội bộ.** Mọi dữ liệu trả ra trang công khai đi qua API đọc công khai (mục 6) và một kiểu `PublicAuthor` chỉ gồm: họ tên, ảnh tác giả, trường, tỉnh, môn, khối dạy, số bài. Cấp học không có trong kiểu này (chỉ dùng để lọc). Giáo viên nhận tin không có `PublicAuthor`; bình luận của họ chỉ hiện tên hiển thị và nhãn "Giáo viên". Kiểu này không có trường số điện thoại hay email, nên không thể lỡ tay trả ra. Thêm kiểm thử tự động: quét HTML và JSON của mọi trang công khai, báo lỗi nếu thấy chuỗi giống số điện thoại hoặc email của tài khoản thử.
2. **Phân quyền ở máy chủ theo bảng vai trò** (mục 3 tài liệu đề xuất). Ngoài quyền theo vai trò còn kiểm tra quyền theo đối tượng: giáo viên chỉ sửa bài của mình, chỉ ẩn bình luận trên bài của mình.
3. **Đăng nhập:** giới hạn số lần sai theo cả số điện thoại và địa chỉ IP, ví dụ 5 lần trong 15 phút thì phải chờ. Băm mật khẩu bằng Argon2id. Cookie phiên đặt `HttpOnly`, `Secure`, `SameSite=Lax`; thêm mã chống giả mạo yêu cầu (CSRF) cho các lệnh thay đổi dữ liệu.
4. **Chuẩn hoá số điện thoại** trước khi kiểm tra trùng: `0912 345 678`, `+84912345678` và `84912345678` phải được coi là một số. Nếu không, "mỗi số chỉ một tài khoản" **[Chốt]** bị vượt qua dễ dàng.
5. **Khách bình luận:**
   - Mã thiết bị do trình duyệt tạo nên **giả mạo được** (xoá dữ liệu trình duyệt là có mã mới). Vì vậy giới hạn 3 bình luận / 5 phút áp dụng theo **cả** mã thiết bị và IP.
   - Chặn theo IP cần thận trọng: nhà mạng di động ở Việt Nam thường cho nhiều thuê bao dùng chung một IP, chặn IP có thể chặn nhầm nhiều người. Đề xuất mặc định chặn theo thiết bị, chỉ chặn IP khi có tấn công dồn dập và chặn ngắn hạn.
   - IP lưu dạng băm có khóa bí mật, không lưu IP gốc lâu dài.
   - Email khách (không bắt buộc) chỉ Biên tập viên xem được, không hiển thị.
6. **Chính sách nội dung trình duyệt (CSP):** chỉ cho nhúng khung từ hai tên miền giả lập và YouTube. Điều này cũng giúp phía trang kiểm tra đúng nguồn khi nhận `postMessage`.
7. **Nhật ký quản trị** ghi mọi thao tác của Biên tập viên và Admin: duyệt tài khoản, đổi vai trò, gỡ bài, đưa ảnh vào kho chung, chặn thiết bị, sửa danh mục. Nhật ký chỉ thêm, không sửa, không xoá.
8. **Không chặn sao chép bằng kỹ thuật** **[Chốt]**: backend không có cơ chế chống sao chép nào. Dòng nhắc bản quyền cuối bài do trang hiển thị.
9. **Đường dẫn trong email** (mục 5.4): mã ký bằng khóa bí mật (HMAC), có hạn dùng, mỗi loại chỉ làm đúng một việc (đếm bấm, đổi môn và lớp, hủy). Không đặt số điện thoại hay email vào đường dẫn. Đường dẫn đặt lại mật khẩu dùng một lần như mục 5.1.
10. **Số lượng tài khoản lớn:** form đăng ký nhận tin không cần duyệt nên dễ bị máy tạo tài khoản rác, làm sai chỉ số 15.000 và làm hỏng uy tín tên miền gửi thư (gửi vào địa chỉ không có thật). **[Đề xuất]** Đặt mã kiểm tra chống máy (Turnstile hoặc ALTCHA, mục 3.4d) và giới hạn số lần đăng ký theo IP cho form đăng ký, giống bình luận.

---

## 12. Vận hành

### 12.1 Sao lưu [Chốt] và cách làm [Đề xuất]

Yêu cầu đã chốt: sao lưu cơ sở dữ liệu và tệp tải lên hằng ngày, giữ tối thiểu 14 bản. **[Chốt]** 24/12/2026: chấp nhận mất tối đa khoảng một ngày dữ liệu khi máy chủ hỏng, nên sao lưu mỗi đêm một lần là đủ.

- Cơ sở dữ liệu: `pg_dump` mỗi đêm, nén lại.
- Tệp tải lên: sao lưu kiểu gia tăng (chỉ chép phần mới). Chép nguyên thư mục 14 lần sẽ tốn gấp 14 lần dung lượng.
- **Ít nhất một bản sao lưu nằm ngoài máy chủ chính.** Nếu chỉ lưu trên cùng máy, hỏng ổ đĩa là mất cả dữ liệu lẫn bản sao lưu.
- Mỗi tháng thử khôi phục một lần lên máy thử. Sao lưu chưa từng khôi phục thử thì chưa chắc dùng được.

### 12.2 Ước lượng tài nguyên [Đề xuất]

Chưa có số liệu thực. Bảng dưới tính ngày 16/12/2026 theo mức cơ bản: khoảng 120 bài sau 6 tháng, khoảng 30 giáo viên. Theo kế hoạch (M8, T0.08), cập nhật sau khi IT trả lời M6, M7; số đo thật lấy từ thử tải T6.03.

| Hạng mục | Giả định | Ước lượng 6 tháng đầu |
|---|---|---|
| Cơ sở dữ liệu | Nội dung chữ và số liệu đọc | Dưới 1GB |
| Ảnh | Mỗi bài 10 ảnh, mỗi ảnh khoảng 1MB cả các cỡ | Khoảng 1,2GB |
| Video | Giả định xấu: mỗi bài một video 20MB | Khoảng 2,4GB |
| Sao lưu | 14 bản cơ sở dữ liệu, tệp sao lưu gia tăng | Khoảng 10–20GB |

Máy chủ đề xuất: 2 nhân CPU, **tối thiểu 4GB RAM** (bộ công nghệ ở mục 3 cần khoảng 1,4–2,6GB khi chạy, chưa đo), 50GB đĩa cho năm đầu. Sao lưu phải đặt ngoài máy này. Việc tốn sức nhất là nén ảnh, chỉ chạy lúc tải lên.

**Các yếu tố thay đổi khi tính 15.000 tài khoản và email tuần** (chưa tính thành con số, chờ IT):
- **Cơ sở dữ liệu:** 15.000 dòng tài khoản và môn, lớp quan tâm là dữ liệu nhỏ. Phần lớn lên là `digest_deliveries` và `digest_clicks`: mỗi tuần tới khoảng 15.000 dòng gửi. Cần quyết định giữ chi tiết bao lâu (**[Đề xuất]** giữ chi tiết 6 tháng, sau đó chỉ giữ số tổng theo đợt).
- **Email:** khoảng 15.000 thư mỗi sáng thứ Bảy, rải trong vài giờ. Đây là con số phải hỏi IT (M7): hạn mức gửi mỗi giờ, mỗi ngày của SMTP.
- **Lượt đọc:** mức mục tiêu 5.000 lượt/tháng vào tháng thứ 6 là tải nhỏ. Tải dồn có thể xảy ra ngay sau khi email tuần tới hộp thư; trang bài được Cloudflare đệm nên phần chính là các tín hiệu `POST /views` vào API Go.
- **Thử tải T6.03** với 15.000 tài khoản và một đợt email tuần thay các số ước lượng ở đây bằng số đo.


### 12.3 Môi trường và triển khai

- Ba môi trường: máy lập trình, máy thử (staging) dùng dữ liệu giả, máy thật.
- Thí điểm chạy trên máy thật trước ngày mở công khai, vì tài khoản và bài thí điểm được giữ và tính vào chỉ số **[Chốt]** 22/12/2026. Khi ra mắt chỉ xoá dữ liệu thử, giữ dữ liệu thí điểm (T7.01); cờ `is_pilot` giúp tách hai loại này.
- Thay đổi cấu trúc cơ sở dữ liệu bằng tệp migration có đánh số, chạy tự động khi triển khai.
- Đóng gói bằng Docker Compose: Nginx, Next.js, React (tệp tĩnh), API Go, việc nền Go, PostgreSQL, Valkey, SeaweedFS, Prometheus, Grafana, Loki.
- Theo dõi: Prometheus thu số liệu, Loki gom nhật ký, Grafana hiển thị và gửi cảnh báo qua email khi việc nền lỗi nhiều lần, hàng đợi ứ lại hoặc đĩa gần đầy. Có trang kiểm tra sức khoẻ `/healthz`, chỉ mở trong mạng nội bộ.
- **[Chốt]** 24/12/2026: đặt giới hạn RAM cho từng khối; cảnh báo khi RAM hoặc đĩa trên 80%; có một phép kiểm tra từ bên ngoài máy chủ; mỗi ngày tự kiểm tra hai máy giả lập còn nhúng được không.

### 12.4 Thông tin cần IT cung cấp

1. Hệ điều hành của máy chủ công ty (đã chốt chạy trên máy chủ công ty).
2. Cấu hình máy (CPU, RAM, đĩa) và chỗ đặt bản sao lưu ngoài máy chủ.
3. Đường vào quản trị khi chỉ mở một cổng: Cloudflare Tunnel hay VPN (mục 3.4d).
4. Máy chủ email SMTP để gửi thông báo: hạn mức gửi mỗi giờ và mỗi ngày; có gửi được khoảng **15.000 thư mỗi tuần** (dồn vào sáng thứ Bảy) mà không bị coi là thư rác không (M7); ai khai báo SPF, DKIM, DMARC cho `bitexedujournal.com`. Nếu không gửi được thì phải dùng dịch vụ ngoài, có thể mất phí (kế hoạch rủi ro R3).
5. Quy định của công ty về phần mềm giấy phép AGPLv3 (mục 3.6, câu E; An Yênnn sẽ hỏi).

---

## 13. Câu hỏi cần An Yênnn trả lời

Tôi tách riêng các điểm nguồn chưa nói hoặc nói chưa thống nhất. Tôi không tự chọn thay.

**Đã chốt ngày 16/12/2026** (đã cập nhật vào các mục liên quan của tài liệu này, tài liệu đề xuất và `intent.md`)

| # | Câu hỏi | Trả lời của An Yênnn |
|---|---|---|
| 1 | Quên mật khẩu thì lấy lại thế nào? | Chỉ qua đường dẫn gửi tới email đã khai. Email khai sai thì không tự lấy lại được |
| 2 | Số điện thoại của tài khoản bị từ chối có đăng ký lại được không? | Không tạo tài khoản mới: giáo viên sửa hồ sơ và gửi duyệt lại |
| 3 | Giáo viên có được rút bài đang Chờ duyệt về Nháp không? | Được, khi chưa có Biên tập viên mở xem bài |
| 4 | Biên tập viên, Admin có tự duyệt bài của mình được không? | Được tự duyệt, vẫn ghi nhật ký. (Tôi từng đề xuất "không"; An Yênnn chọn cho phép) |
| 5 | Bao lâu thì bài tính là quá hạn duyệt? | Chờ quá 3 ngày làm việc (không tính thứ Bảy, Chủ nhật); Admin chỉnh được |
| 6 | "Năm học này" ở trang Cộng đồng tính từ ngày nào? | 01/8 đến 31/7. Từ 28/12/2026 không còn mốc này |
| 7 | Tài khoản Tạm khóa, Từ chối xử lý thế nào? | Tạm khóa: bài đã xuất bản giữ nguyên, giáo viên rời bảng xếp hạng và không tính vào số giáo viên. Từ chối: vẫn soạn nháp được như tài khoản chờ duyệt |
| 8 | Lý, Hóa, Sinh "mặc định gắn THPT" nghĩa là gì? | **Chỉ** THPT. Bài THCS về các nội dung này chọn môn KHTN |
| 9 | Biên tập viên, Admin có nhận thông báo việc mới không? | Trong web ngay khi có việc; email tóm tắt việc còn tồn mỗi sáng ngày làm việc |
| 10 | Báo cáo mục tiêu có trừ bài về sau bị gỡ không? | **Không trừ**. (Tôi từng đề xuất trừ; An Yênnn chọn không trừ) |
| 11 | Nguồn danh sách 34 tỉnh thành | Đã có 22/12/2026: `References/danh-sach-34-tinh-thanh.md` |
| 12 | Ai soạn điều khoản đăng ký? | Claude soạn nháp, An Yênnn và BITEX duyệt. Bản nháp: `docs/dieu-khoan-dang-ky-v1.md` (còn chờ duyệt) |
| 13 | Xoá tài khoản: bài đã xuất bản xử lý thế nào? | Giữ bài cùng tên tác giả; xoá số điện thoại, email, mật khẩu |
| 14 | Xoá tài khoản: ảnh trong bài đã xuất bản, trang tác giả, nháp và bài chưa xuất bản? (phát sinh từ câu 13) | Giữ ảnh trong bài, chỉ dùng cho bài đó; giữ trang tác giả cùng ảnh tác giả (ảnh chốt 27/12/2026), ghi "Tác giả không còn hoạt động trên tạp chí"; nháp và bài chưa xuất bản xoá theo tài khoản |
| 15 | Mốc 3 ngày làm việc có trừ ngày nghỉ lễ không? (phát sinh từ câu 5) | Trừ; Admin khai báo ngày nghỉ lễ trong Cài đặt |

Các câu chốt sau ngày 16/12/2026 (giáo viên nhận tin, M9–M26, K1–K9, tên "Vật lý") ghi ở đặc tả mục 12.4, kế hoạch mục 9 và tài liệu đề xuất mục 1; tài liệu này chỉ dẫn lại ở từng mục.

**Câu mới, phát hiện khi cập nhật 23/12/2026** (đặc tả ghi là M28, M29)

| # | Câu hỏi | Vì sao máy chủ cần biết | Đề xuất của Claude / trả lời |
|---|---|---|---|
| 16 | Tài khoản giáo viên **đã xoá** có còn tính vào chỉ số "15.000 tài khoản đăng ký" và con số "số giáo viên đã đăng ký" trên trang Cộng đồng không? Nguồn chỉ ghi "đăng ký từ khi ra mắt, cộng thí điểm, không tính nhân viên" | Từ 22/12/2026, tài khoản nhận tin xoá ngay **toàn bộ** dữ liệu. Nếu chỉ số phải tính cả tài khoản đã xoá thì máy chủ phải giữ lại ít nhất một dòng ẩn danh (ngày đăng ký, nhánh đăng ký), quyết định trước khi viết phần xoá (T5.08) và báo cáo (T5.11) | **Đã chốt 23/12/2026: chỉ tính tài khoản còn tồn tại** (Hoạt động, Tạm khóa), ở cả báo cáo mục tiêu và trang Cộng đồng. Còn là đề xuất: báo cáo ghi thêm dòng "đã xoá: N" từ một bộ đếm theo tháng, không giữ dòng nào nhận ra được người |
| 17 | Admin khai báo một ngày nghỉ lễ **sau khi** bài đã gửi duyệt (ví dụ nghỉ bù công bố muộn): hạn duyệt đã lưu lúc gửi có tính lại không? Đặc tả chỉ nói đổi số ngày N thì không tính lại | Hạn lưu trong `review_submissions` lúc gửi (M26). Không có quy tắc thì hàng chờ và báo cáo có thể đánh dấu trễ một bài gửi đúng lúc nghỉ bù | Claude đề xuất tính lại cho lần gửi chưa có kết quả. **Đã chốt 23/12/2026: giữ hạn cũ**, không tính lại, giống quy tắc khi đổi số ngày N |

---

## 14. Thứ tự xây dựng

Ra mắt cuối tháng 5/2027 (25–28/5), đủ 11 phân hệ **[Chốt]** 28/12/2026 (trước đó: cuối tháng 4/2027, 9 phân hệ). Đội lập trình 4–5 người, thêm 2 người từ 04/01/2027 **[Chốt]** 28/12/2026. Bản phân tích này viết trước khi có Lịch và Diễn đàn: bảng, API và quyền của hai phân hệ xem ở `ARCHITECTURE.md` và `docs/dac-ta-he-thong.md` mục 6.9, 6.10. Thứ tự, task, mốc kiểm tra theo `docs/Plan.md` (An Yênnn duyệt 23/12/2026); mục này không giữ thứ tự riêng nữa, để hai nơi không lệch nhau.

Các task máy chủ chính, theo kế hoạch:

| Giai đoạn | Task máy chủ | Mục của tài liệu này |
|---|---|---|
| G2 Nền tảng và tài khoản | T2.01 khung mã, T2.03 cơ sở dữ liệu và outbox, T2.04 quy tắc chung (NFC, số điện thoại, giờ Việt Nam, ngày làm việc), T2.05–T2.09 tài khoản, T2.08 việc nền, T2.10 nạp cây chuyên đề và 34 tỉnh, T2.13 xác thực tên miền gửi thư | 3.4, 4.1, 4.4, 5.1, 5.4, 11 |
| G3 Studio và khối CASIO | T3.01 lược đồ khối, T3.02 bài và phiên bản, T3.03 tệp, T3.11 ràng buộc phân loại | 4.2, 4.3, 7, 10 |
| G4 Duyệt bài và Cổng đọc | T4.01–T4.05 máy trạng thái bài, T4.06 API đọc công khai, T4.09 Cộng đồng, T4.10 tìm kiếm, T4.11 thông báo | 5.2, 6, 8, 9.3 |
| G5 Tương tác, thông báo, Admin | T5.03–T5.04 bình luận, T5.05–T5.06 hai loại email tóm tắt, T5.07 lượt đọc, T5.08 xoá tài khoản, T5.11 báo cáo, T5.14–T5.20 Lịch và Diễn đàn (đặc tả 6.9, 6.10) | 5.3, 5.4, 9 |
| G6 Nghiệm thu | T6.02 bảo mật, T6.03 thử tải 15.000 tài khoản và email tuần, T6.04 sao lưu và giám sát | 11, 12 |

Ba điểm kế hoạch đổi so với thứ tự cũ của mục này (kế hoạch mục 5.3): bộ bổ sung giả lập làm đầu tiên; hàng chờ tài khoản làm cùng phân hệ Tài khoản; thử nghiệm trình soạn thảo và bản in trước G3.

---

## 15. Việc còn chờ

**Chờ An Yênnn**
- Đăng ký tên miền `bitexedujournal.com` (M1, hạn đề xuất 08/01/2027): chặn HTTPS, xác thực email gửi đi và khai báo giả lập.
- Điền thông tin liên hệ và ngày hiệu lực cho `docs/dieu-khoan-dang-ky-v1.md` (M5).
- Duyệt các điểm [Đề xuất] theo lô (T0.02); lô tài khoản trước.

**Chờ IT** (M6, M7)
- Năm thông tin ở mục 12.4.

**Chờ An Yênnn về hai máy giả lập** (M27)
- Địa chỉ đặt hai máy và xác nhận quyền dùng mã nền thuộc `bitexedu` (cần trước 31/3/2027). **[Đề xuất]** Đặt trên cùng máy chủ công ty, ở tên miền con riêng, để IT quản một chỗ.

**Claude làm sau khi IT trả lời**
- Cập nhật ước lượng RAM và dung lượng (mục 3.4e, 12.2) cho 15.000 tài khoản và email tuần (M8, T0.08).
- Cập nhật các quyết định vào `docs/de-xuat-tong-quan.html`, đặc tả và `docs/intent.md`, rồi đăng lại artifact.
