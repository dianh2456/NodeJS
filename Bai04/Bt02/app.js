const express = require("express");
const path = require("path");
const products = require("./products");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " VNĐ";
}

function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${escapeHtml(title)} - Nguyễn Lê Duy Anh</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <header>
            <h1>DUY ANH STORE</h1>
            <p>Website quản lý sản phẩm công nghệ</p>
            <p>Sinh viên: Nguyễn Lê Duy Anh</p>
        </header>

        <nav>
            <a href="/">Trang chủ</a>
            <a href="/products">Sản phẩm</a>
            <a href="/search">Tìm kiếm</a>
            <a href="/filter">Lọc theo giá</a>
        </nav>

        <main>
            ${content}
        </main>

        <footer>
            <p>Nguyễn Lê Duy Anh | Bài 04 - BT02</p>
            <p>Node.js & Express - Website quản lý sản phẩm</p>
        </footer>
    </body>
    </html>`;
}

function productList(items) {
    if (items.length === 0) {
        return `
            <div class="notice">
                Không tìm thấy sản phẩm phù hợp!
            </div>
            <a class="btn" href="/products">Xem tất cả sản phẩm</a>
        `;
    }

    return `
        <p class="count">Tìm thấy ${items.length} sản phẩm</p>
        <div class="product-grid">
            ${items.map(p => `
                <div class="product-card">
                    <span class="category">${p.category}</span>
                    <h3>${p.name}</h3>
                    <p>Mã sản phẩm: SP${String(p.id).padStart(2, "0")}</p>
                    <p class="price">${formatPrice(p.price)}</p>
                    <a class="btn" href="/products/${p.id}">
                        Xem chi tiết
                    </a>
                </div>
            `).join("")}
        </div>
    `;
}

app.get("/", (req, res) => {
    res.send(layout("Trang chủ", `
        <section class="hero">
            <span>BÀI 04 - BÀI TẬP 02</span>
            <h2>Chào mừng đến với Duy Anh Store</h2>
            <p>Khám phá các sản phẩm công nghệ hiện đại.</p>
            <a class="btn" href="/products">Khám phá sản phẩm</a>
        </section>

        <div class="profile">
            <div class="avatar">DA</div>
            <h2>Nguyễn Lê Duy Anh</h2>
            <p>Sinh viên Công nghệ thông tin</p>
            <p>Môn học: Lập trình Node.js</p>
            <p>Đề tài: Quản lý danh sách sản phẩm</p>
        </div>

        <h2>Sản phẩm nổi bật</h2>
        ${productList(products.slice(0, 3))}
    `));
});

app.get("/products", (req, res) => {
    res.send(layout("Danh sách sản phẩm", `
        <h2>Danh sách sản phẩm</h2>
        ${productList(products)}
    `));
});

app.get("/products/:id", (req, res) => {
    const product = products.find(
        p => String(p.id) === req.params.id
    );

    if (!product) {
        return res.status(404).send(layout("Không tìm thấy", `
            <div class="notice">
                <h2>404 - Không tìm thấy sản phẩm</h2>
                <p>Sản phẩm có mã ${escapeHtml(req.params.id)} không tồn tại.</p>
                <a class="btn" href="/products">Quay lại danh sách</a>
            </div>
        `));
    }

    res.send(layout("Chi tiết sản phẩm", `
        <div class="detail">
            <span class="category">${product.category}</span>
            <h2>${product.name}</h2>
            <p>Mã sản phẩm: SP${String(product.id).padStart(2, "0")}</p>
            <p>Danh mục: ${product.category}</p>
            <p class="price">Giá: ${formatPrice(product.price)}</p>
            <p>Sản phẩm thuộc hệ thống Duy Anh Store.</p>
            <a class="btn" href="/products">Quay lại danh sách</a>
        </div>
    `));
});

app.get("/search", (req, res) => {
    const name = typeof req.query.name === "string"
        ? req.query.name.trim()
        : "";

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.toLowerCase())
    );

    res.send(layout("Tìm kiếm sản phẩm", `
        <h2>Tìm kiếm theo tên sản phẩm</h2>

        <form action="/search" method="GET">
            <input type="text" name="name"
                placeholder="Nhập tên sản phẩm..."
                value="${escapeHtml(name)}" required>
            <button type="submit">Tìm kiếm</button>
        </form>

        ${name ? `<h3>Kết quả tìm kiếm: ${escapeHtml(name)}</h3>` : ""}
        ${productList(result)}
    `));
});

app.get("/filter", (req, res) => {
    const raw = typeof req.query.maxPrice === "string"
        ? req.query.maxPrice.trim()
        : "";

    const maxPrice = Number(raw);

    const valid = raw === "" ||
        (Number.isFinite(maxPrice) && maxPrice >= 0);

    const result = raw === ""
        ? products
        : products.filter(p => p.price <= maxPrice);

    res.status(valid ? 200 : 400).send(layout("Lọc sản phẩm", `
        <h2>Lọc sản phẩm theo giá</h2>

        <form action="/filter" method="GET">
            <input type="number" name="maxPrice"
                placeholder="Nhập mức giá tối đa"
                value="${escapeHtml(raw)}" min="0" required>
            <button type="submit">Lọc sản phẩm</button>
        </form>

        ${!valid
            ? '<div class="notice">Mức giá không hợp lệ!</div>'
            : `
                ${raw !== "" ? `<h3>Giá tối đa: ${formatPrice(maxPrice)}</h3>` : ""}
                ${productList(result)}
            `
        }
    `));
});

app.use((req, res) => {
    res.status(404).send(layout("Lỗi 404", `
        <div class="notice">
            <h2>404 - Trang không tồn tại</h2>
            <p>Đường dẫn bạn yêu cầu không hợp lệ.</p>
            <a class="btn" href="/">Về trang chủ</a>
        </div>
    `));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Website Nguyen Le Duy Anh");
    console.log("Server dang chay tai http://localhost:" + PORT);
});