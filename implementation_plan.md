# Kế hoạch Triển khai Dự án Quản lý Thư viện (CT449)

Dựa trên tài liệu `bao-cao-du-an-quan-ly-thu-vien-ct44901.docx`, kế hoạch này chi tiết hóa các bước thực hiện để hoàn thiện hệ thống theo đúng mô tả.

## 1. Kiến trúc Hệ thống
- **Frontend:** Vue.js 3, Vite, Bootstrap, Axios.
- **Backend:** Node.js, Express, MongoDB.
- **Database:** MongoDB (tên DB gợi ý: `LibraryManagement`).

## 2. Thiết kế Cơ sở dữ liệu (MongoDB Collections)

### Bảng Sách (sach)
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính |
| `MaSach` | String | Mã sách (duy nhất) |
| `TenSach` | String | Tên sách |
| `DonGia` | Number | Đơn giá |
| `SoQuyen` | Number | Số lượng hiện có |
| `NamXuatBan` | Number | Năm xuất bản |
| `MaNXB` | ObjectId | Tham chiếu đến bảng Nhà xuất bản |
| `NguonGoc` | String | Tác giả / Nguồn gốc |

### Bảng Nhà Xuất Bản (nhaxuatban)
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính |
| `MaNXB` | String | Mã NXB (duy nhất) |
| `TenNXB` | String | Tên nhà xuất bản |
| `DiaChi` | String | Địa chỉ |

### Bảng Độc Giả (docgia)
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính |
| `MaDocGia` | String | Mã độc giả (duy nhất) |
| `HoLot` | String | Họ lót |
| `Ten` | String | Tên |
| `NgaySinh` | Date | Ngày sinh |
| `Phai` | String | Giới tính |
| `DiaChi` | String | Địa chỉ |
| `DienThoai` | String | Số điện thoại |
| `Email` | String | Email (dùng để xác thực) |

### Bảng Nhân Viên (nhanvien)
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `MSNV` | String | Mã nhân viên (Khóa chính) |
| `HoTenNV` | String | Họ tên nhân viên |
| `Password` | String | Mật khẩu |
| `ChucVu` | String | Chức vụ |
| `DiaChi` | String | Địa chỉ |
| `SoDienThoai` | String | Số điện thoại |

### Bảng Theo Dõi Mượn Sách (muonsach)
| Thuộc tính | Kiểu | Mô tả |
| :--- | :--- | :--- |
| `_id` | ObjectId | Khóa chính |
| `MaDocGia` | ObjectId | Tham chiếu Độc giả |
| `MaSach` | ObjectId | Tham chiếu Sách |
| `NgayMuon` | Date | Ngày mượn |
| `NgayTra` | Date | Ngày trả |
| `TrangThai` | String | 1 trong 5 trạng thái (xem bên dưới) |

---

## 3. Các Chức năng Chính

### 3.1. Phân hệ Quản trị (Admin/Staff)
- **Đăng nhập:** Truy cập trang quản trị bằng tài khoản nhân viên.
- **Quản lý Sách:** CRUD thông tin sách, theo dõi số lượng tồn.
- **Quản lý NXB:** CRUD nhà xuất bản.
- **Quản lý Độc giả:** Xem và chỉnh sửa thông tin độc giả.
- **Quản lý Mượn sách:**
  - Tạo đơn mượn trực tiếp tại quầy.
  - Cập nhật trạng thái đơn mượn (5 trạng thái):
    1. **Chờ xác nhận:** Khi người dùng gửi yêu cầu từ web.
    2. **Đã mượn:** Admin đã xác nhận hoặc khởi tạo đơn mượn.
    3. **Đã trả:** Khi độc giả trả sách.
    4. **Trễ hạn:** Hệ thống tự động/Admin cập nhật nếu quá `NgayTra`.
    5. **Đã hủy:** Hủy yêu cầu mượn.
- **Gửi Email thông báo:** Tự động gửi mail khi:
  - Admin xác nhận đơn mượn.
  - Sách bị trễ hạn.

### 3.2. Phân hệ Độc giả (Client)
- **Trang chủ:** Liệt kê sách, tìm kiếm theo tên và lọc theo danh mục.
- **Chi tiết sách:** Xem thông tin chi tiết và số lượng còn lại.
- **Đăng ký mượn sách:**
  - Nếu đã có tài khoản: Gửi yêu cầu mượn trực tiếp.
  - Nếu chưa có tài khoản: Nhập thông tin (Email) -> Nhận mã xác nhận (OTP) qua Email -> Nhập mã vào hệ thống -> Tạo đơn mượn và tự động lưu thông tin độc giả.

---

## 4. Các bước triển khai ưu tiên

### Giai đoạn 1: Chuẩn hóa Backend (Tuần 1)
- [ ] Cập nhật các Model/Service để hỗ trợ đầy đủ các thuộc tính trong báo cáo.
- [ ] Implement logic quản lý 5 trạng thái của `muonsach`.
- [ ] Setup thư viện `nodemailer` để gửi mail xác nhận và thông báo trễ hạn.
- [ ] Viết API cho quy trình xác thực OTP email.

### Giai đoạn 2: Phát triển Frontend (Tuần 2)
- [ ] **Admin UI:** Hoàn thiện form mượn sách với tính năng tìm kiếm sách và độc giả.
- [ ] **Admin UI:** Dashboard quản lý đơn mượn với chức năng lọc theo trạng thái.
- [ ] **Client UI:** Trang chủ với bộ lọc danh mục và ô tìm kiếm.
- [ ] **Client UI:** Luồng xác thực OTP khi người dùng đăng ký mượn sách lần đầu.

### Giai đoạn 3: Tinh chỉnh & Kiểm thử (Tuần 3)
- [ ] Ràng buộc dữ liệu: `NgayMuon` < `NgayTra`, số lượng sách > 0 mới được mượn.
- [ ] Kiểm tra tính responsive của giao diện.
- [ ] Fix bug và hoàn thiện báo cáo cuối cùng.

---

## 5. Danh sách các file cần tạo/chỉnh sửa
- `backend/app/services/theodoimuonsach.service.js`: Thêm logic trạng thái và xử lý số lượng sách.
- `backend/app/utils/mailer.util.js`: (Mới) Xử lý gửi email.
- `frontend/src/views/BorrowBook.vue`: (Mới) Giao diện mượn sách cho người dùng với OTP.
- `frontend/src/views/admin/BorrowManagement.vue`: (Mới) Giao diện quản lý trạng thái mượn cho Admin.
