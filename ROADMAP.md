# BITEXEDU JOURNAL – Bảng việc (Roadmap)

Cập nhật lần cuối: **29/12/2026** · Theo `docs/Plan.md` **phiên bản 2** (28/12/2026, chờ An Yênnn duyệt: ra mắt cuối tháng 5/2027, 11 phân hệ, 97 task). Phiên bản 1 (88 task) An Yênnn duyệt 23/12/2026

| Ô | Trạng thái | Nghĩa |
|---|---|---|
| ⬜ | Chưa làm | Chưa bắt đầu |
| 🟨 | Đang làm | Đang có người hoặc Claude làm |
| 🟩 | Xong | Đã đạt tiêu chí hoàn thành trong kế hoạch |
| 🟪 | Thiếu | Cần ai đó bổ sung thông tin hoặc quyết định thì mới xong được |
| 🟥 | Kẹt | Cảnh báo: có vướng mắc thật, không tự giải quyết được, đe dọa mốc ra mắt |

---

## 1. Đang diễn ra

| | |
|---|---|
| 🟨 **Claude đang làm** | T1.01: phần còn lại của bộ biến màu |
| ⏭️ **Claude làm tiếp được ngay** | T1.09 mô-đun `casio-bridge` và trang thử nghiệm · chuẩn bị lô "tài khoản" cho T0.02 |
| 🙋 **Đang chờ An Yênnn** | Duyệt kế hoạch phiên bản 2 (`docs/Plan.md` mục 11) · T1.14 duyệt mockup Lịch và Diễn đàn · T0.01, T0.02, T0.04, T0.06, T0.07 |
| 🏁 **Mốc gần nhất** | 08/01/2027: kết thúc G0 (cần T0.01, T0.03, T0.04 và lô "tài khoản" của T0.02) |

### Tiến độ

| Giai đoạn | Thời gian | ⬜ | 🟨 | 🟩 | 🟪 | 🟥 | Xong / Tổng |
|---|---|---|---|---|---|---|---|
| [G0. Chốt điều kiện](#g0) | 23/12/2026 – 08/01/2027 | 1 | 0 | 1 | 6 | 0 | 1 / 8 |
| [G1. Mockup, bộ bổ sung giả lập, thử phần rủi ro](#g1) | 28/12/2026 – 22/01/2027 | 5 | 1 | 8 | 0 | 0 | 8 / 14 |
| [G2. Nền tảng và tài khoản](#g2) | 04/01 – 29/01/2027 | 13 | 0 | 0 | 0 | 0 | 0 / 13 |
| [G3. Studio và khối CASIO](#g3) | 25/01 – 19/03/2027 | 13 | 0 | 0 | 0 | 0 | 0 / 13 |
| [G4. Duyệt bài và Cổng đọc](#g4) | 01/03 – 09/04/2027 | 13 | 0 | 0 | 0 | 0 | 0 / 13 |
| [G5. Tương tác, thông báo, Admin, Lịch, Diễn đàn](#g5) | 15/03 – 29/04/2027 | 20 | 0 | 0 | 0 | 0 | 0 / 20 |
| [G6. Nghiệm thu và thí điểm](#g6) | 04/05 – 21/05/2027 | 11 | 0 | 0 | 0 | 0 | 0 / 11 |
| [G7. Ra mắt và theo dõi](#g7) | 25/05 – 31/12/2027 | 5 | 0 | 0 | 0 | 0 | 0 / 5 |
| **Cộng** | | **81** | **1** | **9** | **6** | **0** | **9 / 97** |

---

## 2. Kẹt và thiếu

| Ô | Mã | Vướng gì | Ai gỡ | Hạn | Đang cản |
|---|---|---|---|---|---|
| 🟪 | T0.01 | Ai làm giao diện, máy chủ, nội dung, kiểm thử | An Yênnn | 08/01/2027 | T2.01, cả G2 |
| 🟪 | T0.03 | Cấu hình máy, chỗ sao lưu, đường quản trị, hạn mức gửi email, giấy phép AGPLv3 | IT | 08/01/2027 | T2.02, T2.13, T6.04 |
| 🟪 | T0.04 | Đăng ký tên miền `bitexedujournal.com` | An Yênnn | 08/01/2027 | T2.02, T2.13, T6.05 |
| 🟪 | T0.07 | Ai vẽ bổ sung hình minh họa | An Yênnn | 29/01/2027 | T3.13 |
| 🟪 | T0.06 | Thông tin liên hệ, ngày hiệu lực của điều khoản; pháp chế đọc, hoặc An Yênnn ghi rõ là không cần | An Yênnn | 31/03/2027 | T6.09 |
| 🟪 | T0.08 | Số liệu của IT để tính lại RAM và dung lượng | Claude, sau T0.03 | 1 tuần sau khi IT trả lời | Không cản task nào |

---

## 3. Danh sách việc

Cột **Ai** ghi "–" khi chưa phân công (chờ T0.01). Cột **Sau** là các task phải xong trước. Tiêu chí hoàn thành từng task ở `docs/Plan.md` mục 4.

<a id="g0"></a>

### G0. Chốt điều kiện

**23/12/2026 – 08/01/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| 🟪 Thiếu | T0.01 | Chốt nhân sự: ai làm giao diện, máy chủ, nội dung, kiểm thử | An Yênnn | – | Đã biết có 4–5 người (thêm 2 người từ 04/01/2027, chốt 28/12/2026). Thiếu tên người giữ từng module và luồng E |
| ⬜ Chưa làm | T0.02 | Duyệt các điểm [Đề xuất] trong đặc tả | An Yênnn | – | Khoảng 140 điểm, duyệt theo lô; lô tài khoản trước |
| 🟪 Thiếu | T0.03 | Hỏi IT về máy chủ, sao lưu, email, giấy phép | IT | – | Thiếu trả lời của IT (M6, M7) |
| 🟪 Thiếu | T0.04 | Đăng ký tên miền `bitexedujournal.com`; chọn tên miền máy thử | An Yênnn | – | Tên đã chốt. Thiếu việc đăng ký và tên miền máy thử (M1) |
| 🟩 Xong | T0.05 | Nhận danh sách 34 tỉnh thành | An Yênnn | – | Xong 22/12/2026 |
| 🟪 Thiếu | T0.06 | Hoàn tất điều khoản phiên bản 1 | An Yênnn | – | Đã có bản nháp. Thiếu thông tin liên hệ, ngày hiệu lực, ý kiến pháp chế (M5) |
| 🟪 Thiếu | T0.07 | Quyết định ai vẽ bổ sung hình minh họa | An Yênnn | – | Thiếu quyết định ai vẽ (M2) |
| 🟪 Thiếu | T0.08 | Cập nhật tài liệu theo trả lời của IT | Claude | T0.03 | Đã sửa mục 6 bản backend. Thiếu số liệu IT cho mục 3.4e, 12.2; còn sửa ô cấp học ở TK-02, TK-03 |

<a id="g1"></a>

### G1. Mockup, bộ bổ sung giả lập, thử phần rủi ro

**28/12/2026 – 22/01/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| 🟨 Đang làm | T1.01 | Biến màu (kể cả bộ tối), 3 font tự lưu, nút, ô nhập, thẻ bài, bảng | Claude | – | Bắt đầu 24/12/2026. Màu, màu môn, font chốt 27/12/2026. Còn: bộ màu tối, đưa nốt các mã màu viết thẳng trong mockup thành biến |
| 🟩 Xong | T1.02 | Mockup tương tác trang chủ và trang bài | Claude | T1.01 | Xong 27/12/2026, [PR 18](https://github.com/anyeennnn-code/BITEX-Journal/pull/18) |
| 🟩 Xong | T1.03 | Mockup Studio có khối CASIO | Claude | T1.01 | Xong 27/12/2026, [PR 18](https://github.com/anyeennnn-code/BITEX-Journal/pull/18) |
| 🟩 Xong | T1.04 | Mockup hàng chờ duyệt và Dashboard | Claude | T1.01 | Xong 27/12/2026, [PR 18](https://github.com/anyeennnn-code/BITEX-Journal/pull/18) |
| 🟩 Xong | T1.05 | An Yênnn duyệt mockup | An Yênnn | T1.02, T1.03, T1.04 | 27/12/2026: chốt giao diện bản Titan đồng; 29/12/2026 đổi bộ màu sang Xanh navy (đặc tả 10.8) |
| 🟩 Xong | T1.06 | Đặc tả thay đổi, ghi ngay trong hai kho giả lập | Claude | – | 28/12/2026. [580vnx](https://github.com/anyeennnn-code/580vnx/tree/main), [880btgplus](https://github.com/anyeennnn-code/880btgplus/tree/main) |
| 🟩 Xong | T1.07 | Viết lệnh `keylog`, sự kiện `keylog-changed` cho cả hai máy | Claude | T1.06 | 28/12/2026. [580vnx](https://github.com/anyeennnn-code/580vnx/tree/main), [880btgplus](https://github.com/anyeennnn-code/880btgplus/tree/main) |
| 🟩 Xong | T1.08 | Viết lệnh `screenshot` cho cả hai máy | Claude | T1.06 | 28/12/2026. Đối chiếu trên Chromium; chưa thử Safari, Firefox, điện thoại thật |
| ⬜ Chưa làm | T1.09 | Mô-đun `casio-bridge` và trang thử nghiệm | – | T1.07, T1.08 |  |
| ⬜ Chưa làm | T1.10 | An Yênnn gộp hai kho giả lập, chốt địa chỉ đặt hai máy và quyền dùng mã nền (M27) | An Yênnn | T1.09 | Đã gộp cả hai kho vào `main` 28/12/2026. Còn địa chỉ và quyền dùng mã nền |
| ⬜ Chưa làm | T1.11 | Thử nghiệm trình soạn thảo: mã khối và góp ý theo khối | – | – |  |
| ⬜ Chưa làm | T1.12 | Thử nghiệm in: công thức trong hình minh họa, chuỗi phím | – | – |  |
| 🟩 Xong | T1.13 | Mockup Lịch và Diễn đàn, theo bản Titan đồng | Claude | T1.05 | Xong 28/12/2026, [PR 18](https://github.com/anyeennnn-code/bitex-journal/pull/18). Có thêm quản lý Lịch, chuyên mục Diễn đàn, thông báo |
| ⬜ Chưa làm | T1.14 | An Yênnn duyệt mockup Lịch và Diễn đàn | An Yênnn | T1.13 | Mockup đã sẵn sàng để xem từ 28/12/2026 |

<a id="g2"></a>

### G2. Nền tảng và tài khoản

**04/01 – 29/01/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| ⬜ Chưa làm | T2.01 | Khung mã nguồn: Go + Gin, Next.js, React, gói dùng chung, Docker Compose, kiểm tra tự động khi đẩy mã | – | T0.01 |  |
| ⬜ Chưa làm | T2.02 | Máy thử: Nginx, Cloudflare, HTTPS | – | T0.03, T0.04, T2.01 |  |
| ⬜ Chưa làm | T2.03 | Cơ sở dữ liệu và migration: tài khoản, danh mục, cài đặt, nhật ký, hộp thư đi (outbox) | – | T2.01 |  |
| ⬜ Chưa làm | T2.04 | Thư viện quy tắc chung: NFC, đếm ký tự, số điện thoại, giờ Việt Nam, ngày làm việc, năm học | – | T2.01 |  |
| ⬜ Chưa làm | T2.05 | Đăng ký nhận tin, đăng ký tác giả, đăng nhập, đăng xuất | – | T2.03, T2.04, T2.10 | 29/12/2026: thêm cấp ID tài khoản |
| ⬜ Chưa làm | T2.06 | Phân quyền theo vai trò và theo đối tượng; nhật ký | – | T2.05 |  |
| ⬜ Chưa làm | T2.07 | Hồ sơ, nâng lên tác giả, gửi duyệt lại, đổi môn và lớp quan tâm | – | T2.06, T2.11 |  |
| ⬜ Chưa làm | T2.08 | Việc nền: outbox, Asynq, Valkey, gửi email qua SMTP | – | T2.03 |  |
| ⬜ Chưa làm | T2.09 | Quên mật khẩu, đổi mật khẩu | – | T2.05, T2.08 |  |
| ⬜ Chưa làm | T2.10 | Nạp cây chuyên đề và tỉnh thành | – | T2.03, T0.05 |  |
| ⬜ Chưa làm | T2.11 | Bộ chọn cây dùng chung | – | T2.10, T1.05 |  |
| ⬜ Chưa làm | T2.12 | Hàng chờ tài khoản, người dùng, vai trò | – | T2.07, T2.08 |  |
| ⬜ Chưa làm | T2.13 | Xác thực tên miền gửi thư (SPF, DKIM, DMARC) và thử vào hộp thư đến | – | T0.03, T0.04, T2.08 |  |

<a id="g3"></a>

### G3. Studio và khối CASIO

**25/01 – 19/03/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| ⬜ Chưa làm | T3.01 | Lược đồ khối nội dung dùng chung (JSON Schema) | – | T1.11, T2.01 |  |
| ⬜ Chưa làm | T3.02 | Bài, phiên bản bài và lưu nháp tự động | – | T2.06, T3.01 |  |
| ⬜ Chưa làm | T3.03 | Tải ảnh và video, nén ảnh, lưu SeaweedFS | – | T2.06, T2.08, T3.02 |  |
| ⬜ Chưa làm | T3.04 | Trình soạn thảo: đoạn, tiêu đề, bảng, hộp ghi nhớ, ảnh, video, YouTube; mẫu bài | – | T1.05, T3.02, T3.03 |  |
| ⬜ Chưa làm | T3.05 | Công thức: MathLive để soạn, KaTeX để hiển thị | – | T3.04 |  |
| ⬜ Chưa làm | T3.06 | Gói hiển thị khối dùng chung cho Studio, hàng chờ, Cổng đọc | – | T3.01, T1.01 |  |
| ⬜ Chưa làm | T3.07 | Chép bộ hình phím về máy chủ theo phiên bản; vẽ chuỗi phím | – | T3.06 |  |
| ⬜ Chưa làm | T3.08 | Mở giả lập, chèn và sửa khối trong Studio | – | T1.09, T3.04, T3.07 |  |
| ⬜ Chưa làm | T3.09 | Thư viện hình minh họa và lớp chú thích; đề xuất hình tự vẽ | – | T1.12, T3.04, T3.06 |  |
| ⬜ Chưa làm | T3.10 | Kho ảnh bìa, chọn và cắt ảnh bìa | – | T2.11, T3.03 |  |
| ⬜ Chưa làm | T3.11 | Bảng thông tin bài, thể loại, thẻ, ràng buộc phân loại ở máy chủ | – | T2.11, T3.02 |  |
| ⬜ Chưa làm | T3.12 | Bài của tôi, xem trước, xoá nháp | – | T3.04, T3.06 |  |
| ⬜ Chưa làm | T3.13 | Chuẩn bị ảnh bìa và hình minh họa ban đầu | – | T3.09, T3.10, T0.07 |  |

<a id="g4"></a>

### G4. Duyệt bài và Cổng đọc

**01/03 – 09/04/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| ⬜ Chưa làm | T4.01 | Kiểm tra và gửi duyệt, rút bài, sửa bài đã xuất bản, chép bài bị từ chối | – | T3.10, T3.11, T3.12 |  |
| ⬜ Chưa làm | T4.02 | Hàng chờ, mở xem, dấu "đang được xem" | – | T4.01, T2.08 |  |
| ⬜ Chưa làm | T4.03 | Quyết định, tự duyệt, gỡ và khôi phục | – | T4.02 |  |
| ⬜ Chưa làm | T4.04 | Góp ý theo khối; tác giả đọc góp ý | – | T4.02 |  |
| ⬜ Chưa làm | T4.05 | So sánh bản sửa, lịch sử phiên bản | – | T4.03 |  |
| ⬜ Chưa làm | T4.06 | API đọc công khai và kiểu "tác giả công khai" | – | T4.03 |  |
| ⬜ Chưa làm | T4.07 | Trang bài, thẻ chia sẻ | – | T4.06, T3.06, T1.05 |  |
| ⬜ Chưa làm | T4.08 | Trang chủ, môn, lớp, chuyên đề, lưu trữ theo tháng; ghim bài | – | T4.07 |  |
| ⬜ Chưa làm | T4.09 | Trang tác giả, Cộng đồng tác giả | – | T4.06 |  |
| ⬜ Chưa làm | T4.10 | Tìm kiếm có dấu và không dấu | – | T4.06 |  |
| ⬜ Chưa làm | T4.11 | Thông báo trong web; email kết quả duyệt, gỡ, khôi phục | – | T4.03, T2.08 |  |
| ⬜ Chưa làm | T4.12 | Phát lại chuỗi phím, bấm thử | – | T3.08, T4.07 |  |
| ⬜ Chưa làm | T4.13 | In/PDF | – | T4.07, T3.07, T3.09 |  |

<a id="g5"></a>

### G5. Tương tác, thông báo, Admin, Lịch, Diễn đàn

**15/03 – 29/04/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| ⬜ Chưa làm | T5.01 | Thích, lưu bài, gộp bài đã lưu, chia sẻ | – | T4.07 |  |
| ⬜ Chưa làm | T5.02 | Cài đặt tham số, ngày nghỉ lễ, từ cấm | – | T2.06, T4.02 |  |
| ⬜ Chưa làm | T5.03 | Bình luận, trả lời một tầng, lọc tự động | – | T4.07, T4.11, T5.02 |  |
| ⬜ Chưa làm | T5.04 | Báo cáo, tác giả ẩn tạm, kiểm duyệt, chặn | – | T5.03 |  |
| ⬜ Chưa làm | T5.05 | Email tóm tắt buổi sáng | – | T5.02, T5.04 |  |
| ⬜ Chưa làm | T5.06 | Email tóm tắt bài mới hằng tuần | – | T2.07, T2.13, T4.03, T5.02 |  |
| ⬜ Chưa làm | T5.07 | Lượt đọc, thời gian đọc, lượt bấm thử | – | T4.07, T4.12 | 29/12/2026: thêm đếm người truy cập từ đường dẫn có ID |
| ⬜ Chưa làm | T5.08 | Xoá tài khoản | – | T2.12, T4.09, T5.16 | 28/12/2026: thêm phần bài Diễn đàn |
| ⬜ Chưa làm | T5.09 | Quản lý danh mục | – | T2.11, T3.11 |  |
| ⬜ Chưa làm | T5.10 | Phiên bản điều khoản | – | T2.05, T4.11 |  |
| ⬜ Chưa làm | T5.11 | Trang tổng quan, báo cáo, xuất Excel | – | T4.09, T5.02, T5.04, T5.07 |  |
| ⬜ Chưa làm | T5.12 | Nhật ký hoạt động | – | T2.06, T4.03 |  |
| ⬜ Chưa làm | T5.13 | Ứng dụng web cài được (PWA) | – | T4.08, T4.10, T5.01, T4.04 |  |
| ⬜ Chưa làm | T5.14 | Lịch: tạo, sửa, huỷ, xoá sự kiện; trang Lịch công khai; nút "Đăng ký nhận tin" | – | T2.06, T4.06, T1.14 | Thêm 28/12/2026 |
| ⬜ Chưa làm | T5.15 | Thông báo sự kiện mới, đổi thời gian, huỷ, chỉ trong tài khoản | – | T5.14, T4.11 | Thêm 28/12/2026 |
| ⬜ Chưa làm | T5.16 | Diễn đàn: chuyên mục; đăng, sửa, xoá bài; danh sách và trang bài | – | T2.06, T3.03, T3.05, T3.06, T1.14 | Thêm 28/12/2026 |
| ⬜ Chưa làm | T5.17 | Hàng chờ và duyệt bài Diễn đàn, hạn 1 ngày làm việc | – | T5.16, T5.02 | Thêm 28/12/2026 |
| ⬜ Chưa làm | T5.18 | Bình luận Diễn đàn, người đăng ẩn tạm, số bình luận | – | T5.04, T5.16 | Thêm 28/12/2026 |
| ⬜ Chưa làm | T5.19 | Thông báo Diễn đàn trong tài khoản | – | T5.17, T5.18, T4.11 | Thêm 28/12/2026. Bài Diễn đàn chờ duyệt có trong email buổi sáng (M30 chốt 28/12/2026) |
| ⬜ Chưa làm | T5.20 | Chuyên mục Diễn đàn, hàng chờ Diễn đàn trên trang tổng quan, báo cáo Lịch và Diễn đàn | – | T5.11, T5.14, T5.17 | Thêm 28/12/2026; 29/12/2026 thêm trang Hoạt động tài khoản và Đại sứ Lan tỏa |

<a id="g6"></a>

### G6. Nghiệm thu và thí điểm

**04/05 – 21/05/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| ⬜ Chưa làm | T6.01 | Chạy lại đủ 54 kiểm thử chấp nhận | – | T2.09, T3.05, T5.05, T5.06, T5.08, T5.09, T5.10, T5.11, T5.12, T5.13, T5.15, T5.19, T5.20, T4.05, T4.13 |  |
| ⬜ Chưa làm | T6.02 | Rà soát bảo mật | – | T6.01 |  |
| ⬜ Chưa làm | T6.03 | Thử tải với 15.000 tài khoản, một đợt email tuần và một đợt thông báo sự kiện | – | T6.01 |  |
| ⬜ Chưa làm | T6.04 | Máy thật, sao lưu, giám sát | – | T0.03, T2.02 |  |
| ⬜ Chưa làm | T6.05 | Đóng gói hai máy với tên miền tạp chí và đặt lên địa chỉ đã chốt | – | T0.04, T1.10, T6.04 |  |
| ⬜ Chưa làm | T6.06 | Thử trên thiết bị thật | – | T6.01 |  |
| ⬜ Chưa làm | T6.07 | Tài liệu hướng dẫn cho giáo viên, BTV, Admin, IT, gồm cả Lịch và Diễn đàn | – | T5.13, T5.11, T5.20 |  |
| ⬜ Chưa làm | T6.08 | Tập huấn 3–5 BTV và Admin | – | T6.07 |  |
| ⬜ Chưa làm | T6.09 | Thí điểm với nhóm nhỏ tác giả | – | T0.06, T3.13, T6.02, T6.04, T6.05, T6.06, T6.08 |  |
| ⬜ Chưa làm | T6.10 | Sửa lỗi từ thí điểm, chuẩn bị bài mở đầu | – | T6.03, T6.09 |  |
| ⬜ Chưa làm | T6.11 | An Yênnn quyết định ra mắt | An Yênnn | T6.10 |  |

<a id="g7"></a>

### G7. Ra mắt và theo dõi

**25/05 – 31/12/2027**

| Trạng thái | Mã | Việc | Ai | Sau | Ghi chú |
|---|---|---|---|---|---|
| ⬜ Chưa làm | T7.01 | Ra mắt chính thức | – | T6.11 |  |
| ⬜ Chưa làm | T7.02 | Theo dõi sát 2 tuần đầu | – | T7.01 |  |
| ⬜ Chưa làm | T7.03 | Báo cáo tháng theo 5 chỉ số | – | T7.01 |  |
| ⬜ Chưa làm | T7.04 | Xem lại email tuần (cuối tháng 7) và mức mục tiêu (đầu tháng 10/2027) | An Yênnn | T7.03 |  |
| ⬜ Chưa làm | T7.05 | Tổng kết đến 31/12/2027 | – | T7.04 |  |

---

## 4. Bốn mốc kiểm tra

| Trạng thái | Ngày | Phải đạt | Nếu không đạt |
|---|---|---|---|
| ⬜ Chưa tới | 29/01/2027 | Kết thúc G2; đã chốt địa chỉ đặt hai máy giả lập; hai người mới đã tự làm xong ít nhất một task | Hoãn các điểm ở kế hoạch mục 7, hoặc chuyển người từ luồng E sang luồng A, B |
| ⬜ Chưa tới | 19/03/2027 | Kết thúc G3 | Ra mắt hai đợt, hoặc lùi ngày |
| ⬜ Chưa tới | 09/04/2027 | Kết thúc G4; hai máy giả lập chạy ở địa chỉ thật (hạn 31/03/2027) | Chọn lại ngày ra mắt |
| ⬜ Chưa tới | 29/04/2027 | Kết thúc G5, gồm Lịch và Diễn đàn | Ra mắt Lịch, Diễn đàn đợt sau, hoặc lùi ngày (An Yênnn quyết định) |

---

## 5. Cách cập nhật bảng

1. **Bắt đầu task:** đổi sang 🟨, ghi tên người làm và ngày bắt đầu, sửa dòng "Claude đang làm" ở mục 1. Đẩy lên GitHub ngay, trước khi làm.
2. **Xong task:** chỉ đổi sang 🟩 khi đạt đủ tiêu chí trong `docs/Plan.md`. Ghi ngày và đường dẫn PR ở cột Ghi chú.
3. **Thiếu hoặc kẹt:** đổi sang 🟪 hoặc 🟥 và thêm một dòng ở mục 2: vướng gì, ai gỡ, hạn nào. Gỡ xong thì bỏ dòng đó.
4. **Mỗi lần sửa:** cập nhật bảng Tiến độ và ngày ở đầu tệp.
5. **Thêm, bỏ task hoặc đổi mốc ngày:** An Yênnn duyệt, sửa `docs/Plan.md` trước rồi mới sửa tệp này.

Trong lúc Claude làm, trạng thái mới nhất nằm ở nhánh của PR đang mở. Nhánh `main` chỉ đổi sau khi gộp PR.
