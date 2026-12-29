# BITEXEDU JOURNAL – Ý định sản phẩm (intent)

Tài liệu này mô tả **ai dùng hệ thống, họ đang gặp vấn đề gì, hệ thống phải hoạt động thế nào và bị ràng buộc bởi điều gì**. Tài liệu không chọn kiến trúc, công nghệ hay cách cài đặt. Cách làm nằm ở:
- `docs/de-xuat-tong-quan.html`: nguồn sự thật cho mọi quyết định.
- `docs/phan-tich-frontend.md`, `docs/phan-tich-backend.md`: phân tích kỹ thuật.

**Nhãn:**
- Ý không gắn nhãn là An Yênnn đã chốt.
- **[Đề xuất]**: Claude đề xuất, chờ An Yênnn duyệt.
- **[Mở]**: chưa có lời giải, xem mục 8.

Rà soát lần cuối: 28/12/2026.

---

## 1. Mục đích

**BITEXEDU JOURNAL** là tạp chí trực tuyến, nơi giáo viên viết và chia sẻ bài về ứng dụng máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học.

BITEX muốn tạp chí đạt hai điều:
1. Xây dựng **cộng đồng giáo viên**.
2. Có **kho bài mẫu** đã được kiểm duyệt, tra cứu được theo chương trình GDPT 2018.

## 2. Vấn đề hiện tại

Giáo viên đang chia sẻ cách dùng máy tính CASIO rải rác trên Facebook, Zalo, tệp Word và video. Cả bốn khó khăn sau đều đang xảy ra:
- Khó ghi lại và trình bày thao tác phím.
- Bài viết thất lạc, nằm rải rác.
- Không ai kiểm tra chất lượng nội dung.
- Khó tìm bài theo lớp hoặc chuyên đề.

## 3. Người dùng và các bên liên quan

| Nhóm | Cần gì từ hệ thống |
|---|---|
| Khách: giáo viên và học sinh | Đọc bài và tìm bài theo môn, lớp, chuyên đề. Xem thao tác phím, bấm thử trên máy giả lập. Bình luận, thích, lưu bài. Xem Lịch sự kiện và đọc Diễn đàn. Tất cả không cần đăng nhập. |
| Giáo viên nhận tin | Đăng ký tài khoản chỉ để nhận email về bài mới thuộc môn và lớp quan tâm; không viết bài. Được hỏi đáp trên Diễn đàn và nhận thông báo sự kiện mới trong tài khoản. |
| Giáo viên tác giả | Khoảng 30 người lúc đầu. Viết bài, gửi duyệt, sửa bài của mình. |
| Biên tập viên | 3–5 nhân viên BITEX. Duyệt bài tạp chí cho mọi môn. Cập nhật Lịch sự kiện, duyệt bài Diễn đàn. |
| Admin | Nhân viên BITEX. Có mọi quyền của Biên tập viên, thêm quyền duyệt tài khoản tác giả, quản lý danh mục, người dùng và báo cáo. |
| Người giữ mã bản giả lập gốc | Ở ngoài website. Không còn phải làm gì cho tạp chí từ 28/12/2026; tạp chí dùng hai bản giả lập riêng của An Yênnn. |
| Bộ phận IT | Vận hành máy chủ của công ty. |

- Bài viết phải dễ hiểu với học sinh nhưng vẫn đủ sâu để giáo viên dùng khi dạy.
- Không có nhóm nào khác bị ảnh hưởng (An Yênnn xác nhận 21/12/2026).

## 4. Kết quả mong muốn

Ra mắt **cuối tháng 5/2027**, đủ **11 phân hệ** ở mục 7: 9 phân hệ ban đầu (đổi từ tháng 6/2027, chốt 22/12/2026) cùng Lịch và Diễn đàn (thêm ngày 28/12/2026). Để làm kịp, đội lập trình có thêm 2 người từ 04/01/2027 và ngày ra mắt lùi từ cuối tháng 4 sang cuối tháng 5/2027 (chốt 28/12/2026). Trước đó thí điểm với một nhóm nhỏ tác giả; khi ra mắt có sẵn khoảng 10 bài.

**Chỉ số thành công.** Giai đoạn đầu là tháng 7–12/2027. "Tháng 1–3" là tháng 7–9/2027, "tháng 4–6" là tháng 10–12/2027.

| Chỉ số | Cách đếm | Mức mục tiêu |
|---|---|---|
| Giáo viên đăng ký | Tài khoản giáo viên, gồm cả nhận tin và tác giả, đăng ký từ khi ra mắt, cộng tài khoản thí điểm trước ra mắt. Không tính nhân viên BITEX. Chỉ tính tài khoản chưa xoá (23/12/2026). | **15.000 tài khoản** tính đến hết 31/12/2027 |
| Giáo viên hoạt động | Tác giả có ít nhất 1 bài xuất bản trong tháng | Tháng 1–3: ≥ 10 người. Tháng 4–6: ≥ 15 người |
| Số bài xuất bản | Bài được duyệt và xuất bản trong tháng. Bản sửa của bài cũ không tính là bài mới. Bài về sau bị gỡ vẫn tính vào tháng xuất bản | Tháng 1–3: ≥ 15 bài/tháng. Tháng 4–6: ≥ 25 bài/tháng |
| Lượt đọc | Lượt mở trang bài, không tính tác giả và nhân viên BITEX. Mỗi thiết bị tính 1 lượt cho mỗi bài trong một ngày | Tháng 1–3: trung bình ≥ 150 lượt/bài trong 30 ngày đầu. Tháng thứ 6: ≥ 5.000 lượt/tháng |
| Duyệt đúng hạn | Bài có kết quả duyệt (xuất bản, trả về hoặc từ chối) trong vòng 3 ngày làm việc kể từ khi gửi | ≥ 90% số bài gửi duyệt mỗi tháng. Mỗi lần gửi tính riêng; không tính lần gửi bị rút về và bài của nhân viên BITEX |

**Cơ sở các mức:**
- Mức 15.000 do An Yênnn đặt. Mức duyệt đúng hạn 90% do Claude đề xuất, An Yênnn duyệt ngày 21/12/2026.
- Các mức khác do Claude đề xuất và đã được duyệt. Chưa có dữ liệu thực tế, nên các mức này suy ra từ khoảng 30 tác giả ban đầu, với giả định mỗi tác giả hoạt động viết 1–2 bài mỗi tháng.
- Nếu đạt các mức trên, kho có khoảng 120 bài sau 6 tháng.
- 25 bài mỗi tháng chia cho 3–5 Biên tập viên là khoảng 5–8 bài mỗi người mỗi tháng.
- Lượt đọc (An Yênnn nâng mức ngày 21/12/2026, trước đây là 100 lượt/bài và 3.000 lượt/tháng):
  - Người đọc tự tìm đến: 25 bài mới × 100 lượt là khoảng 2.500 lượt, cộng lượt đọc bài cũ, khoảng 3.000 lượt mỗi tháng.
  - Từ email tuần: tỉ lệ bấm trung bình của email ngành giáo dục khoảng 3% (số liệu Mailchimp đến 12/2023). Với 15.000 người nhận, mỗi tháng khoảng 4 email, ra khoảng 1.800 lượt bấm, tức 1.800–2.700 lượt đọc.
  - Cộng lại khoảng 4.800–5.700 lượt, nên đặt ≥ 5.000 lượt vào tháng thứ 6.
  - Mức 150 lượt/bài ở tháng 1–3 tính thêm phần lượt đọc từ email tuần ngay từ đầu. Đây là mức cao vì lúc đó số người nhận tin còn ít, cần đối chiếu sau 3 tháng đầu.
- Sau 3 tháng đầu, đối chiếu với số liệu thật rồi điều chỉnh mức của 3 tháng sau.

## 5. Ràng buộc chung

- **Máy chủ** của công ty, do IT vận hành.
- **Chi phí:** chỉ dùng thư viện và tài nguyên miễn phí.
- **Quy mô:**
  - Phục vụ được ít nhất 15.000 tài khoản giáo viên đến hết năm 2027.
  - Gửi được email tóm tắt hằng tuần cho từng người nhận tin. **[Mở]** câu 7.
- **Phạm vi:**
  - Cấp học: Tiểu học, THCS, THPT; không có đại học.
  - Môn: Toán, Lý, Hóa, Sinh, KHTN, Khác.
  - Tỉnh thành: 34 đơn vị hành chính cấp tỉnh áp dụng từ 01/7/2025.
- **Bản quyền:**
  - Bài đã xuất bản thuộc BITEX. Người đọc không được sao chép hay dùng lại bài, chỉ được chia sẻ đường dẫn. Điều khoản không cần ghi rõ việc chuyển bản quyền.
  - Bài bị từ chối và ảnh giáo viên tự tải lên **không** thuộc BITEX.
  - Ngoại lệ: Admin được đưa ảnh giáo viên tải lên vào kho ảnh chung mà không cần giáo viên đồng ý. Ảnh đã vào kho chung thì mọi thành viên đều dùng được.
  - Website **không chặn sao chép bằng kỹ thuật**. Chân trang có dòng "Bài đã xuất bản thuộc BITEX."
  - Vẫn cho phép In/PDF, sao chép công thức. Không có nút tải keylog và ảnh màn hình (chốt 27/12/2026).
- **Dữ liệu cá nhân:**
  - Không đặt thêm yêu cầu tuân thủ quy định nào.
  - Số điện thoại và email **không bao giờ** hiển thị ở trang công khai.
- **Kênh thông báo:** ngoài thông báo trong web, chỉ gửi qua email. Không dùng SMS, Zalo hay thông báo đẩy.
- **Ngày làm việc:** không tính thứ Bảy, Chủ nhật và ngày nghỉ lễ do Admin khai báo.
- **Nhận diện:**
  - Tên chính thức là BITEXEDU JOURNAL, dùng logo BITEX EDU.
  - Bộ màu, màu theo môn và font theo tài liệu đề xuất (mục 9, 10); giao diện theo mockup bản "Xanh navy" (bố cục chốt 27/12/2026, bộ màu chốt 29/12/2026).
  - Khi ra mắt chỉ có giao diện sáng; chế độ tối làm sau.
- **Thiết bị:**
  - Cổng đọc dùng tốt trên điện thoại và cài được như một ứng dụng mà không cần qua kho ứng dụng.
  - Studio chỉ dùng trên máy tính và máy tính bảng nằm ngang.
  - Ứng dụng cho máy tính làm sau khi ra mắt.

---

## 6. Ba nhóm giáo viên và vòng đời tài khoản

| | Khách | Giáo viên nhận tin | Giáo viên tác giả |
|---|---|---|---|
| Đọc, tìm bài, bấm thử | ✓ | ✓ | ✓ |
| Bình luận, thích, lưu bài | ✓ | ✓ | ✓ |
| Email tóm tắt bài mới hằng tuần | | ✓ | ✓ nếu chọn |
| Viết bài, gửi duyệt | | | ✓ |
| Xem Lịch sự kiện, đọc Diễn đàn | ✓ | ✓ | ✓ |
| Nhận thông báo sự kiện mới trong tài khoản | | ✓ | ✓ |
| Đăng bài và bình luận trên Diễn đàn | | ✓ | ✓ |
| Có hồ sơ công khai, có tên trên bảng xếp hạng | | | ✓ |
| Được tính vào tổng số giáo viên đăng ký trên trang Cộng đồng | | ✓ | ✓ |
| Cần Admin duyệt | | Không | Có |

Giáo viên nhận tin muốn viết bài thì dùng **chính tài khoản đó**: bổ sung hồ sơ tác giả, đồng ý điều khoản công khai hồ sơ, rồi gửi Admin duyệt quyền viết bài. Không phải đăng ký lại.

## 7. Hành vi theo phân hệ

### 7.1 Cổng đọc

**Vấn đề:** bài viết đang rải rác nên không tìm lại được, và không biết bài nào đáng tin.

- Ai cũng đọc được bài đã xuất bản, không cần đăng nhập.
- Người đọc tìm bài theo môn, lớp và chuyên đề. Ngoài ra có tìm theo từ khóa và lưu trữ theo tháng.
- Mỗi bài hiển thị tác giả gồm họ tên, trường, tỉnh, môn, khối dạy.
- **Trang Cộng đồng tác giả:**
  - Công khai số tác giả và số bài của từng người, xếp hạng theo số bài.
  - Bộ lọc thời gian có hai mốc: toàn thời gian và tháng này (An Yênnn bỏ mốc "năm học này" 28/12/2026).
  - Bài đã gỡ không tính.
  - Số tác giả và bảng xếp hạng chỉ gồm giáo viên tác giả, không gồm Biên tập viên, Admin. Bài của nhân viên vẫn tính vào số bài.
  - Trang hiện thêm một con số riêng: tổng số giáo viên đã đăng ký, gồm cả giáo viên nhận tin, không tính tài khoản đã xoá (23/12/2026).
- Người đọc chia sẻ được đường dẫn bài, in hoặc lưu bài thành PDF.
- **Trên điện thoại** cài được như ứng dụng:
  - Người đọc đọc bài, tìm kiếm, lưu bài.
  - Tác giả xem Bài của tôi và đọc góp ý.
  - Biểu tượng ứng dụng dùng logo BITEX EDU.

### 7.2 Tài khoản

**Vấn đề:**
- Cần biết người viết là giáo viên thật, nhưng thủ tục không được rườm rà.
- Giáo viên chỉ muốn nhận tin thì không phải chờ duyệt.

**Chung cho mọi tài khoản:**
- **ID riêng (An Yênnn yêu cầu 29/12/2026):** mỗi tài khoản giáo viên có một ID ngay khi đăng ký. ID ghi nhận hoạt động tham gia: bài trên Diễn đàn, chia sẻ bài viết, bình luận, chia sẻ lịch, số người truy cập từ đường dẫn của người chia sẻ.
  - *Đề xuất, chờ duyệt:* giáo viên xem số của mình trong tài khoản; Admin xem của mọi tài khoản.
- **Đại sứ Lan tỏa (An Yênnn chốt 29/12/2026):** hoạt động theo ID được tính điểm và xếp hạng; trang chủ vinh danh 5 người dẫn đầu.
  - **Đã duyệt 29/12/2026:** mức điểm và giới hạn. *Đề xuất, chờ duyệt:* quy tắc hiện tên (đặc tả TK-13).
- Đăng ký bằng số điện thoại. Không xác minh số; mỗi số chỉ đăng ký được một tài khoản.
- Email bắt buộc, không xác minh. Email dùng để nhận thông báo và lấy lại mật khẩu.
- Quên mật khẩu chỉ lấy lại qua đường dẫn gửi tới email đã khai. Email khai sai thì không tự lấy lại được tài khoản.
- Xoá tài khoản bằng nút trong hồ sơ. Tài khoản chưa có bài xuất bản và chưa từng xin quyền viết bài xoá ngay; các tài khoản khác chờ Admin xác nhận.

**Giáo viên nhận tin:**
- Đăng ký xong là nhận tin ngay, không cần Admin duyệt.
- Chọn môn và lớp quan tâm, đổi được về sau.
- Thông tin khai khi đăng ký: họ tên, số điện thoại, email, mật khẩu, môn và lớp quan tâm. Không có hồ sơ công khai.
- Không phải đồng ý điều khoản khi đăng ký. Nội quy bình luận vẫn hiện ở khung bình luận như với khách.

**Giáo viên tác giả:**
- **Hồ sơ:** họ tên, trường, tỉnh, cấp học (tự suy ra từ khối dạy), khối dạy, môn.
  - Sửa hồ sơ có hiệu lực ngay, không phải chờ duyệt lại. Mỗi bài giữ tên, trường, tỉnh của tác giả lúc xuất bản.
  - Phải đồng ý điều khoản cho phép công khai hồ sơ (trừ số điện thoại và email).
  - Hệ thống lưu lại thời điểm đồng ý và phiên bản điều khoản.
  - Khi có phiên bản điều khoản mới, chỉ cần thông báo; tác giả tiếp tục dùng là đồng ý.
- **Duyệt tài khoản:** Admin duyệt, từ chối kèm lý do, hoặc tạm khóa.
- **Đang chờ duyệt hoặc bị từ chối:** vẫn soạn nháp được, nhưng chưa gửi bài duyệt được. Bị từ chối thì sửa hồ sơ rồi gửi duyệt lại, không tạo tài khoản mới.
- **Tạm khóa:** bài đã xuất bản vẫn hiển thị, trang tác giả vẫn mở và không ghi việc bị khóa. Giáo viên rời bảng xếp hạng và không được tính vào số tác giả.
- **Xoá tài khoản:**
  - Giữ bài đã xuất bản cùng tên tác giả và ảnh trong bài; ảnh này chỉ dùng cho bài đó.
  - Giữ trang tác giả cùng ảnh tác giả, kèm dòng "Tác giả không còn hoạt động trên tạp chí".
  - Xoá số điện thoại, email, mật khẩu, nháp và bài chưa xuất bản.
  - Ảnh đã vào kho chung không bị xoá.

### 7.3 Studio soạn bài

**Vấn đề:** soạn một bài có công thức, hình vẽ và thao tác phím bằng Word hay trên mạng xã hội rất khó, và mỗi người trình bày một kiểu.

- **Bài có thể chứa:**
  - công thức toán;
  - ảnh tải lên;
  - hình minh họa kiểu sách giáo khoa (không phải ảnh chụp thực tế), chỉnh được lớp chú thích;
  - video tải lên tối đa 20MB và video YouTube.
- **Mẫu bài:** 4 thể loại dùng 3 bố cục.
  - **Hướng dẫn giải bằng CASIO** và **Ứng dụng phần mềm** dùng chung 5 phần: Đề bài hoặc tình huống dạy học, Mục tiêu dùng trong bài dạy, Các bước thực hiện, Ví dụ áp dụng vào một chuyên đề, Lưu ý khi dùng trên lớp.
    - Không có phần giới thiệu phần mềm.
    - Ở phần Các bước thực hiện, bài CASIO dùng khối CASIO, bài phần mềm dùng ảnh chụp hoặc video.
    - Bài phần mềm có thêm ô "Phần mềm" (tên, phiên bản), không bắt buộc.
  - **Kinh nghiệm dạy học:** Bối cảnh, Cách làm, Kết quả, Bài học rút ra.
  - **Đề và lời giải:** Thông tin đề, Đề bài, Đáp án, Lời giải chi tiết, Nhận xét đề (độ khó, câu phân loại, lỗi học sinh hay mắc).
- Bài nháp được lưu tự động. Giáo viên xem trước được bài như người đọc sẽ thấy.
- **Điều kiện gửi duyệt:** bài phải có đủ:
  - tiêu đề, tối đa 120 ký tự;
  - sa-pô, tối đa 300 ký tự;
  - cấp học, lớp, môn;
  - ít nhất một chuyên đề; riêng thể loại Đề và lời giải thì chọn ít nhất một loại đề thay cho chuyên đề (chốt 27/12/2026);
  - thể loại;
  - ảnh bìa. Chưa có ảnh bìa thì chọn từ kho ảnh; kho tự lọc theo môn và chuyên đề của bài.
- Ảnh giáo viên tự tải lên chỉ dùng cho bài đó, cho đến khi Admin đưa vào kho chung (xem mục 5).

**[Mở]** câu 2.

### 7.4 Khối CASIO

**Vấn đề:** ghi lại và trình bày thao tác phím là nhu cầu cốt lõi của tạp chí.

- Giáo viên mở máy tính giả lập fx-580VN X hoặc fx-880BTG PLUS ngay cạnh bài đang soạn.
- Giáo viên bấm phím trên giả lập, rồi chèn vào bài chuỗi phím đã bấm (keylog) và ảnh màn hình máy.
- Người đọc xem chuỗi phím trên trang bài và trong bản In/PDF, "Bấm thử" trên giả lập. Bài có nhiều bước thì mỗi bước một khối, đánh số tự động; bấm thử bước sau được dẫn từ bước đầu (chốt 27/12/2026).
- Khi "Bấm thử" không tô được đủ phím, trang bài báo cho người đọc biết và chỉ tới chuỗi phím trong bài. Không âm thầm bỏ bước.

**Ràng buộc:**
- Máy tính giả lập là sản phẩm riêng của BITEX, tách khỏi tạp chí. Tạp chí dùng hai bản giả lập riêng của An Yênnn (An Yênnn chốt 28/12/2026).
- Các lệnh tạp chí cần được viết thẳng vào hai bản giả lập đó. Bản sửa lỗi mới ở bản gốc phải được chép sang. Hai bản cần chạy ở một địa chỉ thật trước 31/3/2027 (**[Mở]** câu 8). Khi ra mắt không có phương án dự phòng.
- Chuỗi phím trên trang bài và bản In/PDF vẫn hiển thị đúng khi trang giả lập bên ngoài không truy cập được.

**[Mở]** câu 1.

### 7.5 Phân loại

**Vấn đề:** khó tìm bài theo lớp và chuyên đề.

- **Cây chuyên đề:** dùng một cây duy nhất theo chương trình GDPT 2018: Môn → Lớp → Nhóm → Chuyên đề, gồm 281 mục lá. Khi chọn môn và lớp, cây chỉ hiện các nhánh khớp.
- **Quy tắc riêng:**
  - Vật lý không có tầng Nhóm.
  - KHTN gồm lớp 6–9 và dùng 4 mạch nội dung làm nhóm.
  - Môn Khác do Admin tự tạo chuyên đề.
  - Tiểu học chỉ có Toán và Khác.
  - Vật lý, Hóa học, Sinh học chỉ gắn THPT. Bài THCS về các nội dung này chọn môn KHTN.
- **Phân loại khác:**
  - Ngoài cây chuyên đề còn có thể loại và thẻ tự do.
  - Thể loại Đề và lời giải phân theo bảy loại đề: Kiểm tra Học kì 1, Kiểm tra Học kì 2, Tuyển sinh 10, Tốt nghiệp THPT, Học sinh giỏi, Đánh giá năng lực, Khác. Chỉ hiện loại hợp với lớp (chốt 27/12/2026).
  - Kho ảnh bìa gắn nhãn theo môn và chuyên đề.
  - Thư viện hình minh họa phân loại theo chủ đề hình.
- **Quản lý:** Admin quản lý danh mục. Danh mục trích từ thư mục `References/`.
- Môn và lớp quan tâm của giáo viên nhận tin chọn từ chính danh mục môn và lớp này.

### 7.6 Duyệt bài

**Vấn đề:** hiện không ai kiểm tra chất lượng nội dung.

- Mọi bài phải qua duyệt mới được xuất bản. Biên tập viên duyệt chung cho mọi môn.
- Biên tập viên duyệt bài, góp ý ngay trên bài, trả bài về để sửa, hoặc từ chối kèm lý do.
- Giáo viên rút được bài đang chờ duyệt về Nháp khi chưa có Biên tập viên mở xem bài. Biên tập viên đang xem thì giáo viên phải chờ kết quả.
- Biên tập viên và Admin được tự duyệt bài của mình; nhật ký ghi rõ đó là lần tự duyệt.
- Bài đã xuất bản mà được sửa thì phải duyệt lại. Trong lúc chờ, bản cũ vẫn hiển thị.
- Admin gỡ được bài đã xuất bản; trạng thái của bài là "Đã gỡ". Từ "Lưu trữ" chỉ dùng cho lưu trữ theo tháng ở Cổng đọc. Admin khôi phục được bài đã gỡ; đường dẫn giữ nguyên.
- Bài bị từ chối không gửi lại được, nhưng tác giả chép được thành bài nháp mới. Bản sửa của bài đã xuất bản bị trả về hay từ chối thì bản đang hiển thị giữ nguyên.
- Tác giả xoá được bài chưa từng xuất bản. Bài đã xuất bản thuộc BITEX, chỉ Admin gỡ được.
- Mọi lần đổi trạng thái đều ghi lại người thao tác, thời điểm và nhận xét.
- Bài chờ duyệt quá 3 ngày làm việc là bài quá hạn. Admin chỉnh được số ngày này.

### 7.7 Tương tác

**Vấn đề:** muốn thành một cộng đồng thì người đọc phải trao đổi được với tác giả.

- Giáo viên đã đăng nhập chia sẻ bài hoặc sự kiện thì đường dẫn mang ID của người đó, để biết bao nhiêu người truy cập từ đường dẫn này (29/12/2026).
- Bình luận, thích, lưu bài, chia sẻ đường dẫn đều không cần đăng nhập. Học sinh cũng bình luận được như vậy.
- Bình luận hiện ngay, được kiểm duyệt sau theo nội quy Q1–Q5 (tài liệu đề xuất, mục 11).
- Người đọc báo cáo được bình luận vi phạm.
- Tác giả ẩn tạm được bình luận trên bài của mình.
- Trả lời bình luận được, một tầng.
- Bình luận của người đã đăng nhập có nhãn Tác giả, Biên tập viên hoặc Giáo viên để người đọc phân biệt.
- Bài khách đã lưu trên trình duyệt được gộp vào tài khoản khi đăng nhập.

### 7.8 Admin Dashboard

**Vấn đề:** cần theo dõi xem cộng đồng và kho bài có đang phát triển hay không.

- Báo cáo các chỉ số ở mục 4, đặt cạnh mức mục tiêu.
  - Báo cáo không trừ bài về sau bị gỡ, khác với trang Cộng đồng.
- Có bốn hàng chờ: tài khoản tác giả, bài viết, bài Diễn đàn, bình luận (gồm cả bình luận trên Diễn đàn).
- Quản lý người dùng, vai trò, danh mục, kho ảnh bìa, thư viện hình, ngày nghỉ lễ, Lịch sự kiện và chuyên mục Diễn đàn.
- Báo cáo thêm số sự kiện, số bài và bình luận Diễn đàn. Diễn đàn không tính vào các chỉ số thành công ở mục 4.
- Có nhật ký hoạt động.
- Biên tập viên xem được một phần.

### 7.9 Thông báo

**Vấn đề:** người dùng cần biết kết quả và việc mới mà không phải liên tục vào web kiểm tra.

- **Tác giả:**
  - Nhận kết quả duyệt tài khoản và duyệt bài, và biết khi bài bị gỡ hoặc được khôi phục, trong web và qua email.
  - Nhận thông báo trong web khi bài có bình luận mới.
- **Biên tập viên, Admin:**
  - Nhận thông báo trong web ngay khi có việc mới.
  - Mỗi sáng ngày làm việc nhận một email tóm tắt các việc còn tồn.
- **Giáo viên nhận tin:**
  - Mỗi tuần (sáng thứ Bảy, Admin chỉnh được) nhận một email liệt kê các bài mới thuộc môn và lớp đã chọn.
  - Tuần không có bài mới phù hợp thì không gửi.
  - Tác giả cũng nhận email này nếu chọn môn, lớp quan tâm.
  - Trong nội dung email có đường dẫn mở từng bài và đường dẫn đổi môn, lớp. Hiệu quả đo bằng lượt bấm vào bài.
  - Việc ngừng nhận tin do hòm thư của người nhận đảm nhận: Gmail và các hòm thư khác tự hiện nút "Hủy đăng ký" cạnh tên người gửi. Google bắt buộc điều này khi gửi khoảng 5.000 thư trở lên mỗi ngày tới Gmail; thiếu thì thư có thể vào mục Spam hoặc bị từ chối.
- **Khách bình luận** không có tài khoản nên không nhận email khi được trả lời.
- **Lịch:** khi Admin hoặc Biên tập viên tạo sự kiện mới, mọi tài khoản giáo viên nhận thông báo trong tài khoản. **Không gửi email**, kể cả trong email tuần.
- **Diễn đàn:** mọi thông báo cho người đăng bài và người bình luận chỉ hiện trong tài khoản, **không gửi email** (xem mục 7.11). Bài Diễn đàn chờ duyệt vẫn có trong email tóm tắt buổi sáng gửi Biên tập viên, Admin (chốt 28/12/2026).

### 7.10 Lịch

**Vấn đề:** giáo viên cần biết BITEXEDU có kỳ thi, buổi tập huấn hay sự kiện nào, đăng ký ở đâu và tham gia bằng đường dẫn nào, ở cùng một chỗ.

- Admin và Biên tập viên tạo, sửa và xoá sự kiện, không cần qua duyệt.
- Mỗi sự kiện có: tên, thời gian, đường dẫn đăng ký, đường dẫn tham gia (nếu có).
- Có thêm: loại sự kiện (Thi, Tập huấn, Sự kiện), mô tả ngắn, địa điểm nếu tổ chức trực tiếp.
- Ai cũng xem được Lịch chỉ bằng đường dẫn của tạp chí, không cần đăng nhập.
- Khách thấy nút **"Đăng ký nhận tin"** trên trang Lịch; bấm vào mở trang đăng ký tài khoản giáo viên nhận tin, để từ đó nhận thông báo sự kiện mới trong tài khoản (chốt 28/12/2026).
- Sự kiện sắp tới xếp theo thời gian; sự kiện đã qua chuyển sang phần "Đã diễn ra", vẫn xem được.
- Khi sự kiện mới được tạo, mọi tài khoản giáo viên (nhận tin và tác giả) nhận thông báo trong tài khoản. Không gửi email.
- Sự kiện đổi thời gian hoặc bị huỷ thì những người đã nhận thông báo được báo lại trong tài khoản.

### 7.11 Diễn đàn

**Vấn đề:** giáo viên muốn hỏi và trao đổi trực tiếp với nhau về nhiều nội dung, không chỉ bình luận dưới một bài tạp chí.

Tên "Diễn đàn" dùng để không nhầm với trang Cộng đồng tác giả (thống kê và xếp hạng).

- **Ai tham gia:**
  - Mọi tài khoản (giáo viên nhận tin, tác giả, Biên tập viên, Admin) đăng bài hỏi đáp và bình luận.
  - Khách, kể cả học sinh, chỉ đọc. Khách thấy nút **"Đăng ký nhận tin"** trên Diễn đàn; bấm vào mở trang đăng ký tài khoản giáo viên nhận tin, để từ đó được đăng bài và bình luận (chốt 28/12/2026).
- **Duyệt bài:**
  - Bài đăng trên Diễn đàn phải được Admin hoặc Biên tập viên duyệt mới hiện công khai. Từ chối thì ghi lý do.
  - Hạn duyệt 1 ngày làm việc, vì hỏi đáp cần trả lời nhanh.
  - Bài của Biên tập viên và Admin hiện ngay.
  - Sửa bài đã duyệt thì duyệt lại; trong lúc chờ, bản cũ vẫn hiện.
- **Bình luận:**
  - Không cần duyệt, dùng cùng quy tắc với bình luận dưới bài tạp chí: hiện ngay, kiểm duyệt sau theo nội quy Q1–Q5, báo cáo được bình luận vi phạm, trả lời một tầng, có nhãn Biên tập viên hoặc Giáo viên.
  - Người đăng bài ẩn tạm được bình luận trên bài của mình, như tác giả với bài tạp chí.
  - Mỗi bài hiện số lượng bình luận. Không có câu trả lời hay nhất (An Yênnn bỏ ngày 29/12/2026).
- **Nội dung bài:**
  - Chuyên mục theo 6 môn, cộng các chuyên mục chung do Admin tạo (ví dụ: Máy tính CASIO, Phần mềm dạy học, Hỏi đáp chung).
  - Bài có tiêu đề, nội dung chữ, ảnh và công thức toán; đăng được cả trên điện thoại. Không có khối CASIO, vì máy giả lập chỉ dùng trong Studio trên máy tính; thao tác phím đưa lên bằng ảnh chụp.
- **Thông báo:** chỉ trong tài khoản, không gửi email. Người dùng được báo khi bài của mình được duyệt hoặc bị từ chối, khi bài có bình luận mới, và khi có người trả lời bình luận của mình.
- **Tài khoản bị khoá hoặc xoá:** bài và bình luận đã hiện trên Diễn đàn được giữ; tài khoản đã xoá thì hiện tên kèm dòng "Thành viên không còn hoạt động".

---

## 8. Câu hỏi chưa có lời giải

**Đang chờ.** Tính đến 21/12/2026 chưa có thay đổi.
1. Tên miền chính thức: **đã chốt** `bitexedujournal.com` (22/12/2026), còn phải đăng ký.
2. Ai vẽ bổ sung hình minh họa theo chuẩn vẽ BITEX.
3. Bản logo trắng hoặc bản dùng trên nền tối. BITEX đã có, An Yênnn sẽ gửi sau.
4. Danh sách 34 đơn vị hành chính cấp tỉnh: **đã có** (22/12/2026), ở `References/danh-sach-34-tinh-thanh.md`.
5. Điều khoản đăng ký phiên bản 1 (`docs/dieu-khoan-dang-ky-v1.md`): còn chờ thông tin liên hệ của BITEX và ngày hiệu lực.
6. IT cho biết cấu hình máy chủ công ty và quy định về phần mềm có giấy phép AGPLv3.

**Phát sinh ngày 21/12/2026** (từ mục tiêu 15.000 tài khoản và nhóm giáo viên nhận tin):

7. **Gửi email ở quy mô lớn.** 15.000 người nhận tin tương ứng khoảng 15.000 email mỗi tuần. Cần IT xác nhận máy chủ công ty gửi được khối lượng này mà không bị coi là thư rác. Nếu phải dùng dịch vụ gửi email bên ngoài, khối lượng này có thể vượt giới hạn gói miễn phí, tức là va với ràng buộc "chỉ dùng tài nguyên miễn phí".

**Phát sinh ngày 22/12/2026** (ra mắt dời lên cuối tháng 4/2027):

8. Hai bản giả lập đặt ở địa chỉ nào, và BITEX xác nhận quyền dùng mã nền thuộc `bitexedu`? Câu cũ (ngày người giữ mã đưa lệnh mới lên) hết hiệu lực từ 28/12/2026: An Yênnn chốt dùng hai bản giả lập riêng.

**Phát sinh ngày 28/12/2026** (thêm Lịch và Diễn đàn):

9. **Đã chốt 28/12/2026:** thêm 2 người từ 04/01/2027 và lùi ra mắt sang cuối tháng 5/2027. Kế hoạch đã tính lại thành `docs/Plan.md` phiên bản 2 (chờ duyệt). Câu hỏi cũ: kịp ra mắt cuối tháng 4/2027 với 11 phân hệ không? Kế hoạch `docs/Plan.md` đã duyệt chỉ tính cho 9 phân hệ, và bản thân kế hoạch đã ghi "rất gấp với 2–3 người" (52 task trong khoảng 13 tuần làm việc). Lịch và Diễn đàn thêm việc mới: tạo và hiển thị sự kiện, hàng chờ duyệt bài Diễn đàn, kiểm duyệt bình luận, thông báo trong tài khoản. Cần chọn một trong ba cách: thêm người, lùi ngày ra mắt, hoặc giảm phạm vi.

10. **Đã chốt 28/12/2026:** email tóm tắt buổi sáng gửi Biên tập viên, Admin có kể bài Diễn đàn chờ duyệt. Câu "chỉ thông báo trong tài khoản" ở mục 7.11 nói về người đăng bài. (Đặc tả M30.)

**Phát sinh ngày 29/12/2026** (ID tài khoản):

11. **Đã chốt 29/12/2026:** số liệu hoạt động theo ID dùng để tính điểm, xếp hạng, tên Đại sứ Lan tỏa. Mức điểm và giới hạn đã duyệt cùng ngày. Còn chờ duyệt quy tắc hiện tên và có quà, giấy chứng nhận hay không. (Đặc tả M33, TK-13.)
12. Báo cho giáo viên nhận tin biết việc ghi nhận này bằng cách nào, vì nhóm này không đồng ý điều khoản? (Đặc tả M34.)
