import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function BookDetails() {
  const { id } = useParams();
  const books = useSelector((state) => state.books.list);

  // convert id to string for comparison
  const book = books.find((b) => b.id.toString() === id);

  if (!book) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold">Book Not Found</h2>
        <Link to="/books" className="text-blue-500 underline">
          Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-2xl m-auto">
      <img
        src={book.cover}
        alt={book.title}
        className="w-full h-60 object-cover rounded mb-4"
      />

      <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
      <p className="text-xl text-gray-700 mb-2">by {book.author}</p>

      <p className="text-gray-600 mb-2">
        <strong>Category:</strong> {book.category}
      </p>

      <p className="text-gray-600 mb-2">
        <strong>Year:</strong> {book.year}
      </p>

      <p className="text-yellow-600 mb-2">
        <strong>Rating:</strong> ⭐ {book.rating}
      </p>

      <p className="text-gray-800 mb-6">{book.description}</p>

      <Link
        to="/books"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Back to Browse
      </Link>
    </div>
  );
}

export default BookDetails;
