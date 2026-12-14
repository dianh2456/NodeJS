require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(
        new Date().toLocaleString('vi-VN'),
        req.method,
        req.originalUrl
    );
    next();
});

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: 'Đường dẫn không tồn tại'
    });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Kết nối MongoDB thành công');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Máy chủ đang chạy tại cổng ${PORT}`);
        });
    })
    .catch(error => {
        console.error('Lỗi kết nối MongoDB:', error.message);
        process.exit(1);
    });