# BITEXEDU JOURNAL – Phân tích frontend

Ngày 15/12/2026 · Người nhận: An Yênnn · Bản để xem lại

Tài liệu này tổng hợp phân tích phần giao diện (frontend) của BITEXEDU JOURNAL. Nguồn sự thật vẫn là `docs/de-xuat-tong-quan.html`. Nếu hai tài liệu khác nhau, theo tài liệu đề xuất.

**Quy ước ghi nguồn**
- **[Chốt]**: An Yênnn đã trả lời hoặc đã duyệt.
- **[Đề xuất]**: Claude đề xuất, chờ An Yênnn duyệt.
- **[Phát hiện]**: Claude tự kiểm tra và tìm thấy; ghi rõ cách kiểm tra.

**Căn cứ**
- `docs/de-xuat-tong-quan.html` và `docs/intent.md`.
- Mã `bridge.js` đang chạy trên hai máy giả lập, tải về đọc ngày 15/12/2026:
  - fx-580VN X: https://bitex-calculator-beta.netlify.app/bridge.js
  - fx-880BTG PLUS: https://fx880btgplus.netlify.app/bridge.js
- Thông tin giấy phép trên npm (registry.npmjs.org), tra ngày 15/12/2026.

Repo hiện **chưa có mã frontend**. Mọi nội dung về cách cài đặt dưới đây là đề xuất.

---

## 1. Kết luận ngắn

- Frontend gồm **4 khu vực, khoảng 25 màn hình**: Cổng đọc, Tài khoản, Studio, Biên tập và Admin.
- Bốn thành phần khó nhất:
  1. Khối CASIO
  2. Trình soạn thảo theo khối, có góp ý trên từng đoạn
  3. Hình minh họa có lớp chú thích
  4. Bộ chọn cây chuyên đề
- Phần còn lại (trang đọc, form, bảng quản trị) là giao diện thông thường.
- Hai điểm phải xử lý ngay khi lập trình khối CASIO **[Phát hiện]**:
  - Cổng nối giả lập không trả lời khi chưa khai báo tên miền, nên trang phải tự đặt thời gian chờ.
  - Tên phím trong keylog phải trùng tên phím mà lệnh `highlight` nhận.

---

## 2. Bản đồ màn hình

| Khu vực | Màn hình | Ai dùng | Thiết bị |
|---|---|---|---|
| **Cổng đọc** | Trang chủ, trang môn, trang lớp, trang chuyên đề, trang bài, trang tác giả, Cộng đồng tác giả, tìm kiếm, lưu trữ theo tháng, bài đã lưu, bản In/PDF | Mọi người, không cần đăng nhập | Điện thoại, máy tính bảng, máy tính **[Chốt]** |
| **Tài khoản** | Đăng ký (có ô đồng ý điều khoản), đăng nhập, hồ sơ, đổi mật khẩu, thông báo trong web | Giáo viên | Mọi thiết bị **[Đề xuất]** |
| **Studio** | Bài của tôi (lọc theo trạng thái), trình soạn thảo, khung giả lập, khung hình minh họa, kho ảnh bìa, bảng thông tin bài, xem trước, kiểm tra trước khi gửi | Giáo viên | Máy tính và máy tính bảng nằm ngang. Trên điện thoại chỉ xem Bài của tôi và đọc góp ý **[Chốt]** |
| **Biên tập và Admin** | Hàng chờ bài (xem trước, so sánh bản cũ, góp ý theo đoạn), hàng chờ bình luận, hàng chờ tài khoản, người dùng, danh mục (cây chuyên đề), kho ảnh bìa, thư viện hình, báo cáo, nhật ký, cài đặt | Biên tập viên (một phần), Admin | Máy tính **[Đề xuất]** |

**Thanh đầu trang** **[Chốt]**: logo · Toán · Vật lý · Hóa học · Sinh học · KHTN · Khác · Lớp · Chuyên đề · Tìm kiếm · Đăng ký · Đăng nhập.

**[Đề xuất]** Trên điện thoại, các mục môn, Lớp và Chuyên đề gộp vào một nút menu; Tìm kiếm và Đăng nhập vẫn hiện.

---

## 3. Hệ thống thiết kế

### 3.1 Font [Chốt]

| Vai trò | Font | Cỡ chữ |
|---|---|---|
| Tiêu đề | Noto Serif Display 700 | 40px, giãn dòng 1,15 |
| Thân bài | Merriweather 400 | 17px, giãn dòng 1,85, cột 640px |
| Giao diện, nhãn | Plus Jakarta Sans | Nhãn chuyên mục 10px, đậm 800, viết hoa, giãn chữ |

Bản In/PDF giữ nguyên các font này.

- **[Phát hiện]** Trên npm, cả ba gói `@fontsource/noto-serif-display`, `@fontsource/merriweather`, `@fontsource/plus-jakarta-sans` đều có giấy phép OFL-1.1.
- **[Đề xuất]** Đặt tệp font trên máy chủ công ty, không tải từ Google Fonts. Chỉ nạp bộ chữ Latin và tiếng Việt, và chỉ các độ đậm thật sự dùng. Ba font dễ làm trang tải chậm trên điện thoại.

### 3.2 Màu [Chốt]

- Màu nhấn `#C8322A`, chữ `#1A1A1A`.
- Đỏ logo `#EE2E24` không dùng cho chữ cỡ thường (chỉ đạt 4,16:1 trên nền trắng).
- Màu môn: Toán `#1E3A8A`, Vật lý `#6D28D9`, Hóa học `#A16207`, Sinh học `#15803D`, KHTN `#0E7490`, Khác `#4B5563`. Chỉ dùng cho nhãn môn, khung ảnh trong kho và biểu đồ báo cáo.
- **Chế độ tối làm sau khi ra mắt.** Khi ra mắt chỉ có giao diện sáng.

**[Đề xuất]** Khai báo toàn bộ màu thành biến CSS ngay từ đầu, kể cả bộ màu tối (nhấn `#FF7A6E`). Khi làm chế độ tối chỉ cần thêm giá trị, không phải sửa từng trang. Chế độ tối vẫn cần bản logo cho nền tối, An Yênnn sẽ gửi sau.

### 3.3 Bố cục trang bài

- **[Chốt]** Ba cột theo kiểu Quanta:
  - Trái: tác giả, trường, tỉnh, môn, khối dạy, thẻ, nút In/PDF.
  - Giữa: thân bài.
  - Phải: mục lục, bài cùng chuyên đề.
- **[Đề xuất]** Trên điện thoại gộp thành một cột:
  - Thông tin tác giả đưa lên ngay dưới tiêu đề.
  - Mục lục thu gọn thành nút mở.
  - Bài cùng chuyên đề chuyển xuống cuối bài.

### 3.4 Mẫu bài theo thể loại [Chốt]

| Thể loại | Bố cục | Phần Các bước thực hiện |
|---|---|---|
| Hướng dẫn giải bằng CASIO | Đề bài hoặc tình huống dạy học · Mục tiêu dùng trong bài dạy · Các bước thực hiện · Ví dụ áp dụng vào một chuyên đề · Lưu ý khi dùng trên lớp | Khối CASIO |
| Ứng dụng phần mềm | Như trên | Ảnh chụp hoặc video |
| Kinh nghiệm dạy học | Bối cảnh · Cách làm · Kết quả · Bài học rút ra | – |
| Đề và lời giải | Thông tin đề · Đề bài · Đáp án · Lời giải chi tiết (có thể kèm khối CASIO) · Nhận xét đề (độ khó, câu phân loại, lỗi học sinh hay mắc) | – |

**[Đề xuất]**
- Khi giáo viên chọn thể loại, Studio chèn sẵn các tiêu đề phần của mẫu, kèm dòng gợi ý mờ. Giáo viên xoá được dòng gợi ý.
- Đổi thể loại khi đã có nội dung thì hỏi lại trước khi thay mẫu, không tự xoá nội dung.

**[Chốt]** ngày 16/12/2026: bảng thông tin bài có ô "Phần mềm" (tên, phiên bản, không bắt buộc khi gửi duyệt), chỉ hiện khi thể loại là Ứng dụng phần mềm. Trang bài hiện tên phần mềm ở cột trái, cạnh thẻ. Mẫu bài vẫn không có phần giới thiệu phần mềm.

---

## 4. Các thành phần khó, xếp theo rủi ro

### 4.1 Khối CASIO

**Đã chốt**
- Giả lập là sản phẩm riêng của BITEX, nhúng bằng iframe và trao đổi qua `postMessage` (`bridge.js`).
- Phương án C: phía tạp chí viết lệnh `keylog`, `screenshot` và sự kiện `keylog-changed`, gửi người giữ mã đưa vào.
- Keylog lưu dạng JSON, không lưu dạng ảnh.
- Bộ hình phím của giả lập **chép về máy chủ tạp chí** để vẽ chuỗi phím trên trang bài và bản In/PDF.

**[Phát hiện] Từ việc đọc `bridge.js` của cả hai máy**

1. **Cổng im lặng khi chưa khai báo tên miền.**
   - Mã có dòng `if (!allowedOrigins.size) return;`. Meta `bitex-export-origins` của cả hai máy hiện đang rỗng.
   - Trang gửi `hello` sẽ không nhận được trả lời nào, kể cả báo lỗi.
2. **Giả lập mở riêng** (không nằm trong khung nhúng) thì cổng cũng không chạy (`window.parent === window`).
3. **Lệnh `export` hiện có không phải keylog.**
   - Lệnh này trả về `engine.exportData()`, tức dữ liệu tính toán (bảng, thống kê…).
   - Điều này khớp với tài liệu đề xuất: phải viết thêm lệnh `keylog`.
4. **Lệnh `highlight` nhận tên phím theo bộ tên của fx-580VN X**, ví dụ `cursor-left`, `delete`, `equals`.
   - Trên fx-580VN X, tên phím là thuộc tính `data-action` hoặc `data-digit` của bàn phím. Phím nằm ở tầng SHIFT thì tự tô SHIFT trước.
   - Trên fx-880BTG PLUS, máy dùng **cùng bộ tên của 580VN X** rồi đổi sang phím của 880 qua bảng `KEYMAP` (ví dụ `menu` → phím `home`, `equals` → phím `exe`). Ghi chú trong mã nói rõ mục đích: để trang chứa dùng chung một bộ tên cho hai máy.
   - Bảng `KEYMAP` hiện có 56 tên: 46 phím tính toán thường dùng và 10 chữ số. **Tên không có trong bảng bị bỏ qua, không báo lỗi.** Số phím tô được trả về trong kết quả.
   - Cả hai máy: người dùng bấm đúng phím đang sáng thì chuyển sang phím kế tiếp; tên phím chỉ chấp nhận chữ thường, số và dấu gạch ngang.
5. **Lệnh `hello` trả về** `model` và `features`. Máy 880BTG PLUS trả thêm `version` và `keys: 'fx580'` (cho biết dùng bộ tên phím của 580). Có thể dùng để kiểm tra đúng đời máy trước khi chèn khối.

**[Đề xuất] Cách cài đặt phía tạp chí**
- **Thời gian chờ.** Mọi lệnh gửi giả lập có thời gian chờ, ví dụ 3 giây cho `hello`. Hết thời gian thì báo "Chưa kết nối được giả lập" và gợi ý tải lại.
- **Tên phím trong keylog.** Trường `key` phải dùng đúng tên phím mà `highlight` nhận, tức **bộ tên của fx-580VN X cho cả hai máy**. Ràng buộc này đã ghi vào mục 6 của tài liệu đề xuất. Nếu không, nút "Bấm thử" không tô đúng phím.
- **Phím 880BTG PLUS chưa có trong bảng chuyển đổi.** Bài dùng máy 880 có thể có phím không nằm trong `KEYMAP`, khi đó "Bấm thử" bỏ qua phím đó và hướng dẫn bị thiếu bước. **[Chốt]** ngày 16/12/2026:
  - Trang so sánh số phím tô được (máy trả về) với số phím trong keylog. Thiếu thì báo người đọc "Một số phím chưa tô được, xem chuỗi phím trong bài".
  - Khi viết bản bổ sung (phương án C), kèm danh sách phím 880 còn thiếu trong `KEYMAP` để người giữ mã bổ sung.
- **Ảnh màn hình.** Lệnh `screenshot` trả về `dataUrl`. Studio tải ảnh này lên máy chủ thành tệp riêng, không nhúng chuỗi base64 vào nội dung bài.
- **Bấm thử trên trang bài.**
  - Chỉ nạp khung giả lập khi người đọc bấm nút. Mỗi máy nạp hơn 10 tệp mã, nạp sẵn trên mọi bài sẽ rất nặng.
  - Sau khi nạp, gửi `highlight` với chuỗi phím của khối.
- **Bản In/PDF.** Khung giả lập không in được. Bản in thay bằng chuỗi phím vẽ từ bộ hình phím và ảnh màn hình.
- **Mô-đun riêng `casio-bridge`.** Gom việc gửi lệnh, chờ trả lời, kiểm tra origin và thời gian chờ vào một mô-đun. Mô-đun này cũng dùng cho trang thử nghiệm gửi kèm người giữ mã giả lập.

### 4.2 Trình soạn thảo theo khối

**Yêu cầu đã chốt**
- Các khối: đoạn văn, tiêu đề, công thức, khối CASIO, ảnh, hình minh họa, video, bảng, hộp ghi nhớ.
- Mẫu bài theo thể loại.
- Lưu nháp tự động.
- Xem trước bài như người đọc.
- Kiểm tra trước khi gửi duyệt: tiêu đề tối đa 120 ký tự, sa-pô tối đa 300 ký tự, cấp học, lớp, môn, ít nhất một chuyên đề, thể loại, ảnh bìa.
- Góp ý của Biên tập viên hiện ngay cạnh đoạn được góp ý.
- Biên tập viên so sánh bản sửa với bản cũ.

**[Phát hiện]** Trên npm, `prosemirror-model` và `@tiptap/core` đều có giấy phép MIT.

**[Đề xuất]**
- Dùng ProseMirror, có thể kèm phần lõi của Tiptap.
  - Nội dung lưu dạng JSON có cấu trúc, hợp với khối CASIO vốn lưu JSON.
  - Mỗi khối tùy biến là một "node" riêng.
- Tính năng bình luận và cộng tác của Tiptap là bản trả phí, nên phải tự viết phần góp ý theo đoạn:
  - Mỗi khối có mã định danh cố định.
  - Góp ý gắn vào mã định danh đó, không gắn vào vị trí ký tự.
  - Giáo viên sửa đoạn thì góp ý vẫn bám đúng chỗ.
- So sánh phiên bản theo từng khối: khối thêm, khối xoá, khối sửa. Trong khối văn bản thì tô phần chữ thay đổi.
- Lưu nháp tự động sau khoảng 2 giây ngừng gõ. Hiện trạng thái "Đã lưu" hoặc "Đang lưu"; mất mạng thì giữ tạm trong trình duyệt.
- Phần này phức tạp nhất Studio, nên ước lượng công riêng.

### 4.3 Công thức toán

- **[Chốt]** Thư viện miễn phí, thao tác tương tự MathType: MathLive để soạn, KaTeX để hiển thị.
- **[Phát hiện]** Trên npm, `mathlive` (0.111.4) và `katex` (0.19.1) đều có giấy phép MIT. Tài liệu đề xuất đã bỏ ghi chú "chưa kiểm chứng giấy phép".
- **[Chốt]** Người đọc sao chép được công thức.
- **[Đề xuất]**
  - Có nút "Sao chép LaTeX" trên mỗi công thức.
  - KaTeX hiển thị kèm MathML, nên trình đọc màn hình đọc được công thức.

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
- Ô chữ có công thức dùng `foreignObject` chứa KaTeX. Cần thử kỹ khi in trên các trình duyệt.

### 4.5 Bộ chọn cây chuyên đề

**Ràng buộc đã chốt**
- Một cây duy nhất: Môn → Lớp → Nhóm → Chuyên đề, 281 mục lá.
- Chọn một môn, nhiều lớp, nhiều chuyên đề.
- KHTN chỉ có lớp 6–9, dùng 4 mạch làm nhóm.
- Vật lí không có tầng Nhóm.
- Tiểu học chỉ có Toán và Khác.
- Môn Khác có chuyên đề do Admin tạo.
- Cây chỉ hiện các nhánh khớp với môn và lớp đã chọn.

**[Đề xuất]**
- Dùng chung một thành phần cho ba nơi: Studio (chọn), Cổng đọc (lọc) và Admin (quản lý).
- Có ô tìm chuyên đề, gõ có dấu hay không dấu đều tìm được.
- Chuyên đề đã chọn hiện thành thẻ phía trên cây, bấm dấu × để bỏ.

### 4.6 Bình luận, thích, lưu bài của khách

**Đã chốt**
- Bình luận, thích, lưu bài không cần đăng nhập.
- Bình luận hiện ngay; tối đa 3 bình luận trong 5 phút trên mỗi thiết bị, tối đa 2.000 ký tự.
- Bẫy chống máy gửi tự động bằng trường ẩn.
- Thích tính theo thiết bị.
- Khách lưu bài chỉ lưu trên trình duyệt đang dùng.

**[Đề xuất]**
- Frontend tạo một mã định danh thiết bị ngẫu nhiên, lưu trong trình duyệt. Mã này dùng để đếm lượt thích, giới hạn tần suất và chặn thiết bị.
- Trang "Bài đã lưu" ghi rõ cho khách: đổi máy hoặc xoá dữ liệu trình duyệt thì mất danh sách.
- Hiện số ký tự còn lại khi gõ bình luận.

### 4.7 Sao chép và In/PDF

**[Chốt]**
- Website không chặn sao chép bằng kỹ thuật: không chặn bôi đen, chuột phải hay Ctrl+C.
- Điều khoản bản quyền giữ nguyên: bài đã xuất bản thuộc BITEX, người đọc chỉ chia sẻ đường dẫn.
- Cuối bài hiển thị dòng nhắc bản quyền.
- Vẫn có In/PDF, tải keylog và ảnh màn hình, sao chép công thức.

**[Đề xuất]** Bản in dùng CSS riêng cho chế độ in:
- Ẩn thanh đầu, cột phải, bình luận và nút bấm.
- Giữ font web.
- Khối CASIO in chuỗi phím và ảnh màn hình.
- Cuối trang in ghi đường dẫn bài và dòng bản quyền.

---

## 5. Kiến trúc frontend [Đề xuất]

Tài liệu đề xuất ghi "Công nghệ: chốt sau khi IT cung cấp thông tin máy chủ". Mục này chỉ nêu tiêu chí, chưa chọn framework.

**Cập nhật 16/12/2026:** An Yênnn đưa ra React (Admin) và Next.js (Landing). Đánh giá ở `docs/phan-tich-backend.md` mục 3: đề xuất Next.js phục vụ **toàn bộ Cổng đọc**, React chứa cả Studio, Biên tập và Admin, hai bên dùng chung một gói hiển thị khối. Như vậy tiêu chí 1–4 dưới đây vẫn đáp ứng, chỉ khác là dùng hai ứng dụng thay vì một framework.

**Chốt 16/12/2026:** có ứng dụng di động khi ra mắt, làm dạng ứng dụng web cài được (PWA) trên chính Next.js và React, không đưa lên kho ứng dụng, không dùng React Native (cách làm ở `docs/phan-tich-backend.md` mục 3.7). Desktop sau ra mắt.

1. **Cổng đọc cần dựng sẵn HTML trên máy chủ (SSR) hoặc tạo trang tĩnh.** Lý do:
   - Bài được chia sẻ qua Facebook và Zalo, cần ảnh bìa và tiêu đề xem trước.
   - Cần Google tìm thấy bài.
   - Người đọc phần lớn dùng điện thoại; trang dựng sẵn hiện nhanh hơn.
2. **Studio và Admin có thể là ứng dụng một trang (SPA)** sau phần đăng nhập. Hai khu vực này không cần Google tìm thấy và có nhiều tương tác.
3. **Một framework hỗ trợ cả hai chế độ** thì giữ được một bộ mã và một hệ thống thiết kế dùng chung.
4. **Tách các mô-đun dùng chung:**
   - `casio-bridge`: kết nối giả lập (mục 4.1).
   - Bộ chọn cây chuyên đề (mục 4.5).
   - Bộ hiển thị khối nội dung: dùng chung cho trang bài, xem trước trong Studio và hàng chờ duyệt, để ba nơi hiển thị giống hệt nhau.
5. **Chỉ dùng thư viện miễn phí** **[Chốt]**. Kiểm tra giấy phép từng thư viện trước khi đưa vào.

---

## 6. Chỗ chưa thống nhất trong nguồn

| # | Nội dung | Trạng thái |
|---|---|---|
| 1 | Thanh đầu trang thiếu môn Khác, trang lớp, nút Đăng ký | **Đã sửa** ngày 15/12/2026 |
| 2 | Thể loại có 4 loại nhưng mẫu bài chỉ có 3 | **Đã sửa**: 4 thể loại, 3 bố cục |
| 3 | MathLive, KaTeX ghi "chưa kiểm chứng giấy phép" | **Đã sửa**: MIT |
| 4 | Đặc tả `keylog` chưa ràng buộc tên phím trùng với `highlight` | **Đã bổ sung** vào mục 6 tài liệu đề xuất. Đã ghi rõ cả hai máy dùng bộ tên của fx-580VN X |
| 4a | CLAUDE.md và tài liệu đề xuất ghi "hai máy có lệnh `hello`, `export`, `highlight`" nhưng chưa nói máy 880 chỉ tô được các phím có trong `KEYMAP` | **Đã bổ sung** vào mục 6 ngày 15/12/2026 |
| 5 | Hồ sơ giáo viên: mục 2 của tài liệu đề xuất không có "cấp học"; mục 4 và intent.md thì có | **Đã sửa** ngày 16/12/2026: thêm "cấp học" vào mục 2 |
| 6 | Từ "Lưu trữ" có hai nghĩa: lưu trữ theo tháng ở Cổng đọc, và trạng thái bài bị Admin gỡ | **Đã sửa** ngày 16/12/2026: trạng thái đổi thành "Đã gỡ" |

---

## 7. Việc còn chờ

**Chờ thông tin từ An Yênnn**
- Tên miền đã chốt là `bitexedujournal.com` (22/12/2026), còn phải đăng ký; người giữ mã khai báo vào `bitex-export-origins` của cả hai máy.
- Bản logo cho nền tối (cần khi làm chế độ tối).

**Chờ An Yênnn duyệt (đề xuất trong tài liệu này)**
- Kiến trúc frontend (mục 5), sau khi IT cung cấp thông tin máy chủ.

**Bước tiếp theo đã thống nhất**
- Làm mockup tương tác: trang chủ, trang bài, Studio có khối CASIO, hàng chờ duyệt, Dashboard.
- Viết bản bổ sung cổng kết nối (phương án C) cho cả hai máy, kèm trang thử nghiệm.
