import React, { useState } from "react";

function App() {
  const [books, setBooks] = useState([
    { title: "1984", author: "George Orwell" },
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" },
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleAddBook = () => {
    if (title.trim() && author.trim()) {
      setBooks([...books, { title, author }]);
      setTitle("");
      setAuthor("");
    }
  };

  const handleRemoveBook = (index) => {
    const newBooks = books.filter((_, i) => i !== index);
    setBooks(newBooks);
  };

  // Filter by title OR author
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: "600px", margin: "20px auto", fontFamily: "Arial, sans-serif" }}>
      <h1>Library Management</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by title or author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", width: "100%", padding: "8px" }}
      />

      {/* Add book */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="New book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ marginRight: "8px", padding: "8px" }}
        />
        <input
          type="text"
          placeholder="New book author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={{ marginRight: "8px", padding: "8px" }}
        />
        <button onClick={handleAddBook} style={{ padding: "8px 12px" }}>
          Add Book
        </button>
      </div>

      {/* Book list */}
      <div>
        {filteredBooks.map((book, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "5px",
              marginBottom: "8px",
            }}
          >
            <span>
              <strong>{book.title}</strong> by {book.author}
            </span>
            <button
              onClick={() => handleRemoveBook(index)}
              style={{ padding: "4px 8px" }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
