import { useEffect, useState } from "react";
import { getBooks } from "../services/api";
import BookCard from "../src/components/BookCard";

function App() {
  const [books, setBooks] = useState([]);
  const [shelf, setShelf] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getBooks();
      setBooks(data);
    };
    fetchData();
  }, []);

  // 👉 add to shelf
  const handleAddToShelf = (book) => {
    setShelf((prev) => {
      const exists = prev.find((b) => b._id === book._id);
      if (exists) return prev;
      return [...prev, book];
    });
  };

  return (
    <div>
      <h1>📚 My Book App</h1>

      <h2>All Books</h2>
      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          onAdd={handleAddToShelf}
        />
      ))}

      <h2>📖 My Shelf</h2>
      {shelf.length === 0 ? (
        <p>No books yet</p>
      ) : (
        shelf.map((book) => (
          <p key={book._id}>
            {book.title} - {book.author}
          </p>
        ))
      )}
    </div>
  );
}

export default App;