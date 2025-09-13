export default function BookList({ books }) {
  return (
    <div>
      <h2>Book List</h2>
      {books.length === 0 ? (
        <p>No books added yet</p>
      ) : (
        <ul>
          {books.map((book, index) => (
            <li key={index}>
              <strong>{book.title}</strong> by {book.author}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
