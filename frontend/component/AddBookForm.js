import React, { useState } from "react";

function AddBookForm({ onBookAdded }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const book = { title, author, isbn };
    await fetch("/api/books/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    setTitle(""); setAuthor(""); setIsbn("");
    onBookAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" required />
      <input value={isbn} onChange={(e) => setIsbn(e.target.value)} placeholder="ISBN" required />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddBookForm;
