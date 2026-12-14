# TRẠM ĐIỂM – ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: NodeJS
- Bài thực hành: Bai04 – Bt04
- Tên ứng dụng: Trạm Điểm
- Phiên bản hiện tại: 1.1

## 2. Giới thiệu ứng dụng

Trạm Điểm là ứng dụng tính điểm trung bình và xếp loại
học tập của sinh viên, được xây dựng bằng Node.js,
Express và Pug.

Giao diện được thiết kế theo phong cách cá nhân,
sử dụng nền đen kết hợp màu xanh neon và cam,
tạo điểm nhấn trẻ trung, mạnh mẽ và sáng tạo.

Toàn bộ giao diện sử dụng tiếng Việt.

## 3. Các chức năng chính

- Nhập họ và tên sinh viên.
- Nhập điểm thường xuyên, giữa kỳ và cuối kỳ.
- Gửi dữ liệu từ biểu mẫu bằng phương thức POST.
- Tính điểm trung bình theo trọng số.
- Tự động xếp loại kết quả học tập.
- Kiểm tra tính hợp lệ của dữ liệu.
- Hiển thị thông báo khi nhập sai.
- Sử dụng Middleware xử lý lỗi.
- Cho phép nhập lại thông tin.
- Hỗ trợ giao diện trên máy tính và điện thoại.

## 4. Công nghệ sử dụng

- Node.js: Xây dựng máy chủ.
- Express: Xử lý đường dẫn và yêu cầu HTTP.
- Pug: Xây dựng giao diện động.
- HTML/CSS: Thiết kế và trình bày giao diện.
- GitHub: Quản lý mã nguồn.
- Render: Triển khai ứng dụng trực tuyến.

## 5. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt04/
        ├── app.js
        ├── package.json
        ├── package-lock.json
        ├── .gitignore
        ├── Readme.md
        ├── views/
        │   └── index.pug
        ├── public/
        │   └── style.css
        └── images/
            ├── 01-terminal.png
            ├── 02-form.png
            ├── 03-result.png
            ├── 04-error.png
            ├── 05-render.png
            ├── 06-host.png
            ├── 07-commit.png
            ├── 08-update.png
            └── 09-version.png
```

## 6. Công thức tính điểm

Điểm trung bình = Điểm thường xuyên × 20%
+ Điểm giữa kỳ × 30% + Điểm cuối kỳ × 50%.

| Thành phần | Trọng số |
|------------|----------|
| Điểm thường xuyên | 20% |
| Điểm giữa kỳ | 30% |
| Điểm cuối kỳ | 50% |

### Bảng xếp loại

| Điểm trung bình | Xếp loại |
|-----------------|----------|
| Từ 9 đến 10 | Xuất sắc |
| Từ 8 đến dưới 9 | Giỏi |
| Từ 6.5 đến dưới 8 | Khá |
| Từ 5 đến dưới 6.5 | Trung bình |
| Dưới 5 | Yếu |

---

# PHẦN I. CHẠY ỨNG DỤNG TRÊN LOCALHOST

## 1. Các lệnh thực hiện

Mở Terminal tại thư mục Bt04.

Cài đặt các thư viện:

```bash
npm install
```

Khởi động ứng dụng:

```bash
npm start
```

Truy cập địa chỉ:

http://localhost:3000

## 2. Hình ảnh kết quả thực hiện

### Ảnh 1. Khởi động máy chủ thành công

![Khởi động máy chủ](images/01-terminal.png)

Máy chủ Node.js hoạt động tại cổng 3000.

### Ảnh 2. Giao diện chính của ứng dụng

![Giao diện chính](images/02-form.png)

Giao diện Trạm Điểm mang dấu ấn cá nhân
Nguyễn Lê Duy Anh.

### Ảnh 3. Kết quả tính điểm

![Kết quả tính điểm](images/03-result.png)

Dữ liệu kiểm thử:

- Họ tên: Nguyễn Lê Duy Anh.
- Điểm thường xuyên: 8.
- Điểm giữa kỳ: 9.
- Điểm cuối kỳ: 9.

Kết quả:

- Điểm trung bình: 8.80.
- Xếp loại: Giỏi.

### Ảnh 4. Kiểm tra dữ liệu không hợp lệ

![Thông báo lỗi](images/04-error.png)

Khi nhập điểm vượt quá 10, hệ thống hiển thị
thông báo lỗi và yêu cầu nhập lại dữ liệu hợp lệ.

---

# PHẦN II. TRIỂN KHAI ỨNG DỤNG TRÊN HOSTING

## 1. Dịch vụ hosting

Sử dụng Render để triển khai ứng dụng Node.js
trên môi trường trực tuyến.

Trang chủ Render:

https://render.com

## 2. Các bước triển khai

- Đăng mã nguồn ứng dụng lên GitHub.
- Đăng nhập Render bằng tài khoản GitHub.
- Tạo Web Service.
- Kết nối repository NodeJS.
- Thiết lập thư mục chứa mã nguồn.
- Cấu hình lệnh cài đặt và khởi động.
- Triển khai ứng dụng.

### Thông tin cấu hình

| Thuộc tính | Giá trị |
|------------|---------|
| Name | bt04-duyanh |
| Language | Node |
| Branch | master |
| Root Directory | Bai04/Bt04 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free |

### Ảnh 5. Triển khai ứng dụng thành công

![Triển khai Render](images/05-render.png)

Ứng dụng được triển khai trên Render
và chuyển sang trạng thái Live.

### Ảnh 6. Website hoạt động trên hosting

![Website trực tuyến](images/06-host.png)

Ứng dụng có thể truy cập thông qua đường dẫn
hosting và thực hiện chức năng tính điểm.

## 3. Đường dẫn ứng dụng trực tuyến

https://bt04-duyanh.onrender.com

## 4. Cập nhật ứng dụng thông qua GitHub

Thực hiện cập nhật ứng dụng từ phiên bản 1.0
lên phiên bản 1.1.

Các bước thực hiện:

1. Truy cập repository NodeJS trên GitHub.
2. Mở thư mục Bai04/Bt04/views.
3. Chỉnh sửa tập tin index.pug.
4. Thay đổi phiên bản 1.0 thành 1.1.
5. Commit changes để lưu mã nguồn.
6. Triển khai mã nguồn mới trên Render.
7. Kiểm tra giao diện sau khi cập nhật.

### Ảnh 7. Cập nhật mã nguồn trên GitHub

![Cập nhật GitHub](images/07-commit.png)

Nội dung Commit:

Cập nhật Trạm Điểm lên phiên bản 1.1.

Mã Commit: ebce0b2.

### Ảnh 8. Render triển khai bản cập nhật

![Cập nhật Render](images/08-update.png)

Render triển khai thành công mã nguồn mới
từ GitHub và hiển thị trạng thái Deploy live.

### Ảnh 9. Giao diện sau khi cập nhật

![Phiên bản 1.1](images/09-version.png)

Giao diện ứng dụng hiển thị phiên bản 1.1
sau khi cập nhật thành công trên hosting.

## 5. Liên kết nộp bài

- GitHub:

https://github.com/dianh2456/NodeJS/tree/master/Bai04/Bt04

- Hosting:

https://bt04-duyanh.onrender.com

---

## KẾT LUẬN

Thông qua bài thực hành, sinh viên đã vận dụng
Node.js, Express và Pug để xây dựng ứng dụng
tính điểm và xếp loại học tập.

Ứng dụng thực hiện xử lý biểu mẫu, kiểm tra dữ liệu,
tính toán kết quả và hiển thị thông báo lỗi.

Bài thực hành cũng giúp sinh viên rèn luyện kỹ năng
quản lý mã nguồn bằng GitHub, triển khai ứng dụng
trên Render và cập nhật phiên bản trực tuyến.

---

**Tác giả: Nguyễn Lê Duy Anh**

**TRẠM ĐIỂM – DẤU ẤN CÁ NHÂN**

**HỌC HỎI – SÁNG TẠO – CHINH PHỤC**

© 2026 Nguyễn Lê Duy Anh.
