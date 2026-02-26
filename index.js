const express = require("express");

const userRouter = require("./routes/user");
const booksRouter = require("./routes/books");

const app = express();
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/books", booksRouter);

app.listen(3000, () => {
  console.log("Server started on http://127.0.0.1:3000");
});