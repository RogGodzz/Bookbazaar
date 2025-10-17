import Header from "../components/Header";
import "../index.css";
import Cart from "./Cart";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Books = () => {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  async function fetchBooks() {
    try {
      const res = await fetch("https://bookbazaar-server.vercel.app/books");
      const booksData = await res.json();

      if (booksData.length > 0) {
        setBooks(booksData);
      }
    } catch (error) {
      console.error(error);
    }
  }

  function handleBookCard(bookId) {
    navigate(`/book/${bookId}`);
  }

  function handleAddToCart(book) {
    book.isInCart = true;
    setCartItems((prev) => [...prev, book]);
    books.find((item) => item.id === book.id).isInCart = true;
  }

  function handleRemoveFromCart(bookId) {
    setCartItems((prev) => prev.filter((product) => product.id !== bookId));
    setBooks((prev) =>
      prev.map((product) =>
        product.id === bookId ? { ...product, isInCart: false } : product
      )
    );
  }

  useEffect(() => {
    fetchBooks();
  }, []);
  return (
    <>
      <Header totalCartItems={cartItems.length || 0} />
      <main className="container py-5">
        {books.length > 0 ? (
          <div className="row row-cols-md-5">
            {books.map((book) => (
              <div key={book.id} className="mb-4">
                <div className="card" onClick={() => handleBookCard(book.id)}>
                  <img
                    src={book.posterUrl}
                    alt={book.title}
                    className="card-img-top"
                    style={{ height: "253px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title clamp-2-lines">{book.title}</h5>
                    <p>Price: ₹{book.sellingPrice}</p>
                    <div>
                      {!book.isInCart && (
                        <button
                          className="btn btn-warning col-12"
                          onClick={(e) => {
                            handleAddToCart(book);
                            e.stopPropagation();
                          }}
                        >
                          Add to Cart
                        </button>
                      )}
                      {book.isInCart && (
                        <button className="btn btn-secondary col-12" disabled>
                          Added to Cart
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>Books not found. Please reload the page</div>
        )}
      </main>

      <Cart cartItems={cartItems} onRemove={handleRemoveFromCart} />
    </>
  );
};

export default Books;
