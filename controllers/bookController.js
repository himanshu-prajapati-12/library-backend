import Book from "../models/Book.js";

export const createBook = async (req, res) => {
  const book = await Book.create(req.body);
  res.json(book);
};

export const getBooks = async (req, res) => {
  res.json(await Book.find());
};

export const deleteBook = async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
