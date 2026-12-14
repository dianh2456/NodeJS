const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use((req, res, next) => {
    console.log(
        new Date().toISOString(),
        req.method,
        req.originalUrl
    );
    next();
});

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', require('./routes/books'));

app.use((req, res, next) => {
    next(Object.assign(
        new Error('Không tìm thấy trang'), { status: 404 }
    ));
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).render('error', {
        message: err.status ? err.message : 'Lỗi máy chủ',
        status: err.status || 500
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('BOOKVERSE PREMIUM');
    console.log('Sinh viên: Nguyễn Lê Duy Anh');
    console.log('Website: http://localhost:' + PORT);
});