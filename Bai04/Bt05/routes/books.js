const express = require('express');
const router = express.Router();
const c = require('../controllers/books');

router.get('/', c.list);
router.get('/books/new', c.create);
router.post('/books', c.save);
router.get('/books/:id/edit', c.edit);
router.post('/books/:id/edit', c.update);
router.post('/books/:id/delete', c.remove);
router.get('/books/:id', c.detail);

module.exports = router;