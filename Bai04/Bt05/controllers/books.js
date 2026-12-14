const Book = require('../models/book');

function get(id) {
    const b = Book.find(id);

    if (!b) {
        throw Object.assign(
            new Error('Không tìm thấy sách'), { status: 404 }
        );
    }

    return b;
}

function validate(body, id) {
    const b = {};

    for (const k of['id', 'name', 'author', 'category']) {
        b[k] = String(body[k] || '').trim();
    }

    b.year = Number(body.year);
    b.quantity = Number(body.quantity);

    if (!b.id ||
        !b.name ||
        !b.author ||
        !b.category ||
        b.id.length > 200 ||
        b.name.length > 200 ||
        b.author.length > 200 ||
        b.category.length > 200 ||
        !body.year ||
        body.quantity === undefined ||
        body.quantity === null ||
        String(body.quantity).trim() === '' ||
        !Number.isInteger(b.year) ||
        b.year < 1 ||
        b.year > new Date().getFullYear() ||
        !Number.isSafeInteger(b.quantity) ||
        b.quantity < 0
    ) {
        return 'Dữ liệu không hợp lệ. Vui lòng kiểm tra lại!';
    }

    if (Book.find(b.id) && b.id !== id) {
        return 'Mã sách đã tồn tại.';
    }

    return b;
}

exports.list = (req, res) => {
    const q = String(req.query.q || '').trim();
    const all = Book.all();

    const books = all.filter(b => [b.id, b.name, b.author, b.category].some(v =>
        v.toLowerCase().includes(q.toLowerCase())
    ));

    res.render('index', {
        q: q,
        books: books,
        total: all.length,
        quantity: all.reduce((s, b) => s + b.quantity, 0)
    });
};

exports.detail = (req, res) => {
    res.render('detail', {
        book: get(req.params.id)
    });
};

exports.create = (req, res) => {
    res.render('form', {
        book: {},
        editing: false,
        error: ''
    });
};

exports.edit = (req, res) => {
    res.render('form', {
        book: get(req.params.id),
        editing: true,
        error: ''
    });
};

exports.save = (req, res) => {
    const b = validate(req.body);

    if (typeof b === 'string') {
        return res.status(400).render('form', {
            book: req.body,
            editing: false,
            error: b
        });
    }

    Book.add(b);
    res.redirect('/');
};

exports.update = (req, res) => {
    const old = get(req.params.id);

    const b = validate({
        ...req.body,
        id: old.id
    }, old.id);

    if (typeof b === 'string') {
        return res.status(400).render('form', {
            book: {
                ...req.body,
                id: old.id
            },
            editing: true,
            error: b
        });
    }

    Book.update(old.id, b);
    res.redirect('/');
};

exports.remove = (req, res) => {
    get(req.params.id);
    Book.remove(req.params.id);
    res.redirect('/');
};