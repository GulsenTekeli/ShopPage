
import React from "react";
import "../Footer.css"
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-boxes">

        <div className="footer-section">
          <h3>Bookle</h3>
         
        </div>

        <div className="footer-section">
          <h4>Customer Support</h4>
          <p>Store List</p>
          <p>Opening Hours</p>
          <p>Contact Us</p>
          <p>Return Policy</p>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <p>Novel Books</p>
          <p>Poetry Books</p>
          <p>Political Books</p>
          <p>History Books</p>
        </div>

        

      </div>

      <div className="footer-bottom">
        <p>© All Copyright 2024 | Bookle</p>
      </div>

    </footer>
  );
}
export default  Footer
