
# BÀI 04 - BT03: EXPRESS MIDDLEWARE

## Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Chuyên ngành: Công nghệ thông tin
- Môn học: Node.js
- Bài thực hành: Bai04 - Bt03
- Giao diện: Graffiti Street Art

# PHẦN 1: THỰC HIỆN TRÊN LOCALHOST

## 1. Mô tả bài thực hành

Xây dựng website cá nhân sử dụng Node.js và Express.

Các chức năng:

- Trang chủ: /
- Trang tin tức: /news
- Trang quản trị: /admin
- Trang thống kê: /stats
- Middleware ghi nhật ký truy cập.
- Middleware đếm số yêu cầu HTTP.
- Kiểm soát truy cập bằng mã quản trị giả lập.
- Xử lý HTTP 200, 403 và 404.

## 2. Công nghệ sử dụng

- Node.js
- Express
- HTML
- CSS
- JavaScript
- Visual Studio Code

## 3. Các lệnh thực hiện

Cài đặt thư viện:

```bash
npm install
```

Khởi động máy chủ:

```bash
npm start
```

Truy cập:

http://localhost:3000

## 4. Kết quả thực hiện

### Ảnh 1: Khởi động máy chủ

![Terminal](images/01-terminal.png)

### Ảnh 2: Trang chủ

![Trang chủ](images/02-home.png)

### Ảnh 3: Trang tin tức

![Tin tức](images/03-news.png)

### Ảnh 4: Truy cập quản trị bị từ chối

HTTP 403 khi chưa nhập đúng mã quản trị.

![HTTP 403](images/04-admin403.png)

### Ảnh 5: Truy cập quản trị thành công

Mã quản trị giả lập: 123456

![Admin](images/05-admin200.png)

### Ảnh 6: Thống kê và nhật ký

![Thống kê](images/06-stats.png)

### Ảnh 7: Đường dẫn không tồn tại

HTTP 404 khi truy cập đường dẫn không hợp lệ.

![HTTP 404](images/07-404.png)

# PHẦN 2: TRIỂN KHAI TRÊN FREE HOST

## 1. Hosting sử dụng

Render: https://render.com

## 2. Các bước triển khai

- Đăng mã nguồn lên GitHub.
- Đăng nhập Render.
- Chọn New Web Service.
- Kết nối repository NodeJS.
- Chọn cấu hình triển khai.

## 3. Cấu hình Render

| Thông số | Giá trị |
|---|---|
| Name | duy-anh-street-code-bt03 |
| Runtime | Node |
| Branch | main |
| Root Directory | Bai04/Bt03 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

## 4. Kết quả triển khai

### Ảnh 8: Website chạy trên Render

![Render](images/08-render.png)

### Ảnh 9: Server Logs

![Server Logs](images/09-logs.png)

Middleware ghi lại thời gian, phương thức HTTP,
đường dẫn và trạng thái phản hồi.

## 5. Đường link ứng dụng

Link Render: THAY_LINK_RENDER_CUA_BAN

## 6. Kết luận

Bài thực hành xây dựng website cá nhân với giao diện
Graffiti, sử dụng Express Middleware để ghi nhật ký,
đếm yêu cầu và kiểm soát truy cập.

Dữ liệu thống kê được lưu trong bộ nhớ và đặt lại
khi máy chủ khởi động lại.

Mã quản trị chỉ sử dụng để mô phỏng trong bài tập.
