const express = require('express');
const app = express();
app.set('view engine', 'pug');
app.set('views', require('path').join(__dirname, 'views'));
app.get('/', (req, res) => res.render('index', { name: 'Nguyễn Lê Duy Anh' }));
app.listen(3000, () => console.log('Server đang chạy tại http://localhost:3000'));