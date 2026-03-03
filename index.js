const express = require('express');

const errorMiddleware = require('./middleware/error');

const indexRouter = require('./routes/index');
const libraryRouter = require('./routes/library');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.use('/', indexRouter);
app.use('/library', libraryRouter);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT);
