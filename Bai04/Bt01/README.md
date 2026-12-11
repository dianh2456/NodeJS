# BÀI 04 - BÀI TẬP 01
## XÂY DỰNG WEBSITE CÁ NHÂN VỚI NODE.JS VÀ EXPRESS

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Tên website: DUY ANH - DIGITAL SPACE
- Môn học: NodeJS
- Bài tập: Bai04/Bt01

## 2. Giới thiệu website

Website cá nhân được xây dựng bằng Node.js, Express,
HTML và CSS.

Website giới thiệu thông tin cá nhân, kỹ năng,
sở thích và thông tin liên hệ của sinh viên.

Giao diện được thiết kế theo phong cách hiện đại,
sử dụng tông màu đen, trắng và cam.

## 3. Công nghệ sử dụng

- Node.js
- Express.js
- HTML5
- CSS3
- Visual Studio Code
- GitHub
- Render

## 4. Các chức năng của website

| Đường dẫn | Chức năng |
|-----------|-----------|
| / | Trang chủ |
| /about | Giới thiệu bản thân |
| /skills | Kỹ năng cá nhân |
| /hobbies | Sở thích cá nhân |
| /contact | Thông tin liên hệ |
| /abcxyz | Kiểm tra lỗi HTTP 404 |

Website có thanh menu điều hướng giữa các trang.
Khi người dùng truy cập đường dẫn không tồn tại,
hệ thống trả về mã trạng thái HTTP 404 và hiển thị
trang thông báo lỗi.

## 5. Cấu trúc thư mục

```text
NodeJS/
└── Bai04/
    └── Bt01/
        ├── public/
        │   └── style.css
        ├── views/
        │   ├── index.html
        │   ├── about.html
        │   ├── skills.html
        │   ├── hobbies.html
        │   ├── contact.html
        │   └── 404.html
        ├── screenshots/
        │   ├── 01-node-version.png
        │   ├── 02-install-express.png
        │   ├── 03-project-structure.png
        │   ├── 04-server-code.png
        │   ├── 05-localhost-home.png
        │   ├── 06-about.png
        │   ├── 06-skills.png
        │   ├── 06-hobbies.png
        │   ├── 06-contact.png
        │   ├── 07-localhost-404.png
        │   └── 08-render-deployed.png
        ├── .gitignore
        ├── package.json
        ├── package-lock.json
        ├── server.js
        └── README.md
```

## 6. Các bước thực hiện

### Bước 1: Kiểm tra Node.js và npm

Mở Terminal trong Visual Studio Code và thực hiện:

```bash
node -v
npm -v
```

![Kiểm tra Node.js và npm](screenshots/01-node-version.png)

### Bước 2: Khởi tạo dự án và cài đặt Express

```bash
npm init -y
npm install express
```

![Cài đặt Express](screenshots/02-install-express.png)

### Bước 3: Tạo cấu trúc thư mục

Tạo các thư mục public, views, screenshots
và các file cần thiết cho website.

![Cấu trúc thư mục](screenshots/03-project-structure.png)

### Bước 4: Xây dựng server bằng Express

Tạo file server.js để khởi tạo Express,
cấu hình thư mục chứa CSS, xây dựng các route
và xử lý lỗi HTTP 404.

![Code server](screenshots/04-server-code.png)

### Bước 5: Chạy website trên localhost

Thực hiện lệnh:

```bash
npm start
```

Truy cập địa chỉ:

http://localhost:3000

![Trang chủ localhost](screenshots/05-localhost-home.png)

### Bước 6: Kiểm tra các trang chức năng

#### Trang About

http://localhost:3000/about

![Trang About](screenshots/06-about.png)

#### Trang Skills

http://localhost:3000/skills

![Trang Skills](screenshots/06-skills.png)

#### Trang Hobbies

http://localhost:3000/hobbies

![Trang Hobbies](screenshots/06-hobbies.png)

#### Trang Contact

http://localhost:3000/contact

![Trang Contact](screenshots/06-contact.png)

### Bước 7: Kiểm tra lỗi HTTP 404

Truy cập một đường dẫn không tồn tại:

http://localhost:3000/abcxyz

Server trả về mã trạng thái HTTP 404
và hiển thị trang thông báo lỗi.

![Trang lỗi 404](screenshots/07-localhost-404.png)

## 7. Khảo sát các dịch vụ hosting miễn phí

### 7.1. Render

- Website: https://render.com
- Hỗ trợ triển khai ứng dụng Node.js và Express.
- Có gói Web Service miễn phí.
- Hỗ trợ kết nối trực tiếp với GitHub.
- Tự động triển khai khi mã nguồn được cập nhật.
- Có thể khởi động chậm sau thời gian không truy cập.

### 7.2. Vercel

- Website: https://vercel.com
- Hỗ trợ Node.js và các ứng dụng web.
- Có gói Hobby miễn phí cho dự án cá nhân.
- Hỗ trợ triển khai từ GitHub.
- Có HTTPS và tên miền được cung cấp tự động.
- Hoạt động theo mô hình serverless,
  có thể cần điều chỉnh cấu hình ứng dụng.

### 7.3. Koyeb

- Website: https://www.koyeb.com
- Hỗ trợ triển khai ứng dụng Node.js.
- Có lựa chọn instance miễn phí.
- Hỗ trợ kết nối GitHub.
- Có HTTPS và tên miền cho ứng dụng.
- Gói miễn phí có giới hạn tài nguyên.

### 7.4. Bảng so sánh

| Tiêu chí | Render | Vercel | Koyeb |
|----------|--------|--------|-------|
| Hỗ trợ Node.js | Có | Có | Có |
| Lựa chọn miễn phí | Có | Có | Có |
| Kết nối GitHub | Có | Có | Có |
| Hỗ trợ HTTPS | Có | Có | Có |
| Mô hình triển khai | Web Service | Serverless | Web Service |

Các gói miễn phí có thể thay đổi theo chính sách
của từng nhà cung cấp.

### 7.5. Lựa chọn dịch vụ hosting

Em lựa chọn Render để triển khai website vì
Render hỗ trợ Node.js và Express, có gói miễn phí,
dễ cấu hình và có thể kết nối trực tiếp với GitHub.

## 8. Triển khai website trên Render

### Bước 1: Đưa mã nguồn lên GitHub

Tạo repository có tên NodeJS.

Đưa toàn bộ mã nguồn của bài tập vào thư mục:

Bai04/Bt01

Không upload thư mục node_modules.

### Bước 2: Đăng nhập Render

Truy cập:

https://dashboard.render.com

Đăng nhập bằng tài khoản GitHub.

### Bước 3: Tạo Web Service

Chọn New Web Service và kết nối repository NodeJS.

### Bước 4: Cấu hình triển khai

| Thông số | Giá trị |
|----------|---------|
| Name | bt01-duy-anh |
| Repository | dianh2456/NodeJS |
| Language | Node |
| Branch | master |
| Region | Ohio (US East) |
| Root Directory | Bai04/Bt01 |
| Build Command | npm install |
| Start Command | npm start |
| Compute | Free - $0/month |

### Bước 5: Triển khai website

Nhấn Deploy web service và chờ hệ thống
cài đặt thư viện, khởi động ứng dụng.

Kết quả triển khai:

- Build successful.
- Deploy succeeded.
- Your service is live.
- Thời gian triển khai: 26 giây.
- Trạng thái: Live.

### Bước 6: Kết quả website trên Render

Đường dẫn website:

https://bt01-duy-anh.onrender.com

![Website trên Render](screenshots/08-render-deployed.png)

## 9. Đường dẫn các trang sau khi triển khai

- Trang chủ:
  https://bt01-duy-anh.onrender.com/

- Trang giới thiệu:
  https://bt01-duy-anh.onrender.com/about

- Trang kỹ năng:
  https://bt01-duy-anh.onrender.com/skills

- Trang sở thích:
  https://bt01-duy-anh.onrender.com/hobbies

- Trang liên hệ:
  https://bt01-duy-anh.onrender.com/contact

- Trang kiểm tra lỗi 404:
  https://bt01-duy-anh.onrender.com/abcxyz

## 10. Kết luận

Bài tập đã xây dựng website cá nhân bằng Node.js,
Express, HTML và CSS với đầy đủ các trang theo yêu cầu.

Website có thanh menu điều hướng, các trang nội dung
và chức năng xử lý đường dẫn không tồn tại.

Mã nguồn đã được đưa lên GitHub và ứng dụng
đã được triển khai thành công trên Render.

## 11. Tác giả

Nguyễn Lê Duy Anh

DUY ANH - DIGITAL SPACE

2026
