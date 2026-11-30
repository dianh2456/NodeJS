
# BÀI 4 – XÂY DỰNG WEB VỚI EXPRESS FRAMEWORK

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Mã sinh viên: CD-CNTT18A03
- Lớp: CD-CNTT18A

## 2. Mục tiêu bài thực hành

- Làm quen với Express Framework.
- Tạo ứng dụng Web Server bằng Express.
- Sử dụng Route và Middleware.
- Sử dụng Template Engine Pug.
- Xử lý lỗi trong Express.
- Xây dựng ứng dụng máy tính theo mô hình MVC.

## 3. Cài đặt thư viện

Lệnh cài đặt:

```bash
npm install
```

Kết quả cài đặt:

![Cài đặt thư viện](images/01.png)

## 4. Tạo ứng dụng Express đầu tiên

Lệnh chạy:

```bash
node app.js
```

Truy cập: http://localhost:3000

![Ứng dụng Express đầu tiên](images/02.png)

## 5. Sử dụng Route

Lệnh chạy:

```bash
node express_route.js
```

### 5.1. Trang chủ

![Trang chủ](images/03.png)

### 5.2. Trang giới thiệu

![Trang giới thiệu](images/04.png)

### 5.3. Route có tham số

<img width="463" height="169" alt="05" src="https://github.com/user-attachments/assets/402beab7-af8c-4594-9d80-c1a137f6a8e4" />


### 5.4. Xử lý đường dẫn không tồn tại

![Lỗi 404](images/06.png)

## 6. Sử dụng Middleware

Lệnh chạy:

```bash
node express_middleware.js
```

Middleware ghi nhận thông tin yêu cầu truy cập trên Terminal.

![Middleware](images/07.png)

## 7. Sử dụng Template Engine Pug

Lệnh chạy:

```bash
node express_pug.js
```

Hiển thị lời chào với tên sinh viên Nguyễn Lê Duy Anh.

![Template Engine Pug](images/08.png)

## 8. Xử lý lỗi (Error Handling)

Lệnh chạy:

```bash
node express_errorhandling.js
```

### 8.1. Giao diện chương trình phép chia

![Giao diện phép chia](images/09.png)

### 8.2. Thực hiện phép chia hợp lệ

Phép tính: 20 / 5 = 4.

![Kết quả phép chia](images/10.png)

### 8.3. Xử lý lỗi chia cho 0

Chương trình hiển thị thông báo lỗi khi số chia bằng 0.

![Lỗi chia cho 0](images/11.png)

## 9. Xây dựng ứng dụng máy tính theo mô hình MVC

### 9.1. Các thành phần

- Model: Xử lý các phép tính.
- View: Hiển thị giao diện bằng Pug.
- Controller: Tiếp nhận yêu cầu và xử lý dữ liệu.
- Public: Chứa tập tin CSS.
- App.js: Cấu hình và khởi động Express Server.

### 9.2. Lệnh chạy

```bash
node my-express-app/app.js
```

Truy cập: http://localhost:3000/calculator

### 9.3. Giao diện máy tính

![Giao diện MVC](images/12.png)

### 9.4. Kết quả phép cộng

10 + 20 = 30.

<img width="417" height="501" alt="13" src="https://github.com/user-attachments/assets/c9e084c0-9137-47c9-8318-60c88a4ef705" />


### 9.5. Kết quả phép trừ

30 - 10 = 20.

<img width="374" height="502" alt="14" src="https://github.com/user-attachments/assets/c0f689f8-01a6-4cb2-91e6-b286544a40a8" />


### 9.6. Kết quả phép nhân

10 x 5 = 50.

<img width="350" height="501" alt="15" src="https://github.com/user-attachments/assets/326fb3d3-4772-49c4-b933-1e986fbf13e1" />


### 9.7. Kết quả phép chia

40 / 5 = 8.

<img width="363" height="502" alt="16" src="https://github.com/user-attachments/assets/8700ff0a-dba0-4998-94c1-da11d2cd98df" />


### 9.8. Kiểm tra lỗi chia cho 0

<img width="901" height="306" alt="17" src="https://github.com/user-attachments/assets/7cd61fb1-d9fa-4501-81c1-bb7ac3ae000e" />


### 9.9. Kiểm tra kết quả bằng 0

10 - 10 = 0.
<img width="412" height="513" alt="18" src="https://github.com/user-attachments/assets/5756feaa-5f6f-4cde-8501-b19aff27ce46" />

## 10. Kết quả đạt được

- Xây dựng ứng dụng Express.
- Sử dụng Route và Middleware.
- Hiển thị dữ liệu động bằng Pug.
- Xử lý dữ liệu không hợp lệ.
- Xây dựng ứng dụng máy tính theo mô hình MVC.
- Thực hiện các phép tính cộng, trừ, nhân, chia.
- Xử lý trường hợp chia cho 0 và hiển thị kết quả bằng 0.

## 11. Kết luận

Qua bài thực hành, sinh viên hiểu được cách xây dựng ứng dụng web bằng Node.js và Express Framework, biết cách tổ chức mã nguồn theo mô hình MVC và vận dụng kiến thức vào xây dựng ứng dụng máy tính đơn giản.
