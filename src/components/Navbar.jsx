import React from 'react';
import { Link } from 'react-router-dom';
import footerImg from "../assets/footer.png";
import "./Navbar.css";

const Navbar = ({ onPostAdClick }) => {
  return (
    <header>
      <div className="container">
        <nav>
          <Link to="/" className="logo">
            <img src={footerImg} alt="logo" className="logo-img" />
          </Link>

          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/browse">Browse</Link></li>
            <li><Link to="/how-it-works">How it Works</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>

          <div className="nav-actions">
            <button onClick={onPostAdClick} className="btn-primary">Post Ad</button>
            <button className="btn-outline">Join Community</button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
