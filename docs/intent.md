# BITEXEDU JOURNAL – Ý định sản phẩm (intent)

Tài liệu này mô tả **ai dùng, vấn đề gì, muốn đạt được gì và bị ràng buộc bởi điều gì** cho cả 9 phân hệ. Tài liệu cố ý không chọn kiến trúc, công nghệ hay cách cài đặt. Cách làm cụ thể nằm ở `docs/de-xuat-tong-quan.html`.

Quy ước ghi nguồn:
- **[Chốt]**: An Yênnn đã trả lời hoặc đã duyệt.
- **[Đề xuất]**: Claude đề xuất, chờ An Yênnn duyệt.
- **[Mở]**: chưa có lời giải, xem mục cuối.

---

## Phần chung

### Mục đích

**BITEXEDU JOURNAL** (tên chính thức) là tạp chí trực tuyến nơi giáo viên viết và chia sẻ bài về ứng dụng máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học. **[Chốt]**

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

**Mức cơ bản cho giai đoạn đầu** **[Chốt]** (Claude đề xuất, An Yênnn đã duyệt ngày 15/12/2026)

Giai đoạn đầu là 6 tháng sau ra mắt, từ tháng 7/2027 đến tháng 12/2027.

| Chỉ số | Cách đếm | Tháng 1–3 | Tháng 4–6 |
|---|---|---|---|
| Giáo viên hoạt động | Giáo viên có ít nhất 1 bài được xuất bản trong tháng | ≥ 10 người | ≥ 15 người |
| Số bài xuất bản | Bài được duyệt và xuất bản trong tháng; bản sửa của bài cũ không tính là bài mới; bài về sau bị gỡ vẫn tính vào tháng xuất bản | ≥ 15 bài/tháng | ≥ 25 bài/tháng |
| Lượt đọc | Lượt mở trang bài, không tính tác giả và nhân viên BITEX; mỗi thiết bị tính 1 lượt cho mỗi bài trong một ngày | Trung bình ≥ 100 lượt/bài trong 30 ngày đầu | ≥ 3.000 lượt/tháng vào tháng thứ 6 |

Nếu đạt các mức trên, kho bài mẫu có khoảng 120 bài sau 6 tháng (15 × 3 + 25 × 3).

Cơ sở tính:
- Chưa có dữ liệu thực tế. Các mức trên suy ra từ khoảng 30 giáo viên ban đầu, với giả định giáo viên hoạt động viết 1–2 bài mỗi tháng.
- Giáo viên hoạt động bằng khoảng 1/3 số giáo viên ban đầu ở 3 tháng đầu, tăng lên khoảng 1/2 ở 3 tháng sau.
- 25 bài mỗi tháng tương đương 1–2 bài mỗi ngày làm việc. Mức này cần được Biên tập viên xác nhận là duyệt kịp.
- Lượt đọc: 25 bài mới × 100 lượt là khoảng 2.500 lượt, cộng thêm lượt đọc của bài cũ, nên đặt khoảng 3.000 lượt mỗi tháng.
- Sau 3 tháng đầu, đối chiếu với số liệu thật rồi điều chỉnh mức của 3 tháng sau.

### Ràng buộc chung

- Máy chủ của công ty, do IT vận hành. **[Chốt]**
- Chỉ dùng thư viện và nguồn tài nguyên miễn phí. **[Chốt]**
- Phạm vi:
  - Cấp học: Tiểu học, THCS, THPT; không có đại học.
  - Môn: Toán, Lý, Hóa, Sinh, KHTN, Khác.
  - Tỉnh thành: 34 đơn vị hành chính cấp tỉnh áp dụng từ 01/7/2025. **[Chốt]**
- **Bản quyền:** **[Chốt]**
  - Bài đã xuất bản thuộc BITEX. Người đọc không được sao chép hay dùng lại bài, chỉ được chia sẻ đường dẫn.
  - Bài bị từ chối và ảnh giáo viên tự tải lên **không** thuộc BITEX.
  - Ngoại lệ: Admin được đưa ảnh giáo viên tải lên vào kho ảnh chung mà không cần giáo viên đồng ý. Ảnh đã vào kho chung thì mọi thành viên đều dùng được.
  - Điều khoản không cần ghi rõ việc chuyển bản quyền.
  - Vẫn giữ chế độ In/PDF, tải keylog và ảnh màn hình, sao chép công thức.
  - Website **không chặn sao chép bằng kỹ thuật**; điều khoản bản quyền giữ nguyên, cuối bài hiển thị dòng nhắc bản quyền. **[Chốt]**
- **Dữ liệu cá nhân:**
  - Không đặt thêm yêu cầu tuân thủ quy định nào. **[Chốt]**
  - Số điện thoại không bao giờ hiển thị công khai. **[Chốt]**
  - Email không nằm trong danh sách thông tin công khai của điều khoản đăng ký, nên cũng không hiển thị. **[Đề xuất]**
- **Thông báo gửi qua email**, thay cho SMS hoặc Zalo. Email là thông tin bắt buộc khi đăng ký, không cần xác minh. **[Chốt]**
- **Nhận diện:**
  - Tên chính thức: **BITEXEDU JOURNAL**. **[Chốt]**
  - Logo BITEX EDU: `assets/brand/bitexedu-logo.png` (bản cắt sát, nền trong suốt) và `bitexedu-logo-goc.png` (bản gốc 1080 × 1080). Màu logo: đỏ `#EE2E24`, xanh `#0068B3`. **[Chốt]**
  - Bộ màu "Đỏ son tạp chí". Màu môn Toán là `#1E3A8A`, khác rõ xanh logo. **[Chốt]**
  - Chế độ tối có, nhưng làm sau khi ra mắt; tháng 6/2027 chỉ có giao diện sáng. **[Chốt]**
  - Font và cây chuyên đề theo tài liệu đề xuất. **[Chốt]**

---

## 1. Cổng đọc

**Ai:** khách (giáo viên, học sinh), cùng mọi vai trò đã đăng nhập.

**Vấn đề:** bài viết đang rải rác nên không tìm lại được, và không biết bài nào đáng tin.

**Hành vi mong muốn:**
- Ai cũng đọc được bài đã xuất bản, không cần đăng nhập.
- Người đọc tìm bài theo môn, lớp và chuyên đề trong cây chương trình. Ngoài ra có tìm kiếm theo từ khóa và lưu trữ theo tháng.
- Mỗi bài hiển thị tác giả gồm họ tên, trường, tỉnh, môn, khối dạy. Không hiển thị số điện thoại.
- Trang Cộng đồng tác giả công khai số giáo viên và số bài của từng người, xếp hạng theo số bài. Bộ lọc "năm học này" tính từ 01/8 đến 31/7. **[Chốt]**
- Người đọc chia sẻ được đường dẫn bài, nhưng không được sao chép hay dùng lại nội dung.
- Người đọc vẫn in hoặc lưu được bài dưới dạng PDF.
- Có ứng dụng di động khi ra mắt, dạng ứng dụng web cài được (PWA), không đưa lên kho ứng dụng: đọc bài, tìm kiếm, lưu bài; giáo viên xem Bài của tôi và đọc góp ý. Không có thông báo đẩy. Biểu tượng ứng dụng dùng logo BITEX EDU. **[Chốt]**

**Ràng buộc:** bản quyền bài đã xuất bản thuộc BITEX.

## 2. Tài khoản

**Ai:** giáo viên đăng ký; Admin duyệt.

**Vấn đề:** cần biết người viết là giáo viên thật, nhưng thủ tục không được rườm rà.

**Hành vi mong muốn:**
- Đăng ký bằng số điện thoại, không xác minh. Mỗi số chỉ đăng ký được một tài khoản.
- Email là thông tin bắt buộc khi đăng ký, không xác minh. Email dùng để nhận thông báo.
- Hồ sơ gồm: họ tên, trường, tỉnh, cấp học, khối dạy, môn.
- Khi đăng ký, giáo viên bắt buộc đồng ý điều khoản cho phép công khai thông tin hồ sơ (trừ số điện thoại). Hệ thống lưu lại thời điểm đồng ý và phiên bản điều khoản.
- Tài khoản chờ duyệt vẫn soạn nháp được, nhưng chưa gửi duyệt được.
- Admin duyệt, từ chối (kèm lý do) hoặc tạm khóa tài khoản.
- Tài khoản bị từ chối không tạo lại tài khoản mới: giáo viên đăng nhập, xem lý do, sửa hồ sơ rồi gửi duyệt lại. **[Chốt]**
- Quên mật khẩu: chỉ lấy lại qua đường dẫn đặt lại gửi tới email đã khai. Email khai sai thì không tự lấy lại được tài khoản. **[Chốt]**
- Tài khoản bị từ chối vẫn soạn nháp được như tài khoản chờ duyệt. **[Chốt]**
- Tài khoản tạm khóa: bài đã xuất bản vẫn hiển thị; giáo viên không còn trên bảng xếp hạng, không tính vào số giáo viên. **[Chốt]**
- Giáo viên xin xoá tài khoản: bài đã xuất bản giữ nguyên cùng tên tác giả; xoá số điện thoại, email, mật khẩu. **[Chốt]** Ảnh tự tải lên trong bài đã xuất bản được giữ, chỉ dùng cho bài đó; trang tác giả giữ, ghi "Tác giả không còn hoạt động trên tạp chí"; nháp và bài chưa xuất bản bị xoá. **[Chốt]**

**Ràng buộc:** số điện thoại và email bị ẩn ở mọi trang công khai.

## 3. Studio soạn bài

**Ai:** giáo viên.

**Vấn đề:** soạn một bài có công thức, hình vẽ và thao tác phím bằng Word hoặc mạng xã hội rất khó, và mỗi người trình bày một kiểu.

**Hành vi mong muốn:**
- Giáo viên soạn bài theo định dạng chuẩn, có:
  - công thức toán (thao tác tương tự MathType);
  - ảnh tải lên;
  - hình minh họa kiểu sách giáo khoa, chỉnh được lớp chú thích;
  - video tối đa 20MB và video nhúng từ YouTube.
- Soạn bài trên máy tính và máy tính bảng nằm ngang; trên điện thoại giáo viên chỉ xem Bài của tôi và đọc góp ý. **[Chốt]**
- Có mẫu bài cho cả 4 thể loại, dùng 3 bố cục **[Chốt]**:
  - Hướng dẫn giải bằng CASIO và Ứng dụng phần mềm dùng chung 5 phần: Đề bài hoặc tình huống dạy học, Mục tiêu dùng trong bài dạy, Các bước thực hiện, Ví dụ áp dụng vào một chuyên đề, Lưu ý khi dùng trên lớp. Không có phần giới thiệu phần mềm. Các bước thực hiện: bài CASIO dùng khối CASIO, bài phần mềm dùng ảnh chụp hoặc video. Bài phần mềm có thêm ô "Phần mềm" (tên, phiên bản, không bắt buộc) trong bảng thông tin bài.
  - Kinh nghiệm dạy học: Bối cảnh, Cách làm, Kết quả, Bài học rút ra.
  - Đề và lời giải: Thông tin đề, Đề bài, Đáp án, Lời giải chi tiết, Nhận xét đề (độ khó, câu phân loại, lỗi học sinh hay mắc).
- Bài nháp được lưu tự động; xem trước được bài như người đọc sẽ thấy.
- Bài chỉ gửi duyệt được khi có đủ: tiêu đề (tối đa 120 ký tự), sa-pô (tối đa 300 ký tự), cấp học, lớp, môn, ít nhất một chuyên đề, thể loại, ảnh bìa.
- Nếu chưa có ảnh bìa, giáo viên chọn từ kho ảnh. Kho tự lọc theo môn và chuyên đề của bài.
- Ảnh giáo viên tự tải lên vẫn thuộc giáo viên, chỉ dùng cho bài đó, cho đến khi Admin đưa vào kho ảnh chung. Việc này không cần giáo viên đồng ý; sau đó mọi thành viên đều dùng được ảnh. **[Chốt]**

**Ràng buộc:** chỉ dùng thư viện miễn phí; video tối đa 20MB.

**Mở:**
- Ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX.

## 4. Khối CASIO

**Ai:** giáo viên (chèn vào bài), người đọc (xem và bấm thử), người giữ mã máy tính giả lập.

**Vấn đề:** khó ghi lại và trình bày thao tác phím, đây là nhu cầu cốt lõi của tạp chí.

**Hành vi mong muốn:**
- Giáo viên mở máy tính giả lập fx-580VN X hoặc fx-880BTG PLUS ngay cạnh bài đang soạn.
- Giáo viên bấm phím trên giả lập rồi chèn vào bài chuỗi phím đã bấm (keylog) và ảnh màn hình máy.
- Người đọc xem lại thao tác, "Bấm thử" trên giả lập, và tải được keylog hoặc ảnh màn hình.

**Ràng buộc:**
- Máy tính giả lập là sản phẩm riêng của BITEX. Tạp chí không sửa trực tiếp mã giả lập.
- Bộ hình phím của giả lập được chép về máy chủ tạp chí để vẽ chuỗi phím trên trang bài và bản In/PDF. **[Chốt]**
- Máy 880BTG PLUS chỉ tô được các phím có trong bảng chuyển đổi `KEYMAP`. Khi "Bấm thử" tô thiếu phím, trang bài báo người đọc xem chuỗi phím trong bài; bản bổ sung gửi người giữ mã kèm danh sách phím còn thiếu. **[Chốt]**
- Các lệnh còn thiếu do phía tạp chí viết, rồi gửi người giữ mã đưa vào (phương án C).
- Các lệnh mới chắc chắn có trong giả lập trước tháng 6/2027. Không dùng phương án dự phòng B khi ra mắt. **[Chốt]**

**Mở:**
- Tên miền tạp chí, để người giữ mã khai báo vào danh sách trang được phép nhúng giả lập.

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
- Vật lý, Hóa học, Sinh học chỉ gắn THPT (lớp 10–12); bài THCS về các nội dung này chọn môn KHTN. **[Chốt]**
- Ngoài cây chuyên đề còn có thể loại và thẻ tự do.
- Kho ảnh bìa gắn nhãn theo môn và chuyên đề. Thư viện hình minh họa phân loại theo chủ đề hình.

**Ràng buộc:** danh mục trích từ `References/`; Admin là người quản lý danh mục.

## 6. Duyệt bài

**Ai:** Biên tập viên và Admin (nhân viên BITEX); giáo viên nhận kết quả.

**Vấn đề:** hiện không có ai kiểm tra chất lượng nội dung.

**Hành vi mong muốn:**
- Mọi bài phải qua duyệt mới được xuất bản. Biên tập viên duyệt chung cho mọi môn.
- Biên tập viên có thể duyệt, góp ý ngay trên bài, trả bài về để sửa, hoặc từ chối kèm lý do.
- Giáo viên rút được bài đang chờ duyệt về Nháp khi chưa có Biên tập viên mở xem bài; Biên tập viên đang xem thì phải chờ kết quả. **[Chốt]**
- Biên tập viên và Admin được tự duyệt bài của chính mình; nhật ký ghi rõ đó là lần tự duyệt. **[Chốt]**
- Bài đã xuất bản mà được sửa thì phải duyệt lại. Trong lúc chờ, bản cũ vẫn hiển thị.
- Mọi lần đổi trạng thái đều ghi lại người thao tác, thời điểm và nhận xét.
- Bài chờ duyệt quá 3 ngày làm việc (không tính thứ Bảy, Chủ nhật và ngày nghỉ lễ do Admin khai báo) là bài quá hạn; Admin chỉnh được con số này. **[Chốt]**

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

- Báo cáo đặt số liệu thực cạnh mức mục tiêu của giai đoạn đầu (xem phần chung).

## 9. Thông báo

**Ai:** giáo viên (kết quả duyệt tài khoản và bài); Biên tập viên và Admin (việc mới cần xử lý). **[Chốt]**

**Hành vi mong muốn:**
- Thông báo trong web.
- Kết quả duyệt gửi qua **email**.
- Biên tập viên và Admin nhận thông báo trong web ngay khi có việc mới, và một email tóm tắt việc còn tồn mỗi sáng ngày làm việc. **[Chốt]**
- Khách bình luận không có tài khoản không nhận email khi được trả lời. **[Chốt]**

**Ràng buộc:** dùng email, không dùng SMS hay Zalo. Email lấy từ hồ sơ đăng ký (bắt buộc, không xác minh).

---

## Câu hỏi chưa có lời giải

**Đang chờ:**
1. Tên miền chính thức của tạp chí. An Yênnn sẽ gửi sau.
2. Ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX.
3. Bản logo trắng hoặc bản cho nền tối: BITEX có, An Yênnn sẽ gửi sau.
4. Danh sách chính thức 34 đơn vị hành chính cấp tỉnh: An Yênnn sẽ gửi tệp sau.
5. Điều khoản đăng ký phiên bản 1 (`docs/dieu-khoan-dang-ky-v1.md`): còn chờ thông tin liên hệ của BITEX và ngày hiệu lực.
6. IT cho biết cấu hình máy chủ công ty và quy định về phần mềm giấy phép AGPLv3.

**Đã chốt ngày 16/12/2026:**
- Chạy trên máy chủ công ty do IT vận hành (xác nhận lại).
- Có ứng dụng di động khi ra mắt, dạng ứng dụng web cài được (PWA), không lên kho ứng dụng; Desktop sau ra mắt.
- Bài quá hạn duyệt: chờ quá 3 ngày làm việc.
- Năm học trên trang Cộng đồng: 01/8 đến 31/7.
- Tài khoản tạm khóa: bài giữ, rời bảng xếp hạng. Tài khoản bị từ chối vẫn soạn nháp được.
- Vật lý, Hóa học, Sinh học chỉ gắn THPT.
- Biên tập viên, Admin nhận thông báo trong web và email tóm tắt mỗi sáng ngày làm việc.
- Báo cáo mục tiêu không trừ bài về sau bị gỡ.
- Xoá tài khoản: giữ bài đã xuất bản cùng tên tác giả và ảnh trong bài; trang tác giả giữ, ghi ngừng hoạt động; nháp và bài chưa xuất bản bị xoá.
- Mốc 3 ngày làm việc không tính ngày nghỉ lễ do Admin khai báo.
- Claude soạn nháp điều khoản đăng ký; danh sách 34 tỉnh An Yênnn gửi sau.
- Điều khoản: xoá tài khoản bằng nút trong hồ sơ, Admin xác nhận; phiên bản mới chỉ cần thông báo, tiếp tục dùng là đồng ý; không ghi "ảnh thuộc giáo viên"; ảnh đã vào kho chung không bị xoá khi xoá tài khoản.
- Quên mật khẩu: chỉ lấy lại qua email đã khai.
- Tài khoản bị từ chối: sửa hồ sơ và gửi duyệt lại, không tạo tài khoản mới.
- Giáo viên rút được bài đang chờ duyệt khi chưa có Biên tập viên mở xem.
- Biên tập viên và Admin được tự duyệt bài của mình, có ghi nhật ký.
- Bảng thông tin bài có ô "Phần mềm" (tên, phiên bản), chỉ hiện với thể loại Ứng dụng phần mềm, không bắt buộc khi gửi duyệt.
- Trạng thái bài bị Admin gỡ gọi là "Đã gỡ"; "Lưu trữ" chỉ dùng cho lưu trữ theo tháng ở Cổng đọc.
- Phím máy 880BTG PLUS chưa có trong bảng chuyển đổi `KEYMAP`: trang bài báo người đọc khi "Bấm thử" tô thiếu phím; bản bổ sung gửi người giữ mã kèm danh sách phím còn thiếu.

**Đã chốt ngày 15/12/2026:**
- Chế độ tối làm sau khi ra mắt.
- Studio dùng trên máy tính và máy tính bảng nằm ngang, không soạn trên điện thoại.
- Không chặn sao chép bằng kỹ thuật; giữ điều khoản bản quyền.
- Bộ hình phím của giả lập được chép về máy chủ tạp chí.
- Thanh đầu trang thêm môn Khác, lối vào trang lớp, nút Đăng ký; có mẫu bài cho cả 4 thể loại.
- Mẫu bài: CASIO và Ứng dụng phần mềm dùng chung 5 phần; Kinh nghiệm dạy học giữ 4 phần; Đề và lời giải thêm phần Nhận xét đề.
- Email bắt buộc khi đăng ký, không xác minh.
- Không cần ghi rõ việc chuyển bản quyền. Bài bị từ chối và ảnh giáo viên tự tải lên không thuộc BITEX.
- Giữ In/PDF, tải keylog và ảnh màn hình, sao chép công thức.
- Không dùng phương án dự phòng B; các lệnh mới chắc chắn xong trước tháng 6/2027.
- Khách bình luận không nhận email khi được trả lời.
- Duyệt mức cơ bản của 3 chỉ số cho giai đoạn đầu.
- Admin đưa ảnh giáo viên tải lên vào kho chung không cần giáo viên đồng ý; ảnh trong kho chung mọi thành viên dùng được.
- Tên chính thức là BITEXEDU JOURNAL; logo BITEX EDU đã nhận.
- Đổi màu môn Toán từ `#1D4ED8` sang xanh hải quân `#1E3A8A` (chữ trắng 10,36:1; ΔE2000 so với xanh logo là 17, trước đây là 12).
