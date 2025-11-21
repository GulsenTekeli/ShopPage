import React from "react";
import { useState,useEffect } from "react";


function BookCard({ book }) {
  return (
    <div>
      <img src={book.image} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </div>
  );
}

export default BookCard;
