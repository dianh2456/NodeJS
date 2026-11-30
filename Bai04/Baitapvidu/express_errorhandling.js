const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

// Giao diện nhập dữ liệu
app.get('/', (req, res) => {
    res.send(`
        <meta charset="UTF-8">
        <h2>CHƯƠNG TRÌNH TÍNH PHÉP CHIA</h2>

        <form action="/divide" method="post">
            <label>Số bị chia:</label>
            <input type="number" name="dividend" step="any" required>
            <br><br>

            <label>Số chia:</label>
            <input type="number" name="divisor" step="any" required>
            <br><br>

            <button type="submit">Tính kết quả</button>
        </form>
    `);
});

// Xử lý phép chia
app.post('/divide', (req, res) => {
    const dividend = parseFloat(req.body.dividend);
    const divisor = parseFloat(req.body.divisor);

    if (isNaN(dividend) || isNaN(divisor) || divisor === 0) {
        return res.status(400).send(
            'Lỗi: Dữ liệu không hợp lệ hoặc số chia bằng 0!'
        );
    }

    const result = dividend / divisor;
    res.send(`Kết quả phép chia: ${result}`);
});

// Khởi động server
app.listen(3000, () => {
    console.log('Server đang chạy tại http://localhost:3000');
});