import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <main className="container py-5">
          {/* Bootstrap Carousel */}
          <div
            id="bookCarousel"
            className="carousel slide mb-5"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner rounded shadow-sm">
              <div className="carousel-item active">
                <img
                  src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
                  className="d-block w-100"
                  alt="Bookshelf"
                  style={{ height: "400px", objectFit: "cover" }}
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>Welcome to BookBazaar</h5>
                  <p>Discover your next favorite book today.</p>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
                  className="d-block w-100"
                  alt="Reading"
                  style={{ height: "400px", objectFit: "cover" }}
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>Read Anywhere, Anytime</h5>
                  <p>Thousands of books just a click away.</p>
                </div>
              </div>

              <div className="carousel-item">
                <img
                  src="https://images.unsplash.com/photo-1491309055486-24ae511c15c7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  className="d-block w-100"
                  alt="Library"
                  style={{ height: "400px", objectFit: "cover" }}
                />
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
                  <h5>From Classics to Modern Reads</h5>
                  <p>Explore handpicked titles curated for every reader.</p>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#bookCarousel"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>

            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#bookCarousel"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>

          <section className="text-center mb-5">
            <h2 className="fw-bold mb-3">Why Choose BookBazaar?</h2>
            <p className="text-muted w-75 mx-auto">
              At BookBazaar, we bring together readers and stories. Browse
              through our handpicked collection of fiction, non-fiction, and
              academic titles — all available at unbeatable prices.
            </p>
          </section>

          <section className="row text-center">
            <div className="col-md-4 mb-4">
              <i className="bi bi-truck fs-1 text-primary"></i>
              <h5 className="mt-3">Free Delivery</h5>
              <p>Get free shipping on orders over ₹499.</p>
            </div>
            <div className="col-md-4 mb-4">
              <i className="bi bi-bookmark-star fs-1 text-primary"></i>
              <h5 className="mt-3">Quality Books</h5>
              <p>We ensure premium quality and latest editions.</p>
            </div>
            <div className="col-md-4 mb-4">
              <i className="bi bi-cash-coin fs-1 text-primary"></i>
              <h5 className="mt-3">Affordable Prices</h5>
              <p>Save more with exclusive student discounts.</p>
            </div>
          </section>
        </main>
      </main>
    </>
  );
}

export default App;
