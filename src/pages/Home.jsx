import { Link } from "react-router-dom";
import { books } from "../data/books";
import BookCard from "../components/BookCard";

function Home() {
  const popularBooks = books.slice(0, 4);

  return (
    <section>
      <div className="flex flex-col items-center text-center px-6 mt-6">
        <h1 className="sm:text-4xl font-bold mb-4">
          Welcome to the Library Management System
        </h1>
        <p className="text-gray-600 max-w-xl mb-6">
          Explore a variety of books across different categories.
        </p>
        <div className="flex gap-4">
          <Link to="/books" className="bg-blue-500 text-white px-6 py-3 rounded-lg">
            Browse Books
          </Link>
          <Link to="/add-book" className="bg-green-500 text-white px-6 py-3 rounded-lg">
            Add New Book
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 w-[60%] m-auto mt-6 place-items-center">
        {popularBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}

export default Home;
