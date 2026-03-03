const express = require('express');
const router = express.Router();
const { v4: uuid } = require('uuid');

class Book {
    constructor(title = "", author = "", desc = "", id = uuid(), favorite ="") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.desc = desc;
        this.favorite = favorite === 'on' || favorite === true;
        
    }
}
const stor = {
    book: [],
};

[1, 2, 3].map(el => {
    const newBook = new Book(`Книга ${el}`, `Автор книги ${el}`, `Описание книги ${el}`);
    stor.book.push(newBook);
});

router.get('/', (req, res) => {
    const {book} = stor;
    res.render("library/index", {
        title: "Книги",
        books: book,
    });
});

router.get('/create', (req, res) => {
    res.render("library/create", {
        title: "Добавить книгу",
        book: {},
    });
});

router.post('/create', (req, res) => {
    const {book} = stor;
    const {title, author, desc, favorite} = req.body;

    const newBook = new Book(title, author, desc, uuid(), favorite);
    book.push(newBook);

    res.redirect('/library')    
});

router.get('/:id', (req, res) => {
    const {book} = stor;
    const {id} = req.params;
    const idx = book.findIndex(el => el.id === id);

    if (idx === -1) {
        res.redirect('/404');
    } 
        
    res.render("library/view", {
        title: "Просмотр книги",
        book: book[idx],
    });
    
});

router.get('/update/:id', (req, res) => {
    const {book} = stor;
    const {id} = req.params;
    const idx = book.findIndex(el => el.id === id);

    if (idx === -1) {
        res.redirect('/404');
    } 

    res.render("library/update", {
        title: "Внести изменения",
        book: book[idx],
    });
});

router.post('/update/:id', (req, res) => {
    const {book} = stor;
    const {id} = req.params;
    const {title, author, desc, favorite} = req.body;
    const idx = book.findIndex(el => el.id === id);

    if (idx === -1) {
        res.redirect('/404');
    } 

    book[idx] = {
        ...book[idx],
        title,
        author,
        desc,
        favorite: favorite === 'on',
    };
    res.redirect(`/library/${id}`);
});

router.post('/delete/:id', (req, res) => {
    const {book} = stor;
    const {id} = req.params;
    const idx = book.findIndex(el => el.id === id);

    if (idx === -1) {
        res.redirect('/404');
    } 

    book.splice(idx, 1);
    res.redirect(`/library`);
});

module.exports = router;