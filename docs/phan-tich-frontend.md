# BITEXEDU JOURNAL – Phân tích frontend

Ngày 15/12/2026, cập nhật 23/12/2026 (lần 2) · Người nhận: An Yênnn · Bản để xem lại

Tài liệu này tổng hợp phân tích phần giao diện (frontend) của BITEXEDU JOURNAL. Nguồn sự thật vẫn là `docs/de-xuat-tong-quan.html`. Nếu hai tài liệu khác nhau, theo tài liệu đề xuất.

**Quy ước ghi nguồn**
- **[Chốt]**: An Yênnn đã trả lời hoặc đã duyệt.
- **[Đề xuất]**: Claude đề xuất, chờ An Yênnn duyệt.
- **[Phát hiện]**: Claude tự kiểm tra và tìm thấy; ghi rõ cách kiểm tra.

**Căn cứ**
- `docs/de-xuat-tong-quan.html`, `docs/intent.md`.
- `docs/dac-ta-he-thong.md` (đặc tả). Mã chức năng trong tài liệu này (CD-03, CA-07…) và số kiểm thử chấp nhận lấy theo đặc tả.
- `docs/Plan.md` (kế hoạch, An Yênnn duyệt 23/12/2026). Mã task (T1.09…) và phát hiện P1–P7 lấy theo kế hoạch.
- `docs/phan-tich-backend.md` mục 3 (công nghệ, PWA).
- Mã `bridge.js` đang chạy trên hai máy giả lập, tải về đọc ngày 15/12/2026:
  - fx-580VN X: https://bitex-calculator-beta.netlify.app/bridge.js
  - fx-880BTG PLUS: https://fx880btgplus.netlify.app/bridge.js
- Thông tin giấy phép trên npm (registry.npmjs.org), tra ngày 15/12/2026.

Repo hiện **chưa có mã frontend**. Mọi nội dung về cách cài đặt dưới đây là đề xuất, trừ chỗ ghi [Chốt].

**Thay đổi so với bản 15–16/12/2026**
- Khối CASIO (mục 4.1): sửa theo các phát hiện ngày 22/12/2026. Máy 880 chưa nhúng được; keylog hai máy khác định dạng; 8 phím 880 giữ tên máy 880; keylog chỉ ghi phím vật lý. Bản cũ ghi "cả hai máy dùng bộ tên 580" là chưa đủ.
- Thêm nhóm giáo viên nhận tin và tài khoản có hai trạng thái (mục 2, 4.8).
- Thêm các quyết định giao diện ngày 22/12/2026 (M9–M26): bài nổi bật, trả lời bình luận một tầng, nhãn bình luận, gộp bài đã lưu, xoá tài khoản, chép bài bị từ chối, bài Đã gỡ (mục 2, 4.6, 4.8, 4.9).
- Kiến trúc (mục 5): Next.js cho Cổng đọc, React cho Studio, Biên tập và Admin, PWA. Nay là [Chốt], không còn chờ duyệt.
- Ra mắt cuối tháng 5/2027 (chốt 28/12/2026; trước đó ghi tháng 6/2027, rồi cuối tháng 4/2027). Lịch và Diễn đàn thêm ngày 28/12/2026 xem ở `docs/dac-ta-he-thong.md` mục 6.9, 6.10, 10.8 và mockup. Thêm lịch việc frontend theo kế hoạch (mục 8).

---

## 1. Kết luận ngắn

- Frontend gồm **4 khu vực, khoảng 45 màn hình và khung** (bảng ở mục 2; bản cũ ghi khoảng 25 là đếm thiếu): Cổng đọc, Tài khoản, Studio, Biên tập và Admin. Chia làm **hai ứng dụng**: Next.js cho Cổng đọc, React cho phần sau đăng nhập, dùng chung một gói hiển thị khối **[Chốt]** 22/12/2026.
- Bốn thành phần khó nhất:
  1. Khối CASIO
  2. Trình soạn thảo theo khối, có góp ý trên từng đoạn
  3. Hình minh họa có lớp chú thích
  4. Bộ chọn cây chuyên đề
- Phần còn lại (trang đọc, form, bảng quản trị) là giao diện thông thường. Riêng phần tài khoản phức tạp hơn trước vì có hai nhánh đăng ký và hai trường trạng thái.
- Hai máy giả lập đã có đủ lệnh cần cho tạp chí trong hai kho giả lập riêng của An Yênnn (28/12/2026), nhưng **chưa chạy ở địa chỉ thật nào** (M27). Trong lúc chờ, frontend làm trên bản đóng gói chạy tại máy (T1.09).
- Bốn điểm phải làm đúng ở khối CASIO:
  - Cổng nối giả lập không trả lời khi chưa khai báo tên miền, nên trang phải tự đặt thời gian chờ **[Phát hiện]** 15/12.
  - Tên phím trong keylog phải trùng tên phím mà lệnh `highlight` nhận **[Phát hiện]** 15/12.
  - Keylog chỉ ghi phím vật lý, SHIFT là một bước riêng (P4).
  - Hai máy đang xuất keylog khác định dạng; lệnh `keylog` mới phải đưa cả hai về một định dạng (P2).

---

## 2. Bản đồ màn hình

| Khu vực | Màn hình | Ai dùng | Thiết bị |
|---|---|---|---|
| **Cổng đọc** (Next.js) | Trang chủ (có bài nổi bật được ghim), trang môn, trang lớp, trang chuyên đề, trang bài, trang tác giả, Cộng đồng tác giả, tìm kiếm, lưu trữ theo tháng, bài đã lưu, bản In/PDF, trang "Bài đã được gỡ", trang hướng dẫn cài ứng dụng trên iPhone | Mọi người, không cần đăng nhập | Điện thoại, máy tính bảng, máy tính **[Chốt]** |
| **Tài khoản** | Đăng ký hai nhánh (Nhận tin, Viết bài), đăng nhập, quên mật khẩu, đặt lại mật khẩu, hồ sơ, nâng lên tác giả, đổi môn và lớp quan tâm, đổi mật khẩu, xoá tài khoản, thông báo trong web | Giáo viên nhận tin, giáo viên tác giả, nhân viên | Mọi thiết bị **[Đề xuất]** |
| **Studio** (React) | Bài của tôi (lọc theo trạng thái), trình soạn thảo, khung giả lập, khung hình minh họa, kho ảnh bìa, bảng thông tin bài, xem trước, kiểm tra trước khi gửi | Giáo viên đã xin quyền viết bài, BTV, Admin | Máy tính và máy tính bảng nằm ngang. Trên điện thoại chỉ xem Bài của tôi và đọc góp ý **[Chốt]** |
| **Biên tập và Admin** (React) | Hàng chờ bài (xem trước, so sánh bản cũ, góp ý theo đoạn, ghim bài nổi bật), hàng chờ bình luận, hàng chờ tài khoản, người dùng, danh mục (cây chuyên đề), kho ảnh bìa, thư viện hình, báo cáo, nhật ký, cài đặt, ngày nghỉ lễ, từ cấm, phiên bản điều khoản | BTV (một phần, đặc tả 8.3), Admin | Máy tính **[Đề xuất]** |

So với bản cũ, các màn hình thêm đều xuất phát từ chức năng đã chốt trong đặc tả: TK-01 đến TK-03, TK-06, TK-09, TK-10 (tài khoản); CD-01 (ghim bài), CD-03 (bài đã gỡ), CD-10 (cài PWA); AD-10 đến AD-12. Cách gộp chúng thành màn hình là đề xuất. Đặc tả mục 1.3 chưa có các màn hình này (xem mục 6).

**Thanh đầu trang** **[Chốt]**: logo · Toán · Vật lý · Hóa học · Sinh học · KHTN · Khác · Lớp · Tìm kiếm · Đăng ký · Đăng nhập. Ngày 27/12/2026 bỏ mục Chuyên đề: chuyên đề chọn trong khung lọc sau khi chọn môn và lớp.

**[Chốt]** 27/12/2026 cùng giao diện:
- Trên điện thoại, các mục môn và Lớp gộp vào nút "Chủ đề"; Tìm kiếm và Đăng nhập vẫn hiện.
- Khi đã đăng nhập, Đăng ký và Đăng nhập thay bằng nút thông báo và menu tài khoản. Giáo viên nhận tin thấy mục "Đăng ký viết bài" (TK-03) thay cho "Bài của tôi", vì quyền viết bài "Chưa xin" thì chưa tạo được bài (ST-01).

---

## 3. Hệ thống thiết kế

**[Chốt]** Giao diện theo bản "Xanh navy" của `docs/mockup/` (bố cục chốt 27/12/2026, bộ màu chốt 29/12/2026). Danh sách màn hình đã chốt, màn hình còn thiếu và các quy tắc vẫn là đề xuất ở đặc tả mục 10.8. Khi lập trình, lấy cỡ chữ, khoảng cách, góc bo và chuyển động từ mockup.

### 3.1 Font [Chốt]

| Vai trò | Font | Cỡ chữ |
|---|---|---|
| Tiêu đề | Noto Serif Display 700 | Tên bài 56px (điện thoại 34px), giãn dòng 1,08; tiêu đề phần 31px |
| Thân bài | Merriweather 400 | 17px, giãn dòng 1,85, cột 640px |
| Giao diện, nhãn | Plus Jakarta Sans | Nhãn chuyên mục 12px, đậm 700, chữ thường, chấm tròn màu môn đứng trước |

Hai font này thay Noto Serif Display, Merriweather, Plus Jakarta Sans từ 27/12/2026, khi An Yênnn chốt giao diện.

Bản In/PDF giữ nguyên các font này. Tệp xuất docx, xlsx, pptx (ví dụ báo cáo Excel) dùng Arial.

- **[Phát hiện]** Trên npm, hai gói `@fontsource/bricolage-grotesque` và `@fontsource/be-vietnam-pro` đều có giấy phép OFL-1.1 và có bộ chữ tiếng Việt ở đủ các độ đậm (kiểm tra 27/12/2026, bản 6.0.1).
- **[Đề xuất]** Đặt tệp font trên máy chủ công ty, không tải từ Google Fonts. Chỉ nạp bộ chữ Latin và tiếng Việt, và chỉ các độ đậm thật sự dùng. Mỗi độ đậm là một tệp riêng, nạp thừa thì trang chậm trên điện thoại. Đặc tả đã ghi ý này ở mục 10.3; kế hoạch giao ở T1.01 (tiêu chí: dấu tiếng Việt hiển thị đúng ở cả hai font, mọi độ đậm dùng tới).

### 3.2 Màu [Chốt]

- Bộ màu "Xanh navy" (chốt 29/12/2026, thay "Titan đồng"): chính `#174A8B`, mảng đậm `#102A50`, vàng `#D6AD60` (không dùng cho chữ trên nền sáng), nền mọi trang `#F5F7FA`, bề mặt `#FFFFFF`, chữ `#263445`.
- Đỏ logo `#EE2E24` không dùng cho chữ cỡ thường (chỉ đạt 4,16:1 trên nền trắng).
- Màu môn (chốt 27/12/2026): Toán `#264B85`, Vật lý `#715AAF`, Hóa học `#AE4677`, Sinh học `#4D6715`, KHTN `#007781`, Khác `#544C44`. Chỉ dùng cho nhãn môn, khung ảnh trong kho và biểu đồ báo cáo. Đều đạt AA trên nền trắng và nền titan. **Luôn kèm tên môn bằng chữ**: Sinh học và KHTN khá gần nhau trên biểu đồ.
- **Chế độ tối làm sau khi ra mắt.** Khi ra mắt chỉ có giao diện sáng.

**[Đề xuất]** Khai báo toàn bộ màu thành biến CSS ngay từ đầu, kể cả bộ màu tối (nhấn đề xuất `#D6AD60`, chưa chốt). Khi làm chế độ tối chỉ cần thêm giá trị, không phải sửa từng trang. Đặc tả 10.6 và kế hoạch T1.01 đã nhận đề xuất này. Chế độ tối vẫn cần bản logo cho nền tối (M3), An Yênnn sẽ gửi sau.

### 3.3 Bố cục trang bài

- **[Chốt]** Ba cột theo kiểu Quanta:
  - Trái: tác giả, trường, tỉnh, môn, khối dạy, thẻ, tên phần mềm (bài Ứng dụng phần mềm), nút In/PDF.
  - Giữa: thân bài.
  - Phải: mục lục, khối Cùng chuyên đề.
  - Đầu bài có số lượt xem, bình luận, lượt thích; cột trái có ảnh tác giả, không có thì ảnh mặc định (chốt 27/12/2026).
- **[Chốt]** 22/12/2026: tên, trường, tỉnh ở cột trái là **bản chụp lúc xuất bản**, không phải hồ sơ hiện tại. Trang tác giả mới hiện hồ sơ hiện tại (kiểm thử 31). Frontend lấy hai nguồn khác nhau cho hai trang này.
- **[Chốt]** Không bao giờ hiện số điện thoại, email của tác giả. Cấp học không hiện công khai.
- **[Chốt]** 27/12/2026: trên điện thoại gộp thành một cột, khối Cùng chuyên đề nằm ngay sau bài.

### 3.4 Mẫu bài theo thể loại [Chốt]

| Thể loại | Bố cục | Phần Các bước thực hiện |
|---|---|---|
| Hướng dẫn giải bằng CASIO | Đề bài hoặc tình huống dạy học · Mục tiêu dùng trong bài dạy · Các bước thực hiện · Ví dụ áp dụng vào một chuyên đề · Lưu ý khi dùng trên lớp | Khối CASIO |
| Ứng dụng phần mềm | Như trên. Không có phần giới thiệu phần mềm | Ảnh chụp hoặc video |
| Kinh nghiệm dạy học | Bối cảnh · Cách làm · Kết quả · Bài học rút ra | – |
| Đề và lời giải | Thông tin đề · Đề bài · Đáp án · Lời giải chi tiết (có thể kèm khối CASIO) · Nhận xét đề (độ khó, câu phân loại, lỗi học sinh hay mắc) | – |

**[Chốt]** ngày 16/12/2026: bảng thông tin bài có ô "Phần mềm" (tên, phiên bản, không bắt buộc khi gửi duyệt), chỉ hiện khi thể loại là Ứng dụng phần mềm. Trang bài hiện tên phần mềm ở cột trái, cạnh thẻ.

**[Đề xuất]** (đặc tả ST-02 ghi là đề xuất)
- Khi giáo viên chọn thể loại, Studio chèn sẵn các tiêu đề phần của mẫu, kèm dòng gợi ý mờ. Giáo viên xoá được dòng gợi ý.
- Đổi thể loại khi đã có nội dung thì hỏi lại trước khi thay mẫu, không tự xoá nội dung.

---

## 4. Các thành phần khó, xếp theo rủi ro

### 4.1 Khối CASIO

**Đã chốt**
- Giả lập là sản phẩm riêng của BITEX, nhúng bằng iframe và trao đổi qua `postMessage` (`bridge.js`). Máy giả lập không đi qua máy chủ tạp chí.
- **An Yênnn chốt 28/12/2026: tạp chí dùng hai kho giả lập riêng của An Yênnn, `580vnx` và `880btgplus`, thay cho phương án C (gửi lệnh cho người giữ mã bản gốc).** Lệnh `keylog`, `screenshot` và sự kiện `keylog-changed` viết thẳng trong hai kho đó. Tên miền được phép khai báo lúc đóng gói (`BITEX_EXPORT_ORIGINS`). Khi ra mắt **không có phương án dự phòng**.
- Keylog lưu dạng JSON, không lưu dạng ảnh.
- Bộ hình phím của giả lập **chép về máy chủ tạp chí** để vẽ chuỗi phím trên trang bài và bản In/PDF (CA-04, kiểm thử 24).
- **Chốt 27/12/2026:** bài nhiều bước thì mỗi bước một khối, tự đánh số, bấm thử bước sau dẫn từ bước 1; phát lại chuỗi phím theo ba mức dữ liệu của bài (đặc tả CA-02, CA-04, CA-05); bài nổi bật có khối CASIO thì máy ở trang chủ chạy chuỗi phím đó.
- Thiếu phím khi "Bấm thử" (16/12/2026): trang so số phím `highlight` trả về với số phím trong keylog; thiếu thì báo "Một số phím chưa tô được, xem chuỗi phím trong bài" (CA-05, kiểm thử 23).
- Tám phím riêng của máy 880 **giữ tên máy 880** (22/12/2026; đã thêm vào `KEYMAP` 28/12/2026): `ok`, `back`, `settings`, `variable`, `function`, `catalog`, `page-up`, `page-down`.

**Còn mở:** M27, địa chỉ đặt hai máy và quyền dùng mã nền. Cần trước 31/3/2027.

**[Phát hiện] Từ việc đọc `bridge.js` của cả hai máy (15/12/2026)**

1. **Cổng im lặng khi chưa khai báo tên miền.**
   - Mã có dòng `if (!allowedOrigins.size) return;`. Meta `bitex-export-origins` của cả hai máy hiện đang rỗng.
   - Trang gửi `hello` sẽ không nhận được trả lời nào, kể cả báo lỗi.
2. **Giả lập mở riêng** (không nằm trong khung nhúng) thì cổng cũng không chạy (`window.parent === window`).
3. **Lệnh `export` hiện có không phải keylog.**
   - Lệnh này trả về `engine.exportData()`, tức dữ liệu tính toán (bảng, thống kê…).
   - Điều này khớp với tài liệu đề xuất: phải viết thêm lệnh `keylog`.
4. **Lệnh `highlight` nhận tên phím theo bộ tên của fx-580VN X**, ví dụ `cursor-left`, `delete`, `equals`.
   - Trên fx-580VN X, tên phím là thuộc tính `data-action` hoặc `data-digit` của bàn phím. Phím nằm ở tầng SHIFT thì tự tô SHIFT trước.
   - Trên fx-880BTG PLUS, máy nhận **cùng bộ tên của 580VN X** rồi đổi sang phím của 880 qua bảng `KEYMAP` (ví dụ `menu` → phím `home`, `equals` → phím `exe`). Ghi chú trong mã nói rõ mục đích: để trang chứa dùng chung một bộ tên cho hai máy.
   - Bảng `KEYMAP` hiện có 56 tên: 46 phím tính toán thường dùng và 10 chữ số. **Tên không có trong bảng bị bỏ qua, không báo lỗi.** Số phím tô được trả về trong kết quả.
   - Cả hai máy: người dùng bấm đúng phím đang sáng thì chuyển sang phím kế tiếp; tên phím chỉ chấp nhận chữ thường, số và dấu gạch ngang.
5. **Lệnh `hello` trả về** `model` và `features`. Máy 880BTG PLUS trả thêm `version` và `keys: 'fx580'` (cho biết dùng bộ tên phím của 580). Có thể dùng để kiểm tra đúng đời máy trước khi chèn khối.

**Phát hiện ngày 22/12/2026 (kế hoạch mục 2, đã đưa vào đặc tả CA-07)**

| # | Phát hiện | Ảnh hưởng tới frontend |
|---|---|---|
| P1 | Bản máy 880 gốc trả `X-Frame-Options: DENY` và `frame-ancestors 'none'` nên không nhúng được. Bản trong kho của An Yênnn đóng gói với tên miền được phép thì nhúng được (thử bằng Chromium 28/12/2026, tại máy) | Studio và trang bài làm trên bản đóng gói tại máy cho tới khi hai máy có địa chỉ thật (T6.05) |
| P2 | Keylog hai máy khác định dạng. Máy 580 xuất `calculator`, `mode`, `modifier` và tên phím 580. Máy 880 xuất `model`, `shift`, `app` và tên phím 880 (ví dụ `exe`, `home`) | Frontend chỉ đọc một định dạng (CA-07). Lệnh `keylog` mới của máy 880 phải tự đổi tên trường và tên phím (T1.07) |
| P3 | Máy 880 có 48 phím, 8 phím không có tên nào trong `KEYMAP` dẫn tới | Bộ hình phím và bản vẽ chuỗi phím phải có cả 8 phím này (T3.07: "vẽ đủ mọi phím vật lý của hai máy") |
| P4 | Số `highlight` trả về đếm cả SHIFT tự thêm: tên `asin` cho ra 2 phím | Phép so số phím ở "Bấm thử" chỉ đúng khi keylog ghi phím vật lý, SHIFT là một bước riêng. Cần kiểm thử chuỗi có SHIFT (T4.12) |

Hệ quả: câu "trường `key` dùng bộ tên của fx-580VN X cho cả hai máy" ở bản cũ nay phải hiểu là **bộ tên 580 cộng 8 tên phím 880**. Chi tiết ở mục 6, dòng 7.

**Giao thức đã ghi vào đặc tả (CA-07)**

```
trang → máy: { bitex: 'keylog', id }
máy → trang: { bitex: 'keylog', id, ok: true,
               data: { model, exportedAt,
                       keys: [{ step, key, label, mode, modifier }] } }

trang → máy: { bitex: 'screenshot', id }
máy → trang: { bitex: 'screenshot', id, ok: true,
               data: { mime: 'image/png', width, height, dataUrl } }

máy → trang: { bitex: 'keylog-changed', count }
```

**[Đề xuất] Cách cài đặt phía tạp chí**
- **Mô-đun `casio-bridge`** (T1.09). Gom việc gửi lệnh, chờ trả lời, kiểm tra origin và thời gian chờ vào một mô-đun. Mô-đun này dùng cho Studio, trang bài, và trang thử nghiệm.
  - Thời gian chờ 3 giây cho `hello`. Hết thời gian thì báo "Chưa kết nối được giả lập" và gợi ý tải lại, không treo (CA-01, kiểm thử 22).
  - Bỏ qua mọi tin nhắn không đến từ đúng origin của giả lập.
  - Dùng kết quả `hello` để kiểm tra đúng đời máy trước khi chèn.
- **Keylog trực tiếp trong Studio.** Studio nghe `keylog-changed` để hiện keylog ngay dưới máy, rồi gửi `keylog` khi giáo viên bấm Chèn (CA-01, CA-02).
- **Ảnh màn hình.** Lệnh `screenshot` trả về `dataUrl`. Studio tải ảnh này lên máy chủ thành tệp riêng, không nhúng chuỗi base64 vào nội dung bài.
- **Bấm thử trên trang bài.**
  - Chỉ nạp khung giả lập khi người đọc bấm nút. Mỗi máy nạp hơn 10 tệp mã, nạp sẵn trên mọi bài sẽ rất nặng.
  - Sau khi nạp, gửi `highlight` với chuỗi phím của khối, rồi so số phím như đã chốt.
  - Giả lập không phản hồi: báo như CA-01; chuỗi phím trong bài vẫn đọc được.
- **Bản In/PDF.** Khung giả lập không in được. Bản in thay bằng chuỗi phím vẽ từ bộ hình phím và ảnh màn hình.
- **Bộ hình phím lưu theo phiên bản.** Giả lập đổi hình phím thì chép thêm bộ mới, không ghi đè, để bài cũ hiển thị như lúc được duyệt.
- **[Đề xuất] Kiểm tra trong PWA.** "Bấm thử" vẫn chạy trong PWA vì cùng tên miền đã khai báo, nhưng cần thử trên điện thoại thật khi có tên miền (bản backend mục 3.7).

### 4.2 Trình soạn thảo theo khối

**Yêu cầu đã chốt**
- Thanh chèn khối không có nút Đoạn và Tiêu đề (chốt 27/12/2026); hai loại này vẫn là khối trong nội dung bài.
- Các khối: đoạn văn, tiêu đề, công thức, khối CASIO, ảnh, hình minh họa, video (tải lên tối đa 20MB hoặc YouTube), bảng, hộp ghi nhớ.
- Mẫu bài theo thể loại.
- Lưu nháp tự động.
- Xem trước bài như người đọc.
- Kiểm tra trước khi gửi duyệt: tiêu đề tối đa 120 ký tự, sa-pô tối đa 300 ký tự, cấp học, lớp, môn, ít nhất một chuyên đề, thể loại, ảnh bìa. Ô Phần mềm không bắt buộc.
- Góp ý của Biên tập viên hiện ngay cạnh đoạn được góp ý.
- Biên tập viên so sánh bản sửa với bản cũ.

**[Phát hiện]** Trên npm, `prosemirror-model` và `@tiptap/core` đều có giấy phép MIT.

**[Đề xuất]**
- Dùng ProseMirror, có thể kèm phần lõi của Tiptap.
  - Nội dung lưu dạng JSON có cấu trúc, hợp với khối CASIO vốn lưu JSON.
  - Mỗi khối tùy biến là một "node" riêng.
  - Lược đồ nội dung viết một lần bằng JSON Schema, Go và TypeScript cùng dùng (T3.01, bản backend mục 3.4c).
- Tính năng bình luận và cộng tác của Tiptap là bản trả phí, nên phải tự viết phần góp ý theo đoạn:
  - Mỗi khối có mã định danh cố định.
  - Góp ý gắn vào mã định danh đó, không gắn vào vị trí ký tự.
  - Giáo viên sửa đoạn thì góp ý vẫn bám đúng chỗ.
  - Kế hoạch đặt thử nghiệm riêng trước G3 (T1.11): tách, gộp, kéo, chép dán, hoàn tác mà mã khối không trùng và góp ý vẫn bám đúng khối. Không đạt thì đổi thư viện.
- So sánh phiên bản theo từng khối: khối thêm, khối xoá, khối sửa. Trong khối văn bản thì tô phần chữ thay đổi. Phần tô chữ nằm trong danh sách có thể hoãn sau ra mắt (kế hoạch mục 7).
- Lưu nháp tự động sau khoảng 2 giây ngừng gõ. Hiện trạng thái "Đã lưu" hoặc "Đang lưu"; mất mạng thì giữ tạm trong trình duyệt. Mỗi lần lưu gửi số khóa phiên bản; lệch thì báo "Bài đang được sửa ở nơi khác" (ST-04).
- Phần này phức tạp nhất Studio, nên ước lượng công riêng (rủi ro R4 của kế hoạch).

### 4.3 Công thức toán

- **[Chốt]** Thư viện miễn phí, thao tác tương tự MathType: MathLive để soạn, KaTeX để hiển thị.
- **[Phát hiện]** Trên npm, `mathlive` (0.111.4) và `katex` (0.19.1) đều có giấy phép MIT.
- **[Chốt]** Người đọc sao chép được công thức.
- **[Đề xuất]**
  - Có nút "Sao chép LaTeX" trên mỗi công thức. Nằm trong danh sách có thể hoãn sau ra mắt; người đọc vẫn phải sao chép được công thức.
  - KaTeX hiển thị kèm MathML, nên trình đọc màn hình đọc được công thức.
  - Go không chạy được KaTeX, nên Studio kiểm tra công thức khi xem trước; Next.js dựng KaTeX ở chế độ mặc định, không tin lệnh nguy hiểm (bản backend mục 3.4c).

### 4.4 Hình minh họa có lớp chú thích

**Yêu cầu đã chốt**
- Hình vẽ kiểu sách giáo khoa dạng SVG, mỗi hình có hai kiểu: nét đen trắng và màu phẳng.
- Lớp chú thích kéo thả được: nhãn điểm, đoạn thẳng và nét đứt, mũi tên, kí hiệu góc, số đo, ô chữ có công thức.
- Chú thích bám theo hình khi đổi cỡ.
- Hình gốc không bị thay đổi; mỗi bài lưu lớp chú thích riêng.
- Màu chú thích mặc định là màu nhấn, đổi được sang đen để in.

**[Đề xuất]**
- Tự viết bằng SVG, không vẽ trên canvas, để bản in và PDF sắc nét.
- Chú thích lưu tọa độ tương đối theo khung hình (0 đến 1), nên tự bám theo khi đổi cỡ.
- Ô chữ có công thức dùng `foreignObject` chứa KaTeX. Kế hoạch đặt thử nghiệm in riêng (T1.12): in ra PDF trên Chrome, Safari, Firefox không mất hoặc lệch công thức.

### 4.5 Bộ chọn cây chuyên đề

**Ràng buộc đã chốt** (đặc tả PL-R1 đến PL-R9)
- Một cây duy nhất: Môn → Lớp → Nhóm → Chuyên đề, 281 mục lá.
- Chọn một cấp học, một môn, nhiều lớp thuộc cấp học đã chọn, nhiều chuyên đề.
- KHTN chỉ có lớp 6–9, dùng 4 mạch làm nhóm.
- Vật lý, Hóa học, Sinh học **chỉ** gắn THPT; bài THCS về các nội dung này chọn KHTN. Giao diện và máy chủ đều kiểm tra (kiểm thử 11).
- Vật lý không có tầng Nhóm.
- Tiểu học chỉ có Toán và Khác.
- Môn Khác có chuyên đề do Admin tạo.
- Cây chỉ hiện các nhánh khớp với môn và lớp đã chọn.

**[Đề xuất]**
- Dùng chung một thành phần cho ba nơi: Studio (chọn), Cổng đọc (lọc) và Admin (quản lý) (T2.11).
- Có ô tìm chuyên đề, gõ có dấu hay không dấu đều tìm được.
- Chuyên đề đã chọn hiện thành thẻ phía trên cây, bấm dấu × để bỏ.
- Dùng được bằng bàn phím và trên điện thoại (tiêu chí của T2.11).

**Dùng lại cho chỗ khác [Đề xuất]:** form đăng ký và trang đổi môn, lớp quan tâm (TK-01, TK-09) chọn từ chính danh mục môn, lớp **[Chốt]**. Hai màn hình này chỉ cần tầng Môn và Lớp, nên dùng bản rút gọn của cùng thành phần, không làm bộ chọn riêng.

### 4.6 Bình luận, thích, lưu bài

**Đã chốt**
- Bình luận, thích, lưu bài không cần đăng nhập.
- Bình luận hiện ngay; tối đa 3 bình luận trong 5 phút trên mỗi thiết bị, tối đa 2.000 ký tự. Nội quy Q1–Q5 hiện ở đầu khung bình luận.
- Bẫy chống máy gửi tự động bằng trường ẩn; mã kiểm tra khi gửi dồn dập.
- Thích tính theo thiết bị.
- Đường dẫn chia sẻ mang ID của người đang đăng nhập (An Yênnn yêu cầu 29/12/2026). **[Đề xuất]** Dạng `?gt=<ID>`; trang đọc xong thì bỏ `gt` khỏi thanh địa chỉ (đặc tả CD-09, TK-12).
- Chốt 22/12/2026:
  - **Trả lời bình luận một tầng**, nằm dưới bình luận gốc, cùng giới hạn như bình luận gốc.
  - **Nhãn do hệ thống gắn**, người dùng không sửa được: Tác giả (của chính bài đó), Biên tập viên (cả BTV và Admin), Giáo viên (giáo viên đã đăng nhập khác).
  - Người đã đăng nhập: tên hiển thị điền sẵn họ tên, sửa được.
  - Khách lưu bài chỉ trên trình duyệt đang dùng. Khi đăng nhập, danh sách đó **gộp vào tài khoản** (bỏ trùng) rồi xoá khỏi trình duyệt; đăng xuất thì trình duyệt không giữ danh sách của tài khoản (kiểm thử 32).
  - Tác giả nhận thông báo trong web khi bài có bình luận hoặc trả lời mới.

**[Đề xuất]**
- Frontend tạo một mã định danh thiết bị ngẫu nhiên, lưu trong trình duyệt. Mã này dùng để đếm lượt thích, giới hạn tần suất và chặn thiết bị.
- Trang "Bài đã lưu" ghi rõ cho khách: đổi máy hoặc xoá dữ liệu trình duyệt thì mất danh sách.
- Hiện số ký tự còn lại khi gõ bình luận.
- Nhãn hiển thị bằng chữ kèm màu, không chỉ bằng màu, để người mù màu và bản in vẫn phân biệt được.

### 4.7 Sao chép và In/PDF

**[Chốt]**
- Website không chặn sao chép bằng kỹ thuật: không chặn bôi đen, chuột phải hay Ctrl+C.
- Điều khoản bản quyền giữ nguyên: bài đã xuất bản thuộc BITEX, người đọc chỉ chia sẻ đường dẫn (CD-09).
- Chân trang có dòng "Bài đã xuất bản thuộc BITEX."; bỏ câu nhắc chia sẻ bằng đường dẫn (chốt 27/12/2026).
- Vẫn có In/PDF, sao chép công thức. Không có nút tải keylog và ảnh màn hình, kể cả ở Studio (chốt 27/12/2026).

**[Đề xuất]** Bản in dùng CSS riêng cho chế độ in:
- Ẩn thanh đầu, cột phải, bình luận và nút bấm.
- Giữ font web.
- Khối CASIO in chuỗi phím và ảnh màn hình.
- Cuối trang in ghi đường dẫn bài và dòng bản quyền.

### 4.8 Tài khoản hai nhánh và hai trạng thái

Đây là phần mới so với bản cũ. Giao diện không khó, nhưng nhiều trường hợp nên dễ hiện sai nút.

**Đã chốt** (21–22/12/2026, đặc tả mục 5.1, TK-01 đến TK-10)
- Form đăng ký có **hai nhánh**:
  - **Nhận tin:** họ tên, số điện thoại, email, mật khẩu, môn và lớp quan tâm. Không có ô đồng ý điều khoản. Dùng ngay, không cần duyệt (kiểm thử 2).
  - **Viết bài:** thêm trường, tỉnh thành (34 đơn vị theo `References/danh-sach-34-tinh-thanh.md`), khối dạy, môn, và **bắt buộc** đánh dấu đồng ý điều khoản (kiểm thử 3). Môn, lớp quan tâm không bắt buộc.
  - Cả hai nhánh nhắc kiểm tra kỹ email, vì đây là cách duy nhất lấy lại mật khẩu.
- **Cấp học tự điền từ khối dạy**, giáo viên không nhập riêng.
- Giáo viên nhận tin **nâng lên tác giả ngay trên tài khoản đó**: bổ sung hồ sơ, đồng ý điều khoản, gửi duyệt.
- Tài khoản có **hai trường trạng thái**:
  - Trạng thái tài khoản (Hoạt động, Tạm khóa, Đã xoá): quyết định có đăng nhập được không.
  - Quyền viết bài (Chưa xin, Chờ duyệt, Đã duyệt, Từ chối): quyết định có tạo bài, gửi duyệt được không.
- Quyền viết bài Chờ duyệt hoặc Từ chối vẫn soạn nháp được, nhưng Gửi duyệt bị từ chối kèm lý do (kiểm thử 4).
- Đổi môn, lớp quan tâm từ trang hồ sơ hoặc từ đường dẫn trong email tuần.
- **Xoá tài khoản** bằng nút trong hồ sơ, nhập lại mật khẩu:
  - Chưa có bài xuất bản và chưa từng xin quyền viết bài: xoá ngay.
  - Còn lại: đề nghị vào hàng chờ Admin; giáo viên huỷ được khi Admin chưa xác nhận; Admin từ chối được kèm lý do (kiểm thử 27).
- Sửa hồ sơ có hiệu lực ngay, không chờ duyệt lại.

**[Đề xuất] Cách làm phía giao diện**
- Hiện nút theo **cặp trạng thái**, không theo một trạng thái. Ví dụ:

| Quyền viết bài | Bài của tôi | Nút Gửi duyệt | Hồ sơ hiện |
|---|---|---|---|
| Chưa xin | Không có; thay bằng "Đăng ký viết bài" | – | Nút "Đăng ký viết bài" |
| Chờ duyệt | Có, soạn nháp được | Mờ, ghi "Tài khoản đang chờ Admin duyệt" | Dòng trạng thái chờ duyệt |
| Từ chối | Có, soạn nháp được | Mờ, ghi lý do từ chối | Lý do và nút "Sửa hồ sơ và gửi lại" |
| Đã duyệt | Có | Bình thường | – |

- Nút "Xoá tài khoản" báo trước cho người dùng biết trường hợp của mình là **xoá ngay** hay **gửi đề nghị**, vì hai trường hợp khác hẳn nhau về hậu quả.
- Trang đổi môn, lớp mở từ email không cần đăng nhập (đường dẫn có chữ ký, hết hạn), như đặc tả TK-09 đề xuất.
- Lời báo khi đăng nhập sai không nói rõ sai số hay sai mật khẩu; quên mật khẩu luôn báo cùng một câu (kiểm thử 8).

### 4.9 Trạng thái bài trong Studio và Cổng đọc

**Đã chốt** (đặc tả mục 5.2, ST-01, ST-10, ST-14, ST-15)
- Sáu trạng thái: Nháp, Chờ duyệt, Cần chỉnh sửa, Từ chối, Đã xuất bản, Đã gỡ.
- Rút bài Chờ duyệt về Nháp khi chưa có BTV đang xem bài (kiểm thử 12).
- Bài Từ chối là trạng thái cuối: không có nút Gửi duyệt, có nút "Chép thành nháp mới" (kiểm thử 30).
- Bài Đã gỡ: tác giả thấy trong Bài của tôi kèm lý do gỡ, không tự sửa. Admin khôi phục được; đường dẫn giữ nguyên (kiểm thử 29).
- Tác giả xoá được bài chưa từng xuất bản. Bài đã từng xuất bản chỉ xoá được bản sửa đang soạn.
- Sửa bài đã xuất bản: người đọc vẫn thấy bản cũ cho tới khi bản sửa được duyệt.
- BTV, Admin ghim bài nổi bật; không ghim thì trang chủ tự lấy bài xuất bản gần nhất.

**[Đề xuất]**
- Bài đã xuất bản có bản sửa thì Bài của tôi hiện cả hai trạng thái trên cùng một dòng (ví dụ "Đã xuất bản · Bản sửa: Chờ duyệt").
- Nút Rút bài kiểm tra lại với máy chủ lúc bấm, vì BTV có thể vừa mở bài; không dựa vào trạng thái đã tải trên trang.
- Trang bài Đã gỡ trả mã 410 và báo "Bài đã được gỡ" (đặc tả CD-03 ghi là đề xuất).
- Đường dẫn bài dạng `/bai/{mã-số}-{tiêu-đề-không-dấu}`; đổi tiêu đề thì chuyển hướng 301 (đặc tả CD-03 ghi là đề xuất).

---

## 5. Kiến trúc frontend

**[Chốt]**
- 22/12/2026: **Next.js phục vụ toàn bộ Cổng đọc**; **React chứa Studio, Biên tập và Admin** (bản backend mục 3.1).
- 16/12/2026: có ứng dụng di động khi ra mắt, làm dạng **ứng dụng web cài được (PWA)** trên chính Next.js và React. Không đưa lên kho ứng dụng, không dùng React Native, không có thông báo đẩy. Phạm vi trên điện thoại: đọc bài, tìm kiếm, lưu bài; với tác giả thêm Bài của tôi và đọc góp ý (CD-10). Desktop làm sau ra mắt.
- Biểu tượng PWA dùng logo BITEX EDU, thu nhỏ từ `assets/brand/bitexedu-logo-goc.png`, không chỉnh logo.
- Chỉ dùng thư viện miễn phí. Kiểm tra giấy phép từng thư viện trước khi đưa vào.

**Vì sao chia như vậy** (đánh giá ban đầu, giữ làm căn cứ)
1. **Cổng đọc cần dựng sẵn HTML trên máy chủ.**
   - Bài được chia sẻ qua Facebook và Zalo, cần ảnh bìa và tiêu đề xem trước.
   - Cần Google tìm thấy bài.
   - Người đọc phần lớn dùng điện thoại; trang dựng sẵn hiện nhanh hơn.
2. **Studio, Biên tập và Admin là ứng dụng một trang** sau phần đăng nhập. Ba khu vực này không cần Google tìm thấy và có nhiều tương tác.

**Mô-đun dùng chung [Đề xuất]**
- **Gói hiển thị khối nội dung**, dùng chung cho trang bài (Next.js), xem trước trong Studio và hàng chờ duyệt (React), để ba nơi hiển thị giống hệt nhau (T3.06). Gói này chứa cả phần vẽ chuỗi phím CASIO.
- `casio-bridge`: kết nối giả lập (mục 4.1, T1.09).
- Bộ chọn cây chuyên đề (mục 4.5, T2.11).
- Lược đồ nội dung bài (JSON Schema): sinh kiểu TypeScript cho cả hai ứng dụng (T3.01).
- Biến màu và font (T1.01).

**Điểm phải làm đúng [Đề xuất]**
- **Không kiểm tra quyền ở Next.js.** Mọi kiểm tra quyền nằm ở Go. Next.js từng có lỗi vượt qua middleware (bản backend mục 3.3), nên chỉ dùng Next.js để dựng trang.
- **Cổng đọc đọc dữ liệu qua API công khai** của Go (P5, T4.06). Dữ liệu tác giả đi qua kiểu "tác giả công khai" chỉ có họ tên, ảnh tác giả, trường, tỉnh, môn, khối dạy, số bài. Có phép quét tự động HTML và JSON công khai để phát hiện số điện thoại, email (kiểm thử 18).
- **Một PWA cho cả tên miền.** Hai ứng dụng nằm dưới cùng tên miền (`/` là Next.js; `/studio`, `/admin` là React theo sơ đồ bản backend mục 3.5). Cần một tệp mô tả ứng dụng (manifest) và một service worker có phạm vi bao cả hai, nếu không màn hình Bài của tôi sẽ mở ra ngoài ứng dụng đã cài.
- **Bộ nhớ đệm ngoại tuyến** chỉ giữ khung giao diện và tệp tĩnh, không lưu Bài của tôi, góp ý hay dữ liệu cá nhân. Không làm đọc bài khi mất mạng ở bản ra mắt.
- **Trang công khai được Cloudflare đệm.** Duyệt hoặc gỡ bài thì máy chủ xoá đệm các trang liên quan. Phía frontend: phần cá nhân hoá (nút đã thích, đã lưu, menu tài khoản) tải sau trên trình duyệt, để trang đệm không chứa dữ liệu của người khác.
- **Lượt đọc** gửi sau khi trang mở được vài giây, không đếm lúc dựng trang (TT-08), vì trang có thể đã nằm trong đệm.

---

## 6. Chỗ chưa thống nhất trong nguồn

| # | Nội dung | Trạng thái |
|---|---|---|
| 1 | Thanh đầu trang thiếu môn Khác, trang lớp, nút Đăng ký | **Đã sửa** ngày 15/12/2026 |
| 2 | Thể loại có 4 loại nhưng mẫu bài chỉ có 3 | **Đã sửa**: 4 thể loại, 3 bố cục |
| 3 | MathLive, KaTeX ghi "chưa kiểm chứng giấy phép" | **Đã sửa**: MIT |
| 4 | Đặc tả `keylog` chưa ràng buộc tên phím trùng với `highlight` | **Đã bổ sung** vào mục 6 tài liệu đề xuất và CA-07 |
| 4a | Tài liệu chưa nói máy 880 chỉ tô được các phím có trong `KEYMAP` | **Đã bổ sung** vào mục 6 ngày 15/12/2026 |
| 5 | Hồ sơ giáo viên: mục 2 của tài liệu đề xuất không có "cấp học" | **Đã sửa** ngày 16/12/2026. Ngày 22/12/2026 chốt thêm: cấp học tự điền từ khối dạy |
| 6 | Từ "Lưu trữ" có hai nghĩa | **Đã sửa** ngày 16/12/2026: trạng thái đổi thành "Đã gỡ" |
| 7 | **Mới.** CA-07 ghi trường `key` dùng "bộ tên phím của fx-580VN X cho cả hai máy", nhưng cũng chốt 8 phím 880 giữ tên máy 880. CA-05 ghi `KEYMAP` có 56 tên | **Đã sửa** 23/12/2026: CA-05, CA-07, mục 6 tài liệu đề xuất và CLAUDE.md ghi rõ bộ tên là tên 580 cộng 8 tên 880; "56 tên" là số hiện tại, thêm 8 tên thì 64 |
| 8 | **Mới.** Đặc tả mục 1.3 (khu vực giao diện) chép từ bản cũ của tệp này, chưa có các màn hình mới ở mục 2 | **Đã sửa** 23/12/2026: đặc tả 1.3 theo mục 2 |
| 9 | Đặc tả 12.3 C2: giao diện dùng "Vật lý", cây chuyên đề và chương trình dùng "Vật lí" | **Đã chốt** 23/12/2026: tên môn là "Vật lý" ở mọi chỗ, kể cả nhánh môn trong bộ chọn cây. Tệp chương trình gốc giữ "Vật lí". Tên chuyên đề cũng đổi theo (ví dụ "Vật lý nhiệt", "Chuyên đề 12.3: Vật lý lượng tử") |
| 10 | **Mới.** Bản backend mục 6 ghi Cổng đọc "gọi thẳng hàm của mô-đun, không cần đi qua HTTP" | Đã ghi nhận ở kế hoạch (P5): với Next.js và Go thì cần API công khai (T4.06). Bản backend mục 6 vẫn còn câu cũ |

---

## 7. Việc còn chờ

**Chờ thông tin**
- M1: đăng ký tên miền `bitexedujournal.com` (tên đã chốt 22/12/2026), hạn đề xuất 08/01/2027. Cần trước khi thử khối CASIO trên tên miền thật và trước khi thử PWA trên điện thoại.
- M27: hai máy giả lập đặt ở địa chỉ nào, xác nhận quyền dùng mã nền (cần trước 31/3/2027).
- M3: bản logo cho nền tối (cần khi làm chế độ tối, sau ra mắt; và cho chân trang nền đậm nếu có).
- M2: ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX.

**Chờ An Yênnn quyết định (từ tài liệu này)**
- Các điểm [Đề xuất] ở mục 4.8, 4.9 và 5. Theo kế hoạch, các điểm [Đề xuất] được duyệt theo từng lô.

---

## 8. Việc frontend trong kế hoạch

Trích từ `docs/Plan.md`, chỉ gồm task có phần giao diện. Ngày theo kế hoạch phiên bản 2 (28/12/2026).

| Giai đoạn | Task | Nội dung |
|---|---|---|
| G1 (28/12/2026 – 22/01/2027) | T1.01 | Biến màu, 2 font tự lưu, các thành phần cơ bản |
| | T1.02, T1.03, T1.04, T1.05 | Mockup trang chủ và trang bài; Studio có khối CASIO; hàng chờ duyệt và Dashboard; An Yênnn duyệt |
| | T1.07, T1.08, T1.09 | Lệnh `keylog`, `screenshot` cho hai máy; `casio-bridge` và trang thử nghiệm |
| | T1.11, T1.12 | Thử nghiệm mã khối và góp ý theo khối; thử nghiệm in |
| | T1.13, T1.14 | Mockup Lịch và Diễn đàn; An Yênnn duyệt |
| G2 (04/01 – 29/01/2027) | T2.07, T2.11 | Hồ sơ, nâng lên tác giả, đổi môn và lớp quan tâm; bộ chọn cây dùng chung |
| G3 (25/01 – 19/03/2027) | T3.01, T3.04 đến T3.12 | Lược đồ nội dung, trình soạn thảo, công thức, gói hiển thị khối, khối CASIO, hình minh họa, ảnh bìa, bảng thông tin bài, Bài của tôi |
| G4 (01/03 – 09/04/2027) | T4.01, T4.07 đến T4.13 | Gửi duyệt và rút bài; trang bài, trang chủ, tác giả, Cộng đồng, tìm kiếm, thông báo, Bấm thử, In/PDF |
| G5 (15/03 – 29/04/2027) | T5.01, T5.03, T5.04, T5.11, T5.13 | Thích, lưu, bình luận, kiểm duyệt, báo cáo, PWA |
| | T5.14 đến T5.20 | Lịch, Diễn đàn, hàng chờ bài Diễn đàn, thông báo trong tài khoản, phần Admin |
| G6 (04/05 – 21/05/2027) | T6.05 | Trên tên miền thật, cả hai máy nhúng được, chèn được khối và bấm thử được |

**Ghi chú**
- Phiên bản 1 của kế hoạch ghi mốc này **rất gấp** với 2–3 người; phiên bản 2 tính cho 4–5 người. Nếu chỉ có 2 người, người làm giao diện đảm nhận luôn luồng giả lập, nên T1.06–T1.09 phải xong trước G3 (kế hoạch mục 5).
- Danh sách có thể hoãn sau ra mắt có hai điểm frontend: tô phần chữ thay đổi khi so sánh (DB-04), nút "Sao chép LaTeX" (CD-03). Việc hoãn cần An Yênnn đồng ý.
- Rủi ro R2: từ 28/12/2026 tạp chí tự giữ hai bản giả lập nên không còn chờ người ngoài phát hành. Rủi ro còn lại: chưa có địa chỉ thật, chưa thử trên Safari, Firefox và điện thoại, và phải tự chép bản sửa lỗi từ bản gốc.
