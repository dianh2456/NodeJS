
# NODE.JS - BÀI THỰC HÀNH 04

## BT01: XÂY DỰNG WEBSITE CÁ NHÂN VỚI EXPRESS

**Sinh viên:** Nguyễn Lê Duy Anh

**Tên dự án:** DUY ANH - DIGITAL SPACE

**Công nghệ:** Node.js, Express, HTML5, CSS3.

---

## 1. GIỚI THIỆU

Website cá nhân được xây dựng bằng Node.js và Express,
nhằm giới thiệu bản thân, kỹ năng, sở thích và thông tin liên hệ.

Giao diện sử dụng phong cách tối giản với nền đen,
chữ trắng và màu cam làm điểm nhấn.

## 2. CẤU TRÚC DỰ ÁN

```text
Bt01/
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
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 3. CÁC LỆNH THỰC HIỆN

### Bước 1: Kiểm tra Node.js

```bash
node -v
npm -v
```

### Bước 2: Khởi tạo dự án

```bash
npm init -y
```

### Bước 3: Cài đặt Express

```bash
npm install express
```

### Bước 4: Chạy chương trình

```bash
npm start
```

Truy cập: http://localhost:3000

## 4. CÁC ROUTE ĐÃ XÂY DỰNG

| Route | Chức năng |
|---|---|
| / | Trang chủ |
| /about | Giới thiệu |
| /skills | Kỹ năng |
| /hobbies | Sở thích |
| /contact | Liên hệ |
| /abcxyz | Kiểm tra lỗi 404 |

## 5. KẾT QUẢ TRÊN LOCALHOST

### Kiểm tra Node.js

![Node version](screenshots/01-node-version.png)

### Cài đặt Express

![Install Express](screenshots/02-install-express.png)

### Cấu trúc dự án

![Project structure](screenshots/03-project-structure.png)

### Mã nguồn server

![Server code](screenshots/04-server-code.png)

### Trang chủ

![Homepage](screenshots/05-localhost-home.png)

### Các trang chức năng

![Website pages](screenshots/06-localhost-pages.png)

### Trang lỗi 404

![404 page](screenshots/07-localhost-404.png)

## 6. KHẢO SÁT HOSTING MIỄN PHÍ

| Hosting | Hỗ trợ Node.js |
|---|---|
| Render | Có |
| Vercel | Có |
| Koyeb | Có |

### Dịch vụ lựa chọn: Render

Lý do:
- Có gói miễn phí.
- Hỗ trợ ứng dụng Node.js và Express.
- Kết nối trực tiếp với GitHub.
- Có thể triển khai website công khai.

## 7. TRIỂN KHAI ỨNG DỤNG

Các bước thực hiện:

1. Đăng nhập Render bằng GitHub.
2. Tạo Web Service.
3. Chọn repository NodeJS.
4. Root Directory: Bai04/Bt01.
5. Build Command: npm install.
6. Start Command: npm start.
7. Chọn Free Instance.
8. Triển khai ứng dụng.

### Link website

[DÁN LINK RENDER CỦA BẠN VÀO ĐÂY]

### Ảnh triển khai

![Render deployment](screenshots/08-render-deployed.png)

## 8. KẾT LUẬN

Qua bài thực hành, em đã nắm được cách:

- Khởi tạo dự án Node.js.
- Cài đặt và sử dụng Express.
- Xây dựng các Route.
- Thiết kế giao diện HTML/CSS.
- Xử lý lỗi HTTP 404.
- Triển khai website lên hosting miễn phí.

**END OF PROJECT - DUY ANH**
