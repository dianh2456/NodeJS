const http = require('http');
const PORT = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        const html = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <title>Trang chủ</title>
    </head>
    <body>
        <h1>Xin chào!</h1>
        <h2>Họ và tên: Nguyễn Lê Duy Anh</h2>
        <h2>Mã sinh viên: CDCNTT18A03</h2>
        <h2>Lớp: CDCNTT18A</h2>
    </body>
    </html>
    `;
        res.end(html);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - Không tìm thấy trang</h1>');
    }
});

server.listen(PORT, () => {
    console.log(`✅ Server đang chạy tại http://localhost:${PORT}`);
});