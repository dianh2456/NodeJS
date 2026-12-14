require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const taskRoutes = require('./routes/taskRoutes');

const app = express();

const PORT = process.env.PORT || 3000;

const MONGO_URI =
    process.env.MONGO_URI ||
    process.env.MONGODB_URI ||
    (process.env.NODE_ENV !== 'production'
        ? 'mongodb://127.0.0.1:27017/QuanlyCV'
        : '');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    console.log(
        `[${new Date().toLocaleString('vi-VN')}] ${req.method} ${req.url}`
    );
    next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((req, res) => {
    res.status(404).json({
        message: 'Không tìm thấy đường dẫn'
    });
});

app.use((err, req, res, next) => {
    console.error(err.message);

    res.status(err.statusCode || err.status || 500).json({
        message: err.message || 'Lỗi máy chủ'
    });
});

async function startServer() {
    try {
        if (!MONGO_URI) {
            throw new Error('Chưa cấu hình biến MONGO_URI');
        }

        await mongoose.connect(MONGO_URI);

        console.log('Kết nối MongoDB thành công');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Máy chủ đang chạy tại cổng ${PORT}`);
        });

    } catch (error) {
        console.error('Lỗi kết nối MongoDB:', error.message);
        process.exit(1);
    }
}

startServer();
