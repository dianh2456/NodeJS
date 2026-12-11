const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <title>Trang sinh viên</title>
        <style>
            body { font-family: Arial; text-align: center; margin-top: 100px; }
            h1 { color: #2c3e50; }
        </style>
    </head>
    <body>
        <h1>Xin chào, đây là trang của sinh viên!</h1>
        <p>Họ tên sinh viên: Nguyễn Lê Duy Anh</p>
    </body>
    </html>
  `);
});

server.listen(port, hostname, () => {
    console.log(`Máy chủ đang chạy tại http://${hostname}:${port}`);
});