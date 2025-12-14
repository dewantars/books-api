const bookService = require("../service/bookService");

const getAllBooks = async (req, res) => {
  try {
    const books = await bookService.getAllBooks();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await bookService.getBookById(req.params.id);
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const createBook = async (req, res) => {
  try {
    const id = await bookService.createBook(req.body);
    res.status(201).json({ message: "Book created", id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateBook = async (req, res) => {
  await bookService.updateBook(req.params.id, req.body);
  res.json({ message: "Book updated" });
};

const deleteBook = async (req, res) => {
  await bookService.deleteBook(req.params.id);
  res.json({ message: "Book deleted" });
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
