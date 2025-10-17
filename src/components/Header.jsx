import { NavLink } from "react-router-dom";

const Header = ({ totalCartItems }) => {
  return (
    <header className="bg-light">
      <nav className="navbar container navbar-expand-lg">
        <NavLink to="/" className="navbar-brand">
          BookBazaar
        </NavLink>

        <div className="navbar-nav mx-auto">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/books" className="nav-link">
            Books
          </NavLink>
        </div>

        <div>
          <div
            type="button"
            className="position-relative"
            style={{ cursor: "pointer" }}
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasRight"
            aria-controls="offcanvasRight"
          >
            <i className="bi bi-cart mx-2 fs-4"></i>
            <span
              className="bg-danger position-absolute start-50 top-0 badge rounded-circle"
              style={{ padding: "3px 5px" }}
            >
              {totalCartItems || 0}
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
