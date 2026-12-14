# 🚀 NEXUS 01 – HỆ THỐNG QUẢN LÝ CÔNG VIỆC

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: Lập trình NodeJS
- Bài thực hành: Bài 05 – Quản lý công việc
- Tên dự án: QuanlyCV – NEXUS 01
- Công nghệ: Node.js, Express, MongoDB
- Hosting: Render

## 2. Liên kết dự án

- GitHub:
  https://github.com/dianh2456/NodeJS/tree/master/Bai05/QuanlyCV

- Website online:
  https://quanlycv-nexus01.onrender.com

- API online:
  https://quanlycv-nexus01.onrender.com/api/tasks

## 3. Giới thiệu dự án

NEXUS 01 là ứng dụng quản lý công việc hằng ngày,
được xây dựng bằng Node.js, Express và MongoDB.

Ứng dụng hỗ trợ người dùng tạo nhiệm vụ, xem chi tiết,
cập nhật, xóa và theo dõi tiến độ hoàn thành công việc.

Giao diện được thiết kế theo phong cách trung tâm
điều hành không gian, lấy cảm hứng từ SpaceX,
kết hợp màu nền tối, hiệu ứng công nghệ, mô hình
tàu vũ trụ và hệ thống thống kê trực quan.

Đây là sản phẩm thực hành cá nhân của Nguyễn Lê Duy Anh.

## 4. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| Node.js | Xây dựng máy chủ |
| Express.js | Xây dựng RESTful API |
| MongoDB | Lưu trữ dữ liệu công việc |
| Mongoose | Kết nối và thao tác cơ sở dữ liệu |
| HTML | Xây dựng cấu trúc giao diện |
| CSS | Thiết kế giao diện |
| JavaScript | Xử lý tương tác người dùng |
| Postman | Kiểm thử API |
| MongoDB Compass | Quản lý dữ liệu localhost |
| MongoDB Atlas | Cơ sở dữ liệu trực tuyến |
| GitHub | Quản lý mã nguồn |
| Render | Triển khai ứng dụng trực tuyến |

## 5. Các chức năng chính

- Hiển thị danh sách công việc.
- Xem chi tiết từng công việc.
- Thêm công việc mới.
- Chỉnh sửa thông tin công việc.
- Xóa công việc.
- Đánh dấu công việc đã hoàn thành.
- Lọc công việc theo trạng thái.
- Lọc công việc theo mức độ ưu tiên.
- Thống kê tổng số công việc.
- Thống kê tiến độ hoàn thành.
- Kiểm tra tính hợp lệ của dữ liệu.
- Xử lý lỗi HTTP.
- Ghi nhật ký truy cập máy chủ.
- Lưu trữ dữ liệu bằng MongoDB.
- Sử dụng ứng dụng trực tuyến trên Render.

## 6. Cấu trúc thư mục

```text
NodeJS/
└── Bai05/
    └── QuanlyCV/
        ├── controllers/
        │   └── taskController.js
        ├── models/
        │   └── Task.js
        ├── routes/
        │   └── taskRoutes.js
        ├── middleware/
        │   └── errorHandler.js
        ├── public/
        │   ├── index.html
        │   ├── style.css
        │   └── app.js
        ├── images/
        ├── QuanlyCV.postman_collection.json
        ├── package.json
        ├── package-lock.json
        ├── server.js
        └── Readme.md
```

## 7. Vai trò của các thành phần

### Models

Định nghĩa cấu trúc dữ liệu công việc và thực hiện
các thao tác với cơ sở dữ liệu MongoDB thông qua Mongoose.

### Controllers

Xử lý nghiệp vụ thêm, sửa, xóa, xem chi tiết,
hiển thị danh sách và lọc công việc.

### Routes

Định nghĩa các đường dẫn API và chuyển yêu cầu
đến Controller tương ứng.

### Middleware

Hỗ trợ ghi nhật ký truy cập, tiếp nhận dữ liệu JSON
và xử lý các lỗi phát sinh trong ứng dụng.

### Public

Chứa các tập tin HTML, CSS và JavaScript
phục vụ giao diện người dùng.

### Server.js

Khởi tạo Express, kết nối MongoDB,
cấu hình Middleware, Routes và khởi động máy chủ.

## 8. Cấu trúc dữ liệu công việc

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã công việc |
| title | String | Tiêu đề công việc |
| description | String | Nội dung mô tả |
| deadline | Date | Hạn hoàn thành |
| priority | String | Mức độ ưu tiên |
| status | String | Trạng thái công việc |

### Mức độ ưu tiên

- low: Thấp
- medium: Trung bình
- high: Cao

### Trạng thái công việc

- pending: Chờ thực hiện
- in-progress: Đang thực hiện
- completed: Đã hoàn thành

---

# PHẦN 1. THỰC HIỆN ỨNG DỤNG TRÊN LOCALHOST

## 9. Hướng dẫn cài đặt và chạy ứng dụng

### Bước 1: Tải mã nguồn

```bash
git clone https://github.com/dianh2456/NodeJS.git
```

### Bước 2: Di chuyển đến thư mục dự án

```bash
cd NodeJS/Bai05/QuanlyCV
```

### Bước 3: Cài đặt thư viện

```bash
npm install
```

Các thư viện chính của dự án:

```bash
npm install express mongoose dotenv
```

### Bước 4: Cấu hình cơ sở dữ liệu

Tạo tập tin .env trong thư mục QuanlyCV:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/QuanlyCV
```

Khởi động MongoDB trên máy tính.

Thông tin cơ sở dữ liệu:

- Database: QuanlyCV
- Collection: tasks
- Port MongoDB: 27017

Không đưa tập tin .env chứa thông tin bảo mật
lên GitHub.

### Bước 5: Khởi động máy chủ

```bash
npm start
```

Kết quả:

```text
Kết nối MongoDB thành công
Máy chủ đang chạy tại cổng 3000
```

### Bước 6: Truy cập ứng dụng

http://localhost:3000

## 10. Danh sách RESTful API

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | /api/tasks | Lấy danh sách công việc |
| GET | /api/tasks/:id | Xem chi tiết công việc |
| POST | /api/tasks | Thêm công việc |
| PUT | /api/tasks/:id | Cập nhật công việc |
| DELETE | /api/tasks/:id | Xóa công việc |
| GET | /api/tasks?status=completed | Lọc công việc đã hoàn thành |
| GET | /api/tasks?priority=high | Lọc công việc ưu tiên cao |

## 11. Các mã trạng thái HTTP

| Mã HTTP | Ý nghĩa |
|---|---|
| 200 OK | Yêu cầu được thực hiện thành công |
| 201 Created | Tạo công việc thành công |
| 400 Bad Request | Dữ liệu đầu vào không hợp lệ |
| 404 Not Found | Không tìm thấy công việc hoặc đường dẫn |
| 500 Internal Server Error | Lỗi máy chủ |

## 12. Dữ liệu JSON mẫu

### Thêm công việc bằng POST

Đường dẫn:

```text
POST http://localhost:3000/api/tasks
```

Body → raw → JSON:

```json
{
  "title": "Hoàn thành dự án NodeJS",
  "description": "Xây dựng hệ thống quản lý công việc",
  "deadline": "2026-12-20",
  "priority": "high",
  "status": "pending"
}
```

Mã trạng thái mong đợi: 201 Created.

### Cập nhật công việc bằng PUT

```text
PUT http://localhost:3000/api/tasks/:id
```

Thay :id bằng mã công việc thực tế.

```json
{
  "title": "Hoàn thành dự án NodeJS",
  "description": "Hoàn thiện và kiểm thử hệ thống",
  "deadline": "2026-12-20",
  "priority": "high",
  "status": "completed"
}
```

Mã trạng thái mong đợi: 200 OK.

### Kiểm tra dữ liệu không hợp lệ

```json
{
  "title": "",
  "description": "Kiểm tra lỗi dữ liệu",
  "priority": "high",
  "status": "pending"
}
```

Mã trạng thái mong đợi: 400 Bad Request.

## 13. Hình ảnh minh chứng chạy localhost

### Ảnh 01 – Khởi động máy chủ

Khởi động ứng dụng bằng lệnh npm start,
kết nối MongoDB thành công tại cổng 3000.

![Khởi động máy chủ](images/01-khoi-dong-may-chu.png)

### Ảnh 02 – Giao diện trang chủ

Giao diện quản lý công việc NEXUS 01 với
phong cách trung tâm điều hành không gian.

![Giao diện trang chủ](images/02-giao-dien-trang-chu.png)

### Ảnh 03 – Thêm công việc

Biểu mẫu nhập thông tin nhiệm vụ mới.

![Thêm công việc](images/03-them-cong-viec.png)

### Ảnh 04 – Danh sách công việc

Hiển thị các công việc và trạng thái tương ứng.

![Danh sách công việc](images/04-danh-sach-cong-viec.png)

## 14. Kiểm thử API bằng Postman

### Ảnh 05 – GET danh sách công việc

```text
GET http://localhost:3000/api/tasks
```

Kết quả: 200 OK.

![GET danh sách](images/05-api-get-danh-sach.png)

### Ảnh 06 – POST thêm công việc

```text
POST http://localhost:3000/api/tasks
```

Kết quả: 201 Created.

![POST thêm công việc](images/06-api-post-them-cong-viec.png)

### Ảnh 07 – GET chi tiết công việc

```text
GET http://localhost:3000/api/tasks/:id
```

Kết quả: 200 OK.

![GET chi tiết](images/07-api-get-chi-tiet.png)

### Ảnh 08 – PUT cập nhật công việc

```text
PUT http://localhost:3000/api/tasks/:id
```

Kết quả: 200 OK.

![PUT cập nhật](images/08-api-put-cap-nhat.png)

### Ảnh 09 – DELETE xóa công việc

```text
DELETE http://localhost:3000/api/tasks/:id
```

Kết quả: 200 OK.

![DELETE công việc](images/09-api-delete-xoa-cong-viec.png)

### Ảnh 10 – Lọc công việc đã hoàn thành

```text
GET http://localhost:3000/api/tasks?status=completed
```

Kết quả: 200 OK.

![Lọc đã hoàn thành](images/10-api-loc-da-hoan-thanh.png)

### Ảnh 11 – Lọc công việc ưu tiên cao

```text
GET http://localhost:3000/api/tasks?priority=high
```

Kết quả: 200 OK.

![Lọc ưu tiên cao](images/11-api-loc-uu-tien-cao.png)

### Ảnh 12 – Kiểm tra lỗi dữ liệu

Gửi yêu cầu POST với tiêu đề rỗng.

Kết quả: 400 Bad Request.

![Lỗi 400](images/12-api-loi-du-lieu-400.png)

### Ảnh 13 – Kiểm tra công việc không tồn tại

Gửi yêu cầu GET với mã công việc đã bị xóa.

Kết quả mong đợi: 404 Not Found.

![Lỗi 404](images/13-api-khong-tim-thay-404.png)

### Ảnh 14 – Cơ sở dữ liệu MongoDB

Kiểm tra dữ liệu được lưu trữ trong MongoDB Compass.

![MongoDB Compass](images/14-co-so-du-lieu-mongodb.png)

---

# PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN HOSTING

## 15. Giới thiệu dịch vụ hosting

Ứng dụng sử dụng Render để triển khai máy chủ Node.js
và MongoDB Atlas để lưu trữ dữ liệu trực tuyến.

Render hỗ trợ kết nối trực tiếp với GitHub,
cài đặt thư viện và triển khai ứng dụng tự động.

## 16. Các bước triển khai

### Bước 1: Đăng mã nguồn lên GitHub

Repository:

https://github.com/dianh2456/NodeJS

Thư mục dự án:

```text
Bai05/QuanlyCV
```

### Bước 2: Cấu hình MongoDB Atlas

- Sử dụng Cluster0.
- Cấu hình tài khoản kết nối cơ sở dữ liệu.
- Lấy chuỗi kết nối MongoDB Atlas.
- Thêm các dải IP outbound của Render vào IP Access List.

Các dải IP đã cấu hình:

```text
74.220.50.0/24
74.220.58.0/24
```

Cả hai dải IP đều ở trạng thái Active.

### Bước 3: Tạo Web Service trên Render

Truy cập:

https://dashboard.render.com

Chọn New → Web Service và kết nối repository GitHub.

### Bước 4: Cấu hình Web Service

| Thuộc tính | Giá trị |
|---|---|
| Name | quanlycv-nexus01 |
| Repository | dianh2456/NodeJS |
| Branch | master |
| Language | Node |
| Region | Ohio (US East) |
| Root Directory | Bai05/QuanlyCV |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

### Bước 5: Cấu hình biến môi trường

Trong mục Environment Variables, thêm:

```text
Key: MONGO_URI
Value: Chuỗi kết nối MongoDB Atlas
```

Thông tin mật khẩu cơ sở dữ liệu được lưu
trong biến môi trường của Render và không
công khai trên GitHub.

### Bước 6: Triển khai ứng dụng

Chọn:

```text
Manual Deploy → Deploy latest commit
```

Kết quả triển khai:

```text
Build successful

Kết nối MongoDB thành công
Máy chủ đang chạy tại cổng 10000

Your service is live
```

Trạng thái: Deploy succeeded | Live.

## 17. Hình ảnh minh chứng hosting

### Ảnh 15 – Render triển khai thành công

Máy chủ Node.js được triển khai thành công
và kết nối với MongoDB Atlas.

![Render thành công](images/15-render-deploy-thanh-cong.png)

### Ảnh 16 – Giao diện website online

Ứng dụng NEXUS 01 được truy cập thông qua
đường dẫn hosting Render.

https://quanlycv-nexus01.onrender.com

![Giao diện online](images/16-giao-dien-online.png)

### Ảnh 17 – Kiểm thử API online

```text
GET https://quanlycv-nexus01.onrender.com/api/tasks
```

Kết quả mong đợi: 200 OK và dữ liệu JSON
được lấy từ MongoDB Atlas.

![API online](images/17-api-online.png)

## 18. Kết quả thực hiện

- Xây dựng ứng dụng quản lý công việc bằng Node.js.
- Tổ chức mã nguồn theo Models, Controllers và Routes.
- Xây dựng đầy đủ 7 yêu cầu API.
- Sử dụng MongoDB để lưu trữ dữ liệu.
- Xây dựng giao diện quản lý công việc cá nhân.
- Kiểm thử các chức năng API bằng Postman.
- Kiểm tra dữ liệu đầu vào.
- Xây dựng cơ chế xử lý lỗi HTTP.
- Đăng tải mã nguồn lên GitHub.
- Triển khai thành công ứng dụng trên Render.
- Kết nối thành công cơ sở dữ liệu MongoDB Atlas.

## 19. Hướng phát triển

- Bổ sung chức năng đăng ký và đăng nhập.
- Phân quyền người dùng.
- Quản lý công việc theo tài khoản cá nhân.
- Thông báo khi công việc sắp đến hạn.
- Tìm kiếm công việc theo từ khóa.
- Thống kê công việc theo tuần và tháng.
- Phát triển ứng dụng trên thiết bị di động.

## 20. Kết luận

Thông qua bài thực hành, sinh viên đã vận dụng
kiến thức Node.js, Express, RESTful API và MongoDB
để xây dựng hệ thống quản lý công việc.

Dự án giúp nâng cao kỹ năng tổ chức mã nguồn,
xử lý dữ liệu, thiết kế giao diện, kiểm thử API
và triển khai ứng dụng trên môi trường thực tế.

---

## Tác giả

**Nguyễn Lê Duy Anh**

**NEXUS 01 – Mission Control System**

🚀 Quản lý nhiệm vụ – Làm chủ thời gian – Chinh phục mục tiêu.
