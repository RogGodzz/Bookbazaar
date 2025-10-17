const Cart = ({ cartItems, onRemove }) => {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.sellingPrice,
    0
  );

  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="offcanvasRight"
      aria-labelledby="offcanvasRightLabel"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasRightLabel">
          Cart Items
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>
      <div className="offcanvas-body">
        {cartItems.length > 0 ? (
          <>
            <div className="d-flex flex-column gap-2">
              {cartItems.map((book) => (
                <div
                  className="d-flex align-items-center justify-content-between border rounded p-2"
                  key={book.id}
                >
                  <div
                    className="d-flex align-items-center gap-2"
                    style={{ flex: 1 }}
                  >
                    <img
                      src={book.posterUrl}
                      alt={book.title}
                      style={{
                        width: "60px",
                        height: "80px",
                        objectFit: "cover",
                        borderRadius: "4px",
                      }}
                    />
                    <div className="flex-grow-1">
                      <h6
                        className="m-0 text-truncate"
                        style={{ maxWidth: "180px" }}
                      >
                        {book.title}
                      </h6>
                      <p className="m-0 small text-muted">
                        ₹{book.sellingPrice}
                      </p>
                      <p className="m-0 small text-muted">QTY: 1</p>
                    </div>
                  </div>
                  <i
                    className="bi bi-trash text-danger fs-5 ms-2"
                    type="button"
                    onClick={() => onRemove(book.id)}
                  ></i>
                </div>
              ))}
            </div>
            <hr />
            <div className="d-flex justify-content-between mt-5">
              <strong>Total: </strong>
              <span className="fw-bold fs-5">₹{totalPrice}</span>
            </div>
            <div className="d-grid mt-3">
              <button className="btn btn-primary">Proceed to Checkout</button>
            </div>
          </>
        ) : (
          <div>
            <p className="text-danger">
              Cart is empty. Please add some books to cart
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
