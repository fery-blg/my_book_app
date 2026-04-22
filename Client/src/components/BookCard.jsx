function BookCard({ book, onAdd }) {
  return (
    <div style={{
      border: "1px solid #444",
      padding: "15px",
      margin: "10px",
      borderRadius: "10px",
      textAlign: "center",
      background: "#1e1e1e",
      color: "white"
    }}>
      <img
        src={book.image}
        alt={book.title}
        style={{ width: "120px", borderRadius: "8px" }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src ="https://via.placeholder.com/150";
        }}
      />

      <h3>{book.title}</h3>
      <p>{book.author}</p>

      <button onClick={() => onAdd(book)}>
        Add to Shelf
      </button>
    </div>
  );
}

export default BookCard;