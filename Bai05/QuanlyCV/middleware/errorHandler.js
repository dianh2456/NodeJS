module.exports = (err, req, res, next) => {
    if (err.name === 'ValidationError') {
        return res.status(400).json({
            message: Object.values(err.errors)
                .map(e => e.message).join(', ')
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Dữ liệu hoặc mã công việc không hợp lệ'
        });
    }

    if (err.status === 400) {
        return res.status(400).json({
            message: 'Dữ liệu JSON không hợp lệ'
        });
    }

    console.error(err);

    res.status(500).json({
        message: 'Lỗi hệ thống máy chủ'
    });
};