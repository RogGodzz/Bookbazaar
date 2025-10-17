import Header from "../components/Header";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const BookDetails = () => {
  const { bookId } = useParams();
  const [bookDetails, setBookDetails] = useState(null);

  async function fetchBookDetails() {
    try {
      const res = await fetch(`https://bookbazaar-server.vercel.app/books/${bookId}`);
      const book = await res.json();
      setBookDetails(book);
    } catch (error) {
      console.error("Error fetching book details:", error);
    }
  }

  useEffect(() => {
    fetchBookDetails();
  }, [bookId]);

  if (!bookDetails) {
    return (
      <>
        <Header />
        <main className="container py-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </main>
      </>
    );
  }

  const {
    title,
    author,
    ISBN_10,
    ISBN_13,
    publisher,
    language,
    releaseDate,
    noOfPages,
    mrpPrice,
    sellingPrice,
    about,
    posterUrl,
  } = bookDetails;

  const discount = mrpPrice - sellingPrice;

  return (
    <>
      <Header />
      <main className="container py-5">
        <div className="row g-4">
          <div className="col-md-4 text-center">
            <img
              src={posterUrl}
              alt={title}
              className="img-fluid rounded shadow-sm"
              style={{ maxHeight: "500px", objectFit: "contain" }}
            />
          </div>

          <div className="col-md-8">
            <h1 className="fw-bold mb-2">{title}</h1>
            <p className="mb-3">
              <span className="text-muted">By </span>
              <strong>{author}</strong>
            </p>

            <div className="mb-4 d-flex flex-column">
              <span className="fs-4 text-danger fw-bold">
                ₹{sellingPrice.toFixed(2)}
              </span>
              <span className="text-secondary text-decoration-line-through">
                MRP: ₹{mrpPrice.toFixed(2)}
              </span>
              <span className="text-success">
                You save ₹{discount.toFixed(2)}
              </span>
            </div>

            <div className="mb-3 row">
              <div className="col-sm-4 text-muted">Publisher:</div>
              <div className="col-sm-8">{publisher}</div>
            </div>
            <div className="mb-3 row">
              <div className="col-sm-4 text-muted">Language:</div>
              <div className="col-sm-8">{language}</div>
            </div>
            <div className="mb-3 row">
              <div className="col-sm-4 text-muted">Release Date:</div>
              <div className="col-sm-8">{releaseDate}</div>
            </div>
            <div className="mb-3 row">
              <div className="col-sm-4 text-muted">Pages:</div>
              <div className="col-sm-8">{noOfPages}</div>
            </div>
            <div className="mb-3 row">
              <div className="col-sm-4 text-muted">ISBN-10:</div>
              <div className="col-sm-8">{ISBN_10}</div>
            </div>
            <div className="mb-3 row">
              <div className="col-sm-4 text-muted">ISBN-13:</div>
              <div className="col-sm-8">{ISBN_13}</div>
            </div>

            <h5 className="mt-4">About this book</h5>
            <p className="text-muted">{about}</p>

            <button className="btn btn-warning mt-3">
              <i className="bi bi-cart-plus"></i> Add to Cart
            </button>
          </div>
        </div>
      </main>
    </>
  );
};

export default BookDetails;
