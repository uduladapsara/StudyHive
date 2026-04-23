import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link to="/" className="brand-link">
          StudyHive
        </Link>

        <nav className="site-nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;