Dưới đây là nội dung báo cáo dự án Xây dựng Website Quản lý Mượn sách được trình bày dưới dạng ngôn ngữ Markdown, kết hợp giữa cơ cấu tổ chức của tài liệu mẫu và cơ sở dữ liệu yêu cầu thực tế:
BÁO CÁO PHÁT TRIỂN ỨNG DỤNG WEB
Đề tài: XÂY DỰNG WEBSITE QUẢN LÝ MƯỢN SÁCH

--------------------------------------------------------------------------------
CHƯƠNG I: GIỚI THIỆU
1. Đặt vấn đề Trong thời đại công nghệ 4.0, việc quản lý dữ liệu bằng sổ sách truyền thống bộc lộ nhiều hạn chế về thời gian và độ chính xác
. Dự án này nhằm mục tiêu hiện đại hóa quy trình mượn trả sách, giúp việc quản lý trở nên khoa học và thuận tiện hơn cho cả nhân viên và độc giả
.
2. Mục tiêu đề tài
Về giao diện: Xây dựng website đơn giản, màu sắc hài hòa, đáp ứng đầy đủ các chức năng cho độc giả xem thông tin sách và tìm kiếm
.
Về quản lý: Hệ thống giúp nhân viên quản lý thông tin độc giả, kho sách và quá trình mượn trả một cách bảo mật, tránh thất thoát dữ liệu
.
3. Đối tượng và phạm vi nghiên cứu
Đối tượng: Nhân viên quản trị hệ thống và độc giả có nhu cầu mượn sách.
Phạm vi: Xây dựng các chức năng quản lý cốt lõi trên nền tảng web
.
4. Phương pháp nghiên cứu
Sử dụng stack công nghệ MEVN (MongoDB, Express, Vue.js, Node.js)
.
Phân tích và thiết kế hệ thống thông tin dựa trên yêu cầu thực tế
.
5. Các chức năng chính
Đối với quản trị viên (Admin):
Quản lý sách (thêm, sửa, xóa sách)
.
Quản lý thông tin độc giả và nhà xuất bản
.
Quản lý tài khoản và theo dõi mượn trả sách.
Đối với độc giả:
Đăng ký, đăng nhập tài khoản
.
Xem danh mục sách và chi tiết từng cuốn sách
.
Tìm kiếm sách theo tên hoặc tác giả
.

--------------------------------------------------------------------------------
CHƯƠNG II: ĐẶC TẢ YÊU CẦU
1. Mô tả bài toán Website cho phép độc giả truy cập để tìm kiếm nguồn tài liệu phong phú từ kho sách
. Độc giả cần đăng ký thành viên để có thể theo dõi quá trình mượn sách cá nhân
. Mọi thao tác cập nhật sách, độc giả đều được ghi nhận vào cơ sở dữ liệu (CSDL)
.
2. Ngôn ngữ lập trình và công cụ
Vue.js: Framework linh động để xây dựng giao diện người dùng (Frontend)
.
Node.js: Môi trường chạy JavaScript phía máy chủ (Backend)
.
MongoDB: Cơ sở dữ liệu hướng tài liệu (NoSQL) linh hoạt
.
Bootstrap: Thư viện hỗ trợ thiết kế giao diện đáp ứng (Responsive)
.
VS Code: Công cụ soạn thảo mã nguồn chính
.

--------------------------------------------------------------------------------
CHƯƠNG III: CÁC SƠ ĐỒ CỦA WEBSITE
1. Sơ đồ Use Case tổng quát Hệ thống bao gồm các tác nhân chính là Khách vãng lai, Độc giả (đã có tài khoản) và Quản trị viên, thực hiện các hành động như Đăng nhập, Tìm kiếm, Quản lý sách và Quản lý tài khoản
.
2. Mô hình cơ sở dữ liệu (CDM) Dựa trên cấu trúc yêu cầu, các bảng dữ liệu chính bao gồm
:
Docgia: Mã số, họ tên, ngày sinh, giới tính, địa chỉ, điện thoại
.
Sach: Mã sách, tên sách, đơn giá, số quyển, năm xuất bản, nhà xuất bản, tác giả
.
NhaXuatBan: Mã số, tên nhà xuất bản, địa chỉ
.
TheoDoiMuonSach: Mã độc giả, mã sách, ngày mượn, ngày trả
.
NhanVien: Mã số (MSNV), họ tên, mật khẩu, chức vụ, địa chỉ, số điện thoại
.

--------------------------------------------------------------------------------
CHƯƠNG IV: THIẾT KẾ GIAO DIỆN
I. Giao diện quản trị viên
Đăng nhập Admin: Đảm bảo tính bảo mật khi truy cập vào hệ thống quản lý
.
Quản lý sách: Giao diện liệt kê danh sách sách hiện có, hỗ trợ các nút chức năng Thêm, Chỉnh sửa thông tin hoặc Xóa sách
.
Quản lý độc giả: Hiển thị danh sách khách hàng/độc giả đã đăng ký thành viên
.
II. Giao diện độc giả
Trang chủ: Hiển thị các đầu sách mới, danh mục sách đa dạng giúp độc giả dễ dàng tiếp cận
.
Đăng ký/Đăng nhập: Form thu thập thông tin cá nhân như họ tên, email, mật khẩu để tạo tài khoản
.
Chi tiết sách: Cung cấp thông tin đầy đủ về tác giả, năm xuất bản và giá tiền của sách
.
Tìm kiếm: Cho phép tìm kiếm nhanh các đầu sách theo từ khóa bất kỳ
.

--------------------------------------------------------------------------------
CHƯƠNG V: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN
1. Kết quả đạt được Đồ án đã giải quyết được vấn đề quản lý sách ban đầu, xây dựng được website với đầy đủ các chức năng mượn/trả và quản lý kho sách một cách nhanh chóng dựa trên MongoDB và Vue.js
.
2. Hạn chế
Chưa hỗ trợ chức năng lấy lại mật khẩu qua email
.
Giao diện còn đơn giản, chưa tối ưu hóa hoàn toàn trải nghiệm người dùng
.
3. Hướng phát triển
Tích hợp hệ thống thông báo nhắc nợ sách qua email
.
Thêm chức năng thống kê báo cáo về các đầu sách được mượn nhiều nhất
.
Xây dựng thêm mục phản hồi/đánh giá từ độc giả đối với mỗi cuốn sách
.
