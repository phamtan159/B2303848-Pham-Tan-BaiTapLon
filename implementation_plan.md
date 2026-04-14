# Xây dựng Website Quản lý Mượn Sách (MEVN Stack)

Dựa trên file `General.md` và code pattern của dự án contactbook hiện tại, xây dựng fullstack application quản lý mượn sách với cùng kiến trúc và coding style.

## Tổng quan

Dự án gồm **Backend** (Node.js + Express + MongoDB) và **Frontend** (Vue 3 + Vite + Bootstrap), đặt trong folder `d:\Baihoc\thuchanh\baitaplon\`.

## Proposed Changes

### Backend (`baitaplon/backend/`)

Cấu trúc tương tự `backend_part2/contact_book`:

#### [NEW] `server.js` - Entry point, kết nối MongoDB rồi start server
#### [NEW] `app.js` - Express app setup, cors, routes, error handling
#### [NEW] `package.json` - Dependencies: express, cors, mongodb, nodemon
#### [NEW] `app/config/index.js` - Port & MongoDB URI config (`quanlymuonsach` DB)
#### [NEW] `app/utils/mongodb.util.js` - MongoDB singleton connection
#### [NEW] `app/api-error.js` - Custom ApiError class

**Services (app/services/):**
#### [NEW] `sach.service.js` - CRUD sách (tên, đơn giá, số quyển, năm XB, mã NXB, tác giả)
#### [NEW] `docgia.service.js` - CRUD độc giả (họ tên, ngày sinh, giới tính, địa chỉ, ĐT)
#### [NEW] `nhaxuatban.service.js` - CRUD nhà xuất bản (tên, địa chỉ)
#### [NEW] `theodoimuonsach.service.js` - CRUD theo dõi mượn sách (mã ĐG, mã sách, ngày mượn, ngày trả)
#### [NEW] `nhanvien.service.js` - CRUD nhân viên/admin (họ tên, mật khẩu, chức vụ, địa chỉ, SĐT)

**Controllers (app/controllers/):**
#### [NEW] `sach.controller.js`
#### [NEW] `docgia.controller.js`
#### [NEW] `nhaxuatban.controller.js`
#### [NEW] `theodoimuonsach.controller.js`
#### [NEW] `nhanvien.controller.js`

**Routes (app/routes/):**
#### [NEW] `sach.route.js` - `/api/sach`
#### [NEW] `docgia.route.js` - `/api/docgia`
#### [NEW] `nhaxuatban.route.js` - `/api/nhaxuatban`
#### [NEW] `theodoimuonsach.route.js` - `/api/muonsach`
#### [NEW] `nhanvien.route.js` - `/api/nhanvien`

---

### Frontend (`baitaplon/frontend/`)

Cấu trúc tương tự `contactbook-frontend`:

#### [NEW] `index.html`, `vite.config.js`, `package.json`
#### [NEW] `src/main.js` - Bootstrap + FontAwesome + Router
#### [NEW] `src/App.vue` - Layout chính với AppHeader + router-view

**Services (src/services/):**
#### [NEW] `api.service.js` - Axios factory (giống contactbook)
#### [NEW] `sach.service.js`, `docgia.service.js`, `nhaxuatban.service.js`, `muonsach.service.js`, `nhanvien.service.js`

**Components (src/components/):**
#### [NEW] `AppHeader.vue` - Navigation bar (Trang chủ, Sách, Độc giả, NXB, Mượn sách)
#### [NEW] `InputSearch.vue` - Component tìm kiếm
#### [NEW] `SachList.vue`, `SachCard.vue`, `SachForm.vue`
#### [NEW] `DocGiaList.vue`, `DocGiaCard.vue`, `DocGiaForm.vue`
#### [NEW] `NhaXuatBanList.vue`, `NhaXuatBanForm.vue`
#### [NEW] `MuonSachList.vue`, `MuonSachForm.vue`

**Views (src/views/):**
#### [NEW] `HomePage.vue` - Trang chủ (hiển thị sách mới, thống kê)
#### [NEW] `SachBook.vue`, `SachAdd.vue`, `SachEdit.vue` - Quản lý sách
#### [NEW] `DocGiaBook.vue`, `DocGiaAdd.vue`, `DocGiaEdit.vue` - Quản lý độc giả
#### [NEW] `NhaXuatBanBook.vue`, `NhaXuatBanAdd.vue`, `NhaXuatBanEdit.vue` - Quản lý NXB
#### [NEW] `MuonSachBook.vue`, `MuonSachAdd.vue`, `MuonSachEdit.vue` - Theo dõi mượn
#### [NEW] `LoginView.vue` - Đăng nhập admin
#### [NEW] `NotFound.vue` - Trang 404

**Router (src/router/):**
#### [NEW] `index.js` - Định tuyến cho tất cả views

## Database Schema (MongoDB Collections)

| Collection | Fields |
|---|---|
| `sach` | tên sách, đơn giá, số quyển, năm xuất bản, mã NXB, tác giả |
| `docgia` | họ tên, ngày sinh, giới tính, địa chỉ, điện thoại |
| `nhaxuatban` | tên NXB, địa chỉ |
| `theodoimuonsach` | mã độc giả, mã sách, ngày mượn, ngày trả |
| `nhanvien` | họ tên, mật khẩu, chức vụ, địa chỉ, số điện thoại |

## Verification Plan

### Automated Tests
- `npm install` cho cả backend và frontend
- `npm run start` backend trên port 3000
- `npm run dev` frontend trên port 3001
- Test API endpoints qua browser

### Manual Verification
- Kiểm tra CRUD sách, độc giả, NXB, mượn sách qua giao diện
- Kiểm tra tìm kiếm sách
- Kiểm tra đăng nhập admin
