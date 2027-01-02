# BITEXEDU JOURNAL – Kế hoạch thực hiện (Plan)

Ngày 22/12/2026 · Cập nhật 28/12/2026 · **Phiên bản 2** · Người nhận: An Yênnn

- Phiên bản 1 được An Yênnn duyệt 23/12/2026. Phần giả lập sửa ngày 28/12/2026 theo quyết định dùng hai kho giả lập riêng của An Yênnn (`580vnx`, `880btgplus`).
- **Phiên bản 2 (28/12/2026), chờ An Yênnn duyệt.** Tính lại theo ba quyết định cùng ngày: thêm Lịch và Diễn đàn (11 phân hệ), thêm 2 người lập trình từ 04/01/2027, lùi ra mắt sang cuối tháng 5/2027. Những gì đổi so với phiên bản 1 ghi ở mục 11.

Tài liệu này chia việc xây dựng BITEXEDU JOURNAL thành giai đoạn, module và task, kèm thứ tự thực hiện và tiêu chí hoàn thành.

**Căn cứ**
- `docs/de-xuat-tong-quan.html`: nguồn sự thật. Nếu kế hoạch khác tài liệu này thì theo tài liệu đề xuất.
- `docs/dac-ta-he-thong.md` (gọi tắt "đặc tả"): các mã chức năng CD, TK, ST, CA, PL, DB, TT, AD, TB, LC (Lịch), DD (Diễn đàn); câu hỏi mở M1–M8, M27; M30 đã chốt 28/12/2026; 54 kiểm thử chấp nhận ở mục 13.
- `docs/phan-tich-backend.md` mục 3 và 14, `docs/phan-tich-frontend.md`, `docs/dieu-khoan-dang-ky-v1.md`.
- Mã và phản hồi máy chủ của hai máy giả lập, kiểm tra ngày 22/12/2026 (mục 2).

**Cái gì đã chốt, cái gì là đề xuất**
- Đã chốt: ra mắt **cuối tháng 5/2027** đủ **11 phân hệ**; đội lập trình **4–5 người** (thêm 2 người từ 04/01/2027) (cả ba chốt 28/12/2026); các câu trả lời K1–K9 (mục 9); nội dung các chức năng được dẫn mã (trừ chỗ đặc tả ghi [Đề xuất]).
- **Đã duyệt 23/12/2026** (phiên bản 1): cách chia giai đoạn, danh sách 88 task, thứ tự, tiêu chí hoàn thành.
- **Chờ An Yênnn duyệt** (phiên bản 2): mốc ngày mới, 9 task mới (T1.13, T1.14, T5.14–T5.20), luồng E, mốc kiểm tra thứ tư và các tiêu chí sửa ở mục 11.
- Duyệt kế hoạch **không** bao gồm duyệt các điểm [Đề xuất] trong đặc tả (vẫn theo từng lô, T0.02) và các điểm ghi [Đề xuất] trong tệp này.
- **Mốc ngày tính lùi từ cuối tháng 5/2027, không tính từ năng suất đội.** Mức khả thi ở mục 1.1.

**Cách đọc mã:** `T3.08` là task 08 của giai đoạn G3. Cột "Sau" ghi các task phải xong trước. "Giai đoạn đầu" trong đặc tả (tháng 7–12/2027) là giai đoạn đo chỉ số, không phải G0–G7.

---

## 1. Tóm tắt

| Giai đoạn | Nội dung | Khoảng thời gian | Kết quả nhìn thấy được |
|---|---|---|---|
| **G0** | Chốt điều kiện | 23/12/2026 – 08/01/2027 | Đủ thông tin để lập trình không phải đoán |
| **G1** | Mockup, bộ bổ sung giả lập, thử phần rủi ro | 28/12/2026 – 22/01/2027 | Mockup được duyệt, kể cả Lịch và Diễn đàn; hai máy giả lập có đủ lệnh và trang thử nghiệm |
| **G2** | Nền tảng và tài khoản | 04/01 – 29/01/2027 | Đăng ký, đăng nhập, duyệt tác giả chạy trên máy thử |
| **G3** | Studio và khối CASIO | 25/01 – 19/03/2027 | Soạn được một bài hoàn chỉnh có khối CASIO |
| **G4** | Duyệt bài và Cổng đọc | 01/03 – 09/04/2027 | Bài đi hết đường: soạn → duyệt → người đọc xem |
| **G5** | Tương tác, thông báo, Admin, Lịch, Diễn đàn | 15/03 – 29/04/2027 | Đủ 11 phân hệ |
| **G6** | Nghiệm thu và thí điểm | 04/05 – 21/05/2027 | Đạt 54 kiểm thử, giáo viên thật dùng thử |
| **G7** | Ra mắt và theo dõi | 25/05 – 31/12/2027 | Ra mắt 25–28/5; đo mức mục tiêu tháng 7–12 |

- Ra mắt từ thứ Ba 25/5 đến thứ Sáu 28/5, để còn vài ngày làm việc trước hết tháng 5 nếu phải lùi.
- G3 có kỳ nghỉ Tết Đinh Mùi (mùng 1 là 06/02/2027). G5 có Giỗ Tổ Hùng Vương (16/04/2027) và ngày 30/4.
- 1/5/2027 là thứ Bảy nên theo quy định được nghỉ bù thứ Hai 03/5; vì vậy G6 bắt đầu thứ Ba 04/5.

### 1.1 Mức khả thi

**Phiên bản 2 bớt gấp hơn phiên bản 1, nhưng vẫn không dư nhiều.** Phép tính:
- G2–G5 nay có **59 task**: 52 task cũ và 7 task mới của Lịch, Diễn đàn (T5.14–T5.20).
- Từ 04/01 đến 29/04/2027 có **78 ngày làm việc**, sau khi trừ một tuần Tết, Giỗ Tổ và ngày 30/4.
- Với 4–5 người là 312–390 ngày công. Trừ khoảng 10 ngày công cho 2 người mới làm quen dự án trong hai tuần đầu (giả định của Claude), còn khoảng **300–380 ngày công**.
- Như vậy mỗi task có trung bình **khoảng 5–6,5 ngày công**, gồm cả kiểm thử và sửa lỗi. Phiên bản 1 chỉ có khoảng 2,5–4 ngày công.

Phép tính lấy mọi người toàn thời gian, 5 ngày mỗi tuần. Đây là trung bình, chưa phải ước lượng từng task. Ba điều làm con số thực tế thấp hơn:
1. **Thêm người không rút ngắn được chuỗi phụ thuộc dài nhất** (mục 5.2): các task trong chuỗi vẫn phải làm nối nhau. Thêm người chỉ giúp các việc chạy song song. Phần lợi chính của phiên bản 2 là thêm 4 tuần lịch.
2. Có 4–5 người cùng sửa một mã nguồn thì cần thêm thời gian xem lại mã và thống nhất cách làm.
3. Diễn đàn dùng lại phần bình luận, ảnh và công thức đã làm cho bài tạp chí. Nếu các phần đó chậm thì Diễn đàn chậm theo.

Vì vậy kế hoạch đặt bốn mốc kiểm tra. Mốc nào không đạt thì An Yênnn quyết định ngay, không đợi tới tháng 5:

| Mốc | Phải đạt | Nếu không đạt |
|---|---|---|
| **29/01/2027** | Điều kiện kết thúc G2; đã chốt địa chỉ đặt hai máy giả lập; hai người mới đã tự làm xong ít nhất một task | Hoãn các điểm ở mục 7, hoặc chuyển người từ luồng E sang luồng A, B |
| **19/03/2027** | Điều kiện kết thúc G3 | Chọn: ra mắt hai đợt (phần cốt lõi trước), hoặc lùi ngày |
| **09/04/2027** | G4 đã kết thúc; hai máy giả lập đã chạy ở địa chỉ thật (hạn 31/03/2027) | Chọn lại ngày ra mắt |
| **29/04/2027** | Điều kiện kết thúc G5, gồm cả Lịch và Diễn đàn | Chọn: ra mắt Lịch, Diễn đàn đợt sau, hoặc lùi ngày. Lịch và Diễn đàn đã chốt có khi ra mắt, nên hoãn phải có An Yênnn đồng ý |

Khi chậm, **không rút ngắn G6**: đây là lúc duy nhất kiểm tra bảo mật, sao lưu và cho giáo viên thật dùng trước khi mở công khai.

**Bốn việc cần làm ngay, vì phải chờ người ngoài đội:**
1. Chốt **địa chỉ đặt hai máy giả lập** (trước 31/03/2027) và xác nhận với BITEX quyền dùng mã nền thuộc `bitexedu` (M27). Lệnh mới, 8 phím và phần cho phép nhúng đã có trong hai kho giả lập riêng của An Yênnn từ 28/12/2026.
2. **Đăng ký tên miền `bitexedujournal.com`** (T0.04). Tên miền chặn HTTPS, xác thực email và khai báo với giả lập.
3. Gửi IT bộ câu hỏi về máy chủ và email (T0.03).
4. Phân công 4–5 người (2 người mới từ 04/01/2027) vào 5 luồng việc ở mục 5 (T0.01).

---

## 2. Phát hiện mới ảnh hưởng tới kế hoạch

Bốn điểm đầu có được khi đọc mã và tải thử hai máy giả lập ngày 22/12/2026. Đã đưa vào tài liệu đề xuất và đặc tả cùng ngày.

| # | Phát hiện | Căn cứ | Xử lý trong kế hoạch |
|---|---|---|---|
| **P1** | Máy **880BTG PLUS cấm mọi trang nhúng khung**. Khai báo tên miền trong `bitex-export-origins` thôi là chưa đủ | Máy chủ trả `X-Frame-Options: DENY` và `frame-ancestors 'none'`. Thử nhúng cả hai máy bằng Chromium: máy 580 hiện đủ bàn phím, máy 880 bị trình duyệt chặn | **Đã xử lý 28/12/2026** ở kho `880btgplus`: đóng gói với tên miền được phép thì hai header tự đổi (T6.05 dùng) |
| **P2** | Keylog của hai máy **khác định dạng**, nên máy 880 không thể "chỉ nối hàm sẵn có" như tài liệu đề xuất mục 6 ghi | Máy 580 xuất `calculator`, `mode`, `modifier` và tên phím 580. Máy 880 xuất `model`, `shift`, `app` và tên phím 880 (ví dụ `exe`, `home`) | **Đã xử lý 28/12/2026:** hai máy trả cùng định dạng CA-07 (T1.07) |
| **P3** | Máy 880 có 48 phím, **8 phím không có tên trong `KEYMAP`**: `ok`, `back`, `settings`, `variable`, `function`, `catalog`, `page-up`, `page-down`. `KEYMAP` không có tên nào dẫn tới 8 phím này, nên phải đặt tên mới | So danh sách phím trên trang máy 880 với bảng `KEYMAP` | **Đã xử lý 28/12/2026:** thêm 8 tên vào `KEYMAP`, giữ tên máy 880 |
| **P4** | Số `highlight` trả về đếm cả phím SHIFT tự thêm: tên `asin` cho ra 2 phím. So số phím như đã chốt chỉ đúng khi keylog ghi **phím vật lý** (SHIFT là một bước riêng) | Hàm `highlight` trong `bridge.js` của cả hai máy | **Đã xử lý ở máy 28/12/2026:** keylog chỉ dùng tên phím vật lý, có kiểm thử (T1.07). Phía trang: T4.12 |
| **P5** | Bản backend mục 6 ghi Cổng đọc "gọi thẳng hàm của mô-đun, không cần đi qua HTTP". Câu này viết cho phương án cũ; với Next.js và Go thì cần API đọc công khai | Đối chiếu mục 6 với mục 3.4c, 3.5 | Thêm việc làm API công khai (T4.06) |
| **P6** | Email tuần: đặc tả 7.3 ghi thư "chỉ có đường dẫn đổi môn, lớp". Hiểu đúng chữ thì thư **không có đường dẫn tới bài**, trong khi mức lượt đọc 5.000 lại tính cả lượt bấm từ thư | Đặc tả 7.3 và kiểm thử 25, so với `intent.md` mục 4 | Đã chốt: thư có đường dẫn mở từng bài (K5) |
| **P7** | Đã chốt "đo tỉ lệ mở thư trong 3 tháng đầu", nhưng chưa tài liệu nào nói đo bằng cách nào | Đặc tả 7.3 | Đã chốt: đo lượt bấm vào bài (K6) |

---

## 3. Module

| Module | Phạm vi | Giai đoạn chính | Mã đặc tả |
|---|---|---|---|
| Điều kiện | Quyết định, thông tin chờ từ An Yênnn, IT | G0 | M1–M8, M27 |
| Thiết kế | Mockup (kể cả Lịch, Diễn đàn), biến màu, font, thành phần giao diện dùng chung | G1 | Đặc tả 10.6 |
| Giả lập | Lệnh mới trong hai kho giả lập, mô-đun `casio-bridge` | G1, G6 | CA-07 |
| Hạ tầng | Mã nguồn, Docker, máy thử, máy thật, việc nền, sao lưu | G2, G6 | QT-01, đặc tả 10 |
| 1. Cổng đọc | Trang công khai, tìm kiếm, In/PDF, PWA | G4, G5 | CD |
| 2. Tài khoản | Đăng ký, đăng nhập, hồ sơ, xoá tài khoản | G2, G5 | TK |
| 3. Studio | Trình soạn thảo, ảnh, hình minh họa, lưu nháp | G3 | ST |
| 4. Khối CASIO | Chèn, hiển thị, bấm thử | G3, G4 | CA |
| 5. Phân loại | Cây chuyên đề, thể loại, thẻ, tỉnh thành | G2, G3 | PL |
| 6. Duyệt bài | Hàng chờ, góp ý, quyết định, phiên bản | G4 | DB |
| 7. Tương tác | Bình luận, thích, lưu, lượt đọc | G5 | TT |
| 8. Admin | Hàng chờ, danh mục, báo cáo, cài đặt | G2–G5 | AD |
| 9. Thông báo | Trong web, email | G2, G4, G5 | TB |
| 10. Lịch | Sự kiện, trang Lịch, thông báo sự kiện trong tài khoản | G5 | LC |
| 11. Diễn đàn | Chuyên mục, bài hỏi đáp, duyệt bài, bình luận, số bình luận | G5 | DD |
| Nội dung | Ảnh bìa, hình minh họa, bài mở đầu, hướng dẫn, tập huấn | G3, G6 | AD-05, AD-06 |
| Nghiệm thu | Kiểm thử chấp nhận, bảo mật, thử tải, thí điểm | G6 | Đặc tả 13 |

---

## 4. Các giai đoạn và task

### Tiêu chí hoàn thành chung (áp dụng cho mọi task lập trình)

Một task chỉ tính là xong khi đạt **cả** tiêu chí riêng trong bảng và 6 điều sau:
1. Làm đúng mục đặc tả được dẫn. Khác đặc tả thì phải có An Yênnn duyệt và đặc tả đã được sửa.
2. Có kiểm thử tự động cho quy tắc nghiệp vụ; toàn bộ kiểm thử của dự án đều đạt.
3. Quyền được kiểm tra ở máy chủ, có kiểm thử gọi thẳng API không qua giao diện (QT-14).
4. Mã đã được một người khác xem lại, hoặc ghi rõ là chưa có người xem lại.
5. Chạy được trên máy thử, không chỉ trên máy người lập trình (từ khi T2.02 xong).
6. Không để lộ số điện thoại, email ra trang công khai (QT-05).

### G0. Chốt điều kiện

**Mục tiêu:** lấy đủ thông tin để không phải đoán khi lập trình.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T0.01 | Điều kiện | Chốt nhân sự: ai làm giao diện, máy chủ, nội dung, kiểm thử | K1 | – | Mỗi module ở mục 3 có một người chịu trách nhiệm. Biết từng người giữ luồng nào; mức khả thi ở mục 1.1 được tính lại |
| T0.02 | Điều kiện | Duyệt các điểm [Đề xuất] trong đặc tả (khoảng 140 chỗ), chia theo lô: tài khoản, Studio, duyệt bài, Cổng đọc, tương tác, Admin | K7 | – | Mỗi điểm được ghi duyệt, sửa hoặc bỏ trong đặc tả. Mỗi lô xong trước khi giai đoạn dùng lô đó bắt đầu |
| T0.03 | Điều kiện | Gửi IT bộ câu hỏi: hệ điều hành, CPU, RAM, đĩa; chỗ đặt sao lưu; đường quản trị; SMTP và hạn mức gửi; giấy phép AGPLv3 | M6, M7 | – | Có trả lời bằng văn bản cho từng câu. Máy có tối thiểu 4GB RAM. Biết có gửi được khoảng 15.000 thư mỗi tuần hay không |
| T0.04 | Điều kiện | Đăng ký `bitexedujournal.com` (tên đã chốt 22/12/2026, chưa đăng ký); chọn tên miền máy thử | M1 | – | Tên miền đã đăng ký; người phụ trách sửa được bản ghi DNS |
| T0.05 | Điều kiện | Nhận danh sách 34 tỉnh thành. **Xong 22/12/2026** | M4 | – | `References/danh-sach-34-tinh-thanh.md`: đúng 34 dòng, không trùng (đã kiểm tra) |
| T0.06 | Điều kiện | Hoàn tất điều khoản phiên bản 1 | M5 | – | Đã điền thông tin liên hệ, ngày hiệu lực; pháp chế đã đọc, hoặc An Yênnn ghi rõ là không cần |
| T0.07 | Điều kiện | Quyết định ai vẽ bổ sung hình minh họa | M2 | – | Có tên người vẽ, hoặc quyết định ra mắt chỉ dùng hình từ nguồn miễn phí |
| T0.08 | Điều kiện | Cập nhật tài liệu còn lại theo trả lời của IT: bản backend mục 3.4e, 6, 12.2; cách nhập cấp học ở TK-02, TK-03 (nay tự điền từ khối dạy) | M8 | T0.03 | Không còn chỗ mâu thuẫn đã nêu; tài liệu đề xuất đã đăng lại artifact |

**Điều kiện kết thúc G0:** xong T0.01, T0.03, T0.04 và lô "tài khoản" của T0.02. Các việc khác có hạn riêng ở mục 8.

### G1. Mockup, bộ bổ sung giả lập, thử phần rủi ro

**Mục tiêu:** An Yênnn thấy và duyệt giao diện trước khi lập trình; hai máy giả lập có đủ lệnh; biết sớm phần khó có làm được không.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T1.01 | Thiết kế | Biến màu (kể cả bộ tối), 3 font tự lưu, nút, ô nhập, thẻ bài, bảng | 10.6 | – | Dấu tiếng Việt hiển thị đúng ở cả 3 font, ở mọi độ đậm dùng tới. Màu lấy hết từ biến |
| T1.02 | Thiết kế | Mockup tương tác trang chủ và trang bài | CD-01, CD-03 | T1.01 | Xem được ở cỡ điện thoại và máy tính. Đủ các khối nội dung đặc tả liệt kê. Dùng một bài mẫu có công thức và khối CASIO |
| T1.03 | Thiết kế | Mockup Studio có khối CASIO | ST-03, CA-01, CA-02 | T1.01 | Đi hết luồng: chọn thể loại → soạn → bấm phím → chèn khối → kiểm tra trước khi gửi. Dùng được ở cỡ máy tính bảng nằm ngang |
| T1.04 | Thiết kế | Mockup hàng chờ duyệt và Dashboard | DB-01, DB-03, DB-05, AD-01 | T1.01 | Có trạng thái quá hạn, "đang được xem", góp ý cạnh đoạn, số liệu cạnh mức mục tiêu |
| T1.05 | Thiết kế | An Yênnn duyệt mockup | – | T1.02, T1.03, T1.04 | An Yênnn xác nhận bằng văn bản cả 5 màn hình; mọi góp ý đã sửa hoặc ghi lý do không sửa |
| T1.06 | Giả lập | Đặc tả thay đổi, ghi ngay trong hai kho giả lập: lệnh mới, 8 phím thêm vào `KEYMAP` (P3), cách khai báo tên miền và cho phép nhúng (P1) | CA-07 | – | Mỗi thay đổi ghi rõ tệp, cách dùng và cách tự kiểm tra |
| T1.07 | Giả lập | Viết lệnh `keylog`, sự kiện `keylog-changed` cho cả hai máy | CA-07 | T1.06 | Hai máy trả về cùng định dạng theo CA-07, chỉ dùng tên phím vật lý (P2, P4). Gửi lại chuỗi `key` vào `highlight` thì số phím trả về bằng số phím trong keylog |
| T1.08 | Giả lập | Viết lệnh `screenshot` cho cả hai máy | CA-07 | T1.06 | Ảnh PNG khớp màn hình LCD ở ít nhất: phép tính thường, phân số, bảng giá trị, màn hình báo lỗi |
| T1.09 | Giả lập | Mô-đun `casio-bridge` và trang thử nghiệm | CA-07 | T1.07, T1.08 | Trang thử chạy đủ 5 lệnh và sự kiện trên bản sao hai máy. Sai origin bị bỏ qua. Máy không trả lời sau 3 giây thì báo, không treo |
| T1.10 | Giả lập | An Yênnn gộp nhánh vào `main` của hai kho giả lập, chốt địa chỉ đặt hai máy và quyền dùng mã nền | M27 | T1.09 | Hai kho có lệnh mới trên `main`; có địa chỉ cho từng máy; BITEX xác nhận quyền dùng mã nền |
| T1.11 | Studio | Thử nghiệm trình soạn thảo: mã khối và góp ý theo khối | ST-12, DB-03 | – | Tách, gộp, kéo, chép dán, hoàn tác: mã khối không trùng, góp ý vẫn bám đúng khối. Không đạt thì đổi thư viện trước khi vào G3 |
| T1.12 | Cổng đọc | Thử nghiệm in: công thức trong hình minh họa, chuỗi phím | CD-08, ST-07 | – | In ra PDF trên Chrome, Safari, Firefox không mất hoặc lệch công thức. Chỗ không đạt có cách thay thế |
| T1.13 | Thiết kế | Mockup Lịch và Diễn đàn, theo bản Titan đồng | LC-02, DD-01, DD-02, DD-04 | T1.05 | Có trang Lịch (sắp tới, Đã diễn ra, nút "Đăng ký nhận tin"), Diễn đàn (danh sách theo chuyên mục, trang bài có số bình luận, khung đăng bài trên điện thoại) và hàng chờ bài Diễn đàn. Xem được ở cỡ điện thoại và máy tính. Có vị trí Lịch, Diễn đàn trên thanh đầu trang |
| T1.14 | Thiết kế | An Yênnn duyệt mockup Lịch và Diễn đàn | – | T1.13 | An Yênnn xác nhận bằng văn bản; mọi góp ý đã sửa hoặc ghi lý do không sửa |

**Điều kiện kết thúc G1:** mockup đã duyệt (T1.05, T1.14), hai kho giả lập đã gộp và có địa chỉ (T1.10), hai thử nghiệm có kết luận (T1.11, T1.12).

### G2. Nền tảng và tài khoản

**Mục tiêu:** có khung hệ thống chạy trên máy thử và phân hệ Tài khoản dùng được.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T2.01 | Hạ tầng | Khung mã nguồn: Go + Gin, Next.js, React, gói dùng chung, Docker Compose, kiểm tra tự động khi đẩy mã | 10.7 | T0.01 | Một lệnh dựng được toàn bộ trên máy sạch. `/healthz` báo tốt. Giấy phép từng thư viện đã ghi lại (QT-02). `CLAUDE.md` có lệnh build, lint, test |
| T2.02 | Hạ tầng | Máy thử: Nginx, Cloudflare, HTTPS | 10.1 | T0.03, T0.04, T2.01 | Mở được qua tên miền thử bằng HTTPS. Gọi thẳng IP máy chủ bị từ chối. Nhật ký ghi đúng IP người dùng, không phải IP Cloudflare |
| T2.03 | Hạ tầng | Cơ sở dữ liệu và migration: tài khoản, danh mục, cài đặt, nhật ký, hộp thư đi (outbox) | 4.1, 4.2, 4.7 | T2.01 | Migration chạy tới và lùi được trên cơ sở dữ liệu trống |
| T2.04 | Hạ tầng | Thư viện quy tắc chung: NFC, đếm ký tự, số điện thoại, giờ Việt Nam, ngày làm việc, năm học | 3 | T2.01 | Giao diện và máy chủ cho cùng kết quả trên một bộ dữ liệu thử chung, có chữ dán từ Word, 3 cách viết số điện thoại, khoảng nghỉ Tết |
| T2.05 | Tài khoản | Đăng ký nhận tin, đăng ký tác giả, đăng nhập, đăng xuất | TK-01, TK-02, TK-04, TK-05 | T2.03, T2.04, T2.10 | Đạt kiểm thử 1, 2, 3, 48. Mỗi tài khoản giáo viên có một ID riêng, không trùng khi nhiều người đăng ký cùng lúc. Sai mật khẩu 5 lần thì phải chờ. Lưu đúng thời điểm và phiên bản điều khoản |
| T2.06 | Tài khoản | Phân quyền theo vai trò và theo đối tượng; nhật ký | 2.2, 2.3 | T2.05 | Mỗi ô trong ma trận quyền mục 2.2 có một kiểm thử, cả ô được phép và ô bị cấm |
| T2.07 | Tài khoản | Hồ sơ, nâng lên tác giả, gửi duyệt lại, đổi môn và lớp quan tâm | TK-03, TK-08, TK-09 | T2.06, T2.11 | Đổi trạng thái luôn kèm nhật ký trong cùng một giao dịch. Cấp học tự điền từ khối dạy |
| T2.08 | Thông báo | Việc nền: outbox, Asynq, Valkey, gửi email qua SMTP | 4.7 | T2.03 | Tắt Valkey giữa chừng rồi bật lại: không mất thư, không gửi trùng |
| T2.09 | Tài khoản | Quên mật khẩu, đổi mật khẩu | TK-06, TK-07, TB-09 | T2.05, T2.08 | Đạt kiểm thử 8. Đường dẫn dùng lại hoặc quá 30 phút thì không có hiệu lực; mọi phiên cũ bị huỷ |
| T2.10 | Phân loại | Nạp cây chuyên đề và tỉnh thành | PL-01, PL-03 | T2.03, T0.05 | Kịch bản tự đếm và dừng nếu khác 281 mục (245 + 36) hoặc khác 34 tỉnh. Số mục từng môn khớp bảng ở đặc tả 6.5 |
| T2.11 | Phân loại | Bộ chọn cây dùng chung | PL-01 | T2.10, T1.05 | Chỉ hiện nhánh khớp môn, lớp. Gõ không dấu vẫn tìm được. Dùng được bằng bàn phím và trên điện thoại |
| T2.12 | Admin | Hàng chờ tài khoản, người dùng, vai trò | AD-02, AD-03, TB-02, TB-04 | T2.07, T2.08 | Đạt kiểm thử 5, 6. Tạm khóa thì lệnh kế tiếp của người đó bị từ chối. Duyệt hoặc từ chối đều có email |
| T2.13 | Thông báo | Xác thực tên miền gửi thư (SPF, DKIM, DMARC) và thử vào hộp thư đến | M7 | T0.03, T0.04, T2.08 | Thư thử tới Gmail và Outlook vào hộp thư đến, cả ba phép xác thực đều đạt. Có kết luận dùng SMTP của IT hay dịch vụ ngoài |

**Điều kiện kết thúc G2:** trên máy thử, một người đăng ký tác giả, được Admin duyệt và nhận được email.

### G3. Studio và khối CASIO

**Mục tiêu:** soạn được một bài hoàn chỉnh cho cả 4 thể loại.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T3.01 | Studio | Lược đồ khối nội dung dùng chung (JSON Schema) | 4.4 | T1.11, T2.01 | Go và TypeScript cùng chấp nhận, cùng từ chối một bộ bài mẫu. Liên kết `javascript:`, mã khối trùng, phím sai định dạng đều bị từ chối |
| T3.02 | Studio | Bài, phiên bản bài và lưu nháp tự động | ST-04 | T2.06, T3.01 | Mở bài ở hai thẻ: thẻ lưu sau bị báo, không ghi đè. Mất mạng rồi có lại thì không mất chữ |
| T3.03 | Studio | Tải ảnh và video, nén ảnh, lưu SeaweedFS | ST-05 | T2.06, T2.08, T3.02 | Video trên 20MB bị từ chối. Tệp đổi đuôi bị phát hiện. Ảnh của bài này không chèn được vào bài khác (QT-13) |
| T3.04 | Studio | Trình soạn thảo: đoạn, tiêu đề, bảng, hộp ghi nhớ, ảnh, video, YouTube; mẫu bài | ST-02, ST-03 | T1.05, T3.02, T3.03 | Đủ 4 thể loại, 3 bố cục. Đổi thể loại khi đã có nội dung thì hỏi lại, không tự xoá. Dán từ Word không vỡ chữ |
| T3.05 | Studio | Công thức: MathLive để soạn, KaTeX để hiển thị | ST-03 | T3.04 | Bộ công thức mẫu lớp 1–12 soạn được và hiển thị giống nhau ở Studio và bản xem trước |
| T3.06 | Studio | Gói hiển thị khối dùng chung cho Studio, hàng chờ, Cổng đọc | ST-08 | T3.01, T1.01 | Cùng một bài mẫu cho kết quả giống nhau ở cả ba nơi |
| T3.07 | Khối CASIO | Chép bộ hình phím về máy chủ theo phiên bản; vẽ chuỗi phím | CA-04 | T3.06 | Vẽ đủ mọi phím vật lý của hai máy. Chặn mạng tới netlify.app vẫn hiển thị đủ |
| T3.08 | Khối CASIO | Mở giả lập, chèn và sửa khối trong Studio | CA-01, CA-02, CA-03 | T1.09, T3.04, T3.07 | Đạt kiểm thử 22. Chèn được 3 kiểu với cả hai máy (chạy trên bản sao trong lúc chờ phát hành). Ảnh LCD lưu thành tệp, không nằm trong nội dung bài |
| T3.09 | Studio | Thư viện hình minh họa và lớp chú thích; đề xuất hình tự vẽ | ST-07, ST-13, AD-06 | T1.12, T3.04, T3.06 | Đủ 6 loại chú thích. Đổi cỡ hình thì chú thích vẫn đúng chỗ. SVG chứa mã chạy bị làm sạch trước khi lưu. Mỗi hình có nguồn và giấy phép |
| T3.10 | Studio | Kho ảnh bìa, chọn và cắt ảnh bìa | ST-06, AD-05 | T2.11, T3.03 | Kho lọc sẵn theo môn, chuyên đề của bài. Admin đưa ảnh giáo viên vào kho chung thì bài khác dùng được ngay, có nhật ký |
| T3.11 | Phân loại | Bảng thông tin bài, thể loại, thẻ, ràng buộc phân loại ở máy chủ | PL-01, PL-02 | T2.11, T3.02 | Mỗi ràng buộc PL-R1 đến PL-R9 có kiểm thử. Ô Phần mềm chỉ hiện với bài Ứng dụng phần mềm |
| T3.12 | Studio | Bài của tôi, xem trước, xoá nháp | ST-01, ST-08, ST-14 | T3.04, T3.06 | Lọc được theo trạng thái. Trên điện thoại chỉ xem, không soạn |
| T3.13 | Nội dung | Chuẩn bị ảnh bìa và hình minh họa ban đầu | AD-05, AD-06 | T3.09, T3.10, T0.07 | Mỗi môn có ảnh bìa để chọn; cả 8 chủ đề hình đều có hình. Mọi mục ghi nguồn và giấy phép. Số lượng do An Yênnn duyệt |

**Điều kiện kết thúc G3:** An Yênnn hoặc một giáo viên tự soạn được một bài CASIO hoàn chỉnh mà không cần người lập trình giúp.

### G4. Duyệt bài và Cổng đọc

**Mục tiêu:** bài đi hết đường từ Studio tới người đọc.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T4.01 | Studio | Kiểm tra và gửi duyệt, rút bài, sửa bài đã xuất bản, chép bài bị từ chối | ST-09, ST-10, ST-11, ST-15 | T3.10, T3.11, T3.12 | Đạt kiểm thử 4, 10, 11 |
| T4.02 | Duyệt bài | Hàng chờ, mở xem, dấu "đang được xem" | DB-01, DB-02, TB-03 | T4.01, T2.08 | Đạt kiểm thử 12. Rút bài và mở bài cùng lúc thì chỉ một lệnh thành công |
| T4.03 | Duyệt bài | Quyết định, tự duyệt, gỡ và khôi phục | DB-05, DB-06, DB-07 | T4.02 | Đạt kiểm thử 13, 14, 30. Có kiểm thử cho mọi dòng chuyển trạng thái ở đặc tả 5.2 và cho các chuyển trạng thái không được phép |
| T4.04 | Duyệt bài | Góp ý theo khối; tác giả đọc góp ý | DB-03, ST-12 | T4.02 | Sửa đoạn thì góp ý vẫn đúng chỗ; xoá khối thì góp ý vẫn đọc được. Tác giả đọc được trên điện thoại |
| T4.05 | Duyệt bài | So sánh bản sửa, lịch sử phiên bản | DB-04, DB-08 | T4.03 | Chỉ ra đúng khối thêm, xoá, sửa trên bộ bài mẫu |
| T4.06 | Cổng đọc | API đọc công khai và kiểu "tác giả công khai" | 10.2 | T4.03 | Đạt kiểm thử 18; phép quét này chạy tự động mỗi lần đẩy mã |
| T4.07 | Cổng đọc | Trang bài, thẻ chia sẻ | CD-03, CD-09 | T4.06, T3.06, T1.05 | Đủ nội dung CD-03 trên điện thoại và máy tính. Đổi tiêu đề thì đường dẫn cũ vẫn mở được. Dán đường dẫn vào Facebook, Zalo hiện đúng ảnh và tiêu đề |
| T4.08 | Cổng đọc | Trang chủ, môn, lớp, chuyên đề, lưu trữ theo tháng; ghim bài | CD-01, CD-02, CD-05 | T4.07 | Không ghim thì hiện bài mới nhất. Duyệt hoặc gỡ một bài thì các trang liên quan đổi ngay, kể cả bản đệm Next.js và Cloudflare; xoá đệm lỗi thì tự thử lại (A7) |
| T4.09 | Cổng đọc | Trang tác giả, Cộng đồng tác giả | CD-06, CD-07 | T4.06 | Đạt kiểm thử 7, 31. Số liệu khớp phép đếm tay trên dữ liệu mẫu, có tác giả bị khóa, đã xoá và nhân viên |
| T4.10 | Cổng đọc | Tìm kiếm có dấu và không dấu | CD-04 | T4.06 | Đạt kiểm thử 17. "Hoá" và "Hóa" cho cùng kết quả |
| T4.11 | Thông báo | Thông báo trong web; email kết quả duyệt, gỡ, khôi phục | TB-01, TB-10 | T4.03, T2.08 | Mỗi sự kiện tới đúng người, đúng kênh theo ma trận ở đặc tả 7.1, không trùng |
| T4.12 | Khối CASIO | Phát lại chuỗi phím, bấm thử (bỏ phần tải keylog và ảnh màn hình, chốt 27/12/2026) | CA-04, CA-05 | T3.08, T4.07 | Đạt kiểm thử 23, 34, 36, 37. Có kiểm thử cho chuỗi có SHIFT và chuỗi có phím thiếu (P4). Giả lập chỉ nạp khi người đọc bấm nút |
| T4.13 | Cổng đọc | In/PDF | CD-08 | T4.07, T3.07, T3.09 | Đạt kiểm thử 24. Bản in giữ font web, có đường dẫn bài và dòng bản quyền |

**Điều kiện kết thúc G4:** trên máy thử, một bài được soạn, gửi, trả về, sửa, duyệt, đọc trên điện thoại và in ra, không cần can thiệp vào cơ sở dữ liệu.

### G5. Tương tác, thông báo, Admin

**Mục tiêu:** đủ 11 phân hệ.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T5.01 | Tương tác | Thích, lưu bài, gộp bài đã lưu, chia sẻ | TT-05, TT-06, TT-07 | T4.07 | Đạt kiểm thử 32, 49 (phần sự kiện Lịch kiểm tra khi xong T5.14). Một thiết bị một lượt thích |
| T5.02 | Admin | Cài đặt tham số, ngày nghỉ lễ, từ cấm | AD-09, AD-10, AD-11 | T2.06, T4.02 | Đạt kiểm thử 15. Đổi tham số có hiệu lực không cần khởi động lại, có nhật ký |
| T5.03 | Tương tác | Bình luận, trả lời một tầng, lọc tự động | TT-01, TB-11 | T4.07, T4.11, T5.02 | Đạt kiểm thử 20. Nhãn do hệ thống gắn, không giả được. Từ cấm viết không dấu vẫn bị giữ lại |
| T5.04 | Tương tác | Báo cáo, tác giả ẩn tạm, kiểm duyệt, chặn | TT-02, TT-03, TT-04, TB-05 | T5.03 | Đạt kiểm thử 21. Mọi thao tác có mã quy tắc Q1–Q5 và có nhật ký |
| T5.05 | Thông báo | Email tóm tắt buổi sáng | TB-06 | T5.02, T5.04 | Đạt kiểm thử 26. Chạy lại trong ngày không gửi lần hai |
| T5.06 | Thông báo | Email tóm tắt bài mới hằng tuần | TB-07 | T2.07, T2.13, T4.03, T5.02 | Đạt kiểm thử 25. Bấm tên bài trong thư mở đúng bài và lượt bấm được đếm. Đang gửi mà dừng rồi chạy tiếp thì không ai nhận hai thư. Email đặt lại mật khẩu không phải chờ sau email tuần (A6). Nút "Hủy đăng ký" của Gmail có tác dụng |
| T5.07 | Tương tác | Lượt đọc, thời gian đọc, lượt bấm thử | TT-08 | T4.07, T4.12 | Đạt kiểm thử 19, 50. Đếm người truy cập từ đường dẫn có ID (TK-12). Lượt đọc lúc 0 giờ 30 tính đúng ngày Việt Nam |
| T5.08 | Tài khoản | Xoá tài khoản | TK-10, DD-08 | T2.12, T4.09, T5.16 | Đạt kiểm thử 9, 27, 46. Mọi dòng ở đặc tả 4.8 đều có kiểm thử giữ và xoá, kể cả bài Diễn đàn |
| T5.09 | Admin | Quản lý danh mục | AD-04 | T2.11, T3.11 | Admin tạo được chuyên đề môn Khác. Chuyên đề đang có bài dùng chỉ ẩn được, không xoá được |
| T5.10 | Admin | Phiên bản điều khoản | AD-12, TK-11, TB-08 | T2.05, T4.11 | Đăng phiên bản 2: tác giả nhận thông báo, giáo viên nhận tin không nhận |
| T5.11 | Admin | Trang tổng quan, báo cáo, xuất Excel | AD-01, AD-07, CA-08 | T4.09, T5.02, T5.04, T5.07 | Đạt kiểm thử 16, 28, 29, 33. Trang tổng quan có đủ bốn hàng chờ (phần hàng chờ Diễn đàn nối vào ở T5.20). Mỗi chỉ số ở đặc tả 8.1 khớp phép đếm tay trên dữ liệu mẫu. Tệp Excel dùng font Arial. BTV chỉ thấy phần ở mục 8.3 |
| T5.12 | Admin | Nhật ký hoạt động | AD-08 | T2.06, T4.03 | Tìm được theo người, thời gian, loại việc. Không có đường nào sửa hay xoá nhật ký |
| T5.13 | Cổng đọc | Ứng dụng web cài được (PWA) | CD-10 | T4.08, T4.10, T5.01, T4.04 | Cài được trên iPhone và Android thật, biểu tượng đúng logo. Bộ nhớ đệm không chứa dữ liệu cá nhân |
| T5.14 | Lịch | Tạo, sửa, huỷ, xoá sự kiện; trang Lịch công khai; nút "Đăng ký nhận tin" | LC-01, LC-02, LC-03 | T2.06, T4.06, T1.14 | Đạt kiểm thử 38. Khách xem được không cần đăng nhập. Sự kiện tự chuyển sang "Đã diễn ra" theo giờ Việt Nam. Đường dẫn không phải `https` bị từ chối. Mọi thao tác có nhật ký |
| T5.15 | Lịch | Thông báo sự kiện mới, đổi thời gian, huỷ, chỉ trong tài khoản | LC-04, TB-12 | T5.14, T4.11 | Đạt kiểm thử 39, 40. Tạo thông báo cho 15.000 tài khoản bằng việc nền, BTV không phải chờ. Không có email nào được xếp hàng, kể cả trong email tuần |
| T5.16 | Diễn đàn | Chuyên mục; đăng, sửa, xoá bài; danh sách và trang bài | DD-01, DD-02, DD-03 | T2.06, T3.03, T3.05, T3.06, T1.14 | Đạt kiểm thử 41. Đăng được bài có ảnh và công thức trên điện thoại. Không chèn được khối CASIO, kể cả khi gọi thẳng API. Ảnh của bài này không chèn được vào bài khác |
| T5.17 | Diễn đàn | Hàng chờ và duyệt bài Diễn đàn, hạn 1 ngày làm việc, duyệt lại bản sửa | DD-04, DD-05 | T5.16, T5.02 | Đạt kiểm thử 42, 43, 44. Mỗi dòng chuyển trạng thái ở đặc tả 5.6 có kiểm thử, cả chuyển không được phép. Bài của BTV, Admin hiện ngay, nhật ký ghi rõ |
| T5.18 | Diễn đàn | Bình luận Diễn đàn, người đăng ẩn tạm, số bình luận | DD-01, DD-06 | T5.04, T5.16 | Đạt kiểm thử 45. Dùng chung lọc tự động, báo cáo, kiểm duyệt và hàng chờ với bình luận bài tạp chí. Khách không gửi được bình luận Diễn đàn, kể cả khi gọi thẳng API |
| T5.19 | Thông báo | Thông báo Diễn đàn trong tài khoản | TB-13, TB-14, TB-15 | T5.17, T5.18, T4.11 | Mỗi sự kiện tới đúng người theo ma trận ở đặc tả 7.1, không trùng, không có email cho giáo viên. Bài Diễn đàn chờ duyệt và quá hạn có trong email tóm tắt buổi sáng của BTV, Admin (M30) |
| T5.20 | Admin | Chuyên mục Diễn đàn, hàng chờ Diễn đàn trên trang tổng quan, báo cáo Lịch và Diễn đàn | AD-01, AD-13, AD-14, 8.2 | T5.11, T5.14, T5.17 | Đạt kiểm thử 47, 51, 52, 53, 54. Có Đại sứ Lan tỏa ở trang chủ và trang Cộng đồng (TK-13). Có mục Hoạt động trong tài khoản và trang Hoạt động tài khoản cho Admin (TK-12, AD-15). Có số bài Diễn đàn theo tháng và Lịch theo hoạt động (đặc tả 8.2). Chuyên mục đang có bài chỉ ẩn được, không xoá được. Năm chỉ số thành công không đổi khi thêm bài, bình luận Diễn đàn |

**Điều kiện kết thúc G5:** mọi mã chức năng trong đặc tả đã làm xong trên máy thử. Từ đây không thêm chức năng mới, chỉ sửa lỗi.

### G6. Nghiệm thu và thí điểm

**Mục tiêu:** chứng minh hệ thống chạy đúng, trên máy thật, với người dùng thật.

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T6.01 | Nghiệm thu | Chạy lại đủ 54 kiểm thử chấp nhận | 13 | T2.09, T3.05, T5.05, T5.06, T5.08, T5.09, T5.10, T5.11, T5.12, T5.13, T5.15, T5.19, T5.20, T4.05, T4.13 | Đạt 54/54, có biên bản ghi ngày, người chạy, kết quả |
| T6.02 | Nghiệm thu | Rà soát bảo mật | 10.1 | T6.01 | Không còn lỗi mức nghiêm trọng hoặc cao. Thư viện, nhất là Next.js, đã cập nhật bản vá |
| T6.03 | Nghiệm thu | Thử tải với 15.000 tài khoản, một đợt email tuần và một đợt thông báo sự kiện | QT-03, 10.3 | T6.01 | Gửi hết đợt thư trong thời gian đã định mà trang vẫn dùng được. Tạo xong thông báo sự kiện cho 15.000 tài khoản mà trang vẫn dùng được. Ghi lại RAM và thời gian đo được, thay cho số ước lượng ở bản backend |
| T6.04 | Hạ tầng | Máy thật, sao lưu, giám sát | 10.7 | T0.03, T2.02 | Khôi phục được cả dữ liệu và tệp lên một máy khác từ bản sao lưu nằm ngoài máy chủ. Cảnh báo thử tới được IT, kể cả khi tắt hẳn máy chủ. Mỗi khối có giới hạn RAM; cảnh báo khi RAM hoặc đĩa trên 80% (A8). Phép kiểm tra hằng ngày báo được khi máy giả lập không nhúng được (A5) |
| T6.05 | Giả lập | Đóng gói hai máy với tên miền tạp chí và đặt lên địa chỉ đã chốt | M1, CA-07 | T0.04, T1.10, T6.04 | Trên tên miền thật, **cả hai máy** nhúng được, chèn được khối và bấm thử được |
| T6.06 | Nghiệm thu | Thử trên thiết bị thật | 10.4 | T6.01 | Đạt trên iPhone, Android, máy tính bảng nằm ngang, máy tính. Danh sách thiết bị và trình duyệt được ghi lại |
| T6.07 | Nội dung | Tài liệu hướng dẫn cho giáo viên, BTV, Admin, IT, gồm cả Lịch và Diễn đàn | – | T5.13, T5.11, T5.20 | Người chưa dùng lần nào làm theo được. Tệp docx, pptx dùng font Arial |
| T6.08 | Nội dung | Tập huấn 3–5 BTV và Admin | – | T6.07 | Mỗi người tự duyệt, trả về, từ chối một bài, xử lý một bình luận, duyệt một bài Diễn đàn và tạo một sự kiện trên máy thử |
| T6.09 | Nghiệm thu | Thí điểm với nhóm nhỏ tác giả | – | T0.06, T3.13, T6.02, T6.04, T6.05, T6.06, T6.08 | Có bài đi hết quy trình do giáo viên thật soạn. Mọi vướng mắc được ghi và xếp mức độ |
| T6.10 | Nghiệm thu | Sửa lỗi từ thí điểm, chuẩn bị bài mở đầu | K4 | T6.03, T6.09 | Không còn lỗi chặn việc. Có khoảng 10 bài đã xuất bản |
| T6.11 | Điều kiện | An Yênnn quyết định ra mắt | – | T6.10 | Biên bản có đủ điều kiện dưới đây, An Yênnn đồng ý |

**Điều kiện kết thúc G6 (điều kiện ra mắt):**
- 54/54 kiểm thử đạt.
- Không còn lỗi nghiêm trọng về bảo mật hoặc dữ liệu.
- Đã khôi phục thử thành công từ bản sao lưu.
- Cả hai máy giả lập chạy trên tên miền thật.
- Điều khoản phiên bản 1 đã đủ thông tin.
- BTV đã tập huấn.

### G7. Ra mắt và theo dõi

| Mã | Module | Công việc | Đặc tả | Sau | Tiêu chí hoàn thành |
|---|---|---|---|---|---|
| T7.01 | Hạ tầng | Ra mắt chính thức | – | T6.11 | Trang mở công khai trong 25–28/05/2027. Dữ liệu thử đã xoá; tài khoản và bài thí điểm được giữ. Có cách quay lại bản trước, đã thử |
| T7.02 | Hạ tầng | Theo dõi sát 2 tuần đầu | 10.7 | T7.01 | Mỗi ngày làm việc xem lỗi, hàng đợi, thư bị trả lại. Đợt email tuần đầu tiên đã được kiểm tra |
| T7.03 | Admin | Báo cáo tháng theo 5 chỉ số | 8.1 | T7.01 | Mỗi tháng có báo cáo. Tháng 6 chỉ ghi số thực; tháng 7–12 đặt cạnh mức mục tiêu |
| T7.04 | Điều kiện | Xem lại email tuần (cuối tháng 7) và mức mục tiêu (đầu tháng 10/2027) | 8.1, 7.3 | T7.03 | An Yênnn quyết định giữ hay chỉnh mức mục tiêu tháng 4–6 và giờ gửi email tuần, dựa trên lượt bấm và số đo. Lưu ý tháng 6–8 là hè, số đo có thể khác trong năm học |
| T7.05 | Điều kiện | Tổng kết đến 31/12/2027 | 8.1 | T7.04 | Báo cáo 5 chỉ số, gồm mốc 15.000 tài khoản, và đề xuất cho năm 2028 |

**Sau ra mắt, chưa xếp lịch:** chế độ tối (chờ logo nền tối, M3), ứng dụng Desktop, BITEX vẽ bổ sung hình minh họa.

---

## 5. Thứ tự thực hiện

### 5.1 Năm luồng chạy song song

| Luồng | Thứ tự |
|---|---|
| **A. Hệ thống** | T2.01 → T2.03 → tài khoản → T3.01, T3.02 → duyệt bài → thông báo → báo cáo |
| **B. Giao diện** | T1.01 → mockup → T2.11 → T3.04 → Cổng đọc → PWA |
| **C. Giả lập** | T1.06 → T1.09 → T1.10 → T6.05. Trong lúc chờ, luồng A và B dùng bản đóng gói tại máy ở T1.09 |
| **D. Nội dung và vận hành** | T0.03, T0.04 → T2.13 → T3.13 → T6.07 → T6.09 |
| **E. Lịch và Diễn đàn** | Ở G2 làm cùng luồng A, B (ví dụ T2.04, T2.10, T2.11) → T5.14 → T5.15 → T5.16 → T5.17 → T5.18 → T5.19 → T5.20. Mockup T1.13 do luồng B làm |

Với 4–5 người **[Đề xuất]**:
- Một người giữ luồng A, một người giữ luồng B.
- Người thứ ba (nếu có) làm luồng C, khối CASIO và kiểm thử. Nếu không có người thứ ba thì luồng C do người làm giao diện đảm nhận, nên T1.09 phải xong trước khi vào G3.
- Hai người mới (từ 04/01/2027) giữ luồng E. Ở G2 họ làm các task nhỏ của luồng A, B để quen mã và quy tắc chung, rồi mới tách sang Lịch, Diễn đàn. Lịch, Diễn đàn dùng lại tài khoản, ảnh, công thức, bình luận và thông báo, nên người làm luồng E cần biết các phần đó.
- Luồng D (nội dung, vận hành) không phải việc lập trình; An Yênnn phân công ở T0.01.

### 5.2 Chuỗi phụ thuộc dài nhất

Tính tới ngày ra mắt, theo số task nối tiếp nhau, vì chưa ước lượng số ngày của từng task:

> T0.01 → T2.01 → T2.03 → T2.10 → T2.05 → T2.06 → T3.02 → T3.03 → T3.04 → T3.12 → T4.01 → T4.02 → T4.03 → T4.06 → T4.07 → T5.03 → T5.04 → T5.05 → T6.01 → T6.02 → T6.09 → T6.10 → T6.11 → T7.01

Chuỗi này dài 24 task. Chậm một task trong chuỗi thì các task sau nó chậm theo, trừ khi có thời gian dự phòng.

Nhánh Diễn đàn T5.03 → T5.04 → T5.18 → T5.19 → T6.01 dài bằng nhánh T5.03 → T5.04 → T5.05 → T6.01 trong chuỗi trên. Chậm T5.04 thì cả bình luận bài tạp chí lẫn Diễn đàn đều chậm.

### 5.3 Vì sao xếp như vậy

So với thứ tự ở bản backend mục 14, kế hoạch đổi ba điểm:
1. **Bộ bổ sung giả lập lên đầu.** Khối CASIO là điểm khác biệt của tạp chí và mọi màn hình Studio, trang bài đều cần nó. Phần lệnh đã xong 28/12/2026.
2. **Hàng chờ tài khoản làm cùng phân hệ Tài khoản**, không để tới phần Admin. Không có hàng chờ thì không có tác giả nào được duyệt để thử Studio.
3. **Thử nghiệm trình soạn thảo và bản in trước khi vào G3.** Nếu thư viện không giữ được mã khối thì phải đổi thư viện; biết muộn sẽ phải làm lại cả Studio, góp ý và so sánh.

---

## 6. Đối chiếu 54 kiểm thử chấp nhận

Mỗi kiểm thử ở đặc tả mục 13 gắn với task đầu tiên có thể đạt trọn vẹn. T6.01 chạy lại tất cả.

| Task | Kiểm thử số |
|---|---|
| T2.05 Đăng ký nhận tin, đăng ký tác giả, đăng nhập, đăng xuất | 1, 2, 3, 48 |
| T2.09 Quên mật khẩu, đổi mật khẩu | 8 |
| T2.12 Hàng chờ tài khoản, người dùng, vai trò | 5, 6 |
| T3.08 Mở giả lập, chèn và sửa khối trong Studio | 22 |
| T4.01 Kiểm tra và gửi duyệt, rút bài, sửa bài đã xuất bản, chép bài bị từ chối | 4, 10, 11, 35 |
| T4.02 Hàng chờ, mở xem, dấu "đang được xem" | 12 |
| T4.03 Quyết định, tự duyệt, gỡ và khôi phục | 13, 14, 30 |
| T4.06 API đọc công khai và kiểu "tác giả công khai" | 18 |
| T4.09 Trang tác giả, Cộng đồng tác giả | 7, 31 |
| T4.10 Tìm kiếm có dấu và không dấu | 17 |
| T4.12 Phát lại chuỗi phím, bấm thử | 23, 34, 36, 37 |
| T4.13 In/PDF | 24 |
| T5.01 Thích, lưu bài, gộp bài đã lưu, chia sẻ | 32, 49 |
| T5.02 Cài đặt tham số, ngày nghỉ lễ, từ cấm | 15 |
| T5.03 Bình luận, trả lời một tầng, lọc tự động | 20 |
| T5.04 Báo cáo, tác giả ẩn tạm, kiểm duyệt, chặn | 21 |
| T5.05 Email tóm tắt buổi sáng | 26 |
| T5.06 Email tóm tắt bài mới hằng tuần | 25 |
| T5.07 Lượt đọc, thời gian đọc, lượt bấm thử | 19, 50 |
| T5.08 Xoá tài khoản | 9, 27, 46 |
| T5.11 Trang tổng quan, báo cáo, xuất Excel | 16, 28, 29, 33 |
| T5.14 Lịch: sự kiện, trang Lịch | 38 |
| T5.15 Thông báo sự kiện | 39, 40 |
| T5.16 Diễn đàn: chuyên mục, bài | 41 |
| T5.17 Duyệt bài Diễn đàn | 42, 43, 44 |
| T5.18 Bình luận Diễn đàn, số bình luận | 45 |
| T5.20 Chuyên mục, báo cáo Lịch và Diễn đàn | 47, 51, 52, 53, 54 |

---

## 7. Rủi ro

| # | Rủi ro | Dấu hiệu nhận biết | Cách giảm |
|---|---|---|---|
| R1 | Không kịp mốc cuối tháng 5/2027 với 11 phân hệ (**khả năng vừa**; phiên bản 1 là khả năng cao) | Không đạt một trong bốn mốc kiểm tra ở mục 1.1 | Quyết định tại mốc kiểm tra; dùng danh sách hoãn dưới đây |
| R2 | Hai máy giả lập chưa chạy được ở địa chỉ thật | Chưa có địa chỉ vào 29/01 | Tự giữ mã từ 28/12/2026 nên không còn chờ người ngoài phát hành. Chốt địa chỉ sớm (M27). Bản sửa lỗi ở bản gốc phải chép sang: trước mỗi mốc phát hành, so hai kho với bản gốc một lần |
| R3 | Không gửi được 15.000 thư/tuần miễn phí | IT không xác nhận hạn mức; thư thử vào mục Spam | Kiểm tra từ G2 (T2.13), không đợi G5. Nếu phải trả phí thì An Yênnn quyết định, vì khác ràng buộc "chỉ dùng tài nguyên miễn phí" |
| R4 | Trình soạn thảo khó hơn dự kiến | T1.11 không đạt | Thử nghiệm trước G3; tách thành nhiều task nhỏ |
| R5 | Tên miền chưa đăng ký, hoặc đã có người khác đăng ký | T0.04 chưa xong vào 08/01 | Đăng ký ngay. Lập trình trên máy cá nhân vẫn làm được; T2.02, T2.13, T6.05 thì phải chờ |
| R7 | Hai người mới cần thời gian làm quen; 4–5 người cùng sửa một mã nguồn dễ làm chồng lên nhau | Tới 29/01 hai người mới chưa tự làm xong task nào | Ở G2 giao task nhỏ có tiêu chí rõ; mỗi luồng có một người giữ; mã được xem lại chéo (tiêu chí chung số 4) |
| R8 | Thông báo sự kiện cho 15.000 tài khoản làm chậm hệ thống; giáo viên ít đăng nhập không thấy sự kiện | T6.03 đo thấy trang chậm khi tạo thông báo | Tạo thông báo theo lô bằng việc nền (T5.15). Việc giáo viên không thấy là giới hạn của cách đã chốt (không gửi email); nút "Đăng ký nhận tin" và trang Lịch công khai giảm bớt phần này |
| R6 | Thiếu ảnh bìa, hình minh họa, bài khi ra mắt | T3.13 chưa đạt vào cuối tháng 3 | Luồng D chạy song song. Ảnh bìa là bắt buộc khi gửi duyệt, nên thiếu kho ảnh sẽ cản giáo viên |

**Danh sách có thể hoãn sau ra mắt nếu chậm tiến độ.** Chỉ gồm các điểm còn là [Đề xuất], nên hoãn không trái quyết định nào đã chốt. Việc hoãn vẫn cần An Yênnn đồng ý:
- Tô phần chữ thay đổi trong khối khi so sánh (vẫn chỉ ra khối nào thay đổi) – DB-04.
- Báo cáo phím 880 chưa có trong `KEYMAP` – CA-08.
- Gợi ý khi gõ sai nhẹ trong tìm kiếm – CD-04.
- Nút "Sao chép LaTeX" – CD-03. Người đọc vẫn phải sao chép được công thức (đã chốt).
- Máy chủ tự gợi ý mức chặn theo số lần vi phạm – TT-04. Biên tập viên vẫn áp dụng thang xử lý đã chốt.
- Trang riêng cho từng sự kiện – LC-03. Trang Lịch vẫn có đủ thông tin.
- Phần còn là [Đề xuất] trong báo cáo Lịch và Diễn đàn – đặc tả 8.2: chia theo tình trạng sự kiện, tỉ lệ duyệt trong 1 ngày làm việc. Số bài Diễn đàn theo tháng và Lịch theo hoạt động là yêu cầu của An Yênnn (29/12/2026), không hoãn.

---

## 8. Hạn cho các thông tin đang chờ

| # | Cần gì | Ai | Hạn đề xuất | Chặn task |
|---|---|---|---|---|
| M1 | Đăng ký tên miền `bitexedujournal.com` (tên đã chốt) | An Yênnn | 08/01/2027 | T2.02, T2.13, T6.05 |
| M2 | Ai vẽ hình minh họa | An Yênnn | 29/01/2027 | T3.13 |
| M3 | Logo cho nền tối | An Yênnn | Sau ra mắt; sớm hơn nếu chân trang dùng nền đậm | Chế độ tối |
| M4 | Danh sách 34 tỉnh | An Yênnn | **Đã có 22/12/2026** | – |
| M5 | Thông tin liên hệ, ngày hiệu lực của điều khoản | An Yênnn | 31/03/2027. Trước đó dùng bản nháp trên máy thử | T6.09 |
| M6, M7 | Máy chủ, AGPLv3, email | IT | 08/01/2027 | T2.02, T2.13, T6.04 |
| M8 | Cập nhật ước lượng tài nguyên | Claude, sau khi có M6, M7 | 1 tuần sau khi IT trả lời | T0.08 |
| M27 | Hai máy giả lập đặt ở địa chỉ nào, và BITEX xác nhận quyền dùng mã nền thuộc `bitexedu` | An Yênnn | 29/01/2027 | T1.10, T6.05, T6.09 |
| M30 | Email tóm tắt buổi sáng của BTV, Admin có kể số bài Diễn đàn chờ duyệt không | An Yênnn | **Đã chốt 28/12/2026:** có | – |
| M33, M34 | Quy tắc hiện tên và quà của Đại sứ Lan tỏa (cách tính điểm: đã duyệt 29/12/2026); báo cho giáo viên nhận tin thế nào | An Yênnn | 26/02/2027 **[Đề xuất]** | T5.07, T5.20, T6.09 |

---

## 9. Câu hỏi K1–K9: An Yênnn trả lời ngày 22/12/2026

| # | Câu hỏi | Trả lời |
|---|---|---|
| K1 | Số người lập trình | 2–3 người, **toàn thời gian**. Chưa rõ ai làm phần nào: làm rõ ở T0.01. **28/12/2026:** thêm 2 người từ 04/01/2027, tổng 4–5 người |
| K2 | Ngày ra mắt | Càng sớm càng tốt: **tháng 4/2027, đủ 9 phân hệ** (đổi quyết định tháng 6/2027; Claude đã nêu rủi ro cao). Mức mục tiêu vẫn tính cho tháng 7–12/2027. Claude đặt vào 26–29/4. **28/12/2026:** lùi sang **cuối tháng 5/2027**, đủ 11 phân hệ (thêm Lịch, Diễn đàn); Claude đặt vào 25–28/5 |
| K3 | Thí điểm | Có. Tài khoản thí điểm **tính vào** 15.000. Bài được giữ, tính theo tháng xuất bản |
| K4 | Số bài có sẵn khi ra mắt | Khoảng 10 bài |
| K5 | Tên bài trong email tuần là đường dẫn mở bài | Có |
| K6 | Cách đo email tuần | Lượt bấm vào bài |
| K7 | Duyệt khoảng 140 điểm [Đề xuất] | Theo từng lô; lô tài khoản trước |
| K8 | Tên 8 phím riêng của máy 880 | Giữ tên máy 880; đã thêm vào `KEYMAP` 28/12/2026 |
| K9 | Next.js cho Cổng đọc, React cho Studio, Biên tập và Admin | Đồng ý |

---

## 10. Cập nhật kế hoạch

- Trạng thái từng task, ngày xong và đường dẫn PR ghi ở `ROADMAP.md`, không ghi ở tệp này. Task chỉ tính là xong khi đã đạt tiêu chí.
- Kết thúc mỗi giai đoạn: đối chiếu điều kiện kết thúc, An Yênnn xác nhận rồi mới tính là xong.
- Câu M được trả lời thì cập nhật tệp này, đặc tả và tài liệu đề xuất.
- 24/12/2026: thêm tiêu chí từ A5–A8 (`ARCHITECTURE.md` mục 4, An Yênnn duyệt cùng ngày) vào T4.08, T5.06, T6.04. Không đổi thứ tự hay mốc ngày.
- 28/12/2026: phiên bản 2, chi tiết ở mục 11.

---

## 11. Phiên bản 2 đổi gì so với phiên bản 1 (28/12/2026, chờ An Yênnn duyệt)

**Ba quyết định An Yênnn chốt ngày 28/12/2026 là căn cứ:**
1. Thêm hai phân hệ Lịch và Diễn đàn khi ra mắt, tổng 11 phân hệ (`docs/intent.md` mục 7.10, 7.11).
2. Thêm 2 người lập trình từ 04/01/2027, tổng 4–5 người.
3. Lùi ra mắt từ cuối tháng 4 sang cuối tháng 5/2027.

**Mốc ngày**

| Giai đoạn | Phiên bản 1 | Phiên bản 2 | Lý do đổi |
|---|---|---|---|
| G0 | 23/12/2026 – 08/01/2027 | Giữ nguyên | Các việc chờ người ngoài đội vẫn cần làm sớm |
| G1 | 28/12/2026 – 15/01/2027 | 28/12/2026 – 22/01/2027 | Thêm mockup Lịch, Diễn đàn (T1.13, T1.14) |
| G2 | 04/01 – 29/01/2027 | Giữ nguyên | Hai người mới vào cùng lúc, làm cùng luồng A, B |
| G3 | 25/01 – 05/03/2027 | 25/01 – 19/03/2027 | Thêm 2 tuần cho trình soạn thảo, phần được ghi là rủi ro R4 |
| G4 | 22/02 – 26/03/2027 | 01/03 – 09/04/2027 | Lùi theo G3 |
| G5 | 08/03 – 09/04/2027 | 15/03 – 29/04/2027 | Thêm 7 task Lịch, Diễn đàn |
| G6 | 05/04 – 23/04/2027 | 04/05 – 21/05/2027 | Giữ độ dài 3 tuần; không rút ngắn G6 |
| G7 | Ra mắt 26–29/04/2027 | Ra mắt 25–28/05/2027 | Quyết định 28/12/2026 |

**Task**
- Thêm 9 task, từ 88 lên **97 task**: T1.13, T1.14 (mockup Lịch, Diễn đàn), T5.14–T5.20 (Lịch, Diễn đàn, thông báo, Admin).
- Sửa tiêu chí của T5.08, T5.11, T6.01, T6.03, T6.07, T6.08, T7.01, T7.03 để gồm Lịch và Diễn đàn.
- Số kiểm thử chấp nhận từ 37 lên **47** (thêm 38–47 ở đặc tả mục 13). Phiên bản 1 vẫn ghi 33 dù đặc tả đã có 37 kiểm thử từ ngày 27/12/2026; nay sửa luôn: kiểm thử 35 gắn với T4.01, các kiểm thử 34, 36, 37 đã gắn với T4.12.
- Thêm 29/12/2026 theo yêu cầu của An Yênnn: ID tài khoản và ghi nhận hoạt động tham gia (đặc tả TK-12, AD-15). Không thêm task, ghép vào T2.05, T5.01, T5.07, T5.20; kiểm thử lên **54** (thêm 48–54). Cùng ngày thêm Đại sứ Lan tỏa (TK-13), ghép vào T5.20; T5.20 nay khá lớn, nên tách thành hai task khi duyệt phiên bản 2. Khối lượng G5 tăng, cần xem lại khi duyệt phiên bản 2.

**Thứ tự và rủi ro**
- Thêm luồng E (Lịch, Diễn đàn) cho hai người mới.
- Thêm mốc kiểm tra thứ tư (29/04/2027). Mốc 05/03 lùi thành 19/03, mốc 31/03 thành 09/04. Hạn đặt hai máy giả lập ở địa chỉ thật vẫn là 31/03/2027.
- Thêm rủi ro R7 (người mới, nhiều người cùng sửa mã) và R8 (thông báo sự kiện cho 15.000 tài khoản). R1 hạ từ khả năng cao xuống khả năng vừa.
- Thêm câu M30 (email tóm tắt buổi sáng có kể bài Diễn đàn không); An Yênnn chốt cùng ngày: có.

**Không đổi:** cách chia giai đoạn G0–G7, tiêu chí hoàn thành chung, chuỗi phụ thuộc dài nhất, mức mục tiêu tháng 7–12/2027.
