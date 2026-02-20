const { v4: uuidv4 } = require("uuid");
const express = require('express');
const { title } = require('process');

const app= express();
app.use(express.json());

const books = [];

app.post('/api/user/login',(req, res)=>{
    res.status(201).json({
        id: 1,
        mail: "test@mail.ru"
    });
});

app.get('/api/books', (req, res)=>{
    res.json(books);
});
app.get('/api/books/:id', (req, res) =>{
    const book = books.find((b) => b.id === req.params.id);
    if (!book){
        return res.status(404).json( "404 | Книга не найдена");
    }
    res.json(book);
});

app.post('/api/books', (req, res)=>{
    const newBook ={
    id: uuidv4(),
    title: req.body.title || "",
    description: req.body.description || "",
    authors: req.body.authors || "",
    favorite: req.body.favorite || "",
    fileCover: req.body.fileCover || "",
    fileName: req.body.fileName || "",
    };
    books.push(newBook);
    res.status(201).json(newBook);
})

app.put("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  book.title = req.body.title || book.title;
  book.description = req.body.description || book.description;
  book.authors = req.body.authors || book.authors;
  book.favorite = req.body.favorite || book.favorite;
  book.fileCover = req.body.fileCover || book.fileCover;
  book.fileName = req.body.fileName || book.fileName;

  res.json(book);
});
app.delete("/api/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  books.splice(index, 1);

  res.send("ok");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});