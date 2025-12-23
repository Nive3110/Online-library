import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";
import { Link } from "react-router-dom";

function BrowseBooks() {
  const { category } = useParams(); // get category from URL
  const [searchTerm, setSearchTerm] = useState("");

  const books = useSelector((state) => state.books.list);

  // Category list for buttons
  const categories = ["All", "Fiction", "Horror", "Science", "Romance"];

  // 1️⃣ Filter using category
  let filteredBooks = category
    ? books.filter(
        (book) => book.category.toLowerCase() === category.toLowerCase()
      )
    : books;

  // 2️⃣ Filter with search
  filteredBooks = filteredBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 text-center">
      {/* PAGE TITLE */}
      <h1 className="sm:text-3xl font-bold mb-6">
        {category ? `${category.toUpperCase()} Books` : "All Books"}
      </h1>

      {/* CATEGORY BUTTONS */}
      <div className="flex gap-2 sm:gap-3 mb-6 flex-wrap justify-center">
        {categories.map((cat) => (
          <Link
            key={cat}
            to={cat === "All" ? "/books" : `/browse/${cat}`}
            className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search by book title or author..."
        className="border p-2 rounded w-full mb-6"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* BOOK CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p className="text-lg text-gray-500">No books found.</p>
        )}
      </div>
    </div>
  );
}

export default BrowseBooks;
