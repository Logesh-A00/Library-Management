import React from "react";

function BookTable({ books, search }) {
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Title</th><th>Author</th><th>ISBN</th>
        </tr>
      </thead>
      <tbody>
        {filtered.length > 0 ? (
          filtered.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.isbn}</td>
            </tr>
          ))
        ) : (
          <tr><td colSpan="3">No books found</td></tr>
        )}
      </tbody>
    </table>
  );
}

export default BookTable;
