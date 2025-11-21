import React from "react";
import BookCard from "./BookCard";

const BooksGrid = ({ books }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gap: "20px",
        padding: "20px",
      }}
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BooksGrid;




// import React,{useEffect,useState} from "react";
// import BookCard from "../components/BookCard";

// const BooksGrid = ({books}) => {
//   const [ setBooks] = useState([]);

//   useEffect(() => {
//     fetch("https://www.googleapis.com/books/v1/volumes?q=books&maxResults=24")
//       .then(res => res.json())
//       .then(data => setBooks(data.items || []));
//   }, []);

//   return (
//     <div style={{
//       display: "grid",
//       gridTemplateColumns: "repeat(6, 1fr)",
//       gap: "20px",
//       padding: "20px"
//     }}>
//       {books.map((book) => (
//         <div key={book.id} book={book} style={{ textAlign: "center" }}>
//           <img
//             src={b.volumeInfo.image}
//             alt={b.volumeInfo.title}
//             style={{ width: "100px", height: "150px" }}
//           />
//           <p>{b.volumeInfo.title}</p>
//         </div>
//       ))}
//     </div>
//   );
// };
// export default BooksGrid;
