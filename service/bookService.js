const bookRepository = require("../repository/bookRepository");

const getAllBooks = async () => {
  return await bookRepository.findAll();
};

const getBookById = async (id) => {
  return await bookRepository.findById(id);
};

const createBook = async (book) => {
  if (!book.title || !book.author) {
    throw new Error("Title dan Author wajib diisi");
  }
  return await bookRepository.create(book);
};

const updateBook = async (id, book) => {
  return await bookRepository.update(id, book);
};

const deleteBook = async (id) => {
  return await bookRepository.remove(id);
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
