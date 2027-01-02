# BITEXEDU JOURNAL – Đặc tả hệ thống (Spec)

Ngày 21/12/2026, cập nhật 28/12/2026 (thêm Lịch và Diễn đàn; ra mắt cuối tháng 5/2027) · Phiên bản 1 · Người nhận: An Yênnn · Bản để xem lại

Tài liệu này đặc tả **hệ thống phải làm gì**: chức năng, luồng nghiệp vụ, dữ liệu, quyền hạn, điều kiện và kết quả của từng thao tác. Tài liệu viết để đội lập trình, kiểm thử và thiết kế dùng chung một bản mô tả.

**Căn cứ.** Đặc tả chỉ tổng hợp lại các tài liệu đã có trong repo, không thêm quyết định mới:
- `docs/de-xuat-tong-quan.html`: **nguồn sự thật**. Nếu tài liệu này khác tài liệu đề xuất thì theo tài liệu đề xuất.
- `docs/mockup/`, bản "Xanh navy" (An Yênnn chọn 29/12/2026): bố cục và giao diện chốt 27/12/2026 trên bản Titan đồng, đổi sang bộ màu mới. Bố cục, cách trình bày và thao tác xem ở mockup; quy tắc nghiệp vụ theo đặc tả này (mục 10.8).
- `docs/intent.md`: ý định sản phẩm (rà soát 21/12/2026).
- `docs/phan-tich-frontend.md` (15/12/2026), `docs/phan-tich-backend.md` (16/12/2026).
- `docs/dieu-khoan-dang-ky-v1.md`: bản nháp điều khoản.
- `References/danh-muc-chu-de-theo-mon-lop.md`: cây chuyên đề.

**Nhãn** (giống `docs/intent.md`):
- Ý không gắn nhãn là An Yênnn đã chốt.
- **[Đề xuất]**: Claude đề xuất (lấy từ hai bản phân tích hoặc mới nêu trong tài liệu này), chờ An Yênnn duyệt.
- **[Mở]**: nguồn chưa nói hoặc nói chưa thống nhất. Danh sách ở mục 12. Claude không tự chọn thay.

**Lưu ý về độ mới của nguồn.** Hai bản phân tích viết trước ngày 21/12/2026, nên chưa có nhóm **giáo viên nhận tin**, mục tiêu 15.000 tài khoản và email tuần. Những chỗ hai bản phân tích còn dựa trên quy mô "khoảng 30 giáo viên" được ghi rõ ở mục 12.

**Mã yêu cầu.** Mỗi chức năng có một mã để đội lập trình và kiểm thử dẫn chiếu:

| Tiền tố | Phân hệ | Tiền tố | Phân hệ |
|---|---|---|---|
| CD | Cổng đọc | DB | Duyệt bài |
| TK | Tài khoản | TT | Tương tác |
| ST | Studio soạn bài | AD | Admin Dashboard |
| CA | Khối CASIO | TB | Thông báo |
| PL | Phân loại | QT | Quy tắc nghiệp vụ dùng chung |
| LC | Lịch | DD | Diễn đàn |

---

## Mục lục

1. Tổng quan hệ thống
2. Tác nhân và quyền hạn
3. Quy ước và định nghĩa dùng chung
4. Dữ liệu
5. Máy trạng thái
6. Đặc tả chức năng theo phân hệ
7. Thông báo và email
8. Chỉ số và báo cáo
9. Tham số Admin chỉnh được
10. Yêu cầu phi chức năng
11. Giao tiếp với hệ thống bên ngoài
12. Câu hỏi mở và chỗ chưa thống nhất
13. Danh sách kiểm thử chấp nhận chính

---

## 1. Tổng quan hệ thống

### 1.1 Mục đích

BITEXEDU JOURNAL là tạp chí trực tuyến. Giáo viên viết và chia sẻ bài về ứng dụng máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học. Hệ thống phục vụ hai mục tiêu:
1. Xây dựng cộng đồng giáo viên.
2. Có kho bài mẫu đã kiểm duyệt, tra cứu được theo chương trình GDPT 2018.

### 1.2 Phạm vi ra mắt

Ra mắt **cuối tháng 5/2027**, đủ **11 phân hệ**: 9 phân hệ ban đầu cùng Lịch và Diễn đàn. Ngày ra mắt đổi từ tháng 6/2027 sang cuối tháng 4/2027 (chốt 22/12/2026), rồi lùi sang cuối tháng 5/2027 khi thêm hai phân hệ, cùng với việc thêm 2 người lập trình (chốt 28/12/2026):

| # | Phân hệ | Chức năng chính |
|---|---|---|
| 1 | Cổng đọc | Trang chủ, trang môn, lớp, chuyên đề, trang bài, trang tác giả, Cộng đồng tác giả, tìm kiếm, lưu trữ theo tháng, In/PDF |
| 2 | Tài khoản | Đăng ký nhận tin, đăng ký tác giả, nâng lên tác giả, hồ sơ, đổi mật khẩu, quên mật khẩu, xoá tài khoản |
| 3 | Studio soạn bài | Trình soạn thảo theo khối, mẫu bài, công thức, ảnh, hình minh họa, video, lưu nháp tự động, xem trước, gửi duyệt |
| 4 | Khối CASIO | Giả lập cạnh trình soạn thảo, chèn keylog và ảnh màn hình, "Bấm thử" cho người đọc |
| 5 | Phân loại | Cây chuyên đề 281 mục lá, thể loại, thẻ, kho ảnh bìa, thư viện hình minh họa |
| 6 | Duyệt bài | Hàng chờ, góp ý theo đoạn, trả về, từ chối, duyệt lại bản sửa, lịch sử phiên bản |
| 7 | Tương tác | Bình luận, thích, lưu bài, chia sẻ, báo cáo bình luận |
| 8 | Admin Dashboard | Báo cáo, bốn hàng chờ (tài khoản, bài, bài Diễn đàn, bình luận), người dùng, danh mục, kho ảnh, thư viện hình, Lịch, chuyên mục Diễn đàn, nhật ký, cài đặt |
| 9 | Thông báo | Trong web và email; email tóm tắt buổi sáng cho nhân viên; email tuần cho người nhận tin. Lịch và Diễn đàn chỉ thông báo trong tài khoản |
| 10 | Lịch | Lịch thi, tập huấn, sự kiện của BITEXEDU do Admin, BTV cập nhật; ai cũng xem; báo sự kiện mới trong tài khoản (mục 6.9) |
| 11 | Diễn đàn | Hỏi đáp, trao đổi giữa các thành viên; bài qua duyệt, bình luận hiện ngay; khách chỉ đọc (mục 6.10) |

**Ngoài phạm vi ra mắt:**
- Chế độ tối (làm sau ra mắt; khai báo sẵn biến màu).
- Ứng dụng cho máy tính (Desktop).
- Thông báo đẩy, SMS, Zalo.
- Soạn bài trên điện thoại.
- Đọc bài khi mất mạng **[Đề xuất]**.
- Cấp đại học.

### 1.3 Khu vực giao diện

| Khu vực | Màn hình | Ai dùng | Thiết bị |
|---|---|---|---|
| Cổng đọc (Next.js) | Trang chủ (có bài nổi bật được ghim), môn, lớp, chuyên đề, bài, tác giả, Cộng đồng, tìm kiếm, lưu trữ theo tháng, bài đã lưu, bản In/PDF, trang "Bài đã được gỡ", hướng dẫn cài ứng dụng trên iPhone, Lịch, Diễn đàn (đăng bài và bình luận Diễn đàn cần đăng nhập) | Mọi người | Điện thoại, máy tính bảng, máy tính |
| Tài khoản | Đăng ký hai nhánh (Nhận tin, Viết bài), đăng nhập, quên mật khẩu, đặt lại mật khẩu, hồ sơ, nâng lên tác giả, đổi môn và lớp quan tâm, đổi mật khẩu, xoá tài khoản, thông báo trong web | Giáo viên nhận tin, giáo viên tác giả, nhân viên | Mọi thiết bị **[Đề xuất]** |
| Studio (React) | Bài của tôi (lọc theo trạng thái), trình soạn thảo, khung giả lập, khung hình minh họa, kho ảnh bìa, bảng thông tin bài, xem trước, kiểm tra trước khi gửi | Giáo viên đã xin quyền viết bài, BTV, Admin | Máy tính, máy tính bảng nằm ngang. Điện thoại: chỉ Bài của tôi và đọc góp ý |
| Biên tập và Admin (React) | Hàng chờ bài (xem trước, so sánh bản cũ, góp ý theo đoạn, ghim bài nổi bật), hàng chờ bình luận, hàng chờ tài khoản, hàng chờ bài Diễn đàn, Lịch, chuyên mục Diễn đàn, người dùng, danh mục, kho ảnh bìa, thư viện hình, báo cáo, nhật ký, cài đặt, ngày nghỉ lễ, từ cấm, phiên bản điều khoản | BTV (một phần, mục 8.3), Admin | Máy tính **[Đề xuất]** |

**Thanh đầu trang** (chốt 27/12/2026): logo · Toán · Vật lý · Hóa học · Sinh học · KHTN · Khác · Lớp · Tìm kiếm · Đăng ký · Đăng nhập. Không có mục Chuyên đề: người đọc chọn chuyên đề trong khung lọc, sau khi chọn môn và lớp (CD-02).
- Trên điện thoại, các mục môn và Lớp gộp vào nút **"Chủ đề"**; Tìm kiếm và Đăng nhập vẫn hiện.
- Khi đã đăng nhập, Đăng ký và Đăng nhập thay bằng chuông thông báo (có số chưa đọc) và menu tài khoản.
- **[Đề xuất]** Thêm **Lịch** và **Diễn đàn** vào thanh đầu trang, sau mục Lớp; trên điện thoại đưa vào menu. Vị trí chốt khi duyệt mockup Lịch, Diễn đàn (Plan T1.14).

### 1.4 Ràng buộc chung

| Mã | Ràng buộc |
|---|---|
| QT-01 | Chạy trên máy chủ của công ty, IT vận hành. |
| QT-02 | Chỉ dùng thư viện và tài nguyên miễn phí. Kiểm tra giấy phép từng thư viện trước khi dùng. |
| QT-03 | Phục vụ được ít nhất 15.000 tài khoản giáo viên đến hết 2027, và gửi email tóm tắt hằng tuần cho từng người nhận tin. **[Mở]** câu M7. |
| QT-04 | Cấp học: Tiểu học, THCS, THPT. Môn: Toán, Vật lý, Hóa học, Sinh học, KHTN, Khác. Tỉnh thành: 34 đơn vị hành chính cấp tỉnh từ 01/7/2025. |
| QT-05 | Số điện thoại và email **không bao giờ** hiển thị ở trang công khai. |
| QT-06 | Kênh thông báo: trong web và email. Không SMS, Zalo, thông báo đẩy. |
| QT-07 | Không chặn sao chép bằng kỹ thuật. Chân trang có dòng "Bài đã xuất bản thuộc BITEX." Vẫn cho In/PDF, sao chép công thức. Không có nút tải keylog và tải ảnh màn hình ở mọi nơi, kể cả Studio (chốt 27/12/2026). |
| QT-08 | Ngày làm việc không tính thứ Bảy, Chủ nhật và ngày nghỉ lễ do Admin khai báo. |
| QT-09 | Nhận diện: tên BITEXEDU JOURNAL, logo BITEX EDU (không chỉnh logo), bộ màu "Xanh navy", font theo mục 10.6. Ra mắt chỉ có giao diện sáng. |
| QT-10 | Tạp chí không sửa trực tiếp mã máy tính giả lập. |

---

## 2. Tác nhân và quyền hạn

### 2.1 Tác nhân

| Tác nhân | Mô tả | Cách có tài khoản |
|---|---|---|
| Khách | Giáo viên, học sinh chưa đăng nhập | Không có tài khoản |
| Giáo viên nhận tin | Đăng ký chỉ để nhận email bài mới theo môn, lớp quan tâm | Tự đăng ký, dùng ngay, không cần duyệt |
| Giáo viên tác giả | Viết bài, gửi duyệt. Khoảng 30 người lúc đầu | Tự đăng ký (hoặc nâng từ nhận tin), Admin duyệt quyền viết bài |
| Biên tập viên (BTV) | 3–5 nhân viên BITEX, duyệt chung mọi môn | **[Đề xuất]** Admin tạo hoặc cấp vai trò; không đăng ký qua form công khai |
| Admin | Nhân viên BITEX, có mọi quyền của BTV và thêm quyền quản trị | **[Đề xuất]** Như BTV |
| Hệ thống (việc nền) | Gửi email, nén ảnh, tính quá hạn, dọn tệp | Không phải người |
| Người giữ mã bản giả lập gốc | Ngoài website. Không còn phải phát hành gì cho tạp chí (28/12/2026); bản sửa lỗi mới ở bản gốc phải được chép sang hai kho của An Yênnn | Không có tài khoản |
| IT | Vận hành máy chủ | Không dùng giao diện tạp chí |

### 2.2 Ma trận quyền theo vai trò

✓ = được phép. Ô trống = không. Quyền theo đối tượng ở mục 2.3.

| Chức năng | Khách | GV nhận tin | GV tác giả | BTV | Admin |
|---|---|---|---|---|---|
| Đọc bài đã xuất bản, tìm kiếm, lọc | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bình luận, thích, lưu bài, chia sẻ, báo cáo bình luận | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bấm thử, In/PDF | ✓ | ✓ | ✓ | ✓ | ✓ |
| Xem Lịch, đọc Diễn đàn | ✓ | ✓ | ✓ | ✓ | ✓ |
| Nhận thông báo sự kiện mới trong tài khoản | | ✓ | ✓ | | |
| Đăng bài, bình luận trên Diễn đàn | | ✓ | ✓ | ✓ | ✓ |
| Nhận email tóm tắt bài mới mỗi tuần | | ✓ | ✓ nếu chọn môn, lớp | Nếu tự chọn | Nếu tự chọn |
| Có ID tài khoản, đường dẫn chia sẻ mang ID, xem hoạt động của mình (TK-12) | | ✓ | ✓ | | |
| Viết bài, gửi duyệt, sửa bài của mình | | | ✓ (gửi duyệt cần quyền viết bài Đã duyệt) | ✓ | ✓ |
| Có trang tác giả | | | ✓ | ✓ | ✓ |
| Có tên trên bảng xếp hạng, tính vào số tác giả và giáo viên hoạt động | | | ✓ | | |
| Ẩn tạm bình luận trên bài của mình | | | ✓ | ✓ | ✓ |
| Duyệt, trả về, từ chối bài (kể cả tự duyệt bài của mình) | | | | ✓ | ✓ |
| Kiểm duyệt bình luận, chặn thiết bị hoặc IP | | | | ✓ | ✓ |
| Tạo, sửa, huỷ, xoá sự kiện trên Lịch | | | | ✓ | ✓ |
| Duyệt, từ chối bài Diễn đàn | | | | ✓ | ✓ |
| Gỡ bài đã xuất bản, khôi phục bài đã gỡ | | | | | ✓ |
| Ghim bài nổi bật trên trang chủ | | | | ✓ | ✓ |
| Duyệt tài khoản tác giả, tạm khóa, xác nhận xoá tài khoản | | | | | ✓ |
| Quản lý danh mục, người dùng, vai trò | | | | | ✓ |
| Quản lý chuyên mục Diễn đàn | | | | | ✓ |
| Quản lý kho ảnh bìa, thư viện hình, đưa ảnh giáo viên vào kho chung | | | | | ✓ |
| Cài đặt (tham số, ngày nghỉ lễ, từ cấm, phiên bản điều khoản) | | | | | ✓ |
| Xem báo cáo | | | | Một phần (mục 8.3) | ✓ |
| Xem nhật ký hoạt động | | | | Nhật ký của bài và bình luận | ✓ |

### 2.3 Quyền theo đối tượng

| Mã | Quy tắc |
|---|---|
| QT-11 | Giáo viên chỉ xem, sửa, gửi duyệt, rút bài **của mình**. |
| QT-12 | Giáo viên chỉ ẩn tạm bình luận trên **bài của mình**. |
| QT-13 | Ảnh giáo viên tự tải lên chỉ chèn được vào **đúng bài** đã tải ảnh, cho đến khi Admin đưa ảnh vào kho chung. |
| QT-28 | Người đăng bài Diễn đàn chỉ sửa, xoá **bài Diễn đàn của mình**, và chỉ ẩn tạm bình luận trên bài đó. |
| QT-14 | Mọi kiểm tra quyền thực hiện ở máy chủ, không chỉ ở giao diện. **[Đề xuất]** Không dựa vào lớp dựng trang (Next.js) để kiểm tra quyền. |

### 2.4 Ảnh hưởng của trạng thái tài khoản lên quyền

Tách hai trường: **trạng thái tài khoản** và **trạng thái quyền viết bài** (An Yênnn duyệt 21/12/2026; lý do ở mục 5.1).

| Trạng thái | Đăng nhập | Soạn nháp | Gửi duyệt | Nhận email tuần | Có trên bảng xếp hạng, tính vào số tác giả | Bài đã xuất bản |
|---|---|---|---|---|---|---|
| Nhận tin (chưa xin viết bài) | ✓ | | | ✓ | | – |
| Quyền viết bài: Chờ duyệt | ✓ | ✓ | | ✓ nếu chọn **[Đề xuất]** | | – |
| Quyền viết bài: Từ chối | ✓ (xem lý do, sửa hồ sơ, gửi lại) | ✓ | | ✓ nếu chọn **[Đề xuất]** | | – |
| Quyền viết bài: Đã duyệt | ✓ | ✓ | ✓ | ✓ nếu chọn | ✓ | Hiển thị |
| Tài khoản Tạm khóa | Không; mọi phiên bị huỷ | | | **[Đề xuất]** Không | Không | Vẫn hiển thị |
| Tài khoản Đã xoá | Không | | | Không | Không | Vẫn hiển thị kèm tên tác giả |

Đăng bài và bình luận Diễn đàn: mọi tài khoản Hoạt động, không phụ thuộc quyền viết bài. Tài khoản Tạm khóa và Đã xoá thì không.

---

## 3. Quy ước và định nghĩa dùng chung

| Mã | Khái niệm | Định nghĩa |
|---|---|---|
| QT-15 | Múi giờ | **[Đề xuất]** Mọi mốc ngày, tháng, năm học tính theo giờ Việt Nam (Asia/Ho_Chi_Minh). Nếu tính theo giờ UTC, lượt đọc từ 0 giờ đến 7 giờ sáng sẽ rơi sang ngày hôm trước. |
| QT-16 | Ngày làm việc | Thứ Hai đến thứ Sáu, trừ ngày nghỉ lễ Admin khai báo. |
| QT-17 | Bài quá hạn duyệt | Bài Chờ duyệt quá **N ngày làm việc** kể từ lúc gửi. N mặc định 3, Admin chỉnh được. Hạn tính và lưu lúc gửi; Admin đổi N hay khai báo thêm ngày nghỉ lễ về sau đều không tính lại (chốt 23/12/2026, M29). |
| QT-18 | Năm học (trang Cộng đồng) | 01/8 đến 31/7 năm sau. **Không còn dùng** từ 28/12/2026: An Yênnn bỏ mốc "Năm học này". |
| QT-19 | Giai đoạn đầu | Tháng 7–12/2027. "Tháng 1–3" là 7–9/2027; "tháng 4–6" là 10–12/2027. |
| QT-20 | Lượt đọc | Lượt mở trang bài, kể cả mở từ đường dẫn chia sẻ. Không tính tác giả bài và nhân viên BITEX. Mỗi thiết bị tính 1 lượt cho mỗi bài trong một ngày. |
| QT-21 | Bài mới xuất bản | Bài được duyệt xuất bản **lần đầu**. Bản sửa của bài cũ không tính là bài mới. |
| QT-22 | Đếm ký tự | **[Đề xuất]** Đếm theo ký tự người đọc nhìn thấy, sau khi chuẩn hoá Unicode NFC. Giao diện và máy chủ đếm giống nhau. |
| QT-23 | Chuẩn hoá chữ | **[Đề xuất]** Mọi chữ lưu vào hệ thống được chuẩn hoá NFC (chữ dán từ Word có thể ở dạng tổ hợp, làm sai tìm kiếm, đếm ký tự, kiểm tra trùng). |
| QT-24 | Chuẩn hoá số điện thoại | **[Đề xuất]** `0912 345 678`, `+84912345678`, `84912345678` là một số. Chuẩn hoá trước khi kiểm tra trùng và khi đăng nhập. |
| QT-25 | Mã thiết bị | **[Đề xuất]** Mã ngẫu nhiên trình duyệt tự tạo và lưu lại. Dùng để đếm thích, lượt đọc, giới hạn tần suất, chặn thiết bị. Mã này giả mạo được (xoá dữ liệu trình duyệt là có mã mới). |
| QT-26 | Nhân viên BITEX | Tài khoản vai trò BTV hoặc Admin. Không tính vào 15.000 tài khoản giáo viên, không tính vào lượt đọc. |
| QT-27 | Nhật ký đổi trạng thái | Mọi lần đổi trạng thái tài khoản, bài, bình luận đều ghi: người thao tác, thời điểm, nhận xét. **[Đề xuất]** Đổi trạng thái, ghi nhật ký và xếp thông báo nằm trong cùng một giao dịch. |
| QT-29 | ID tài khoản | Mã riêng của mỗi tài khoản giáo viên, cấp ngay khi đăng ký (An Yênnn yêu cầu 29/12/2026). **[Đề xuất]** `GV` và 6 ký tự ngẫu nhiên, bỏ các ký tự dễ nhầm (0, O, 1, I, L); không suy ra được số điện thoại hay thứ tự đăng ký; không đổi, không cấp lại cho người khác; không dùng để đăng nhập. |
| QT-30 | Người truy cập từ đường dẫn | Số người mở trang từ đường dẫn có ID của người chia sẻ (An Yênnn yêu cầu 29/12/2026). **[Đề xuất]** Mỗi thiết bị tính một lần cho mỗi đường dẫn; không tính chính người chia sẻ và nhân viên BITEX. Đây là số thiết bị, không phải số người đã xác minh. |

---

## 4. Dữ liệu

Mục này mô tả **dữ liệu nghiệp vụ** hệ thống phải lưu. Tên bảng lấy theo bản backend và là **[Đề xuất]**; các trường do nghiệp vụ yêu cầu thì ghi nguồn bằng cột "Bắt buộc theo".

### 4.1 Tài khoản và hồ sơ

**Tài khoản (`users`)**

| Trường | Kiểu, ràng buộc | Công khai | Ghi chú |
|---|---|---|---|
| Số điện thoại | Duy nhất sau chuẩn hoá; là tên đăng nhập; không xác minh | **Không bao giờ** | Xoá trắng khi xoá tài khoản; số được giải phóng **[Đề xuất]** |
| Email | Bắt buộc; không xác minh | **Không bao giờ** | Dùng nhận thông báo, lấy lại mật khẩu. **[Đề xuất]** Nhập hai lần khi đăng ký |
| Mật khẩu | Lưu bản băm (**[Đề xuất]** Argon2id) | – | |
| Họ tên | Bắt buộc | Có (với tác giả) | |
| ID tài khoản | Duy nhất, do hệ thống cấp, không đổi (QT-29) | Có trong đường dẫn chia sẻ, không hiện kèm tên ở trang công khai **[Đề xuất]** | TK-12 |
| Vai trò | Giáo viên, BTV, Admin | – | |
| Trạng thái tài khoản | Hoạt động, Tạm khóa, Đã xoá | – | Mục 5.1 |
| Trạng thái quyền viết bài | Chưa xin, Chờ duyệt, Đã duyệt, Từ chối | – | Mục 5.1 |
| Lý do từ chối gần nhất | Chữ | – | Lịch sử giữ ở nhật ký tài khoản |
| Thời điểm đăng ký | | – | Đếm chỉ số 15.000 |

**Hồ sơ tác giả** (bắt buộc khi đăng ký tác giả hoặc nâng lên tác giả)

| Trường | Chọn | Công khai |
|---|---|---|
| Trường | Một (chữ tự do **[Đề xuất]**) | Có |
| Tỉnh thành | Một, trong 34 tỉnh | Có |
| Cấp học | Nhiều; **tự điền từ khối dạy** (1–5 → Tiểu học, 6–9 → THCS, 10–12 → THPT), không nhập riêng | Không hiện riêng; chỉ dùng cho bộ lọc trang Cộng đồng |
| Khối dạy | Nhiều | Có |
| Môn | Nhiều | Có |
| Ảnh tác giả | Một, không bắt buộc; không có thì dùng ảnh mặc định | Có |

Thông tin công khai của tác giả gồm: họ tên, ảnh tác giả (nếu có, chốt 27/12/2026), trường, tỉnh thành, môn, khối dạy và số bài đã đăng (điều khoản Điều 4).

**Đăng ký nhận tin**

| Trường | Chọn | Ghi chú |
|---|---|---|
| Môn quan tâm | Chọn từ danh mục môn của tạp chí | **[Đề xuất]** Chọn nhiều |
| Lớp quan tâm | Chọn từ danh mục lớp của tạp chí | **[Đề xuất]** Chọn nhiều |
| Nhận email tuần | Bật, tắt | **[Đề xuất]** Tắt khi người nhận bấm "Hủy đăng ký" ở hòm thư |

**Điều khoản**

| Dữ liệu | Nội dung |
|---|---|
| Phiên bản điều khoản | Số phiên bản, nội dung, ngày hiệu lực |
| Lần đồng ý | Tài khoản, phiên bản, thời điểm đồng ý. Chỉ phát sinh khi đăng ký tác giả hoặc nâng lên tác giả |
| Lần thông báo phiên bản mới | **[Đề xuất]** Tài khoản, phiên bản, thời điểm gửi thông báo. Làm căn cứ vì phiên bản mới không có lượt bấm đồng ý |

**Dữ liệu phụ trợ:** phiên đăng nhập, lần đăng nhập sai, mã đặt lại mật khẩu (chỉ lưu bản băm **[Đề xuất]**), nhật ký sự kiện tài khoản, đề nghị xoá tài khoản.

### 4.2 Danh mục

| Dữ liệu | Nội dung |
|---|---|
| Tỉnh thành | 34 đơn vị hành chính cấp tỉnh từ 01/7/2025. Danh sách ở `References/danh-sach-34-tinh-thanh.md` |
| Cây chuyên đề | Mỗi nút: nút cha, loại (Môn, Lớp, Nhóm, Chuyên đề), mã x.y với chuyên đề học tập, tên, thứ tự, đang dùng hay đã ẩn, nguồn (GDPT 2018 hoặc Admin tạo). Mục 6.5 |
| Cấp học | Tiểu học (lớp 1–5), THCS (6–9), THPT (10–12) |
| Thể loại | 4 loại: Hướng dẫn giải bằng CASIO, Ứng dụng phần mềm, Kinh nghiệm dạy học, Đề và lời giải |
| Thẻ | Tự do, giáo viên gõ |
| Chủ đề hình minh họa | 8 chủ đề (mục 6.3.7), bổ sung sau |
| Ngày nghỉ lễ | Ngày, tên. Admin khai báo |
| Từ cấm | Danh sách dùng cho lọc bình luận |

### 4.3 Bài viết và phiên bản

Một bài có nhiều phiên bản. Người đọc luôn thấy **phiên bản đang hiển thị**; giáo viên sửa trên **phiên bản đang soạn**. Cách tách này đáp ứng yêu cầu "bài đã xuất bản được sửa thì duyệt lại, trong lúc chờ bản cũ vẫn hiển thị".

**Bài (`articles`)**

| Trường | Ý nghĩa |
|---|---|
| Mã số bài | Dùng trong đường dẫn |
| Tác giả | Tài khoản viết bài |
| Trạng thái bài | Mục 5.2 |
| Phiên bản đang hiển thị | Rỗng nếu chưa từng xuất bản |
| Phiên bản đang soạn | Bản đang sửa hoặc đang chờ duyệt |
| Thời điểm xuất bản lần đầu | Đếm "bài mới trong tháng" |
| Thời điểm gỡ, người gỡ, lý do gỡ | Khi Admin gỡ |
| Dấu "đang được xem" | BTV đang mở xem, thời điểm. **[Đề xuất]** Hết hiệu lực sau 30 phút không thao tác |
| Ghim nổi bật | Người ghim, thời điểm ghim. BTV, Admin ghim |
| Thời điểm khôi phục, người khôi phục, lý do | Khi Admin khôi phục bài Đã gỡ |

**Phiên bản bài (`article_revisions`)**

| Trường | Ràng buộc |
|---|---|
| Số thứ tự phiên bản | Tăng dần trong một bài |
| Tiêu đề | Tối đa 120 ký tự |
| Sa-pô | Tối đa 300 ký tự |
| Cấp học | Một |
| Lớp | Nhiều, thuộc cấp học đã chọn |
| Môn | Một |
| Chuyên đề | Ít nhất một khi gửi duyệt (thể loại Đề và lời giải dùng Loại đề thay cho Chuyên đề); thuộc đúng môn và một trong các lớp đã chọn |
| Thể loại | Một |
| Loại đề | Nhiều, chỉ dùng cho thể loại Đề và lời giải và thay cho Chuyên đề (PL-04) (chốt 27/12/2026) |
| Thẻ | Nhiều, tự do |
| Ảnh bìa | Mã ảnh và vùng cắt |
| Phần mềm | Tên, phiên bản. Chỉ nhận khi thể loại là Ứng dụng phần mềm; không bắt buộc |
| Bản chụp tác giả | Họ tên, trường, tỉnh của tác giả, chụp lại lúc phiên bản được xuất bản. Trang bài hiện bản chụp; trang tác giả hiện hồ sơ hiện tại |
| Nội dung | Cây khối có cấu trúc (mục 4.4) |
| Chữ thuần để tìm kiếm | **[Đề xuất]** Gồm cả nhãn phím CASIO |
| Thời điểm tạo, gửi duyệt, có kết quả; người quyết định | |
| Số khóa phiên bản | **[Đề xuất]** Chống hai thẻ trình duyệt ghi đè nhau |

**Nhật ký duyệt (`review_events`)**: bài, phiên bản, trạng thái cũ, trạng thái mới, người thao tác, thời điểm, nhận xét, cờ **tự duyệt**, cờ **rút bài**.

**Góp ý (`review_comments`)**: phiên bản, mã khối, người góp ý, nội dung, thời điểm. **[Đề xuất]** Khối bị xoá thì góp ý chuyển vào nhóm "Khối đã xoá".

### 4.4 Nội dung bài: các loại khối

Nội dung lưu dạng dữ liệu có cấu trúc (**[Đề xuất]** JSON theo một lược đồ dùng chung cho máy chủ và giao diện). Mỗi khối có **mã khối cố định**, không trùng trong bài, để góp ý bám đúng chỗ.

| Khối | Dữ liệu | Máy chủ kiểm tra khi lưu |
|---|---|---|
| Đoạn văn, tiêu đề, bảng, hộp ghi nhớ | Chữ và định dạng | **[Đề xuất]** Chỉ định dạng cho phép; liên kết chỉ `http`, `https` |
| Công thức | Mã LaTeX | **[Đề xuất]** Không nhận lệnh nguy hiểm (liên kết `javascript:`) |
| Khối CASIO | Đời máy, keylog (chia nhóm có tên việc), số lượt và số bước, ảnh LCD (một ảnh kết quả hoặc ảnh sau từng phím), chú thích, kết quả | Mục 6.4 |
| Ảnh | Mã tệp | Tệp thuộc bài này hoặc thuộc kho chung (QT-13) |
| Hình minh họa | Mã hình, kiểu (nét đen trắng hoặc màu phẳng), lớp chú thích | Hình đã được duyệt vào thư viện. **[Đề xuất]** Tọa độ chú thích trong khoảng 0–1 |
| Video tải lên | Mã tệp | Tối đa 20MB |
| Video YouTube | Mã video | **[Đề xuất]** Chỉ nhận đường dẫn YouTube, lưu mã video |

### 4.5 Tệp và kho

| Dữ liệu | Trường chính | Quy tắc |
|---|---|---|
| Tệp (`media`) | Chủ sở hữu, bài dùng, loại (ảnh, video, ảnh LCD, hình đề xuất), phạm vi (của bài / kho chung), các bản thu nhỏ, cỡ, định dạng, mã băm | Phạm vi "của bài" chỉ dùng cho đúng bài đó |
| Kho ảnh bìa | Ảnh, nhãn môn, nhãn chuyên đề, nguồn, quyền sử dụng, số bài đang dùng | Admin quản lý |
| Thư viện hình minh họa | Hình (SVG), chủ đề hình, từ khóa, kiểu nét, kiểu màu, nguồn, giấy phép, tác giả, trạng thái duyệt | Admin đưa vào; giáo viên đề xuất, Admin duyệt |

### 4.6 Tương tác và số liệu

| Dữ liệu | Trường chính |
|---|---|
| Bình luận | Bài, bình luận gốc (nếu là trả lời; chỉ một tầng), tên hiển thị, email (không bắt buộc, chỉ BTV xem), tài khoản (nếu đã đăng nhập), nội dung (≤ 2.000 ký tự), mã thiết bị, IP (**[Đề xuất]** lưu dạng băm có khóa), trạng thái, thời điểm |
| Báo cáo bình luận | Bình luận, mã quy tắc Q1–Q5, mã thiết bị, thời điểm |
| Thao tác kiểm duyệt | Bình luận, người xử lý, hành động, mã quy tắc, mức chặn, thời điểm |
| Chặn | Thiết bị hoặc IP, thời hạn (7 ngày, 30 ngày, vĩnh viễn), lý do |
| Thích | Bài, mã thiết bị. Mỗi thiết bị một lượt |
| Bài đã lưu | Tài khoản, bài. Khách: chỉ lưu trên trình duyệt |
| Lượt đọc | Bài, mã thiết bị, ngày. Duy nhất theo (bài, thiết bị, ngày) |
| Đường dẫn đã chia sẻ | Tài khoản, loại (bài viết, sự kiện Lịch), bài hoặc sự kiện, thời điểm chia sẻ lần đầu. Duy nhất theo (tài khoản, bài hoặc sự kiện) **[Đề xuất]** |
| Điểm Đại sứ | Tài khoản, tháng, bốn thành phần điểm, tổng điểm; lựa chọn hiện tên lưu ở tài khoản **[Đề xuất]** |
| Người truy cập từ đường dẫn | Đường dẫn đã chia sẻ, mã thiết bị, thời điểm. Duy nhất theo (đường dẫn, thiết bị) **[Đề xuất]** |
| Sự kiện người đọc | Thời gian đọc, lượt bấm "Bấm thử" |

### 4.7 Thông báo, nhật ký, cài đặt

| Dữ liệu | Nội dung |
|---|---|
| Thông báo trong web | Người nhận, loại, nội dung, đường dẫn, đã đọc chưa |
| Hàng gửi email | Người nhận, mẫu thư, trạng thái gửi, số lần thử |
| Nhật ký quản trị | Mọi thao tác của BTV, Admin. **[Đề xuất]** Chỉ thêm, không sửa, không xoá |
| Cài đặt | Các tham số ở mục 9 |

### 4.8 Lưu giữ và xoá dữ liệu

| Tình huống | Giữ | Xoá |
|---|---|---|
| Xoá tài khoản chưa có bài xuất bản và chưa từng xin quyền viết bài | Không có gì cần giữ | Toàn bộ tài khoản, xoá ngay khi giáo viên xác nhận, không qua Admin |
| Xoá tài khoản khác | Bài đã xuất bản, kèm bản chụp tên tác giả, trường, tỉnh lúc xuất bản; ảnh tự tải lên đang nằm trong bài đã xuất bản (kể cả ảnh bìa), vẫn chỉ dùng cho bài đó; trang tác giả cùng ảnh tác giả (chốt 27/12/2026), kèm dòng "Tác giả không còn hoạt động trên tạp chí"; ảnh đã vào kho chung | Số điện thoại, email, mật khẩu, phiên đăng nhập; nháp, bài bị từ chối, bài chờ duyệt, bài cần chỉnh sửa; ảnh tự tải lên không nằm trong bài đã xuất bản (trừ ảnh tác giả) |
| Bài đã xuất bản có bản sửa đang chờ khi xoá tài khoản | **[Đề xuất]** Bản đang hiển thị | **[Đề xuất]** Bản sửa |
| Tệp không còn bài nào dùng | Tệp thuộc bài đã từng xuất bản (**[Đề xuất]**, vì phiên bản cũ còn trỏ tới) | **[Đề xuất]** Việc nền dọn sau 30 ngày |
| IP của người bình luận | **[Đề xuất]** Bản băm có khóa | **[Đề xuất]** Không giữ IP gốc lâu dài |
| Xoá tài khoản có bài, bình luận Diễn đàn đã hiện | Bài và bình luận đã hiện; tên người đăng kèm dòng "Thành viên không còn hoạt động" (chốt 28/12/2026) | **[Đề xuất]** Bài Diễn đàn đang chờ duyệt hoặc bị từ chối |
| Số liệu hoạt động khi xoá tài khoản **[Đề xuất]** | ID được giữ riêng để không cấp lại | Đường dẫn đã chia sẻ và số người truy cập. Đường dẫn cũ vẫn mở được trang, chỉ không đếm nữa |

### 4.9 Lịch và Diễn đàn

| Dữ liệu | Trường chính |
|---|---|
| Sự kiện | Tên, thời gian, đường dẫn đăng ký, đường dẫn tham gia (nếu có); loại (Thi, Tập huấn, Sự kiện), mô tả ngắn, địa điểm nếu tổ chức trực tiếp; trạng thái (Bình thường, Đã huỷ); người tạo, thời điểm tạo và sửa. **[Đề xuất]** Thời gian kết thúc không bắt buộc. "Đã diễn ra" tính từ thời gian, không lưu thành trạng thái |
| Thông báo sự kiện đã gửi | Sự kiện, tài khoản đã nhận. Dùng để báo lại đúng người khi đổi thời gian hoặc huỷ |
| Chuyên mục Diễn đàn | Tên, loại (theo môn hoặc chung), môn (với chuyên mục theo môn), thứ tự, ẩn hay hiện. Có sẵn 6 chuyên mục theo 6 môn |
| Bài Diễn đàn | Người đăng, chuyên mục, trạng thái (mục 5.6), bản đang hiển thị, bản đang chờ duyệt, thời điểm |
| Phiên bản bài Diễn đàn | Tiêu đề, nội dung (chữ, ảnh, công thức; không có khối CASIO), thời điểm gửi, hạn duyệt (tính và lưu lúc gửi), kết quả, người duyệt, lý do từ chối. **[Đề xuất]** Tiêu đề ≤ 150 ký tự, nội dung ≤ 10.000 ký tự, tối đa 5 ảnh |
| Bình luận Diễn đàn | **[Đề xuất]** Dùng chung dữ liệu bình luận ở mục 4.6, gắn với bài Diễn đàn thay cho bài tạp chí. Luôn có tài khoản, vì khách không bình luận trên Diễn đàn |

---

## 5. Máy trạng thái

Mọi lần đổi trạng thái ghi nhật ký theo QT-27. **[Đề xuất]** Mỗi loại đối tượng chỉ đổi trạng thái qua một hàm duy nhất ở máy chủ; hàm này kiểm tra quyền, kiểm tra trạng thái hiện tại, ghi nhật ký và xếp thông báo trong cùng một giao dịch.

### 5.1 Tài khoản

**Vì sao tách hai trường** (An Yênnn duyệt 21/12/2026). Bản backend (16/12/2026) dùng một máy trạng thái: Chờ duyệt → Hoạt động → Tạm khóa, có nhánh Từ chối. Ngày 21/12/2026 có thêm giáo viên nhận tin: dùng ngay không cần duyệt, và nâng lên tác giả **trên chính tài khoản đó**. Một trường duy nhất không diễn tả được "đang nhận tin bình thường, đồng thời đang chờ duyệt quyền viết bài". Vì vậy tách:
- **Trạng thái tài khoản**: Hoạt động, Tạm khóa, Đã xoá. Quyết định có đăng nhập được không.
- **Trạng thái quyền viết bài**: Chưa xin, Chờ duyệt, Đã duyệt, Từ chối. Quyết định có gửi bài duyệt được không.

Các ý đã chốt (đăng ký tác giả phải chờ Admin duyệt; chờ duyệt và bị từ chối vẫn soạn nháp; tạm khóa thì bài giữ, rời bảng xếp hạng) giữ nguyên ý nghĩa.

**Trạng thái tài khoản**

| Từ | Sang | Ai | Điều kiện | Kết quả |
|---|---|---|---|---|
| (chưa có) | Hoạt động | Giáo viên | Đăng ký hợp lệ (TK-01, TK-02) | Đăng nhập được ngay |
| Hoạt động | Tạm khóa | Admin | **[Đề xuất]** Ghi lý do | Huỷ mọi phiên đăng nhập ngay. Bài đã xuất bản vẫn hiển thị. Rời bảng xếp hạng, không tính vào số tác giả |
| Tạm khóa | Hoạt động | Admin | | Quay lại như trước khi khóa |
| Hoạt động | Đã xoá | Giáo viên | Chưa có bài nào được xuất bản và chưa từng xin quyền viết bài; đã nhập lại mật khẩu (TK-10) | Xoá ngay, không qua Admin |
| Hoạt động | Đã xoá | Admin | Các tài khoản khác: có đề nghị xoá của chính giáo viên (TK-10) | Thực hiện mục 4.8 |
| Tạm khóa | Đã xoá | Admin | Giáo viên xin xoá qua thông tin liên hệ ở điều khoản; Admin xác minh | Thực hiện mục 4.8 |

**Trạng thái quyền viết bài**

| Từ | Sang | Ai | Điều kiện | Kết quả |
|---|---|---|---|---|
| (chưa có) | Chưa xin | Giáo viên | Đăng ký nhánh nhận tin | |
| (chưa có) hoặc Chưa xin | Chờ duyệt | Giáo viên | Hồ sơ tác giả đủ; đã đánh dấu đồng ý điều khoản bản hiện hành | Lưu thời điểm và phiên bản điều khoản. Vào hàng chờ tài khoản. Thông báo Admin |
| Chờ duyệt | Đã duyệt | Admin | | Gửi được bài. Có hồ sơ công khai. Thông báo trong web và email |
| Chờ duyệt | Từ chối | Admin | **Bắt buộc lý do** | Thông báo trong web và email kèm lý do |
| Từ chối | Chờ duyệt | Giáo viên | Đã sửa hồ sơ; không tạo tài khoản mới | Lịch sử từ chối được giữ |

### 5.2 Bài viết

Trạng thái: **Nháp, Chờ duyệt, Cần chỉnh sửa, Từ chối, Đã xuất bản, Đã gỡ.**

| Từ | Sang | Ai | Điều kiện | Kết quả |
|---|---|---|---|---|
| (chưa có) | Nháp | Giáo viên có tài khoản Hoạt động và quyền viết bài khác "Chưa xin"; BTV; Admin | | Tạo bài và phiên bản 1 |
| Nháp | Chờ duyệt | Tác giả bài | Quyền viết bài Đã duyệt (BTV, Admin luôn được); đủ điều kiện gửi duyệt (ST-09) | Ghi thời điểm gửi. Vào hàng chờ bài. Thông báo BTV, Admin |
| Chờ duyệt | Nháp (rút bài) | Tác giả bài | Chưa có BTV đang xem bài | Ghi nhật ký có cờ rút bài |
| Chờ duyệt | Đã xuất bản | BTV, Admin (kể cả bài của chính mình) | | Phiên bản này thành bản đang hiển thị. Lần đầu thì ghi thời điểm xuất bản lần đầu. Tự duyệt thì nhật ký có cờ tự duyệt. Cập nhật ngay bảng xếp hạng và các trang liên quan. Thông báo tác giả |
| Chờ duyệt | Cần chỉnh sửa | BTV, Admin | **[Đề xuất]** Có ít nhất một góp ý hoặc nhận xét | Thông báo tác giả |
| Chờ duyệt | Từ chối | BTV, Admin | **Bắt buộc lý do** | Thông báo tác giả kèm lý do |
| Cần chỉnh sửa | Chờ duyệt | Tác giả bài | Kiểm tra lại đủ điều kiện gửi duyệt | Thời điểm gửi mới |
| Đã xuất bản | Đã xuất bản, có bản sửa | Tác giả bài | | Chép bản đang hiển thị thành phiên bản mới (Nháp). Người đọc vẫn thấy bản cũ |
| Bản sửa: Nháp → Chờ duyệt → Đã xuất bản | | Như các dòng trên | Như các dòng trên | Duyệt xong thì bản sửa thành bản đang hiển thị. Không tính là bài mới |
| Đã xuất bản | Đã gỡ | Admin | **[Đề xuất]** Bắt buộc lý do | Bài biến mất khỏi Cổng đọc, Cộng đồng, tìm kiếm. **[Đề xuất]** Trang bài trả mã 410 |
| Từ chối | (trạng thái cuối) | | Không gửi lại được bài này | Tác giả chép được thành bài nháp mới (bài mới, gửi duyệt như bài mới) |
| Đã gỡ | Đã xuất bản (khôi phục) | Admin | Bắt buộc lý do | Đường dẫn giữ nguyên. Không tính là bài mới (thời điểm xuất bản lần đầu giữ nguyên). Thông báo tác giả |
| Nháp, Cần chỉnh sửa, Từ chối (bài chưa từng xuất bản) | (xoá) | Tác giả bài | Hỏi xác nhận | Nhật ký giữ dòng "tác giả xoá bài" |

Ghi chú:
- **Tự duyệt.** Bài của BTV, Admin vẫn đi qua Chờ duyệt (**[Đề xuất]**, để kiểm tra đủ điều kiện) rồi chính người đó duyệt được.
- **Đang được xem.** **[Đề xuất]** Khi BTV mở bài trong hàng chờ, máy chủ ghi dấu "đang được X xem". Dấu hết hiệu lực sau 30 phút không thao tác hoặc khi BTV đóng bài mà chưa quyết định. Lệnh rút và lệnh mở bài kiểm tra nhau trong cùng một giao dịch.
- **Bản sửa bị trả về hoặc từ chối** (chốt 22/12/2026). Bản đang hiển thị giữ nguyên. Bị trả về: tác giả sửa tiếp rồi gửi lại. Bị từ chối: bản sửa đóng lại; muốn sửa nữa thì tạo bản sửa mới từ bản đang hiển thị.
- **Bài đã từng xuất bản** không xoá được; tác giả chỉ xoá được bản sửa đang soạn. Gỡ bài là quyền riêng của Admin.
- **Đã gỡ:** tác giả thấy bài trong Bài của tôi với trạng thái và lý do gỡ; không tự sửa hay gửi lại.

### 5.3 Bình luận

| Trạng thái | Người đọc thấy | Do đâu |
|---|---|---|
| Hiển thị | Có | Mặc định, hiện ngay khi gửi |
| Bị giữ lại | Không | Lớp 1 tự động: từ 2 liên kết trở lên, chứa số điện thoại, trùng nội dung, có từ cấm |
| Tự ẩn do báo cáo | Không | Đủ 3 báo cáo từ 3 thiết bị khác nhau |
| Tác giả ẩn tạm | Không | Tác giả bài ẩn; chuyển lên hàng chờ BTV |
| Đã ẩn | Không | BTV quyết định, ghi mã quy tắc |
| Đã xoá | Không | BTV quyết định, ghi mã quy tắc |

| Từ | Sang | Ai |
|---|---|---|
| (gửi) | Hiển thị hoặc Bị giữ lại | Hệ thống (lớp 1) |
| Hiển thị | Tự ẩn do báo cáo | Hệ thống (lớp 2) |
| Hiển thị | Tác giả ẩn tạm | Tác giả bài |
| Bị giữ lại, Tự ẩn do báo cáo, Tác giả ẩn tạm | Hiển thị (Giữ), Đã ẩn, Đã xoá | BTV, Admin |
| Hiển thị | Đã ẩn, Đã xoá | BTV, Admin **[Đề xuất]** |

### 5.4 Hình minh họa giáo viên đề xuất

| Từ | Sang | Ai | Kết quả |
|---|---|---|---|
| (gửi) | Chờ duyệt | Giáo viên tác giả | Vào danh sách hình đề xuất ở Admin |
| Chờ duyệt | Đã duyệt | Admin | Vào thư viện chung, gắn chủ đề, từ khóa, nguồn, giấy phép |
| Chờ duyệt | Từ chối | Admin | **[Đề xuất]** Ghi lý do |

### 5.5 Đề nghị xoá tài khoản

| Từ | Sang | Ai | Kết quả |
|---|---|---|---|
| (gửi) | Chờ xác nhận | Giáo viên | Đã nhập lại mật khẩu. Vào hàng chờ tài khoản |
| Chờ xác nhận | Đã xác nhận | Admin | Tài khoản sang Đã xoá (mục 4.8) |
| Chờ xác nhận | Đã huỷ | Giáo viên | Admin chưa xác nhận |
| Chờ xác nhận | Bị từ chối | Admin | Bắt buộc lý do (ví dụ nghi người khác dùng tài khoản) |

Tài khoản chưa có bài xuất bản và chưa từng xin quyền viết bài không đi qua máy trạng thái này: xoá ngay (mục 5.1) (chốt 22/12/2026).

### 5.6 Bài Diễn đàn

| Trạng thái | Người đọc thấy |
|---|---|
| Chờ duyệt | Không (người đăng thấy trong mục bài của mình) |
| Hiển thị | Có. Nếu có bản sửa đang chờ duyệt thì vẫn thấy bản cũ |
| Từ chối | Không. Người đăng thấy lý do |
| Đã gỡ **[Đề xuất]** | Không |

| Từ | Sang | Ai | Điều kiện | Kết quả |
|---|---|---|---|---|
| (gửi) | Chờ duyệt | Giáo viên | Tài khoản Hoạt động | Hạn duyệt 1 ngày làm việc, tính và lưu lúc gửi (như QT-17). BTV, Admin nhận thông báo trong web |
| (gửi) | Hiển thị | BTV, Admin | Bài của chính BTV, Admin | Hiện ngay. Nhật ký ghi rõ |
| Chờ duyệt | Hiển thị | BTV, Admin | | Người đăng nhận thông báo trong tài khoản |
| Chờ duyệt | Từ chối | BTV, Admin | **Bắt buộc lý do** | Người đăng nhận thông báo trong tài khoản, kèm lý do |
| Từ chối | Chờ duyệt | Người đăng | **[Đề xuất]** Sửa rồi gửi lại; tính là một lần gửi mới | Hạn duyệt tính lại từ lúc gửi |
| Hiển thị | Hiển thị, có bản sửa chờ duyệt | Người đăng | Sửa bài đã duyệt | Bản cũ vẫn hiện tới khi bản sửa được duyệt. **[Đề xuất]** Bản sửa bị từ chối thì bản cũ giữ nguyên |
| Hiển thị | Đã gỡ | BTV, Admin | **[Đề xuất]** Ghi mã quy tắc Q1–Q5 | Bài không còn hiện. Người đăng nhận thông báo kèm lý do |
| Chờ duyệt, Từ chối | (xoá hẳn) | Người đăng | **[Đề xuất]** | |
| Hiển thị | (xoá hẳn) | Người đăng | **[Đề xuất]** Bài chưa có bình luận nào | |

---

## 6. Đặc tả chức năng theo phân hệ

Mỗi chức năng ghi: **Ai** (tác nhân), **Điều kiện** (trước khi làm), **Luồng** (các bước chính), **Ngoại lệ**, **Kết quả** (sau khi làm xong).

### 6.1 Cổng đọc

**CD-01 Trang chủ**
- **Ai:** mọi người.
- **Nội dung:**
  - Thanh đầu trang (mục 1.3).
  - Bài nổi bật: bài có khối CASIO thì máy tính chạy đúng chuỗi phím đã lưu trong bài; bài khác dùng ảnh bìa tĩnh; chuyển động nằm ở khung, không dựng riêng cho từng bài. Bài có nhiều khối CASIO thì chạy khối đầu tiên (chốt 27/12/2026). Kèm nhãn, tiêu đề, sa-pô, tác giả. BTV hoặc Admin ghim bài; không có bài ghim thì tự lấy bài xuất bản gần nhất (chốt 22/12/2026).
  - Bài mới nhất.
  - **Thư viện bài viết** (chốt 27/12/2026): sáu thẻ môn lật 3D. Mặt trước: hình minh họa và số bài. Mặt sau: số bài theo lớp và các chủ đề tiêu biểu.
  - Đọc nhiều tuần này. **[Đề xuất]** Tính theo lượt đọc (QT-20) của 7 ngày gần nhất.
  - Cộng đồng: số tác giả, số bài viết tạp chí, số bài trao đổi Diễn đàn (thêm 02/01/2027), số giáo viên đã đăng ký (nhãn hiển thị "giáo viên tham gia cộng đồng", An Yênnn yêu cầu 28/12/2026); top 5 tác giả; nút "Xem toàn bộ" mở CD-07. Khu này dùng cho tác giả có nhiều bài nhất (An Yênnn yêu cầu 28/12/2026). **[Đề xuất]** Tiêu đề khu "Tác giả đóng góp nhiều nhất". Người đứng đầu có khung lớn (ảnh, trường, tỉnh, môn, số bài, bài mới nhất), hạng 2–5 là danh sách, bốn con số nằm một hàng bên dưới; mở sẵn toàn thời gian; cùng cách xếp hạng với CD-07. Hai mốc: Toàn thời gian và Tháng này (An Yênnn yêu cầu 28/12/2026).
  - Chuỗi chuyên đề.
  - **Nhận tin tức bài viết** (chốt 27/12/2026): chọn môn, lớp bằng danh sách sổ xuống, nhập số điện thoại và email. Bấm Đăng ký thì sang trang đăng ký (TK-01), giữ nội dung đã nhập để bổ sung họ tên và mật khẩu.
  - Chân trang: thông tin liên hệ, ba kênh Facebook, YouTube, TikTok, các đường dẫn phụ, dòng "Bài đã xuất bản thuộc BITEX." Chỉ hiện ở trang bạn đọc.
- **Thẻ bài** ở mọi danh sách (chốt 27/12/2026): tiêu đề, họ tên và đơn vị của tác giả.
- **Kết quả:** chỉ hiện bài Đã xuất bản (không gồm Đã gỡ).

**CD-02 Trang môn, trang lớp, trang chuyên đề**
- **Ai:** mọi người.
- **Luồng:** người đọc mở trang theo môn, lớp hoặc chuyên đề; lọc thêm theo nhiều tiêu chí (môn, lớp, chuyên đề, thể loại **[Đề xuất]**).
- **Khung lọc** (chốt 27/12/2026): lúc đầu chỉ có Môn và Lớp, dạng danh sách sổ xuống, chọn mục nào trước cũng được. Chọn đủ hai mục thì chuyên đề tương ứng mới hiện, kèm nhóm Đề và lời giải với các loại đề hợp lớp (PL-04). Một đề gắn nhiều loại thì có mặt ở từng loại.
- **Danh sách** (chốt 27/12/2026): mỗi bài có hình bìa; hàng nút chuyên đề kèm số bài để lọc nhanh.
- **Quy tắc:** bộ chọn cây chuyên đề chỉ hiện nhánh khớp môn, lớp đã chọn. **[Đề xuất]** Tìm chuyên đề có dấu hay không dấu đều được.
- **Kết quả:** danh sách bài Đã xuất bản khớp bộ lọc. Chuyên đề Admin đã ẩn: **[Đề xuất]** trang vẫn mở được cho bài cũ.

**CD-03 Trang bài**
- **Ai:** mọi người.
- **Điều kiện:** bài Đã xuất bản. Bài Đã gỡ: **[Đề xuất]** báo "Bài đã được gỡ", mã 410.
- **Bố cục:**
  - Đầu bài (chốt 27/12/2026): số lượt xem, số bình luận (tính cả câu trả lời), số lượt thích.
  - Máy tính: ba cột. Trái: ảnh tác giả (không có thì ảnh mặc định), tác giả, trường, tỉnh, môn, khối dạy, thẻ, tên phần mềm (bài Ứng dụng phần mềm), nút In/PDF. Giữa: thân bài. Phải: mục lục, khối Cùng chuyên đề (có hình từng bài và nút xem cả chuyên đề).
  - Điện thoại: một cột; khối Cùng chuyên đề nằm ngay sau bài (chốt 27/12/2026).
- **Nội dung hiển thị:** phiên bản đang hiển thị; khối CASIO (CA-04, CA-05); công thức (**[Đề xuất]** nút "Sao chép LaTeX"); hình minh họa kèm lớp chú thích; video; bình luận (TT-01), mục này mang tên **"Hỏi đáp"**; nút Thích, Lưu bài, Chia sẻ có biểu tượng. Dòng bản quyền "Bài đã xuất bản thuộc BITEX." ở chân trang; bỏ câu nhắc chia sẻ bằng đường dẫn (chốt 27/12/2026).
- **Đường dẫn:** **[Đề xuất]** `/bai/{mã-số}-{tiêu-đề-không-dấu}`. Tìm bài theo mã số; phần chữ sai thì chuyển hướng 301. Đường dẫn đã chia sẻ không hỏng khi đổi tiêu đề.
- **Thẻ chia sẻ:** tiêu đề, sa-pô, ảnh bìa (**[Đề xuất]** bản 1200 × 630).
- **Kết quả:** ghi một lượt đọc theo TT-08.
- **Không bao giờ hiện:** số điện thoại, email của tác giả.

**CD-04 Tìm kiếm**
- **Ai:** mọi người.
- **Dữ liệu vào:** từ khóa, có dấu hoặc không dấu.
- **Phạm vi tìm:** tiêu đề, sa-pô, tên chuyên đề, thẻ, tên tác giả, nội dung, **[Đề xuất]** nhãn phím CASIO.
- **Quy tắc:**
  - Gõ không dấu vẫn ra kết quả có dấu ("dinh parabol" tìm được "đỉnh parabol").
  - "Hoá" và "Hóa" coi là một.
  - **[Đề xuất]** Kết quả đúng dấu xếp trước; gõ sai nhẹ thì gợi ý.
- **Kết quả:** chỉ bài Đã xuất bản.

**CD-05 Lưu trữ theo tháng**
- **Ai:** mọi người.
- **Kết quả:** danh sách bài theo tháng xuất bản. **[Đề xuất]** Theo tháng xuất bản lần đầu. Không gồm bài Đã gỡ.
- Từ "Lưu trữ" chỉ dùng cho chức năng này, không dùng cho trạng thái bài.

**CD-06 Trang tác giả**
- **Ai:** mọi người.
- **Nội dung:** họ tên, ảnh tác giả, trường, tỉnh, môn, khối dạy, số bài đã đăng, danh sách bài Đã xuất bản, lọc được theo lớp. Bấm tên tác giả ở mọi nơi đều mở trang này (chốt 27/12/2026).
- **Tác giả đã xoá tài khoản:** giữ trang và ảnh tác giả (chốt 27/12/2026), liệt kê bài đã xuất bản, kèm dòng "Tác giả không còn hoạt động trên tạp chí".
- **Tác giả bị tạm khóa:** trang vẫn mở, liệt kê bài đã xuất bản, **không** ghi tài khoản bị khóa (chốt 22/12/2026).
- **Biên tập viên, Admin:** có trang tác giả như giáo viên (chốt 22/12/2026).
- **Thông tin hiển thị:** trang tác giả hiện hồ sơ hiện tại; trang bài hiện bản chụp lúc xuất bản (mục 4.3).
- Giáo viên nhận tin không có trang tác giả.

**CD-07 Cộng đồng tác giả**
- **Ai:** mọi người.
- **Bốn con số** (An Yênnn yêu cầu tách số bài viết và số bài Diễn đàn 02/01/2027):
  - Số tác giả: giáo viên có quyền viết bài Đã duyệt và đang Hoạt động. Tạm khóa, Đã xoá, BTV, Admin không tính (chốt 22/12/2026).
  - Số bài viết tạp chí (trước đây là "bài đã đăng"): bài Đã xuất bản (không gồm Nháp, Chờ duyệt, Từ chối, Đã gỡ). Bài của tác giả tạm khóa hoặc đã xoá, và bài của BTV, Admin, vẫn tính. Bài sửa và duyệt lại vẫn là một bài.
  - Số bài trao đổi Diễn đàn: **[Đề xuất]** chỉ tính bài đang hiện; bài chờ duyệt, bị từ chối, đã gỡ không tính.
  - Số giáo viên đã đăng ký: gồm nhận tin và tác giả, không tính nhân viên BITEX. Chỉ tính tài khoản chưa xoá (Hoạt động, Tạm khóa) (chốt 23/12/2026, M28).
- **Bảng xếp hạng:**
  - Chỉ gồm giáo viên tác giả đang Hoạt động; không có BTV, Admin.
  - Xếp theo số bài đã xuất bản, cao xuống thấp. **[Đề xuất]** Bằng số bài thì ai đạt số đó sớm hơn đứng trước.
  - Mỗi dòng: thứ hạng, họ tên, trường, tỉnh, môn, số bài. Bấm tên mở trang tác giả.
- **Bộ lọc:** toàn thời gian; tháng này (An Yênnn bỏ mốc "năm học này" 28/12/2026); theo môn, cấp học, tỉnh thành.
- **Kết quả:** cập nhật ngay khi một bài được duyệt xuất bản.

**CD-08 In/PDF**
- **Ai:** mọi người.
- **Kết quả:** bản in giữ font web. **[Đề xuất]** Ẩn thanh đầu, cột phải, bình luận, nút bấm. Khối CASIO in chuỗi phím (vẽ từ bộ hình phím) và ảnh màn hình. Cuối trang in đường dẫn bài và dòng bản quyền.

**CD-09 Chia sẻ đường dẫn**
- **Ai:** mọi người. Không cần đăng nhập.
- **Kết quả:** bấm Chia sẻ thì hiện đường dẫn bài để sao chép (chốt 27/12/2026). Đây là cách dùng lại bài **duy nhất** được phép.
- **Gắn ID** (An Yênnn yêu cầu 29/12/2026): giáo viên đã đăng nhập thì đường dẫn có ID của giáo viên để đếm số người truy cập (TK-12). **[Đề xuất]** Dạng `?gt=<ID>`. Khách thì đường dẫn không có ID, kèm lời mời đăng nhập.
- **[Đề xuất]** Mở trang xong thì bỏ phần `gt` trên thanh địa chỉ, để người xem chép lại không mang ID của người khác. Đường dẫn chuẩn cho máy tìm kiếm không có `gt`.

**CD-10 Cài như ứng dụng (PWA)**
- **Ai:** mọi người dùng điện thoại.
- **Phạm vi:** đọc bài, tìm kiếm, lưu bài; với tác giả thêm Bài của tôi và đọc góp ý. Không thông báo đẩy.
- **Biểu tượng:** logo BITEX EDU thu nhỏ từ `assets/brand/bitexedu-logo-goc.png`, không chỉnh logo. **[Đề xuất]** Đặt logo trên nền trắng; bản "maskable" chừa lề.
- **[Đề xuất]** Bộ nhớ đệm ngoại tuyến chỉ giữ khung giao diện và tệp tĩnh, không lưu dữ liệu cá nhân. iPhone cần trang hướng dẫn "Thêm vào MH chính".

### 6.2 Tài khoản

**TK-01 Đăng ký giáo viên nhận tin**
- **Ai:** khách.
- **Dữ liệu vào:** họ tên, số điện thoại, email, mật khẩu, môn quan tâm, lớp quan tâm.
- **Điều kiện:** số điện thoại (sau chuẩn hoá) chưa có tài khoản; email có giá trị.
- **Luồng:**
  1. Khách chọn nhánh "Nhận tin" trên form đăng ký.
  2. Nhập thông tin. Form nhắc kiểm tra kỹ email vì đây là cách duy nhất lấy lại mật khẩu.
  3. Gửi.
- **Ngoại lệ:** số đã đăng ký thì báo lỗi, không tạo tài khoản. Thiếu trường bắt buộc thì báo lỗi tại ô.
- **Kết quả:**
  - Tài khoản Hoạt động, quyền viết bài "Chưa xin", dùng ngay.
  - Không cần Admin duyệt. Không phải đồng ý điều khoản. Không có hồ sơ công khai.
  - Được tính vào tổng số giáo viên đã đăng ký.
  - Bắt đầu nhận email tuần (TB-07).

**TK-02 Đăng ký giáo viên tác giả**
- **Ai:** khách.
- **Dữ liệu vào:** họ tên, số điện thoại, email, mật khẩu, trường, tỉnh thành, cấp học, khối dạy (nhiều), môn (nhiều); ô đồng ý điều khoản. Môn, lớp quan tâm để nhận email tuần: không bắt buộc.
- **Điều kiện:** như TK-01; **phải đánh dấu đồng ý điều khoản** bản hiện hành.
- **Ngoại lệ:** không đánh dấu đồng ý thì không đăng ký được.
- **Kết quả:**
  - Tài khoản Hoạt động; quyền viết bài Chờ duyệt.
  - Lưu thời điểm đồng ý và phiên bản điều khoản.
  - Vào hàng chờ tài khoản; Admin nhận thông báo.
  - Đăng nhập được, soạn nháp được, chưa gửi duyệt được.

**TK-03 Nâng tài khoản nhận tin lên tác giả**
- **Ai:** giáo viên nhận tin đã đăng nhập.
- **Dữ liệu vào:** hồ sơ tác giả (trường, tỉnh thành, cấp học, khối dạy, môn); ô đồng ý điều khoản.
- **Luồng:** bổ sung hồ sơ → đánh dấu đồng ý điều khoản → gửi duyệt.
- **Kết quả:** như TK-02, trên **chính tài khoản đó**. Không đăng ký lại. Môn, lớp quan tâm giữ nguyên.

**TK-04 Đăng nhập**
- **Ai:** mọi tài khoản.
- **Dữ liệu vào:** số điện thoại, mật khẩu.
- **Ngoại lệ:**
  - Sai thông tin: báo lỗi chung, không nói rõ sai số hay sai mật khẩu **[Đề xuất]**.
  - Sai quá số lần: phải chờ. **[Đề xuất]** 5 lần trong 15 phút, tính theo cả số điện thoại và IP.
  - Tài khoản Tạm khóa hoặc Đã xoá: không đăng nhập được.
- **Kết quả:** tạo phiên. **[Đề xuất]** Phiên lưu ở máy chủ (cookie phiên), để tạm khóa có hiệu lực ngay. Nhân viên BITEX đăng nhập trên thiết bị nào thì **[Đề xuất]** đánh dấu thiết bị đó là nội bộ, không tính lượt đọc về sau.

**TK-05 Đăng xuất**
- **Kết quả:** huỷ phiên hiện tại.

**TK-06 Quên mật khẩu**
- **Ai:** người không đăng nhập được.
- **Luồng [Đề xuất]:**
  1. Nhập số điện thoại.
  2. Trang luôn báo cùng một câu: "Nếu số này đã đăng ký, đường dẫn đã được gửi tới email của tài khoản".
  3. Máy chủ gửi đường dẫn tới email đã khai. Đường dẫn dùng một lần, hết hạn sau 30 phút.
  4. Người dùng đặt mật khẩu mới.
- **Ngoại lệ:**
  - Email khai sai: không tự lấy lại được tài khoản.
  - **[Đề xuất]** Tối đa 3 yêu cầu mỗi giờ cho một số.
- **Kết quả:** mật khẩu mới có hiệu lực. **[Đề xuất]** Huỷ mọi phiên cũ; gửi email báo "mật khẩu vừa được đổi".

**TK-07 Đổi mật khẩu**
- **Ai:** người đã đăng nhập.
- **Dữ liệu vào:** mật khẩu cũ, mật khẩu mới.
- **Kết quả:** mật khẩu mới có hiệu lực.

**TK-08 Xem, sửa hồ sơ; gửi duyệt lại**
- **Ai:** người đã đăng nhập.
- **Trang tài khoản của tác giả** (chốt 27/12/2026): thông tin cá nhân, cài đặt, thống kê số bài. Mở từ tên tác giả ở Studio hoặc menu tài khoản.
- **Luồng:** xem hồ sơ (**[Đề xuất]** hiện cả email để tự kiểm tra); sửa họ tên, email, hồ sơ tác giả.
- **Tài khoản bị từ chối quyền viết bài:** xem lý do → sửa hồ sơ → gửi duyệt lại → quyền viết bài về Chờ duyệt.
- **Tác giả đã duyệt sửa hồ sơ** (chốt 22/12/2026): có hiệu lực ngay, không chờ duyệt lại. Nhật ký ghi lại; Admin thấy dòng "đã sửa hồ sơ" trong hàng chờ tài khoản để xem sau, sai thì tạm khóa. Bài đã xuất bản vẫn hiện bản chụp lúc xuất bản.
- **Cấp học** tự điền từ khối dạy.

**TK-09 Đổi môn, lớp quan tâm**
- **Ai:** giáo viên nhận tin, giáo viên tác giả.
- **Lối vào:** trang hồ sơ; đường dẫn trong email tuần.
- **Quy tắc:** chọn từ danh mục môn, lớp của tạp chí. **[Đề xuất]** Đường dẫn trong email mở được mà không cần đăng nhập (đường dẫn có chữ ký, hết hạn).
- **Kết quả:** email tuần kế tiếp dùng lựa chọn mới.

**TK-10 Đề nghị xoá tài khoản**
- **Ai:** người đã đăng nhập (áp dụng cho mọi tài khoản).
- **Luồng** (chốt 22/12/2026):
  1. Bấm "Xoá tài khoản" trong hồ sơ → nhập lại mật khẩu.
  2. Tài khoản chưa có bài nào được xuất bản và chưa từng xin quyền viết bài (phần lớn là giáo viên nhận tin): xoá ngay, không qua Admin.
  3. Tài khoản khác: đề nghị vào hàng chờ tài khoản → Admin xác nhận hoặc từ chối kèm lý do (AD-02). Giáo viên huỷ được đề nghị khi Admin chưa xác nhận.
- **Tài khoản Tạm khóa:** không đăng nhập được, nên xin xoá qua thông tin liên hệ ở điều khoản (Điều 10). Admin xác minh rồi xoá trong trang quản trị.
- **Kết quả:** mục 4.8.

**TK-11 Thông báo điều khoản phiên bản mới**
- **Ai:** Admin đăng phiên bản mới (AD-12); hệ thống gửi.
- **Người nhận:** giáo viên tác giả (người đã đồng ý điều khoản). Giáo viên nhận tin không áp dụng điều khoản.
- **Kết quả:** thông báo trong web và qua email. Tiếp tục dùng là đồng ý. **[Đề xuất]** Ghi thời điểm gửi thông báo cho từng người.
- Đăng ký mới sau ngày đổi phiên bản thì đồng ý phiên bản mới.

**TK-12 ID tài khoản và hoạt động tham gia** (An Yênnn yêu cầu 29/12/2026)
- **Ai:** mọi tài khoản giáo viên, cả nhận tin và tác giả.
- **Cấp ID:** tự động khi đăng ký xong (TK-01, TK-02), hiện ở màn hình đăng ký xong và trang tài khoản. Nâng từ nhận tin lên tác giả (TK-03) thì giữ nguyên ID.
- **ID ghi nhận năm số:**
  1. Bài trên Diễn đàn. **[Đề xuất]** Chỉ tính bài đang hiện; bài chờ duyệt, bị từ chối, đã gỡ không tính.
  2. Bình luận, trả lời ở mục Hỏi đáp của bài viết và ở Diễn đàn, viết khi đã đăng nhập. **[Đề xuất]** Bình luận bị ẩn không tính.
  3. Bài viết đã chia sẻ.
  4. Sự kiện Lịch đã chia sẻ.
  5. Người truy cập từ đường dẫn của người chia sẻ (QT-30), có số riêng cho từng đường dẫn.
- **[Đề xuất]** Mục "Hoạt động" trong tài khoản: ID, năm số trên và danh sách đường dẫn đã chia sẻ. Giáo viên chỉ thấy số của mình.
- **[Đề xuất]** Một lần chia sẻ là một lần bấm Sao chép. Chép lại cùng một đường dẫn không tính thêm.
- **[Đề xuất]** Tài khoản nhân viên BITEX không có ID; đường dẫn của họ không gắn gì thêm.
- **Giới hạn:** hệ thống biết đường dẫn đã được sao chép, không biết đã gửi đi đâu. Đường dẫn chép từ thanh địa chỉ của trình duyệt không có ID nên không tính. Cùng một người mở trên hai thiết bị được tính hai.
- **Chưa chốt:** giáo viên nhận tin được báo thế nào (M34).

**TK-13 Đại sứ Lan tỏa** (An Yênnn chốt 29/12/2026: có tính điểm, có xếp hạng, trang chủ vinh danh 5 người dẫn đầu, tên "Đại sứ Lan tỏa"; **cách tính điểm trong bảng dưới đây An Yênnn duyệt 29/12/2026**; các điểm sau bảng là **[Đề xuất]**, chờ duyệt ở M33)

| Hoạt động | Điểm | Giới hạn |
|---|---|---|
| Bài Diễn đàn | 10 | Tính khi bài được duyệt; bài bị gỡ thì trừ lại |
| Bình luận, trả lời | 2 | Tối đa 5 bình luận mỗi ngày; bình luận bị ẩn thì trừ lại |
| Chia sẻ bài viết hoặc sự kiện Lịch | 3 | Tính ngay khi bấm nút Chia sẻ, không cần có người mở đường dẫn (**An Yênnn chốt 29/12/2026**); không giới hạn số lượt chia sẻ được tính điểm mỗi ngày (**An Yênnn chốt 29/12/2026**); mỗi bài, mỗi sự kiện một lần |
| Người truy cập từ đường dẫn | 1 | Không giới hạn số người (**An Yênnn chốt 02/01/2027**, bỏ mức tối đa 100 người mỗi tháng); mỗi người một lần cho mỗi đường dẫn theo QT-30 |

- **Lý do chọn mức điểm:** người truy cập là kết quả của việc lan tỏa nên chiếm phần lớn điểm; bài Diễn đàn tốn công nhất nên mỗi bài được nhiều điểm nhất. Giới hạn bình luận để không tăng điểm được bằng cách bình luận dồn. Từ 02/01/2027, việc chống tự mở một đường dẫn nhiều lần chỉ còn dựa vào cách đếm ở QT-30. Admin chỉnh được các mức; đổi mức không tính lại tháng đã qua.
- **Hai mốc:** Tháng này (tính lại từ ngày 1) và Toàn thời gian (cộng điểm các tháng). Trang chủ mở sẵn Tháng này. Đầu tháng chưa đủ 5 người có điểm thì hiện kết quả tháng trước, ghi rõ tên tháng.
- **Bằng điểm:** ai có nhiều người truy cập hơn xếp trên; vẫn bằng thì ai đạt trước xếp trên.
- **Ai có tên:** tài khoản giáo viên Hoạt động, cả tác giả và nhận tin. Không gồm nhân viên BITEX, tài khoản tạm khóa hoặc đã xoá.
- **Hiện tên công khai:** tác giả hiện sẵn, tắt được trong mục Hoạt động. Giáo viên nhận tin **chỉ hiện khi tự bật**, vì chưa đồng ý công khai họ tên; bảng chỉ hiện họ tên và dòng "Thành viên cộng đồng". Người tắt tên vẫn có điểm, người dưới được đẩy lên.
- **Không tính bài viết đăng trên tạp chí**, vì đã có bảng xếp hạng tác giả (CD-07).
- **Vị trí:** trang chủ, sau khu Tác giả đóng góp nhiều nhất; trang Cộng đồng có hai bảng Tác giả và Đại sứ Lan tỏa, kèm cách tính điểm; mục Hoạt động hiện điểm và hạng của mình.

### 6.3 Studio soạn bài

Studio dùng trên máy tính và máy tính bảng nằm ngang. Trên điện thoại chỉ có ST-01 (xem) và ST-12 (đọc góp ý).

**ST-01 Bài của tôi**
- **Ai:** giáo viên có quyền viết bài khác "Chưa xin"; BTV; Admin.
- **Giao diện** (chốt 27/12/2026): câu chào có họ tên, đơn vị công tác, chữ chạy một lần rồi đứng yên; tổng số bài và số bài theo từng trạng thái, bấm vào ô thì lọc theo trạng thái đó; lọc theo từ khóa, môn, lớp; mỗi bài có tag môn và lớp.
- **Kết quả:** danh sách bài của mình, lọc theo trạng thái (Nháp, Chờ duyệt, Cần chỉnh sửa, Từ chối, Đã xuất bản, Đã gỡ). Bài đã xuất bản có bản sửa thì hiện cả hai trạng thái **[Đề xuất]**. Bài Từ chối có nút "Chép thành nháp mới"; bài Đã gỡ hiện lý do gỡ (chốt 22/12/2026).

**ST-02 Tạo bài, chọn thể loại**
- **Ai:** như ST-01. Tài khoản Chờ duyệt hoặc Từ chối quyền viết bài vẫn tạo được.
- **Luồng:** bấm "Viết bài mới" → chọn thể loại trong popup → vào thẳng trang viết bài (chốt 27/12/2026); Studio chèn sẵn tiêu đề các phần của mẫu.
- **Mẫu bài (4 thể loại, 3 bố cục):**

| Thể loại | Các phần | Phần "Các bước thực hiện" |
|---|---|---|
| Hướng dẫn giải bằng CASIO | Đề bài hoặc tình huống dạy học · Mục tiêu dùng trong bài dạy · Các bước thực hiện · Ví dụ áp dụng vào một chuyên đề · Lưu ý khi dùng trên lớp | Khối CASIO |
| Ứng dụng phần mềm | Như trên. Không có phần giới thiệu phần mềm | Ảnh chụp hoặc video |
| Kinh nghiệm dạy học | Bối cảnh · Cách làm · Kết quả · Bài học rút ra | – |
| Đề và lời giải | Thông tin đề · Đề bài · Đáp án · Lời giải chi tiết (có thể kèm khối CASIO) · Nhận xét đề (độ khó, câu phân loại, lỗi học sinh hay mắc) | – |

- **[Đề xuất]** Mỗi phần có dòng gợi ý mờ, xoá được. Đổi thể loại khi đã có nội dung thì hỏi lại trước khi thay mẫu, không tự xoá nội dung.
- **Kết quả:** bài ở trạng thái Nháp.

**ST-03 Soạn nội dung theo khối**
- **Thanh công cụ** (chốt 27/12/2026): Công thức · Máy tính · Ảnh · Hình minh họa · Video · Bảng · Hộp ghi nhớ. Không có nút Đoạn và nút Tiêu đề: tiêu đề các phần có sẵn theo thể loại (sửa, xoá được); sau mỗi khối chèn vào có sẵn một đoạn trống để viết tiếp.
- **Khung bên phải** (chốt 27/12/2026): Máy tính, Thông tin bài, Góp ý dùng chung một khung.
- **Công thức:** soạn bằng MathLive (thao tác giống MathType), hiển thị bằng KaTeX.
- **Video:** tải lên tối đa 20MB, hoặc nhúng YouTube. Gợi ý dùng YouTube cho video dài.
- **Bảng thông tin bài:** cấp học, lớp, môn, chuyên đề (thể loại Đề và lời giải: loại đề, PL-04), thể loại, thẻ, sa-pô, ảnh bìa, ô Phần mềm (chỉ hiện khi thể loại là Ứng dụng phần mềm).
- **Quy tắc:** mỗi khối có mã cố định (mục 4.4).

**ST-04 Lưu nháp tự động**
- **Kết quả:** bài được lưu tự động. **[Đề xuất]**:
  - Lưu sau khoảng 2 giây ngừng gõ; hiện "Đang lưu", "Đã lưu".
  - Mất mạng thì giữ tạm trong trình duyệt.
  - Mỗi lần lưu gửi kèm số khóa phiên bản; lệch thì máy chủ từ chối và báo "Bài đang được sửa ở nơi khác".
- **Ngoại lệ:** bài đang Chờ duyệt không sửa được **[Đề xuất]**; muốn sửa thì rút bài (ST-10).

**ST-05 Tải ảnh và video**
- **Ai:** người đang soạn bài.
- **Giới hạn:**
  - Video: tối đa 20MB, không chuyển mã. **[Đề xuất]** Chỉ nhận MP4 (H.264) và WebM, kiểm tra theo nội dung tệp.
  - Ảnh trong bài: **[Đề xuất]** tối đa 10MB mỗi ảnh.
- **Kết quả:** ảnh tự nén, tạo nhiều cỡ (**[Đề xuất]** xoá EXIF, nén ở việc nền). Tệp thuộc **bài đó** (QT-13).

**ST-06 Ảnh bìa và kho ảnh bìa**
- **Luồng:** giáo viên tải ảnh của mình **hoặc** chọn từ kho. Kho tự lọc sẵn theo môn và chuyên đề của bài; bỏ lọc được để xem toàn bộ kho.
- **Quy tắc:**
  - **[Đề xuất]** Khung bìa 16:9; ảnh tải lên tối thiểu 1600 × 900 điểm ảnh; giáo viên chọn vùng hiển thị.
  - Chưa có ảnh bìa thì không gửi duyệt được.
- **Kết quả:** bài gắn ảnh bìa và vùng cắt.

**ST-07 Chèn và chỉnh hình minh họa**
- **Luồng:**
  1. Bấm "Hình minh họa" → khung chọn hình mở cạnh trình soạn thảo.
  2. Tìm theo từ khóa ("tòa nhà", "cái thang", "cột cờ") và lọc theo chủ đề hình.
  3. Chọn kiểu: nét đen trắng hoặc màu phẳng. Hình chỉ có một kiểu thì gắn nhãn kiểu đó.
  4. Thêm lớp chú thích: nhãn điểm, đoạn thẳng và nét đứt, mũi tên, kí hiệu góc, số đo, ô chữ có công thức. Kéo thả để đặt vị trí.
- **Chủ đề hình:** Hình học, vật thể · Công trình · Cảnh vật · Con người · Thiên nhiên, sinh vật · Dụng cụ, thí nghiệm · Giao thông, chuyển động · Đời sống.
- **Quy tắc:**
  - Hình là hình vẽ kiểu sách giáo khoa dạng SVG, không phải ảnh chụp.
  - Chú thích bám theo hình khi đổi cỡ. Hình gốc trong thư viện không đổi; mỗi bài lưu lớp chú thích riêng, sửa lại được.
  - Màu chú thích mặc định là màu nhấn; đổi được sang đen để in.
- **Kết quả:** khối hình minh họa trong bài; đổi kiểu được sau khi chèn.

**ST-08 Xem trước**
- **Kết quả:** bài hiển thị đúng như người đọc sẽ thấy. **[Đề xuất]** Trang bài, xem trước và hàng chờ duyệt dùng chung một bộ hiển thị khối.

**ST-09 Kiểm tra và gửi duyệt**
- **Ai:** tác giả bài.
- **Điều kiện:**
  - Tài khoản Hoạt động; quyền viết bài Đã duyệt (BTV, Admin luôn được).
  - Bài ở trạng thái Nháp hoặc Cần chỉnh sửa.
  - Có đủ: tiêu đề (≤ 120 ký tự), sa-pô (≤ 300 ký tự), cấp học, lớp, môn, ít nhất một chuyên đề (thể loại Đề và lời giải: ít nhất một loại đề), thể loại, ảnh bìa.
  - Phân loại đúng các ràng buộc ở PL-01. Máy chủ kiểm tra lại, không chỉ giao diện.
  - Ô Phần mềm không bắt buộc.
- **Luồng:** bấm Gửi duyệt → hệ thống hiện danh sách điều kiện còn thiếu, mỗi mục có nút Sửa đưa thẳng tới ô đó (chốt 27/12/2026) → đủ thì gửi.
- **Ngoại lệ:** thiếu điều kiện thì không gửi, chỉ ra từng mục thiếu. Quyền viết bài chưa duyệt thì báo lý do.
- **Kết quả:** bài sang Chờ duyệt (mục 5.2).

**ST-10 Rút bài đang chờ duyệt**
- **Ai:** tác giả bài.
- **Điều kiện:** bài Chờ duyệt; chưa có BTV đang xem bài.
- **Ngoại lệ:** BTV đang xem thì không rút được; báo phải chờ kết quả.
- **Kết quả:** bài về Nháp; nhật ký ghi lần rút.

**ST-11 Sửa bài đã xuất bản**
- **Ai:** tác giả bài.
- **Kết quả:** tạo bản sửa (Nháp). Người đọc vẫn thấy bản cũ cho tới khi bản sửa được duyệt. Gửi bản sửa theo ST-09.

**ST-12 Đọc góp ý và sửa theo góp ý**
- **Ai:** tác giả bài (cả trên điện thoại, chỉ đọc).
- **Kết quả:** góp ý của BTV hiện ngay cạnh đoạn được góp ý. Sửa đoạn thì góp ý vẫn bám đúng chỗ.

**ST-13 Đề xuất hình minh họa tự vẽ**
- **Ai:** giáo viên tác giả.
- **Kết quả:** hình vào danh sách chờ Admin duyệt (mục 5.4). **[Đề xuất]** SVG được làm sạch (bỏ mã chạy, liên kết ngoài) trước khi lưu.

**ST-14 Xoá bài nháp**
- **Ai:** tác giả bài (chốt 22/12/2026).
- **Điều kiện:** bài chưa từng xuất bản, ở trạng thái Nháp, Cần chỉnh sửa hoặc Từ chối. Bài đã từng xuất bản: chỉ xoá được bản sửa đang soạn.
- **Luồng:** bấm Xoá → hỏi xác nhận → xoá.
- **Kết quả:** bài và ảnh chỉ thuộc bài đó bị xoá; nhật ký giữ dòng "tác giả xoá bài".

**ST-15 Chép bài bị từ chối thành nháp mới** (chốt 22/12/2026)
- **Ai:** tác giả bài.
- **Kết quả:** một bài Nháp mới có nội dung và phân loại của bài bị từ chối. Bài cũ giữ trạng thái Từ chối.

### 6.4 Khối CASIO

**Bối cảnh.** Máy tính giả lập là sản phẩm riêng của BITEX, chạy ở tên miền riêng:
- fx-580VN X: https://bitex-calculator-beta.netlify.app/
- fx-880BTG PLUS: https://fx880btgplus.netlify.app/

Tạp chí nhúng giả lập bằng iframe và trao đổi bằng `postMessage` qua `bridge.js`. An Yênnn chốt 28/12/2026: tạp chí dùng hai kho giả lập riêng của An Yênnn, `580vnx` và `880btgplus`, thay cho phương án C (gửi lệnh cho người giữ mã bản gốc). Hai kho có đủ `hello`, `export`, `highlight`, `keylog`, `screenshot` và sự kiện `keylog-changed` (đã ở `main` của hai kho từ 28/12/2026). Hai máy phải được đặt lên mạng tại một địa chỉ riêng trước khi thí điểm (**[Mở]** M27). Khi ra mắt không có phương án dự phòng.

**CA-01 Mở giả lập trong Studio**
- **Ai:** người đang soạn bài.
- **Luồng:**
  1. Bấm "Máy tính" trên thanh công cụ, chọn đời máy.
  2. Giả lập mở trong khung bên phải trình soạn thảo.
  3. Trang gửi `hello`. **[Đề xuất]** Chờ tối đa 3 giây.
  4. Keylog cập nhật trực tiếp bên dưới máy (nhờ sự kiện `keylog-changed`).
- **Ngoại lệ:** quá thời gian chờ thì báo "Chưa kết nối được giả lập" và gợi ý tải lại. Lý do: khi danh sách origin của giả lập còn trống, hoặc giả lập mở riêng không nằm trong khung, cổng **không trả lời gì**, kể cả báo lỗi.
- **[Đề xuất]** Dùng kết quả `hello` (`model`, `features`; máy 880 trả thêm `version`, `keys: 'fx580'`) để kiểm tra đúng đời máy trước khi chèn.

**CA-02 Chèn keylog, ảnh màn hình, khối CASIO**
- **Luồng:** bấm một trong ba nút: Chèn keylog, Chèn ảnh màn hình, Chèn khối CASIO (cả hai). Khối chèn vào vị trí con trỏ.
- **Bài nhiều bước** (chốt 27/12/2026):
  - Chèn xong một bước thì keylog tự sang bước mới, máy giữ nguyên màn hình. Khối tự đánh số bước.
  - "Làm lại từ đầu" đưa máy về ban đầu và mở một lượt đánh số mới, dùng khi sang bài toán khác.
- **Kết quả:**
  - Keylog lưu dạng JSON, không lưu dạng ảnh.
  - **[Đề xuất]** Ảnh màn hình (PNG từ lệnh `screenshot`) được tải lên máy chủ thành tệp riêng, không để chuỗi base64 trong nội dung bài.
- **Dữ liệu một khối [Đề xuất]:** đời máy; số lượt, số bước trong lượt; danh sách phím (bước, tên phím, nhãn, chế độ, phím bổ trợ), chia nhóm có tên việc; mã ảnh LCD kết quả; mã ảnh LCD sau từng phím (nếu có); chú thích; kết quả; phiên bản bộ hình phím.
- **Máy chủ kiểm tra [Đề xuất]:**
  - Đời máy là một trong hai máy.
  - Tên phím chỉ gồm chữ thường, số, dấu gạch ngang (điều kiện của lệnh `highlight`).
  - Số bước trong một khối có giới hạn (ví dụ 500).
  - Ảnh LCD thuộc bài này và đúng PNG.

**CA-03 Sửa khối CASIO đã chèn**
- **Kết quả:** thêm chú thích, kết quả, hoặc lấy lại keylog mới từ giả lập.

**CA-04 Hiển thị chuỗi phím cho người đọc**
- **Ai:** mọi người, trên trang bài và bản In/PDF.
- **Quy tắc:** chuỗi phím vẽ bằng bộ hình phím của giả lập đã **chép về máy chủ tạp chí**. **[Đề xuất]** Bộ hình phím lưu theo phiên bản; giả lập đổi hình phím thì chép thêm bộ mới, không ghi đè, để bài cũ hiển thị như lúc được duyệt.
- **Kết quả:** chuỗi phím hiển thị đúng **kể cả khi trang giả lập bên ngoài không truy cập được**.

- **Ba mức trình bày theo dữ liệu của bài** (chốt 27/12/2026):
  - Có chuỗi phím và ảnh sau mỗi phím: phát lại từng phím, màn hình đổi theo.
  - Có chuỗi phím và một ảnh kết quả: phát lại từng phím, màn hình hiện kết quả khi bấm xong.
  - Chỉ có ảnh chụp: hiện ảnh, không có nút chạy và nút Bấm thử.
- Phát lại từ dữ liệu keylog, không phải video.

**CA-05 Bấm thử**
- **Ai:** mọi người.
- **Luồng:**
  1. Người đọc bấm "Bấm thử trên giả lập". **[Đề xuất]** Chỉ nạp khung giả lập lúc này.
  2. Trang gửi `highlight` với chuỗi phím của khối. Khối là bước 2 trở đi thì dẫn từ bước 1 của lượt đó (chốt 27/12/2026).
  3. Người đọc bấm đúng phím đang sáng thì chuyển sang phím kế tiếp.
  4. **[Đề xuất]** Ghi một lượt "Bấm thử" (TT-08).
- **Ngoại lệ:**
  - So số phím `highlight` trả về với số phím trong keylog. Thiếu thì báo: "Một số phím chưa tô được, xem chuỗi phím trong bài". **Không âm thầm bỏ bước.**
  - Máy 880BTG PLUS chỉ tô được tên phím có trong bảng `KEYMAP`; tên không có bị bỏ qua. Bảng có 64 tên từ 28/12/2026 (trước đó 56), phủ đủ 48 phím của máy, nên bài viết bằng máy 880 không còn thiếu phím. Bài viết bằng máy 880 mở trên máy 580 vẫn thiếu 8 phím riêng của máy 880.
  - Giả lập không phản hồi: **[Đề xuất]** báo như CA-01, chuỗi phím trong bài vẫn đọc được.

**CA-06 Tải keylog và ảnh màn hình: đã bỏ** (chốt 27/12/2026)
- Người đọc và tác giả đều không có nút tải keylog, tải ảnh màn hình. Mã CA-06 giữ lại để không đánh số lại các chức năng sau.

**CA-07 Giao thức cổng kết nối**

```
trang → máy: { bitex: 'keylog', id }
máy → trang: { bitex: 'keylog', id, ok: true,
               data: { model, exportedAt,
                       keys: [{ step, key, label, mode, modifier }] } }

trang → máy: { bitex: 'screenshot', id }
máy → trang: { bitex: 'screenshot', id, ok: true,
               data: { mime: 'image/png', width, height, dataUrl } }

máy → trang: { bitex: 'keylog-changed', count }   (máy tự báo khi có phím mới)
```

- Hai máy trả lệnh `keylog` cùng định dạng trên. `keys` chỉ ghi phím vật lý; SHIFT (và ALPHA ở máy 580) là một bước riêng, để so được với số phím `highlight` trả về. Máy giữ 500 phím gần nhất; trường `omitted` cho biết số phím cũ đã bỏ, khác 0 thì Studio phải báo chuỗi không đầy đủ (**[Đề xuất]**).
- Tám phím riêng của máy 880 giữ tên máy 880 (chốt 22/12/2026, đã thêm vào `KEYMAP` 28/12/2026): `ok`, `back`, `settings`, `variable`, `function`, `catalog`, `page-up`, `page-down`.
- Nhúng khung: bản đóng gói của mỗi kho chỉ cho phép đúng các tên miền khai báo bằng biến `BITEX_EXPORT_ORIGINS`; máy 880 tự bỏ `X-Frame-Options: DENY` khi biến này có giá trị. Không khai báo thì cả hai máy cấm mọi trang nhúng.
- Trường `key` phải trùng tên phím mà `highlight` nhận. Bộ tên dùng cho cả hai máy gồm **bộ tên phím của fx-580VN X** (ví dụ `cursor-left`, `delete`, `equals`) **cộng 8 tên phím 880** ở dòng trên, vì 8 phím này không có phím tương ứng trên máy 580.
- Origin được phép nằm trong meta `bitex-export-origins` của cả hai máy, do lúc đóng gói ghi vào. Khi tên miền đã đăng ký, đóng gói cả hai máy với `https://bitexedujournal.com`.
- `keylog-changed` chỉ gửi sau khi trang đã gửi ít nhất một lệnh (thường là `hello`), và gửi tới đúng tên miền đó. `count` là số phím đang giữ, bằng 0 khi người dùng bấm Xóa trong Nhật ký phím.
- `screenshot` trả ảnh rộng 960 điểm ảnh, bốn góc vuông, con trỏ luôn hiện.
- Máy nằm trong khung của trang được phép thì hai nút tải PNG, JSON của Nhật ký phím bị ẩn. Hai nút Sao chép cần khung có `allow="clipboard-write"`.
- **Đặc tả chi tiết** nằm trong hai kho: `580vnx/emulator/docs/CONG-XUAT-DU-LIEU.md` và `880btgplus/docs/CONG-TRAO-DOI-DU-LIEU.md`. Trang thử nghiệm: task T1.09.
- **[Đề xuất]** Phía trang kiểm tra origin của mọi tin nhắn nhận về; gom việc gửi lệnh, chờ, kiểm tra origin vào một mô-đun `casio-bridge`.

**CA-08 Thống kê phím 880 chưa có trong `KEYMAP` [Đề xuất]**
- **Ai:** Admin.
- **Kết quả:** danh sách tên phím dùng trong bài máy 880 nhưng không có trong `KEYMAP`, kèm số bài dùng. Từ 28/12/2026 `KEYMAP` phủ đủ 48 phím nên danh sách này dự kiến trống; chỉ còn để phát hiện khi giả lập đổi `KEYMAP`.

### 6.5 Phân loại

**PL-01 Cây chuyên đề và ràng buộc**

Một cây duy nhất: **Môn → Lớp → Nhóm → Chuyên đề**, 281 mục lá (245 chủ đề theo lớp, 36 chuyên đề học tập lớp 10–12). Không có trường "Chủ đề" riêng. Dữ liệu nạp ban đầu từ `References/danh-muc-chu-de-theo-mon-lop.md`.

| Môn | Lớp | Số chủ đề | Chuyên đề học tập |
|---|---|---|---|
| Toán | 1–12 | 102 | 9 |
| KHTN | 6–9 | 71 | Không có |
| Vật lý | 10–12 | 15 | 9 |
| Hóa học | 10–12 | 22 | 9 |
| Sinh học | 10–12 | 35 | 9 |
| Khác | Theo cấp học | Admin tạo | – |

| Mã | Ràng buộc | Kiểm tra ở |
|---|---|---|
| PL-R1 | Cấp học chọn một; lớp chọn nhiều, thuộc cấp học đã chọn; môn chọn một; chuyên đề chọn nhiều | Giao diện và máy chủ |
| PL-R2 | Tiểu học chỉ có Toán và Khác | Giao diện và máy chủ |
| PL-R3 | KHTN chỉ lớp 6–9; nhóm là 1 trong 4 mạch (Chất, Vật sống, Năng lượng, Trái Đất và bầu trời); không có chuyên đề học tập | Giao diện và máy chủ |
| PL-R4 | Vật lý, Hóa học, Sinh học **chỉ** gắn THPT (lớp 10–12). Bài THCS về các nội dung này chọn môn KHTN | Giao diện và máy chủ |
| PL-R5 | Vật lý không có tầng Nhóm: chuyên đề nằm thẳng dưới lớp | Dữ liệu cây |
| PL-R6 | Lớp 10–12 có thêm nhóm "Chuyên đề học tập", mã x.y | Dữ liệu cây |
| PL-R7 | Môn Khác: chuyên đề do Admin tạo | Dữ liệu cây |
| PL-R8 | Chuyên đề chọn cho bài phải thuộc đúng môn và một trong các lớp đã chọn | Máy chủ |
| PL-R9 | Cây chỉ hiện nhánh khớp môn, lớp đã chọn | Giao diện |

- **[Đề xuất]** Kịch bản nạp ban đầu tự đếm và dừng nếu không ra đúng 281 mục lá.
- **[Đề xuất]** Một bộ chọn cây dùng chung cho Studio (chọn), Cổng đọc (lọc), Admin (quản lý). Chuyên đề đã chọn hiện thành thẻ, bấm × để bỏ.

**PL-02 Thể loại và thẻ**
- Thể loại: 4 loại cố định (mục 4.2), chọn một.
- Thẻ: tự do, chọn nhiều. **[Đề xuất]** Chuẩn hoá NFC để không sinh thẻ trùng.

**PL-03 Tỉnh thành**
- 34 đơn vị hành chính cấp tỉnh từ 01/7/2025, dùng trong hồ sơ tác giả, bộ lọc Cộng đồng, báo cáo. Danh sách ở `References/danh-sach-34-tinh-thanh.md`.

**PL-04 Loại đề** (chốt 27/12/2026)
- Dùng cho thể loại Đề và lời giải, **thay cho chuyên đề**. Chọn được nhiều.
- Bảy loại: Kiểm tra Học kì 1 · Kiểm tra Học kì 2 · Tuyển sinh 10 · Tốt nghiệp THPT · Học sinh giỏi · Đánh giá năng lực · Khác.
- Chỉ hiện loại hợp với lớp đã chọn: Tuyển sinh 10 chỉ có ở lớp 9; Tốt nghiệp THPT và Đánh giá năng lực chỉ có ở lớp 10–12. **[Đề xuất]** Máy chủ kiểm tra lại quy tắc này khi gửi duyệt.
- Cổng đọc lọc theo loại đề ở CD-02.

### 6.6 Duyệt bài

Mọi bài phải qua duyệt mới được xuất bản. BTV duyệt chung mọi môn.

**DB-01 Hàng chờ bài**
- **Ai:** BTV, Admin.
- **Nội dung:** bài mới, bài sửa lại, bài quá hạn (QT-17, có đánh dấu). **[Đề xuất]** Hiện người đang xem bài (nếu có) và thời điểm gửi.
- **Kết quả:** chọn một bài để mở.

**DB-02 Mở xem bài**
- **Ai:** BTV, Admin.
- **Kết quả:** xem bài như người đọc. Từ lúc mở, tác giả không rút bài được (dấu "đang được xem", mục 5.2). **[Đề xuất]** Dấu này cũng báo cho BTV khác biết để không duyệt trùng.

**DB-03 Góp ý trên từng đoạn**
- **Ai:** BTV, Admin.
- **Kết quả:** góp ý gắn vào mã khối, tác giả thấy ngay cạnh đoạn đó (ST-12).

**DB-04 So sánh bản sửa với bản cũ**
- **Ai:** BTV, Admin.
- **Điều kiện:** bài sửa lại (đã có bản đang hiển thị) hoặc bài gửi lại sau khi Cần chỉnh sửa.
- **Kết quả:** **[Đề xuất]** so sánh theo khối: khối thêm, khối xoá, khối sửa; trong khối văn bản tô phần chữ thay đổi.

**DB-05 Ra quyết định**
- **Ai:** BTV, Admin.
- **Lựa chọn:** Duyệt (xuất bản) · Trả về (Cần chỉnh sửa) · Từ chối (bắt buộc lý do).
- **Kết quả:** theo mục 5.2. Tác giả nhận thông báo trong web và email (TB-01).

**DB-06 Tự duyệt**
- **Ai:** BTV, Admin với bài của chính mình.
- **Kết quả:** được duyệt; nhật ký ghi rõ là lần tự duyệt. **[Đề xuất]** Báo cáo "số bài theo từng BTV" tách riêng số bài tự duyệt.

**DB-07 Gỡ bài đã xuất bản**
- **Ai:** Admin.
- **Điều kiện:** bài Đã xuất bản. **[Đề xuất]** Bắt buộc lý do.
- **Kết quả:** bài sang **Đã gỡ**. Biến mất khỏi Cổng đọc, tìm kiếm, Cộng đồng. Báo cáo mục tiêu **vẫn tính** bài này vào tháng xuất bản. Tác giả nhận thông báo trong web và email kèm lý do (TB-10) (chốt 22/12/2026).
- **Khôi phục:** Admin đưa bài Đã gỡ về Đã xuất bản, bắt buộc lý do; đường dẫn giữ nguyên; không tính là bài mới; tác giả nhận thông báo (chốt 22/12/2026).

**DB-08 Lịch sử phiên bản**
- **Ai:** BTV, Admin (chốt 22/12/2026).
- **Kết quả:** xem các phiên bản và nhật ký đổi trạng thái của một bài.

### 6.7 Tương tác

**TT-01 Bình luận**
- **Ai:** mọi người, không cần đăng nhập (kể cả học sinh).
- **Dữ liệu vào:** tên hiển thị (bắt buộc), email (không bắt buộc, không dùng để gửi thông báo trả lời, chỉ BTV xem), nội dung.
- **Hiển thị:** nội quy Q1–Q5 ở đầu khung bình luận.
- **Lớp 1, kiểm tra tự động khi gửi:**
  - Bẫy chống máy gửi tự động (trường ẩn); mã kiểm tra khi gửi dồn dập.
  - Tối đa 3 bình luận / 5 phút / thiết bị. **[Đề xuất]** Áp dụng theo cả thiết bị và IP.
  - Tối đa 2.000 ký tự. **[Đề xuất]** Hiện số ký tự còn lại.
  - Lọc từ cấm: có dấu, không dấu, viết lách luật.
  - Thiết bị hoặc IP đang bị chặn: không gửi được.
- **Kết quả:**
  - Bình thường: Hiển thị ngay.
  - Có từ 2 liên kết, có số điện thoại, trùng nội dung, có từ cấm: Bị giữ lại, không hiện; vào hàng chờ BTV.
- **Tài khoản đã đăng nhập** (chốt 22/12/2026):
  - Nhãn do hệ thống gắn, người dùng không sửa được: **Tác giả** (tác giả của chính bài đó), **Biên tập viên** (cả BTV và Admin), **Giáo viên** (mọi giáo viên đã đăng nhập khác).
  - Tên hiển thị điền sẵn họ tên tài khoản, sửa được (giáo viên nhận tin chưa đồng ý công khai họ tên).
- **Trả lời bình luận** (chốt 22/12/2026): một tầng, nằm dưới bình luận gốc. Cùng giới hạn tần suất, độ dài và ba lớp kiểm duyệt như bình luận gốc.
- **Thông báo cho tác giả** (chốt 22/12/2026): tác giả bài nhận thông báo trong web (không email) khi bài có bình luận hoặc trả lời mới (TB-11).
- Khách bình luận không nhận email khi được trả lời.

**TT-02 Báo cáo bình luận**
- **Ai:** mọi người.
- **Dữ liệu vào:** mã quy tắc bị vi phạm (Q1–Q5).
- **Kết quả:** ghi báo cáo. Đủ 3 báo cáo từ 3 thiết bị khác nhau thì bình luận tự ẩn và vào hàng chờ BTV. BTV, Admin nhận thông báo trong web.

**TT-03 Tác giả ẩn tạm bình luận**
- **Ai:** tác giả bài (QT-12).
- **Kết quả:** bình luận sang "Tác giả ẩn tạm", chuyển lên hàng chờ BTV.

**TT-04 Kiểm duyệt bình luận**
- **Ai:** BTV, Admin.
- **Hàng chờ:** bị giữ lại, bị báo cáo, bị ẩn tạm.
- **Hành động:** Giữ · Ẩn · Xoá · Chặn thiết bị hoặc IP (7 ngày, 30 ngày, vĩnh viễn). Mỗi hành động ghi mã quy tắc.
- **Thang xử lý:** lần 1 ẩn và nhắc; lần 2 chặn 7 ngày; lần 3 chặn vĩnh viễn. **[Đề xuất]** Máy chủ đếm số lần vi phạm theo thiết bị và gợi ý mức chặn.
- **Nội quy:**

| Mã | Quy tắc | Xử lý |
|---|---|---|
| Q1 | Không xúc phạm, công kích cá nhân, phân biệt đối xử | Ẩn; lặp lại thì chặn |
| Q2 | Không quảng cáo, rao bán, gắn liên kết không liên quan | Ẩn, chặn thiết bị 7 ngày |
| Q3 | Không đăng thông tin cá nhân của người khác | Ẩn ngay |
| Q4 | Không đăng đáp án đề thi đang diễn ra, nội dung vi phạm bản quyền | Ẩn |
| Q5 | Bình luận đúng chủ đề, dùng tiếng Việt có dấu | Nhắc nhở; ẩn nếu lặp lại nhiều lần |

- **[Đề xuất]** Mặc định chặn theo thiết bị; chỉ chặn IP khi bị tấn công dồn dập và chặn ngắn hạn (nhà mạng di động dùng chung IP).
- **Kết quả:** mọi thao tác ghi nhật ký.

**TT-05 Thích**
- **Ai:** mọi người. Không cần đăng nhập.
- **Kết quả:** mỗi thiết bị một lượt thích cho một bài. **[Đề xuất]** Bấm lần nữa thì bỏ thích.

**TT-06 Lưu bài**
- **Ai:** mọi người.
- **Kết quả:**
  - Khách: chỉ lưu trên trình duyệt đang dùng. **[Đề xuất]** Trang "Bài đã lưu" ghi rõ đổi máy hoặc xoá dữ liệu trình duyệt thì mất danh sách.
  - Tài khoản: lưu theo tài khoản.
  - Khi đăng nhập, danh sách lưu trên trình duyệt gộp vào tài khoản (bỏ trùng), rồi xoá khỏi trình duyệt. Đăng xuất thì trình duyệt không giữ danh sách của tài khoản (chốt 22/12/2026).

**TT-07 Chia sẻ:** như CD-09.

**TT-08 Ghi lượt đọc và sự kiện người đọc**
- **Ai:** hệ thống, khi người đọc mở trang bài.
- **Luồng [Đề xuất]:** trang gửi tín hiệu sau khi mở được vài giây (không đếm lúc dựng trang, vì trang có thể được đệm). Gửi kèm mã thiết bị. Khi rời trang gửi thời gian đọc.
- **Quy tắc:**
  - Mỗi thiết bị 1 lượt cho mỗi bài trong một ngày.
  - Bỏ qua khi người xem đang đăng nhập là tác giả bài, BTV hoặc Admin.
  - **[Đề xuất]** Bỏ qua thiết bị đã đánh dấu nội bộ (TK-04).
- **Giới hạn cần biết:** nhân viên BITEX đọc khi chưa đăng nhập trên thiết bị chưa đánh dấu thì hệ thống không phân biệt được.

### 6.8 Admin Dashboard

**AD-01 Trang tổng quan**
- **Ai:** Admin; BTV xem một phần.
- **Nội dung:** việc cần xử lý đứng đầu (số bài chờ duyệt, tài khoản chờ, bài Diễn đàn chờ duyệt, bình luận bị báo cáo), lượt xem tháng; số thực so với mục tiêu; biểu đồ bài theo tháng, môn, tỉnh; giáo viên hoạt động.
- **Theo từng tháng** (chốt 27/12/2026): số tác giả, số người đăng ký, số lượt đọc, cùng trục tháng. BTV chỉ thấy lượt đọc, vì không xem báo cáo Giáo viên (mục 8.3).

**AD-02 Hàng chờ tài khoản**
- **Ai:** Admin.
- **Nội dung:** đăng ký tác giả mới, nâng từ nhận tin lên tác giả, gửi duyệt lại sau từ chối, đề nghị xoá tài khoản.
- **Hành động:**
  - Duyệt quyền viết bài.
  - Từ chối kèm lý do (bắt buộc).
  - Tạm khóa, mở khóa tài khoản.
  - Xác nhận đề nghị xoá.
- **Kết quả:** theo mục 5.1, 5.5. Giáo viên nhận thông báo trong web và email.

**AD-03 Người dùng và vai trò**
- **Ai:** Admin.
- **Kết quả:** xem, tìm người dùng; cấp hoặc bỏ vai trò BTV, Admin; tạm khóa. **[Đề xuất]** Tài khoản nhân viên do Admin tạo hoặc cấp vai trò. Mọi thay đổi ghi nhật ký.

**AD-04 Quản lý danh mục**
- **Ai:** Admin.
- **Phạm vi:** cây chuyên đề, thể loại, tỉnh thành.
- **Quy tắc:**
  - Môn Khác: Admin tạo chuyên đề.
  - **[Đề xuất]** Không xoá được chuyên đề đang có bài dùng, chỉ ẩn. Lý do: xoá làm bài cũ mất phân loại và hỏng đường dẫn trang chuyên đề.
  - Sửa danh mục thì cập nhật lại số đếm ở bảng tổng hợp đầu `References/danh-muc-chu-de-theo-mon-lop.md` và mục 5 tài liệu đề xuất (quy ước của repo).

**AD-05 Kho ảnh bìa**
- **Ai:** Admin.
- **Hành động:**
  - Thêm ảnh: gắn nhãn môn, chuyên đề; ghi nguồn và quyền sử dụng.
  - Đưa ảnh giáo viên tải lên vào kho chung, **không cần giáo viên đồng ý**. Ảnh đã vào kho thì mọi thành viên dùng được.
  - Xem ảnh nào đang được nhiều bài dùng, để bổ sung ảnh mới, tránh trùng trên trang chủ.
- **Kết quả:** ghi nhật ký. **[Đề xuất]** Phát hiện ảnh trùng bằng mã băm.

**AD-06 Thư viện hình minh họa**
- **Ai:** Admin.
- **Hành động:** chọn hình từ nguồn miễn phí (OpenClipart, Open Peeps, Pixabay mục Vector, Wikimedia Commons); chuyển về chuẩn vẽ BITEX nếu cần (chỉnh nét, tạo kiểu thứ hai); gắn chủ đề, từ khóa; lưu nguồn, giấy phép, tác giả; duyệt hình giáo viên đề xuất.
- **Quy tắc:**
  - Không lấy hình từ sách giáo khoa.
  - Không khuyến nghị unDraw, SVG Repo.
  - Hình Wikimedia phải ghi tác giả và giấy phép đầy đủ.
  - Thư viện hình tách riêng với kho ảnh bìa.
  - **[Đề xuất]** Mọi SVG được làm sạch trước khi lưu.
- **[Mở]** M2: ai vẽ bổ sung theo chuẩn vẽ BITEX.

**AD-07 Báo cáo và xuất Excel**
- **Ai:** Admin; BTV xem và xuất phần ở mục 8.3.
- **Bộ lọc:** khoảng thời gian, môn, cấp học, tỉnh thành.
- **Nội dung:** mục 8.
- **Kết quả:** xuất Excel, font **Arial**.

**AD-08 Nhật ký hoạt động**
- **Ai:** Admin.
- **Nội dung:** mọi thao tác của BTV, Admin: duyệt tài khoản, đổi vai trò, duyệt và gỡ bài, đưa ảnh vào kho chung, chặn thiết bị, sửa danh mục, đổi cài đặt.

**AD-09 Cài đặt tham số**
- **Ai:** Admin. Danh sách ở mục 9.

**AD-10 Ngày nghỉ lễ**
- **Ai:** Admin.
- **Kết quả:** ngày khai báo không tính vào mốc quá hạn duyệt và chỉ số duyệt đúng hạn; email tóm tắt buổi sáng không gửi vào ngày đó.

**AD-11 Từ cấm**
- **Ai:** Admin (**[Đề xuất]** cả BTV).
- **Kết quả:** danh sách dùng cho lớp 1 lọc bình luận.

**AD-12 Phiên bản điều khoản**
- **Ai:** Admin.
- **Kết quả:** đăng phiên bản mới; hệ thống gửi thông báo theo TK-11.
- **[Mở]** M5: phiên bản 1 còn chờ thông tin liên hệ và ngày hiệu lực.

**AD-13 Lịch:** xem LC-01. Admin và BTV dùng cùng màn hình.

**AD-14 Chuyên mục Diễn đàn**
- **Ai:** Admin.
- **Phạm vi:** 6 chuyên mục theo môn có sẵn; Admin tạo, sửa, sắp xếp, ẩn các chuyên mục chung (ví dụ: Máy tính CASIO, Phần mềm dạy học, Hỏi đáp chung).
- **[Đề xuất]** Không xoá được chuyên mục đang có bài, chỉ ẩn (như AD-04).
- **Kết quả:** mọi thay đổi ghi nhật ký.

**AD-15 Hoạt động tài khoản** (An Yênnn yêu cầu ghi nhận 29/12/2026; màn hình là **[Đề xuất]**)
- **Ai:** Admin. BTV không xem, như báo cáo Giáo viên (8.3).
- **Nội dung:** mỗi dòng một tài khoản giáo viên với ID, họ tên, nhóm năm số ở TK-12 và điểm ở TK-13; tìm theo ID hoặc họ tên, lọc theo nhóm, bấm tên cột để xếp.
- **Kết quả:** xem và xuất Excel, font Arial. Không hiện công khai.

---

### 6.9 Lịch

Thêm ngày 28/12/2026. Ý định ở `docs/intent.md` mục 7.10.

**LC-01 Tạo, sửa, huỷ, xoá sự kiện**
- **Ai:** Admin, BTV. Không cần qua duyệt.
- **Dữ liệu vào:** theo mục 4.9. Bắt buộc: tên, thời gian, đường dẫn đăng ký. Đường dẫn tham gia có thì nhập.
- **Kiểm tra [Đề xuất]:** đường dẫn phải bắt đầu bằng `https://`. Thời gian nhập theo giờ Việt Nam (QT-15).
- **Huỷ:** sự kiện vẫn hiện trên Lịch với nhãn "Đã huỷ" **[Đề xuất]**, và người đã nhận thông báo được báo lại (LC-04).
- **Xoá [Đề xuất]:** chỉ dùng khi tạo nhầm. Sự kiện đã báo cho giáo viên thì dùng Huỷ.
- **Kết quả:** mọi thao tác ghi nhật ký.

**LC-02 Trang Lịch**
- **Ai:** mọi người, không cần đăng nhập, chỉ bằng đường dẫn của tạp chí.
- **Nội dung:**
  - Sự kiện sắp tới, xếp theo thời gian.
  - Phần "Đã diễn ra": sự kiện đã qua, vẫn xem được. **[Đề xuất]** Mới nhất trước.
  - Mỗi sự kiện hiện tên, loại, thời gian, địa điểm (nếu có), mô tả, nút mở đường dẫn đăng ký và đường dẫn tham gia (nếu có).
  - **[Đề xuất]** Lọc theo loại sự kiện.
- **Khách** thấy nút **"Đăng ký nhận tin"**. Bấm vào mở trang đăng ký tài khoản giáo viên nhận tin (TK-01). Người đã đăng nhập không thấy nút này (chốt 28/12/2026).

**LC-03 Trang một sự kiện [Đề xuất]**
- Mỗi sự kiện có đường dẫn riêng và thẻ chia sẻ như CD-09, để gửi qua Facebook, Zalo.
- Giáo viên đã đăng nhập chia sẻ thì đường dẫn có ID như CD-09 (An Yênnn yêu cầu 29/12/2026).

**LC-04 Thông báo sự kiện**
- **Sự kiện mới:** mọi tài khoản giáo viên (nhận tin và tác giả) đang Hoạt động nhận thông báo **trong tài khoản**. **Không gửi email**, kể cả trong email tuần (chốt 28/12/2026).
- **Đổi thời gian hoặc huỷ:** những người đã nhận thông báo sự kiện đó được báo lại trong tài khoản.
- **[Đề xuất]** Đổi tên, mô tả hay đường dẫn thì không báo lại.
- **[Đề xuất]** Tài khoản đăng ký sau khi sự kiện được tạo không nhận thông báo của sự kiện đó, nhưng vẫn thấy sự kiện trên trang Lịch.
- **Cách tạo:** việc nền tạo thông báo theo lô qua outbox, nên Admin, BTV lưu sự kiện xong không phải chờ.

### 6.10 Diễn đàn

Thêm ngày 28/12/2026. Ý định ở `docs/intent.md` mục 7.11. Tên "Diễn đàn" để không nhầm với trang Cộng đồng tác giả (CD-07).

**DD-01 Xem Diễn đàn**
- **Ai:** mọi người. Khách, kể cả học sinh, chỉ đọc.
- **Nội dung:** danh sách bài đang Hiển thị theo chuyên mục; trang bài gồm bài và bình luận. Mỗi bài hiện **số lượng bình luận** (An Yênnn yêu cầu 29/12/2026).
  - **[Đề xuất]** Danh sách xếp bài mới nhất trước. Số bình luận gồm cả câu trả lời, không tính bình luận đang ẩn; hiện ở danh sách, ở "Bài của tôi" và cạnh tên người đăng trên trang bài, bấm vào thì tới phần bình luận. Bình luận xếp theo thứ tự gửi.
  - Chuyên mục là bộ lọc phía trên danh sách, không liệt kê thành cột (An Yênnn yêu cầu 28/12/2026). **[Đề xuất]** Một nút mở bảng chọn hai nhóm Theo môn, Chung kèm số bài; nút "Bỏ lọc" chỉ hiện khi đang lọc.
- **Khách** không thấy ô đăng bài, ô bình luận; thấy nút **"Đăng ký nhận tin"** (mở trang đăng ký giáo viên nhận tin, TK-01) và nút Đăng nhập (chốt 28/12/2026).

**DD-02 Đăng bài**
- **Ai:** mọi tài khoản Hoạt động: giáo viên nhận tin, tác giả, BTV, Admin. Không cần quyền viết bài.
- **Dữ liệu vào:** chuyên mục, tiêu đề, nội dung gồm chữ, ảnh và công thức toán.
- **Không có khối CASIO**, vì máy giả lập chỉ dùng trong Studio trên máy tính. Thao tác phím đưa lên bằng ảnh chụp.
- **Đăng được trên điện thoại.**
- **Ảnh:** nén như ST-05; chỉ dùng cho đúng bài đó (như QT-13).
- **Công thức [Đề xuất]:** dùng cùng công cụ soạn và hiển thị công thức với Studio.
- **Giới hạn [Đề xuất]:** theo mục 4.9; mỗi tài khoản có tối đa 5 bài Chờ duyệt cùng lúc.
- **Kết quả:** bài của giáo viên sang Chờ duyệt; bài của BTV, Admin hiện ngay (mục 5.6).

**DD-03 Sửa, xoá bài của mình** (QT-28)
- Sửa bài đã Hiển thị: bản sửa phải duyệt lại; trong lúc chờ, bản cũ vẫn hiện.
- **[Đề xuất]** Sửa bài đang Chờ duyệt: được, hạn duyệt giữ nguyên.
- **[Đề xuất]** Xoá: bài chưa hiện xoá được; bài đã hiện chỉ xoá được khi chưa có bình luận.

**DD-04 Duyệt bài Diễn đàn**
- **Ai:** BTV, Admin.
- **Hàng chờ:** hàng chờ thứ tư trên Dashboard, riêng với hàng chờ bài tạp chí.
- **Hạn:** 1 ngày làm việc kể từ lúc gửi, tính và lưu lúc gửi. Quá hạn thì đánh dấu.
- **Hành động:** Duyệt; Từ chối kèm lý do (bắt buộc).
- **[Đề xuất]** Không có "Cần chỉnh sửa", không góp ý theo đoạn, không có dấu "đang được xem", vì bài hỏi đáp ngắn và cần trả lời nhanh.
- **[Đề xuất]** Gỡ bài đã hiện khi vi phạm, ghi mã quy tắc Q1–Q5.
- **Kết quả:** theo mục 5.6; mọi quyết định ghi nhật ký.

**DD-05 Duyệt bản sửa:** như DD-04. Duyệt thì bản sửa thay bản cũ; bản sửa chưa được duyệt thì bản cũ vẫn hiện.

**DD-06 Bình luận Diễn đàn**
- **Ai:** chỉ tài khoản đã đăng nhập. Khách không bình luận được, kể cả khi gọi thẳng API.
- **Không cần duyệt**, dùng cùng quy tắc với bình luận bài tạp chí:
  - Hiện ngay; lọc tự động, giới hạn tần suất và độ dài như TT-01.
  - Báo cáo theo TT-02; kiểm duyệt theo TT-04 và nội quy Q1–Q5.
  - Trả lời một tầng.
  - Nhãn do hệ thống gắn: **Biên tập viên** (BTV, Admin) hoặc **Giáo viên**.
- **Người đăng bài ẩn tạm** được bình luận trên bài của mình, như TT-03. Bình luận chuyển lên hàng chờ bình luận của BTV.
- **[Đề xuất]** Bình luận chỉ có chữ, như bình luận bài tạp chí.

**DD-07 Câu trả lời hay nhất: đã bỏ** theo yêu cầu của An Yênnn ngày 29/12/2026. Mã DD-07 để trống, không dùng lại.

**DD-08 Tài khoản bị khoá hoặc xoá**
- Bài và bình luận đã hiện trên Diễn đàn được giữ.
- Tài khoản đã xoá: hiện tên kèm dòng "Thành viên không còn hoạt động".
- **[Đề xuất]** Tài khoản bị tạm khóa: tên hiện bình thường, như trang tác giả bị khóa (M18).

**Không tính vào chỉ số thành công:** bài, bình luận và lượt xem trên Diễn đàn không tính vào năm chỉ số ở mục 8.1 (chốt 28/12/2026).

---

## 7. Thông báo và email

### 7.1 Ma trận sự kiện

| Mã | Sự kiện | Người nhận | Trong web | Email |
|---|---|---|---|---|
| TB-01 | Bài được duyệt, trả về, từ chối | Tác giả bài | ✓ | ✓ |
| TB-02 | Quyền viết bài được duyệt hoặc bị từ chối | Giáo viên | ✓ | ✓ |
| TB-03 | Có bài mới chờ duyệt | BTV, Admin | ✓ ngay | Trong email tóm tắt buổi sáng |
| TB-04 | Có tài khoản tác giả chờ duyệt, đề nghị xoá tài khoản | Admin | ✓ ngay | Trong email tóm tắt buổi sáng |
| TB-05 | Bình luận bị báo cáo, bị giữ lại, bị tác giả ẩn tạm | BTV, Admin | ✓ ngay | Trong email tóm tắt buổi sáng |
| TB-06 | Email tóm tắt buổi sáng | BTV, Admin | | ✓ |
| TB-07 | Email tóm tắt bài mới hằng tuần | Giáo viên nhận tin; tác giả, BTV, Admin đã tự chọn môn, lớp | | ✓ |
| TB-08 | Điều khoản phiên bản mới | Giáo viên tác giả | ✓ | ✓ |
| TB-09 | Đặt lại mật khẩu, mật khẩu vừa đổi | Chủ tài khoản | | ✓ (**[Đề xuất]** thư báo đã đổi) |
| TB-10 | Bài bị Admin gỡ hoặc được khôi phục (kèm lý do) | Tác giả bài | ✓ | ✓ |
| TB-11 | Bài có bình luận hoặc trả lời mới | Tác giả bài | ✓ | |
| TB-12 | Sự kiện mới trên Lịch; sự kiện đổi thời gian hoặc bị huỷ | Mọi tài khoản giáo viên Hoạt động; khi đổi, huỷ: người đã nhận thông báo sự kiện đó | ✓ | Không (chốt 28/12/2026) |
| TB-13 | Bài Diễn đàn được duyệt hoặc bị từ chối (kèm lý do); **[Đề xuất]** bị gỡ | Người đăng | ✓ | Không |
| TB-14 | Bài Diễn đàn có bình luận mới; bình luận của mình có người trả lời | Người đăng bài; người viết bình luận | ✓ | Không |
| TB-15 | Có bài Diễn đàn chờ duyệt | BTV, Admin | ✓ ngay | Trong email tóm tắt buổi sáng (M30, chốt 28/12/2026) |

Không có: SMS, Zalo, thông báo đẩy. Khách bình luận không nhận email. Lịch và Diễn đàn không gửi email cho giáo viên (chốt 28/12/2026); "chỉ thông báo trong tài khoản" nói về người đăng bài, không áp dụng cho email tóm tắt buổi sáng của BTV, Admin (M30).

### 7.2 Email tóm tắt buổi sáng (TB-06)

- **Khi nào:** mỗi sáng ngày làm việc. **[Đề xuất]** 7 giờ sáng giờ Việt Nam. Không gửi vào thứ Bảy, Chủ nhật, ngày nghỉ lễ.
- **Nội dung:** việc còn tồn, kể cả bài quá hạn. Có cả bài Diễn đàn chờ duyệt và quá hạn (M30, chốt 28/12/2026).
- **[Đề xuất]** Không có việc tồn thì không gửi. Chạy lại cũng không gửi hai lần trong một ngày.

### 7.3 Email tóm tắt bài mới hằng tuần (TB-07)

- **Người nhận:**
  - Giáo viên nhận tin.
  - Giáo viên tác giả có chọn môn, lớp quan tâm.
  - BTV, Admin: mặc định không nhận; nhận nếu tự chọn môn, lớp (chốt 22/12/2026).
  - **[Đề xuất]** Không gửi cho tài khoản Tạm khóa, Đã xoá, hoặc đã bấm "Hủy đăng ký".
- **Nội dung:** danh sách bài mới thuộc môn và lớp đã chọn.
  - "Bài mới" là bài xuất bản lần đầu kể từ lần gửi trước (chốt 22/12/2026); **[Đề xuất]** bản sửa không tính; bài đã gỡ không có.
  - **[Đề xuất]** Bài khớp khi cùng môn và có ít nhất một lớp nằm trong lớp đã chọn.
- **Tuần không có bài mới phù hợp:** không gửi.
- **Liên kết trong thư** (chốt 22/12/2026): đường dẫn mở từng bài và đường dẫn đổi môn, lớp (TK-09). Không có đường dẫn hủy đăng ký.
- **Hủy đăng ký:** do hòm thư tự hiện nút "Hủy đăng ký" cạnh tên người gửi. Thư phải có tiêu đề `List-Unsubscribe` hỗ trợ hủy một lần bấm (Google bắt buộc với người gửi khoảng 5.000 thư/ngày trở lên tới Gmail; thiếu thì thư có thể vào Spam hoặc bị từ chối).
- **Thời điểm gửi** (chốt 22/12/2026): sáng **thứ Bảy**, bắt đầu lúc 8 giờ, gửi rải trong vài giờ. Admin chỉnh được ngày và giờ. Đây là giả định chưa có số liệu; đo lượt bấm vào bài từ thư trong 3 tháng đầu rồi chỉnh (chốt 22/12/2026, không đo tỉ lệ mở thư).
- **Khả năng gửi 15.000 thư/tuần:** **[Mở]** M7.

---

## 8. Chỉ số và báo cáo

### 8.1 Chỉ số thành công và cách đếm

| Chỉ số | Cách đếm | Mức mục tiêu |
|---|---|---|
| Giáo viên đăng ký | Tài khoản giáo viên (nhận tin và tác giả) đăng ký từ khi ra mắt, cộng tài khoản thí điểm trước ra mắt (chốt 22/12/2026); không tính nhân viên BITEX; chỉ tính tài khoản chưa xoá (Hoạt động, Tạm khóa) (chốt 23/12/2026, M28) | 15.000 đến hết 31/12/2027 |
| Giáo viên hoạt động | Giáo viên tác giả có ít nhất 1 bài xuất bản lần đầu trong tháng; không tính BTV, Admin | Tháng 1–3: ≥ 10. Tháng 4–6: ≥ 15 |
| Số bài xuất bản | Bài xuất bản lần đầu trong tháng; bản sửa không tính; bài về sau bị gỡ **vẫn tính**; gồm cả bài của BTV, Admin (báo cáo tách riêng) | Tháng 1–3: ≥ 15 bài/tháng. Tháng 4–6: ≥ 25 bài/tháng |
| Lượt đọc | Theo QT-20 | Tháng 1–3: trung bình ≥ 150 lượt/bài trong 30 ngày đầu. Tháng thứ 6: ≥ 5.000 lượt/tháng |
| Duyệt đúng hạn | Bài có kết quả duyệt (xuất bản, trả về, từ chối) trong 3 ngày làm việc kể từ khi gửi | ≥ 90% số bài gửi duyệt mỗi tháng. Cách tính ở dưới bảng |

- Báo cáo đặt số liệu thực cạnh mức mục tiêu.
- Lịch và Diễn đàn **không tính** vào năm chỉ số trên (chốt 28/12/2026). Lượt xem bài Diễn đàn không tính vào Lượt đọc.
- **[Đề xuất]** Báo cáo ghi thêm dòng "trong đó đã gỡ: N bài", vì báo cáo không trừ bài đã gỡ còn trang Cộng đồng thì có.
- **Cách tính duyệt đúng hạn** (chốt 22/12/2026):
  - Dùng cùng số ngày với mốc quá hạn Admin cài (mặc định 3). Hạn của mỗi lần gửi tính và lưu lúc gửi; Admin đổi số ngày thì chỉ áp dụng cho lần gửi sau đó. Báo cáo ghi rõ số ngày đã dùng.
  - Mỗi lần gửi tính riêng, kể cả gửi lại sau Cần chỉnh sửa và bản sửa của bài đã xuất bản. Thời gian giáo viên sửa bài không tính.
  - Lần gửi bị tác giả rút về không tính vào cả tử số lẫn mẫu số.
  - Bài của BTV, Admin (tự duyệt) không tính.
  - Lần gửi tính vào tháng gửi. Lần gửi cuối tháng chưa có kết quả và chưa hết hạn thì số của tháng đó chốt khi có kết quả hoặc khi quá hạn.

### 8.2 Nhóm báo cáo

| Nhóm | Chỉ số |
|---|---|
| Nội dung | Số bài xuất bản theo tháng, môn, lớp, chuyên đề, thể loại; số bài dùng khối CASIO, chia theo đời máy |
| Duyệt bài | Tỉ lệ duyệt đúng hạn; bài chờ duyệt; thời gian duyệt trung bình; tỉ lệ duyệt, trả về, từ chối; số bài theo từng BTV (**[Đề xuất]** tách số bài tự duyệt) |
| Giáo viên | Tổng tài khoản giáo viên so với mục tiêu 15.000 (tách nhận tin và tác giả); đăng ký mới; đang chờ duyệt; đang hoạt động; số bài theo tỉnh, theo trường; tác giả tích cực |
| Mục tiêu giai đoạn đầu | Bảng ở mục 8.1 |
| Người đọc | Lượt xem, bài đọc nhiều, thời gian đọc, lượt thích, lượt lưu, lượt "Bấm thử" |
| Bình luận | Số bình luận, số bị báo cáo, số bị ẩn theo mã quy tắc, thiết bị bị chặn |
| Khối CASIO | **[Đề xuất]** Phím 880 chưa có trong `KEYMAP` (CA-08) |
| Lịch và Diễn đàn | Số sự kiện; số bài, số bình luận Diễn đàn (chốt 28/12/2026). **Số bài Diễn đàn theo tháng**, trình bày như số bài xuất bản theo tháng; **Lịch theo hoạt động**: Thi, Tập huấn, Sự kiện (An Yênnn yêu cầu 29/12/2026). **[Đề xuất]** Bài Diễn đàn tính vào tháng bài hiện công khai lần đầu, chia theo 6 môn và một nhóm chuyên mục chung, bài về sau bị gỡ không trừ (như báo cáo bài xuất bản); mỗi loại hoạt động chia đã diễn ra, sắp tới, đã huỷ; bài theo chuyên mục; tỉ lệ bài Diễn đàn có kết quả trong 1 ngày làm việc |
| Hoạt động tài khoản | Theo từng ID: bài Diễn đàn, bình luận, bài viết đã chia sẻ, sự kiện đã chia sẻ, người truy cập từ đường dẫn và điểm Đại sứ (An Yênnn yêu cầu 29/12/2026). Không tính vào năm chỉ số thành công **[Đề xuất]** |

### 8.3 Phần Biên tập viên được xem (chốt 22/12/2026)

| Hạng mục | BTV |
|---|---|
| Báo cáo Duyệt bài, Nội dung, Người đọc, Bình luận | Xem, xuất Excel |
| Báo cáo Mục tiêu giai đoạn đầu | Xem |
| Báo cáo Giáo viên (số theo tỉnh, theo trường, tác giả tích cực, đăng ký mới) | Không |
| Báo cáo Lịch và Diễn đàn | **[Đề xuất]** Xem, xuất Excel |
| Báo cáo Hoạt động tài khoản | **[Đề xuất]** Không, như báo cáo Giáo viên |
| Lịch sử phiên bản của bài | Xem |
| Nhật ký của bài và bình luận | Xem |
| Nhật ký quản trị (tài khoản, vai trò, danh mục, cài đặt) | Không |

---

## 9. Tham số Admin chỉnh được

| Tham số | Mặc định | Nguồn |
|---|---|---|
| Số ngày làm việc trước khi bài tính là quá hạn | 3 | Chốt |
| Ngày nghỉ lễ | Admin khai báo | Chốt |
| Số bình luận tối đa mỗi thiết bị trong một khoảng | 3 / 5 phút | Chốt: "Admin vẫn chỉnh được sau này" |
| Độ dài bình luận tối đa | 2.000 ký tự | Như trên |
| Số báo cáo từ thiết bị khác nhau để tự ẩn | 3 | Như trên |
| Từ cấm | Admin khai báo | Chốt |
| Ngày và giờ gửi email tuần | Thứ Bảy, 8:00 | Chốt 22/12/2026 |
| Số ngày làm việc trước khi bài Diễn đàn tính là quá hạn | 1 | Mốc 1 ngày chốt 28/12/2026; Admin chỉnh được là **[Đề xuất]** |
| Số bài Diễn đàn Chờ duyệt tối đa mỗi tài khoản | 5 | **[Đề xuất]** |
| Thời hạn dấu "đang được xem" | 30 phút | **[Đề xuất]** |
| Giờ gửi email tóm tắt buổi sáng | 7:00 | **[Đề xuất]** |
| Số lần đăng nhập sai trước khi phải chờ | 5 / 15 phút | **[Đề xuất]** |

Giới hạn ký tự tiêu đề (120) và sa-pô (300), dung lượng video (20MB) là quyết định đã chốt, **[Đề xuất]** không đưa vào phần Admin chỉnh.

---

## 10. Yêu cầu phi chức năng

### 10.1 Bảo mật

- HTTPS bắt buộc (giả lập chỉ trao đổi với tên miền được khai báo).
- Mật khẩu lưu dạng băm; giới hạn số lần đăng nhập sai; phân quyền theo vai trò; nhật ký thao tác quản trị.
- **[Đề xuất]**:
  - Cookie phiên `HttpOnly`, `Secure`, `SameSite=Lax`; mã chống giả mạo yêu cầu (CSRF) cho lệnh thay đổi dữ liệu.
  - Chính sách nội dung (CSP) chỉ cho nhúng khung từ hai tên miền giả lập và YouTube.
  - Tệp tải lên phục vụ từ đường dẫn riêng, có tiêu đề chặn trình duyệt chạy tệp như trang web.
  - Máy chủ chỉ nhận kết nối từ Cloudflare; Nginx lấy IP thật từ `CF-Connecting-IP` (nếu không, giới hạn bình luận chặn nhầm mọi người).

### 10.2 Dữ liệu cá nhân

- Số điện thoại và email không bao giờ hiển thị ở trang công khai.
- Không đặt thêm yêu cầu tuân thủ quy định nào.
- **[Đề xuất]** Dữ liệu ra trang công khai đi qua một kiểu "tác giả công khai" chỉ có họ tên, ảnh tác giả, trường, tỉnh, môn, khối dạy, số bài. Có kiểm thử tự động quét HTML và JSON công khai để phát hiện số điện thoại, email của tài khoản thử.

### 10.3 Quy mô và hiệu năng

- Ít nhất 15.000 tài khoản giáo viên đến hết 2027.
- Khoảng 30 tác giả ban đầu; khoảng 120 bài sau 6 tháng nếu đạt mục tiêu.
- Trang công khai cập nhật ngay khi một bài được duyệt hoặc gỡ (**[Đề xuất]** xoá đệm Cloudflare các trang liên quan).
- **[Đề xuất]** Chỉ nạp khung giả lập khi người đọc bấm "Bấm thử". Font tự lưu trên máy chủ, chỉ nạp bộ chữ Latin, tiếng Việt và độ đậm thực dùng.

### 10.4 Thiết bị

- Cổng đọc dùng tốt trên điện thoại và cài được như ứng dụng (PWA).
- Studio dùng trên máy tính và máy tính bảng nằm ngang.
- Bản In/PDF giữ font web.

### 10.5 Tìm kiếm

- Tiếng Việt có dấu và không dấu (CD-04).

### 10.6 Nhận diện

| Hạng mục | Giá trị |
|---|---|
| Font tiêu đề | **Noto Serif Display** 700 (An Yênnn chốt lại 29/12/2026, thay Bricolage Grotesque). Tên bài: 56px trên máy tính, 34px trên điện thoại, giãn dòng 1,08; tiêu đề phần trong bài 31px |
| Font thân bài | **Merriweather** 400, 17px, giãn dòng 1,85, cột 640px (An Yênnn chốt lại 29/12/2026) |
| Font giao diện, nhãn | **Plus Jakarta Sans** (An Yênnn chốt lại 29/12/2026); nhãn chuyên mục 12px, đậm 700, chữ thường, có chấm tròn màu môn đứng trước. **[Đề xuất]** Con số thống kê cũng dùng font này vì Noto Serif Display quá mảnh ở cỡ nhỏ |
| Căn cứ font | Chốt cùng giao diện 27/12/2026, thay Noto Serif Display, Merriweather, Plus Jakarta Sans. Cả hai font có giấy phép OFL-1.1 và bộ chữ tiếng Việt (kiểm tra gói Fontsource 27/12/2026) |
| Tệp xuất docx, xlsx, pptx | Arial |
| Bộ màu | "Xanh navy" (An Yênnn cung cấp mã màu và chọn 29/12/2026, thay "Titan đồng" chọn 26/12/2026) |
| Màu nhấn | Xanh `#174A8B` cho nút, đường dẫn, số liệu cần chú ý; vàng `#D6AD60` cho mảng, đường nét và chữ trên nền navy, không dùng cho chữ trên nền sáng (1,96:1). **[Đề xuất]** Nền nhấn nhạt `#F8EFDD`; chế độ tối làm sau, nhấn `#D6AD60` |
| Nền | `#F5F7FA` cho mọi trang; bề mặt `#FFFFFF` cho thanh đầu trang, ô nhập, hộp thoại; mảng đậm navy `#102A50`; mảng phụ `#E9EEF5` **[Đề xuất]** |
| Màu chữ | `#263445`; chữ phụ `#526178` **[Đề xuất]** |
| Logo | Đỏ `#EE2E24`, xanh `#0068B3`; đỏ logo không dùng cho chữ cỡ thường |
| Màu môn (chốt 27/12/2026) | Toán `#264B85`, Vật lý `#715AAF`, Hóa học `#AE4677`, Sinh học `#4D6715`, KHTN `#007781`, Khác `#544C44`. Chỉ dùng cho nhãn môn, khung ảnh trong kho, biểu đồ. Đều đạt AA cho chữ trên nền trắng (thấp nhất 5,31:1) và nền titan (thấp nhất 4,58:1). Luôn kèm tên môn bằng chữ, không phân biệt môn chỉ bằng màu: Sinh học và KHTN khá gần nhau trên biểu đồ |
| Chuyển động | Chạy một lần rồi dừng; tắt khi thiết bị yêu cầu giảm chuyển động. An Yênnn yêu cầu 29/12/2026: có ở tất cả các trang, sinh động nhưng khoa học, chuyên nghiệp. **[Đề xuất]** Năm quy tắc: (1) đối tượng vào theo thứ tự đọc; (2) thứ đang có thì trượt tới chỗ mới; (3) bấm là thấy phản hồi; (4) số và thanh chạy tới đúng giá trị; (5) chữ trong thân bài đứng yên để đọc |

- **[Đề xuất]** Khai báo mọi màu thành biến, kể cả bộ màu tối.
- **[Đề xuất]** Công thức hiển thị kèm MathML để trình đọc màn hình đọc được.

### 10.7 Vận hành

- Sao lưu cơ sở dữ liệu và tệp tải lên hằng ngày, giữ tối thiểu 14 bản. Chấp nhận mất tối đa khoảng một ngày dữ liệu khi máy chủ hỏng (chốt 24/12/2026).
- Kiến trúc theo `ARCHITECTURE.md`; tám nhóm A1–A8 ở mục 4 của tệp đó đã chốt 24/12/2026.
- **[Đề xuất]** Ít nhất một bản sao lưu ngoài máy chủ chính; thử khôi phục mỗi tháng.
- Công nghệ đã chốt một phần: PostgreSQL; Go + Gin; Asynq + Valkey kèm bảng outbox; SeaweedFS; Cloudflare + Nginx một cổng; Docker; Next.js (Cổng đọc), React (Studio, Admin); Prometheus + Grafana + Loki. Chi tiết ở `docs/phan-tich-backend.md` mục 3.
- **[Mở]** M6: cấu hình máy chủ (tối thiểu 4GB RAM), quy định giấy phép AGPLv3.

### 10.8 Giao diện đã chốt (27/12/2026)

An Yênnn chốt giao diện bản "Titan đồng" của `docs/mockup/`: trang chủ, danh sách bài, trang bài, Studio, hàng chờ duyệt, Tổng quan, đăng ký, đăng nhập, trang tác giả, Cộng đồng, thông báo, bài đã lưu, tài khoản. Ngày 29/12/2026 đổi bộ màu sang "Xanh navy", bố cục giữ nguyên. Năm bản màu còn lại chỉ để so sánh.

- **Chốt giao diện không gồm** các quy tắc mockup chưa thể hiện được hoặc mới là đề xuất về nghiệp vụ, bảo mật. Các điểm này vẫn là **[Đề xuất]**: mật khẩu tối thiểu 8 ký tự; giới hạn 5 lần sai trong 15 phút và đường dẫn hết hạn sau 30 phút (TK-04, TK-06); bằng số bài thì ai đạt trước xếp trên (CD-07); tạm khóa nút quyết định khi bài đang có người khác xem (DB-02).
- **Chưa có trong mockup**, cần thiết kế thêm theo cùng phong cách: kết quả tìm kiếm, Giới thiệu, lưu trữ theo tháng, hướng dẫn cài trên điện thoại, hàng chờ tài khoản, hàng chờ bình luận, các trang quản trị khác, khung ảnh, hình minh họa, video trong Studio.
- **Hai máy giả lập mới** (An Yênnn yêu cầu 28/12/2026): bản Xanh navy và Titan đồng dùng hình máy, tên phím và ảnh màn hình lấy từ hai kho `580vnx`, `880btgplus`, có cả fx-880BTG PLUS trong Studio, trang bài, Bấm thử và bài nổi bật. Đây là ảnh chụp sẵn theo một chuỗi mẫu cho mỗi máy, không phải giả lập đang chạy. **[Đề xuất]** Trong Studio, mỗi máy giữ chuỗi phím và màn hình riêng, đánh số bước riêng.
- **ID tài khoản và Hoạt động** (An Yênnn yêu cầu 29/12/2026, cách trình bày là **[Đề xuất]**): ID ở màn hình đăng ký xong, mục Hoạt động trong tài khoản, dòng giải thích ở khung Chia sẻ của bài viết và sự kiện, trang Hoạt động tài khoản cho Admin.
- **Nền và hình khối** (An Yênnn yêu cầu 29/12/2026: bớt nền trắng, bớt ô chữ nhật và ô vuông; cách làm là **[Đề xuất]**): hình tròn cho ngày, số đếm, môn; mép cong cho dải lớn, riêng chân trang giữ hình chữ nhật (An Yênnn yêu cầu 29/12/2026); hình lá cho ảnh bìa và khối nhấn; viên tròn dài cho nút, ô nhập; danh sách và thống kê không có ô nền.
- **Bộ màu "Xanh navy"** (An Yênnn chọn 29/12/2026 làm bản chính, thay Titan đồng): mở mặc định. Bố cục, font, chuyển động như Titan đồng. Các tông phụ và cách phân màu là **[Đề xuất]**. Sáu màu môn giữ nguyên: `#264B85` của Toán gần màu chính, nhưng các màu cam, nâu thử thay đều khó phân biệt với Sinh học khi bị mù màu.
- **Phông nền:** trơn. An Yênnn đã chọn rồi bỏ phông "Ánh đồng" trong ngày 29/12/2026.
- **Tiêu đề các phần ở trang chủ** (An Yênnn yêu cầu 29/12/2026): dùng font của thanh menu (Plus Jakarta Sans), viết in hoa, từng chữ cái hiện ra khi cuộn tới, chạy một lần. In hoa bằng cách hiển thị, nội dung lưu vẫn là chữ thường để trình đọc màn hình đọc đúng. Màu và nhịp của hiệu ứng là **[Đề xuất]**.
- **Bảy thay đổi giao diện, chuyển động** (**[Chốt]** An Yênnn chọn và duyệt 30/12/2026, sau khi xem kho mẫu codexrui.com và bản làm trên mockup; mã ở `nk.js`, `nk.css`, viết riêng vì giấy phép của kho đó không cho chia sẻ mã):
  1. Tổng quan (Admin): số tác giả, người đăng ký, lượt đọc theo tháng dùng chung một biểu đồ lớn. Ba ô giữ tổng của từng số liệu; bấm ô nào thì đường uốn sang số liệu đó, trục đổi theo và luôn bắt đầu từ 0. Biên tập viên chỉ xem lượt đọc nên giữ một biểu đồ.
  2. Ô số liệu ở Tổng quan và ô trạng thái ở Bài của tôi: màu loang ra từ điểm bấm.
  3. Thanh menu: mục đang trỏ lớn nhẹ, vệt vàng chạy theo; cuộn xuống thì thanh thấp lại, nội dung không nhảy.
  4. Chuỗi bài ở trang chủ: các thẻ xếp lớp, đổi bằng nút Bài trước, Bài tiếp hoặc vuốt; chỉ thẻ trên cùng mở được. Ảnh trên thẻ là ảnh bìa tĩnh của bài.
  5. Nút tải ảnh (ảnh tác giả, ảnh bài Diễn đàn, ảnh trong Studio): đầy dần theo tiến độ, xong thì thu thành "Đã tải lên". Đang tải thì chưa lưu hay gửi được ở hồ sơ và bài Diễn đàn.
  6. Biểu tượng Thích, Lưu bài và chuông chuyển động một lần; chuông lắc khi trỏ vào hoặc khi có thông báo mới.
  7. Trang sự kiện: thẻ đeo dây ghi loại, ngày, giờ, nơi tổ chức. Đây là hình trang trí, không phải thẻ đăng ký; sự kiện đã qua hoặc đã huỷ thì thẻ đứng yên.
- **Chuyển động đồng nhất** (An Yênnn yêu cầu 29/12/2026): đổi mục, bộ lọc, mốc thời gian hay vai đều dùng một kiểu, nội dung mới đi lên lần lượt, không phụ thuộc vai hay dữ liệu. Dòng chỉ trượt khi chính nó đổi chỗ (duyệt xong, sắp lại thứ tự, bình luận mới). Ngoại lệ duy nhất chạy lặp lại: sáu hình môn ở trang đăng nhập chuyển động liên tục, không có nút dừng (An Yênnn yêu cầu 29/12/2026).
- **Đại sứ Lan tỏa** (An Yênnn yêu cầu 29/12/2026, cách trình bày là **[Đề xuất]**): khu vinh danh 5 người ở trang chủ, bảng xếp hạng và cách tính điểm ở trang Cộng đồng, điểm và công tắc hiện tên ở mục Hoạt động.
- **Lịch và Diễn đàn** (T1.13, thêm 28/12/2026 ở bản Titan đồng): **chưa được duyệt, chờ An Yênnn (T1.14)**. Quy tắc ở mục 6.9, 6.10 giữ nguyên trạng thái chốt hay đề xuất; cách trình bày dưới đây là **[Đề xuất]**.
  - Màn hình: trang Lịch, trang một sự kiện, Diễn đàn (danh sách, trang bài, khung đăng và sửa bài, Bài của tôi), hàng chờ bài Diễn đàn, quản lý Lịch, chuyên mục Diễn đàn; thẻ và số liệu trên Tổng quan; thông báo TB-12 đến TB-15.
  - Lịch và Diễn đàn đứng sau mục Lớp trên thanh đầu trang. Màn hình từ 1180px trở xuống: hai nút đứng đầu khung "Chủ đề".
  - Sự kiện gần nhất nằm ở mảng lớn đầu trang Lịch, không lặp lại trong danh sách "Sắp tới". Có ô lịch tháng, bấm một ngày thì tới sự kiện của ngày đó. Sự kiện đổi giờ ghi cả giờ cũ.
  - Hàng chờ bài tạp chí và hàng chờ bài Diễn đàn đổi qua lại bằng hai nút trên thanh đầu trang.
  - Chuyển động (thêm 28/12/2026 theo góp ý của An Yênnn): các đối tượng lần lượt vào khi cuộn tới; ô ngày của sự kiện gần nhất bóc từng tờ lịch tới đúng ngày; tên và ô ngày bay từ danh sách sang trang riêng. Mỗi hiệu ứng chạy một lần rồi dừng, tắt khi thiết bị yêu cầu giảm chuyển động.
- Tên, số liệu, chân dung, sự kiện trong mockup là ví dụ.

---

## 11. Giao tiếp với hệ thống bên ngoài

| Hệ thống | Hướng | Nội dung | Ràng buộc |
|---|---|---|---|
| Giả lập fx-580VN X, fx-880BTG PLUS | Trình duyệt ↔ iframe | `hello`, `highlight`, `keylog`, `screenshot`, `keylog-changed` | Origin của tạp chí phải có trong `bitex-export-origins`. Không đi qua máy chủ tạp chí |
| Máy chủ email | Máy chủ → hòm thư | Thông báo, tóm tắt buổi sáng, tóm tắt hằng tuần, đặt lại mật khẩu | **[Mở]** M7. Cần `List-Unsubscribe` một lần bấm cho email tuần |
| YouTube | Trình duyệt | Nhúng video | **[Đề xuất]** Chỉ lưu mã video |
| Cloudflare | Người dùng → máy chủ | Chặn tấn công, đệm trang công khai | **[Đề xuất]** Xoá đệm khi bài được duyệt, gỡ |
| Hai kho giả lập `580vnx`, `880btgplus` | Ngoài hệ thống | Bản đóng gói có tên miền tạp chí (CA-07) | Cần chạy ở địa chỉ thật trước 31/3/2027 (**[Mở]** M27) |

---

## 12. Câu hỏi mở và chỗ chưa thống nhất

### 12.1 Câu hỏi đang chờ từ trước (intent.md mục 8, tài liệu đề xuất mục 14)

| # | Câu hỏi | Ảnh hưởng tới đặc tả |
|---|---|---|
| M1 | **Đã chốt** 22/12/2026: `bitexedujournal.com`. Còn phải đăng ký | CA-01, CA-05, CA-07: giả lập chỉ trả lời tên miền đã khai báo |
| M2 | Ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX | AD-06 |
| M3 | Bản logo trắng hoặc cho nền tối | Chế độ tối (sau ra mắt), chân trang nền đậm |
| M4 | **Đã có** 22/12/2026: `References/danh-sach-34-tinh-thanh.md` | PL-03, hồ sơ tác giả, báo cáo |
| M5 | Điều khoản v1: thông tin liên hệ, ngày hiệu lực | TK-02, TK-03, AD-12 |
| M6 | IT: cấu hình máy chủ, quy định AGPLv3 | 10.7 |
| M7 | Gửi khoảng 15.000 email mỗi tuần mà không bị coi là thư rác; nếu dùng dịch vụ ngoài có thể vượt gói miễn phí | QT-02, QT-03, TB-07 |
| M27 | Hai máy giả lập đặt ở địa chỉ nào, và BITEX xác nhận quyền dùng mã nền thuộc `bitexedu`? Câu cũ (ngày người giữ mã đưa lệnh mới lên) hết hiệu lực từ 28/12/2026, khi An Yênnn chốt dùng hai kho giả lập riêng của An Yênnn | CA-01, CA-05, CA-07 |
| Câu 9 (intent) | **Đã chốt** 28/12/2026: thêm Lịch và Diễn đàn; thêm 2 người lập trình từ 04/01/2027; ra mắt cuối tháng 5/2027 | 1.2, 6.9, 6.10 |
| M30 | Email tóm tắt buổi sáng của BTV, Admin có kể số bài Diễn đàn chờ duyệt không? **Đã chốt** 28/12/2026: có. "Chỉ thông báo trong tài khoản" nói về người đăng bài | TB-06, TB-15 |
| M31 | Giáo viên nhận tin đăng bài, bình luận trên Diễn đàn thì hiện tên nào: họ tên tài khoản hay tên hiển thị sửa được như bình luận bài tạp chí (M22)? Các quyết định 28/12/2026 chưa nói; giáo viên nhận tin chưa đồng ý công khai họ tên. **[Đề xuất]** Như M22: điền sẵn họ tên, sửa được, nhãn do hệ thống gắn. Mockup đang hiện họ tên tài khoản | DD-02, DD-06 |
| M32 | Điều khoản có áp dụng khi giáo viên nhận tin đăng bài Diễn đàn không? Bản nháp điều khoản chỉ áp dụng cho người đăng ký viết bài và chưa nhắc tới Diễn đàn (nội dung và ảnh đăng lên, gỡ bài, giữ bài khi xoá tài khoản). **[Đề xuất]** Hiện nội quy Q1–Q5 và một câu đồng ý ngay ở khung đăng bài lần đầu, không bắt đồng ý điều khoản tác giả | DD-02, DD-08, Điều khoản |
| M33 | Số liệu hoạt động theo ID có dùng để tính điểm, xếp hạng không? **Đã chốt** 29/12/2026: có, tên "Đại sứ Lan tỏa", trang chủ vinh danh 5 người; không giới hạn số lượt chia sẻ được tính điểm mỗi ngày. Mức điểm 10, 2, 3, 1 và các giới hạn (5 bình luận mỗi ngày, mỗi bài hay sự kiện tính một lần) đã duyệt 29/12/2026; ngày 02/01/2027 An Yênnn bỏ giới hạn 100 người truy cập mỗi tháng cho một đường dẫn. **Còn chờ duyệt:** quy tắc hiện tên, không tính bài đăng trên tạp chí (TK-13); có quà hoặc giấy chứng nhận không | TK-12, TK-13, AD-15 |
| M34 | Báo cho giáo viên biết việc ghi nhận hoạt động theo ID bằng cách nào? Giáo viên nhận tin không đồng ý điều khoản, và bản nháp điều khoản chưa nhắc tới ID. **[Đề xuất]** Một câu ở màn hình đăng ký xong và mục Hoạt động (mockup đã có), thêm vào điều khoản cho tác giả một khoản về ID và một ý ở Điều 4 (bảng Đại sứ Lan tỏa hiện họ tên, ảnh, trường, tỉnh, điểm). Trả lời cùng M32 | TK-12, Điều khoản |
| M35 | Chọn phông nền nào? **Đã chốt** 29/12/2026: nền trơn, bỏ phông "Ánh đồng"; từ khi chọn Xanh navy nền là `#F5F7FA`. | |

### 12.2 Câu hỏi mới phát hiện khi viết đặc tả

Nguồn chưa nói, hoặc nói chưa đủ để lập trình. **M9–M26 đã chốt ngày 22/12/2026** (câu trả lời ở 12.4, đã đưa vào các mục liên quan). Còn mở: phần ước lượng tài nguyên của M8.

| # | Câu hỏi | Chỗ liên quan | Gợi ý ngắn (đề xuất đầy đủ ở 12.4) |
|---|---|---|---|
| M8 | Hai bản phân tích (15–16/12) chưa cập nhật nhóm giáo viên nhận tin. **Đã xong một phần 21/12/2026:** An Yênnn duyệt tách hai trường trạng thái (mục 5.1); bản backend mục 5.1 đã cập nhật. **Còn mở:** ước lượng tài nguyên (bản backend mục 3.4e, 12.2) vẫn dựa trên khoảng 30 giáo viên, chưa tính 15.000 tài khoản và email tuần. Có cập nhật phần này không? | 10.3 | Cập nhật sau khi IT trả lời M6, M7 |
| M9 | Bài bị **Từ chối**: tác giả có sửa và gửi lại được không, hay phải tạo bài mới? Có xoá được không? | 5.2 | |
| M10 | Bài **Đã gỡ**: Admin có khôi phục được không? Tác giả có thấy bài và lý do gỡ trong Bài của tôi không? | 5.2, DB-07 | |
| M11 | Bản sửa của bài đã xuất bản bị trả về hoặc từ chối: bản đang hiển thị giữ nguyên, đúng không? | 5.2 | Giữ nguyên bản đang hiển thị |
| M12 | Đề nghị xoá tài khoản: Admin có được từ chối không, giáo viên có huỷ được không? Tài khoản đang tạm khóa (không đăng nhập được) xin xoá bằng cách nào? Với 15.000 tài khoản nhận tin, mọi đề nghị xoá đều cần Admin xác nhận phải không? | 5.5, TK-10 | |
| M13 | Bài của BTV, Admin: có trang tác giả, có lên bảng xếp hạng, có tính vào "số tác giả", "giáo viên hoạt động", "số bài" không? (Chỉ số 15.000 và lượt đọc đã ghi rõ không tính nhân viên; các chỉ số còn lại chưa ghi.) | 2.2, CD-07, 8.1 | |
| M14 | BTV, Admin có nhận email tuần không? Bảng vai trò ở tài liệu đề xuất mục 3 để trống ô này | 2.2, TB-07 | |
| M15 | BTV "xem được một phần": cụ thể những báo cáo nào? BTV có xem nhật ký hoạt động, lịch sử phiên bản không? | 2.2, AD-01, AD-07, DB-08 | |
| M16 | Cấp học trong hồ sơ tác giả chọn một hay nhiều (khối dạy và môn ghi rõ "chọn nhiều", cấp học thì không)? Cấp học có công khai không (điều khoản Điều 4 không có cấp học, nhưng trang Cộng đồng lọc theo cấp học)? | 4.1, CD-07 | Chọn nhiều; không hiện công khai nhưng dùng để lọc |
| M17 | Bài nổi bật trên trang chủ do ai chọn: BTV, Admin chọn tay hay tự lấy bài mới nhất? | CD-01 | |
| M18 | Tác giả bị tạm khóa: trang tác giả còn mở được không? | CD-06 | |
| M19 | Tác giả đã duyệt sửa hồ sơ (đổi trường, tỉnh, môn): có phải Admin duyệt lại không? Bài cũ hiển thị thông tin cũ hay mới? | TK-08 | |
| M20 | Giáo viên có tự xoá bài nháp không? | ST-14 | Được xoá bài chưa từng xuất bản |
| M21 | Tác giả có nhận thông báo khi bài bị Admin gỡ không? (Danh sách thông báo đã chốt chỉ có kết quả duyệt tài khoản và duyệt bài.) | DB-07, TB-10 | Có, kèm lý do |
| M22 | Nhãn bình luận "Giáo viên, Tác giả, Biên tập viên": Admin mang nhãn gì? "Tác giả" là tác giả của chính bài đó? Người đã đăng nhập có phải nhập tên hiển thị không? | TT-01 | "Tác giả" là tác giả bài; Admin mang nhãn Biên tập viên; tên điền sẵn họ tên, sửa được |
| M23 | Có trả lời bình luận không? Nếu có, mấy tầng? | TT-01 | Một tầng |
| M24 | Khách đã lưu bài trên trình duyệt rồi đăng nhập: có gộp vào tài khoản không? | TT-06 | Gộp |
| M25 | Email tuần gửi vào ngày nào, giờ nào? | 7.3 | |
| M26 | Chỉ số duyệt đúng hạn: mốc 3 ngày cố định hay theo số ngày quá hạn Admin chỉnh? Bài gửi lại sau "Cần chỉnh sửa" tính là một lần gửi mới? Bài tác giả rút về có tính vào mẫu số không? | 8.1 | Theo số ngày Admin chỉnh; mỗi lần gửi tính riêng; bài rút về không tính |

**Phát sinh ngày 23/12/2026** khi cập nhật bản backend (câu 16, 17 ở `docs/phan-tich-backend.md` mục 13):

| # | Câu hỏi | Chỗ liên quan | Trả lời |
|---|---|---|---|
| M28 | Tài khoản đã xoá có tính vào chỉ số 15.000 và "số giáo viên đã đăng ký" trên trang Cộng đồng không? | 8.1, CD-07 | **Đã chốt** 23/12/2026: chỉ tính tài khoản chưa xoá (Hoạt động, Tạm khóa) |
| M29 | Admin khai báo ngày nghỉ lễ sau khi bài đã gửi: hạn duyệt đã lưu lúc gửi có tính lại không? | QT-17, 8.1 | **Đã chốt** 23/12/2026: giữ hạn đã lưu lúc gửi, không tính lại (giống khi Admin đổi N) |

### 12.3 Chỗ chưa thống nhất trong nguồn

| # | Nội dung | Đề nghị |
|---|---|---|
| C1 | Đầu tài liệu đề xuất ghi "Ngày 10/12/2026, cập nhật 16/12/2026", nhưng mục 1 và 14 đã có quyết định ngày 21/12/2026 | **Đã sửa** 21/12/2026 khi cập nhật tài liệu đề xuất |
| C2 | Tên môn: thanh đầu trang và bảng phân loại dùng "Vật lý"; cây chuyên đề và chương trình dùng "Vật lí" | **Đã chốt** 23/12/2026: tên môn là **"Vật lý"** ở mọi chỗ của tạp chí, kể cả nhánh môn trong cây chuyên đề. Tệp chương trình gốc (`References/chuong-trinh-*.md`) giữ nguyên. Tên chuyên đề cũng dùng "Vật lý" (ví dụ chương trình ghi "Vật lí nhiệt", tạp chí ghi "Vật lý nhiệt") |
| C3 | Bản backend mục 5.1 ghi "(mới) → Chờ duyệt: đã đồng ý điều khoản" cho mọi tài khoản; quyết định 21/12/2026 cho giáo viên nhận tin không cần điều khoản và không cần duyệt | **Đã sửa** 21/12/2026: bản backend mục 5.1 theo cách tách hai trường |

### 12.4 Trả lời M9–M26 (An Yênnn duyệt 22/12/2026)

Claude soạn đề xuất ngày 22/12/2026; An Yênnn duyệt cả 18 câu, M12 chọn phương án B. Mục này giữ lại để biết căn cứ của từng quyết định. Chữ "Đề xuất" trong từng câu dưới đây nay là nội dung đã chốt.

**M9. Bài bị Từ chối**
- **Đề xuất:** Từ chối là trạng thái cuối. Tác giả không gửi lại chính bài đó, nhưng có nút "Chép thành nháp mới" để viết lại, và được xoá bài.
- **Căn cứ:** sơ đồ ở tài liệu đề xuất mục 4 vẽ "Cần chỉnh sửa ↔ Chờ duyệt · Từ chối": vòng sửa đi qua "Cần chỉnh sửa", còn Từ chối tách riêng. Nếu bài còn sửa được thì BTV đã chọn "Trả về". Bài bị từ chối không thuộc BITEX (mục 1), nên tác giả được giữ nội dung hoặc xoá.
- **Lưu ý:** bài chép ra là bài mới, gửi duyệt như bài mới.

**M10. Bài Đã gỡ**
- **Đề xuất:**
  - Admin khôi phục được (Đã gỡ → Đã xuất bản), bắt buộc ghi lý do. Đường dẫn bài giữ nguyên.
  - Khôi phục không tính là bài mới: thời điểm xuất bản lần đầu giữ nguyên.
  - Tác giả thấy bài trong Bài của tôi với trạng thái Đã gỡ và lý do; không tự sửa hay gửi lại. Muốn đăng lại thì trao đổi với Admin.
- **Căn cứ:** gỡ là thao tác một người (Admin) quyết định, nên cần đường sửa khi gỡ nhầm. Đường dẫn đã chia sẻ là cách dùng lại duy nhất được phép, nên không đổi. Báo cáo đã chốt không trừ bài gỡ, nên khôi phục cũng không cộng thêm.

**M11. Bản sửa của bài đã xuất bản bị trả về hoặc từ chối**
- **Đề xuất:** bản đang hiển thị giữ nguyên trong mọi trường hợp.
  - Bị trả về: tác giả sửa tiếp bản sửa rồi gửi lại.
  - Bị từ chối: bản sửa đóng lại. Tác giả muốn sửa nữa thì tạo bản sửa mới từ bản đang hiển thị.
- **Căn cứ:** đã chốt "trong lúc chờ, bản cũ vẫn hiển thị". Từ chối bản sửa không phải là gỡ bài; gỡ bài là quyền riêng của Admin.

**M12. Đề nghị xoá tài khoản**
- **Đề xuất:**
  - Giáo viên huỷ được đề nghị khi Admin chưa xác nhận.
  - Admin xác nhận hoặc từ chối kèm lý do (ví dụ nghi người khác dùng tài khoản để xin xoá).
  - Tài khoản đang Tạm khóa không đăng nhập được, nên xin xoá qua thông tin liên hệ ở điều khoản Điều 10. Admin xác minh rồi xoá trong trang quản trị.
- **Phương án cần An Yênnn chọn** (vì quy mô 15.000 tài khoản):
  - **A. Giữ như đã chốt:** mọi đề nghị xoá đều chờ Admin xác nhận.
  - **B. Đổi quyết định đã chốt:** tài khoản chưa có bài nào được xuất bản và chưa từng xin quyền viết bài (phần lớn là giáo viên nhận tin) được xoá ngay sau khi nhập lại mật khẩu, không qua Admin. Lý do: Admin xác nhận để giữ đúng phần bài và ảnh cần giữ; tài khoản nhận tin không có phần đó. Với hàng nghìn tài khoản nhận tin, hàng chờ có thể lấn át việc duyệt tác giả.
  - **An Yênnn chọn B** (22/12/2026). B đổi một phần quyết định ngày 16/12/2026: Admin chỉ xác nhận đề nghị xoá của tài khoản đã có bài xuất bản hoặc đã từng xin quyền viết bài.

**M13. Bài của Biên tập viên, Admin**
- **Đề xuất:**
  - Bài hiện tên nhân viên và có trang tác giả như giáo viên (bài cần người chịu trách nhiệm nội dung).
  - Không lên bảng xếp hạng, không tính vào "số tác giả" trên trang Cộng đồng, không tính vào chỉ số "giáo viên hoạt động".
  - Vẫn tính vào "số bài" ở trang Cộng đồng và báo cáo, vì đó là số bài của kho. Báo cáo tách riêng số bài của nhân viên.
- **Căn cứ:** hai chỉ số đã chốt (15.000 tài khoản, lượt đọc) đều loại nhân viên. Trang Cộng đồng tên là "Cộng đồng tác giả", gồm giáo viên. Mục tiêu "giáo viên hoạt động" đo cộng đồng giáo viên, nên tính nhân viên vào sẽ làm sai chỉ số.

**M14. Email tuần cho BTV, Admin**
- **Đề xuất:** mặc định không nhận. Nhân viên được tự chọn môn, lớp quan tâm như tác giả nếu muốn xem thư thật.
- **Căn cứ:** bảng vai trò mục 3 để trống ô này. Email tuần nhằm đưa người đọc quay lại tạp chí; nhân viên đã thấy bài mới trong hàng chờ.

**M15. Phần Biên tập viên được xem**
- **Đề xuất:**

| Hạng mục | BTV | Lý do |
|---|---|---|
| Báo cáo Duyệt bài, Nội dung, Người đọc, Bình luận | Xem, xuất Excel | Phục vụ đúng việc của BTV |
| Báo cáo Mục tiêu giai đoạn đầu | Xem | Số tổng, không có dữ liệu cá nhân |
| Báo cáo Giáo viên (số theo tỉnh, theo trường, danh sách tác giả tích cực, đăng ký mới) | Không | Dữ liệu tài khoản; BTV không duyệt tài khoản |
| Lịch sử phiên bản của bài | Xem | Cần để so sánh bản sửa (đã chốt) |
| Nhật ký của bài và bình luận | Xem | Biết ai đã xử lý trước đó |
| Nhật ký quản trị (tài khoản, vai trò, danh mục, cài đặt) | Không | Việc của Admin |

**M16. Cấp học trong hồ sơ tác giả**
- **Đề xuất:**
  - Cấp học chọn nhiều, và **tự điền từ khối dạy** (khối 1–5 → Tiểu học, 6–9 → THCS, 10–12 → THPT); giáo viên không nhập riêng.
  - Cấp học không hiện riêng trên trang công khai, chỉ dùng cho bộ lọc trang Cộng đồng.
- **Căn cứ:** khối dạy và môn ghi rõ "chọn nhiều"; giáo viên trường liên cấp dạy cả hai cấp. Nếu cấp học và khối dạy nhập riêng thì có thể mâu thuẫn (ví dụ chọn THPT nhưng khối 7). Điều khoản Điều 4 không có cấp học; bộ lọc theo cấp học không lộ thêm thông tin, vì khối dạy đã công khai và suy ra được cấp học.

**M17. Bài nổi bật trên trang chủ**
- **Đề xuất:** BTV hoặc Admin chọn và ghim bài nổi bật. Không có bài ghim thì tự lấy bài xuất bản gần nhất có ảnh bìa.
- **Căn cứ:** tạp chí cần người biên tập chọn bài tiêu biểu; tự lấy bài mới nhất làm dự phòng để trang chủ không trống. Mọi bài đều có ảnh bìa (bắt buộc khi gửi duyệt), nên dự phòng luôn có ảnh.

**M18. Trang tác giả của tài khoản Tạm khóa**
- **Đề xuất:** trang vẫn mở, liệt kê bài đã xuất bản, **không** ghi tài khoản bị khóa. Không có trên bảng xếp hạng.
- **Căn cứ:** bài đã xuất bản vẫn hiển thị và dẫn tới trang tác giả; ẩn trang thì các liên kết đó hỏng. Ghi "bị khóa" là công khai việc xử lý một người, nguồn không yêu cầu.

**M19. Tác giả sửa hồ sơ**
- **Đề xuất:**
  - Thay đổi có hiệu lực ngay, không chờ duyệt lại. Nhật ký ghi lại; Admin thấy dòng "đã sửa hồ sơ" trong hàng chờ tài khoản để xem sau, sai thì tạm khóa.
  - Khi bài xuất bản, hệ thống **chụp lại** họ tên, trường, tỉnh của tác giả vào phiên bản đó. Trang bài hiện bản chụp; trang tác giả hiện hồ sơ hiện tại.
- **Căn cứ:** bắt duyệt lại mỗi lần đổi trường sẽ khóa quyền viết bài của giáo viên trong lúc chờ. Bản nháp điều khoản Điều 8.3 đã ghi bài giữ "tên tác giả, trường, tỉnh **như lúc xuất bản**"; chụp lại khi xuất bản làm đúng câu đó cho mọi tài khoản, không riêng tài khoản đã xoá.

**M20. Xoá bài nháp**
- **Đề xuất:** tác giả xoá được bài **chưa từng xuất bản** ở trạng thái Nháp, Cần chỉnh sửa hoặc Từ chối. Bài đã từng xuất bản không xoá được; chỉ xoá được bản sửa đang soạn, bản đang hiển thị giữ nguyên. Hỏi xác nhận trước khi xoá; nhật ký giữ dòng "tác giả xoá bài".
- **Căn cứ:** bài chưa xuất bản không thuộc BITEX; bài đã xuất bản thuộc BITEX và chỉ Admin gỡ được.

**M21. Thông báo khi bài bị gỡ**
- **Đề xuất:** có, trong web và email, kèm lý do. Khôi phục bài (M10) cũng thông báo.
- **Căn cứ:** mục 4 đã chốt mọi lần đổi trạng thái ghi nhận xét; tác giả cần biết vì sao bài biến mất. Kênh trong web và email đều đã chốt, không phát sinh kênh mới.

**M22. Nhãn và tên khi bình luận đã đăng nhập**
- **Đề xuất:**
  - "Tác giả": tác giả của chính bài đó.
  - "Biên tập viên": cả BTV và Admin (người đọc không cần phân biệt vai trò nội bộ).
  - "Giáo viên": mọi giáo viên đã đăng nhập khác (nhận tin, hoặc tác giả bình luận bài người khác).
  - Tên hiển thị điền sẵn họ tên tài khoản, sửa được. Nhãn do hệ thống gắn, người dùng không sửa được.
- **Căn cứ:** giáo viên nhận tin không có hồ sơ công khai và không đồng ý điều khoản công khai, nên không bắt hiện họ tên thật. Nhãn đặt theo tài khoản nên người khác không giả được nhãn, kể cả khi đặt tên giống.

**M23. Trả lời bình luận**
- **Đề xuất:** có, **một tầng** (trả lời nằm dưới bình luận gốc). Cùng giới hạn tần suất, độ dài, ba lớp kiểm duyệt như bình luận gốc. Tác giả bài nhận thông báo **trong web** (không email) khi bài có bình luận hoặc trả lời mới.
- **Căn cứ:** nguồn có câu "khách bình luận không nhận email khi được trả lời", tức là có trả lời. Một tầng đủ cho hỏi và đáp, dễ kiểm duyệt trên điện thoại. Thông báo cho tác giả phục vụ đúng vấn đề ở `intent.md` mục 7.7: "người đọc phải trao đổi được với tác giả". Đây là thông báo mới, ngoài danh sách đã chốt, nên cần An Yênnn duyệt riêng.

**M24. Gộp bài đã lưu khi đăng nhập**
- **Đề xuất:** khi đăng nhập, danh sách lưu trên trình duyệt gộp vào tài khoản (bỏ trùng), rồi xoá khỏi trình duyệt. Đăng xuất thì trình duyệt không giữ danh sách của tài khoản.
- **Căn cứ:** người dùng không mất bài đã lưu khi đăng ký. Không để danh sách của tài khoản trên máy dùng chung, giống nguyên tắc PWA không lưu dữ liệu cá nhân (bản backend mục 3.7).

**M25. Ngày giờ gửi email tuần**
- **Đề xuất:** sáng thứ Bảy, bắt đầu lúc 8 giờ, gửi rải trong vài giờ. Admin chỉnh được ngày và giờ. "Bài mới" tính từ lần gửi trước, để không sót hay trùng bài khi đổi lịch.
- **Căn cứ:** **chưa có số liệu** về giờ mở thư của giáo viên Việt Nam; Claude chọn cuối tuần vì giáo viên thường có thời gian đọc và chuẩn bị bài cho tuần sau. Đây là giả định, cần đo trong 3 tháng đầu rồi chỉnh (cách đo chốt sau đó: lượt bấm vào bài, mục 7.3). Gửi rải để không vượt hạn mức gửi của máy chủ email (liên quan M7).

**M26. Cách tính chỉ số duyệt đúng hạn**
- **Đề xuất:**
  - Dùng **cùng một con số** với mốc quá hạn Admin cài (mặc định 3), để hàng chờ và báo cáo không lệch nhau. Hạn của mỗi lần gửi được tính và lưu lúc gửi; Admin đổi con số thì chỉ áp dụng cho lần gửi sau đó. Báo cáo ghi rõ số ngày đã dùng.
  - Mỗi lần gửi là một lần tính riêng, kể cả gửi lại sau Cần chỉnh sửa và bản sửa của bài đã xuất bản. Thời gian giáo viên sửa bài không tính vào thời gian duyệt.
  - Lần gửi bị tác giả rút về không có kết quả duyệt, nên không tính vào cả tử số lẫn mẫu số.
  - Bài của nhân viên (tự duyệt) không tính, vì chỉ số đo việc phục vụ giáo viên.
  - Lần gửi tính vào tháng gửi. Lần gửi cuối tháng chưa có kết quả và chưa hết hạn thì số của tháng đó chốt khi có kết quả hoặc khi quá hạn.
- **Căn cứ:** định nghĩa đã chốt: "bài có kết quả duyệt trong vòng 3 ngày làm việc kể từ khi gửi", và mốc quá hạn Admin chỉnh được. Nếu hai con số khác nhau, bài có thể "chưa quá hạn" ở hàng chờ nhưng đã "trễ" trong báo cáo.

---

## 13. Danh sách kiểm thử chấp nhận chính

Mỗi dòng là một tình huống phải đạt trước khi ra mắt. Mã trong ngoặc dẫn tới chức năng.

**Tài khoản**
1. Đăng ký nhận tin với số `0912 345 678`, rồi đăng ký lại với `+84912345678`: lần hai bị từ chối (TK-01, QT-24).
2. Đăng ký nhận tin xong đăng nhập được ngay, không thấy ô đồng ý điều khoản, không xuất hiện trong hàng chờ tài khoản (TK-01).
3. Đăng ký tác giả mà không đánh dấu đồng ý điều khoản: không đăng ký được (TK-02).
4. Tác giả Chờ duyệt soạn nháp được, bấm Gửi duyệt bị từ chối với lý do rõ ràng (ST-09).
5. Admin từ chối không nhập lý do: không cho lưu (AD-02).
6. Tài khoản bị từ chối sửa hồ sơ, gửi lại: quay về Chờ duyệt, lịch sử từ chối còn trong nhật ký (TK-08).
7. Admin tạm khóa một tác giả đang đăng nhập: lệnh kế tiếp của tác giả bị từ chối; bài đã xuất bản vẫn đọc được; tên biến mất khỏi bảng xếp hạng (5.1).
8. Quên mật khẩu với số chưa đăng ký và số đã đăng ký: trang báo cùng một câu (TK-06).
9. Xoá tài khoản tác giả có 2 bài đã xuất bản, 1 nháp: 2 bài còn, ảnh trong bài còn, trang tác giả còn ảnh và có dòng "Tác giả không còn hoạt động trên tạp chí", nháp mất, số điện thoại đăng ký lại được (4.8).

**Bài viết và duyệt**
10. Gửi duyệt khi tiêu đề 121 ký tự hoặc thiếu ảnh bìa: không gửi được, chỉ rõ mục thiếu (ST-09).
11. Gửi bài Vật lý gắn lớp 8: máy chủ từ chối, kể cả khi gọi thẳng API không qua giao diện (PL-R4, QT-14).
12. BTV mở bài; tác giả bấm rút: không rút được. BTV đóng bài; tác giả rút được (ST-10).
13. Sửa bài đã xuất bản: người đọc vẫn thấy bản cũ cho tới khi bản sửa được duyệt; báo cáo không tính thêm bài mới (ST-11, QT-21).
14. BTV tự duyệt bài của mình: nhật ký có cờ tự duyệt (DB-06).
15. Bài gửi chiều thứ Sáu trước một ngày lễ Admin đã khai báo: không bị đánh dấu quá hạn trước đủ 3 ngày làm việc (QT-17).
16. Admin gỡ bài: bài biến mất khỏi Cổng đọc, tìm kiếm, Cộng đồng; báo cáo tháng xuất bản vẫn tính bài đó (DB-07).

**Cổng đọc và tương tác**
17. Gõ "dinh parabol" tìm được bài có tiêu đề "Tìm đỉnh parabol…"; chữ dán ở dạng tổ hợp (NFD) vẫn tìm được (CD-04, QT-23).
18. Quét HTML và JSON của mọi trang công khai: không có số điện thoại, email của tài khoản thử (10.2).
19. Một thiết bị mở cùng bài 3 lần trong ngày: tính 1 lượt đọc. Tác giả bài đang đăng nhập mở bài: không tính (TT-08).
20. Gửi bình luận thứ 4 trong 5 phút từ một thiết bị: bị chặn. Bình luận có 2 liên kết: bị giữ lại, không hiện (TT-01).
21. 3 thiết bị khác nhau báo cáo một bình luận: bình luận tự ẩn và vào hàng chờ BTV (TT-02).

**Khối CASIO**
22. Giả lập chưa khai báo tên miền: sau thời gian chờ, Studio báo "Chưa kết nối được giả lập", không treo (CA-01).
23. Bài máy 880 có phím không nằm trong `KEYMAP`: "Bấm thử" báo "Một số phím chưa tô được, xem chuỗi phím trong bài" (CA-05).
24. Chặn mạng tới netlify.app: chuỗi phím trên trang bài và bản In/PDF vẫn hiển thị đủ (CA-04).

**Thông báo**
25. Tuần không có bài mới thuộc môn, lớp đã chọn: người nhận tin không nhận email tuần. Email tuần có tiêu đề `List-Unsubscribe` một lần bấm, có đường dẫn mở từng bài và đường dẫn đổi môn, lớp (TB-07).
26. Ngày nghỉ lễ: không có email tóm tắt buổi sáng (TB-06).

**Bổ sung theo quyết định 22/12/2026**
27. Giáo viên nhận tin chưa xin quyền viết bài bấm Xoá tài khoản, nhập lại mật khẩu: tài khoản xoá ngay, không vào hàng chờ; số điện thoại đăng ký lại được. Tác giả có bài đã xuất bản bấm Xoá: đề nghị vào hàng chờ Admin (TK-10).
28. Bài của BTV được xuất bản: tính vào số bài, không đưa BTV lên bảng xếp hạng, không tính vào giáo viên hoạt động và chỉ số duyệt đúng hạn (CD-07, 8.1).
29. Admin gỡ rồi khôi phục bài: đường dẫn cũ mở lại được; báo cáo không tính thêm bài mới; tác giả nhận hai thông báo kèm lý do (DB-07).
30. Bài bị từ chối: không có nút Gửi duyệt; "Chép thành nháp mới" tạo bài Nháp mới, bài cũ vẫn Từ chối (ST-15).
31. Tác giả đổi trường sau khi có bài xuất bản: trang tác giả hiện trường mới, trang bài cũ hiện trường cũ (4.3, TK-08).
32. Khách lưu 3 bài rồi đăng nhập: 3 bài có trong tài khoản; đăng xuất thì trình duyệt không còn danh sách (TT-06).
33. Admin đổi số ngày quá hạn từ 3 sang 4: lần gửi trước thời điểm đổi vẫn tính hạn 3 ngày trong báo cáo duyệt đúng hạn (8.1).

**Bổ sung theo giao diện chốt 27/12/2026**
34. Trang bài và Studio không có nút tải keylog, tải ảnh màn hình (QT-07).
35. Bài Đề và lời giải lớp 9: có loại Tuyển sinh 10, không có Tốt nghiệp THPT; thiếu loại đề thì không gửi duyệt được (PL-04, ST-09).
36. Bài có ba bước CASIO: bấm thử bước 3 thì được dẫn từ bước 1 (CA-05).
37. Khối chỉ có ảnh chụp: không hiện nút chạy và nút Bấm thử (CA-04).

**Lịch và Diễn đàn (thêm 28/12/2026)**
38. Khách mở trang Lịch không đăng nhập: thấy sự kiện sắp tới theo thời gian, sự kiện đã qua ở phần "Đã diễn ra"; nút "Đăng ký nhận tin" mở trang đăng ký giáo viên nhận tin (LC-02).
39. BTV tạo sự kiện: mọi tài khoản giáo viên Hoạt động có thông báo trong tài khoản; không có email nào được xếp hàng; email tuần kế tiếp không có sự kiện (LC-04, TB-12).
40. Đổi thời gian một sự kiện: những người đã nhận thông báo nhận thêm một thông báo; huỷ sự kiện cũng vậy (LC-04).
41. Khách mở Diễn đàn: đọc được bài đã duyệt; không có ô đăng bài, ô bình luận; thấy nút "Đăng ký nhận tin". Gọi thẳng API đăng bình luận khi chưa đăng nhập: bị từ chối (DD-01, DD-06).
42. Giáo viên nhận tin đăng bài Diễn đàn: bài không hiện công khai cho tới khi BTV duyệt. BTV từ chối mà không nhập lý do: không lưu được (DD-02, DD-04).
43. Sửa bài Diễn đàn đã duyệt: người đọc thấy bản cũ cho tới khi bản sửa được duyệt (DD-03, DD-05).
44. Bài Diễn đàn gửi chiều thứ Sáu: chưa quá hạn vào thứ Bảy, Chủ nhật; quá hạn khi hết thứ Hai (DD-04, QT-16).
45. Thêm một bình luận và một câu trả lời trên bài Diễn đàn: số bình luận tăng 2 ở danh sách và ở trang bài. Người đăng ẩn tạm một bình luận: số giảm theo; người khác không ẩn được, kể cả khi gọi thẳng API (DD-01, DD-06, QT-28).
46. Xoá tài khoản có bài Diễn đàn đã hiện: bài còn, tên người đăng kèm dòng "Thành viên không còn hoạt động" (DD-08, 4.8).
47. Thêm bài và bình luận trên Diễn đàn, tạo sự kiện: năm chỉ số thành công không đổi (8.1).

**ID tài khoản và hoạt động (thêm 29/12/2026)**
48. Đăng ký hai tài khoản: mỗi tài khoản có một ID khác nhau, hiện ngay khi đăng ký xong. Nâng tài khoản nhận tin lên tác giả: ID không đổi (TK-12).
49. Đã đăng nhập, bấm Chia sẻ ở bài viết và ở sự kiện: đường dẫn có ID. Khách bấm Chia sẻ: đường dẫn không có ID (CD-09, LC-03).
50. Một thiết bị mở đường dẫn có ID ba lần: tính một người. Người chia sẻ tự mở, nhân viên BITEX mở: không tính. Đường dẫn có ID sai hoặc của tài khoản đã xoá: trang vẫn mở bình thường (QT-30).
51. Đăng một bình luận khi đã đăng nhập: số bình luận tăng 1. Bài Diễn đàn chỉ được tính sau khi duyệt. Giáo viên không xem được số của người khác, BTV không xem được báo cáo này, kể cả khi gọi thẳng API (TK-12, AD-15).
52. Tính điểm theo TK-13: bấm Chia sẻ một bài được cộng 3 điểm ngay dù chưa ai mở đường dẫn, bấm lại cùng bài không cộng thêm; chia sẻ sáu bài khác nhau trong một ngày được đủ 18 điểm; bình luận thứ sáu trong ngày không có điểm; một đường dẫn có 126 người truy cập trong tháng được đủ 126 điểm.
53. Trang chủ hiện đúng 5 người có điểm tháng cao nhất. Người thứ hai tắt hiện tên: người thứ ba lên hạng 2, người thứ sáu vào bảng.
54. Giáo viên nhận tin chưa bật hiện tên: không có trong HTML và JSON công khai dù đủ điểm. Tài khoản bị tạm khóa: rời bảng.
