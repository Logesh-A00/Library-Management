const express = require("express");
const Book = require("../models/Book");

const router = express.Router();

// ✅ Add new book
router.post("/add", async (req, res) => {
  try {
    const { title, author, isbn } = req.body;

    if (!title || !author || !isbn) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Save to MongoDB
    const newBook = new Book({ title, author, isbn });
    await newBook.save();

    res.json({ message: "Book added successfully", book: newBook });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 }); // latest first
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
