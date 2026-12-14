const rows = [
    ['Dế Mèn phiêu lưu ký', 'Tô Hoài', 'Thiếu nhi', 1941, 8],
    ['Mắt biếc', 'Nguyễn Nhật Ánh', 'Tiểu thuyết', 1990, 12],
    ['Cho tôi xin một vé đi tuổi thơ', 'Nguyễn Nhật Ánh', 'Thiếu nhi', 2008, 7],
    ['Tắt đèn', 'Ngô Tất Tố', 'Văn học', 1939, 5],
    ['Số đỏ', 'Vũ Trọng Phụng', 'Văn học', 1936, 9],
    ['Lão Hạc', 'Nam Cao', 'Truyện ngắn', 1943, 6],
    ['Hoàng tử bé', 'Antoine de Saint-Exupéry', 'Thiếu nhi', 1943, 10],
    ['Nhà giả kim', 'Paulo Coelho', 'Tiểu thuyết', 1988, 11],
    ['Đắc nhân tâm', 'Dale Carnegie', 'Kỹ năng', 1936, 15],
    ['Tôi thấy hoa vàng trên cỏ xanh', 'Nguyễn Nhật Ánh', 'Tiểu thuyết', 2010, 8],
    ['Không gia đình', 'Hector Malot', 'Tiểu thuyết', 1878, 4],
    ['Tuổi thơ dữ dội', 'Phùng Quán', 'Văn học', 1988, 6]
];

const books = rows.map(
    ([name, author, category, year, quantity], i) => ({
        id: 'S' + String(i + 1).padStart(2, '0'),
        name,
        author,
        category,
        year,
        quantity
    })
);

module.exports = {
    all: () => books,

    find: id => books.find(b => b.id === id),

    add: b => books.push(b),

    update: (id, b) =>
        Object.assign(books.find(x => x.id === id), b),

    remove: id =>
        books.splice(books.findIndex(b => b.id === id), 1)
};