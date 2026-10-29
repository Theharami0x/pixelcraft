import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { WHATSAPP_URL } from "../utils.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Logo />
            <p className="footer-note">Good websites make good businesses<br />easier to discover.</p>
             <div className="icons">
                
               <a href="https://www.instagram.com/__anonymous_ox"
               target="_blank" rel="noopener noreferrer">
               <i class="fa-brands fa-instagram"></i>
               </a>

               <a href="https://t.me/pixelcraft0x"
               target="_blank" rel="noopener noreferrer">
               <i class="fa-brands fa-telegram"></i>
               </a>

               <a href="https://www.linkedin.com/in/sumit-lodhi"
               target="_blank" rel="noopener noreferrer">
               <i class="fa-brands fa-square-linkedin"></i>
               </a>

               <a href="https://www.facebook.com/sumit-lodhi"
               target="_blank" rel="noopener noreferrer">
               <i class="fa-brands fa-facebook"></i>
               </a>

             </div>
          </div>
          <div className="footer-cta">
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="footer-big-link">
              Let’s build something <span>↗</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} PixelCraft Studio</span>
          <div className="footer-links">
            <Link to="/services">Services</Link>
            <Link to="/work">Work</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <span>Designed with intention.</span>
        </div>
      </div>
    </footer>
  );
}
