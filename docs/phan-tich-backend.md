# BITEXEDU JOURNAL – Đề xuất backend

Ngày 16/12/2026, cập nhật cùng ngày sau khi An Yênnn chốt câu 1–15 và đưa ra bộ công nghệ (mục 3) · Người nhận: An Yênnn · Bản để xem lại

Tài liệu này đề xuất phần máy chủ (backend) của BITEXEDU JOURNAL: chia mô-đun, dữ liệu, quy tắc nghiệp vụ, API, bảo mật và vận hành. Nguồn sự thật vẫn là `docs/de-xuat-tong-quan.html`. Nếu hai tài liệu khác nhau, theo tài liệu đề xuất.

**Quy ước ghi nguồn**
- **[Chốt]**: An Yênnn đã trả lời hoặc đã duyệt (trích từ tài liệu đề xuất hoặc `docs/intent.md`).
- **[Đề xuất]**: Claude đề xuất, chờ An Yênnn duyệt.
- **[Phát hiện]**: Claude tự kiểm tra và tìm thấy; ghi rõ cách kiểm tra.
- **[Hỏi]**: cần An Yênnn trả lời, xem mục 13.

**Căn cứ**
- `docs/de-xuat-tong-quan.html` (mục 1–14), `docs/intent.md`, `docs/phan-tich-frontend.md`.
- `References/danh-muc-chu-de-theo-mon-lop.md` (cây chuyên đề, 281 mục lá).
- Giấy phép thư viện tra trên registry.npmjs.org ngày 16/12/2026 (mục 3.3).
- Chạy thử PostgreSQL 16 trong môi trường làm việc ngày 16/12/2026 để kiểm tra tìm kiếm tiếng Việt (mục 8).

Repo hiện **chưa có mã**. Tài liệu đề xuất ghi "Công nghệ: chốt sau khi IT cung cấp thông tin máy chủ" **[Chốt]**. Vì vậy mọi lựa chọn công nghệ dưới đây là **[Đề xuất]** và có thể đổi khi IT trả lời; phần dữ liệu và quy tắc nghiệp vụ không phụ thuộc công nghệ.

---

## 1. Kết luận ngắn

- **Một ứng dụng duy nhất, chia mô-đun bên trong** (modular monolith), chạy trên một máy, một cơ sở dữ liệu PostgreSQL. Lý do: khoảng 30 giáo viên, khoảng 120 bài sau 6 tháng đầu, IT công ty vận hành. Tách thành nhiều dịch vụ chỉ làm tăng việc vận hành mà không có lợi ích ở quy mô này.
- **Không cần máy tìm kiếm riêng.** PostgreSQL đảm nhận tìm kiếm tiếng Việt có dấu và không dấu (đã chạy thử, mục 8).
- **Bộ công nghệ** (cập nhật 16/12/2026 theo danh sách An Yênnn đưa ra): Go + Gin cho API và việc nền, Next.js cho Cổng đọc, React cho Studio và Admin, PostgreSQL, Valkey + Asynq, SeaweedFS, Cloudflare + Nginx, Docker. Đề nghị đổi MinIO (không còn bảo trì) và Redis (đổi giấy phép); hoãn Mobile, Desktop, Tempo. Chi tiết và 5 câu hỏi ở mục 3. Bản trước đề xuất TypeScript (Node.js); đề xuất đó đã được thay.
- **Năm điểm nghiệp vụ khó nhất ở backend:**
  1. Bài đã xuất bản được sửa thì phải duyệt lại, trong lúc chờ bản cũ vẫn hiển thị → tách **bài** và **phiên bản bài** (mục 4.2).
  2. Góp ý của Biên tập viên bám theo từng khối, không lệch khi giáo viên sửa → gắn góp ý vào mã khối cố định (mục 4.2).
  3. Bình luận, thích, đếm lượt đọc của khách không đăng nhập → dựa vào mã thiết bị, mà mã này giả mạo được; cần thêm lớp giới hạn theo IP (mục 9, 11).
  4. Đếm 3 chỉ số thành công đúng định nghĩa đã duyệt (mục 9).
  5. Không bao giờ để lộ số điện thoại và email ra trang công khai → tách hẳn kiểu dữ liệu công khai và nội bộ (mục 11).
- **Bốn câu ảnh hưởng cấu trúc dữ liệu đã được An Yênnn chốt ngày 16/12/2026**: quên mật khẩu lấy lại qua email; tài khoản bị từ chối sửa hồ sơ và gửi lại; giáo viên rút được bài chờ duyệt khi chưa có Biên tập viên mở xem; Biên tập viên và Admin được tự duyệt bài của mình. Các câu 5–13 cũng đã được chốt cùng ngày. Hai câu phát sinh (14–15) cũng đã chốt. Danh sách 34 tỉnh đã có (22/12/2026). Còn chờ việc duyệt bản nháp điều khoản.

---

## 2. Backend phải làm gì cho từng phân hệ

| # | Phân hệ | Việc của máy chủ | Nguồn yêu cầu |
|---|---|---|---|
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

Ngày 16/12/2026, An Yênnn đưa ra bộ công nghệ: PostgreSQL, Redis, Cloudflare + Nginx (chỉ mở 1 cổng), MinIO, Docker, Go + Gin, React (Admin), Next.js (Landing), React Native hoặc Flutter (Mobile), Electron (Desktop), Prometheus + Grafana + Loki + Tempo, Go + Asynq (việc nền). Mục này đánh giá từng thành phần và đưa ra đề xuất mới. Bộ công nghệ **chưa được chốt**; các câu hỏi cần trả lời ở mục 3.6.

Bản trước của mục này đề xuất TypeScript (Node.js) cho backend. Đề xuất đó được thay bằng đề xuất ở mục 3.5; lý do ở mục 3.3.

### 3.1 Kết luận ngắn

**Đã chốt ngày 16/12/2026** (trả lời mục 3.6):
- Hệ thống chạy trên **máy chủ của công ty**, IT vận hành (giữ quyết định cũ; con số VPS 220 nghìn đồng/tháng không dùng).
- **Có ứng dụng di động khi ra mắt**, làm dưới dạng **ứng dụng web cài được (PWA)**, không đưa lên kho ứng dụng, không dùng React Native hay Flutter. Phạm vi: đọc bài, tìm kiếm, lưu bài; Bài của tôi và đọc góp ý. Không có thông báo đẩy. Desktop làm sau ra mắt (mục 3.7).
- Lưu trữ tệp: **SeaweedFS** thay MinIO.
- Hàng đợi: **Asynq + Valkey**, kèm bảng outbox.
- Giấy phép AGPLv3 (Grafana, Loki): **chưa biết, hỏi IT**; tạm thiết kế theo Grafana, Loki.

**Chốt 22/12/2026:** Next.js phục vụ toàn bộ Cổng đọc; React chứa Studio, Biên tập và Admin. Hoãn Tempo và cách làm sạch SVG vẫn là **đề xuất**.

Phần dưới đây là đánh giá ban đầu, giữ lại làm căn cứ.

- **Giữ:** PostgreSQL, Docker, Go + Gin, Next.js, React, Prometheus + Grafana + Loki, Cloudflare + Nginx. Các lựa chọn này phù hợp, giấy phép miễn phí, cộng đồng lớn.
- **Đổi:**
  1. **MinIO → SeaweedFS** (hoặc lưu thẳng trên đĩa). **[Phát hiện]** Kho mã MinIO bản cộng đồng ghi "THIS REPOSITORY IS NO LONGER MAINTAINED", chỉ phát hành mã nguồn, không còn bản dựng sẵn; lần cập nhật mã cuối là 12/02/2026. Dùng phần mềm lưu trữ không còn được vá lỗi bảo mật cho tệp của giáo viên là rủi ro.
  2. **Redis → Valkey** (bản tách từ Redis, giấy phép BSD-3, cùng giao thức). **[Phát hiện]** Redis từ bản 8 chuyển sang ba giấy phép RSALv2, SSPLv1 hoặc AGPLv3. Tôi đã chạy thử Asynq trên Valkey 9.2.2: hoạt động đúng (mục 3.4).
  3. **Next.js phải phục vụ toàn bộ Cổng đọc**, không chỉ trang giới thiệu (landing). Trang bài, trang môn, lớp, chuyên đề, tác giả mới là các trang cần Google và Facebook, Zalo đọc được.
- **Hoãn:** Mobile (React Native hoặc Flutter), Desktop (Electron) và Tempo. Ba phần này không nằm trong 9 phân hệ ra mắt **[Chốt]**; cần An Yênnn xác nhận phạm vi (mục 3.6).
- **Cần làm thêm vì đổi sang Go:** hàng đợi Asynq nằm ngoài PostgreSQL, nên phải thêm bảng "hộp thư đi" (outbox) để không mất thông báo khi đổi trạng thái bài (mục 3.4). Một số việc trước đây dùng thư viện Node.js phải tìm thư viện Go tương đương; làm sạch SVG chưa có thư viện Go tốt (mục 3.5).
- **Mâu thuẫn đã làm rõ:** chạy trên máy chủ của công ty (câu A).

### 3.2 Vì sao vẫn là một ứng dụng chia mô-đun

| Tiêu chí | Một ứng dụng chia mô-đun | Nhiều dịch vụ |
|---|---|---|
| Quy mô 30 giáo viên, khoảng 120 bài sau 6 tháng | Thừa sức | Thừa rất nhiều |
| Vận hành trên một máy | Một tiến trình API, một tiến trình việc nền | Nhiều tiến trình, cần điều phối |
| Đổi trạng thái bài kèm ghi nhật ký, gửi thông báo | Một giao dịch cơ sở dữ liệu | Phải xử lý lệch giữa các dịch vụ |
| Mở rộng sau này | Mô-đun đã tách ranh giới, có thể tách ra khi cần | Sẵn |

Bộ công nghệ mới vẫn giữ được cách này: **một chương trình Go** chia mô-đun theo 9 phân hệ, chạy ở hai chế độ (API và việc nền) từ cùng một mã nguồn.

### 3.3 Đánh giá từng thành phần

Giấy phép đọc trực tiếp từ tệp LICENSE trên GitHub; phiên bản và ngày phát hành tra trên proxy.golang.org, ngày 16/12/2026.

| Thành phần | Đánh giá | Kết luận |
|---|---|---|
| **PostgreSQL** | Trùng với đề xuất trước. Đã chạy thử tìm kiếm tiếng Việt có dấu và không dấu (mục 8) | **Giữ** |
| **Redis** (bộ nhớ đệm) | Lý do An Yênnn đưa ra là "tránh nghẽn khi dữ liệu lớn". Ở quy mô hiện tại (khoảng 120 bài sau 6 tháng), PostgreSQL trả lời các truy vấn trong vài mili giây; bộ nhớ đệm chưa cần cho tốc độ, và Cloudflare đã đệm sẵn trang công khai. Bộ nhớ đệm còn thêm rủi ro hiển thị số liệu cũ, trong khi bảng xếp hạng phải "cập nhật ngay khi một bài được duyệt" **[Chốt]**. Tuy vậy, **Asynq bắt buộc phải có Redis**, nên Redis vẫn cần. Giấy phép: Redis 8 trở đi dùng RSALv2, SSPLv1 hoặc AGPLv3; Redis 7.2 trở về trước là BSD-3 | **Giữ vai trò, đổi sang Valkey** (BSD-3). Dùng cho: hàng đợi Asynq, giới hạn tần suất (bình luận, đăng nhập), phiên đăng nhập nếu cần. Chỉ đệm dữ liệu khi đo thấy chậm |
| **Cloudflare + Nginx** | Hợp lý: Cloudflare chặn tấn công, che địa chỉ máy chủ, đệm trang công khai; Nginx là cổng duy nhất vào các dịch vụ bên trong. Các điểm phải làm đúng nêu ở mục 3.4 | **Giữ** |
| **MinIO** | **[Phát hiện]** README kho mã ghi "THIS REPOSITORY IS NO LONGER MAINTAINED", gợi ý chuyển sang bản AIStor (bản miễn phí có giấy phép riêng, tôi chưa đọc được điều khoản vì môi trường không truy cập được min.io). Bản cộng đồng "chỉ phát hành mã nguồn". Lần cập nhật mã cuối: 12/02/2026. Giấy phép AGPLv3 | **Đổi.** Xem phương án ở mục 3.5 |
| **Docker** | Đóng gói mỗi thành phần một khối, IT dễ dựng lại máy. Hợp với yêu cầu sao lưu và khôi phục | **Giữ**, dùng Docker Compose |
| **Go + Gin** | Gin 1.12.0 (28/02/2026), MIT. Go biên dịch ra một tệp chạy, tốn ít bộ nhớ, rất hợp chạy trong Docker trên máy nhỏ. Ở quy mô này tốc độ không phải điểm quyết định; lợi ích thật là ít tốn RAM và dễ vận hành. Cái giá: backend (Go) và frontend (TypeScript) khác ngôn ngữ, nên mất lý do "dùng chung mã" ở bản trước. Cách bù ở mục 3.4 | **Giữ** |
| **React** (Admin) | Hợp cho khu vực sau đăng nhập. Đề xuất đặt cả **Studio, Biên tập và Admin** vào cùng ứng dụng React này, vì cả ba đều cần đăng nhập, không cần Google tìm thấy | **Giữ, mở rộng phạm vi** |
| **Next.js** (Landing) | Cần cho SEO và thẻ xem trước khi chia sẻ, nhưng phải phục vụ **toàn bộ Cổng đọc**. Next.js chạy trên Node.js, tức là hệ thống vẫn có một tiến trình Node.js. Theo hiểu biết của tôi, Next.js và React Server Components đã có lỗi bảo mật nghiêm trọng (CVE-2025-29927 vượt qua middleware, tháng 3/2025; CVE-2025-55182 chạy mã từ xa, tháng 12/2025), nên phải cập nhật thường xuyên và **không** dựa vào Next.js để kiểm tra quyền | **Giữ, mở rộng phạm vi**; mọi kiểm tra quyền nằm ở Go |
| **React Native / Flutter** (đã thay bằng PWA, xem 3.7) | Cổng đọc đã chốt phải dùng tốt trên điện thoại, còn Studio đã chốt không soạn trên điện thoại. Ứng dụng di động không nằm trong 9 phân hệ ra mắt. Nếu làm, cần lưu ý khối CASIO: giả lập chỉ trả lời trang có tên miền nằm trong danh sách được phép (`bitex-export-origins`); ứng dụng nạp nội dung cục bộ sẽ không có tên miền hợp lệ | **Không dùng.** Mobile làm bằng PWA **[Chốt]** |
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
- Trang công khai được Cloudflare đệm. Khi một bài được duyệt hoặc gỡ, máy chủ gọi Cloudflare xoá đệm của các trang liên quan, để đáp ứng "cập nhật ngay" **[Chốt]**. Người đã đăng nhập luôn đi thẳng, không qua đệm.
- **Cần kiểm tra trước khi chốt** (tôi chưa xác minh được vì môi trường không truy cập được trang Cloudflare): theo hiểu biết của tôi, gói miễn phí giới hạn mỗi lần tải lên 100MB (đủ cho video 20MB **[Chốt]**), và điều khoản dịch vụ của Cloudflare hạn chế dùng CDN gói thường để phục vụ chủ yếu là video. Lượng video của tạp chí nhỏ, nhưng IT nên đọc lại điều khoản hiện hành.
- Cloudflare Turnstile (mã kiểm tra miễn phí) có thể thay ALTCHA, vì dữ liệu đã đi qua Cloudflare. ALTCHA có thư viện Go chính thức (`altcha-lib-go`, MIT, bản 1.0.0 ngày 14/12/2025) nếu muốn tự chạy.

**e. Ước lượng RAM [Đề xuất, chưa đo]**

Các con số dưới đây là ước lượng theo cấu hình gọn thường gặp, **chưa đo** trên máy thật.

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
  ├─ /api         → Go + Gin: API, chia mô-đun theo 9 phân hệ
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
| Gửi email | Thư viện SMTP của Go, qua SMTP do IT cung cấp | BSD-3 | |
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
- "Bấm thử" CASIO vẫn chạy trong PWA, vì PWA chính là trang web cùng tên miền đã khai báo với giả lập. Cần thử trên điện thoại thật khi có tên miền.
- Backend không phải làm thêm API riêng cho ứng dụng.

---

## 4. Mô hình dữ liệu [Đề xuất]

### 4.1 Danh sách bảng chính

| Nhóm | Bảng | Nội dung chính |
|---|---|---|
| Tài khoản | `users` | Số điện thoại (duy nhất), email, mật khẩu đã băm, họ tên, trường, tỉnh, vai trò, trạng thái |
| | `user_levels`, `user_grades`, `user_subjects` | Cấp học, khối dạy, môn (chọn nhiều) |
| | `terms_versions`, `terms_acceptances` | Phiên bản điều khoản và thời điểm từng người đồng ý **[Chốt]** |
| | `sessions`, `login_attempts` | Phiên đăng nhập, đếm lần đăng nhập sai |
| | `account_events` | Mọi lần đổi trạng thái tài khoản: ai, lúc nào, lý do |
| Danh mục | `provinces` | 34 đơn vị hành chính cấp tỉnh từ 01/7/2025 **[Chốt]** |
| | `taxonomy_nodes` | Cây Môn → Lớp → Nhóm → Chuyên đề |
| | `genres`, `tags` | 4 thể loại, thẻ tự do |
| Bài viết | `articles` | Một dòng cho mỗi bài: tác giả, đường dẫn, trạng thái, con trỏ tới bản đang hiển thị và bản đang sửa |
| | `article_revisions` | Mỗi phiên bản: tiêu đề, sa-pô, phân loại, ảnh bìa, ô Phần mềm, nội dung JSON |
| | `revision_topics`, `revision_grades`, `revision_tags` | Chuyên đề, lớp, thẻ của từng phiên bản |
| | `review_events` | Nhật ký đổi trạng thái bài: người, thời điểm, nhận xét **[Chốt]** |
| | `review_comments` | Góp ý của Biên tập viên, gắn vào mã khối |
| Tệp | `media` | Ảnh, video, ảnh LCD: chủ sở hữu, bài dùng, đường dẫn, cỡ, loại, các bản thu nhỏ |
| | `cover_library` | Ảnh trong kho chung: nhãn môn, chuyên đề, nguồn, quyền sử dụng |
| | `illustrations`, `illustration_variants` | Hình minh họa: chủ đề hình, từ khóa, kiểu nét và kiểu màu, nguồn, giấy phép, tác giả, trạng thái duyệt |
| Tương tác | `comments`, `comment_reports`, `comment_actions` | Bình luận, báo cáo, thao tác kiểm duyệt |
| | `device_blocks`, `banned_words` | Thiết bị hoặc IP bị chặn, danh sách từ cấm |
| | `article_likes`, `saved_articles` | Thích theo thiết bị; lưu bài cho tài khoản |
| Số liệu | `article_views`, `reader_events` | Lượt đọc theo thiết bị và ngày, lượt "Bấm thử", thời gian đọc |
| Thông báo | `notifications`, `email_outbox` | Thông báo trong web, hàng gửi email |
| Quản trị | `audit_log`, `settings` | Nhật ký thao tác quản trị; các con số Admin chỉnh được (giới hạn bình luận, ngưỡng báo cáo) |

### 4.2 Bài viết và phiên bản: lời giải cho "sửa bài đã xuất bản"

Yêu cầu **[Chốt]**: bài đã xuất bản mà được sửa thì phải duyệt lại; trong lúc chờ, bản cũ vẫn hiển thị.

Cách lưu đề xuất:

```
articles
  id, author_id, slug, status,
  published_revision_id   → bản người đọc đang thấy (rỗng nếu chưa từng xuất bản)
  working_revision_id     → bản giáo viên đang sửa hoặc đang chờ duyệt
  first_published_at      → lần xuất bản đầu tiên, dùng để đếm "bài mới trong tháng"
  removed_at, removed_by  → khi Admin gỡ (trạng thái Đã gỡ)

article_revisions
  id, article_id, number, state, lock_version,
  title (≤ 120), sapo (≤ 300), level, subject, genre,
  cover_media_id, cover_crop, software_name, software_version,
  content (JSONB), content_text (chữ thuần để tìm kiếm),
  created_at, submitted_at, decided_at, decided_by
```

- Khi giáo viên bấm sửa một bài đã xuất bản, hệ thống chép bản đang hiển thị thành một phiên bản mới. Người đọc vẫn thấy `published_revision_id` cho đến khi bản mới được duyệt.
- Khi duyệt, chỉ cần đổi con trỏ `published_revision_id` trong một giao dịch. Không có lúc nào trang bài trống.
- Bản cũ được giữ lại, nên Biên tập viên so sánh được bản sửa với bản đang hiển thị, và Admin xem được lịch sử phiên bản **[Chốt]** mục 2.
- **Đếm số bài**: "Bản sửa của bài cũ không tính là bài mới" **[Chốt]** → đếm theo `first_published_at`, không đếm theo số lần duyệt.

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

- Nạp ban đầu bằng một tệp kịch bản đọc `References/danh-muc-chu-de-theo-mon-lop.md`. Kịch bản phải tự đếm và dừng nếu không ra đúng 281 mục lá, gồm 245 chủ đề và 36 chuyên đề học tập, theo bảng tổng hợp đầu tệp.
- Các quy tắc riêng **[Chốt]** được kiểm tra ở máy chủ khi gửi duyệt, không chỉ ở giao diện:
  - Vật lí: chuyên đề nằm thẳng dưới lớp, không có nút `group`.
  - KHTN: chỉ lớp 6–9, nhóm là 1 trong 4 mạch.
  - Tiểu học chỉ có Toán và Khác.
  - Vật lý, Hóa học, Sinh học **chỉ** gắn THPT (lớp 10–12) **[Chốt]** 16/12/2026; máy chủ từ chối cấp học khác.
  - Môn Khác: nút do Admin tạo (`source = admin`).
  - Chuyên đề chọn cho bài phải thuộc đúng môn và một trong các lớp đã chọn.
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

**Cập nhật 22/12/2026 [Chốt]:** An Yênnn duyệt 18 câu M9–M26 của `docs/dac-ta-he-thong.md` (mục 12.4). Các điểm làm thay đổi mục 5 và 9 dưới đây:
- **Xoá tài khoản (thay một phần quyết định 16/12/2026):** tài khoản chưa có bài nào được xuất bản và chưa từng xin quyền viết bài xoá ngay sau khi nhập lại mật khẩu, không qua Admin. Các tài khoản khác vẫn chờ Admin xác nhận; giáo viên huỷ được đề nghị; Admin được từ chối kèm lý do.
- **Bài viết:** Từ chối là trạng thái cuối (tác giả chép được thành nháp mới). Admin khôi phục được bài Đã gỡ (bắt buộc lý do, giữ `first_published_at`). Bản sửa bị trả về hay từ chối thì `published_revision_id` giữ nguyên. Tác giả xoá được bài chưa từng xuất bản.
- **Bản chụp tác giả:** khi một phiên bản được xuất bản, lưu họ tên, trường, tỉnh của tác giả vào phiên bản đó; trang bài hiện bản chụp. Sửa hồ sơ có hiệu lực ngay, không chờ duyệt lại.
- **Bài của BTV, Admin:** không lên bảng xếp hạng, không tính vào số tác giả, giáo viên hoạt động và chỉ số duyệt đúng hạn; vẫn tính vào số bài.
- **Duyệt đúng hạn:** hạn của mỗi lần gửi tính và lưu lúc gửi theo số ngày quá hạn đang cài; mỗi lần gửi tính riêng; lần gửi bị rút về không tính.
- **Thông báo mới:** tác giả nhận thông báo trong web khi bài có bình luận hoặc trả lời mới; tác giả nhận thông báo trong web và email khi bài bị gỡ hoặc được khôi phục. Email tuần gửi sáng thứ Bảy, "bài mới" tính từ lần gửi trước.

Các bảng dưới viết ngày 16/12/2026; chỗ nào khác các điểm trên thì theo các điểm trên.

Mọi lần đổi trạng thái chỉ đi qua một hàm duy nhất của mô-đun. Hàm này kiểm tra quyền, kiểm tra trạng thái hiện tại, ghi nhật ký và ghi việc cần làm (thông báo, email) vào bảng `outbox` trong cùng một giao dịch; việc nền đọc bảng này để xếp sang Asynq (mục 3.4b). Nhờ vậy không có đường nào đổi trạng thái mà thiếu nhật ký **[Chốt]**.

### 5.1 Tài khoản

**Cập nhật 21/12/2026 [Chốt]:** An Yênnn duyệt tách hai trường, vì giáo viên nhận tin (21/12/2026) dùng ngay không cần duyệt và nâng lên tác giả trên chính tài khoản đó:
- **Trạng thái tài khoản** (`users.account_status`): Hoạt động, Tạm khóa, Đã xoá. Quyết định có đăng nhập được không.
- **Trạng thái quyền viết bài** (`users.author_status`): Chưa xin, Chờ duyệt, Đã duyệt, Từ chối. Quyết định có gửi bài duyệt được không.

Tài khoản nhận tin tạo ra ở trạng thái Hoạt động, quyền viết bài Chưa xin, không cần đồng ý điều khoản. Bảng dưới (viết 16/12/2026) mô tả **quyền viết bài**: đọc "Hoạt động" trong bảng là quyền viết bài "Đã duyệt"; riêng hai dòng Tạm khóa thuộc trạng thái tài khoản. Bảng chuyển trạng thái đầy đủ ở `docs/dac-ta-he-thong.md` mục 5.1. Tên cột trong ngoặc là [Đề xuất].

| Từ | Sang | Ai | Điều kiện, hệ quả |
|---|---|---|---|
| (mới) | Chờ duyệt | Giáo viên | Số điện thoại chưa dùng; email có; đã đồng ý điều khoản bản hiện hành |
| Chờ duyệt | Hoạt động | Admin | Gửi thông báo và email |
| Chờ duyệt | Từ chối | Admin | Bắt buộc ghi lý do; gửi email |
| Hoạt động | Tạm khóa | Admin | Huỷ mọi phiên đăng nhập ngay lập tức |
| Tạm khóa | Hoạt động | Admin | |
| Từ chối | Chờ duyệt | Giáo viên | Sửa hồ sơ rồi gửi duyệt lại; không tạo tài khoản mới; lịch sử từ chối giữ trong `account_events` **[Chốt]** 16/12/2026 |

- Tài khoản **Chờ duyệt** đăng nhập và soạn nháp được, nhưng máy chủ từ chối lệnh gửi duyệt **[Chốt]**.
- **[Đề xuất]** Dùng phiên lưu trong cơ sở dữ liệu (cookie phiên), không dùng JWT. Lý do: khi Admin tạm khóa, phiên phải mất hiệu lực ngay. JWT thì còn hiệu lực đến khi hết hạn.
- Tài khoản **Từ chối** vẫn đăng nhập được để xem lý do, sửa hồ sơ và gửi duyệt lại **[Chốt]** 16/12/2026. Vì không tạo tài khoản mới, số điện thoại vẫn gắn với tài khoản cũ, đúng quy tắc mỗi số một tài khoản.
- **Quên mật khẩu** **[Chốt]** 16/12/2026: chỉ lấy lại qua đường dẫn gửi tới email đã khai. Cách làm **[Đề xuất]**:
  - Giáo viên nhập số điện thoại; máy chủ gửi đường dẫn tới email của tài khoản đó.
  - Trang luôn báo cùng một câu "Nếu số này đã đăng ký, đường dẫn đã được gửi tới email của tài khoản", để không ai dò được số nào đã đăng ký.
  - Đường dẫn dùng một lần, hết hạn sau 30 phút; máy chủ chỉ lưu bản băm của mã trong đường dẫn.
  - Đặt lại xong thì huỷ mọi phiên đăng nhập cũ và gửi email báo "mật khẩu vừa được đổi".
  - Giới hạn số lần yêu cầu, ví dụ 3 lần mỗi giờ cho một số điện thoại.
  - **Hệ quả cần biết:** email khai sai thì giáo viên không tự lấy lại được tài khoản. Đề xuất form đăng ký bắt nhập email hai lần và trang hồ sơ hiện email để giáo viên tự kiểm tra.
- Tài khoản **Từ chối** vẫn soạn nháp được như tài khoản chờ duyệt **[Chốt]** 16/12/2026.
- Tài khoản **Tạm khóa** **[Chốt]** 16/12/2026: bài đã xuất bản vẫn hiển thị; giáo viên không có trên bảng xếp hạng và không tính vào số giáo viên. Truy vấn bảng xếp hạng lọc theo trạng thái tài khoản; truy vấn trang bài thì không.
- **Đề nghị xoá tài khoản** **[Chốt]** 16/12/2026: giáo viên bấm nút trong hồ sơ, nhập lại mật khẩu; đề nghị vào hàng chờ tài khoản; Admin xác nhận rồi mới xoá. Ảnh đã vào kho chung không bị xoá.
- **Điều khoản phiên bản mới** **[Chốt]** 16/12/2026: chỉ thông báo trong web và qua email, tiếp tục dùng là đồng ý. **[Đề xuất]** Vì không có lượt bấm đồng ý, bảng `terms_notices` ghi thời điểm gửi thông báo phiên bản mới cho từng giáo viên, để có căn cứ khi cần đối chiếu.
- **Xoá tài khoản** **[Chốt]** 16/12/2026: bài đã xuất bản giữ nguyên cùng tên tác giả. **[Đề xuất]** Không xoá dòng `users` mà chuyển sang trạng thái "Đã xoá": xoá trắng số điện thoại, email, mật khẩu, huỷ phiên; giữ họ tên, trường, tỉnh để bài hiển thị đúng; số điện thoại được giải phóng. Tài khoản đã xoá cũng rời bảng xếp hạng như tài khoản tạm khóa. Phần còn lại **[Chốt]** 16/12/2026:
  - Ảnh giáo viên tự tải lên đang nằm trong bài đã xuất bản (kể cả ảnh bìa) được giữ, vẫn `scope = article`, chỉ dùng cho bài đó, không tự vào kho chung. Ảnh không nằm trong bài đã xuất bản thì xoá.
  - Trang tác giả giữ, liệt kê các bài đã xuất bản, kèm dòng "Tác giả không còn hoạt động trên tạp chí".
  - Bài nháp, bài bị từ chối, bài đang chờ duyệt hoặc cần chỉnh sửa bị xoá theo tài khoản.
  - **[Đề xuất]** Bài đã xuất bản mà đang có bản sửa chờ duyệt: chỉ xoá bản sửa, giữ bản đang hiển thị. `review_events` của bài bị xoá chỉ giữ dòng "bài đã xoá theo tài khoản", không giữ nội dung. Việc xoá chạy trong một giao dịch và ghi `audit_log`.

### 5.2 Bài viết

| Từ | Sang | Ai | Điều kiện |
|---|---|---|---|
| Nháp | Chờ duyệt | Tác giả | Tài khoản Hoạt động; đủ trường bắt buộc (dưới bảng) |
| Chờ duyệt | Đã xuất bản | BTV, Admin (kể cả bài của chính mình **[Chốt]**) | Đặt `published_revision_id`, ghi `first_published_at` nếu là lần đầu |
| Chờ duyệt | Cần chỉnh sửa | BTV, Admin | Nên có ít nhất một góp ý hoặc nhận xét |
| Cần chỉnh sửa | Chờ duyệt | Tác giả | Kiểm tra lại đủ trường |
| Chờ duyệt | Từ chối | BTV, Admin | Bắt buộc lý do |
| Đã xuất bản | (bản sửa) Nháp → Chờ duyệt lại | Tác giả | Bản cũ vẫn hiển thị |
| Chờ duyệt | Nháp (rút bài) | Tác giả | Chưa có Biên tập viên đang xem bài **[Chốt]** |
| Đã xuất bản | Đã gỡ | Admin | Bắt buộc lý do; trang bài trả về mã 410 (đã gỡ) thay cho 404 |

**Điều kiện gửi duyệt** **[Chốt]**: tiêu đề (tối đa 120 ký tự), sa-pô (tối đa 300 ký tự), cấp học, lớp, môn, ít nhất một chuyên đề, thể loại, ảnh bìa. Ô Phần mềm không bắt buộc và chỉ nhận khi thể loại là Ứng dụng phần mềm.

- **[Đề xuất]** Đếm ký tự theo ký tự người đọc nhìn thấy (grapheme), sau khi chuẩn hoá NFC. Nếu đếm theo đơn vị mã của JavaScript, chữ tiếng Việt gõ ở dạng tổ hợp (NFD) sẽ bị tính dài hơn thực tế, và giao diện với máy chủ đếm khác nhau.
- **Rút bài** **[Chốt]** 16/12/2026: giáo viên rút được bài đang Chờ duyệt về Nháp khi chưa có Biên tập viên mở xem bài; Biên tập viên đang xem thì phải chờ kết quả. Lần rút được ghi vào `review_events`.
- **Đánh dấu bài đang được xem.** Quyết định rút bài ở trên cần máy chủ biết bài nào đang được Biên tập viên xem. **[Đề xuất]** Khi Biên tập viên mở bài trong hàng chờ, máy chủ ghi "đang được X xem" (người, thời điểm). Dấu này hết hiệu lực sau 30 phút không thao tác, hoặc khi Biên tập viên đóng bài mà chưa quyết định; khi đó giáo viên lại rút được. Dấu này cũng giúp hai Biên tập viên không duyệt cùng một bài. Lệnh rút và lệnh mở bài kiểm tra nhau trong cùng một giao dịch, nên không thể xảy ra chuyện giáo viên rút đúng lúc Biên tập viên vừa mở.
- **Tự duyệt** **[Chốt]** 16/12/2026: Biên tập viên và Admin được tự duyệt bài của chính mình. **[Đề xuất]** Bài vẫn đi qua bước Chờ duyệt (để kiểm tra đủ trường bắt buộc); `review_events` có cờ `self_approved`; báo cáo "số bài theo từng biên tập viên" (mục 12 tài liệu đề xuất) tách riêng số bài tự duyệt.
- **Quá hạn duyệt** **[Chốt]** 16/12/2026: bài chờ quá 3 ngày làm việc (không tính thứ Bảy, Chủ nhật); con số lưu trong `settings` để Admin chỉnh. Tính từ `submitted_at`, theo giờ Việt Nam. Ngày nghỉ lễ do Admin khai báo trong Cài đặt cũng không tính **[Chốt]** 16/12/2026 (bảng `holidays`); email tóm tắt buổi sáng không gửi vào ngày lễ.
- **Thông báo cho nhân viên** **[Chốt]** 16/12/2026: Biên tập viên và Admin nhận thông báo trong web ngay khi có bài chờ duyệt, tài khoản chờ duyệt (chỉ Admin), bình luận bị báo cáo hoặc bị giữ lại. Một việc nền chạy mỗi sáng ngày làm việc gửi email tóm tắt việc còn tồn, kể cả bài quá hạn. **[Đề xuất]** Gửi lúc 7 giờ sáng giờ Việt Nam; không có việc tồn thì không gửi.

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

---

## 6. API chính [Đề xuất]

Dạng REST, dữ liệu JSON, tiền tố `/api/v1`. Cổng đọc dựng HTML phía máy chủ, gọi thẳng hàm của mô-đun, không cần đi qua HTTP.

| Nhóm | Đường dẫn tiêu biểu | Ai gọi |
|---|---|---|
| Công khai | `GET /bai/{slug}`, `/mon/{mon}`, `/lop/{lop}`, `/chuyen-de/{id}`, `/tac-gia/{id}`, `/cong-dong`, `/tim-kiem?q=`, `/luu-tru/{nam}/{thang}` (trang HTML) | Mọi người |
| Tài khoản | `POST /api/v1/auth/register`, `/login`, `/logout`, `/password-reset/request`, `/password-reset/confirm`, `POST /api/v1/me/resubmit` (gửi lại hồ sơ bị từ chối), `PUT /api/v1/me/password`, `GET/PUT /api/v1/me` | Giáo viên |
| Studio | `POST /api/v1/articles`, `PUT /articles/{id}/draft` (kèm `lock_version`), `POST /articles/{id}/submit`, `/withdraw`, `GET /articles/mine?status=` | Tác giả |
| Tệp | `POST /api/v1/media` (ảnh, video), `POST /api/v1/media/lcd` (ảnh màn hình giả lập) | Tác giả |
| Kho | `GET /api/v1/covers?subject=&topic=`, `GET /api/v1/illustrations?q=&group=` | Tác giả |
| Duyệt | `GET /api/v1/review/queue`, `GET /review/{rev}/diff`, `POST /review/{rev}/comments`, `POST /review/{rev}/decision` | BTV, Admin |
| Tương tác | `POST /api/v1/articles/{id}/comments`, `/comments/{id}/report`, `/articles/{id}/like`, `/views`, `/events` | Mọi người |
| Admin | `/api/v1/admin/accounts`, `/users`, `/taxonomy`, `/covers`, `/illustrations`, `/comments`, `/blocks`, `/reports`, `/reports/export.xlsx`, `/audit`, `/settings` | Admin (BTV một phần) |
| Thông báo | `GET /api/v1/notifications`, `POST /notifications/read` | Người đã đăng nhập |

**Đường dẫn bài [Đề xuất]:** `/bai/{mã-số}-{tiêu-đề-không-dấu}`, ví dụ `/bai/128-tim-dinh-parabol-nhanh-bang-chuc-nang-table`. Máy chủ tìm bài theo mã số; phần chữ sai thì chuyển hướng 301 sang đường dẫn đúng. Lý do: chia sẻ đường dẫn là cách dùng lại **duy nhất** được phép **[Chốt]**, nên đường dẫn đã chia sẻ không được hỏng khi tác giả đổi tiêu đề.

**Thẻ xem trước khi chia sẻ:** trang bài có thẻ Open Graph (tiêu đề, sa-pô, ảnh bìa). Máy chủ tạo thêm một bản ảnh bìa 1200 × 630 cho thẻ này, vì Facebook và Zalo hiển thị ảnh xem trước theo tỉ lệ gần 1,91:1, khác khung bìa 16:9.

---

## 7. Khối CASIO phía máy chủ

**Đã chốt:** keylog lưu dạng JSON; bộ hình phím chép về máy chủ tạp chí; phương án C; định dạng keylog theo đặc tả ở mục 6 tài liệu đề xuất.

**[Đề xuất] Dữ liệu một khối CASIO trong nội dung bài**

```json
{
  "type": "casio",
  "block_id": "b-7f3a",
  "model": "fx-580VN X",
  "keys": [{ "step": 1, "key": "menu", "label": "MENU", "mode": "", "modifier": "" }],
  "lcd_media_id": 4812,
  "caption": "Lập bảng giá trị",
  "result": "x = 2, f(x) = −1",
  "keymap_snapshot": "2027-03"
}
```

Máy chủ kiểm tra khi lưu:
- `model` thuộc một trong hai đời máy.
- Mỗi `key` chỉ gồm chữ thường, số và dấu gạch ngang. Đây là điều kiện lệnh `highlight` của cả hai máy đang dùng **[Phát hiện]** ở bản frontend, khi đọc `bridge.js`.
- Giới hạn số bước trong một khối (ví dụ 500) để tránh dữ liệu bất thường.
- `lcd_media_id` phải là ảnh LCD thuộc bài này.

**Ảnh màn hình LCD.** Lệnh `screenshot` trả về `dataUrl` PNG **[Chốt]** ở đặc tả. Studio tải ảnh này lên `POST /api/v1/media/lcd`. Máy chủ kiểm tra đúng PNG, giới hạn kích thước, lưu thành tệp riêng, không để chuỗi base64 nằm trong nội dung bài.

**Bộ hình phím.** Chép về thư mục tĩnh có số phiên bản, ví dụ `/static/keycaps/580vnx/2027-03/`. Khi giả lập đổi hình phím thì chép thêm bộ mới, không ghi đè bộ cũ, để bài cũ vẫn hiển thị đúng như lúc được duyệt.

**Phím 880 chưa có trong `KEYMAP`** **[Chốt]** 16/12/2026: bản bổ sung gửi người giữ mã kèm danh sách phím còn thiếu. **[Đề xuất]** Máy chủ lưu một bản sao danh sách 56 tên trong `KEYMAP` của bản giả lập hiện hành. Báo cáo Admin có thêm mục "Phím dùng trong bài máy 880 nhưng chưa có trong `KEYMAP`", kèm số bài dùng. Danh sách này chính là phụ lục gửi người giữ mã, lấy từ bài thật chứ không đoán.

**Tìm kiếm theo phím.** `content_text` của bài có thêm nhãn phím (ví dụ "MENU 8 ALPHA"), nên người đọc tìm được bài theo thao tác phím. Điều này khớp với lý do lưu keylog dạng JSON trong tài liệu đề xuất: "chữ sắc nét, tìm kiếm được".

---

## 8. Tìm kiếm tiếng Việt có dấu và không dấu

Yêu cầu **[Chốt]** mục 13: "Tìm kiếm tiếng Việt có dấu và không dấu."

**[Phát hiện]** Tôi chạy thử trên PostgreSQL 16 (có sẵn trong môi trường làm việc) với hai phần mở rộng có kèm theo PostgreSQL là `unaccent` và `pg_trgm`. Kết quả:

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

---

## 9. Đếm lượt đọc và ba chỉ số thành công

### 9.1 Định nghĩa đã duyệt [Chốt] và cách tính [Đề xuất]

| Chỉ số | Định nghĩa đã duyệt | Cách máy chủ tính |
|---|---|---|
| Số bài xuất bản | Bài được duyệt và xuất bản trong tháng; bản sửa không tính là bài mới | Đếm `articles.first_published_at` trong tháng; bài về sau bị gỡ **vẫn tính** **[Chốt]** 16/12/2026 |
| Giáo viên hoạt động | Có ít nhất 1 bài được xuất bản trong tháng | Đếm số tác giả khác nhau theo cùng điều kiện trên |
| Lượt đọc | Lượt mở trang bài, không tính tác giả và nhân viên BITEX; mỗi thiết bị 1 lượt cho mỗi bài trong một ngày | Bảng `article_views` có khóa duy nhất (bài, thiết bị, ngày) |

- **Múi giờ:** mọi mốc "tháng", "ngày" tính theo giờ Việt Nam (Asia/Ho_Chi_Minh). Nếu để giờ UTC, lượt đọc từ 0 giờ đến 7 giờ sáng sẽ bị tính sang ngày hôm trước.
- **Bài bị gỡ** **[Chốt]** 16/12/2026: báo cáo mục tiêu **không trừ** bài về sau bị gỡ, nên số của mỗi tháng không đổi khi gỡ bài. Trang Cộng đồng thì không tính bài đã gỡ, nên hai nơi có thể lệch nhau. **[Đề xuất]** Báo cáo ghi thêm dòng "trong đó đã gỡ: N bài" để người xem hiểu vì sao lệch.

### 9.2 Cách ghi lượt đọc

- Trang bài dựng sẵn ở máy chủ và có thể được lưu đệm, nên **không đếm lúc dựng trang**. Trang gửi một tín hiệu nhỏ `POST /api/v1/views` sau khi trang mở được vài giây. Cách này tự loại phần lớn máy quét (bot) vì chúng không chạy JavaScript.
- Tín hiệu gửi kèm mã thiết bị ngẫu nhiên lưu trong trình duyệt (bản frontend đề xuất).
- **Không tính tác giả và nhân viên:** máy chủ bỏ qua lượt đọc khi người xem đang đăng nhập là tác giả bài, Biên tập viên hoặc Admin.
  - **Giới hạn cần biết:** nhân viên BITEX đọc bài khi **chưa đăng nhập** thì máy chủ không phân biệt được. Có thể giảm sai số bằng cách khi nhân viên đăng nhập trên một thiết bị, đánh dấu mã thiết bị đó là "nội bộ" và bỏ qua cả về sau.
- Cùng tín hiệu đó ghi thêm thời gian đọc (gửi lúc rời trang) và lượt bấm "Bấm thử", phục vụ nhóm chỉ số Người đọc ở mục 12.

### 9.3 Trang Cộng đồng tác giả

Số liệu nhỏ (khoảng 30 giáo viên), nên tính trực tiếp bằng truy vấn và lưu đệm ngắn, xoá đệm khi có bài được duyệt. Cách này đáp ứng "cập nhật ngay khi một bài được duyệt xuất bản" **[Chốt]**.

Xếp hạng khi bằng số bài: "ai đạt số đó sớm hơn đứng trước" (còn ở mức **đề xuất** trong tài liệu gốc). Máy chủ tính được bằng thời điểm xuất bản của bài thứ N của mỗi người.

Bộ lọc "năm học này" tính từ 01/8 đến 31/7 **[Chốt]** 16/12/2026, theo giờ Việt Nam. Bảng xếp hạng chỉ gồm tài khoản đang hoạt động (tạm khóa và đã xoá không có mặt).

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

**Các yêu cầu đã chốt** (mục 13 tài liệu đề xuất): HTTPS bắt buộc, mật khẩu mã hóa, giới hạn số lần đăng nhập sai, phân quyền theo vai trò, nhật ký thao tác quản trị. Số điện thoại không bao giờ hiển thị công khai; email không hiển thị.

**[Đề xuất] Cách làm**

1. **Tách kiểu dữ liệu công khai và nội bộ.** Mọi dữ liệu trả ra trang công khai đi qua một kiểu `PublicAuthor` chỉ gồm: họ tên, trường, tỉnh, môn, khối dạy, số bài. Kiểu này không có trường số điện thoại hay email, nên không thể lỡ tay trả ra. Thêm kiểm thử tự động: quét HTML và JSON của mọi trang công khai, báo lỗi nếu thấy chuỗi giống số điện thoại hoặc email của tài khoản thử.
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

---

## 12. Vận hành

### 12.1 Sao lưu [Chốt] và cách làm [Đề xuất]

Yêu cầu đã chốt: sao lưu cơ sở dữ liệu và tệp tải lên hằng ngày, giữ tối thiểu 14 bản.

- Cơ sở dữ liệu: `pg_dump` mỗi đêm, nén lại.
- Tệp tải lên: sao lưu kiểu gia tăng (chỉ chép phần mới). Chép nguyên thư mục 14 lần sẽ tốn gấp 14 lần dung lượng.
- **Ít nhất một bản sao lưu nằm ngoài máy chủ chính.** Nếu chỉ lưu trên cùng máy, hỏng ổ đĩa là mất cả dữ liệu lẫn bản sao lưu.
- Mỗi tháng thử khôi phục một lần lên máy thử. Sao lưu chưa từng khôi phục thử thì chưa chắc dùng được.

### 12.2 Ước lượng tài nguyên [Đề xuất]

Chưa có số liệu thực. Ước lượng dựa trên mức cơ bản đã duyệt: khoảng 120 bài sau 6 tháng.

| Hạng mục | Giả định | Ước lượng 6 tháng đầu |
|---|---|---|
| Cơ sở dữ liệu | Nội dung chữ và số liệu đọc | Dưới 1GB |
| Ảnh | Mỗi bài 10 ảnh, mỗi ảnh khoảng 1MB cả các cỡ | Khoảng 1,2GB |
| Video | Giả định xấu: mỗi bài một video 20MB | Khoảng 2,4GB |
| Sao lưu | 14 bản cơ sở dữ liệu, tệp sao lưu gia tăng | Khoảng 10–20GB |

Máy chủ đề xuất: 2 nhân CPU, **tối thiểu 4GB RAM** (bộ công nghệ ở mục 3 cần khoảng 1,4–2,6GB khi chạy, chưa đo), 50GB đĩa cho năm đầu. Sao lưu phải đặt ngoài máy này. Việc tốn sức nhất là nén ảnh, chỉ chạy lúc tải lên.

### 12.3 Môi trường và triển khai

- Ba môi trường: máy lập trình, máy thử (staging) dùng dữ liệu giả, máy thật.
- Thay đổi cấu trúc cơ sở dữ liệu bằng tệp migration có đánh số, chạy tự động khi triển khai.
- Đóng gói bằng Docker Compose: Nginx, Next.js, React (tệp tĩnh), API Go, việc nền Go, PostgreSQL, Valkey, SeaweedFS, Prometheus, Grafana, Loki.
- Theo dõi: Prometheus thu số liệu, Loki gom nhật ký, Grafana hiển thị và gửi cảnh báo qua email khi việc nền lỗi nhiều lần, hàng đợi ứ lại hoặc đĩa gần đầy. Có trang kiểm tra sức khoẻ `/healthz`.

### 12.4 Thông tin cần IT cung cấp

1. Hệ điều hành của máy chủ công ty (đã chốt chạy trên máy chủ công ty).
2. Cấu hình máy (CPU, RAM, đĩa) và chỗ đặt bản sao lưu ngoài máy chủ.
3. Đường vào quản trị khi chỉ mở một cổng: Cloudflare Tunnel hay VPN (mục 3.4d).
4. Máy chủ email SMTP để gửi thông báo, và hạn mức gửi mỗi ngày.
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
| 6 | "Năm học này" ở trang Cộng đồng tính từ ngày nào? | 01/8 đến 31/7 |
| 7 | Tài khoản Tạm khóa, Từ chối xử lý thế nào? | Tạm khóa: bài đã xuất bản giữ nguyên, giáo viên rời bảng xếp hạng và không tính vào số giáo viên. Từ chối: vẫn soạn nháp được như tài khoản chờ duyệt |
| 8 | Lý, Hóa, Sinh "mặc định gắn THPT" nghĩa là gì? | **Chỉ** THPT. Bài THCS về các nội dung này chọn môn KHTN |
| 9 | Biên tập viên, Admin có nhận thông báo việc mới không? | Trong web ngay khi có việc; email tóm tắt việc còn tồn mỗi sáng ngày làm việc |
| 10 | Báo cáo mục tiêu có trừ bài về sau bị gỡ không? | **Không trừ**. (Tôi từng đề xuất trừ; An Yênnn chọn không trừ) |
| 11 | Nguồn danh sách 34 tỉnh thành | Đã có 22/12/2026: `References/danh-sach-34-tinh-thanh.md` |
| 12 | Ai soạn điều khoản đăng ký? | Claude soạn nháp, An Yênnn và BITEX duyệt. Bản nháp: `docs/dieu-khoan-dang-ky-v1.md` (còn chờ duyệt) |
| 13 | Xoá tài khoản: bài đã xuất bản xử lý thế nào? | Giữ bài cùng tên tác giả; xoá số điện thoại, email, mật khẩu |
| 14 | Xoá tài khoản: ảnh trong bài đã xuất bản, trang tác giả, nháp và bài chưa xuất bản? (phát sinh từ câu 13) | Giữ ảnh trong bài, chỉ dùng cho bài đó; giữ trang tác giả, ghi "Tác giả không còn hoạt động trên tạp chí"; nháp và bài chưa xuất bản xoá theo tài khoản |
| 15 | Mốc 3 ngày làm việc có trừ ngày nghỉ lễ không? (phát sinh từ câu 5) | Trừ; Admin khai báo ngày nghỉ lễ trong Cài đặt |

---

## 14. Thứ tự xây dựng [Đề xuất]

Ra mắt cuối tháng 4/2027 (đổi từ tháng 6/2027, 22/12/2026), đủ 9 phân hệ **[Chốt]**. Thứ tự chi tiết nay theo `docs/ke-hoach-thuc-hien.md`. Thứ tự dưới đây xếp theo phụ thuộc giữa các phần, chưa phải lịch chi tiết vì chưa có thông tin máy chủ và nhân sự.

1. **Nền tảng:** cơ sở dữ liệu, migration, tài khoản, phiên, phân quyền, nhật ký, nạp cây chuyên đề và tỉnh thành.
2. **Nội dung:** lược đồ khối dùng chung, Studio lưu nháp, tệp và ảnh, kho ảnh bìa.
3. **Duyệt:** máy trạng thái bài, phiên bản, góp ý theo khối, so sánh, thông báo và email.
4. **Cổng đọc:** dựng trang SSR, tìm kiếm, lưu trữ theo tháng, Cộng đồng tác giả, thẻ chia sẻ.
5. **Khối CASIO:** lưu keylog, ảnh LCD, bộ hình phím. Chạy song song với việc viết bản bổ sung phương án C, vì phần máy chủ không phụ thuộc người giữ mã.
6. **Tương tác:** bình luận ba lớp, báo cáo, thích, lượt đọc.
7. **Admin:** báo cáo, xuất Excel, hình minh họa, cài đặt.
8. **Trước ra mắt:** thử tải, thử khôi phục sao lưu, rà soát bảo mật, khai báo tên miền với người giữ mã giả lập.

---

## 15. Việc còn chờ

**Chờ An Yênnn**
- Điền thông tin liên hệ và ngày hiệu lực cho `docs/dieu-khoan-dang-ky-v1.md`.

**Chờ IT**
- Năm thông tin ở mục 12.4.

**Sau khi các câu trên được trả lời**
- Cập nhật các quyết định vào `docs/de-xuat-tong-quan.html` (mục 1, 13, 14) và `docs/intent.md`, rồi đăng lại artifact.
