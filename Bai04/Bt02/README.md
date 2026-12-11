# Bai04 - Bt02: Quản lý sản phẩm
Ứng dụng Node.js và Express quản lý 10 sản phẩm điện tử (mã, tên, giá, danh mục).

## 1. Chạy trên máy cá nhân (localhost)
Mở thư mục Bt02 trong VS Code, mở Terminal và chạy:
```bash
npm install
npm start
```
Mở http://localhost:3000. Các ảnh bên dưới cần được chụp từ kết quả thực tế và lưu vào thư mục `images` đúng tên.

| Chức năng | Đường dẫn | Kết quả dự kiến |
|---|---|---|
| Trang chủ | / | Giao diện cửa hàng |
| Danh sách | /products | 10 sản phẩm |
| Chi tiết | /products/1 | iPhone 15 |
| Tìm kiếm | /search?name=Samsung | 2 sản phẩm |
| Lọc giá | /filter?maxPrice=10000000 | 6 sản phẩm |
| Không tồn tại | /products/999 | HTTP 404 |
| Tìm không thấy | /search?name=abcxyz | 0 sản phẩm |

### Ảnh 1: Cài đặt và khởi động
![Terminal](images/01-terminal.png)
### Ảnh 2: Trang chủ
![Trang chủ](images/02-home.png)
### Ảnh 3: Danh sách
![Danh sách](images/03-products.png)
### Ảnh 4: Chi tiết
![Chi tiết](images/04-detail.png)
### Ảnh 5: Tìm kiếm
![Tìm kiếm](images/05-search.png)
### Ảnh 6: Lọc giá
![Lọc giá](images/06-filter.png)
### Ảnh 7: Không tìm thấy sản phẩm
![404](images/07-notfound.png)
### Ảnh 8: Tìm kiếm không có kết quả
![Không có kết quả](images/08-empty.png)

## 2. Triển khai trên free host Render
1. Đưa mã nguồn lên GitHub theo cấu trúc NodeJS/Bai04/Bt02.
2. Đăng nhập https://render.com/ bằng GitHub, chọn New > Web Service và chọn repo NodeJS.
3. Root Directory: `Bai04/Bt02`; Language: Node; Build Command: `npm install`; Start Command: `npm start`; chọn Free nếu có.
4. Chọn Deploy Web Service, đợi triển khai thành công, mở URL Render cấp.
5. Kiểm tra /products và các chức năng còn lại.

**Link ứng dụng:** THAY_BANG_LINK_RENDER_THUC_TE

### Ảnh 9: Triển khai thành công
![Render](images/09-render.png)
### Ảnh 10: Website trên Render
![Website online](images/10-online.png)
