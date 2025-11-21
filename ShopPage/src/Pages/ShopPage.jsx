import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import BooksGrid from "../components/BooksGrid";
import BookCard from "../components/BookCard";
import Footer from "../components/Footer";
import Header from "../components/Header"
import Hero from "../components/Hero";

function ShopPage  () {
  const [search, setSearch] = useState("react");
  const [category, setCategory] = useState("All");
  const [books, setBooks] = useState([]);
  const categories = ["All", "Art", "Business", "Kids", "Biography"];

<div className="categories">
  <h3>Categories</h3>
  {categories.map((cat) => (
    <button
      key={cat}
      className={`category-btn ${category === cat ? "active" : ""}`}
      onClick={() => setCategory(cat)}
    >
      {cat}
    </button>
  ))}
</div>


  useEffect(() => {
   fetch(`https://www.googleapis.com/books/v1/volumes?q=${search}`)
    .then((result)=> result.json())
    .then((data)=> {
      console.log(data);
      const formattedBooks=data.items.map((item)=>{
        return {
          title: item.volumeInfo.title,
          desc: item.volumeInfo.description,
          id: item.id,
          author: item.volumeInfo.authors.join(", "),
          image: item.volumeInfo.imageLinks?.thumbnail || ""
        }
      })
    setBooks(formattedBooks);
    }); 

      
  }, [search, category]);


  return (
    <div>
      <Sidebar search={search} setSearch={setSearch} 
      category={category} setCategory={setCategory} />
    
      <div>
        <BooksGrid books={books} />
        {
          books.map(item=>{
            <BookCard  key={item.id} book={item} />
          })
        }
      </div>

    

    </div>
  );
};

export default ShopPage;
