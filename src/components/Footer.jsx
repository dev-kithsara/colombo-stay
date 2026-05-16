import React from 'react'
import footerImg from "../assets/footer.png";
import "./Footer.css";

export default function Footer() {
    return (
        <footer className="app-footer">
            <img src={footerImg} alt="Footer" className="footer-image" />
            <div className="footer-text">© {new Date().getFullYear()} COLOMBO බෝඩිම </div>
        </footer>
    );
}