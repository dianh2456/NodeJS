
# BÀI THỰC HÀNH 05 – QUẢN LÝ THƯ VIỆN SÁCH MVC

# ✳ BOOKVERSE PREMIUM

> Đọc khác biệt – Sống sáng tạo.

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: Lập trình NodeJS
- Bài thực hành: Bai04 – Bt05
- Tên ứng dụng: BOOKVERSE PREMIUM
- Chủ đề: Quản lý thư viện sách cá nhân
- Mô hình phát triển: MVC

## 2. Giới thiệu ứng dụng

BOOKVERSE PREMIUM là ứng dụng quản lý thư viện sách được xây dựng bằng Node.js, Express và EJS.

Ứng dụng được thiết kế theo phong cách hiện đại, lấy cảm hứng từ Spotify, Netflix và Apple Books, kết hợp nền tối, màu tím gradient, xanh dương và xanh neon để tạo dấu ấn cá nhân của Nguyễn Lê Duy Anh.

Ứng dụng hỗ trợ quản lý sách, tìm kiếm, thêm, sửa, xóa và thống kê số lượng sách trong thư viện.

## 3. Công nghệ sử dụng

- Node.js
- Express.js
- EJS Template Engine
- HTML5
- CSS3
- JavaScript
- Mô hình MVC
- Visual Studio Code
- GitHub
- Render

## 4. Các chức năng chính

- Hiển thị danh sách 12 quyển sách ban đầu.
- Thống kê tổng số đầu sách.
- Thống kê tổng số lượng sách trong kho.
- Xem thông tin chi tiết từng quyển sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách có hộp thoại xác nhận.
- Tìm kiếm theo mã, tên, tác giả và thể loại.
- Kiểm tra tính hợp lệ của dữ liệu.
- Kiểm tra mã sách bị trùng.
- Middleware ghi nhật ký truy cập.
- Middleware xử lý lỗi HTTP 404 và 500.
- Giao diện tương thích với nhiều kích thước màn hình.

## 5. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt05/
        ├── controllers/
        │   └── books.js
        ├── models/
        │   └── book.js
        ├── routes/
        │   └── books.js
        ├── views/
        │   ├── header.ejs
        │   ├── footer.ejs
        │   ├── index.ejs
        │   ├── detail.ejs
        │   ├── form.ejs
        │   └── error.ejs
        ├── public/
        │   └── style.css
        ├── images/
        │   ├── anh1.png
        │   ├── anh2.png
        │   ├── anh3.png
        │   ├── anh4.png
        │   ├── anh5.png
        │   ├── anh6.png
        │   └── anh7.png
        ├── app.js
        ├── package.json
        ├── package-lock.json
        ├── .gitignore
        └── README.md
```

## 6. Mô hình MVC

### Model

File `models/book.js` chịu trách nhiệm quản lý dữ liệu sách và thực hiện các thao tác thêm, sửa, xóa, tìm kiếm theo mã sách.

### View

Thư mục `views` sử dụng EJS Template Engine để hiển thị giao diện và dữ liệu cho người dùng.

### Controller

File `controllers/books.js` tiếp nhận yêu cầu, kiểm tra dữ liệu, xử lý nghiệp vụ và trả kết quả về giao diện.

### Routes

File `routes/books.js` định nghĩa các đường dẫn và điều hướng yêu cầu đến Controller tương ứng.

### Luồng xử lý

```text
Người dùng
    ↓
Routes
    ↓
Controller
    ↓
Model
    ↓
Controller
    ↓
View
    ↓
Hiển thị kết quả
```

## 7. Danh sách các đường dẫn

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | / | Hiển thị danh sách sách |
| GET | /?q=Mắt | Tìm kiếm sách |
| GET | /books/S01 | Xem chi tiết sách |
| GET | /books/new | Hiển thị biểu mẫu thêm sách |
| POST | /books | Lưu sách mới |
| GET | /books/S01/edit | Hiển thị biểu mẫu chỉnh sửa |
| POST | /books/S01/edit | Cập nhật sách |
| POST | /books/S01/delete | Xóa sách |
| GET | /abc | Kiểm tra lỗi 404 |

# PHẦN I. CHẠY ỨNG DỤNG TRÊN MÁY CÁ NHÂN

## 8. Các lệnh thực hiện

### Bước 1: Mở thư mục dự án

Mở thư mục Bt05 bằng Visual Studio Code.

### Bước 2: Cài đặt thư viện

```bash
npm install
```

### Bước 3: Khởi động ứng dụng

```bash
npm start
```

### Bước 4: Truy cập website

```text
http://localhost:3000
```

## 9. Hình ảnh minh chứng trên localhost

### Ảnh 1: Cấu trúc MVC và khởi động ứng dụng

Ứng dụng được tổ chức theo mô hình MVC. Sử dụng npm install để cài đặt thư viện và npm start để khởi động máy chủ tại cổng 3000.

![Cấu trúc MVC và Terminal](images/anh1.png)

### Ảnh 2: Giao diện trang chủ

Giao diện BOOKVERSE PREMIUM được thiết kế theo phong cách hiện đại với màu nền gradient, thanh điều hướng và các thẻ sách nhiều màu sắc.

Dữ liệu ban đầu gồm 12 đầu sách và 101 cuốn sách trong kho.

![Giao diện trang chủ](images/anh2.png)

### Ảnh 3: Xem chi tiết sách

Người dùng có thể xem mã sách, tên sách, tác giả, thể loại, năm xuất bản và số lượng sách.

![Chi tiết sách](images/anh3.png)

### Ảnh 4: Thêm và chỉnh sửa sách

Thực hiện thêm sách mới với mã S13, tên sách Cây cam ngọt của tôi. Sau đó chỉnh sửa số lượng từ 10 thành 20.

![Thêm và chỉnh sửa sách](images/anh4.png)

### Ảnh 5: Tìm kiếm và xóa sách

Tìm kiếm sách theo từ khóa Cây cam ngọt. Ứng dụng hiển thị kết quả phù hợp và hộp thoại xác nhận trước khi xóa sách.

![Tìm kiếm và xóa sách](images/anh5.png)

### Ảnh 6: Middleware và xử lý lỗi

Middleware ghi lại thời gian, phương thức HTTP và đường dẫn truy cập.

Khi người dùng truy cập đường dẫn không tồn tại, ứng dụng hiển thị thông báo lỗi HTTP 404.

![Middleware và xử lý lỗi](images/anh6.png)

## 10. Kiểm tra tính hợp lệ của dữ liệu

Ứng dụng thực hiện các điều kiện kiểm tra sau:

- Không được bỏ trống thông tin bắt buộc.
- Mã sách không được trùng lặp.
- Năm xuất bản phải là số nguyên hợp lệ.
- Năm xuất bản không được vượt quá năm hiện tại.
- Số lượng phải là số nguyên không âm.
- Thông tin văn bản không vượt quá 200 ký tự.
- Hiển thị thông báo khi dữ liệu không hợp lệ.

## 11. Middleware

### Middleware ghi nhật ký

Ghi nhận các thông tin:

- Thời gian truy cập.
- Phương thức HTTP.
- Đường dẫn truy cập.

Ví dụ:

```text
GET /
GET /books/S01
POST /books
POST /books/S13/edit
POST /books/S13/delete
GET /abc
```

### Middleware xử lý lỗi

- HTTP 200: Truy cập thành công.
- HTTP 400: Dữ liệu không hợp lệ.
- HTTP 404: Không tìm thấy trang hoặc sách.
- HTTP 500: Lỗi máy chủ.

# PHẦN II. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST

## 12. Nền tảng triển khai

Ứng dụng được triển khai trên Render, nền tảng hỗ trợ chạy ứng dụng Node.js trực tuyến.

Website Render:

https://render.com

## 13. Các bước triển khai

### Bước 1

Đăng toàn bộ mã nguồn lên GitHub theo đường dẫn:

```text
NodeJS/Bai04/Bt05
```

Không đăng thư mục node_modules.

### Bước 2

Đăng nhập Render tại:

https://dashboard.render.com

### Bước 3

Chọn New → Web Service.

### Bước 4

Kết nối tài khoản GitHub và chọn repository NodeJS.

### Bước 5

Cấu hình dịch vụ:

| Nội dung | Cấu hình |
|---|---|
| Name | duy-anh-bookverse-bt05 |
| Language | Node |
| Branch | main |
| Root Directory | Bai04/Bt05 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

### Bước 6

Chọn Deploy Web Service và đợi quá trình triển khai hoàn tất.

### Bước 7

Truy cập đường dẫn ứng dụng đã triển khai.

## 14. Đường dẫn ứng dụng trực tuyến

### BOOKVERSE PREMIUM

https://duy-anh-bookverse-bt05.onrender.com

### Ảnh 7: Kết quả triển khai trên Render

Ứng dụng BOOKVERSE PREMIUM đã được triển khai và hiển thị giao diện trên Render.

Người dùng có thể truy cập ứng dụng thông qua trình duyệt mà không cần cài đặt Node.js trên máy cá nhân.

![Website trên Render](images/anh7.png)

## 15. Kiểm thử với bạn học

Ứng dụng được chuẩn bị để chia sẻ cho ít nhất 3 bạn học kiểm thử thông qua đường dẫn Render.

| Người kiểm thử | Chức năng kiểm thử | Phản hồi thực tế | Kết quả |
|---|---|---|---|
| Điền tên bạn 1 | Danh sách và tìm kiếm | Chờ phản hồi | Chưa ghi nhận |
| Điền tên bạn 2 | Thêm và chỉnh sửa sách | Chờ phản hồi | Chưa ghi nhận |
| Điền tên bạn 3 | Xóa sách và xử lý lỗi | Chờ phản hồi | Chưa ghi nhận |

## 16. Cải tiến sản phẩm

Các cải tiến đã thực hiện trong quá trình xây dựng:

- Thiết kế lại giao diện theo phong cách Premium.
- Kết hợp màu tím, xanh dương và xanh neon.
- Bổ sung thanh điều hướng cá nhân.
- Bổ sung thống kê số lượng sách.
- Tạo hiệu ứng chuyển động khi rê chuột.
- Bổ sung hộp thoại xác nhận xóa.
- Bổ sung kiểm tra dữ liệu đầu vào.
- Bổ sung giao diện thông báo lỗi.
- Tối ưu giao diện trên các kích thước màn hình.

Các cải tiến dựa trên phản hồi của 3 bạn học:

- Phản hồi nhận được: Cập nhật sau kiểm thử.
- Nội dung đã cải tiến: Cập nhật sau khi thực hiện.
- Kết quả kiểm thử lại: Cập nhật sau kiểm thử.

## 17. Hạn chế và hướng phát triển

Hiện tại dữ liệu sách được lưu trong bộ nhớ RAM và sẽ trở về dữ liệu ban đầu khi máy chủ khởi động lại.

Trong tương lai, ứng dụng có thể phát triển thêm:

- Kết nối cơ sở dữ liệu MongoDB hoặc MySQL.
- Đăng nhập và phân quyền quản trị.
- Quản lý mượn và trả sách.
- Thêm hình ảnh bìa sách thực tế.
- Phân loại và sắp xếp sách.
- Thống kê bằng biểu đồ.

## 18. Kết luận

Thông qua bài thực hành Bt05, sinh viên đã xây dựng ứng dụng quản lý thư viện sách sử dụng Node.js, Express, EJS và mô hình MVC.

Ứng dụng có các chức năng quản lý sách, tìm kiếm, kiểm tra dữ liệu, ghi nhật ký và xử lý lỗi.

Giao diện được thiết kế mang dấu ấn cá nhân, kết hợp phong cách hiện đại và màu sắc nổi bật.

Ứng dụng đã được chạy trên localhost và triển khai trên Render.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**BOOKVERSE PREMIUM – Đọc khác biệt, sống sáng tạo.**

**NodeJS / Bai04 / Bt05 – 2026**

