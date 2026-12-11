
# BÀI 04 - BT03: EXPRESS MIDDLEWARE

## THÔNG TIN SINH VIÊN

- Họ và tên: Nguyễn Lê Duy Anh
- Chuyên ngành: Công nghệ thông tin
- Môn học: Node.js
- Bài thực hành: Bai04 - Bt03
- Tên website: DUY ANH - STREET CODE
- Phong cách thiết kế: Graffiti Neon

---

# PHẦN 1: THỰC HIỆN TRÊN LOCALHOST

## 1. Mô tả bài thực hành

Xây dựng website cá nhân bằng Node.js và Express,
sử dụng Middleware để ghi nhật ký, đếm số lượng
yêu cầu HTTP và kiểm soát quyền truy cập.

Website được thiết kế theo phong cách Graffiti
với nền tối, màu sắc Neon và hiệu ứng chữ nổi,
thể hiện phong cách sáng tạo của sinh viên.

## 2. Yêu cầu thực hiện

- Xây dựng trang chủ tại đường dẫn /.
- Xây dựng trang tin tức tại /news.
- Xây dựng trang quản trị tại /admin.
- Xây dựng trang thống kê tại /stats.
- Middleware ghi nhật ký thời gian truy cập.
- Ghi phương thức HTTP và đường dẫn yêu cầu.
- Middleware đếm tổng số yêu cầu.
- Kiểm soát truy cập bằng mã quản trị giả lập.
- Xử lý trạng thái HTTP 200, 403 và 404.
- Triển khai website trên hosting miễn phí.
- Quan sát Server Logs trên hosting.

## 3. Công nghệ sử dụng

- Node.js
- Express Framework
- HTML5
- CSS3
- JavaScript
- Visual Studio Code
- GitHub
- Render Hosting

## 4. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt03/
        ├── app.js
        ├── package.json
        ├── package-lock.json
        ├── .gitignore
        ├── Readme.md
        ├── public/
        │   └── style.css
        └── images/
            ├── 01-terminal.png
            ├── 02-home.png
            ├── 03-news.png
            ├── 04-admin403.png
            ├── 05-admin200.png
            ├── 06-stats.png
            ├── 07-404.png
            ├── 08-render.png
            └── 09-logs.png
```

## 5. Các lệnh thực hiện

Kiểm tra phiên bản Node.js:

```bash
node -v
```

Kiểm tra phiên bản npm:

```bash
npm -v
```

Cài đặt thư viện:

```bash
npm install
```

Khởi động máy chủ:

```bash
npm start
```

Truy cập website trên trình duyệt:

http://localhost:3000

## 6. Danh sách các Route

| Route | Chức năng | HTTP |
|---|---|---|
| / | Trang chủ cá nhân | 200 |
| /news | Tin tức công nghệ | 200 |
| /admin | Truy cập không có mã | 403 |
| /admin?code=123456 | Quản trị thành công | 200 |
| /stats | Thống kê yêu cầu | 200 |
| /abc | Đường dẫn không tồn tại | 404 |

Mã quản trị giả lập: **123456**

## 7. Các Middleware sử dụng

### Middleware Logger

Ghi lại các thông tin:

- Thời gian truy cập.
- Phương thức HTTP.
- Đường dẫn yêu cầu.
- Mã trạng thái phản hồi.

### Middleware Request Counter

Đếm tổng số yêu cầu gửi đến máy chủ,
thống kê số phản hồi HTTP 200, 403 và 404.

### Middleware Admin Authentication

Kiểm tra mã truy cập trang quản trị.

- Mã chính xác: Cho phép truy cập, HTTP 200.
- Mã không chính xác hoặc không có mã: HTTP 403.

### Middleware xử lý lỗi 404

Trả về HTTP 404 khi người dùng truy cập
đường dẫn không tồn tại.

## 8. Hình ảnh kết quả trên Localhost

### Ảnh 1: Khởi động máy chủ

Thực hiện lệnh npm start để khởi động
máy chủ tại cổng 3000.

![Khởi động máy chủ](images/01-terminal.png)

### Ảnh 2: Giao diện trang chủ

Trang chủ hiển thị thông tin sinh viên
Nguyễn Lê Duy Anh và giới thiệu bài thực hành.

Giao diện sử dụng phong cách Graffiti Neon.

![Trang chủ](images/02-home.png)

### Ảnh 3: Trang tin tức

Hiển thị nội dung về Node.js, Express,
Middleware và Render Hosting.

![Trang tin tức](images/03-news.png)

### Ảnh 4: Truy cập quản trị bị từ chối

Khi chưa nhập mã quản trị hoặc nhập sai mã,
máy chủ trả về HTTP 403 - Forbidden.

![HTTP 403](images/04-admin403.png)

### Ảnh 5: Truy cập quản trị thành công

Nhập mã quản trị giả lập 123456.

Máy chủ cho phép truy cập và trả về HTTP 200.

![Quản trị thành công](images/05-admin200.png)

### Ảnh 6: Thống kê và nhật ký truy cập

Hiển thị tổng số yêu cầu HTTP,
số phản hồi 200, 403, 404 và bảng nhật ký
15 yêu cầu đã hoàn tất gần nhất.

![Thống kê](images/06-stats.png)

### Ảnh 7: Xử lý đường dẫn không tồn tại

Truy cập đường dẫn /abc.

Máy chủ trả về HTTP 404 - Not Found.

![HTTP 404](images/07-404.png)

---

# PHẦN 2: TRIỂN KHAI TRÊN FREE HOST

## 1. Giới thiệu dịch vụ Hosting

Dịch vụ sử dụng: Render.

Website: https://render.com

Render hỗ trợ triển khai ứng dụng Node.js
từ mã nguồn GitHub và cung cấp gói miễn phí
phù hợp với bài thực hành.

## 2. Các bước triển khai

1. Tạo repository NodeJS trên GitHub.
2. Tạo thư mục Bai04/Bt03.
3. Đăng tải mã nguồn lên GitHub.
4. Đăng nhập tài khoản Render.
5. Chọn New Web Service.
6. Kết nối repository NodeJS.
7. Thiết lập thông số triển khai.
8. Chọn gói Free.
9. Nhấn Deploy Web Service.
10. Kiểm tra website và Server Logs.

## 3. Cấu hình triển khai

| Thông số | Giá trị |
|---|---|
| Name | duy-anh-street-code-bt03 |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt03 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

Ứng dụng sử dụng process.env.PORT để
tương thích với môi trường hosting Render.

## 4. Kết quả triển khai

- Website đã triển khai thành công.
- Máy chủ hoạt động tại cổng 10000 trên Render.
- Các Route được kiểm tra thông qua Server Logs.
- Middleware ghi nhật ký hoạt động.
- Xử lý được HTTP 200, 403 và 404.

### Ảnh 8: Website hoạt động trên Render

Website cá nhân Nguyễn Lê Duy Anh
được triển khai trên hosting miễn phí Render.

![Website trên Render](images/08-render.png)

### Ảnh 9: Server Logs trên Render

Nhật ký máy chủ ghi nhận thời gian,
phương thức HTTP, đường dẫn và trạng thái
phản hồi của các yêu cầu.

![Server Logs](images/09-logs.png)

## 5. Kết quả kiểm tra Server Logs

| Phương thức | Đường dẫn | Trạng thái |
|---|---|---|
| GET | / | HTTP 200 |
| GET | /news | HTTP 200 |
| GET | /admin | HTTP 403 |
| GET | /admin | HTTP 200 |
| GET | /abc | HTTP 404 |
| GET | /stats | HTTP 200 |

Kết quả cho thấy Middleware ghi nhật ký
và kiểm soát truy cập hoạt động đúng
theo các trường hợp kiểm tra.

## 6. Đường link ứng dụng

### Website chính thức

https://duy-anh-street-code-bt03.onrender.com

### Các đường dẫn kiểm tra

- [Trang chủ](https://duy-anh-street-code-bt03.onrender.com/)
- [Tin tức](https://duy-anh-street-code-bt03.onrender.com/news)
- [Quản trị HTTP 403](https://duy-anh-street-code-bt03.onrender.com/admin)
- [Quản trị HTTP 200](https://duy-anh-street-code-bt03.onrender.com/admin?code=123456)
- [Thống kê](https://duy-anh-street-code-bt03.onrender.com/stats)
- [Kiểm tra HTTP 404](https://duy-anh-street-code-bt03.onrender.com/abc)

## 7. Lưu ý

- Hosting miễn phí có thể tạm ngừng hoạt động
  khi không có người truy cập.
- Lần truy cập đầu tiên có thể mất thêm thời gian.
- Dữ liệu thống kê được lưu trong bộ nhớ máy chủ
  và đặt lại khi máy chủ khởi động lại.
- Mã quản trị chỉ dùng để mô phỏng trong bài tập,
  không phải cơ chế bảo mật thực tế.

---

# KẾT LUẬN

Qua bài thực hành, sinh viên tìm hiểu được cách
xây dựng website bằng Node.js và Express,
sử dụng Middleware để ghi nhật ký, đếm yêu cầu,
kiểm soát truy cập và xử lý các mã trạng thái HTTP.

Website đã được triển khai trên Render,
đồng thời kết hợp giao diện Graffiti Neon
để tạo dấu ấn cá nhân.

---

**NGUYỄN LÊ DUY ANH**

**STREET CODE - CODE. CREATE. BREAK LIMITS.**

**Bai04 - Bt03 | Node.js & Express**

