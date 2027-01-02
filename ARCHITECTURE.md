# BITEXEDU JOURNAL – Kiến trúc hệ thống

Ngày 23/12/2026, cập nhật 28/12/2026 (thêm Lịch và Diễn đàn; ra mắt cuối tháng 5/2027) · Người nhận: An Yênnn

Tài liệu này cho biết hệ thống gồm những khối nào, mỗi khối làm gì và các khối nói chuyện với nhau ra sao. Dự án **chưa có mã nguồn**, nên đây là kiến trúc sẽ xây, không phải mô tả mã đang chạy.

**Nguồn.** Tài liệu tổng hợp từ `docs/de-xuat-tong-quan.html` (nguồn sự thật), `docs/dac-ta-he-thong.md`, `docs/phan-tich-backend.md`, `docs/phan-tich-frontend.md` và `docs/Plan.md`. Nếu có chỗ khác nhau thì theo tài liệu đề xuất.

**Nhãn**
- **[Chốt]**: An Yênnn đã quyết định.
- **[Đề xuất]**: Claude đề xuất trong các tài liệu trước, chờ An Yênnn duyệt.
- **[Chốt A1]** đến **[Chốt A8]**: tám nhóm đề xuất của tài liệu này, An Yênnn duyệt 24/12/2026. Danh sách ở mục 4.

**Hai từ dùng trong sơ đồ** (An Yênnn xác nhận 23/12/2026)
- **Workspace**: khu vực làm việc sau đăng nhập, là một ứng dụng React gồm Studio, Biên tập và Quản trị. Workspace không phải không gian riêng cho từng trường hay từng nhóm.
- **Staff**: Biên tập viên (BTV).

---

## 1. Phần tổng thể

### 1.1 Mục tiêu

BITEXEDU JOURNAL là tạp chí trực tuyến để giáo viên viết và chia sẻ bài về máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học. Hệ thống có hai mục tiêu **[Chốt]**:
1. Xây dựng cộng đồng giáo viên.
2. Có kho bài mẫu đã kiểm duyệt, tra cứu theo chương trình GDPT 2018.

| Mốc cần đạt | Con số |
|---|---|
| Ra mắt | Cuối tháng 5/2027, đủ 11 phân hệ (thêm Lịch và Diễn đàn, chốt 28/12/2026) |
| Tài khoản giáo viên | 15.000 đến hết năm 2027 |
| Tác giả lúc đầu | Khoảng 30 người |
| Số bài sau 6 tháng | Khoảng 120 bài |
| Lượt đọc | Từ 5.000 lượt/tháng vào tháng thứ 6 |

Các con số này cho thấy dữ liệu không lớn. Phần nặng nhất là **gửi khoảng 15.000 email mỗi tuần**. Thông báo sự kiện mới trên Lịch cũng chạm tới cả 15.000 tài khoản, nhưng chỉ ghi vào database, không gửi email. Vì vậy hệ thống dùng một chương trình backend duy nhất, chia module bên trong, chạy trên một máy chủ.

### 1.2 Người dùng

| Trong sơ đồ | Vai trò | Làm gì | Dùng khu vực nào |
|---|---|---|---|
| **User** | Khách (giáo viên, học sinh) | Đọc, tìm, bấm thử, bình luận, thích, lưu bài; xem Lịch, đọc Diễn đàn. Không cần đăng nhập | Cổng đọc |
| **User** | Giáo viên nhận tin | Như Khách, thêm email bài mới mỗi tuần theo môn và lớp đã chọn; đăng bài, bình luận trên Diễn đàn; nhận thông báo sự kiện trong tài khoản | Cổng đọc |
| **User** | Giáo viên tác giả | Viết bài và gửi duyệt. Admin phải duyệt quyền viết bài trước | Cổng đọc, Studio |
| **Staff** | Biên tập viên, 3–5 người | Duyệt bài, góp ý, kiểm duyệt bình luận; cập nhật Lịch, duyệt bài Diễn đàn. Cũng viết được bài | Workspace |
| **Admin** | Nhân viên BITEX | Mọi quyền của Staff, thêm quản lý tài khoản, danh mục, cài đặt, gỡ bài | Workspace |

Có hai bên không dùng website nhưng ảnh hưởng tới hệ thống: **IT** (vận hành máy chủ) và **người giữ mã bản giả lập gốc** (tạp chí dùng hai kho riêng của An Yênnn từ 28/12/2026, nhưng bản sửa lỗi vẫn lấy từ bản gốc).

### 1.3 Sơ đồ và các khối lớn

![Sơ đồ kiến trúc BITEXEDU JOURNAL](docs/so-do-kien-truc.png)

Tệp gốc để chỉnh sửa: [`docs/so-do-kien-truc.excalidraw`](docs/so-do-kien-truc.excalidraw). Mở bằng cách kéo tệp vào excalidraw.com. Ảnh PNG được xuất từ tệp này, nên khi sửa sơ đồ phải xuất lại ảnh.

| Khối | Nhiệm vụ | Công nghệ |
|---|---|---|
| Cổng đọc | Trang công khai cho mọi người, cài được như ứng dụng (PWA) | Next.js **[Chốt]** |
| Workspace | Studio, Biên tập, Quản trị | React **[Chốt]** |
| Cloudflare | Chặn tấn công, che địa chỉ máy chủ, lưu đệm trang công khai | Cloudflare **[Chốt]** |
| Nginx | Cổng vào duy nhất của máy chủ, chia đường dẫn về đúng khối | Nginx **[Chốt]** |
| Backend: API | Xử lý nghiệp vụ và kiểm tra **mọi** quyền | Go + Gin **[Chốt]** |
| Backend: việc nền | Gửi email, nén ảnh, dọn tệp, xoá đệm | Go + Asynq **[Chốt]** |
| Database | Nơi lưu dữ liệu chính | PostgreSQL **[Chốt]** |
| Valkey | Hàng đợi việc nền, đếm để giới hạn tần suất | Valkey **[Chốt]** |
| SeaweedFS | Lưu ảnh, video, ảnh LCD, hình SVG | SeaweedFS **[Chốt]** |
| Giám sát | Số liệu, nhật ký, cảnh báo | Prometheus, Grafana, Loki. Giấy phép AGPLv3 còn chờ IT |

**Dịch vụ ngoài**

| Dịch vụ | Dùng để làm gì | Nối vào đâu |
|---|---|---|
| Hai máy giả lập (netlify.app) | Bấm máy và lấy keylog trong Studio; "Bấm thử" trên trang bài | Nối với **trình duyệt**, không đi qua máy chủ tạp chí |
| YouTube | Phát video nhúng trong bài | Trình duyệt |
| Máy chủ email (SMTP) | Gửi thông báo, email tóm tắt, đặt lại mật khẩu | Việc nền. Chưa rõ IT gửi được hay phải thuê ngoài |
| Nơi sao lưu ngoài máy chủ | Giữ tối thiểu 14 bản sao lưu | Máy chủ. Chờ IT cho biết chỗ đặt |

Cloudflare cũng là dịch vụ ngoài, nhưng đứng trên đường đi của mọi yêu cầu nên được vẽ ở giữa sơ đồ.

### 1.4 Luồng chính

**Luồng 1. Trở thành tác giả**
1. Giáo viên đăng ký nhánh "Viết bài", hoặc nâng tài khoản nhận tin lên tác giả, và đồng ý điều khoản.
2. Tài khoản đăng nhập được ngay và soạn nháp được, nhưng chưa gửi bài được.
3. Admin duyệt quyền viết bài, hoặc từ chối kèm lý do. Người bị từ chối sửa hồ sơ rồi gửi lại.

**Luồng 2. Từ bản nháp tới bài đã đăng**
1. Tác giả soạn trong Studio. Bài được lưu tự động.
2. Tác giả bấm Gửi duyệt. Backend kiểm tra đủ điều kiện rồi mới nhận, đồng thời tính và lưu hạn duyệt.
3. Staff mở bài, góp ý từng đoạn, rồi chọn Duyệt, Trả về hoặc Từ chối.
4. Bài được duyệt hiện ngay trên Cổng đọc. Tác giả nhận thông báo trong web và email.
5. Khi tác giả sửa bài đã đăng, bản sửa phải duyệt lại. Trong lúc chờ, người đọc vẫn thấy bản cũ.

**Luồng 3. Chèn khối CASIO**
1. Studio mở máy giả lập trong khung bên phải và gửi lệnh `hello`.
2. Giáo viên bấm phím. Studio lấy keylog bằng lệnh `keylog`, lấy ảnh màn hình bằng lệnh `screenshot`. Hai lệnh này **chưa có** trên giả lập (rủi ro 1).
3. Studio gửi keylog (JSON) và ảnh LCD (PNG) lên backend.
4. Trên trang bài, chuỗi phím được vẽ bằng bộ hình phím lưu ở máy chủ tạp chí, nên vẫn hiện khi giả lập bị lỗi.

**Luồng 4. Đọc bài**
1. Người đọc mở trang. Nếu Cloudflare có bản đệm thì trả ngay.
2. Nếu chưa có, yêu cầu đi qua Nginx tới Next.js. Next.js gọi API đọc công khai của backend để dựng trang.
3. Vài giây sau khi trang mở, trình duyệt báo một lượt đọc về backend.
4. Bình luận, thích, lưu bài gọi thẳng API, không qua bản đệm.

**Luồng 5. Email tuần**
1. Sáng thứ Bảy từ 8 giờ, việc nền mở một đợt gửi, tìm bài mới kể từ đợt trước.
2. Mỗi người nhận có bài phù hợp được ghi một dòng vào database **trước khi** gửi. Ai không có bài phù hợp thì không có thư.
3. Thư được gửi rải trong vài giờ. Người đọc bấm vào bài thì hệ thống đếm một lượt bấm.

### 1.5 Luồng dữ liệu tổng thể

```
Trình duyệt → Cloudflare → Nginx ─┬→ Next.js ──(API đọc công khai)──┐
                                  ├→ tệp tĩnh của Workspace         │
                                  ├→ API Go ←───────────────────────┘
                                  └→ SeaweedFS (tệp tải lên)

API Go ──(một giao dịch: dữ liệu + nhật ký + outbox)──→ PostgreSQL
Việc nền: đọc outbox → xếp việc vào Valkey → làm việc → email, nén ảnh, xoá đệm
```

Bốn quy tắc về dữ liệu:
1. **PostgreSQL là nơi lưu dữ liệu gốc.** Valkey và bản đệm mất thì dựng lại được. Tệp nằm ở SeaweedFS, còn thông tin về tệp nằm ở PostgreSQL.
2. **Việc phải làm sau được ghi cùng giao dịch.** Khi duyệt một bài, backend ghi trạng thái mới, nhật ký và dòng `outbox` cùng lúc. Cả ba cùng thành công hoặc cùng bị huỷ, nên không có chuyện bài đã duyệt mà email bị quên.
3. **Dữ liệu ra ngoài đi qua một cửa.** Cổng đọc chỉ gọi nhóm `/api/v1/public`. Nhóm này không có trường số điện thoại hay email.
4. **Phần riêng của từng người tải sau.** Nút đã thích, đã lưu và menu tài khoản do trình duyệt tải riêng, không nằm trong trang được đệm.

---

## 2. Phần chi tiết

### 2.1 Module: làm gì và không làm gì

Backend có 11 module nghiệp vụ, đúng theo 11 phân hệ **[Chốt]** (Lịch và Diễn đàn thêm ngày 28/12/2026), và một phần nền tảng dùng chung.

| Module | Làm gì | Không làm gì |
|---|---|---|
| **1. Cổng đọc** | Trả dữ liệu cho trang chủ, môn, lớp, chuyên đề, bài, tác giả, Cộng đồng; tìm kiếm có dấu và không dấu; lưu trữ theo tháng | Không sửa dữ liệu. Không trả bài chưa xuất bản. Không trả số điện thoại, email |
| **2. Tài khoản** | Đăng ký hai nhánh, đăng nhập, phiên, mật khẩu, hồ sơ, hai trường trạng thái, xoá tài khoản | Không xác minh số điện thoại, không gửi SMS. Không quyết định bài nào được đăng |
| **3. Studio** | Lưu nháp, kiểm tra nội dung theo lược đồ, tải ảnh và video, kho ảnh bìa, hình minh họa, tạo bản sửa, chép bài bị từ chối | Không tự đổi trạng thái duyệt. Không chuyển mã video. Không cho soạn trên điện thoại |
| **4. Khối CASIO** | Kiểm tra và lưu keylog, nhận ảnh LCD, giữ bộ hình phím theo phiên bản | Không tính toán thay máy. Không gọi giả lập từ máy chủ. Không sửa mã giả lập |
| **5. Phân loại** | Cây Môn → Lớp → Nhóm → Chuyên đề (281 mục lá), thể loại, thẻ, tỉnh thành, luật PL-R1 đến PL-R9 | Không có trường "Chủ đề" riêng. Không xoá chuyên đề đang có bài dùng, chỉ ẩn |
| **6. Duyệt bài** | Hàng chờ, góp ý theo khối, quyết định, hạn duyệt, so sánh bản sửa, gỡ và khôi phục bài | Không sửa nội dung bài thay tác giả. Không chia Staff theo môn |
| **7. Tương tác** | Bình luận, trả lời một tầng, báo cáo, kiểm duyệt, chặn, thích, lưu bài, lượt đọc | Không duyệt bình luận trước khi hiện. Không tin nhãn do trình duyệt gửi lên |
| **8. Admin** | Tổng quan, báo cáo, xuất Excel (font Arial), nhật ký, cài đặt, ngày nghỉ lễ, từ cấm, điều khoản | Không ghi thẳng vào dữ liệu của module khác. Muốn khóa tài khoản thì gọi module Tài khoản |
| **9. Thông báo** | Thông báo trong web, email kết quả, email tóm tắt buổi sáng, email tuần; tạo thông báo theo lô cho 15.000 tài khoản | Không SMS, Zalo, thông báo đẩy. Không quyết định khi nào có sự kiện, chỉ gửi khi được báo. Không gửi email cho Lịch và Diễn đàn |
| **10. Lịch** | Sự kiện (tạo, sửa, huỷ, xoá), trang Lịch công khai, phần "Đã diễn ra", danh sách ai đã nhận thông báo | Không qua duyệt. Không gửi email. Không giữ danh sách người đăng ký tham gia sự kiện (đường dẫn đăng ký trỏ ra ngoài) |
| **11. Diễn đàn** | Chuyên mục, bài và phiên bản bài, hàng chờ duyệt với hạn 1 ngày làm việc, số bình luận mỗi bài | Không có khối CASIO. Không tự làm bình luận: gọi module Tương tác. Không tính vào chỉ số thành công |
| **Nền tảng chung** | Kết nối database, outbox, kho tệp, giờ Việt Nam, ngày làm việc, chuẩn hoá chữ và số điện thoại, giới hạn tần suất | Không chứa luật nghiệp vụ của riêng module nào |

Phần giao diện cũng có giới hạn rõ:

| Khối giao diện | Làm gì | Không làm gì |
|---|---|---|
| Next.js | Dựng HTML cho Cổng đọc, thẻ chia sẻ Facebook và Zalo | Không kiểm tra quyền. Không nối thẳng vào database |
| Workspace (React) | Màn hình sau đăng nhập | Ẩn nút chỉ để dễ dùng, không phải để bảo vệ |
| Gói dùng chung | Bộ hiển thị khối, `casio-bridge`, bộ chọn cây chuyên đề, lược đồ nội dung | Không gọi API nghiệp vụ |

### 2.2 Module gọi nhau bằng cách nào

| Từ | Tới | Cách gọi |
|---|---|---|
| Trình duyệt | Backend | REST, JSON, qua Cloudflare và Nginx |
| Next.js | Backend | REST trong mạng nội bộ, chỉ nhóm `/api/v1/public` |
| Module này | Module khác, cần kết quả ngay | **Gọi hàm Go trực tiếp**, trong cùng chương trình |
| Module này | Việc làm sau (email, nén ảnh, xoá đệm) | **Ghi một dòng vào `outbox`**, việc nền làm tiếp |
| Trình duyệt | Máy giả lập | `postMessage` qua `casio-bridge`. Chờ tối đa 3 giây **[Đề xuất]** |

Luật chung **[Chốt A1]**: mỗi bảng có một module chủ. Chỉ module chủ được ghi vào bảng đó; module khác muốn thay đổi thì gọi hàm của module chủ. Module Cổng đọc và phần báo cáo của Admin được **đọc** bảng của module khác, vì hai nơi này cần gộp nhiều loại dữ liệu.

Các lời gọi chính giữa module:

| Khi | Module gọi | Module được gọi | Để làm gì |
|---|---|---|---|
| Lưu nháp | Studio | Khối CASIO | Kiểm tra keylog |
| Gửi duyệt | Studio | Tài khoản, Phân loại, Duyệt bài | Kiểm tra quyền viết bài, luật phân loại, rồi chuyển trạng thái |
| Tạo, rút, xoá, chép bài | Studio | Duyệt bài | Đổi trạng thái qua một cửa |
| Duyệt bài | Duyệt bài | Tài khoản | Lấy họ tên, trường, tỉnh để chụp lại vào bài |
| Duyệt, gỡ, khôi phục | Duyệt bài | outbox | Báo tác giả, xoá đệm trang liên quan |
| Bình luận mới | Tương tác | outbox | Báo tác giả (chỉ trong web) |
| Tạo, đổi thời gian, huỷ sự kiện | Lịch | outbox | Tạo thông báo theo lô cho mọi tài khoản giáo viên Hoạt động, hoặc cho người đã nhận |
| Gửi, duyệt, từ chối bài Diễn đàn | Diễn đàn | Tài khoản, outbox | Kiểm tra tài khoản Hoạt động; báo người đăng hoặc BTV trong web |
| Bình luận trên bài Diễn đàn | Diễn đàn | Tương tác | Dùng chung lọc tự động, báo cáo, kiểm duyệt, hàng chờ bình luận **[Đề xuất]** |
| Đăng ảnh vào bài Diễn đàn | Diễn đàn | Studio | Dùng chung phần tải và nén ảnh (bảng `media`) **[Đề xuất]** |
| Admin xác nhận xoá tài khoản | Tài khoản | Studio, Duyệt bài | Xoá nháp và bài chưa đăng, giữ bài đã đăng |

**Đổi trạng thái bài chỉ qua một hàm duy nhất**, đặt ở module Duyệt bài **[Chốt A2]**. Hàm này kiểm tra quyền, kiểm tra trạng thái hiện tại, ghi nhật ký và ghi outbox trong một giao dịch.

### 2.3 Database gồm những bảng nào

Có 58 bảng: 47 bảng từ bản phân tích backend, 2 bảng thêm **[Chốt A3]**, 6 bảng của Lịch, Diễn đàn (thêm 28/12/2026) và 3 bảng đường dẫn chia sẻ và điểm Đại sứ (thêm 29/12/2026). Tên của 47 bảng đầu và 9 bảng mới là **[Đề xuất]**. Chi tiết cột ở `docs/phan-tich-backend.md` mục 4.

**Tài khoản: 13 bảng** (module chủ: Tài khoản)

| Bảng | Lưu gì |
|---|---|
| `users` | ID tài khoản (`public_id`), số điện thoại, email, mật khẩu đã băm, họ tên, vai trò, trạng thái tài khoản, quyền viết bài |
| `author_profiles` | Trường, tỉnh, khối dạy, môn của tác giả |
| `user_interests` | Môn và lớp quan tâm để nhận email tuần |
| `email_preferences` | Có nhận email tuần không |
| `terms_versions`, `terms_acceptances`, `terms_notices` | Phiên bản điều khoản, lần đồng ý, lần báo phiên bản mới |
| `sessions`, `login_attempts`, `password_resets` | Phiên đăng nhập, lần đăng nhập sai, mã đặt lại mật khẩu |
| `account_events` | Lịch sử đổi trạng thái và sửa hồ sơ |
| `account_deletion_requests` | Đề nghị xoá tài khoản chờ Admin |
| `internal_devices` | Thiết bị của nhân viên, để không tính lượt đọc |

**Danh mục: 6 bảng** (Phân loại; riêng hai bảng cuối thuộc Admin)

| Bảng | Lưu gì |
|---|---|
| `provinces` | 34 tỉnh thành |
| `taxonomy_nodes` | Cây Môn → Lớp → Nhóm → Chuyên đề |
| `genres`, `tags` | 4 thể loại, thẻ tự do |
| `holidays`, `banned_words` | Ngày nghỉ lễ, từ cấm |

**Bài viết: 8 bảng** (Studio giữ nội dung; Duyệt bài giữ trạng thái và ba bảng `review_*`)

| Bảng | Lưu gì |
|---|---|
| `articles` | Mỗi bài một dòng: tác giả, trạng thái, bản đang hiển thị, bản đang soạn |
| `article_revisions` | Mỗi phiên bản của bài: tiêu đề, sa-pô, nội dung JSON, bản chụp tác giả |
| `revision_topics`, `revision_grades`, `revision_tags` | Chuyên đề, lớp, thẻ của từng phiên bản |
| `review_submissions` | Mỗi lần gửi duyệt và hạn duyệt tính lúc gửi |
| `review_events` | Nhật ký đổi trạng thái bài |
| `review_comments` | Góp ý của Staff, gắn vào mã khối |

`articles` là bảng chung của hai module: Studio chỉ ghi con trỏ bản đang soạn, còn trạng thái và bản đang hiển thị chỉ do Duyệt bài ghi **[Chốt A2]**.

**Tệp: 4 bảng** (Studio)

| Bảng | Lưu gì |
|---|---|
| `media` | Ảnh, video, ảnh LCD: chủ sở hữu, bài dùng, đường dẫn |
| `cover_library` | Kho ảnh bìa chung |
| `illustrations`, `illustration_variants` | Hình minh họa và các kiểu nét, màu |

**Tương tác và số liệu: 11 bảng** (Tương tác)

| Bảng | Lưu gì |
|---|---|
| `comments`, `comment_reports`, `comment_actions` | Bình luận, báo cáo, thao tác kiểm duyệt |
| `device_blocks` | Thiết bị hoặc IP bị chặn |
| `article_likes`, `saved_articles` | Lượt thích theo thiết bị, bài đã lưu theo tài khoản |
| `article_views` | Lượt đọc, không trùng theo (bài, thiết bị, ngày) |
| `reader_events` | Thời gian đọc, lượt "Bấm thử" |
| `share_links` **[Đề xuất]** | Bài hoặc sự kiện mỗi tài khoản đã chia sẻ |
| `share_visits` **[Đề xuất]** | Người truy cập từ đường dẫn, không trùng theo (đường dẫn, thiết bị) |
| `ambassador_scores` **[Đề xuất]** | Điểm Đại sứ Lan tỏa theo (tài khoản, tháng) |

**Thông báo: 6 bảng** (Thông báo; riêng `outbox` thuộc Nền tảng chung, module nào cũng ghi được)

| Bảng | Lưu gì |
|---|---|
| `notifications` | Thông báo trong web |
| `outbox` | Việc cần làm sau, chờ việc nền xử lý |
| `email_messages` | Từng email: trạng thái, số lần thử, lỗi |
| `digest_runs`, `digest_deliveries`, `digest_clicks` | Đợt gửi email tuần, từng người nhận, từng lượt bấm |

**Lịch: 2 bảng** (Lịch) **[Đề xuất]**

| Bảng | Lưu gì |
|---|---|
| `events` | Sự kiện: tên, loại, thời gian, mô tả, địa điểm, đường dẫn đăng ký và tham gia, trạng thái (Bình thường, Đã huỷ) |
| `event_notices` | Ai đã nhận thông báo sự kiện nào, để báo lại đúng người khi đổi thời gian hoặc huỷ |

**Diễn đàn: 4 bảng** (Diễn đàn) **[Đề xuất]**

| Bảng | Lưu gì |
|---|---|
| `forum_categories` | 6 chuyên mục theo môn và các chuyên mục chung do Admin tạo |
| `forum_posts` | Mỗi bài một dòng: người đăng, chuyên mục, trạng thái, bản đang hiển thị, bản chờ duyệt, ngày hiện lần đầu, số bình luận |
| `forum_revisions` | Tiêu đề, nội dung (chữ, ảnh, công thức), thời điểm gửi, hạn duyệt tính lúc gửi |
| `forum_reviews` | Kết quả duyệt từng phiên bản, người duyệt, lý do từ chối hoặc gỡ |

Bình luận Diễn đàn nằm trong bảng `comments` của module Tương tác, thêm cột trỏ tới `forum_posts` **[Đề xuất]**. Nhờ vậy bình luận ở hai nơi dùng chung lọc tự động, báo cáo, kiểm duyệt và hàng chờ. Ảnh của bài Diễn đàn nằm trong bảng `media`.

**Quản trị: 2 bảng** (Admin): `audit_log` (nhật ký, chỉ thêm, không sửa, không xoá) và `settings` (tham số Admin chỉnh được).

**Thêm 2 bảng [Chốt A3]**, vì tài liệu cần mà danh sách 47 bảng ban đầu chưa có:

| Bảng | Vì sao cần |
|---|---|
| `illustration_topics` | Đặc tả mục 4.2 coi 8 chủ đề hình là danh mục có thể bổ sung sau |
| `monthly_counters` | Bản backend mục 9.1 đề xuất đếm số tài khoản đã xoá theo tháng mà không giữ thông tin cá nhân |

**Quan hệ chính**
- Một `users` có nhiều `articles`. Một `articles` có nhiều `article_revisions`.
- `articles` trỏ tới hai phiên bản: bản đang hiển thị và bản đang soạn. Nhờ vậy bài đang sửa vẫn đọc được bản cũ.
- `review_comments` gắn với phiên bản **và** mã khối, không gắn với vị trí chữ.
- `comments` trỏ tới bình luận gốc, chỉ một tầng; mỗi bình luận thuộc một bài tạp chí hoặc một bài Diễn đàn.
- Một `forum_posts` có nhiều `forum_revisions`, giống cách `articles` trỏ tới bản đang hiển thị và bản chờ duyệt.

### 2.4 API gồm những endpoint nào

Tiền tố chung là `/api/v1`, trừ nhóm `/e`. Danh sách là **[Đề xuất]**, trừ 5 endpoint có dấu ★ đã chốt **[Chốt A4]**: đặc tả cần nhưng bản backend ban đầu chưa liệt kê.

**Đọc công khai** (Next.js gọi)

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| GET | `/public/home` | Dữ liệu trang chủ |
| GET | `/public/articles/{id}` | Một bài đã xuất bản |
| GET | `/public/articles/{id}/comments` ★ | Bình luận đang hiển thị của bài |
| GET | `/public/listing?subject=&grade=&topic=&genre=&exam=` | Danh sách bài có lọc |
| GET | `/public/authors/{id}` | Trang tác giả |
| GET | `/public/community?period=&subject=&level=&province=` | Số liệu và bảng xếp hạng |
| GET | `/public/search?q=` | Tìm kiếm |
| GET | `/public/archive/{nam}/{thang}` | Bài theo tháng |
| GET | `/public/taxonomy` | Cây chuyên đề |
| GET | `/public/provinces` ★ | 34 tỉnh, dùng cho form đăng ký và bộ lọc |
| GET | `/public/terms/current` ★ | Điều khoản hiện hành, dùng cho form đăng ký |
| GET | `/public/events?loai=&da-dien-ra=` | Lịch: sự kiện sắp tới hoặc đã diễn ra |
| GET | `/public/events/{id}` | Một sự kiện |
| GET | `/public/forum?category=` | Danh sách bài Diễn đàn đang hiển thị |
| GET | `/public/forum/{id}` | Một bài Diễn đàn, kèm bình luận và số bình luận |

**Tài khoản**

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| POST | `/auth/register` | Đăng ký; `kind` là nhận tin hoặc tác giả |
| POST | `/auth/login`, `/auth/logout` | Đăng nhập, đăng xuất |
| POST | `/auth/password-reset/request`, `/auth/password-reset/confirm` | Quên mật khẩu |
| GET, PUT | `/me` | Xem, sửa hồ sơ |
| PUT | `/me/password`, `/me/interests` | Đổi mật khẩu; đổi môn, lớp quan tâm |
| POST | `/me/author-application` | Xin quyền viết bài, hoặc gửi lại sau khi bị từ chối |
| POST | `/me/delete` | Xoá ngay hoặc tạo đề nghị xoá, tuỳ điều kiện |
| DELETE | `/me/delete-request` | Huỷ đề nghị xoá |
| GET, POST, DELETE | `/me/saved` | Bài đã lưu |
| POST | `/me/saved/merge` | Gộp bài đã lưu trên trình duyệt |
| GET, POST | `/me/activity`, `/me/shares` **[Đề xuất]** | Xem hoạt động của mình; ghi một lần chia sẻ |
| GET | `/notifications` | Danh sách thông báo |
| POST | `/notifications/read` | Đánh dấu đã đọc |

**Studio và tệp**

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| GET | `/articles/mine?status=` | Bài của tôi |
| POST | `/articles` | Tạo bài |
| GET | `/articles/{id}` ★ | Mở bài của mình để soạn, kèm góp ý của Staff |
| PUT | `/articles/{id}/draft` | Lưu nháp, kèm `lock_version` |
| POST | `/articles/{id}/submit`, `/withdraw`, `/revise`, `/copy` | Gửi duyệt, rút bài, tạo bản sửa, chép bài bị từ chối |
| DELETE | `/articles/{id}` | Xoá bài chưa từng xuất bản |
| DELETE | `/articles/{id}/revision` ★ | Bỏ bản sửa đang soạn của bài đã xuất bản |
| POST | `/media`, `/media/lcd` | Tải ảnh, video; tải ảnh LCD |
| GET | `/covers`, `/illustrations` | Tìm ảnh bìa, hình minh họa |
| POST | `/illustrations/proposals` | Đề xuất hình tự vẽ |

**Duyệt bài** (Staff, Admin)

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| GET | `/review/queue` | Hàng chờ bài |
| POST | `/review/{article}/open`, `/review/{article}/close` | Mở, đóng bài; đặt và bỏ dấu "đang được xem" |
| GET | `/review/{rev}/diff` | So sánh với bản đang hiển thị |
| POST | `/review/{rev}/comments` | Góp ý vào một khối |
| POST | `/review/{rev}/decision` | Duyệt, trả về, từ chối |
| GET | `/review/{article}/history` | Lịch sử phiên bản |

**Tương tác** (mọi người)

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| POST | `/articles/{id}/comments` | Bình luận, trả lời |
| POST | `/comments/{id}/report` | Báo cáo bình luận |
| POST | `/comments/{id}/author-hide` | Tác giả ẩn tạm trên bài của mình |
| POST | `/articles/{id}/like` | Thích |
| POST | `/views`, `/events` | Ghi lượt đọc; ghi thời gian đọc và lượt bấm thử |

**Diễn đàn** (tài khoản đã đăng nhập)

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| GET | `/forum/mine` | Bài Diễn đàn của tôi, kể cả bài chờ duyệt, bị từ chối |
| POST | `/forum` | Đăng bài |
| PUT, DELETE | `/forum/{id}` | Sửa bài (bản sửa chờ duyệt), xoá bài của mình |
| POST | `/forum/{id}/comments` | Bình luận, trả lời |
| POST | `/forum/comments/{id}/owner-hide` | Người đăng ẩn tạm bình luận trên bài của mình |

Đường dẫn `/events` ở trên là sự kiện người đọc, có sẵn từ trước. Để khỏi nhầm, sự kiện của Lịch dùng `/public/events` và `/admin/calendar` **[Đề xuất]**.

**Quản trị** (tiền tố `/admin`)

| Đường dẫn | Việc | Ai gọi được |
|---|---|---|
| `/accounts`, `/users` | Hàng chờ tài khoản, đề nghị xoá, vai trò, tạm khóa | Admin |
| `/taxonomy`, `/covers`, `/illustrations` | Danh mục, kho ảnh, thư viện hình | Admin |
| `/articles/{id}/remove`, `/articles/{id}/restore` | Gỡ, khôi phục bài | Admin |
| `/articles/{id}/pin` | Ghim bài nổi bật | Staff, Admin |
| `/comments`, `/blocks` | Kiểm duyệt bình luận, chặn | Staff, Admin |
| `/reports`, `/reports/export.xlsx` | Báo cáo, xuất Excel | Admin; Staff một phần |
| `/audit` | Nhật ký hoạt động | Admin; Staff chỉ nhật ký bài và bình luận |
| `/settings`, `/holidays`, `/terms` | Tham số, ngày nghỉ lễ, điều khoản | Admin |
| `/banned-words` | Từ cấm | Admin; thêm Staff là **[Đề xuất]** |
| `/calendar` | Tạo, sửa, huỷ, xoá sự kiện | Staff, Admin |
| `/forum/queue`, `/forum/{rev}/decision`, `/forum/{id}/remove` | Hàng chờ bài Diễn đàn, duyệt, từ chối, gỡ | Staff, Admin |
| `/forum/categories` | Chuyên mục Diễn đàn | Admin |

**Đường dẫn trong email** (không cần đăng nhập, mã có chữ ký)

| Phương thức | Đường dẫn | Việc |
|---|---|---|
| GET | `/e/c/{mã}` | Đếm lượt bấm rồi chuyển tới bài |
| GET, POST | `/e/quan-tam/{mã}` | Đổi môn, lớp quan tâm |
| POST | `/e/huy/{mã}` | Hủy email tuần một lần bấm. Mở bằng GET thì **không** hủy, vì bộ quét thư có thể tự mở đường dẫn |

Ngoài ra có `/healthz` để kiểm tra hệ thống còn chạy, chỉ gọi trong mạng nội bộ **[Chốt A4]**.

### 2.5 Phân quyền

Backend kiểm tra theo **bốn lớp**, thiếu một lớp là từ chối:
1. **Đăng nhập chưa?** Phiên lưu ở database, trình duyệt giữ cookie. Nhờ vậy khóa tài khoản có hiệu lực ngay **[Đề xuất]**.
2. **Vai trò có quyền không?** Theo bảng dưới.
3. **Trạng thái có cho phép không?** Theo hai trường trạng thái của tài khoản.
4. **Có phải của mình không?** Tác giả chỉ sửa bài của mình, chỉ ẩn tạm bình luận trên bài của mình. Ảnh tự tải lên chỉ chèn được vào đúng bài đó. Người đăng bài Diễn đàn chỉ sửa bài và ẩn tạm bình luận trên bài của mình.

**Quyền theo vai trò [Chốt]**

| Việc | Khách | GV nhận tin | GV tác giả | Staff | Admin |
|---|---|---|---|---|---|
| Đọc, tìm, bấm thử, In/PDF | ✓ | ✓ | ✓ | ✓ | ✓ |
| Bình luận, thích, lưu, báo cáo | ✓ | ✓ | ✓ | ✓ | ✓ |
| Xem Lịch, đọc Diễn đàn | ✓ | ✓ | ✓ | ✓ | ✓ |
| Đăng bài, bình luận trên Diễn đàn | | ✓ | ✓ | ✓ | ✓ |
| Nhận thông báo sự kiện mới | | ✓ | ✓ | | |
| Nhận email tuần | | ✓ | Nếu chọn môn, lớp | Nếu tự chọn | Nếu tự chọn |
| Viết, gửi duyệt, sửa bài của mình | | | ✓ | ✓ | ✓ |
| Ẩn tạm bình luận trên bài của mình | | | ✓ | ✓ | ✓ |
| Duyệt, trả về, từ chối bài (kể cả bài của mình) | | | | ✓ | ✓ |
| Kiểm duyệt bình luận, chặn thiết bị | | | | ✓ | ✓ |
| Ghim bài nổi bật | | | | ✓ | ✓ |
| Tạo, sửa, huỷ, xoá sự kiện; duyệt bài Diễn đàn | | | | ✓ | ✓ |
| Xem báo cáo, nhật ký | | | | Một phần | ✓ |
| Gỡ, khôi phục bài | | | | | ✓ |
| Duyệt quyền viết bài, khóa, xác nhận xoá tài khoản | | | | | ✓ |
| Vai trò, danh mục, kho ảnh, chuyên mục Diễn đàn, cài đặt | | | | | ✓ |

Staff xem và xuất được báo cáo Duyệt bài, Nội dung, Người đọc, Bình luận; chỉ xem báo cáo Mục tiêu. Staff **không** xem báo cáo Giáo viên và nhật ký quản trị.

**Quyền theo trạng thái [Chốt]**

| Trạng thái | Đăng nhập | Soạn nháp | Gửi duyệt |
|---|---|---|---|
| Hoạt động, chưa xin quyền viết bài | ✓ | | |
| Hoạt động, đang chờ duyệt hoặc bị từ chối quyền viết bài | ✓ | ✓ | |
| Hoạt động, đã được duyệt quyền viết bài | ✓ | ✓ | ✓ |
| Tạm khóa hoặc đã xoá | | | |

Đăng bài, bình luận Diễn đàn chỉ cần tài khoản Hoạt động, không phụ thuộc quyền viết bài.

Staff và Admin đang hoạt động luôn soạn và gửi duyệt được.

---

## 3. Năm điểm dễ hỏng nhất

Năm điểm này do Claude chọn theo hai tiêu chí: khả năng xảy ra và mức ảnh hưởng tới người dùng. Rủi ro về tiến độ nằm ở `docs/Plan.md` mục 7.

### Rủi ro 1. Khối CASIO phụ thuộc hai máy giả lập

- **Vì sao dễ hỏng:** hai máy chạy ở địa chỉ riêng, ngoài mã nguồn tạp chí. Từ 28/12/2026 tạp chí dùng hai kho giả lập của An Yênnn, đã có đủ lệnh; nhưng hai máy chưa có địa chỉ thật (M27), và quên khai báo tên miền khi đóng gói thì máy im lặng.
- **Dấu hiệu:** khung giả lập trống, hoặc gửi `hello` mà không có trả lời. Giả lập im lặng, không báo lỗi.
- **Phòng trước:**
  - Có địa chỉ thật cho hai máy trước 31/3/2027, rồi thử cả hai trên tên miền thật.
  - Chép bộ hình phím về máy chủ tạp chí **[Chốt]**, để bài đã đăng vẫn đọc được khi giả lập lỗi.
  - Chờ 3 giây không có trả lời thì báo rõ cho người dùng.
  - Kiểm tra tự động mỗi ngày xem hai máy còn nhúng được không **[Chốt A5]**.
- **Khi đã hỏng:** bài cũ vẫn đọc bình thường, chỉ "Bấm thử" và chèn khối mới bị dừng. Hiện **chưa có phương án dự phòng** khi ra mắt **[Chốt]**. Nếu tới 31/3/2027 chưa xong thì An Yênnn quyết định lại.

### Rủi ro 2. Email tuần 15.000 thư bị chặn, vào Spam hoặc gửi trùng

- **Vì sao dễ hỏng:** thư gửi dồn vào một buổi sáng. IT chưa xác nhận hạn mức gửi. Tên miền chưa đăng ký nên chưa có uy tín gửi thư. Email không được xác minh khi đăng ký, nên sẽ có địa chỉ sai.
- **Dấu hiệu:** thư thử vào Spam, số thư bị trả lại tăng, hàng đợi không giảm.
- **Phòng trước:**
  - Khai báo SPF, DKIM, DMARC và gửi thử tới Gmail, Outlook ngay ở giai đoạn G2.
  - Có nút hủy một lần bấm; gửi rải theo hạn mức của IT.
  - Ghi người nhận vào database trước khi gửi, mỗi người một dòng cho mỗi đợt, để chạy lại không gửi trùng.
  - Đặt lớp chống máy đăng ký hàng loạt ở form đăng ký **[Đề xuất]**.
  - Cho email đặt lại mật khẩu và kết quả duyệt đi hàng đợi ưu tiên riêng, để không phải chờ sau 15.000 thư **[Chốt A6]**.
- **Khi đã hỏng:** dừng đợt gửi, sửa nguyên nhân rồi chạy tiếp. Có một khe hở nhỏ: nếu chương trình tắt đúng lúc vừa gửi xong mà chưa kịp ghi "đã gửi", một người có thể nhận hai thư. Với các dòng ở tình trạng chưa rõ này, hệ thống bỏ qua, không gửi lại **[Chốt A6]**. Người đó có thể lỡ thư của một tuần. Nếu IT không gửi được thì cần dịch vụ ngoài, có thể mất phí, An Yênnn quyết định.

### Rủi ro 3. Trình soạn thảo làm mất nội dung hoặc lệch góp ý

- **Vì sao dễ hỏng:** bài gồm nhiều loại khối. Góp ý bám vào mã khối, mà thao tác tách, gộp, dán, hoàn tác dễ làm mã bị trùng hoặc mất. Một người có thể mở cùng bài ở hai thẻ.
- **Dấu hiệu:** góp ý nằm sai đoạn, giáo viên báo mất chữ, backend từ chối bài vì mã khối trùng.
- **Phòng trước:**
  - Thử nghiệm thư viện soạn thảo trước khi làm Studio (T1.11). Không đạt thì đổi thư viện.
  - Backend từ chối mã khối trùng.
  - Mỗi lần lưu gửi kèm `lock_version`. Lệch thì báo "Bài đang được sửa ở nơi khác", không ghi đè.
  - Mất mạng thì giữ tạm trong trình duyệt.
- **Khi đã hỏng:** giữ bản trong trình duyệt để giáo viên chép lại. Khối bị xoá thì góp ý chuyển vào nhóm "Khối đã xoá", không mất.

### Rủi ro 4. Trang đệm hiện dữ liệu cũ hoặc lộ dữ liệu riêng

- **Vì sao dễ hỏng:** trang công khai được lưu đệm ở Cloudflare. Next.js cũng có thể có lớp đệm riêng; các tài liệu trước chưa nhắc tới lớp này. Bài đã gỡ có thể vẫn hiện nếu sót một lớp. Nặng hơn, nếu đệm nhầm trang của người đã đăng nhập thì người khác thấy dữ liệu của họ.
- **Dấu hiệu:** bài vừa duyệt không hiện, bài đã gỡ vẫn mở được, trang công khai có số điện thoại hoặc email.
- **Phòng trước:**
  - Chỉ đệm trang công khai. `/api`, `/e`, `/studio`, `/admin` không bao giờ được đệm.
  - Lệnh xoá đệm đi qua outbox để lỗi thì tự thử lại, và xoá **cả hai lớp**: Next.js trước, Cloudflare sau **[Chốt A7]**.
  - Đặt hạn đệm ngắn, ví dụ 5 phút, để sót thì cũng tự hết **[Chốt A7]**. Con số cụ thể chọn khi lập trình.
  - API công khai dùng kiểu "tác giả công khai", không có trường số điện thoại và email. Mỗi lần đẩy mã có phép quét tự động.
- **Khi đã hỏng:** xoá toàn bộ đệm Cloudflare. Nếu lộ dữ liệu thì tạm tắt đệm, tìm nguyên nhân rồi mới bật lại.

### Rủi ro 5. Một máy chủ hỏng là cả hệ thống dừng

- **Vì sao dễ hỏng:** mọi khối chạy trên một máy. Chưa biết cấu hình máy. Bộ công nghệ cần khoảng 1,4–2,6GB RAM, là con số ước lượng, chưa đo và chưa tính 15.000 tài khoản. Đĩa đầy thì database ngừng ghi.
- **Dấu hiệu:** RAM hoặc đĩa trên 80% **[Chốt A8]**, việc nền ứ lại, `/healthz` báo lỗi.
- **Phòng trước:**
  - Máy tối thiểu 4GB RAM. Đặt giới hạn RAM cho từng khối, nhất là giám sát và nén ảnh **[Chốt A8]**.
  - Sao lưu database và tệp mỗi ngày, giữ tối thiểu 14 bản **[Chốt]**, có ít nhất một bản ở máy khác.
  - Mỗi tháng khôi phục thử một lần.
  - Đặt thêm một phép kiểm tra từ bên ngoài, vì giám sát nằm cùng máy thì máy hỏng sẽ không gửi được cảnh báo **[Chốt A8]**.
- **Khi đã hỏng:** dựng lại bằng Docker Compose trên máy khác rồi khôi phục từ bản sao lưu. Sao lưu mỗi đêm nghĩa là có thể **mất tối đa khoảng một ngày dữ liệu**. An Yênnn chấp nhận mức này 24/12/2026, nên sao lưu mỗi đêm một lần là đủ.

---

## 4. Điểm đã duyệt và điểm còn chờ

**Tám nhóm An Yênnn duyệt 24/12/2026**

| # | Nội dung | Mục |
|---|---|---|
| A1 | Mỗi bảng có một module chủ, chỉ module chủ được ghi | 2.2 |
| A2 | Hàm đổi trạng thái bài đặt ở module Duyệt bài; Studio chỉ ghi con trỏ bản đang soạn | 2.2, 2.3 |
| A3 | Thêm hai bảng `illustration_topics`, `monthly_counters` | 2.3 |
| A4 | Thêm 5 endpoint có dấu ★; `/healthz` chỉ mở trong mạng nội bộ | 2.4 |
| A5 | Kiểm tra tự động mỗi ngày xem hai máy giả lập còn nhúng được không | 3, rủi ro 1 |
| A6 | Hàng đợi ưu tiên riêng cho email quan trọng; dòng email tuần chưa rõ kết quả thì bỏ qua, không gửi lại | 3, rủi ro 2 |
| A7 | Xoá cả hai lớp đệm qua outbox; hạn đệm ngắn | 3, rủi ro 4 |
| A8 | Giới hạn RAM từng khối, cảnh báo ở mức 80%, kiểm tra từ bên ngoài | 3, rủi ro 5 |

**Còn chờ thông tin**

| Cần gì | Ai trả lời | Ảnh hưởng |
|---|---|---|
| Đăng ký tên miền `bitexedujournal.com` | An Yênnn | HTTPS, email, khai báo với giả lập |
| Cấu hình máy chủ, chỗ sao lưu, đường quản trị, giấy phép AGPLv3 (M6) | IT | Khối Giám sát, rủi ro 5 |
| Có gửi được 15.000 thư mỗi tuần không (M7) | IT | Máy chủ email, rủi ro 2 |
| Địa chỉ đặt hai máy giả lập, quyền dùng mã nền (M27) | An Yênnn | Khối CASIO, rủi ro 1 |
