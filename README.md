<p align="center">
  <img src="assets/brand/bitexedu-logo.png" alt="Logo BITEX EDU" width="360">
</p>

# BITEXEDU JOURNAL

Tạp chí trực tuyến để giáo viên viết và chia sẻ bài về ứng dụng máy tính CASIO (fx-580VN X, fx-880BTG PLUS) và phần mềm dạy học.

> **Tình trạng:** đang chuẩn bị, chưa có mã nguồn. Repo hiện chứa tài liệu thiết kế, kế hoạch và dữ liệu tham chiếu. Tiến độ mới nhất ở [ROADMAP.md](ROADMAP.md).

## Vì sao có dự án này

Giáo viên đang chia sẻ cách dùng máy tính CASIO rải rác trên Facebook, Zalo, tệp Word và video. Bài khó tìm lại, thao tác phím khó trình bày, và không ai kiểm tra chất lượng. Tạp chí nhằm hai mục tiêu:

1. Xây dựng cộng đồng giáo viên.
2. Có kho bài mẫu đã kiểm duyệt, tra cứu được theo chương trình GDPT 2018.

Điểm khác biệt là **khối CASIO**: giáo viên bấm máy tính giả lập ngay trong trang soạn bài rồi chèn chuỗi phím vào bài. Người đọc bấm thử lại được trên giả lập.

## Chín phân hệ

| # | Phân hệ | Chức năng chính |
|---|---|---|
| 1 | Cổng đọc | Trang chủ, trang môn, lớp, chuyên đề, bài, tác giả; tìm kiếm; In/PDF |
| 2 | Tài khoản | Đăng ký nhận tin hoặc viết bài, hồ sơ, mật khẩu |
| 3 | Studio soạn bài | Soạn theo khối, công thức, hình minh họa, video, lưu nháp tự động |
| 4 | Khối CASIO | Chèn chuỗi phím và ảnh màn hình từ giả lập, "Bấm thử" |
| 5 | Phân loại | Cây 281 chuyên đề: Môn → Lớp → Nhóm → Chuyên đề |
| 6 | Duyệt bài | Hàng chờ, góp ý theo đoạn, lịch sử phiên bản |
| 7 | Tương tác | Bình luận, thích, lưu bài, chia sẻ |
| 8 | Admin Dashboard | Báo cáo, hàng chờ, người dùng, danh mục, nhật ký |
| 9 | Thông báo | Trong web và email |

**Người dùng:** khách (giáo viên, học sinh), giáo viên nhận tin, giáo viên tác giả, Biên tập viên, Admin. Khách đọc và bình luận được mà không cần đăng nhập.

## Mốc chính

| Thời gian | Nội dung |
|---|---|
| 23/12/2026 – 08/01/2027 | Chốt điều kiện: nhân sự, tên miền, máy chủ |
| 28/12/2026 – 15/01/2027 | Mockup, bộ bổ sung cho máy giả lập |
| 04/01 – 09/04/2027 | Lập trình 9 phân hệ |
| 05/04 – 23/04/2027 | Nghiệm thu và thí điểm |
| 26 – 29/04/2027 | Ra mắt |
| Đến 31/12/2027 | Mục tiêu 15.000 tài khoản giáo viên |

Các giai đoạn có phần chạy song song. Chi tiết ở [docs/Plan.md](docs/Plan.md).

## Kiến trúc dự kiến

| Phần | Công nghệ |
|---|---|
| Cổng đọc | Next.js, cài được như ứng dụng (PWA) |
| Studio, Biên tập, Quản trị | React |
| API và việc nền | Go + Gin, Asynq + Valkey |
| Dữ liệu và tệp | PostgreSQL, SeaweedFS |
| Hạ tầng | Cloudflare, Nginx, Docker, máy chủ của công ty |

Sơ đồ, module, bảng dữ liệu và API ở [ARCHITECTURE.md](ARCHITECTURE.md).

## Nên đọc gì

| Bạn muốn | Đọc |
|---|---|
| Hiểu nhanh sản phẩm: ai dùng, để làm gì | [docs/intent.md](docs/intent.md) |
| Xem mọi quyết định và bản phác giao diện | [docs/de-xuat-tong-quan.html](docs/de-xuat-tong-quan.html) (tải về, mở bằng trình duyệt) |
| Biết từng chức năng phải chạy thế nào | [docs/dac-ta-he-thong.md](docs/dac-ta-he-thong.md) |
| Lập trình giao diện | [docs/phan-tich-frontend.md](docs/phan-tich-frontend.md) |
| Lập trình máy chủ | [docs/phan-tich-backend.md](docs/phan-tich-backend.md) |
| Biết kế hoạch, tiêu chí hoàn thành từng việc | [docs/Plan.md](docs/Plan.md) |
| Biết việc nào đang làm, đang chờ, đang kẹt | [ROADMAP.md](ROADMAP.md) |
| Xem điều khoản đăng ký (bản nháp) | [docs/dieu-khoan-dang-ky-v1.md](docs/dieu-khoan-dang-ky-v1.md) |

Nếu các tài liệu khác nhau, theo `docs/de-xuat-tong-quan.html`.

## Cấu trúc thư mục

```
├── README.md          Giới thiệu dự án
├── ROADMAP.md         Bảng việc và trạng thái 88 task
├── ARCHITECTURE.md    Kiến trúc hệ thống
├── CLAUDE.md          Hướng dẫn cho Claude Code
├── docs/              Đề xuất, đặc tả, phân tích, kế hoạch, sơ đồ
├── References/        Chương trình GDPT 2018, cây chuyên đề, 34 tỉnh thành
├── assets/brand/      Logo BITEX EDU
└── Rules/             Tệp van-hanh, chưa có nội dung
```

## Quy ước khi đóng góp

- Làm trên nhánh riêng và mở pull request vào `main`.
- Bắt đầu một task thì cập nhật trạng thái trong `ROADMAP.md` trước; cách cập nhật ở mục 5 của tệp đó.
- Trong tài liệu, `[Chốt]` là điều An Yênnn đã quyết định, `[Đề xuất]` là điều đang chờ duyệt, `[Mở]` là câu chưa có lời giải.
- Không sửa nội dung các tệp `References/chuong-trinh-*.md`, không chỉnh logo trong `assets/brand/`.

**Phụ trách sản phẩm:** An Yênnn
