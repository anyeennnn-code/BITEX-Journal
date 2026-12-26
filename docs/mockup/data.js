// Dữ liệu của mockup. Tên người, trường, bài viết và số liệu là ví dụ minh họa.
// PHIM: vị trí phím trên assets/fx580.webp (khung 490 x 1000), đo từ giả lập fx-580VN X ngày 24/12/2026.
const PHIM={"shift": [44.4, 357.1, 45.9, 45.9, "SHIFT"], "alpha": [106.2, 357.1, 45.9, 45.9, "ALPHA"], "cursor-up": [202.4, 357.1, 83.9, 41.9, "▲"], "cursor-left": [163.1, 382, 49.8, 56.3, "◀"], "cursor-right": [275.8, 382, 49.8, 56.3, "▶"], "cursor-down": [202.4, 420, 83.9, 41.9, "▼"], "menu": [336.1, 357.1, 45.9, 45.9, "MENU"], "on": [397.9, 357.1, 45.9, 45.9, "ON"], "optn": [41.9, 443.9, 58.1, 34.1, "OPTN"], "calc": [111.3, 443.9, 58.1, 34.1, "CALC"], "integral": [319.6, 443.9, 58.1, 34.1, "tích phân"], "input-x": [389, 443.9, 58.1, 34.1, "x"], "fraction": [41.9, 502.2, 58.1, 34.1, "phân số"], "sqrt": [111.3, 502.2, 58.1, 34.1, "√"], "square": [180.8, 502.2, 58.1, 34.1, "x²"], "power": [250.2, 502.2, 58.1, 34.1, "xⁿ"], "logn": [319.6, 502.2, 58.1, 34.1, "logₐ"], "ln": [389, 502.2, 58.1, 34.1, "ln"], "negative": [41.9, 560.6, 58.1, 34.1, "(−)"], "dms": [111.3, 560.6, 58.1, 34.1, "độ phút giây"], "reciprocal": [180.8, 560.6, 58.1, 34.1, "x⁻¹"], "sin": [250.2, 560.6, 58.1, 34.1, "sin"], "cos": [319.6, 560.6, 58.1, 34.1, "cos"], "tan": [389, 560.6, 58.1, 34.1, "tan"], "sto": [41.9, 618.9, 58.1, 34.1, "STO"], "eng": [111.3, 618.9, 58.1, 34.1, "ENG"], "open-paren": [180.8, 618.9, 58.1, 34.1, "("], "close-paren": [250.2, 618.9, 58.1, 34.1, ")"], "toggle-exact": [319.6, 618.9, 58.1, 34.1, "S⇔D"], "memory-add": [389, 618.9, 58.1, 34.1, "M+"], "d7": [41.9, 681.5, 70.5, 48.9, "7"], "d8": [125.1, 681.5, 70.5, 48.9, "8"], "d9": [208.4, 681.5, 70.5, 48.9, "9"], "delete": [291.6, 681.5, 70.5, 48.9, "DEL"], "clear": [374.8, 681.5, 70.5, 48.9, "AC"], "d4": [41.9, 749.9, 70.5, 48.9, "4"], "d5": [125.1, 749.9, 70.5, 48.9, "5"], "d6": [208.4, 749.9, 70.5, 48.9, "6"], "multiply": [291.6, 749.9, 70.5, 48.9, "×"], "divide": [374.8, 749.9, 70.5, 48.9, "÷"], "d1": [41.9, 818.3, 70.5, 48.9, "1"], "d2": [125.1, 818.3, 70.5, 48.9, "2"], "d3": [208.4, 818.3, 70.5, 48.9, "3"], "add": [291.6, 818.3, 70.5, 48.9, "+"], "subtract": [374.8, 818.3, 70.5, 48.9, "−"], "d0": [41.9, 886.7, 70.5, 48.9, "0"], "dot": [125.1, 886.7, 70.5, 48.9, "."], "times10": [208.4, 886.7, 70.5, 48.9, "×10ˣ"], "ans": [291.6, 886.7, 70.5, 48.9, "Ans"], "equals": [374.8, 886.7, 70.5, 48.9, "="]};
// Chuỗi mẫu đã bấm trên giả lập thật; assets/lcd/NN.png là màn hình sau phím thứ NN.
const CHUOI=['menu','d8','input-x','square','subtract','d4','input-x','add','d3','equals','equals','d0','equals','d4','equals','d1','equals','equals','cursor-down','cursor-down'];
const NHOM=[[0,2,'Mở chức năng Table'],[2,10,'Nhập f(x) rồi xác nhận'],[10,11,'Bỏ trống g(x)'],[11,17,'Từ 0 đến 4, bước 1'],[17,18,'Lập bảng'],[18,20,'Xuống dòng x = 2']];
const MON={toan:'Toán',ly:'Vật lý',hoa:'Hóa học',sinh:'Sinh học',khtn:'KHTN',khac:'Khác'};
const x='<i class="m">x</i>',y='<i class="m">y</i>',f='<i class="m">f</i>';
const X2=x+'<sup>2</sup>';

const BAI=[
 {t:'h',v:'Đề bài'},
 {t:'p',v:`Cho hàm số ${y} = ${X2} − 4${x} + 3. Khi chưa học công thức tọa độ đỉnh, học sinh có thể tìm đỉnh của parabol từ bảng giá trị hay không?`},
 {t:'hinh',v:'parabol',c:'Năm điểm trong bảng giá trị nằm đối xứng qua đường thẳng x = 2.'},
 {t:'h',v:'Mục tiêu dùng trong bài dạy'},
 {t:'p',v:'Học sinh nhận ra trục đối xứng từ các cặp giá trị bằng nhau, nêu dự đoán về đỉnh, rồi dùng công thức để kiểm tra dự đoán đó.'},
 {t:'h',v:'Các bước thực hiện'},
 {t:'p',v:'Mở chức năng Table, nhập hàm số, chọn khoảng giá trị từ 0 đến 4 với bước 1. Máy hỏi thêm hàm g(x); bài này không dùng nên bấm = để bỏ qua.'},
 {t:'casio',k:CHUOI,l:20,c:'Bảng dừng ở x = 2, f(x) = −1.'},
 {t:'p',v:`Đọc cột ${f}(${x}): giá trị giảm từ 3 xuống −1 rồi tăng trở lại 3. Hai số hạng cách đều ${x} = 2 thì bằng nhau.`},
 {t:'bang'},
 {t:'p',v:'Công thức hoành độ đỉnh cho cùng kết quả:'},
 {t:'ct',v:'<math display="block"><mi mathvariant="normal">x</mi><mo>=</mo><mo>−</mo><mfrac><mi mathvariant="normal">b</mi><mrow><mn>2</mn><mi mathvariant="normal">a</mi></mrow></mfrac><mo>=</mo><mfrac><mn>4</mn><mn>2</mn></mfrac><mo>=</mo><mn>2</mn><mo>,</mo><mspace width="1em"/><mi mathvariant="normal">f</mi><mo>(</mo><mn>2</mn><mo>)</mo><mo>=</mo><mo>−</mo><mn>1</mn></math>'},
 {t:'h',v:'Ví dụ áp dụng vào một chuyên đề'},
 {t:'p',v:`Xét ${y} = −2${X2} + 6${x} − 1 trên đoạn từ 0 đến 3, bước 1. Bảng cho −1, 3, 3, −1: hai giá trị lớn nhất bằng nhau tại ${x} = 1 và ${x} = 2, nên đỉnh nằm chính giữa. Đổi bước thành 0,5, học sinh đọc được ${f}(1,5) = 3,5.`},
 {t:'h',v:'Lưu ý khi dùng trên lớp'},
 {t:'nho',v:'Bảng giá trị giúp nêu dự đoán, chưa phải là chứng minh. Sau khi đọc bảng, yêu cầu học sinh viết lại lời giải bằng công thức.'}
];
const ND={
 ngan:(a,b,c,d)=>[{t:'h',v:'Bối cảnh'},{t:'p',v:a},{t:'h',v:'Cách làm'},{t:'p',v:b},{t:'h',v:'Kết quả'},{t:'p',v:c},{t:'h',v:'Bài học rút ra'},{t:'p',v:d}]
};
// Hôm nay của mockup: thứ Sáu 22/10/2027. Hạn duyệt là 3 ngày làm việc kể từ ngày gửi.
const HANG=[
 {id:1,mon:'ly',td:'Đo gia tốc rơi tự do bằng con lắc và chức năng thống kê',tg:'Lê Hoàng Anh',tr:'THPT Chu Văn An, Hà Nội',lop:'Lớp 11',loai:'moi',gui:'14/10',han:'Hạn 19/10, quá 3 ngày làm việc',m:'qua',tl:'Kinh nghiệm dạy học',
  sp:'Mỗi nhóm đo mười lần, nhập số liệu vào máy tính và so sánh độ lệch chuẩn giữa các nhóm.',
  nd:ND.ngan('Lớp có sáu nhóm nhưng chỉ có hai đồng hồ hiện số, nên các nhóm luân phiên đo thời gian mười dao động của con lắc.','Mỗi nhóm ghi mười số đo, nhập vào chế độ thống kê một biến rồi đọc giá trị trung bình và độ lệch chuẩn. Giáo viên ghi kết quả sáu nhóm lên cùng một bảng.','Học sinh chỉ ra được nhóm có số đo phân tán nhất và tự tìm nguyên nhân từ cách thả con lắc.','Nên thống nhất cách bấm đồng hồ trước khi đo để độ lệch giữa các nhóm phản ánh đúng thao tác.')},
 {id:2,mon:'hoa',td:'Cân bằng phương trình hóa học bằng hệ phương trình bậc nhất',tg:'Phạm Thu Hà',tr:'THPT Phan Bội Châu, Nghệ An',lop:'Lớp 10',loai:'moi',gui:'19/10',han:'Đến hạn hôm nay',m:'nay',tl:'Kinh nghiệm dạy học',
  sp:'Đặt ẩn cho hệ số, lập hệ theo từng nguyên tố và giải bằng máy tính.',
  nd:ND.ngan('Nhiều học sinh cân bằng bằng cách thử nên lúng túng khi phương trình có từ bốn chất trở lên.','Gọi hệ số của mỗi chất là một ẩn, viết một phương trình cho mỗi nguyên tố, chọn trước một hệ số bằng 1 rồi giải hệ bằng máy tính.','Học sinh kiểm tra được kết quả bằng cách đếm lại số nguyên tử ở hai vế.','Cách này hỗ trợ kiểm tra. Với phản ứng oxi hóa khử vẫn cần dạy phương pháp thăng bằng electron.')},
 {id:3,mon:'toan',td:'Khảo sát hàm bậc hai bằng bảng giá trị',tg:'Nguyễn Thị Lan',tr:'THPT Lê Quý Đôn, Đà Nẵng',lop:'Lớp 10',loai:'sua',gui:'20/10',han:'Hạn 25/10',m:'',tl:'Kinh nghiệm dạy học',
  sp:'Bản sửa của bài đang hiển thị: thêm lưu ý chọn bước nhảy.',
  nd:ND.ngan('Học sinh lớp 10 thường vẽ parabol từ ba điểm nên đồ thị lệch trục đối xứng.','Lập bảng giá trị quanh đỉnh, mỗi bên lấy ít nhất hai điểm. Khi hoành độ đỉnh không nguyên, chọn bước nhảy 0,5.','Đồ thị cân đối hơn và học sinh tự phát hiện điểm tính sai.','Cho học sinh nêu lý do chọn khoảng giá trị trước khi bấm máy.'),
  cu:{3:'Lập bảng giá trị quanh đỉnh, mỗi bên lấy một điểm.'}},
 {id:4,mon:'khtn',td:'Mô phỏng các pha của Mặt Trăng bằng quả bóng và đèn pin',tg:'Trần Văn Minh',tr:'THCS Nguyễn Du, Huế',lop:'Lớp 6',loai:'moi',gui:'20/10',han:'Hạn 25/10',m:'',xem:'Hoàng Nam',tl:'Kinh nghiệm dạy học',
  sp:'Học sinh tự đứng ở vị trí Trái Đất và quan sát phần sáng của quả bóng.',
  nd:ND.ngan('Hình vẽ trong sách nhìn từ ngoài không gian, nên học sinh khó hình dung vì sao từ mặt đất lại thấy trăng khuyết.','Tắt đèn lớp, đặt một đèn pin làm Mặt Trời. Học sinh cầm quả bóng trắng, xoay người một vòng và vẽ lại phần sáng ở tám vị trí.','Các nhóm xếp đúng thứ tự tám hình vẽ và giải thích được trăng tròn, trăng khuyết.','Cần phòng đủ tối. Nhắc học sinh giơ bóng cao hơn đầu để không che ánh đèn.')},
 {id:5,mon:'toan',td:'Ước lượng chiều cao cột cờ bằng thước đo góc tự làm',tg:'Võ Minh Khoa',tr:'THCS Kim Đồng, Cần Thơ',lop:'Lớp 9',loai:'moi',gui:'21/10',han:'Hạn 26/10',m:'',tl:'Kinh nghiệm dạy học',
  sp:'Tiết thực hành ngoài sân với tỉ số lượng giác của góc nhọn.',
  nd:ND.ngan('Phần lượng giác lớp 9 dễ trở thành bài tập bấm máy nếu học sinh không thấy góc cần đo ở đâu.','Mỗi nhóm đứng cách cột cờ một khoảng đã đo, đọc góc nhìn lên đỉnh cột rồi tính chiều cao bằng tang của góc đó.','Các nhóm so sánh kết quả và thảo luận vì sao phải cộng thêm chiều cao mắt người đo.','Nên chọn khoảng cách để góc nhìn từ 30° đến 60°, vì sai số khi đọc góc nhỏ hơn.')}
];
const CUATOI=[
 {td:'Tìm đỉnh parabol bằng chức năng Table của máy tính',tt:'Nháp',c:'#8d9296',ng:'Sửa hôm nay, 08:42',mo:1},
 {td:'Bất phương trình bậc hai: đọc dấu từ bảng giá trị',tt:'Cần chỉnh sửa',c:'#b36b00',ng:'2 góp ý, trả về 21/10',viec:'Xem góp ý'},
 {td:'Khảo sát hàm bậc hai bằng bảng giá trị',tt:'Đã xuất bản',c:'#176b35',ng:'Bản sửa đang chờ duyệt'},
 {td:'Ba đường conic trong thực tế',tt:'Từ chối',c:'#c8322a',ng:'Trả kết quả 04/10',viec:'Chép thành nháp mới'},
 {td:'Đề kiểm tra giữa kì Toán 10',tt:'Đã gỡ',c:'#1a1a1a',ng:'Lý do: trùng đề đang thi'}
];
const THELOAI={
 casio:['Hướng dẫn giải bằng CASIO','Đề bài, mục tiêu, các bước bấm máy, ví dụ, lưu ý',['Đề bài hoặc tình huống dạy học','Mục tiêu dùng trong bài dạy','Các bước thực hiện','Ví dụ áp dụng vào một chuyên đề','Lưu ý khi dùng trên lớp']],
 pm:['Ứng dụng phần mềm','Cùng bố cục, các bước dùng ảnh chụp hoặc video',['Đề bài hoặc tình huống dạy học','Mục tiêu dùng trong bài dạy','Các bước thực hiện','Ví dụ áp dụng vào một chuyên đề','Lưu ý khi dùng trên lớp']],
 kn:['Kinh nghiệm dạy học','Bối cảnh, cách làm, kết quả, bài học rút ra',['Bối cảnh','Cách làm','Kết quả','Bài học rút ra']],
 de:['Đề và lời giải','Thông tin đề, đề bài, đáp án, lời giải, nhận xét',['Thông tin đề','Đề bài','Đáp án','Lời giải chi tiết','Nhận xét đề']]
};
// Trích References/danh-muc-chu-de-theo-mon-lop.md, Toán lớp 10
const CAY10={'Đại số và Một số yếu tố giải tích':['Khái niệm cơ bản về hàm số và đồ thị','Hàm số bậc hai, đồ thị hàm số bậc hai và ứng dụng','Dấu của tam thức bậc hai. Bất phương trình bậc hai một ẩn','Phương trình quy về phương trình bậc hai'],'Chuyên đề học tập':['10.1 Phương pháp quy nạp toán học. Nhị thức Newton','10.2 Hệ phương trình bậc nhất ba ẩn','10.3 Ba đường conic và ứng dụng']};
// Bài xuất bản lần đầu theo tháng: [Toán, Vật lý, Hóa học, Sinh học, KHTN, Khác, mức mục tiêu]
const THANG={'Tháng 4':[5,2,1,1,1,0,0],'Tháng 5':[5,2,2,1,1,1,0],'Tháng 6':[5,2,1,1,1,1,0],'Tháng 7':[7,3,3,1,2,1,15],'Tháng 8':[6,3,2,2,2,1,15],'Tháng 9':[8,4,3,1,2,1,15],'Tháng 10':[6,3,2,1,1,1,25]};
const TINH={'TP. Đà Nẵng':21,'TP. Hà Nội':18,'TP. Hồ Chí Minh':16,'Nghệ An':12,'TP. Huế':10,'TP. Cần Thơ':8,'9 tỉnh thành khác':14};
const TOP=[['Nguyễn Thị Lan','THPT Lê Quý Đôn, Đà Nẵng, Toán',14],['Lê Hoàng Anh','THPT Chu Văn An, Hà Nội, Vật lý',9],['Phạm Thu Hà','THPT Phan Bội Châu, Nghệ An, Hóa học',7],['Trần Văn Minh','THCS Nguyễn Du, Huế, KHTN',6],['Võ Minh Khoa','THCS Kim Đồng, Cần Thơ, Toán',5]];
const GHICHU={
 'danh-sach':[['An Yênnn yêu cầu','Nút "Chủ đề" thay nút "Menu", có mockup thao tác chọn.'],['Đề xuất','Môn, Lớp, Chuyên đề nằm trong một khung. Chọn môn trước hay lớp trước đều được; mỗi danh sách chỉ hiện mục có trong chương trình.'],['An Yênnn yêu cầu','Môn và Lớp là danh sách sổ xuống.'],['Đề xuất','Khung lọc lúc đầu chỉ có Môn và Lớp. Chọn đủ hai mục thì chuyên đề tương ứng mới hiện ra, xếp theo nhóm. Bấm chuyên đề, hoặc nút Xem bài, để mở danh sách.'],['Chốt','281 mục trong khung lấy từ danh mục chuyên đề đã chốt.'],['Giới hạn','Chỉ có 13 bài ví dụ nên phần lớn chuyên đề còn trống.']],
 'trang-chu':[['Chốt','Thanh đầu có đủ 6 môn, Lớp, Chuyên đề, Tìm kiếm, Đăng ký, Đăng nhập. Ba font, bộ màu Đỏ son tạp chí, ảnh nổi bật lớn, 3 bài mới, dải theo môn, đọc nhiều, cộng đồng, chuỗi chuyên đề.'],['Đề xuất','Máy tính CASIO và bảng giá trị là hình ảnh chủ đạo, vì đó là điều riêng của tạp chí này.'],['Đề xuất','Màu xanh màn hình LCD (#D7E2D7) làm màu nền phụ duy nhất bên cạnh đỏ, đen, trắng.'],['Đề xuất','Dải theo môn là danh sách chữ, không dùng ảnh. Trang nhẹ hơn và vẫn đẹp khi ảnh bìa của giáo viên không đều.'],['Đề xuất','Form nhận tin đặt ngay cuối trang chủ, phục vụ mục tiêu 15.000 tài khoản.'],['Cần chốt','Nhãn chuyên mục đang theo mức đã chốt là 10px, khá nhỏ trên điện thoại. Đề nghị tăng lên 12px.']],
 'bai-viet':[['Chốt','Ba cột: thông tin tác giả, thân bài 640px, mục lục và bài cùng chuyên đề. Điện thoại một cột.'],['Chốt','Bấm phím đang sáng thì chuyển sang phím kế tiếp. Chuỗi phím trong bài vẫn đọc được khi giả lập không mở.'],['Đề xuất','Chuỗi phím chia thành từng nhóm có tên việc. Học sinh theo dõi 6 việc thay vì 20 phím liền nhau. Cần thêm trường "nhóm" vào dữ liệu khối CASIO.'],['Đề xuất','Phím vẽ từ chính mặt máy của giả lập, đúng cách làm CA-04.'],['Phát hiện','Chuỗi phím trong bản phác cũ thiếu hai phím =: một để bỏ trống g(x), một để lập bảng. Chuỗi ở đây đã chạy trên giả lập fx-580VN X ngày 24/12/2026.']],
 'studio':[['Chốt','Chọn thể loại, chèn mẫu bài, bấm máy, chèn khối, kiểm tra rồi gửi duyệt. Không soạn trên điện thoại.'],['Đề xuất','Máy tính, Thông tin bài và Góp ý dùng chung một khung bên phải. Trang soạn không bị che và vừa máy tính bảng nằm ngang.'],['Đề xuất','Vạch đỏ cho biết khối mới sẽ chèn vào đâu.'],['Đề xuất','Danh sách kiểm tra có nút Sửa, đưa thẳng tới ô còn thiếu.'],['Giới hạn','Máy trong mockup chỉ có sẵn hình màn hình cho chuỗi mẫu. Khung Ảnh, Video và máy fx-880BTG PLUS chưa mô phỏng.']],
 'hang-cho':[['Chốt','Quá hạn sau 3 ngày làm việc. Góp ý gắn theo đoạn. Duyệt, Trả về, Từ chối bắt buộc lý do.'],['Đề xuất','Ba cột trên một màn hình: chọn bài, đọc bài, góp ý và quyết định. Biên tập viên không phải chuyển trang.'],['Đề xuất','Bài gần hoặc quá hạn xếp trước. Hạn viết bằng chữ, không chỉ bằng màu.'],['Đề xuất','Bài đang có người khác xem thì tạm khóa nút quyết định để tránh duyệt trùng.'],['Đề xuất','So sánh bản cũ và bản mới ngay trong bài.']],
 'tong-quan':[['Chốt','Bốn con số việc cần xử lý, bảng mục tiêu, bài theo tháng, môn, tỉnh. Biên tập viên không xem báo cáo Giáo viên.'],['Đề xuất','Việc cần xử lý đứng đầu, bấm được để đi tới hàng chờ. Báo cáo đứng sau.'],['Đề xuất','Mức mục tiêu vẽ ngay trên biểu đồ tháng.'],['Đề xuất','Ghi rõ số bài đã gỡ, vì báo cáo tính bài đã gỡ còn trang Cộng đồng thì không.'],['Giới hạn','Mục khác trong thanh bên chưa có màn hình ở mockup này.']]
};
// Ghi chú riêng cho phiên bản Đen tuyền
const GHICHUMAU={dem:[['An Yênnn yêu cầu','Phiên bản Đen tuyền: nền đen tuyền, xanh dương nhạt, nhấn đỏ rượu vang. Bố cục và font giữ nguyên.'],['Đề xuất','Mã màu: đen #000000, xanh nhạt #B5DAF3, đỏ rượu #941B3E.'],['Đề xuất','Đỏ rượu chỉ làm nền nút, mảng và nét trang trí. Đường dẫn và viền đang chọn dùng xanh nhạt, vì đỏ rượu đặt thẳng trên nền đen khó đọc.'],['Đề xuất','Sáu màu theo môn được làm sáng lên khi nằm trên nền đen; bộ màu đã chốt vẫn dùng cho bản Đỏ son.'],['Cần chốt','Quyết định 15/12/2026 là ra mắt chỉ có giao diện sáng, bộ màu Đỏ son. Phiên bản này chưa thay quyết định đó.']],
cam:[['An Yênnn yêu cầu','26/12/2026: giao diện mới, màu và font hiện đại hơn, có chuyển động, bỏ bộ màu đen, xanh dương nhạt, đỏ rượu vang và nền xanh dương của ảnh chân trang. Thêm chân trang có thông tin liên hệ.'],['Đề xuất','Màu: cam #FF6A2B, xanh lục đậm #0F4F35, bạc hà #C9EEDB, vàng #FFCB3D, nền trắng. Sáu màu theo môn giữ như đã chốt.'],['Đề xuất','Font: Bricolage Grotesque cho tiêu đề, Be Vietnam Pro cho thân bài và nút. Cả hai miễn phí theo giấy phép OFL và có đủ dấu tiếng Việt.'],['Đề xuất','Trang chủ có bố cục mới. Máy tính 3D tự bấm chuỗi 20 phím thật rồi dừng; thẻ bài nghiêng theo chuột.'],['An Yênnn yêu cầu','Thư viện bài viết dùng thẻ lật 3D: mặt trước là môn, hình 3D đặc trưng và số bài; mặt sau là chi tiết môn, số bài theo lớp và chủ đề tiêu biểu. Bấm một cột để mở bài của lớp đó. Tên và số chủ đề lấy từ danh mục chương trình, việc chọn chủ đề nào là đề xuất.'],['Đề xuất','Không có chuyển động lặp vô hạn. Thiết bị bật chế độ giảm chuyển động thì xem trang tĩnh, đủ nội dung.'],['Cần chốt','Bản này khác bộ màu Đỏ son và ba font đã chốt. Các quyết định đó giữ nguyên cho tới khi An Yênnn chọn.']]};

// Đơn vị công tác của tác giả (ví dụ), hiện kèm họ tên ở mọi thẻ bài.
const DONVI={'Nguyễn Thị Lan':'THPT Lê Quý Đôn, Đà Nẵng','Lê Hoàng Anh':'THPT Chu Văn An, Hà Nội','Phạm Thu Hà':'THPT Phan Bội Châu, Nghệ An','Trần Văn Minh':'THCS Nguyễn Du, Huế','Võ Minh Khoa':'THCS Kim Đồng, Cần Thơ','Đỗ Mai Phương':'THPT Nguyễn Trãi, Hải Phòng','Bùi Quốc Huy':'THCS Lê Lợi, Lâm Đồng'};
const tacGia=t=>`<b>${t}</b>, ${DONVI[t]}`;
