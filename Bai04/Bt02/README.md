
# BÀI 04 - BÀI TẬP 02
# WEBSITE QUẢN LÝ SẢN PHẨM - DUY ANH STORE

## Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Chuyên ngành: Công nghệ thông tin
- Môn học: Lập trình Node.js
- Bài thực hành: Bai04 - Bt02
- Công nghệ sử dụng: Node.js, Express, HTML, CSS

## PHẦN I. THỰC HIỆN TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Mô tả bài tập

Xây dựng website quản lý danh sách sản phẩm bằng Node.js
và Express, kết hợp HTML và CSS để thiết kế giao diện.

Website gồm 10 sản phẩm công nghệ, mỗi sản phẩm có
mã sản phẩm, tên sản phẩm, giá và danh mục.

### 2. Các chức năng của ứng dụng

- Hiển thị danh sách 10 sản phẩm tại /products.
- Xem chi tiết sản phẩm tại /products/:id.
- Tìm kiếm theo tên tại /search?name=...
- Lọc sản phẩm theo giá tại /filter?maxPrice=...
- Xử lý trường hợp không tìm thấy sản phẩm.
- Xử lý đường dẫn không tồn tại với HTTP 404.
- Thiết kế giao diện mang thông tin cá nhân sinh viên.

### 3. Cấu trúc thư mục

    NodeJS/
    └── Bai04/
        └── Bt02/
            ├── app.js
            ├── products.js
            ├── package.json
            ├── package-lock.json
            ├── README.md
            ├── .gitignore
            ├── public/
            │   └── style.css
            └── images/

### 4. Cài đặt và chạy chương trình

Mở thư mục Bt02 bằng Visual Studio Code.

Mở Terminal và thực hiện lệnh cài đặt thư viện:

    npm install

Sau khi cài đặt hoàn tất, thực hiện lệnh:

    npm start

Server được khởi động tại địa chỉ:

http://localhost:3000

#### Hình 1. Khởi động Server

![Khởi động Server](images/01-server.png)

### 5. Kết quả chạy chương trình

#### Hình 2. Trang chủ cá nhân

Đường dẫn: http://localhost:3000

Trang chủ hiển thị tên website Duy Anh Store,
thông tin sinh viên Nguyễn Lê Duy Anh,
menu điều hướng và các sản phẩm nổi bật.

![Trang chủ cá nhân](images/02-trangchu.png)

#### Hình 3. Danh sách sản phẩm

Đường dẫn: http://localhost:3000/products

Hiển thị danh sách gồm 10 sản phẩm với đầy đủ
mã, tên, giá và danh mục.

![Danh sách sản phẩm](images/03-products.png)

#### Hình 4. Chi tiết sản phẩm

Đường dẫn: http://localhost:3000/products/1

Hiển thị thông tin chi tiết sản phẩm iPhone 16:

- Mã sản phẩm: SP01
- Tên sản phẩm: iPhone 16
- Danh mục: Điện thoại
- Giá: 22.000.000 VNĐ

![Chi tiết sản phẩm](images/04-detail.png)

#### Hình 5. Tìm kiếm sản phẩm theo tên

Đường dẫn:

http://localhost:3000/search?name=Samsung

Kết quả dự kiến gồm 2 sản phẩm:

- Samsung Galaxy S24
- Samsung Galaxy Tab

![Tìm kiếm sản phẩm](images/05-search.png)

#### Hình 6. Lọc sản phẩm theo giá

Đường dẫn:

http://localhost:3000/filter?maxPrice=10000000

Hiển thị 6 sản phẩm có giá không vượt quá
10.000.000 VNĐ.

![Lọc sản phẩm theo giá](images/06-filter.png)

#### Hình 7. Xử lý sản phẩm không tồn tại

Đường dẫn:

http://localhost:3000/products/999

Khi mã sản phẩm không tồn tại, hệ thống trả về
HTTP 404 và hiển thị thông báo không tìm thấy sản phẩm.

![Không tìm thấy sản phẩm](images/07-notfound.png)

## PHẦN II. TRIỂN KHAI WEBSITE TRÊN FREE HOST

### 1. Giới thiệu dịch vụ hosting

Sử dụng Render để triển khai ứng dụng Node.js
lên môi trường Internet.

Render hỗ trợ triển khai ứng dụng Node.js và Express,
kết nối trực tiếp với repository trên GitHub.

Trang chủ Render: https://render.com

### 2. Các bước triển khai

Bước 1: Đăng mã nguồn lên GitHub.

Repository: https://github.com/dianh2456/NodeJS

Thư mục bài tập: Bai04/Bt02

Bước 2: Truy cập https://dashboard.render.com
và đăng nhập bằng tài khoản GitHub.

Bước 3: Chọn New Web Service.

Bước 4: Kết nối repository NodeJS.

Bước 5: Thiết lập cấu hình triển khai.

### 3. Cấu hình Render

| Thông tin | Giá trị |
|---|---|
| Name | duyanh-bai04-bt02 |
| Language | Node |
| Branch | master |
| Region | Ohio (US East) |
| Root Directory | Bai04/Bt02 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type yêu cầu | Free |

Bước 6: Chọn Deploy Web Service và chờ Render
cài đặt thư viện, khởi động ứng dụng.

Bước 7: Truy cập đường link do Render cung cấp
để kiểm tra kết quả triển khai.

### 4. Kết quả triển khai

Website đã được triển khai trên Render.

Đường link ứng dụng:

https://duyanh-bai04-bt02.onrender.com

#### Hình 8. Website chạy trực tuyến trên Render

![Website trên Render](images/08-render.png)

### 5. Các đường dẫn chức năng trực tuyến

- Trang chủ:
  https://duyanh-bai04-bt02.onrender.com/

- Danh sách sản phẩm:
  https://duyanh-bai04-bt02.onrender.com/products

- Chi tiết sản phẩm:
  https://duyanh-bai04-bt02.onrender.com/products/1

- Tìm kiếm sản phẩm:
  https://duyanh-bai04-bt02.onrender.com/search?name=Samsung

- Lọc sản phẩm theo giá:
  https://duyanh-bai04-bt02.onrender.com/filter?maxPrice=10000000

- Xử lý sản phẩm không tồn tại:
  https://duyanh-bai04-bt02.onrender.com/products/999

## KẾT LUẬN

Ứng dụng được xây dựng bằng Node.js và Express,
có giao diện cá nhân và các chức năng hiển thị,
xem chi tiết, tìm kiếm, lọc sản phẩm và xử lý lỗi.

Website đã chạy trên localhost và được triển khai
trực tuyến thông qua Render.

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**
