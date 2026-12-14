const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
    console.log(
        `[${new Date().toLocaleString('vi-VN')}]`,
        req.method,
        req.url
    );
    next();
});

app.get('/', (req, res) => {
    res.render('index', {
        result: null,
        error: null,
        form: {}
    });
});

app.post('/calculate', (req, res, next) => {
    try {
        const form = req.body || {};
        const name = String(form.name || '').trim();

        const rawScores = [
            form.regular,
            form.midterm,
            form.final
        ];

        if (!name) {
            throw new Error('Vui lòng nhập họ và tên!');
        }

        if (rawScores.some(value =>
                typeof value !== 'string' ||
                value.trim() === ''
            )) {
            throw new Error('Vui lòng nhập đầy đủ các điểm!');
        }

        const scores = rawScores.map(Number);

        if (scores.some(score =>
                !Number.isFinite(score) ||
                score < 0 || score > 10
            )) {
            throw new Error('Điểm phải nằm trong khoảng từ 0 đến 10!');
        }

        const [regular, midterm, final] = scores;

        const average = Number(
            (regular * 0.2 +
                midterm * 0.3 +
                final * 0.5).toFixed(2)
        );

        let rank;
        let status;

        if (average >= 9) {
            rank = 'Xuất sắc';
            status = 'excellent';
        } else if (average >= 8) {
            rank = 'Giỏi';
            status = 'good';
        } else if (average >= 6.5) {
            rank = 'Khá';
            status = 'fair';
        } else if (average >= 5) {
            rank = 'Trung bình';
            status = 'medium';
        } else {
            rank = 'Yếu';
            status = 'weak';
        }

        res.render('index', {
            error: null,
            form,
            result: {
                name,
                regular,
                midterm,
                final,
                average: average.toFixed(2),
                rank,
                status
            }
        });

    } catch (error) {
        error.status = 400;
        next(error);
    }
});

app.use((req, res, next) => {
    const error = new Error('Không tìm thấy trang yêu cầu!');
    error.status = 404;
    next(error);
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.status || 500).render('index', {
        result: null,
        error: err.status ? err.message : 'Lỗi máy chủ!',
        form: req.body || {}
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('GRADE STUDIO - NGUYEN LE DUY ANH');
    console.log(`Server: http://localhost:${PORT}`);
});