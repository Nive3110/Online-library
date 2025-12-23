import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-10 transition-all duration-300 hover:scale-105 w-[300px]">
      <img
        src={book.cover}
        alt={book.title}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold">{book.title}</h3>
      <p className="text-sm text-gray-600 mb-2">by {book.author}</p>
      <Link to={`/book/${book.id}`} className="text-blue-500 hover:underline">
        View Details
      </Link>
    </div>
  );
}

export default BookCard;
