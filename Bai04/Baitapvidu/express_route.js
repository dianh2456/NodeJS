const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Trang chủ'));
app.get('/about', (req, res) => res.send('Trang giới thiệu'));
app.get('/users', (req, res) => res.type('text/plain').send(`Xin chào, ${req.query.name || 'khách'}`));
app.use((req, res) => res.status(404).send('Không tìm thấy trang'));
app.listen(3000, () => console.log('Server đang chạy tại http://localhost:3000'));
