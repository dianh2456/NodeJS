const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_CODE = process.env.ADMIN_CODE || '123456';
const student = 'Nguyễn Lê Duy Anh';

let totalRequests = 0;
let statusCounts = { 200: 0, 403: 0, 404: 0 };
let logs = [];

app.use((req, res, next) => {
    totalRequests++;
    next();
});

app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh'
    });

    res.on('finish', () => {
        const status = res.statusCode;

        if (statusCounts[status] !== undefined) {
            statusCounts[status]++;
        }

        logs.unshift({
            time,
            method: req.method,
            url: req.path,
            status
        });

        if (logs.length > 100) logs.pop();

        console.log(
            `[${time}] ${req.method} ${req.path} - HTTP ${status}`
        );
    });

    next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/favicon.ico', (req, res) => {
    res.status(204).end();
});

function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1.0">
        <title>${title} | ${student}</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <header>
            <div class="tag">STREET CODE / NODE.JS</div>
            <h1>${student}</h1>
            <p>CREATIVE DEVELOPER • BAI04 / BT03</p>
            <span class="subtitle">
                Bài thực hành cá nhân - Express Middleware
            </span>
        </header>

        <nav>
            <a href="/">01. Trang chủ</a>
            <a href="/news">02. Tin tức</a>
            <a href="/admin">03. Quản trị</a>
            <a href="/stats">04. Thống kê</a>
        </nav>

        <main class="container">
            ${content}
        </main>

        <footer>
            <h3>DUY ANH / STREET CODE</h3>
            <p>© ${new Date().getFullYear()} - ${student}</p>
            <p>Node.js • Express • Middleware • Bai04 - Bt03</p>
        </footer>
    </body>
    </html>`;
}

app.get('/', (req, res) => {
    res.status(200).send(layout('Trang chủ', `
        <section class="hero">
            <span class="badge">HTTP 200 - OK</span>
            <div class="eyebrow">WELCOME TO MY WORLD</div>
            <h2>CODE.<br>CREATE.<br><em>BREAK LIMITS.</em></h2>
            <p>Xin chào! Mình là ${student}.</p>
            <p>Sinh viên chuyên ngành Công nghệ thông tin.</p>
            <p>Website cá nhân được xây dựng bằng Node.js,
            Express và Middleware, kết hợp phong cách
            Graffiti Street Art.</p>

            <a class="btn" href="/news">Khám phá tin tức</a>
            <a class="btn secondary" href="/stats">
                Xem thống kê
            </a>
        </section>

        <h2 class="section-title">01 / MY PROJECT</h2>

        <div class="grid">
            <article class="card">
                <span class="number">01</span>
                <div class="emoji">👨‍💻</div>
                <h3>Thông tin cá nhân</h3>
                <p>Họ tên: ${student}</p>
                <p>Ngành: Công nghệ thông tin</p>
                <p>Bài thực hành: Bai04 - Bt03</p>
            </article>

            <article class="card">
                <span class="number">02</span>
                <div class="emoji">⚡</div>
                <h3>Middleware Logger</h3>
                <p>Ghi nhật ký thời gian, phương thức HTTP,
                đường dẫn và trạng thái phản hồi.</p>
            </article>

            <article class="card">
                <span class="number">03</span>
                <div class="emoji">🔐</div>
                <h3>Admin Security</h3>
                <p>Kiểm soát quyền truy cập trang quản trị
                bằng mã truy cập giả lập.</p>
                <a href="/admin">Truy cập quản trị</a>
            </article>

            <article class="card">
                <span class="number">04</span>
                <div class="emoji">📊</div>
                <h3>Server Statistics</h3>
                <p>Thống kê số yêu cầu và theo dõi
                hoạt động của máy chủ.</p>
                <a href="/stats">Xem thống kê</a>
            </article>
        </div>

        <section class="banner">
            <h2>NO LIMITS. JUST CODE.</h2>
            <p>Học hỏi - Sáng tạo - Phát triển</p>
        </section>
    `));
});

app.get('/news', (req, res) => {
    res.status(200).send(layout('Tin tức', `
        <span class="badge">HTTP 200 - OK</span>
        <h2 class="section-title">02 / TECH NEWS</h2>
        <p>Khám phá kiến thức lập trình và công nghệ.</p>

        <div class="grid">
            <article class="card">
                <div class="news-cover">JS</div>
                <small>BACKEND DEVELOPMENT</small>
                <h3>Node.js</h3>
                <p>Node.js là môi trường chạy JavaScript
                bên ngoài trình duyệt, giúp xây dựng
                ứng dụng phía máy chủ.</p>
            </article>

            <article class="card">
                <div class="news-cover">EX</div>
                <small>WEB FRAMEWORK</small>
                <h3>Express Framework</h3>
                <p>Express hỗ trợ xây dựng website, API,
                quản lý Route và xử lý HTTP Request.</p>
            </article>

            <article class="card">
                <div class="news-cover">MW</div>
                <small>SERVER TECHNOLOGY</small>
                <h3>Middleware</h3>
                <p>Middleware giúp xử lý yêu cầu,
                ghi nhật ký và kiểm tra quyền truy cập
                trước khi trả về phản hồi.</p>
            </article>

            <article class="card">
                <div class="news-cover">☁</div>
                <small>CLOUD HOSTING</small>
                <h3>Render Hosting</h3>
                <p>Render hỗ trợ triển khai ứng dụng
                Node.js từ mã nguồn trên GitHub.</p>
            </article>
        </div>

        <section class="banner">
            <h2>KEEP LEARNING!</h2>
            <p>Không ngừng khám phá công nghệ mới.</p>
        </section>
    `));
});

function checkAdmin(req, res, next) {
    if (req.query.code !== ADMIN_CODE) {
        return res.status(403).send(layout('Lỗi 403', `
            <section class="error-card">
                <div class="error-number">403</div>
                <h2>ACCESS DENIED</h2>
                <p>Truy cập bị từ chối.</p>
                <p>Bạn cần nhập đúng mã quản trị
                để truy cập hệ thống.</p>

                <form action="/admin" method="GET">
                    <input type="password"
                           name="code"
                           placeholder="Nhập mã quản trị"
                           required>
                    <button class="btn" type="submit">
                        UNLOCK
                    </button>
                </form>

                <a href="/">Quay về trang chủ</a>
            </section>
        `));
    }

    next();
}

app.get('/admin', checkAdmin, (req, res) => {
    res.status(200).send(layout('Quản trị', `
        <section class="hero">
            <span class="badge">HTTP 200 - OK</span>
            <h2>ACCESS GRANTED!</h2>
            <p>Đăng nhập quản trị thành công.</p>
            <p>Xin chào quản trị viên ${student}.</p>
        </section>

        <h2 class="section-title">03 / ADMIN PANEL</h2>

        <div class="grid">
            <article class="card">
                <div class="emoji">👑</div>
                <h3>Quản trị viên</h3>
                <p>${student}</p>
            </article>

            <article class="card">
                <div class="emoji">🔑</div>
                <h3>Quyền truy cập</h3>
                <p>Administrator</p>
            </article>

            <article class="card">
                <div class="emoji">⚡</div>
                <h3>Trạng thái máy chủ</h3>
                <p class="online">● Đang hoạt động</p>
            </article>

            <article class="card">
                <div class="emoji">📈</div>
                <h3>Server Logs</h3>
                <a class="btn" href="/stats">
                    Xem nhật ký
                </a>
            </article>
        </div>

        <a class="btn secondary" href="/admin">
            Đăng xuất
        </a>
    `));
});

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

app.get('/stats', (req, res) => {
    const rows = logs.slice(0, 15).map(log => `
        <tr>
            <td>${escapeHtml(log.time)}</td>
            <td>${escapeHtml(log.method)}</td>
            <td>${escapeHtml(log.url)}</td>
            <td class="status-${log.status}">
                ${log.status}
            </td>
        </tr>
    `).join('');

    res.status(200).send(layout('Thống kê', `
        <span class="badge">HTTP 200 - OK</span>
        <h2 class="section-title">04 / SERVER STATS</h2>
        <p>Thống kê hoạt động của máy chủ Node.js.</p>

        <div class="grid">
            <article class="card stat">
                <p>Tổng số yêu cầu</p>
                <strong>${totalRequests}</strong>
                <small>TOTAL REQUESTS</small>
            </article>

            <article class="card stat">
                <p>HTTP 200</p>
                <strong class="status-200">
                    ${statusCounts[200]}
                </strong>
                <small>SUCCESS</small>
            </article>

            <article class="card stat">
                <p>HTTP 403</p>
                <strong class="status-403">
                    ${statusCounts[403]}
                </strong>
                <small>FORBIDDEN</small>
            </article>

            <article class="card stat">
                <p>HTTP 404</p>
                <strong class="status-404">
                    ${statusCounts[404]}
                </strong>
                <small>NOT FOUND</small>
            </article>
        </div>

        <section class="card">
            <h3>LIVE SERVER LOGS</h3>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Thời gian</th>
                            <th>Phương thức</th>
                            <th>Đường dẫn</th>
                            <th>HTTP</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows || '<tr><td colspan="4">Chưa có nhật ký</td></tr>'}
                    </tbody>
                </table>
            </div>

            <p>Hiển thị 15 yêu cầu đã hoàn tất gần nhất.</p>
            <p>Dữ liệu được lưu trong bộ nhớ máy chủ.</p>

            <a class="btn" href="/stats">
                Cập nhật thống kê
            </a>
        </section>
    `));
});

app.use((req, res) => {
    res.status(404).send(layout('Lỗi 404', `
        <section class="error-card">
            <div class="error-number">404</div>
            <h2>LOST IN THE STREET?</h2>
            <p>Không tìm thấy trang.</p>
            <p>Đường dẫn bạn truy cập không tồn tại.</p>
            <a class="btn" href="/">Quay về trang chủ</a>
        </section>
    `));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('====================================');
    console.log('STREET CODE - NODE.JS');
    console.log('Sinh vien: ' + student);
    console.log('Bai04 - Bt03');
    console.log('Server running on port ' + PORT);
    console.log('http://localhost:' + PORT);
    console.log('====================================');
});