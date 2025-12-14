const db = require("../config/database");

const findAll = async () => {
  const [rows] = await db.query(
    "SELECT * FROM books"
  );
  return rows;
};

const findById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM books WHERE id = ?", [id]
  );
  return rows[0];
};

const create = async (book) => {
  const { title, author, published_date, rating } = book;
  const [result] = await db.query(
    "INSERT INTO books (title, author, published_date, rating) VALUES (?, ?, ?, ?)",
    [title, author, published_date, rating]
  );
  return result.insertId;
};

const update = async (id, book) => {
  const { title, author, published_date, rating } = book;
  await db.query(
    "UPDATE books SET title=?, author=?, published_date=?, rating=? WHERE id=?",
    [title, author, published_date, rating, id]
  );
};

const remove = async (id) => {
  await db.query("DELETE FROM books WHERE id = ?", [id]);
};

module.exports = { findAll, findById, create, update, remove };
