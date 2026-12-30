# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tình trạng dự án

**BITEXEDU JOURNAL** (tên chính thức; tên thư mục repo vẫn là BITEX-Journal) là tạp chí trực tuyến để giáo viên viết và chia sẻ bài về ứng dụng máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học. Dự án đang ở **giai đoạn 1: đề xuất**. Repo **chưa có mã nguồn**, nên chưa có lệnh build, lint hay test. Mockup tương tác đã được chốt giao diện 27/12/2026; bước tiếp theo theo `docs/Plan.md` (G1).

Người phụ trách sản phẩm là **An Yênnn**. Luôn xưng hô bằng tên này và trả lời bằng tiếng Việt.

## Cấu trúc

- `docs/phan-tich-frontend.md`, `docs/phan-tich-backend.md`: bản phân tích frontend và backend để An Yênnn xem lại; nếu khác tài liệu đề xuất thì theo tài liệu đề xuất.
- `docs/dac-ta-he-thong.md`: đặc tả hệ thống (Spec) tổng hợp từ các tài liệu trên: chức năng có mã (CD, TK, ST, CA, PL, DB, TT, AD, TB, QT), máy trạng thái, dữ liệu, quyền, câu hỏi mở M1–M34, kiểm thử chấp nhận. Nếu khác tài liệu đề xuất thì theo tài liệu đề xuất. Khi một câu hỏi được chốt, cập nhật cả tệp này.
- `ARCHITECTURE.md`: kiến trúc hệ thống (tổng thể, module, bảng, API, phân quyền, 5 rủi ro), tổng hợp từ các tài liệu trong `docs/`. Tám nhóm A1–A8 ở mục 4 đã chốt 24/12/2026. Trong tệp này và sơ đồ: Workspace là ứng dụng React sau đăng nhập, Staff là Biên tập viên (An Yênnn chốt 23/12/2026).
- `docs/so-do-kien-truc.excalidraw`: sơ đồ kiến trúc; `docs/so-do-kien-truc.png` xuất từ tệp này, sửa sơ đồ thì xuất lại ảnh.
- `docs/Plan.md`: kế hoạch thực hiện (phiên bản 1 An Yênnn duyệt 23/12/2026; **phiên bản 2 ngày 28/12/2026 chờ duyệt**, thay đổi ở mục 11; không gồm các điểm [Đề xuất] trong đặc tả): giai đoạn G0–G7, task mã `Tx.yy`, thứ tự, tiêu chí hoàn thành, bốn mốc kiểm tra tiến độ. K1–K9 đã trả lời 22/12/2026 (mục 9). Mốc ngày tính lùi từ cuối tháng 5/2027 (ra mắt 25–28/5).
- `ROADMAP.md`: bảng việc, nơi duy nhất ghi trạng thái 97 task của kế hoạch (⬜ chưa làm, 🟨 đang làm, 🟩 xong, 🟪 thiếu, 🟥 kẹt). **Bắt đầu một task thì đổi sang 🟨 và đẩy lên ngay; xong, thiếu hay kẹt thì đổi tiếp**, kèm bảng Tiến độ. Cách cập nhật ở mục 5 của tệp.
- `docs/mockup/`: mockup tương tác (5 màn hình của T1.01–T1.04 và các màn hình thành viên thêm 27/12/2026), **An Yênnn chốt giao diện (bố cục) ngày 27/12/2026 và chọn bộ màu Xanh navy làm bản chính ngày 29/12/2026** (T1.05; phạm vi chốt, phần còn thiếu và các quy tắc vẫn là đề xuất ở đặc tả 10.8). HTML, CSS, JS thuần, mở `index.html` là chạy. Mục "Ghi chú thiết kế" (biến `GHICHU` trong `data.js`) tách phần đã chốt và phần đề xuất. Tên, trường, số liệu là ví dụ. Từ 28/12/2026 bản Titan đồng dùng hai máy giả lập mới, dữ liệu ở `gl.js` và `assets/gl/580`, `assets/gl/880` (`key` lấy từ lệnh `keylog`, ảnh từ lệnh `screenshot`, mỗi máy một chuỗi mẫu); đây là ảnh chụp sẵn, không có mã giả lập, vì repo này công khai còn hai kho giả lập là riêng tư. Bốn bản màu còn lại giữ `assets/fx580.webp`, `assets/lcd`. Có sáu phiên bản giao diện đổi ở thanh trên cùng. **"Xanh navy"** (mở mặc định, **bản chính, An Yênnn chọn 29/12/2026 thay Titan đồng**; sáu mã màu `#174A8B`, `#102A50`, `#D6AD60`, `#F5F7FA`, `#FFFFFF`, `#263445`) là Titan đồng đổi màu: `data-sac=dong` kèm `data-bo=navy`, màu ở `navy.css`, hình môn ở `assets/mon/navy`; sửa Titan đồng thì bản này đổi theo, màu ghi cứng mới phải thêm vào `navy.css`. Năm bản còn lại: **"Titan đồng"** (`?mau=dong`; An Yênnn chọn 26/12/2026, thay bằng Xanh navy 29/12/2026: titan ấm `#EFEEEB`, đồng `#99532A`, nâu sâu `#4A3226`, chữ `#2E2C2A`) và "Titan ngọc" (`?mau=ngoc`; đề xuất 26/12/2026 theo yêu cầu màu tối giản, sang trọng, công nghệ hơn: titan `#ECEFEF`, xanh ngọc `#00695C`, ngọc sâu `#0B4A42`, chữ `#243033`), cả hai giữ bố cục của Cam tươi (Titan ngọc giữ cả font), chỉ đổi màu qua `sac.css` và hình 3D ở `assets/mon/ngoc`, `assets/mon/dong`; **"Cam tươi"** (`?mau=cam`; đề xuất 26/12/2026: cam `#FF6A2B`, xanh lục đậm `#0F4F35`, bạc hà `#C9EEDB`, vàng `#FFCB3D`, font Bricolage Grotesque và Be Vietnam Pro, trang chủ bố cục mới, có chuyển động 3D; mã ở `moi.css`, `moi.js`; Figma: https://www.figma.com/design/YeYYDIQqaiOkCR5IXbWrhp), "Đỏ son" (`?mau=do`, bộ màu chốt trước đây và ba font đã chốt) và "Đen tuyền" (`?mau=dem`, An Yênnn nhận xét 26/12/2026 là quá tối; Figma: https://www.figma.com/design/6ihyr70jq4mq9zwHk0AmLU). An Yênnn không muốn dùng đen, xanh dương nhạt, đỏ rượu vang và nền xanh dương (như ảnh chân trang mẫu) cho giao diện mới. Font bản Titan đồng từ 29/12/2026: Noto Serif Display, Merriweather, Plus Jakarta Sans. Ra mắt vẫn chỉ có giao diện sáng. Chân trang có thông tin liên hệ và ba kênh Facebook, YouTube, TikTok do An Yênnn cung cấp 26/12/2026, chỉ hiện ở trang bạn đọc. Mọi chuyển động chạy một lần rồi dừng (ngoại lệ: sáu hình môn ở trang đăng nhập chuyển động liên tục, không có nút dừng, An Yênnn yêu cầu 29/12/2026), tắt khi thiết bị yêu cầu giảm chuyển động. **Từ 27/12/2026 An Yênnn yêu cầu chỉ sửa bản Titan đồng**, nay là Xanh navy (hai bản chung mã); bốn bản cũ (Titan ngọc, Cam tươi, Đỏ son, Đen tuyền) giữ nguyên, phần chỉ dành cho Titan đồng khóa bằng `laDong()` (JS) hoặc `[data-sac=dong]` (CSS). `tv.js`, `tv.css` là các màn hình An Yênnn yêu cầu làm thêm 27/12/2026 (đăng ký, đăng nhập, trang tác giả, Cộng đồng, thông báo, bài đã lưu, tài khoản giáo viên nhận tin; giao diện đã chốt cùng bản Titan đồng); `dk.js` trích nguyên văn `docs/dieu-khoan-dang-ky-v1.md`, sửa điều khoản thì trích lại. `bv.js`, `bv.css` (đã chốt cùng giao diện): tua từng phím, chuyển trang liền mạch, danh sách có hình bìa. `dd.js`, `dd.css` (28/12/2026, T1.13): Lịch, Diễn đàn, hàng chờ bài Diễn đàn, quản lý Lịch, chuyên mục Diễn đàn, **chưa duyệt, chờ An Yênnn (T1.14)**; `cd.js`, `cd.css` là chuyển động của các màn hình này; `dg.js`, `dg.css` (29/12/2026, An Yênnn yêu cầu chuyển động ở tất cả các trang; cách làm là đề xuất, chờ An Yênnn xem) là chuyển động của các trang còn lại, đổi mục, lọc, vai đều dùng `doiDS` (một kiểu cho mọi trang, An Yênnn yêu cầu 29/12/2026), `xepLai` chỉ khi dòng thật sự đổi chỗ; thêm màn hình mới thì khai báo thứ tự vào trong bảng `VAO`; lớp CSS dùng chung với bản khác phải khóa `[data-sac=dong]`. `nk.js`, `nk.css` (30/12/2026, An Yênnn chọn cả bảy đề xuất từ kho mẫu codexrui.com; chi tiết hiệu ứng chờ An Yênnn xem): biểu đồ lớn đổi hình, màu loang, thanh menu, thẻ xếp lớp, nút tải ảnh, biểu tượng, thẻ sự kiện đeo dây; danh sách ở đặc tả 10.8. Kho mẫu đó cấm chia sẻ mã nên chỉ học ý tưởng, không chép mã. **An Yênnn yêu cầu 27/12/2026: bỏ thanh kéo biến của hàm số; mockup phải đúng thực tế** (mỗi tác giả chỉ cung cấp ảnh tĩnh hoặc dữ liệu, không dựng hiệu ứng riêng cho một bài). Bài nổi bật: **An Yênnn chốt 27/12/2026** bài có khối CASIO thì máy tính chạy chuỗi phím đã lưu trong bài, bài khác dùng ảnh bìa tĩnh, chuyển động nằm ở khung; khối CASIO có ba mức theo dữ liệu bài có (chuỗi phím và một ảnh kết quả, chuỗi phím và ảnh sau mỗi phím, chỉ có ảnh chụp).
- `docs/de-xuat-tong-quan.html`: tài liệu đề xuất tổng quan, một tệp HTML tự chứa (CSS nội tuyến, SVG nội tuyến, không có tệp phụ). Đây là **nguồn sự thật** cho mọi quyết định.
  - Mục 1 liệt kê các quyết định đã chốt.
  - Mục 14 liệt kê các câu hỏi còn mở.
  - Khi một câu hỏi được trả lời, cập nhật cả hai nơi và mọi mục liên quan. Dùng `grep` để tìm hết các chỗ nhắc tới cùng một khái niệm.
- `References/`: chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT) các môn Toán, KHTN, Lý, Hóa, Sinh.
  - Các tệp `chuong-trinh-...md` là bản An Yênnn cung cấp. **Không sửa nội dung.** Chúng được chuyển từ PDF nên bảng hay bị vỡ cột. Khi trích dữ liệu, lấy theo phần "Nội dung cụ thể và yêu cầu cần đạt" của từng lớp, đừng tin bảng tổng quát ở đầu tệp.
  - `danh-muc-chu-de-theo-mon-lop.md` là danh mục phân loại do Claude trích từ các tệp trên. Sửa danh mục thì phải cập nhật lại số đếm ở bảng tổng hợp đầu tệp và ở mục 5 của tài liệu đề xuất.
- `assets/brand/`: logo BITEX EDU do An Yênnn cung cấp (đỏ `#EE2E24`, xanh `#0068B3`, nền trong suốt). Không chỉnh sửa logo.
- `Rules/van-hanh`: tệp rỗng do An Yênnn tạo. Không xoá, không tự điền nội dung.
- `.claude/settings.json`: khai báo plugin `taste-skill` (nguồn `Leonxlnx/taste-skill`, ghim nhãn `v2.6.0`) để hỗ trợ thiết kế và rà soát giao diện. Font, màu, bố cục đã chốt ở dưới luôn được ưu tiên hơn gợi ý của plugin. Muốn nâng phiên bản thì kiểm tra lại mã rồi mới đổi nhãn.

## Các quyết định đã chốt cần nhớ khi thiết kế

Chi tiết đầy đủ ở tài liệu đề xuất. Các điểm dễ làm sai:

- **Phân loại** dùng **một cây chuyên đề duy nhất**: Môn → Lớp → Nhóm → Chuyên đề, gồm 281 mục lá (245 chủ đề theo lớp và 36 chuyên đề học tập lớp 10–12). Không có trường "Chủ đề" riêng.
  - Nhóm là mạch nội dung của chương trình. Lớp 10–12 có thêm nhóm "Chuyên đề học tập", đánh mã x.y.
  - Vật lý không có tầng Nhóm. Tên môn thống nhất là "Vật lý" ở mọi chỗ của tạp chí, kể cả cây chuyên đề và tên chuyên đề, ví dụ "Vật lý nhiệt" (chốt 23/12/2026); tệp chương trình gốc giữ nguyên "Vật lí".
  - KHTN chỉ có lớp 6–9 và dùng 4 mạch làm nhóm.
  - Môn Khác do Admin tự tạo chuyên đề.
  - Tiểu học chỉ có Toán và Khác.
- **Máy tính giả lập** là sản phẩm riêng của BITEX, nhúng bằng iframe và `postMessage` qua `bridge.js`.
  - fx-580VN X: https://bitex-calculator-beta.netlify.app/
  - fx-880BTG PLUS: https://fx880btgplus.netlify.app/
  - Hai máy hiện có các lệnh `hello`, `export`, `highlight`. Origin được phép khai báo trong meta `bitex-export-origins`.
  - Bản gốc, kiểm tra ngày 22/12/2026: máy 880BTG PLUS trả header `X-Frame-Options: DENY` và `frame-ancestors 'none'` nên **chưa nhúng được vào trang nào**; máy 580 nhúng được. Keylog máy 880 khác định dạng máy 580 (tên phím 880, trường `shift`, `app`). Chi tiết ở `docs/Plan.md` mục 2.
  - **An Yênnn chốt 28/12/2026: dùng hai kho giả lập riêng của An Yênnn** `anyeennnn-code/580vnx` và `anyeennnn-code/880btgplus`, thay phương án C (gửi lệnh cho người giữ mã). Được sửa mã trong hai kho này, trên nhánh `claude/...`; không đụng kho gốc `bitexedu`. Hai địa chỉ netlify ở trên chưa có lệnh mới.
  - Hai kho đã có `keylog`, `screenshot`, `keylog-changed` và 8 tên phím 880 (đã ở `main` từ 28/12/2026; T1.06–T1.08). `chup-lcd.js` giống hệt nhau ở hai kho, sửa một nơi thì chép sang nơi kia. Tên miền khai báo khi đóng gói bằng `BITEX_EXPORT_ORIGINS`.
  - Còn mở M27: hai máy đặt ở địa chỉ nào, BITEX xác nhận quyền dùng mã nền thuộc `bitexedu`. Bản sửa lỗi mới của bản gốc phải tự chép sang.
- **Font web:**
  - Tiêu đề: Noto Serif Display.
  - Thân bài: Merriweather. Giao diện và nhãn: Plus Jakarta Sans; con số thống kê cũng dùng font này (đề xuất). Nhãn chuyên mục 12px, chữ thường, chấm tròn màu môn.
  - An Yênnn chốt lại 29/12/2026, thay Bricolage Grotesque và Be Vietnam Pro đã chốt 27/12/2026. Bản In/PDF của web dùng các font này.
  - Riêng tệp xuất bản dạng docx, xlsx, pptx dùng **Arial**. Bản thân tài liệu đề xuất cũng dùng Arial.
- **Màu:**
  - Bộ màu "Xanh navy" (An Yênnn chốt 29/12/2026, thay "Titan đồng"): chính `#174A8B`, mảng đậm `#102A50`, vàng `#D6AD60` (không dùng cho chữ trên nền sáng, chỉ 1,96:1), nền mọi trang `#F5F7FA`, bề mặt `#FFFFFF`, chữ `#263445`. Tông phụ trong `docs/mockup/navy.css` là đề xuất. Nền trơn (An Yênnn yêu cầu bớt nền trắng, ô chữ nhật, ô vuông 29/12/2026; cách làm ở `docs/mockup/nen.css` là đề xuất: hình tròn, mép cong, hình lá, viên tròn dài; riêng chân trang giữ hình chữ nhật, An Yênnn yêu cầu; font và tiêu đề in hoa ở trang chủ nằm trong `phong.css`, `phong.js`, tiêu đề in hoa này dùng Plus Jakarta Sans như thanh menu, An Yênnn yêu cầu 29/12/2026; phông "Ánh đồng" đã bỏ). Nhấn chế độ tối `#D6AD60` là đề xuất.
  - Màu theo môn (An Yênnn chốt 27/12/2026): Toán `#264B85`, Vật lý `#715AAF`, Hóa học `#AE4677`, Sinh học `#4D6715`, KHTN `#007781`, Khác `#544C44`. Luôn kèm tên môn bằng chữ; Sinh học và KHTN khá gần nhau trên biểu đồ. Toán gần màu chính Xanh navy; giữ nguyên vì cam, nâu thử thay khó phân biệt với Sinh học khi bị mù màu.
- **Giao diện chốt 27/12/2026 làm đổi các quyết định cũ:**
  - Không có nút tải keylog, tải ảnh màn hình ở mọi nơi (bỏ CA-06). Mục bình luận tên "Hỏi đáp". Chân trang ghi "Bài đã xuất bản thuộc BITEX.", bỏ câu nhắc chia sẻ bằng đường dẫn.
  - Thể loại Đề và lời giải dùng **loại đề** thay cho chuyên đề: Kiểm tra Học kì 1, Kiểm tra Học kì 2, Tuyển sinh 10, Tốt nghiệp THPT, Học sinh giỏi, Đánh giá năng lực, Khác; chọn nhiều, ẩn loại không hợp lớp (đặc tả PL-04).
  - Bài CASIO nhiều bước: mỗi bước một khối, tự đánh số, bấm thử bước sau dẫn từ bước 1. Thanh chèn khối không có nút Đoạn, Tiêu đề.
  - Tổng quan có số tác giả, người đăng ký, lượt đọc theo tháng.
- **Hình minh họa** là hình vẽ kiểu sách giáo khoa, không phải ảnh chụp thực tế. Mỗi hình có hai kiểu nét và có thể chỉnh lớp chú thích.
- **Tỉnh thành:** dùng 34 đơn vị hành chính cấp tỉnh áp dụng từ 01/7/2025, danh sách An Yênnn cung cấp ở `References/danh-sach-34-tinh-thanh.md` (giữ nguyên tên và thứ tự).
- **Frontend (chốt 15/12/2026):**
  - Chế độ tối làm sau khi ra mắt; ra mắt chỉ có giao diện sáng.
  - Studio dùng trên máy tính và máy tính bảng nằm ngang, không soạn trên điện thoại. Cổng đọc phải dùng tốt trên điện thoại.
  - Không chặn sao chép bằng kỹ thuật; điều khoản bản quyền giữ nguyên.
  - Bộ hình phím của giả lập chép về máy chủ tạp chí.
  - Thanh đầu trang có đủ 6 môn (kể cả Khác), lối vào trang lớp, nút Đăng ký; không có mục Chuyên đề (bỏ 27/12/2026). Có mẫu bài cho cả 4 thể loại, dùng 3 bố cục:
    - Hướng dẫn giải bằng CASIO và Ứng dụng phần mềm dùng chung 5 phần: Đề bài hoặc tình huống dạy học, Mục tiêu dùng trong bài dạy, Các bước thực hiện, Ví dụ áp dụng vào một chuyên đề, Lưu ý khi dùng trên lớp. Không có phần giới thiệu phần mềm. Các bước thực hiện: bài CASIO dùng khối CASIO, bài phần mềm dùng ảnh chụp hoặc video. Bài phần mềm có thêm ô "Phần mềm" (tên, phiên bản, không bắt buộc khi gửi duyệt) trong bảng thông tin bài.
    - Kinh nghiệm dạy học: Bối cảnh, Cách làm, Kết quả, Bài học rút ra.
    - Đề và lời giải: Thông tin đề, Đề bài, Đáp án, Lời giải chi tiết, Nhận xét đề.
  - `bridge.js` không trả lời khi danh sách origin trống, nên lệnh `hello` cần thời gian chờ. Trường `key` của keylog phải trùng tên phím mà `highlight` nhận: bộ tên phím của fx-580VN X cộng 8 tên phím 880 không có trên máy 580. Máy 880BTG PLUS đổi bộ tên này sang phím 880 qua bảng `KEYMAP` (64 tên từ 28/12/2026); tên không có trong bảng bị bỏ qua.
  - Trạng thái bài bị Admin gỡ gọi là "Đã gỡ"; "Lưu trữ" chỉ dùng cho lưu trữ theo tháng ở Cổng đọc.
  - Chốt 16/12/2026: khi "Bấm thử" tô thiếu phím (so số phím `highlight` trả về với số phím trong keylog), trang bài báo người đọc xem chuỗi phím trong bài. `KEYMAP` đã đủ 48 phím 880 từ 28/12/2026.
- **Tài khoản và duyệt bài (chốt 16/12/2026):**
  - Quên mật khẩu chỉ lấy lại qua đường dẫn gửi tới email đã khai; email khai sai thì không tự lấy lại được.
  - Tài khoản bị từ chối không tạo lại tài khoản mới: giáo viên sửa hồ sơ và gửi duyệt lại.
  - Giáo viên rút được bài đang Chờ duyệt về Nháp khi chưa có Biên tập viên mở xem bài.
  - Biên tập viên và Admin được tự duyệt bài của mình; nhật ký ghi rõ lần tự duyệt.
  - Tài khoản bị từ chối vẫn soạn nháp được. Tài khoản tạm khóa: bài đã xuất bản giữ, rời bảng xếp hạng. Xoá tài khoản: giữ bài đã xuất bản cùng tên tác giả và ảnh trong bài (ảnh chỉ dùng cho bài đó), giữ trang tác giả và ảnh tác giả (ảnh chốt 27/12/2026), có dòng "Tác giả không còn hoạt động trên tạp chí", xoá số điện thoại, email, mật khẩu, nháp và bài chưa xuất bản.
  - Bài quá hạn duyệt: chờ quá 3 ngày làm việc, không tính thứ Bảy, Chủ nhật và ngày nghỉ lễ do Admin khai báo (Admin chỉnh được số ngày). Trang Cộng đồng chỉ có hai mốc Toàn thời gian và Tháng này (An Yênnn bỏ mốc "Năm học này" 28/12/2026).
  - Vật lý, Hóa học, Sinh học **chỉ** gắn THPT; bài THCS về các nội dung này chọn môn KHTN.
  - Biên tập viên, Admin nhận thông báo việc mới trong web và email tóm tắt mỗi sáng ngày làm việc.
  - Báo cáo mục tiêu **không trừ** bài về sau bị gỡ (khác trang Cộng đồng, nơi bài đã gỡ không tính).
  - `docs/dieu-khoan-dang-ky-v1.md` là bản nháp điều khoản do Claude soạn; không ghi việc chuyển bản quyền, không ghi "ảnh thuộc giáo viên". Điều 4 (thông tin công khai) có ảnh tác giả, nếu có (chốt 27/12/2026). Xoá tài khoản bằng nút trong hồ sơ, Admin xác nhận. Điều khoản mới chỉ cần thông báo, tiếp tục dùng là đồng ý. Còn chờ thông tin liên hệ, ngày hiệu lực.

- **Người dùng và quy mô (chốt 21/12/2026):**
  - Có 3–5 Biên tập viên.
  - Giáo viên có hai nhóm. **Giáo viên nhận tin** đăng ký chỉ để nhận tin, không cần Admin duyệt, chọn môn và lớp quan tâm, mỗi tuần nhận một email tóm tắt bài mới. **Giáo viên tác giả** viết bài và phải được Admin duyệt. Giáo viên nhận tin muốn viết bài thì nâng lên ngay trên tài khoản đó (bổ sung hồ sơ, gửi duyệt). Email tuần có đường dẫn mở từng bài và đường dẫn đổi môn, lớp; đo bằng lượt bấm, không đo tỉ lệ mở; nút hủy do hòm thư tự hiện (cần List-Unsubscribe một lần bấm theo quy định gửi số lượng lớn của Gmail). Trang Cộng đồng: xếp hạng chỉ gồm tác giả, thêm con số tổng giáo viên đã đăng ký.
  - Mục tiêu và quy mô: 15.000 tài khoản giáo viên từ khi ra mắt đến hết 2027. Thêm chỉ số duyệt đúng hạn (≥ 90% bài có kết quả trong 3 ngày làm việc). Đếm 15.000 gồm cả nhận tin và tác giả, không tính nhân viên BITEX, chỉ tính tài khoản chưa xoá (chốt 23/12/2026; con số trên trang Cộng đồng cũng vậy). Email tuần không gửi khi không có bài mới; tác giả nhận nếu chọn môn, lớp. Môn, lớp quan tâm chọn từ chính danh mục môn, lớp của tạp chí. Giáo viên nhận tin không cần đồng ý điều khoản; điều khoản chỉ áp dụng khi đăng ký viết bài hoặc nâng lên tác giả. Mức lượt đọc nâng lên ≥ 150 lượt/bài trong 30 ngày đầu (tháng 1–3) và ≥ 5.000 lượt/tháng vào tháng thứ 6.
  - Email không bao giờ hiển thị công khai (đã chốt).
  - Tài khoản có hai trạng thái tách riêng: **trạng thái tài khoản** (Hoạt động, Tạm khóa, Đã xoá) quyết định đăng nhập; **quyền viết bài** (Chưa xin, Chờ duyệt, Đã duyệt, Từ chối) quyết định gửi bài duyệt. Chi tiết ở `docs/dac-ta-he-thong.md` mục 5.1.
- **Chốt 22/12/2026 (câu M9–M26 của đặc tả, chi tiết ở `docs/dac-ta-he-thong.md` mục 12.4):**
  - Bài bị từ chối là trạng thái cuối, chép được thành nháp mới. Admin khôi phục được bài Đã gỡ (giữ đường dẫn, không tính là bài mới). Bản sửa bị trả về hay từ chối thì bản đang hiển thị giữ nguyên. Tác giả xoá được bài chưa từng xuất bản.
  - Xoá tài khoản: tài khoản chưa có bài xuất bản và chưa từng xin quyền viết bài xoá ngay, không qua Admin; các tài khoản khác vẫn Admin xác nhận (giáo viên huỷ được, Admin từ chối được kèm lý do).
  - Bài của BTV, Admin: có trang tác giả, không lên bảng xếp hạng, không tính vào số tác giả, giáo viên hoạt động và duyệt đúng hạn; vẫn tính số bài. Nhân viên mặc định không nhận email tuần.
  - BTV xem báo cáo Duyệt bài, Nội dung, Người đọc, Bình luận, Mục tiêu, lịch sử phiên bản, nhật ký của bài và bình luận; không xem báo cáo Giáo viên và nhật ký quản trị.
  - Cấp học tự điền từ khối dạy, không hiện công khai. Sửa hồ sơ có hiệu lực ngay; mỗi bài chụp lại họ tên, trường, tỉnh lúc xuất bản. Trang tác giả bị tạm khóa vẫn mở, không ghi bị khóa.
  - BTV, Admin ghim bài nổi bật. Nhãn bình luận: Tác giả (của chính bài), Biên tập viên (BTV và Admin), Giáo viên; tên hiển thị sửa được. Trả lời một tầng. Tác giả nhận thông báo trong web khi có bình luận mới, và trong web và email khi bài bị gỡ hoặc khôi phục. Bài đã lưu trên trình duyệt gộp vào tài khoản khi đăng nhập.
  - Email tuần: sáng thứ Bảy từ 8 giờ, Admin chỉnh được; "bài mới" tính từ lần gửi trước. Duyệt đúng hạn: cùng số ngày với mốc quá hạn, hạn lưu lúc gửi, mỗi lần gửi tính riêng, không tính lần rút về. Đổi số ngày hay khai báo ngày nghỉ lễ về sau đều không tính lại hạn đã lưu (chốt 23/12/2026).
  - `docs/intent.md` chỉ ghi hành vi và mục đích. Chi tiết cài đặt ghi ở `docs/phan-tich-*` và tài liệu đề xuất.

- **Ra mắt và kế hoạch (chốt 22/12/2026):**
  - Ra mắt **cuối tháng 4/2027, đủ 9 phân hệ** (đổi từ tháng 6/2027; ngày 28/12/2026 lùi tiếp sang cuối tháng 5/2027, xem mục Lịch và Diễn đàn bên dưới). Mức mục tiêu vẫn tính cho tháng 7–12/2027. Đội lập trình 2–3 người, toàn thời gian.
  - Có thí điểm trước ra mắt: tài khoản tính vào 15.000, bài được giữ và tính theo tháng xuất bản. Khi ra mắt có sẵn khoảng 10 bài.
  - Tám phím 880 chưa có trong `KEYMAP` giữ tên máy 880. Các điểm [Đề xuất] trong đặc tả duyệt theo từng lô.
  - Tên miền: `bitexedujournal.com`, **chưa đăng ký**.
  - Giả lập: phương án C đã được thay ngày 28/12/2026 bằng hai kho riêng của An Yênnn (xem mục Máy tính giả lập ở trên). Hai máy cần chạy ở địa chỉ thật trước 31/3/2027.
- **Lịch và Diễn đàn (thêm 28/12/2026, chi tiết ở `docs/intent.md` mục 7.10, 7.11):**
  - Ra mắt **cuối tháng 5/2027** với **11 phân hệ** (thêm Lịch, Diễn đàn); đội lập trình thêm 2 người từ 04/01/2027, tổng 4–5 người (chốt 28/12/2026). Đã đưa vào `docs/Plan.md` phiên bản 2 (chờ duyệt: 9 task mới T1.13, T1.14, T5.14–T5.20, luồng E), `ROADMAP.md`, `docs/dac-ta-he-thong.md` (mục 6.9 Lịch mã LC, 6.10 Diễn đàn mã DD, máy trạng thái 5.6, kiểm thử 38–47), `ARCHITECTURE.md` (module 10, 11; 58 bảng) và sơ đồ kiến trúc. M30 chốt 28/12/2026: email tóm tắt buổi sáng của BTV, Admin có kể bài Diễn đàn chờ duyệt; "chỉ thông báo trong tài khoản" nói về người đăng bài.
  - **Lịch:** Admin, BTV cập nhật lịch thi, tập huấn, sự kiện (tên, thời gian, đường dẫn đăng ký, đường dẫn tham gia nếu có); ai cũng xem không cần đăng nhập. Sự kiện mới: mọi tài khoản giáo viên nhận thông báo trong tài khoản, **không gửi email**. Có loại sự kiện, mô tả, địa điểm; phần "Đã diễn ra"; báo lại khi đổi giờ hoặc huỷ. Khách thấy nút "Đăng ký nhận tin" mở trang đăng ký tài khoản giáo viên nhận tin (cả ở Diễn đàn).
  - **Diễn đàn:** tên này để không nhầm với trang Cộng đồng tác giả. Mọi tài khoản đăng bài và bình luận, khách chỉ đọc. Bài phải được Admin, BTV duyệt; bình luận không cần duyệt, cùng quy tắc với bình luận bài tạp chí. Thông báo chỉ trong tài khoản (bài được duyệt hay từ chối, bình luận mới, có người trả lời). Hạn duyệt 1 ngày làm việc; bài của BTV, Admin hiện ngay; sửa bài đã duyệt thì duyệt lại. Chuyên mục theo 6 môn và chuyên mục chung do Admin tạo. Bài có chữ, ảnh, công thức, không có khối CASIO. Người đăng ẩn tạm bình luận. **An Yênnn bỏ câu trả lời hay nhất ngày 29/12/2026**, thay bằng số lượng bình luận ở mỗi bài. Tổng quan có số bài Diễn đàn theo tháng (như bài xuất bản theo tháng) và Lịch theo hoạt động (Thi, Tập huấn, Sự kiện). Không tính vào chỉ số thành công. Tài khoản xoá: bài giữ, ghi "Thành viên không còn hoạt động".

- **ID tài khoản (An Yênnn yêu cầu 29/12/2026, đặc tả TK-12, AD-15, QT-29, QT-30):** mỗi tài khoản giáo viên có một ID riêng khi đăng ký, ghi nhận năm số: bài Diễn đàn, bình luận, chia sẻ bài viết, chia sẻ lịch, người truy cập từ đường dẫn của người chia sẻ. Phần còn lại là **đề xuất chờ duyệt**: ID `GV` và 6 ký tự ngẫu nhiên, đường dẫn `?gt=<ID>`, mỗi thiết bị tính một người cho mỗi đường dẫn, giáo viên xem số của mình, chỉ Admin xem của mọi tài khoản. Còn mở M34. Mockup ở `hd.js`, `hd.css`.
- **Đại sứ Lan tỏa (An Yênnn chốt 29/12/2026: tính điểm, xếp hạng, trang chủ vinh danh 5 người; đặc tả TK-13):** cách tính điểm **An Yênnn duyệt 29/12/2026**: bài Diễn đàn 10, bình luận 2 (tối đa 5 mỗi ngày), chia sẻ 3 (tính ngay khi bấm Chia sẻ, không giới hạn số lượt mỗi ngày, An Yênnn chốt 29/12/2026; mỗi bài, mỗi sự kiện một lần), người truy cập 1 (tối đa 100 mỗi tháng cho một đường dẫn). Hai mốc Tháng này (mở sẵn), Toàn thời gian. Còn chờ duyệt (M33): giáo viên nhận tin chỉ có tên khi tự bật; không tính bài đăng trên tạp chí; quà, giấy chứng nhận. Mockup ở `ds.js`, `ds.css`.

- **Công nghệ (chốt một phần 16/12/2026, chi tiết ở `docs/phan-tich-backend.md` mục 3):**
  - Máy chủ của công ty, IT vận hành (không dùng VPS 220 nghìn đồng/tháng).
  - PostgreSQL; Go + Gin cho API và việc nền; Asynq + Valkey (không dùng Redis) kèm bảng outbox; SeaweedFS (không dùng MinIO vì bản cộng đồng không còn bảo trì); Cloudflare + Nginx một cổng; Docker.
  - Chốt 24/12/2026: sao lưu mỗi đêm, chấp nhận mất tối đa khoảng một ngày dữ liệu. A1–A8: mỗi bảng có một module chủ; đổi trạng thái bài chỉ qua module Duyệt bài; email quan trọng có hàng đợi riêng; email tuần chưa rõ kết quả thì không gửi lại; xoá cả đệm Next.js và Cloudflare qua outbox.
  - Ứng dụng di động là PWA trên Next.js và React, không lên kho ứng dụng, không React Native; không thông báo đẩy. Biểu tượng PWA dùng logo BITEX EDU (thu nhỏ từ `bitexedu-logo-goc.png`, không chỉnh logo). Desktop sau ra mắt.
  - Còn chờ IT: cấu hình máy chủ (tối thiểu 4GB RAM), quy định về giấy phép AGPLv3 (Grafana, Loki).

## Cách làm việc

- **Xuất bản artifact:** tài liệu đề xuất được đăng thành artifact (slug `2bc3027c-cdc4-4275-bc03-9f21cd842633`).
  - Sau mỗi lần sửa `docs/de-xuat-tong-quan.html`, đăng lại bằng `publish_files` với `as: index.html` và `base_version` lấy từ `get_artifact`.
  - Nếu yêu cầu đến từ bình luận trên artifact, trả lời trong đúng luồng bình luận đó.
- **Git:**
  - Làm việc trên nhánh `claude/...`, mỗi lần cập nhật mở một PR mới vào `main` bằng `gh api`.
  - Các PR trước đều đã được gộp. Trước khi làm tiếp, chạy `git fetch origin && git merge --ff-only origin/main`.
- **Kiểm tra trước khi kết luận.** An Yênnn yêu cầu mọi kết luận có căn cứ.
  - Khi trích từ tài liệu nguồn, ghi rõ chỗ nào không thống nhất trong nguồn.
  - Khi thông tin chưa rõ, hỏi lại; không tự suy diễn.
  - Phân biệt rõ phần nào là đề xuất của Claude, phần nào An Yênnn đã chốt.
