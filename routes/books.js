const express = require('express');
const router = express.Router();
const path = require("path");

const { v4: uuidv4 } = require("uuid");
const upload = require('../middleware/uploadBook');
const books = [];

router.get("/", (req, res)=> {
    res.json(books);
});
router.get('/:id', (req, res) =>{
    const book = books.find((b) => b.id === req.params.id);
    if (!book){
        return res.status(404).json( "404 | Книга не найдена");
    }
    res.json(book);
});

router.post('/', upload.single("fileBook"),(req, res)=>{
    const newBook ={
        id: uuidv4(),
        title: req.body.title || "",
        description: req.body.description || "",
        authors: req.body.authors || "",
        favorite: req.body.favorite === "true" || req.body.favorite === true,
        fileCover: req.body.fileCover || "",
        fileName: req.body.fileName || "",
        fileBook: req.file ? req.file.filename : "",
    };
    books.push(newBook);
    res.status(201).json(newBook);
})

router.put("/:id", (req, res) => {
  const book = books.find((b) => b.id === req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (req.body.title !== undefined) book.title = req.body.title;
  if (req.body.description !== undefined) book.description = req.body.description;
  if (req.body.authors !== undefined) book.authors = req.body.authors;
  if (req.body.favorite !== undefined) {
    book.favorite = req.body.favorite === true || req.body.favorite === "true";
  }
  if (req.body.fileCover !== undefined) book.fileCover = req.body.fileCover;
  if (req.body.fileName !== undefined) book.fileName = req.body.fileName;

  res.json(book);
});

router.delete("/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  books.splice(index, 1);
  res.send("ok");
});


router.get("/:id/download", (req, res) => {
  const book = books.find((b) => b.id === req.params.id);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  if (!book.fileBook) {
    return res.status(404).json({ message: "File not uploaded" });
  }
  const filePath = path.join(__dirname, "..", "uploads", book.fileBook);
  res.download(filePath, book.fileName || book.fileBook);
});

module.exports = router;