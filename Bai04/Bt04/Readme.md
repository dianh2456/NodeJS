# BT04 - GRADE STUDIO

## Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: NodeJS
- Bài thực hành: Bai04 - Bt04
- Tên ứng dụng: Grade Studio

## 1. Giới thiệu ứng dụng

Ứng dụng tính điểm trung bình và xếp loại học tập
được xây dựng bằng Node.js, Express và Pug.

Giao diện được thiết kế theo phong cách cá nhân
Nguyễn Lê Duy Anh với màu tím, hồng và xanh neon.

## 2. Các chức năng

- Nhập họ tên sinh viên.
- Nhập điểm thường xuyên, giữa kỳ và cuối kỳ.
- Tiếp nhận dữ liệu bằng phương thức POST.
- Tính điểm trung bình theo trọng số 20%, 30%, 50%.
- Hiển thị kết quả và xếp loại học tập.
- Kiểm tra tính hợp lệ của dữ liệu.
- Middleware ghi nhật ký và xử lý lỗi.
- Triển khai và cập nhật ứng dụng trên Render.

## 3. Công nghệ sử dụng

- Node.js
- Express.js
- Pug Template Engine
- HTML/CSS
- GitHub
- Render

## PHẦN I. CHẠY TRÊN LOCALHOST

### Bước 1: Cài đặt thư viện

```bash
npm install
```

### Bước 2: Khởi động ứng dụng

```bash
npm start
```

### Bước 3: Truy cập ứng dụng

http://localhost:3000

### Hình 1: Khởi động server

![Terminal](images/01-terminal.png)

### Hình 2: Giao diện ứng dụng

![Trang chủ](images/02-form.png)

### Hình 3: Kết quả tính điểm

![Kết quả](images/03-result.png)

### Hình 4: Kiểm tra dữ liệu không hợp lệ

![Thông báo lỗi](images/04-error.png)

## PHẦN II. TRIỂN KHAI TRÊN HOSTING

### Bước 1: Đăng mã nguồn lên GitHub

Repository: NodeJS/Bai04/Bt04

### Bước 2: Tạo Web Service trên Render

- Name: bt04-duyanh
- Language: Node
- Branch: master
- Root Directory: Bai04/Bt04
- Build Command: npm install
- Start Command: npm start
- Instance Type: Free

### Bước 3: Triển khai ứng dụng

![Render](images/05-render.png)

### Bước 4: Truy cập ứng dụng trên hosting

Link ứng dụng: [Bổ sung link Render tại đây]

![Hosting](images/06-host.png)

### Bước 5: Cập nhật mã nguồn trên GitHub

Thay đổi phiên bản ứng dụng từ 1.0 thành 1.1
trong file views/index.pug và Commit changes.

![GitHub](images/07-commit.png)

### Bước 6: Render triển khai bản cập nhật

![Update](images/08-update.png)

### Bước 7: Kết quả sau khi cập nhật

![Version 1.1](images/09-version.png)

## Kết luận

Ứng dụng được xây dựng nhằm đáp ứng các yêu cầu
về Pug, POST, xử lý dữ liệu, Middleware và hosting.

Sinh viên thực hiện: Nguyễn Lê Duy Anh.
