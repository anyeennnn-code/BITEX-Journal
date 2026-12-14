# BITEX Journal – Ý định sản phẩm (intent)

Tài liệu này mô tả **ai dùng, vấn đề gì, muốn đạt được gì và bị ràng buộc bởi điều gì** cho cả 9 phân hệ. Tài liệu cố ý không chọn kiến trúc, công nghệ hay cách cài đặt. Cách làm cụ thể nằm ở `docs/de-xuat-tong-quan.html`.

Quy ước ghi nguồn:
- **[Chốt]**: An Yênnn đã trả lời hoặc đã duyệt.
- **[Mở]**: chưa có lời giải, xem mục cuối.

---

## Phần chung

### Mục đích

BITEX Journal là tạp chí trực tuyến nơi giáo viên viết và chia sẻ bài về ứng dụng máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học. **[Chốt]**

BITEX muốn tạp chí đạt hai điều:
1. Xây dựng **cộng đồng giáo viên**.
2. Có **kho bài mẫu** được kiểm duyệt, tra cứu được theo chương trình. **[Chốt]**

### Vấn đề hiện tại

**Hiện trạng:** giáo viên đang chia sẻ cách dùng máy tính CASIO ở nhiều nơi, gồm Facebook, Zalo, tệp Word và video. **[Chốt]**

**Khó khăn** (cả bốn đều đang xảy ra) **[Chốt]**:
- Khó ghi lại và trình bày thao tác phím.
- Bài viết thất lạc, nằm rải rác.
- Không ai kiểm tra chất lượng nội dung.
- Khó tìm bài theo lớp hoặc chuyên đề.

### Người dùng và các bên liên quan

| Nhóm | Vai trò với hệ thống | Nguồn |
|---|---|---|
| Người đọc là giáo viên | Tìm bài mẫu, học cách dạy với máy tính, bình luận | [Chốt] |
| Người đọc là học sinh | Đọc bài, xem thao tác phím, bấm thử | [Chốt] |
| Giáo viên (tác giả) | Khoảng 30 người lúc đầu; viết bài, gửi duyệt, sửa bài của mình | [Chốt] |
| Biên tập viên | Nhân viên BITEX; duyệt bài cho mọi môn | [Chốt] |
| Admin | Nhân viên BITEX; có mọi quyền của Biên tập viên, thêm quyền duyệt tài khoản, quản lý danh mục, người dùng, báo cáo | [Chốt] |
| Người giữ mã máy tính giả lập | Bên ngoài website; nhận và đưa vào giả lập các lệnh mà tạp chí cần | [Chốt] |
| Bộ phận IT | Vận hành máy chủ của công ty | [Chốt] |

Người đọc gồm cả giáo viên và học sinh. Bài viết vì vậy phải dễ hiểu với học sinh, nhưng vẫn đủ sâu để giáo viên dùng khi dạy. **[Chốt]**

### Kết quả mong muốn

**Ra mắt:** tháng 6/2027, đủ 9 phân hệ. **[Chốt]**

**Đo thành công bằng 3 chỉ số** **[Chốt]**:
- Số bài xuất bản mỗi tháng.
- Số giáo viên hoạt động.
- Lượt đọc.

Mức mục tiêu cho từng chỉ số chưa có. **[Mở]**

### Ràng buộc chung

- Máy chủ của công ty, do IT vận hành. **[Chốt]**
- Chỉ dùng thư viện và nguồn tài nguyên miễn phí. **[Chốt]**
- Phạm vi:
  - Cấp học: Tiểu học, THCS, THPT; không có đại học.
  - Môn: Toán, Lý, Hóa, Sinh, KHTN, Khác.
  - Tỉnh thành: 34 đơn vị hành chính cấp tỉnh áp dụng từ 01/7/2025. **[Chốt]**
- **Bản quyền bài viết thuộc BITEX.** Người đọc không được sao chép hay dùng lại bài, chỉ được chia sẻ đường dẫn. **[Chốt]**
- **Dữ liệu cá nhân:**
  - Không đặt thêm yêu cầu tuân thủ quy định nào. **[Chốt]**
  - Số điện thoại không bao giờ hiển thị công khai. **[Chốt]**
- **Thông báo gửi qua email**, thay cho SMS hoặc Zalo. **[Chốt]**
- **Nhận diện:**
  - Dùng nhận diện BITEX, bộ màu "Đỏ son tạp chí".
  - Font và cây chuyên đề theo tài liệu đề xuất. **[Chốt]**

---

## 1. Cổng đọc

**Ai:** khách (giáo viên, học sinh), cùng mọi vai trò đã đăng nhập.

**Vấn đề:** bài viết đang rải rác nên không tìm lại được, và không biết bài nào đáng tin.

**Hành vi mong muốn:**
- Ai cũng đọc được bài đã xuất bản, không cần đăng nhập.
- Người đọc tìm bài theo môn, lớp và chuyên đề trong cây chương trình. Ngoài ra có tìm kiếm theo từ khóa và lưu trữ theo tháng.
- Mỗi bài hiển thị tác giả gồm họ tên, trường, tỉnh, môn, khối dạy. Không hiển thị số điện thoại.
- Trang Cộng đồng tác giả công khai số giáo viên và số bài của từng người, xếp hạng theo số bài.
- Người đọc chia sẻ được đường dẫn bài, nhưng không được sao chép hay dùng lại nội dung.

**Ràng buộc:** bản quyền thuộc BITEX.

**Mở:**
- Chế độ In/PDF dành cho người đọc còn giữ không.

## 2. Tài khoản

**Ai:** giáo viên đăng ký; Admin duyệt.

**Vấn đề:** cần biết người viết là giáo viên thật, nhưng thủ tục không được rườm rà.

**Hành vi mong muốn:**
- Đăng ký bằng số điện thoại, không xác minh. Mỗi số chỉ đăng ký được một tài khoản.
- Hồ sơ gồm: họ tên, trường, tỉnh, cấp học, khối dạy, môn.
- Khi đăng ký, giáo viên bắt buộc đồng ý điều khoản cho phép công khai thông tin hồ sơ (trừ số điện thoại). Hệ thống lưu lại thời điểm đồng ý và phiên bản điều khoản.
- Tài khoản chờ duyệt vẫn soạn nháp được, nhưng chưa gửi duyệt được.
- Admin duyệt, từ chối (kèm lý do) hoặc tạm khóa tài khoản.

**Ràng buộc:** số điện thoại bị ẩn ở mọi trang công khai.

**Mở:**
- Có thu thập email không, có xác minh email không.
- Điều khoản có cần thêm nội dung chuyển bản quyền bài viết cho BITEX không.

## 3. Studio soạn bài

**Ai:** giáo viên.

**Vấn đề:** soạn một bài có công thức, hình vẽ và thao tác phím bằng Word hoặc mạng xã hội rất khó, và mỗi người trình bày một kiểu.

**Hành vi mong muốn:**
- Giáo viên soạn bài theo định dạng chuẩn, có:
  - công thức toán (thao tác tương tự MathType);
  - ảnh tải lên;
  - hình minh họa kiểu sách giáo khoa, chỉnh được lớp chú thích;
  - video tối đa 20MB và video nhúng từ YouTube.
- Bài nháp được lưu tự động; xem trước được bài như người đọc sẽ thấy.
- Bài chỉ gửi duyệt được khi có đủ: tiêu đề (tối đa 120 ký tự), sa-pô (tối đa 300 ký tự), cấp học, lớp, môn, ít nhất một chuyên đề, thể loại, ảnh bìa.
- Nếu chưa có ảnh bìa, giáo viên chọn từ kho ảnh. Kho tự lọc theo môn và chuyên đề của bài.

**Ràng buộc:** chỉ dùng thư viện miễn phí; video tối đa 20MB.

**Mở:**
- Ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX.

## 4. Khối CASIO

**Ai:** giáo viên (chèn vào bài), người đọc (xem và bấm thử), người giữ mã máy tính giả lập.

**Vấn đề:** khó ghi lại và trình bày thao tác phím, đây là nhu cầu cốt lõi của tạp chí.

**Hành vi mong muốn:**
- Giáo viên mở máy tính giả lập fx-580VN X hoặc fx-880BTG PLUS ngay cạnh bài đang soạn.
- Giáo viên bấm phím trên giả lập rồi chèn vào bài chuỗi phím đã bấm (keylog) và ảnh màn hình máy.
- Người đọc xem lại thao tác và "Bấm thử" trên giả lập.

**Ràng buộc:**
- Máy tính giả lập là sản phẩm riêng của BITEX. Tạp chí không sửa trực tiếp mã giả lập.
- Các lệnh còn thiếu do phía tạp chí viết, rồi gửi người giữ mã đưa vào (phương án C).

**Mở:**
- Nếu người giữ mã chưa đưa được các lệnh mới vào trước tháng 6/2027, có ra mắt khối CASIO bằng phương án dự phòng B (tải tệp từ giả lập rồi kéo vào bài) không.
- Tên miền tạp chí, để người giữ mã khai báo vào danh sách trang được phép nhúng giả lập.
- Việc cho người đọc tải keylog hoặc ảnh màn hình có trái với quy định "không sao chép" không.

## 5. Phân loại

**Ai:** giáo viên (chọn khi đăng bài), người đọc (lọc khi tìm bài), Admin (quản lý danh mục).

**Vấn đề:** khó tìm bài theo lớp và chuyên đề.

**Hành vi mong muốn:**
- Dùng một cây chuyên đề duy nhất theo chương trình GDPT 2018: Môn → Lớp → Nhóm → Chuyên đề, gồm 281 mục lá.
- Cây chỉ hiện các nhánh khớp với môn và lớp đã chọn.
- Ba quy tắc riêng:
  - Vật lí không có tầng Nhóm.
  - KHTN dùng 4 mạch làm nhóm.
  - Môn Khác do Admin tự tạo chuyên đề.
- Ngoài cây chuyên đề còn có thể loại và thẻ tự do.
- Kho ảnh bìa gắn nhãn theo môn và chuyên đề. Thư viện hình minh họa phân loại theo chủ đề hình.

**Ràng buộc:** danh mục trích từ `References/`; Admin là người quản lý danh mục.

## 6. Duyệt bài

**Ai:** Biên tập viên và Admin (nhân viên BITEX); giáo viên nhận kết quả.

**Vấn đề:** hiện không có ai kiểm tra chất lượng nội dung.

**Hành vi mong muốn:**
- Mọi bài phải qua duyệt mới được xuất bản. Biên tập viên duyệt chung cho mọi môn.
- Biên tập viên có thể duyệt, góp ý ngay trên bài, trả bài về để sửa, hoặc từ chối kèm lý do.
- Bài đã xuất bản mà được sửa thì phải duyệt lại. Trong lúc chờ, bản cũ vẫn hiển thị.
- Mọi lần đổi trạng thái đều ghi lại người thao tác, thời điểm và nhận xét.

## 7. Tương tác

**Ai:** mọi người đọc, kể cả khách chưa đăng nhập.

**Vấn đề:** để thành một cộng đồng thì người đọc phải trao đổi được với tác giả.

**Hành vi mong muốn:**
- Bình luận, thích, lưu bài, chia sẻ đường dẫn đều không cần đăng nhập.
- Bình luận hiện ngay, được kiểm duyệt sau theo nội quy Q1–Q5.
- Người đọc báo cáo được bình luận vi phạm.
- Tác giả ẩn tạm được bình luận trên bài của mình.

## 8. Admin Dashboard

**Ai:** Admin; Biên tập viên xem được một phần.

**Vấn đề:** cần theo dõi xem cộng đồng và kho bài có đang phát triển hay không.

**Hành vi mong muốn:**
- Báo cáo thể hiện được 3 chỉ số thành công: số bài mỗi tháng, số giáo viên hoạt động, lượt đọc.
- Có ba hàng chờ: tài khoản, bài viết, bình luận.
- Quản lý người dùng, vai trò, danh mục, kho ảnh bìa và thư viện hình.
- Có nhật ký hoạt động.

**Mở:**
- Mức mục tiêu cho từng chỉ số.

## 9. Thông báo

**Ai:** giáo viên (kết quả duyệt tài khoản và bài); có thể thêm Biên tập viên và Admin (việc mới cần xử lý).

**Hành vi mong muốn:**
- Thông báo trong web.
- Kết quả duyệt gửi qua **email**.

**Ràng buộc:** dùng email, không dùng SMS hay Zalo.

**Mở:**
- Hiện tài khoản chỉ có số điện thoại. Email lấy từ đâu, có bắt buộc không.
- Khách bình luận có nhận thông báo khi được trả lời không.

---

## Câu hỏi chưa có lời giải

**Đã có từ trước:**
1. Tên miền chính thức của tạp chí.
2. Logo BITEX và tên chính thức của tạp chí.
3. Ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX.

**Phát sinh từ các câu trả lời lần này** (Claude nêu ra, chờ An Yênnn trả lời):
4. **Email cho thông báo:**
   - Email bắt buộc hay tùy chọn khi đăng ký?
   - Có cần xác minh email không?
   - Khách bình luận có nhận email khi được trả lời không?
5. **Bản quyền thuộc BITEX:**
   - Điều khoản đăng ký hoặc gửi bài có cần ghi rõ việc chuyển bản quyền không?
   - Bài bị từ chối và ảnh do giáo viên tự tải lên có thuộc BITEX không?
6. **"Không được sao chép"** có áp dụng với các tính năng sau không: chế độ In/PDF của người đọc, tải keylog hoặc ảnh màn hình, sao chép công thức? Lưu ý: trên web chỉ hạn chế được việc sao chép, không chặn được hoàn toàn.
7. **Mức mục tiêu** của 3 chỉ số thành công. Ví dụ: số bài mỗi tháng sau 6 tháng.
8. **Phương án dự phòng B cho khối CASIO:** có dùng khi ra mắt tháng 6/2027 nếu phương án C chưa xong không?
