import React from "react"; 
import "../Header.css"
function Header() {
  
  return (
    <header className="header">
      <div className="header-main">
        <h2 className="logo">BookShop</h2>

        <nav className="nav">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/pages">Pages</a>
          <a href="/blog">Blog</a>
          <a href="/contact">Contact</a>
        </nav>

      
      </div>
    </header>
  );
}

export default Header;


